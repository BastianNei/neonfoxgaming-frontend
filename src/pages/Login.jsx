import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/pages/login-register.css';
import { autenticar, establecerCredenciales, limpiarCredenciales } from '../services/api';
import { cargarCatalogo, cargarDatosAdmin } from '../services/adminData';

export function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value
    }));

    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevosErrores = {};

    const email = formData.email.trim();
    const password = formData.password.trim();

    // Validaciones básicas de formulario
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      nuevosErrores.email = 'El correo electrónico es obligatorio.';
    } else if (!emailRegex.test(email)) {
      nuevosErrores.email = 'Ingrese un correo electrónico válido.';
    }

    if (!password) {
      nuevosErrores.password = 'La contraseña es obligatoria.';
    }

    if (Object.keys(nuevosErrores).length > 0) {
      setErrors(nuevosErrores);
      return;
    }

    try {
      limpiarCredenciales();
      const usuarioEncontrado = await autenticar(email, password);
      if (usuarioEncontrado.estado === 'Inactivo') {
        setErrors({ email: 'Esta cuenta está desactivada.' });
        return;
      }

      establecerCredenciales(email, password);
      if (usuarioEncontrado.role === 'Admin') {
        await Promise.all([cargarCatalogo(), cargarDatosAdmin()]);
      }

      // Guardar sesión activa
      localStorage.setItem(
        'user',
        JSON.stringify({
          email: usuarioEncontrado.email,
          nombre: usuarioEncontrado.nombre || 'Usuario',
          role: usuarioEncontrado.role || 'Cliente'
        })
      );

      // Redirección según Rol
      if (usuarioEncontrado.role === 'Admin') {
        navigate('/admin/dashboard', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (error) {
      limpiarCredenciales();
      console.error('[Login] Error durante el proceso de autenticación:', error);
      setErrors({ email: error.message || 'No se pudo iniciar sesión. Revisa tus datos y que el backend esté activo.' });
    }
  };

  return (
    <div className="login-bg-container">
      <div className="btn-inicio">
        <Link to="/">Volver al Inicio</Link>
      </div>

      <main className="card-login">
        <header className="contenedor2">
          <h1 className="login-title">Iniciar Sesión</h1>
          <h2 className="login-subtitle">Inicio de sesión de Usuario</h2>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              placeholder="correo@ejemplo.com"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <input type="submit" value="Iniciar Sesión" className="btn-submit" />

          <p className="login-footer">
            ¿No tienes una cuenta?
            <Link to="/register" className="text-nextpage">
              Créala aquí
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}

export default Login;
