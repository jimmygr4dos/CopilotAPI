# API REST de Tareas (ToDo) con Express – Generada con GitHub Copilot

API REST básica para gestionar tareas (ToDo) construida con **Node.js + Express**, utilizando un **arreglo en memoria** como fuente de datos.  
La estructura inicial fue generada mediante **GitHub Copilot** usando el prompt incluido más adelante.

## 🚀 Características principales

- CRUD completo de tareas.
- Sin base de datos (almacenamiento temporal en memoria).
- Estructura generada automáticamente por Copilot:
  - `app.js` – configuración básica de Express + manejo genérico de errores.
  - `routes/tasks.routes.js` – define todos los endpoints.
  - `models/task.model.js` – define el modelo Task basado en un esquema.
- Validaciones básicas incluidas (title requerido, priority válida, etc.)

## 📁 Estructura del proyecto

```
.
├─ app.js
├─ package.json
├─ routes
│  └─ tasks.routes.js
└─ models
   └─ task.model.js
```

## 📦 Instalación

```
npm install
npm run dev
```

La API se expone por defecto en: http://localhost:3000

## 📚 Modelo de datos `Task`

```json
{
  "id": "uuid",
  "title": "string",
  "description": "string",
  "completed": "boolean",
  "priority": "low|medium|high",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

## 🔗 Endpoints

### GET /tasks
Devuelve todas las tareas.

### GET /tasks/:id
Busca una tarea por id (404 si no existe).

### POST /tasks
Crea una tarea. Validaciones:
- title obligatorio
- priority: low|medium|high

### PUT /tasks/:id
Actualiza campos enviados y updatedAt.

### DELETE /tasks/:id
Elimina una tarea (404 si no existe).

## 🤖 Prompt usado en GitHub Copilot

```json
Genera la estructura inicial de una API REST con Express para gestionar tareas (ToDo).

Requisitos:
Crear app.js con configuración básica de Express (JSON, manejo de errores genérico).
Crear carpeta routes con archivo tasks.routes.js.
Crear carpeta models con archivo task.model.js.
No uses base de datos aún, sólo prepara el esqueleto.

Crea el modelo Task en javascript basado en este equema de datos:
{
"id": "uuid",
"title": "string",
"description": "string",
"completed": "boolean",
"priority": "low|medium|high",
"createdAt": "timestamp",
"updatedAt": "timestamp"
}

Implementa la lógica completa de los endpoints de tareas usando un arreglo en memoria tasks: Task[] como fuente de datos.
Reglas:
GET /tasks: devolver todas las tareas.
GET /tasks/:id: buscar por id (uuid); si no existe, devolver 404 con JSON { error: 'Task not found' }.
POST /tasks:
Validar title (obligatorio, string no vacío).
priority sólo puede ser low, medium o high.
Generar id (uuid), completed = false, y setear createdAt y updatedAt con la fecha actual.
PUT /tasks/:id: actualizar title, description, completed, priority, y actualizar updatedAt.
DELETE /tasks/:id: eliminar la tarea; si no existe, responder 404.
```

## 📄 Licencia

MIT
