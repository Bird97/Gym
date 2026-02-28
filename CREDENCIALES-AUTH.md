# Credenciales de Autenticación

## Usuario Administrador por Defecto

Al inicializar la base de datos, se crea automáticamente un usuario administrador:

```
Email: admin@gym.com
Contraseña: admin123
```

## Flujo de Autenticación

### 1. Login

- **Endpoint**: `POST http://localhost:3001/api/auth/login`
- **Body**:

```json
{
  "email": "admin@gym.com",
  "password": "admin123"
}
```

- **Respuesta exitosa**:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@gym.com",
    "role": "admin"
  }
}
```

### 2. Uso del Token

El token JWT se guarda automáticamente en `localStorage` y se incluye en todas las peticiones subsiguientes mediante el interceptor de Axios:

```
Authorization: Bearer <token>
```

### 3. Protección de Rutas

- Todas las rutas excepto `/login` están protegidas por el componente `AuthGuard`
- Si no hay token válido, el usuario es redirigido automáticamente a `/login`
- Al cerrar sesión (`logout`), se elimina el token y se redirige a `/login`

## Crear Nuevos Usuarios

### Registro (solo para administradores)

- **Endpoint**: `POST http://localhost:3001/api/auth/register`
- **Body**:

```json
{
  "username": "nuevo_admin",
  "email": "nuevo@gym.com",
  "password": "password123",
  "role": "admin"
}
```

## Variables de Entorno

### Backend (.env)

```env
JWT_SECRET=gym_admin_jwt_secret_key_2026_change_in_production_a8f9d2e1c4b7
JWT_EXPIRES_IN=7d
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Seguridad

⚠️ **IMPORTANTE**:

- Cambia el `JWT_SECRET` en producción por una clave más segura y única
- En producción, usa HTTPS para todas las comunicaciones
- Considera implementar refresh tokens para sesiones de larga duración
- Implementa rate limiting para prevenir ataques de fuerza bruta
- Hashea las contraseñas con bcrypt (ya implementado con factor de costo 10)

## Pruebas de Integración

### 1. Iniciar Backend

```bash
cd gym-backend
npm run dev
```

### 2. Iniciar Frontend

```bash
cd gym-front
npm run dev
```

### 3. Acceder a la Aplicación

1. Navega a `http://localhost:3000`
2. Serás redirigido automáticamente a `/login`
3. Ingresa las credenciales por defecto:
   - Email: `admin@gym.com`
   - Contraseña: `admin123`
4. Al hacer login exitoso, serás redirigido al dashboard
5. El token se guardará en localStorage y todas las peticiones incluirán el header Authorization

### 4. Verificar Protección de Rutas

- Intenta acceder directamente a `http://localhost:3000/entrenadores` sin estar logueado
- Deberías ser redirigido automáticamente a `/login`
- Después de login, podrás acceder a todas las rutas protegidas

### 5. Cerrar Sesión

- Haz clic en el botón "Cerrar sesión" en el sidebar
- Serás redirigido a `/login`
- El token será eliminado de localStorage

## Estructura de Archivos Implementados

### Frontend

- `components/auth-guard.tsx` - HOC para protección de rutas
- `components/login-form.tsx` - Formulario de login con validación
- `services/auth.service.ts` - Servicio de autenticación (login, logout, getCurrentUser)
- `lib/api.ts` - Cliente Axios con interceptores para token JWT
- `app/login/page.tsx` - Página de login
- `app/ClientLayout.tsx` - Layout envuelto con AuthGuard

### Backend

- `src/routes/auth.routes.ts` - Rutas de autenticación (login, register)
- `src/middlewares/auth.middleware.ts` - Middleware para verificar JWT
- `.env` - Variables de entorno con JWT_SECRET

## Próximos Pasos

- [ ] Implementar refresh tokens
- [ ] Agregar rate limiting
- [ ] Implementar recuperación de contraseña
- [ ] Agregar autenticación de dos factores (2FA)
- [ ] Implementar roles y permisos más granulares
- [ ] Agregar logs de auditoría de acceso
