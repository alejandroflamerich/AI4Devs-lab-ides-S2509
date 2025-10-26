# LTI - Sistema de Seguimiento de Talento

Este proyecto es una aplicación full-stack con un frontend en React y un backend en Express usando Prisma como ORM. El frontend se inicia con Create React App y el backend está escrito en TypeScript.

## Explicación de Directorios y Archivos

- `backend/`: Contiene el código del lado del servidor escrito en Node.js.
  - `src/`: Contiene el código fuente para el backend.
    - `index.ts`: El punto de entrada para el servidor backend.
  - `prisma/`: Contiene el archivo de esquema de Prisma para ORM.
  - `tsconfig.json`: Archivo de configuración de TypeScript.
  - `.env`: Contiene las variables de entorno.
- `frontend/`: Contiene el código del lado del cliente escrito en React.
  - `src/`: Contiene el código fuente para el frontend.
  - `public/`: Contiene archivos estáticos como el archivo HTML e imágenes.
  - `build/`: Contiene la construcción lista para producción del frontend.
- `docker-compose.yml`: Contiene la configuración de Docker Compose para gestionar los servicios de tu aplicación.
- `README.md`: Este archivo contiene información sobre el proyecto e instrucciones sobre cómo ejecutarlo.

## Estructura del Proyecto

El proyecto está dividido en dos directorios principales: `frontend` y `backend`.

### Frontend

El frontend es una aplicación React y sus archivos principales están ubicados en el directorio `src`. El directorio `public` contiene activos estáticos y el directorio `build` contiene la construcción de producción de la aplicación.

### Backend

El backend es una aplicación Express escrita en TypeScript.
- El directorio `src` contiene el código fuente
- El directorio `prisma` contiene el esquema de Prisma.

## Primeros Pasos

Para comenzar con este proyecto, sigue estos pasos:

1. Clona el repositorio.
2. Instala las dependencias para el frontend y el backend:
```sh
cd frontend
npm install

cd ../backend
npm install
```
3. Construye el servidor backend:
```
cd backend
npm run build
````
4. Inicia el servidor backend:
```
cd backend
npm run dev 
```

5. En una nueva ventana de terminal, construye el servidor frontend:
```
cd frontend
npm run build
```
6. Inicia el servidor frontend:
```
cd frontend
npm start
```

El servidor backend estará corriendo en http://localhost:3010 y el frontend estará disponible en http://localhost:3000.

## Docker y PostgreSQL

Este proyecto usa Docker para ejecutar una base de datos PostgreSQL. Así es cómo ponerlo en marcha:

Instala Docker en tu máquina si aún no lo has hecho. Puedes descargarlo desde aquí.
Navega al directorio raíz del proyecto en tu terminal.
Ejecuta el siguiente comando para iniciar el contenedor Docker:
```
docker-compose up -d
```
Esto iniciará una base de datos PostgreSQL en un contenedor Docker. La bandera -d corre el contenedor en modo separado, lo que significa que se ejecuta en segundo plano.

Para acceder a la base de datos PostgreSQL, puedes usar cualquier cliente PostgreSQL con los siguientes detalles de conexión:
 - Host: localhost
 - Port: 5432
 - User: postgres
 - Password: password
 - Database: mydatabase

Por favor, reemplaza User, Password y Database con el usuario, la contraseña y el nombre de la base de datos reales especificados en tu archivo .env.

Para detener el contenedor Docker, ejecuta el siguiente comando:
```
docker-compose down
```

## Developer quickstart (recommended)

These are the commands used by the project maintainers to get a development environment up and running. The ticket uses pnpm examples; below are the pnpm commands plus npm equivalents where applicable.

Using pnpm (recommended if you use pnpm):

```bash
pnpm i
docker compose up -d
pnpm -C apps/api prisma:generate
pnpm -C apps/api prisma:migrate
pnpm -C apps/api db:seed
pnpm -C apps/api dev
pnpm -C apps/web dev
```

Using npm (if you prefer npm):

```powershell
# from repo root
cd backend
npm install
cd ..\apps\web
npm install
# start backend and web in separate terminals
cd backend
npm run dev
cd ..\apps\web
npm run dev
```

## Páginas y rutas que creamos

Durante el desarrollo añadimos varias páginas y rutas útiles en el frontend y endpoints en el backend. Aquí tienes una lista rápida y para qué sirve cada una:

- Dashboard (UI): `GET /` — Página principal con accesos rápidos. Desde aquí puedes navegar al formulario o al listado de candidatos.
- Dashboard (UI): `GET /` — Página principal con accesos rápidos. Desde aquí puedes navegar al formulario o al listado de candidatos.

Además, se añadió específicamente una página de Dashboard en la ruta `/` que actúa como punto de entrada visual: contiene botones para "Añadir Candidato" y "Ver Candidatos", y sirve como centro para las acciones principales del flujo.
- Formulario de nuevo candidato: `GET /candidates/new` — Formulario para rellenar los datos del candidato y subir su CV (PDF/DOCX). Envía un POST multipart a `POST /api/candidates`.
- Lista de candidatos: `GET /candidates` — Muestra los candidatos guardados con enlaces para descargar el CV subido.
- API (documentación mínima): `GET /api/docs` — Swagger UI con las operaciones principales (subida de candidato, health check, etc.).

Además, el backend expone los siguientes endpoints importantes:

- `GET /api/health` — Health-check que devuelve `{ "status": "ok" }`.
- `POST /api/candidates` — Endpoint multipart/form-data para crear un candidato y guardar el CV en disco (límite 5MB, PDF/DOCX).
- `GET /api/candidates` — Devuelve la lista de candidatos (id, nombre, email, teléfono, fecha y nombre de archivo CV).
- `GET /api/candidates/:id/cv` — Descarga el archivo CV asociado al candidato.

Estas páginas están integradas con una barra de navegación superior para facilitar la navegabilidad entre Dashboard, Formulario y Lista de Candidatos.

## Menú adicional y navegación

Se añadió una barra de menú (topbar) en las páginas de `candidates` y en el formulario para regresar al dashboard y para navegar entre las páginas relacionadas. Esto mejora la experiencia de desarrollo y pruebas manuales.

## Tickets y prompts

Durante la implementación se trabajaron 3 tickets de forma incremental. Cada ticket contiene el enunciado/prompts que usamos para desarrollar la funcionalidad correspondiente. Puedes encontrar los prompts y la descripción de cada ticket en la carpeta `tickets/` en la raíz del repositorio.

- Ticket 1: (ver `tickets/01-backend-prisma-*`)
- Ticket 2: (ver `tickets/02-frontend-form-*`)
- Ticket 3: (ver `tickets/03-dx-docs-*`)

Revisa esa carpeta para ver los prompts completos y la evolución paso a paso del trabajo.
