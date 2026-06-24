# Task Manager App

Aplicación web fullstack para gestionar tareas personales con autenticación de usuarios.

## Características

- Registro e inicio de sesión con autenticación JWT
- Crear, editar, eliminar y filtrar tareas
- Estados de tarea: Pendiente, En Progreso, Completada
- Sesión persistente con localStorage
- Rutas protegidas en frontend y backend
- Cierre de sesión automático al expirar el token

## Stack tecnológico

| Capa          | Tecnología                     |
| ------------- | ------------------------------ |
| Frontend      | React.js + Vite + React Router |
| Backend       | Node.js + Express.js           |
| Base de datos | MySQL                          |
| Autenticación | JWT + bcryptjs                 |
| HTTP Client   | Axios                          |

## Arquitectura

```
task-manager/
├── client/          # Frontend React
│   └── src/
│       ├── components/   # TaskCard, TaskForm, TaskList, Navbar
│       ├── pages/        # LoginPage, RegisterPage, DashboardPage
│       ├── context/      # AuthContext (estado global de sesión)
│       └── services/     # api.js (instancia de axios con interceptores)
└── server/          # Backend Express
    ├── config/      # Conexión MySQL
    ├── controllers/ # Lógica de negocio
    ├── middleware/  # Verificación JWT
    ├── models/      # Consultas SQL
    └── routes/      # Definición de endpoints
```

## Instalación y uso local

### Requisitos

- Node.js v18+
- MySQL 8+

### 1. Clonar el repositorio

```bash
git clone https://github.com/luissj21/task-manager.git
cd task-manager
```

### 2. Configurar el backend

```bash
cd server
npm install
```

Crea el archivo `server/.env`:

```
PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=task_manager
JWT_SECRET=una_clave_secreta_larga
```

### 3. Crear la base de datos

Ejecuta el SQL de `server/database.sql` en tu cliente MySQL.

### 4. Configurar el frontend

```bash
cd ../client
npm install
```

Crea el archivo `client/.env`:

```
VITE_API_URL=http://localhost:4000/api
```

### 5. Correr la aplicación

En una terminal:

```bash
cd server && npm run dev
```

En otra terminal:

```bash
cd client && npm run dev
```

Abre `http://localhost:5173` en tu navegador.

## Endpoints de la API

| Método | Ruta                 | Descripción                | Auth |
| ------ | -------------------- | -------------------------- | ---- |
| POST   | `/api/auth/register` | Registro de usuario        | No   |
| POST   | `/api/auth/login`    | Login, devuelve JWT        | No   |
| GET    | `/api/tasks`         | Obtener tareas del usuario | Sí   |
| POST   | `/api/tasks`         | Crear tarea                | Sí   |
| PUT    | `/api/tasks/:id`     | Actualizar tarea           | Sí   |
| DELETE | `/api/tasks/:id`     | Eliminar tarea             | Sí   |
