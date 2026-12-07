import React, { useState } from 'react';
import { getCategorias } from '../../services/adminData';
<<<<<<< HEAD
import Campo from './Campo';

=======
import { subirImagenWebp } from '../../services/api';
import Campo from './Campo';

const MAX_BYTES = 32 * 1024 * 1024;

>>>>>>> fb8e698 (Funcion de poder subir imagenes a ImgBB)
export default function ProductoForm({ inicial = {}, onSubmit, textoBoton = 'Guardar' }) {
  const categorias = getCategorias();
  const [form, setForm] = useState({
    name: '',
    brand: '',
    categoria: categorias[0]?.nombre || '',
    price: '',
    stock: '',
    image: '',
    description: '',
    ...inicial
  });
  const [errores, setErrores] = useState({});
<<<<<<< HEAD
=======
  const [archivoWebp, setArchivoWebp] = useState(null);
  const [subiendoImagen, setSubiendoImagen] = useState(false);
  const [estadoImagen, setEstadoImagen] = useState('');
>>>>>>> fb8e698 (Funcion de poder subir imagenes a ImgBB)

  const cambiar = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: '' }));
  };

<<<<<<< HEAD
=======
  const seleccionarArchivoWebp = (e) => {
    const file = e.target.files?.[0] || null;
    setEstadoImagen('');
    setErrores((prev) => ({ ...prev, image: '' }));

    if (!file) {
      setArchivoWebp(null);
      return;
    }

    const esWebpMime = file.type.toLowerCase() === 'image/webp';
    const esWebpExt = file.name.toLowerCase().endsWith('.webp');

    if (!esWebpMime || !esWebpExt) {
      e.target.value = '';
      setArchivoWebp(null);
      setErrores((prev) => ({ ...prev, image: 'Solo se permiten archivos en formato WEBP (.webp).' }));
      return;
    }

    if (file.size > MAX_BYTES) {
      e.target.value = '';
      setArchivoWebp(null);
      setErrores((prev) => ({ ...prev, image: 'La imagen supera el límite de 32 MB.' }));
      return;
    }

    setArchivoWebp(file);
  };

  const handleSubirImagen = async () => {
    if (!archivoWebp) {
      setErrores((prev) => ({ ...prev, image: 'Selecciona primero un archivo .webp.' }));
      return;
    }

    setSubiendoImagen(true);
    setEstadoImagen('');
    setErrores((prev) => ({ ...prev, image: '' }));

    try {
      const resultado = await subirImagenWebp(archivoWebp, form.name);
      if (!resultado?.url) {
        throw new Error('No se recibió la URL de la imagen desde el servidor.');
      }
      setForm((prev) => ({ ...prev, image: resultado.url }));
      setEstadoImagen('Imagen subida a ImgBB y cargada en el formulario.');
    } catch (err) {
      setErrores((prev) => ({
        ...prev,
        image: err.message || 'No se pudo subir la imagen .webp.'
      }));
    } finally {
      setSubiendoImagen(false);
    }
  };

>>>>>>> fb8e698 (Funcion de poder subir imagenes a ImgBB)
  const enviar = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'El nombre es obligatorio.';
    if (!form.categoria) er.categoria = 'Selecciona una categoría.';
    if (form.price === '' || Number(form.price) < 0) er.price = 'Ingresa un precio válido.';
    if (
      form.stock === '' ||
      !Number.isInteger(Number(form.stock)) ||
      Number(form.stock) < 0
    ) {
      er.stock = 'El stock debe ser un número entero (0 o más).';
    }
    if (Object.keys(er).length) {
      setErrores(er);
      return;
    }
    try {
      const resultado = await onSubmit({
        ...form,
        name: form.name.trim(),
        brand: form.brand.trim(),
        description: form.description.trim(),
        image: form.image.trim()
      });
      if (resultado && !resultado.ok) setErrores({ general: resultado.error });
    } catch (error) {
      setErrores({ general: error.message || 'No se pudo guardar el producto.' });
    }
  };

  return (
    <form
      onSubmit={enviar}
      noValidate
      className="bg-white rounded shadow-sm p-4 admin-panel-lg"
    >
      <div className="row">
        <div className="col-md-8">
          <Campo label="Nombre del producto *" error={errores.name}>
            <input className="form-control" name="name" value={form.name} onChange={cambiar} />
          </Campo>
        </div>
        <div className="col-md-4">
          <Campo label="Marca">
            <input className="form-control" name="brand" value={form.brand} onChange={cambiar} />
          </Campo>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4">
          <Campo label="Categoría *" error={errores.categoria}>
            <select
              className="form-select"
              name="categoria"
              value={form.categoria}
              onChange={cambiar}
            >
              {categorias.map((c) => (
                <option key={c.id} value={c.nombre}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </Campo>
        </div>
        <div className="col-md-4">
          <Campo label="Precio (CLP) *" error={errores.price}>
            <input
              className="form-control"
              type="number"
              min="0"
              name="price"
              value={form.price}
              onChange={cambiar}
            />
          </Campo>
        </div>
        <div className="col-md-4">
          <Campo label="Stock *" error={errores.stock}>
            <input
              className="form-control"
              type="number"
              min="0"
              name="stock"
              value={form.stock}
              onChange={cambiar}
            />
          </Campo>
        </div>
      </div>

      <Campo
<<<<<<< HEAD
        label="Imagen"
        ayuda="Ruta de una imagen que esté en la carpeta public, por ejemplo /teclado-redragon.webp"
      >
        <input className="form-control" name="image" value={form.image} onChange={cambiar} />
      </Campo>
=======
        label="Imagen (.webp)"
        ayuda="Sube un archivo .webp a ImgBB o pega una URL/ruta de imagen."
        error={errores.image}
      >
        <input
          className="form-control mb-2"
          name="image"
          value={form.image}
          onChange={cambiar}
          placeholder="https://i.ibb.co/..."
        />
        <div className="d-flex flex-wrap gap-2 align-items-center">
          <input
            type="file"
            accept="image/webp,.webp"
            className="form-control"
            style={{ maxWidth: '340px' }}
            onChange={seleccionarArchivoWebp}
          />
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={handleSubirImagen}
            disabled={!archivoWebp || subiendoImagen}
          >
            {subiendoImagen ? 'Subiendo .webp...' : 'Subir .webp'}
          </button>
        </div>
        {estadoImagen && <div className="text-success small mt-1">{estadoImagen}</div>}
      </Campo>

>>>>>>> fb8e698 (Funcion de poder subir imagenes a ImgBB)
      {form.image && (
        <img
          src={form.image}
          alt="Vista previa"
          className="mb-3 admin-preview"
        />
      )}

      <Campo label="Descripción">
        <textarea
          className="form-control"
          rows="4"
          name="description"
          value={form.description}
          onChange={cambiar}
        />
      </Campo>

      {errores.general && <div className="alert alert-danger py-2">{errores.general}</div>}
<<<<<<< HEAD
      <button type="submit" className="btn btn-primary">
=======
      <button type="submit" className="btn btn-primary" disabled={subiendoImagen}>
>>>>>>> fb8e698 (Funcion de poder subir imagenes a ImgBB)
        {textoBoton}
      </button>
    </form>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> fb8e698 (Funcion de poder subir imagenes a ImgBB)
