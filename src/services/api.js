const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8080').replace(/\/$/, '');
const STORAGE_KEY = 'neonfox_auth_basic';

function leerCredencialesGuardadas() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    return guardado ? JSON.parse(guardado) : null;
  } catch {
    return null;
  }
}

let credencialesBasicas = leerCredencialesGuardadas();

export function establecerCredenciales(email, password) {
  const bytes = new TextEncoder().encode(`${email}:${password}`);
  const base64 = btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''));
  credencialesBasicas = { email, base64 };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(credencialesBasicas));
  } catch (e) {
    console.warn('No se pudieron persistir las credenciales en localStorage:', e);
  }
}

export function limpiarCredenciales() {
  credencialesBasicas = null;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignorar errores de almacenamiento
  }
}

export function tieneCredenciales() {
  if (!credencialesBasicas) {
    credencialesBasicas = leerCredencialesGuardadas();
  }
  return Boolean(credencialesBasicas?.base64);
}

export function obtenerCredenciales() {
  if (!credencialesBasicas) {
    credencialesBasicas = leerCredencialesGuardadas();
  }
  return credencialesBasicas;
}

export async function solicitar(ruta, opciones = {}) {
  const headers = new Headers(opciones.headers || {});
  const esFormData = opciones.body instanceof FormData;

  if (opciones.body && !esFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  headers.set('Accept', 'application/json');

  const creds = credencialesBasicas || leerCredencialesGuardadas();
  if (creds?.base64) {
    headers.set('Authorization', `Basic ${creds.base64}`);
  }

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, { ...opciones, headers });
  } catch {
    throw new Error('No se pudo conectar con el backend. Comprueba que Spring Boot esté ejecutándose.');
  }

  const texto = respuesta.status === 204 ? '' : await respuesta.text();
  let datos = null;
  if (texto) {
    try {
      datos = JSON.parse(texto);
    } catch {
      datos = texto;
    }
  }

  if (!respuesta.ok) {
    if (respuesta.status === 401 || respuesta.status === 403) {
      throw new Error('Tu sesión expiró o no tienes permisos para realizar esta acción. Inicia sesión nuevamente.');
    }
    const mensaje = typeof datos === 'string'
      ? datos
      : datos?.message || datos?.detail || datos?.error || `La API respondió ${respuesta.status}.`;
    throw new Error(mensaje);
  }

  return datos;
}

export async function autenticar(email, password) {
  return solicitar('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export async function registrar(datos) {
  return solicitar('/api/v1/auth/registro', {
    method: 'POST',
    body: JSON.stringify(datos)
  });
<<<<<<< HEAD
=======
}

export async function subirImagenWebp(archivo, nombre = '') {
  if (!archivo) {
    throw new Error('Debes seleccionar un archivo .webp.');
  }

  const formData = new FormData();
  formData.append('file', archivo);
  if (nombre && nombre.trim()) {
    formData.append('nombre', nombre.trim());
  }

  return solicitar('/api/v2/productos/upload-imagen', {
    method: 'POST',
    body: formData
  });
>>>>>>> fb8e698 (Funcion de poder subir imagenes a ImgBB)
}