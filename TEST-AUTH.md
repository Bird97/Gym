# 🧪 Script de Prueba de Autenticación

## Probar Backend con curl/PowerShell

### 1. Health Check

```powershell
curl http://localhost:3001/api/health
```

**Resultado esperado:**

```json
{ "status": "ok", "message": "Gym API is running" }
```

---

### 2. Login Exitoso

```powershell
$body = @{
    email = "admin@gym.com"
    password = "admin123"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3001/api/auth/login" -Method Post -Body $body -ContentType "application/json"
$response
```

**Resultado esperado:**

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

---

### 3. Login con Credenciales Inválidas

```powershell
$body = @{
    email = "admin@gym.com"
    password = "wrongpassword"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3001/api/auth/login" -Method Post -Body $body -ContentType "application/json"
```

**Resultado esperado:** Error 401

```json
{ "message": "Credenciales inválidas" }
```

---

### 4. Obtener Entrenadores (SIN Token)

```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/trainers" -Method Get
```

**Resultado esperado:** Error 401

```json
{ "message": "No token provided" }
```

---

### 5. Obtener Entrenadores (CON Token)

```powershell
# Primero obtener token
$loginBody = @{
    email = "admin@gym.com"
    password = "admin123"
} | ConvertTo-Json

$loginResponse = Invoke-RestMethod -Uri "http://localhost:3001/api/auth/login" -Method Post -Body $loginBody -ContentType "application/json"
$token = $loginResponse.token

# Luego hacer request autenticado
$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:3001/api/trainers" -Method Get -Headers $headers
```

**Resultado esperado:** Array de entrenadores

```json
[
  {
    "id": 1,
    "name": "Carlos Rodríguez",
    "specialty": "Musculación y Fuerza",
    "email": "carlos@gym.com",
    ...
  }
]
```

---

### 6. Crear Entrenador (CON Token)

```powershell
# Con el token del paso anterior
$newTrainer = @{
    name = "Nuevo Entrenador"
    specialty = "Yoga"
    email = "nuevo@gym.com"
    phone = "+57 300 123 4567"
    session_rate = 50000
    monthly_rate = 180000
    certifications = "Certificación Yoga Internacional"
    status = "active"
} | ConvertTo-Json

$headers = @{
    "Authorization" = "Bearer $token"
}

Invoke-RestMethod -Uri "http://localhost:3001/api/trainers" -Method Post -Body $newTrainer -ContentType "application/json" -Headers $headers
```

**Resultado esperado:**

```json
{
  "message": "Trainer created successfully",
  "trainer": {
    "id": 5,
    "name": "Nuevo Entrenador",
    ...
  }
}
```

---

## Verificar en Frontend

### 1. Abrir DevTools

- F12 o Click derecho → Inspeccionar

### 2. Verificar Token en localStorage

```javascript
// En la consola del navegador
localStorage.getItem("token");
localStorage.getItem("user");
```

### 3. Ver Requests en Network Tab

- Pestaña Network → XHR
- Hacer login y ver request a `/api/auth/login`
- Navegar a entrenadores y ver request a `/api/trainers`
- Verificar que header `Authorization: Bearer <token>` esté presente

### 4. Simular Token Expirado

```javascript
// En la consola del navegador
localStorage.setItem("token", "token_invalido");
// Luego hacer cualquier request → debería redirigir a /login
```

---

## Checklist de Pruebas

### Backend

- [ ] Health check responde OK
- [ ] Login con credenciales correctas retorna token
- [ ] Login con credenciales incorrectas retorna error 401
- [ ] Endpoints protegidos sin token retornan error 401
- [ ] Endpoints protegidos con token válido funcionan
- [ ] Token incluye información correcta del usuario

### Frontend

- [ ] Acceso directo a ruta protegida redirige a login
- [ ] Login exitoso guarda token en localStorage
- [ ] Login exitoso redirige a dashboard
- [ ] Sidebar muestra datos del usuario
- [ ] Todas las requests incluyen header Authorization
- [ ] Botón logout elimina token y redirige a login
- [ ] TrainerForm crea/actualiza entrenadores correctamente
- [ ] Toasts/alertas muestran feedback apropiado

### Integración

- [ ] Login → Dashboard → Entrenadores → Crear nuevo funciona end-to-end
- [ ] Token persistente permite recargar página sin perder sesión
- [ ] Token expirado causa logout automático
- [ ] CORS permite requests desde frontend a backend

---

## Troubleshooting

### "Network Error" o "CORS Error"

**Solución:** Verificar que backend esté corriendo en puerto 3001 y CORS_ORIGIN en .env sea `http://localhost:3000`

### Token no se guarda en localStorage

**Solución:** Verificar que código se ejecute en navegador (no en SSR). Usar `typeof window !== "undefined"`

### 401 Unauthorized en todas las requests

**Solución:**

1. Verificar que token esté en localStorage
2. Verificar que interceptor de Axios esté funcionando
3. Revisar logs del backend para ver si token es válido

### Login no redirige

**Solución:** Verificar que `router.push('/')` y `router.refresh()` se ejecuten después de login exitoso

### Backend no inicia

**Solución:**

1. Verificar que todas las dependencias estén instaladas: `npm install`
2. Verificar que archivo .env exista con todas las variables
3. Verificar logs de error en consola

---

## Logs Útiles

### Backend (terminal gym-backend)

```
✓ Database initialized successfully
✓ Server running on port 3001
✓ CORS enabled for http://localhost:3000
POST /api/auth/login - 200 OK
GET /api/trainers - 200 OK
```

### Frontend (consola navegador)

```
[authService] Login successful
[trainerService] Loaded 4 trainers
[authService] Logout - redirecting to /login
```

---

## Siguiente Paso

Una vez verificadas todas las pruebas, puedes continuar con:

1. Conectar ClientForm a clientService
2. Conectar InventoryItemForm a inventoryService
3. Implementar las demás páginas (máquinas, finanzas, acceso, etc.)
