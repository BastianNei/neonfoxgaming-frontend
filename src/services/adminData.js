import { solicitar, obtenerCredenciales, establecerCredenciales } from './api';

export const STOCK_CRITICO = 5;
export const ESTADOS_ORDEN = ['Pagada', 'Enviada', 'Entregada', 'Cancelada'];

const datos = { productos: [], categorias: [], usuarios: [], ordenes: [] };
const pedidosEnCurso = new Map();

const extraerLista = (respuesta, claveHal) => {
  if (Array.isArray(respuesta)) return respuesta;
  if (Array.isArray(respuesta?._embedded?.[claveHal])) return respuesta._embedded[claveHal];
  return [];
};

const comoResultado = async (accion) => {
  try {
    return { ok: true, data: await accion() };
  } catch (error) {
    return { ok: false, error: error.message || 'La operación no se pudo completar.' };
  }
};

const actualizarCatalogoEnSegundoPlano = async () => {
  try {
    await cargarCatalogo();
  } catch (error) {
    console.warn('[API] El cambio se guardó, pero no se pudo refrescar el catálogo:', error);
  }
};

export const clp = (n) => '$' + Number(n || 0).toLocaleString('es-CL');

export const getSesion = () => {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch {
    return null;
  }
};

export async function cargarCatalogo() {
  const [productos, categorias] = await Promise.all([
    solicitar('/api/v1/productos'),
    solicitar('/api/v1/categorias')
  ]);
  datos.productos = extraerLista(productos, 'productoDtoList');
  datos.categorias = extraerLista(categorias, 'categoriaDtoList');
  return { productos: datos.productos, categorias: datos.categorias };
}

export async function cargarDatosAdmin() {
  const credenciales = obtenerCredenciales();
  if (!credenciales) throw new Error('Inicia sesión como administrador para cargar estos datos.');
  const [usuarios, ordenes] = await Promise.all([
    solicitar('/api/v1/usuarios'),
    solicitar('/api/v1/pedidos')
  ]);
  datos.usuarios = extraerLista(usuarios, 'usuarioDtoList');
  datos.ordenes = extraerLista(ordenes, 'pedidoDtoList');
  return { usuarios: datos.usuarios, ordenes: datos.ordenes };
}

export const getProductos = () => datos.productos;
export const getProducto = (id) => datos.productos.find((p) => String(p.id) === String(id));
export const getCategorias = () => datos.categorias;
export const getCategoria = (id) => datos.categorias.find((c) => String(c.id) === String(id));
export const getUsuarios = () => datos.usuarios;
export const getUsuario = (identificador) => datos.usuarios.find(
  (u) => String(u.id) === String(identificador) ||
    (u.email && u.email.toLowerCase() === decodeURIComponent(String(identificador)).toLowerCase())
);
export const getOrdenes = () => datos.ordenes;
export const getOrden = (codigo) => datos.ordenes.find((o) => String(o.codigo) === String(codigo));
export const comprasDeUsuario = (email) => datos.ordenes.filter(
  (o) => o.cliente?.correo && o.cliente.correo.toLowerCase() === String(email).toLowerCase()
);

export function guardarProducto(producto) {
  return comoResultado(async () => {
    const id = producto.id;
    const payload = {
      name: producto.name.trim(),
      brand: producto.brand?.trim() || '',
      description: producto.description?.trim() || '',
      price: Number(producto.price),
      image: producto.image?.trim() || '',
      images: producto.image
        ? [producto.image, ...(producto.images || []).filter((imagen) => imagen !== producto.image)]
        : (producto.images || []),
      stock: Number(producto.stock),
      categoria: producto.categoria
    };
    const guardado = await solicitar(id ? `/api/v1/productos/${id}` : '/api/v1/productos', {
      method: id ? 'PUT' : 'POST',
      body: JSON.stringify(payload)
    });
    datos.productos = id
      ? datos.productos.map((p) => String(p.id) === String(id) ? guardado : p)
      : [...datos.productos, guardado];
    await actualizarCatalogoEnSegundoPlano();
    return guardado;
  });
}

export function eliminarProducto(id) {
  return comoResultado(async () => {
    await solicitar(`/api/v1/productos/${id}`, { method: 'DELETE' });
    datos.productos = datos.productos.filter((p) => String(p.id) !== String(id));
  });
}

export function guardarCategoria(categoria) {
  return comoResultado(async () => {
    const payload = { nombre: categoria.nombre.trim(), descripcion: categoria.descripcion || '' };
    const guardada = await solicitar(
      categoria.id ? `/api/v1/categorias/${categoria.id}` : '/api/v1/categorias',
      { method: categoria.id ? 'PUT' : 'POST', body: JSON.stringify(payload) }
    );
    datos.categorias = categoria.id
      ? datos.categorias.map((c) => String(c.id) === String(categoria.id) ? guardada : c)
      : [...datos.categorias, guardada];
    await actualizarCatalogoEnSegundoPlano();
    return guardada;
  });
}

export function eliminarCategoria(id) {
  return comoResultado(async () => {
    await solicitar(`/api/v1/categorias/${id}`, { method: 'DELETE' });
    datos.categorias = datos.categorias.filter((c) => String(c.id) !== String(id));
  });
}

export function guardarUsuario(usuario, emailOriginal) {
  return comoResultado(async () => {
    const existente = emailOriginal ? getUsuario(emailOriginal) : null;
    const payload = {
      nombre: usuario.nombre.trim(),
      apellido: usuario.apellido?.trim() || '',
      rut: usuario.rut ?? existente?.rut ?? '',
      email: usuario.email.trim(),
      telefono: usuario.telefono ?? existente?.telefono ?? '',
      region: usuario.region ?? existente?.region ?? '',
      comuna: usuario.comuna ?? existente?.comuna ?? '',
      role: usuario.role || 'Cliente',
      estado: usuario.estado || 'Activo'
    };
    if (usuario.password) payload.password = usuario.password;
    const guardado = await solicitar(
      existente ? `/api/v1/usuarios/${existente.id}` : '/api/v1/usuarios',
      { method: existente ? 'PUT' : 'POST', body: JSON.stringify(payload) }
    );
    datos.usuarios = existente
      ? datos.usuarios.map((u) => u.id === guardado.id ? guardado : u)
      : [...datos.usuarios, guardado];

    const credenciales = obtenerCredenciales();
    if (credenciales && emailOriginal && credenciales.email.toLowerCase() === emailOriginal.toLowerCase()) {
      if (usuario.password) {
        establecerCredenciales(payload.email, usuario.password);
      }
    }
    return guardado;
  });
}

export function eliminarUsuario(email) {
  return comoResultado(async () => {
    const sesion = getSesion();
    if (sesion?.email?.toLowerCase() === String(email).toLowerCase()) {
      throw new Error('No puedes eliminar tu propia cuenta mientras estás conectado.');
    }
    const usuario = getUsuario(email);
    if (!usuario) throw new Error('No se encontró el usuario.');
    await solicitar(`/api/v1/usuarios/${usuario.id}`, { method: 'DELETE' });
    datos.usuarios = datos.usuarios.filter((u) => u.id !== usuario.id);
  });
}

export function guardarOrden(pedido) {
  const existente = getOrden(pedido.codigo);
  if (existente) return Promise.resolve({ ok: true, data: existente });
  if (pedidosEnCurso.has(pedido.codigo)) return pedidosEnCurso.get(pedido.codigo);

  const operacion = comoResultado(async () => {
    const guardada = await solicitar('/api/v1/pedidos', {
      method: 'POST',
      body: JSON.stringify({
        codigo: pedido.codigo,
        cliente: {
          nombre: pedido.cliente.nombre,
          apellidos: pedido.cliente.apellidos,
          correo: pedido.cliente.correo,
          calle: pedido.cliente.calle,
          departamento: pedido.cliente.departamento || '',
          region: pedido.cliente.region,
          comuna: pedido.cliente.comuna,
          indicaciones: pedido.cliente.indicaciones || ''
        },
        productos: pedido.productos.map((item) => ({ id: item.id, quantity: item.quantity }))
      })
    });
    datos.ordenes = [guardada, ...datos.ordenes.filter((o) => o.codigo !== guardada.codigo)];
    await actualizarCatalogoEnSegundoPlano();
    return guardada;
  }).finally(() => pedidosEnCurso.delete(pedido.codigo));

  pedidosEnCurso.set(pedido.codigo, operacion);
  return operacion;
}

export function cambiarEstadoOrden(codigo, estado) {
  return comoResultado(async () => {
    const actualizada = await solicitar(`/api/v1/pedidos/${encodeURIComponent(codigo)}/estado`, {
      method: 'PATCH',
      body: JSON.stringify({ estado })
    });
    if (actualizada) {
      datos.ordenes = datos.ordenes.map((o) => o.codigo === codigo ? actualizada : o);
    } else {
      datos.ordenes = datos.ordenes.map((o) => o.codigo === codigo ? { ...o, estado } : o);
    }
    return actualizada;
  });
}