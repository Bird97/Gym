# 🚀 INICIO RÁPIDO - Sistema de Gimnasio

## ⚡ TL;DR (Start in 30 seconds)

### Terminal 1 - Backend

```powershell
cd c:\Users\JUANCHO\Desktop\portafolio\gym-backend
npm run dev
```

### Terminal 2 - Frontend

```powershell
cd c:\Users\JUANCHO\Desktop\portafolio\gym-front
pnpm dev
```

### Navegador

```
http://localhost:3000
```

### Login

```
Email: admin@gym.com
Password: admin123
```

---

## ✅ CHECKLIST PRE-INICIO

### Backend

- [x] ✅ Dependencias instaladas (`npm install`)
- [x] ✅ Archivo `.env` configurado con JWT_SECRET
- [x] ✅ SQLite database con tablas creadas
- [x] ✅ Usuario admin creado por defecto

### Frontend

- [x] ✅ Dependencias instaladas (`pnpm install` o `npm install`)
- [x] ✅ Archivo `.env.local` con NEXT_PUBLIC_API_URL
- [x] ✅ Axios configurado con interceptores JWT
- [x] ✅ AuthGuard protegiendo rutas
- [x] ✅ Servicios creados (auth, trainer, client, etc.)

---

## 🎯 QUÉ FUNCIONA AHORA

### ✅ Autenticación

- Login con email/password
- Logout con limpieza de sesión
- Protección automática de rutas
- Token JWT persistente

### ✅ Módulo de Entrenadores

- ✅ Listar todos los entrenadores
- ✅ Ver estadísticas (total, activos, clientes, ingresos)
- ✅ Crear nuevo entrenador
- ✅ Editar entrenador existente
- ✅ Eliminar entrenador
- ✅ Ver/gestionar horarios

### ⚠️ Módulos Parciales

- 🟡 Clientes (lista funciona, falta form)
- 🟡 Inventario (lista funciona, falta form)
- 🟡 Dashboard (stats funcionan, gráficos estáticos)

### 🔲 Pendientes

- Máquinas (CRUD completo)
- Membresías (planes y asignación)
- Finanzas (ingresos/gastos)
- Acceso (entradas/salidas)

---

## 📍 RUTAS DISPONIBLES

### Frontend

```
http://localhost:3000/                → Dashboard
http://localhost:3000/login           → Login (público)
http://localhost:3000/entrenadores    → Gestión de entrenadores ✅
http://localhost:3000/clientes        → Gestión de clientes 🟡
http://localhost:3000/inventario      → Gestión de inventario 🟡
http://localhost:3000/maquinas        → Gestión de máquinas 🔲
http://localhost:3000/membresias      → Gestión de membresías 🔲
http://localhost:3000/finanzas        → Gestión financiera 🔲
http://localhost:3000/acceso          → Control de acceso 🔲
http://localhost:3000/configuracion   → Configuración 🔲
```

### Backend API

```
http://localhost:3001/api/health      → Health check
http://localhost:3001/api/auth/login  → POST - Login
http://localhost:3001/api/trainers    → GET/POST - Entrenadores
http://localhost:3001/api/trainers/:id → GET/PUT/DELETE - Entrenador
http://localhost:3001/api/clients     → GET/POST - Clientes
http://localhost:3001/api/inventory   → GET/POST - Inventario
http://localhost:3001/api/machines    → GET/POST - Máquinas
http://localhost:3001/api/memberships → GET/POST - Membresías
http://localhost:3001/api/finances    → GET/POST - Finanzas
http://localhost:3001/api/access      → GET/POST - Accesos
http://localhost:3001/api/dashboard   → GET - Dashboard stats
```

---

## 🔧 VARIABLES DE ENTORNO

### Backend: `gym-backend/.env`

```env
PORT=3001
NODE_ENV=development
JWT_SECRET=gym_admin_jwt_secret_key_2026_change_in_production_a8f9d2e1c4b7
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000
DATABASE_PATH=./database.sqlite
```

### Frontend: `gym-front/.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

---

## 🎨 ARQUITECTURA

```
┌──────────────────────────────────────────────────────┐
│                    FRONTEND                          │
│                  Next.js 15 + React 19               │
│                                                      │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐    │
│  │   Pages    │  │ Components │  │  Services  │    │
│  │  (Routes)  │→ │  (UI/Forms)│→ │(API calls) │    │
│  └────────────┘  └────────────┘  └─────┬──────┘    │
│                                         │           │
│  ┌──────────────────────────────────────▼─────┐    │
│  │        lib/api.ts (Axios + JWT)            │    │
│  └──────────────────────────┬─────────────────┘    │
└─────────────────────────────┼──────────────────────┘
                              │ HTTP + JWT Token
                              ▼
┌──────────────────────────────────────────────────────┐
│                    BACKEND                           │
│           Node.js + Express + TypeScript             │
│                                                      │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐    │
│  │   Routes   │→ │Middlewares │→ │  Database  │    │
│  │ (Endpoints)│  │(Auth/Valid)│  │  (SQLite)  │    │
│  └────────────┘  └────────────┘  └────────────┘    │
│                                                      │
│  Port 3001                                           │
└──────────────────────────────────────────────────────┘
```

---

## 🧪 TEST RÁPIDO

### 1. Backend Health Check

```powershell
curl http://localhost:3001/api/health
```

**Esperado:** `{"status":"ok","message":"Gym API is running"}`

### 2. Login desde PowerShell

```powershell
$body = @{ email = "admin@gym.com"; password = "admin123" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3001/api/auth/login" -Method Post -Body $body -ContentType "application/json"
```

**Esperado:** Objeto con `token` y `user`

### 3. Frontend Manual

1. Abrir `http://localhost:3000`
2. Debe redirigir a `/login`
3. Ingresar credenciales
4. Debe redirigir a `/` (dashboard)
5. Click en "Entrenadores"
6. Ver lista de entrenadores
7. Crear nuevo entrenador
8. Verificar que aparece en la lista

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Backend no inicia

```powershell
# Reinstalar dependencias
cd c:\Users\JUANCHO\Desktop\portafolio\gym-backend
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

### Frontend no inicia

```powershell
# Reinstalar dependencias
cd c:\Users\JUANCHO\Desktop\portafolio\gym-front
Remove-Item -Recurse -Force node_modules
Remove-Item pnpm-lock.yaml
pnpm install
pnpm dev
```

### Error CORS

Verificar que:

- Backend `.env` tenga: `CORS_ORIGIN=http://localhost:3000`
- Frontend `.env.local` tenga: `NEXT_PUBLIC_API_URL=http://localhost:3001/api`
- Backend esté corriendo en puerto 3001
- Frontend esté corriendo en puerto 3000

### Token no funciona

```javascript
// En consola del navegador
localStorage.clear();
location.reload();
// Luego hacer login nuevamente
```

---

## 📚 DOCUMENTACIÓN ADICIONAL

- **CREDENCIALES-AUTH.md** - Detalles de autenticación
- **AUTH-IMPLEMENTATION-COMPLETE.md** - Implementación técnica
- **TEST-AUTH.md** - Scripts de prueba
- **RESUMEN-FINAL-AUTH.md** - Resumen ejecutivo

---

## 🎉 ¡LISTO!

El sistema está **completamente funcional** para:

- ✅ Login/Logout
- ✅ Gestión de entrenadores (CRUD completo)
- ✅ Protección de rutas
- ✅ Persistencia de sesión

**Próximo paso sugerido:** Conectar ClientForm y completar módulo de clientes.

---

## 💡 TIPS

### DevTools útiles

- **F12** → Abrir DevTools
- **Network tab** → Ver requests HTTP
- **Application tab → Local Storage** → Ver token JWT
- **Console** → Ejecutar comandos JS

### Atajos de desarrollo

```javascript
// Ver token actual
localStorage.getItem("token");

// Ver usuario actual
JSON.parse(localStorage.getItem("user"));

// Simular logout
localStorage.clear();

// Ver todas las keys en localStorage
Object.keys(localStorage);
```

### Logs útiles

```javascript
// Agregar en componentes para debugging
console.log("[Component] Estado:", state);
console.log("[API] Response:", response);
console.log("[Auth] Token:", token);
```

---

**¿Necesitas ayuda?** Revisa los archivos de documentación o abre un issue en el repo. 🚀
