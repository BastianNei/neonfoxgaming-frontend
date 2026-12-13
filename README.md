# Neon Fox Gaming - Frontend

Aplicación web de tipo Single Page Application (SPA) desarrollada con React y Vite para el comercio electrónico Neon Fox Gaming. Implementa el catálogo público de productos, carrito de compras, flujo de compra con simulación de pago, autenticación de usuarios, subida de imágenes `.webp` a ImgBB (vía backend) y un panel de administración protegido por rol.

## Requisitos previos

- Node.js 18 o superior
- npm (incluido con Node.js)
- Instancia de la API backend en ejecución

## Instalación y ejecución local

1. Clonar el repositorio e ingresar al directorio del proyecto:

```bash
git clone <url-del-repositorio>
cd neonfoxgaming-frontend
```

2. Instalar las dependencias:

```bash
npm install
```

3. Crear un archivo `.env` en la raíz del proyecto configurando la URL del backend:

```env
VITE_API_URL=http://localhost:8080
```

4. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

### Scripts disponibles

```bash
npm run dev        # Servidor de desarrollo con recarga en caliente
npm run build      # Compilación para producción en la carpeta dist/
npm run preview    # Vista previa local de la compilación de producción
npm run lint       # Revisión de código con ESLint
npm run test       # Ejecución única de pruebas unitarias con Karma y Jasmine
npm run test:watch # Ejecución de pruebas en modo observación
```

## Stack tecnológico

| Capa | Tecnología | Versión |
| :--- | :--- | :--- |
| Framework UI | React | `^19.2.8` |
| Empaquetador | Vite | `^8.3.0` |
| Enrutamiento | `react-router-dom` | `^7.18.4` |
| Estilos | Bootstrap / `react-bootstrap` / CSS propio | `^5.3.8` / `^2.10.10` |
| Gestión de estado | React Hooks (`useState`, `useEffect`, `useCallback`) | — |
| Cliente HTTP | `fetch` nativo mediante wrapper `solicitar()` y `subirImagenWebp()` | — |
| Linting | ESLint | `^10.x` |
| Pruebas | Karma + Jasmine + Testing Library | — |

## Estructura del proyecto

```text
├── index.html
├── vite.config.js
├── package.json
├── karma.conf.cjs
└── src/
    ├── main.jsx                  # Punto de entrada, BrowserRouter y carga de estilos
    ├── App.jsx                   # Definición de rutas y estado global del carrito
    ├── components/
    │   ├── atoms/                # Componentes básicos reutilizables
    │   ├── organisms/            # Navbar, ProductCard, PaymentSimulation
    │   ├── template/             # PlantillaBase (tienda) y PlantillaAdmin (panel)
    │   ├── admin/                # EncabezadoAdmin, ProductoForm y elementos del panel
    │   └── RequireAdmin.jsx      # Protección de rutas para rol Administrador
    ├── pages/
    │   ├── Home.jsx              # Vista principal, carrusel y productos destacados
    │   ├── Products.jsx          # Catálogo general con filtros
    │   ├── ProductsDetail.jsx    # Detalle de producto, galería y selector de cantidad
    │   ├── Carrito.jsx           # Gestión del carrito de compras
    │   ├── Checkout.jsx          # Formulario de despacho y simulación de pago
    │   ├── PurchaseResult.jsx    # Confirmación de compra y detalle de boleta
    │   ├── Login.jsx             # Inicio de sesión
    │   ├── Register.jsx          # Registro de nuevos usuarios
    │   ├── Nosotros.jsx          # Información institucional
    │   ├── Blogs.jsx             # Listado de artículos
    │   ├── Contactos.jsx         # Formulario de contacto
    │   └── AdminPages/           # Vistas de gestión del panel de administración
    ├── services/
    │   ├── api.js                # Cliente HTTP, cabeceras y subida de imágenes (.webp)
    │   └── adminData.js          # Gestión de datos de catálogo, usuarios y órdenes
    └── styles/                   # Hojas de estilo globales y específicas por vista
```

## Funcionalidades principales

### Tienda pública

- **Catálogo y detalle:** Listado de productos con precios formateados en pesos chilenos (CLP), galería de imágenes y control de cantidad limitado según stock disponible.
- **Carrito y checkout:** Modificación de cantidades con validación de inventario, formulario de envío con selector dependiente de Región y Comuna, y simulación de pago.
- **Comprobante:** Visualización de boleta digital tras confirmar la orden en `/compra/:estado`.
- **Autenticación:** Inicio de sesión y registro conectados a la API REST, redirigiendo según el rol del usuario.

### Panel de administración (`/admin`)

- **Dashboard:** Resumen general de órdenes, ingresos, productos registrados, stock crítico y usuarios.
- **Gestión de órdenes:** Listado de pedidos, actualización de estados (`Pagada`, `Enviada`, `Entregada`, `Cancelada`) y vista de boleta.
- **Gestión de catálogo:** Operaciones CRUD de productos, categorías, subida de imágenes `.webp` hacia ImgBB (vía `/api/v2/productos/upload-imagen`) y monitoreo de stock crítico.
- **Gestión de usuarios y reportes:** Administración de cuentas, historial de compras por cliente e indicadores de ventas.

## Rutas de la aplicación

### Vistas públicas

| Ruta | Descripción |
| :--- | :--- |
| `/` | Página de inicio |
| `/products` | Catálogo de productos |
| `/products/:id` | Detalle de producto |
| `/carrito` | Carrito de compras |
| `/checkout` | Proceso de pago y despacho |
| `/compra/:estado` | Resultado de la transacción |
| `/login` | Inicio de sesión |
| `/register` | Registro de usuario |
| `/nosotros` | Información de la tienda |
| `/blogs`, `/caso1` – `/caso5` | Sección de artículos |
| `/contactos` | Página de contacto |

### Vistas de administración

| Ruta | Descripción |
| :--- | :--- |
| `/admin`, `/admin/dashboard` | Panel principal con métricas |
| `/admin/ordenes`, `/admin/ordenes/:codigo` | Listado de órdenes y boleta |
| `/admin/productos`, `/nuevo`, `/editar/:id`, `/:id` | Administración de productos |
| `/admin/productos-criticos` | Alertas de inventario bajo |
| `/admin/categorias`, `/nueva`, `/editar/:id` | Administración de categorías |
| `/admin/usuarios`, `/nuevo`, `/editar/:id`, `/:id`, `/:id/compras` | Administración de usuarios e historial |
| `/admin/reportes` | Reportes de ventas |
| `/admin/perfil`, `/admin/buscar`, `/admin/ayuda`, `/admin/configuracion` | Herramientas complementarias del panel |

## Variables de entorno

| Variable | Descripción | Valor por defecto |
| :--- | :--- | :--- |
| `VITE_API_URL` | URL base de la API REST del backend | `http://localhost:8080` |

## Despliegue

Para desplegar en plataformas de hosting estático o serverless (como Vercel):

1. Configurar el comando de construcción (`npm run build`) y el directorio de salida (`dist`).
2. Definir la variable de entorno `VITE_API_URL` apuntando al dominio del backend desplegado.
3. Asegurar que el archivo `vercel.json` en la raíz redirija las rutas al punto de entrada SPA:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
