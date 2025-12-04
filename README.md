📘 Protec-Viotic — Aplicaciones Híbridas (DWN4AV)

Proyecto desarrollado para la materia Aplicaciones Híbridas de la Escuela Da Vinci.
Incluye un backend en Node.js + Express + MongoDB y un frontend SPA en React + Vite que consume la API mediante fetch/axios.

🚀 Descripción del Proyecto

Protec-Viotic es una aplicación web que funciona como catálogo de planes de antivirus.

Permite:
Ver todos los planes disponibles
Ver información detallada de cada plan
Iniciar sesión (con rol user o admin)
Los usuarios con rol admin acceden a un panel de administración donde pueden:
Crear planes
Editar planes
Eliminar planes

Es una SPA moderna con diseño responsive utilizando TailwindCSS, componentes reutilizables, rutas protegidas y manejo de estado básico mediante localStorage.

------------------------------------------------------------------------------------------------------------------------------------------------

🛠 Tecnologías Utilizadas

📌 Frontend
React 18
React Router DOM
Vite
TailwindCSS
Fetch API / Axios
LocalStorage para autenticación


📌 Backend
Node.js + Express
MongoDB + Mongoose
Dotenv
CORS
Rutas RESTful
Control de errores
Modelo de usuarios, vendors y planes

------------------------------------------------------------------------------------------------------------------------------------------------

⚙️ Requisitos Previos

Antes de ejecutar el proyecto, necesitás tener instalado:

Node.js (v18 o superior)
npm o yarn
MongoDB local o Atlas

------------------------------------------------------------------------------------------------------------------------------------------------

🧱 Backend — Cómo levantarlo

Entrar a la carpeta del backend:
cd backend

Instalar dependencias:
npm install

Crear archivo .env:
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/parcial_hibridas
JWT_SECRET=clave_super_secreta

Ejecutar el servidor:
npm run dev

El backend levantará en: http://localhost:3000

------------------------------------------------------------------------------------------------------------------------------------------------

🧱 Frontend — Cómo levantarlo

Entrar a la carpeta del frontend:
cd frontend/protec-viotic-front

Instalar dependencias:
npm install

Ejecutar Vite:
npm run dev

La aplicación abrirá en: http://localhost:5173

------------------------------------------------------------------------------------------------------------------------------------------------

🔐 Autenticación

El proyecto maneja autenticación mediante login:
Al loguearse, se guarda en localStorage:

token
user
role
Roles:
user → acceso normal
admin → acceso al panel de administración

USUARIO ADMIN

prueba@example.com
admin123

USUARIO USER

SARA USUARIO
saraza@prueba.com
asdasd


------------------------------------------------------------------------------------------------------------------------------------------------

🎨 Diseño y Estilo

Navbar con logo
Footer institucional
TailwindCSS completamente integrado
Dashboard admin moderno con cards + tabla
Favicon personalizado
Animaciones suaves
