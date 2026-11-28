# Neon Fox Gaming - Backend

API REST para el sistema de comercio electrónico Neon Fox Gaming. Gestiona el catálogo de productos, categorías, usuarios, autenticación y procesamiento de pedidos.

Desarrollado con Java 21 y Spring Boot 4, utilizando PostgreSQL como base de datos relacional en producción (H2 para pruebas) y Swagger/OpenAPI para la documentación de endpoints.

## Entornos

* **Producción (Render):** https://neonfoxgaming-backend.onrender.com
* **Health Check:** https://neonfoxgaming-backend.onrender.com/api/health
* **Documentación Swagger (Producción):** https://neonfoxgaming-backend.onrender.com/swagger-ui/index.html
* **Documentación Swagger (Local):** http://localhost:8080/swagger-ui.html

## Requisitos previos

* Java JDK 21 (`JAVA_HOME` configurado)
* Maven 3.9+ (o utilizar el wrapper `./mvnw` incluido en el proyecto)
* PostgreSQL (local o instancia remota en Neon)

## Ejecución en local

Clonar el repositorio y ejecutar el proyecto mediante el wrapper de Maven:

```bash
# Linux / macOS
./mvnw spring-boot:run

# Windows
mvnw.cmd spring-boot:run
```

Por defecto, el servidor inicia en el puerto `8080`.

## Arquitectura del proyecto

El proyecto sigue una arquitectura en capas estándar de Spring Boot:

* **Controladores v1 (`/api/v1/...`):** Exponen endpoints que retornan objetos JSON planos mediante DTOs.
* **Controladores v2 (`/api/v2/...`):** Exponen endpoints bajo el estándar HAL / HATEOAS (`application/hal+json`) utilizando `EntityModel`, `CollectionModel` y assemblers.
* **Servicios:** Contienen la lógica de negocio, validaciones de inventario, cálculo de totales y reglas de creación de pedidos.
* **Repositorios:** Capa de acceso a datos implementada con Spring Data JPA.
* **Seguridad:** Configuración stateless mediante Spring Security con autenticación HTTP Basic y encriptación de contraseñas con BCrypt.

## Endpoints principales

### Versión 1 (`/api/v1`)

| Recurso | Métodos y rutas |
| :--- | :--- |
| **Autenticación** | `POST /api/v1/auth/login`, `POST /api/v1/auth/registro` |
| **Productos** | `GET /`, `GET /{id}`, `GET /stock-critico?umbral=`, `POST /`, `PUT /{id}`, `DELETE /{id}` |
| **Categorías** | `GET /`, `GET /{id}`, `POST /`, `PUT /{id}`, `DELETE /{id}` |
| **Usuarios** | `GET /`, `GET /{id}`, `GET /email/{email}`, `POST /`, `PUT /{id}`, `DELETE /{id}` |
| **Pedidos** | `GET /`, `GET /{codigo}`, `POST /`, `PATCH /{codigo}/estado` |
| **Monitoreo** | `GET /api/health` |

### Versión 2 (`/api/v2`)

Mantiene la misma estructura de recursos que la versión 1, incorporando enlaces hipermedia (`_links`) en las respuestas y cabeceras `Location` en las operaciones de creación (`201 Created`).

## Seguridad y roles

* **Rutas públicas:** `OPTIONS /**`, `/api/health`, documentación Swagger/OpenAPI, `/api/v*/auth/**`, consultas `GET` de productos y categorías, creación de pedidos (`POST`) y consulta de pedido por código (`GET /{codigo}`).
* **Rutas protegidas:** El resto de operaciones (`POST`, `PUT`, `PATCH`, `DELETE` y listados administrativos) requieren autenticación con rol `ADMIN`.

### Usuarios de prueba

Al iniciar la aplicación con la base de datos vacía, se cargan los siguientes usuarios por defecto:

| Rol | Correo | Contraseña |
| :--- | :--- | :--- |
| Administrador | `admin@neonfox.com` | `admin123` |
| Cliente | `cliente@neonfox.com` | `cliente123` |

## Variables de entorno

El archivo `application.properties` lee las siguientes variables de entorno (en local pueden definirse dentro de un archivo `.env` en la raíz del proyecto):

| Variable | Descripción | Valor por defecto |
| :--- | :--- | :--- |
| `DB_URL` | Cadena de conexión JDBC a PostgreSQL | Requerida |
| `DB_USERNAME` | Usuario de la base de datos | Requerida |
| `DB_PASSWORD` | Contraseña de la base de datos | Requerida |
| `PORT` | Puerto HTTP del servidor | `8080` |
| `CORS_ORIGINS` | Orígenes permitidos separados por coma | `http://localhost:5173,http://localhost:3000,http://localhost:4200` |

## Despliegue con Docker

El repositorio incluye un `Dockerfile` multi-etapa basado en Maven y Eclipse Temurin 21 JRE:

```bash
docker build -t neonfoxgaming-backend .
docker run -p 8080:8080 \
  -e DB_URL=jdbc:postgresql://host:5432/neondb \
  -e DB_USERNAME=usuario \
  -e DB_PASSWORD=clave \
  neonfoxgaming-backend
```

## Pruebas

Las pruebas de integración se ejecutan contra una base de datos H2 en memoria utilizando el perfil `test`:

```bash
./mvnw test
```
