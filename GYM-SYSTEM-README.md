# 🏋️ Sistema de Gestión de Gimnasio - Backend & Frontend

## 📁 Estructura del Proyecto

```
portafolio/
├── gym-front/          # Frontend Next.js
│   ├── app/            # Pages y rutas
│   ├── components/     # Componentes React
│   ├── lib/            # Utilidades y configuración API
│   ├── services/       # Servicios para consumir API
│   └── .env.local      # Variables de entorno
│
└── gym-backend/        # Backend Node.js + Express + SQLite
    ├── src/
    │   ├── routes/     # Rutas de la API
    │   ├── middlewares/# Middlewares (auth, etc)
    │   ├── database.ts # Configuración BD
    │   ├── seed.ts     # Datos de ejemplo
    │   └── index.ts    # Punto de entrada
    ├── .env            # Variables de entorno
    └── database.sqlite # Base de datos (se crea automáticamente)
```

## 🚀 Inicio Rápido

### 1. Backend

```bash
cd gym-backend
npm install
npm run dev
```

**Puerto**: `http://localhost:3001`

**Usuario por defecto**:

- Email: `admin@gym.com`
- Password: `admin123`

### 2. Frontend

```bash
cd gym-front
npm install
npm run dev
```

**Puerto**: `http://localhost:3000`

## 📦 Tecnologías

### Backend

- **Node.js** + **TypeScript**
- **Express** - Framework web
- **SQLite3** - Base de datos
- **JWT** - Autenticación
- **Bcrypt** - Encriptación de contraseñas
- **Express Validator** - Validación de datos
- **CORS** - Configuración CORS

### Frontend

- **Next.js 15** - Framework React
- **React 19** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos
- **Radix UI** - Componentes UI
- **Axios** - Cliente HTTP
- **Lucide React** - Iconos

## 🗄️ Base de Datos

### Tablas Creadas

1. **users** - Usuarios del sistema (admins)
2. **clients** - Clientes del gimnasio
3. **trainers** - Entrenadores
4. **trainer_schedules** - Horarios de entrenadores
5. **membership_plans** - Planes de membresía
6. **client_memberships** - Membresías activas de clientes
7. **inventory** - Inventario de productos
8. **machines** - Máquinas del gimnasio
9. **machine_maintenance** - Historial de mantenimiento
10. **transactions** - Transacciones financieras
11. **access_logs** - Registro de accesos

## 🔌 API Endpoints

### Autenticación

- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario

### Clientes

- `GET /api/clients` - Listar todos
- `GET /api/clients/:id` - Obtener por ID
- `POST /api/clients` - Crear
- `PUT /api/clients/:id` - Actualizar
- `DELETE /api/clients/:id` - Eliminar

### Entrenadores

- `GET /api/trainers` - Listar todos
- `GET /api/trainers/:id` - Obtener por ID
- `POST /api/trainers` - Crear
- `PUT /api/trainers/:id` - Actualizar
- `DELETE /api/trainers/:id` - Eliminar
- `GET /api/trainers/:id/schedules` - Horarios
- `POST /api/trainers/:id/schedules` - Agregar horario
- `DELETE /api/trainers/:trainerId/schedules/:scheduleId` - Eliminar horario

### Membresías

- `GET /api/memberships/plans` - Planes disponibles
- `POST /api/memberships/plans` - Crear plan
- `PUT /api/memberships/plans/:id` - Actualizar plan
- `GET /api/memberships/clients/:clientId` - Membresías de cliente
- `POST /api/memberships` - Asignar membresía
- `PUT /api/memberships/:id` - Actualizar membresía

### Inventario

- `GET /api/inventory` - Listar items
- `POST /api/inventory` - Crear item
- `PUT /api/inventory/:id` - Actualizar item
- `DELETE /api/inventory/:id` - Eliminar item

### Máquinas

- `GET /api/machines` - Listar máquinas
- `POST /api/machines` - Crear máquina
- `PUT /api/machines/:id` - Actualizar máquina
- `DELETE /api/machines/:id` - Eliminar máquina
- `GET /api/machines/:id/maintenance` - Historial mantenimiento
- `POST /api/machines/:id/maintenance` - Registrar mantenimiento

### Finanzas

- `GET /api/finances` - Listar transacciones
- `POST /api/finances` - Crear transacción
- `GET /api/finances/summary` - Resumen financiero

### Control de Acceso

- `GET /api/access` - Registros de acceso
- `GET /api/access/active` - Clientes activos ahora
- `POST /api/access/entry` - Registrar entrada
- `PUT /api/access/:id/exit` - Registrar salida

### Dashboard

- `GET /api/dashboard/stats` - Estadísticas generales

## 🔒 Autenticación

Todas las rutas (excepto login) requieren token JWT en el header:

```
Authorization: Bearer <token>
```

El token se obtiene al hacer login y expira en 7 días.

## 📝 Servicios Frontend

Ya están creados en `gym-front/services/`:

- `auth.service.ts` - Autenticación
- `client.service.ts` - Gestión de clientes
- `trainer.service.ts` - Gestión de entrenadores

### Ejemplo de uso:

```typescript
import { trainerService } from "@/services/trainer.service";
import { toast } from "sonner";

const loadTrainers = async () => {
  try {
    const trainers = await trainerService.getAll();
    console.log(trainers);
  } catch (error) {
    toast.error("Error al cargar entrenadores");
  }
};
```

## 🧪 Testing de la API

### Con curl (Windows PowerShell):

```powershell
# Login
curl -X POST http://localhost:3001/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{"email":"admin@gym.com","password":"admin123"}'

# Obtener entrenadores (reemplaza TOKEN)
curl http://localhost:3001/api/trainers `
  -H "Authorization: Bearer TOKEN"
```

### Con Postman o Thunder Client:

1. Importar endpoints desde `http://localhost:3001/api`
2. Configurar Authorization como "Bearer Token"
3. Usar el token obtenido del login

## 📊 Datos de Ejemplo

Para poblar la base de datos con datos de ejemplo:

```bash
cd gym-backend
npm run seed
```

Esto agregará:

- 4 clientes de ejemplo
- 4 entrenadores con sus datos
- 5 planes de membresía
- 5 items de inventario
- 4 máquinas

## 🔧 Configuración

### Backend (.env)

```
PORT=3001
NODE_ENV=development
JWT_SECRET=tu_clave_secreta_muy_segura
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
DATABASE_PATH=./database.sqlite
```

### Frontend (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## 📈 Próximos Pasos

### Desarrollo Inmediato:

1. ✅ Integrar página de entrenadores con API
2. ✅ Integrar página de clientes con API
3. ⏳ Integrar membresías, inventario, máquinas
4. ⏳ Implementar dashboard con datos reales
5. ⏳ Agregar filtros y búsqueda

### Mejoras:

1. Implementar React Query para cache
2. Agregar paginación en listados
3. Implementar subida de imágenes
4. Agregar reportes y gráficos
5. Notificaciones push

### Producción:

1. Migrar a PostgreSQL o MySQL
2. Configurar SSL/HTTPS
3. Implementar rate limiting
4. Configurar CI/CD
5. Deploy a producción (Vercel + Railway/Render)

## 🐛 Troubleshooting

### Backend no inicia

- Verificar que el puerto 3001 esté libre
- Revisar el archivo .env
- Verificar instalación de dependencias

### Frontend no conecta con backend

- Verificar que backend esté corriendo
- Revisar CORS en backend
- Verificar .env.local en frontend
- Limpiar cache del navegador

### Error de autenticación

- Verificar que el token esté en localStorage
- Token puede haber expirado (7 días)
- Hacer login nuevamente

## 📞 Soporte

- **Backend**: Puerto 3001
- **Frontend**: Puerto 3000
- **Logs**: Ambos servidores muestran logs en consola

## 🎉 ¡Listo!

Tu sistema está completamente configurado y listo para usar. El backend tiene una API REST completa y el frontend ya tiene los servicios configurados para consumirla.

**Happy coding! 💪🏋️‍♂️**
