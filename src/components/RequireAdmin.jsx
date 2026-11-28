import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { tieneCredenciales, limpiarCredenciales } from '../services/api';
import { cargarCatalogo, cargarDatosAdmin, getUsuarios } from '../services/adminData';

export default function RequireAdmin() {
  let user = null;
  try {
    user = JSON.parse(localStorage.getItem('user'));
  } catch {
    user = null;
  }

  const esAdminValido = Boolean(user && user.role === 'Admin' && tieneCredenciales());
  const [cargando, setCargando] = useState(esAdminValido && getUsuarios().length === 0);
  const [sesionInvalida, setSesionInvalida] = useState(false);

  useEffect(() => {
    if (!esAdminValido) return;

    let activo = true;
    if (getUsuarios().length === 0) {
      Promise.all([cargarCatalogo(), cargarDatosAdmin()])
        .then(() => {
          if (activo) setCargando(false);
        })
        .catch(() => {
          if (activo) {
            limpiarCredenciales();
            localStorage.removeItem('user');
            setSesionInvalida(true);
            setCargando(false);
          }
        });
    } else {
      setCargando(false);
    }

    return () => {
      activo = false;
    };
  }, [esAdminValido]);

  if (!user || !tieneCredenciales() || sesionInvalida) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'Admin') {
    return <Navigate to="/" replace />;
  }

  if (cargando) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: '#fff' }}>
        Cargando panel de administración...
      </div>
    );
  }

  return <Outlet />;
}