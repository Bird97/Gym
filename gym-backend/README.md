# Gym Management Backend API

Backend completo para sistema de gestión de gimnasio desarrollado con Node.js, Express, TypeScript y SQLite.

## 🚀 Características

- ✅ Autenticación con JWT
- ✅ Gestión de clientes
- ✅ Gestión de entrenadores y horarios
- ✅ Planes de membresía
- ✅ Control de inventario
- ✅ Gestión de máquinas y mantenimiento
- ✅ Control financiero (ingresos y gastos)
- ✅ Control de acceso al gimnasio
- ✅ Dashboard con estadísticas

## 📋 Requisitos

- Node.js 18+ (compatible con Node 22.14)
- npm o yarn

## 🛠️ Instalación

1. Clonar o descargar el proyecto

2. Instalar dependencias:

```bash
npm install
```

3. Configurar variables de entorno:
   Editar el archivo `.env` con tus configuraciones:

```
PORT=3001
NODE_ENV=development
JWT_SECRET=tu_clave_secreta_muy_segura
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
DATABASE_PATH=./database.sqlite
```

## � Documentación de la API

La documentación con Swagger/OpenAPI está disponible en `http://localhost:3001/api/docs` una vez que el servidor está en marcha. Se generan automáticamente a partir de comentarios en los archivos de rutas.

## �🚀 Uso

### Modo desarrollo:

```bash
npm run dev
```

### Compilar TypeScript:

```bash
npm run build
```

### Modo producción:

```bash
npm start
```

## 📚 API Endpoints

### Autenticación

- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario admin

**Usuario por defecto:**

- Email: `admin@gym.com`
- Password: `admin123`

### Clientes

- `GET /api/clients` - Obtener todos los clientes
- `GET /api/clients/:id` - Obtener cliente por ID
- `POST /api/clients` - Crear cliente
- `PUT /api/clients/:id` - Actualizar cliente
- `DELETE /api/clients/:id` - Eliminar cliente
- `GET /api/clients/:id/memberships` - Obtener membresías del cliente

### Entrenadores

- `GET /api/trainers` - Obtener todos los entrenadores
- `GET /api/trainers/:id` - Obtener entrenador por ID
- `POST /api/trainers` - Crear entrenador
- `PUT /api/trainers/:id` - Actualizar entrenador
- `DELETE /api/trainers/:id` - Eliminar entrenador
- `GET /api/trainers/:id/schedules` - Obtener horarios del entrenador
- `POST /api/trainers/:id/schedules` - Agregar horario
- `PUT /api/trainers/schedules/:scheduleId` - Actualizar horario
- `DELETE /api/trainers/schedules/:scheduleId` - Eliminar horario

### Membresías

- `GET /api/memberships/plans` - Obtener planes de membresía
- `POST /api/memberships/plans` - Crear plan
- `GET /api/memberships` - Obtener membresías de clientes
- `POST /api/memberships` - Asignar membresía a cliente
- `PUT /api/memberships/:id` - Actualizar membresía

### Inventario

- `GET /api/inventory` - Obtener inventario
- `POST /api/inventory` - Agregar item
- `PUT /api/inventory/:id` - Actualizar item
- `DELETE /api/inventory/:id` - Eliminar item

### Máquinas

- `GET /api/machines` - Obtener máquinas
- `POST /api/machines` - Agregar máquina
- `PUT /api/machines/:id` - Actualizar máquina
- `DELETE /api/machines/:id` - Eliminar máquina
- `GET /api/machines/:id/maintenance` - Obtener historial de mantenimiento
- `POST /api/machines/:id/maintenance` - Registrar mantenimiento

### Finanzas

- `GET /api/finances/transactions` - Obtener transacciones
- `POST /api/finances/transactions` - Registrar transacción
- `GET /api/finances/summary` - Resumen financiero
- `GET /api/finances/income-by-category` - Ingresos por categoría
- `GET /api/finances/expenses-by-category` - Gastos por categoría
- `DELETE /api/finances/transactions/:id` - Eliminar transacción

### Control de Acceso

- `GET /api/access` - Obtener registros de acceso
- `POST /api/access/entry` - Registrar entrada
- `PUT /api/access/exit/:id` - Registrar salida
- `GET /api/access/active` - Clientes actualmente en el gimnasio
- `GET /api/access/stats` - Estadísticas de acceso

### Dashboard

- `GET /api/dashboard/stats` - Estadísticas generales
- `GET /api/dashboard/revenue-chart` - Gráfico de ingresos
- `GET /api/dashboard/recent-activity` - Actividad reciente
- `GET /api/dashboard/top-clients` - Top clientes por asistencia

## 🔐 Autenticación

Todas las rutas (excepto `/api/auth/login` y `/api/auth/register`) requieren autenticación mediante JWT.

Incluir el token en el header:

```
Authorization: Bearer <token>
```

## 📦 Base de Datos

SQLite se inicializa automáticamente al iniciar el servidor. El archivo de base de datos se crea en la raíz del proyecto como `database.sqlite`.

## 🏗️ Estructura del Proyecto

```
src/
├── index.ts              # Punto de entrada
├── database.ts           # Configuración de SQLite
├── middlewares/
│   └── auth.middleware.ts
└── routes/
    ├── auth.routes.ts
    ├── client.routes.ts
    ├── trainer.routes.ts
    ├── membership.routes.ts
    ├── inventory.routes.ts
    ├── machine.routes.ts
    ├── finance.routes.ts
    ├── access.routes.ts
    └── dashboard.routes.ts
```

## 🤝 Integración con Frontend

Este backend está diseñado para trabajar con el frontend en Next.js ubicado en `../gym-front`.

Asegúrate de que el frontend apunte a `http://localhost:3001` para las peticiones API.

## 📝 Licencia

ISC
