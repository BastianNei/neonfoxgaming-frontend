import React, { useCallback, useEffect, useState } from 'react';
import PlantillaAdmin from '../../components/template/PlantillaAdmin';
import EncabezadoAdmin from '../../components/admin/EncabezadoAdmin';
import { solicitar } from '../../services/api';

const formatearFecha = (fecha) => {
    if (!fecha) return '—';
    const d = new Date(fecha);
    return Number.isNaN(d.getTime())
        ? fecha
        : d.toLocaleString('es-CL', { dateStyle: 'short', timeStyle: 'short' });
};

const AdminContactos = () => {
    const [contactos, setContactos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [abierto, setAbierto] = useState(null);

    const cargar = useCallback(async () => {
        setCargando(true);
        try {
            const datos = await solicitar('/api/v1/contactos');
            setContactos(Array.isArray(datos) ? datos : []);
            setError('');
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }, []);

    useEffect(() => {
        cargar();
    }, [cargar]);

    const eliminar = async (c) => {
        if (!window.confirm(`¿Eliminar el mensaje de "${c.nombre}"?`)) return;
        try {
            await solicitar(`/api/v1/contactos/${c.id}`, { method: 'DELETE' });
            setContactos((prev) => prev.filter((x) => x.id !== c.id));
            setError('');
        } catch (e) {
            setError(e.message);
        }
    };

    return (
        <PlantillaAdmin>
            <EncabezadoAdmin titulo="Contactos" subtitulo="Mensajes enviados desde el formulario de contacto.">
                <button className="btn btn-outline-primary" onClick={cargar} disabled={cargando}>
                    {cargando ? 'Cargando...' : 'Actualizar'}
                </button>
            </EncabezadoAdmin>

            {error && <div className="alert alert-danger">{error}</div>}

            <div className="table-responsive bg-white rounded shadow-sm p-3">
                <table className="table align-middle mb-0">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Nombre</th>
                            <th>Correo</th>
                            <th>Mensaje</th>
                            <th className="text-end">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {!cargando && contactos.length === 0 && !error && (
                            <tr><td colSpan="5" className="text-center text-muted py-4">Aún no hay mensajes de contacto.</td></tr>
                        )}
                        {contactos.map((c) => (
                            <tr key={c.id}>
                                <td className="text-nowrap">{formatearFecha(c.fecha)}</td>
                                <td className="fw-semibold">{c.nombre}</td>
                                <td><a href={`mailto:${c.correo}`}>{c.correo}</a></td>
                                <td style={{ maxWidth: 360, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                                    {abierto === c.id || c.contenido.length <= 80
                                        ? c.contenido
                                        : `${c.contenido.slice(0, 80)}…`}
                                </td>
                                <td className="text-end text-nowrap">
                                    {c.contenido.length > 80 && (
                                        <button
                                            className="btn btn-sm btn-outline-primary me-1"
                                            onClick={() => setAbierto(abierto === c.id ? null : c.id)}
                                        >
                                            {abierto === c.id ? 'Ocultar' : 'Ver'}
                                        </button>
                                    )}
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(c)}>Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </PlantillaAdmin>
    );
};

export default AdminContactos;
