# Migración de SQLite a PostgreSQL - Gym System

## ✅ Cambios Realizados

La migración de SQLite a PostgreSQL ha sido completada exitosamente. Se han actualizado todos los archivos del backend para utilizar PostgreSQL en lugar de SQLite.

### Archivos Modificados:

#### 1. **package.json**

- ✅ Removido: `sqlite3` (v5.1.7)
- ✅ Agregado: `pg` (v8.11.3) - Cliente oficial de PostgreSQL

#### 2. **.env**

```
# PostgreSQL Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gymbdb
DB_USER=postgres
DB_PASSWORD=newpass
```

#### 3. **src/database.ts**

- ✅ Cambio de `sqlite3` a `pg`
- ✅ Implementación de Pool para conexiones
- ✅ Conversión de queries SQLite → PostgreSQL
- ✅ Adaptación de tipos de datos:
  - `INTEGER PRIMARY KEY AUTOINCREMENT` → `SERIAL PRIMARY KEY`
  - `DATETIME` → `TIMESTAMP`
  - `BOOLEAN DEFAULT 0` → `BOOLEAN DEFAULT FALSE`
  - `BOOLEAN DEFAULT 1` → `BOOLEAN DEFAULT TRUE`

#### 4. **Todas las Rutas (src/routes/)**

Los siguientes archivos fueron actualizados:

- ✅ `auth.routes.ts`
- ✅ `client.routes.ts`
- ✅ `trainer.routes.ts`
- ✅ `membership.routes.ts`
- ✅ `machine.routes.ts`
- ✅ `finance.routes.ts`
- ✅ `inventory.routes.ts`
- ✅ `dashboard.routes.ts`
- ✅ `access.routes.ts`

**Cambios en cada ruta:**

- Callbacks → Async/Await
- `db.all()` → `pool.query()` con `result.rows`
- `db.get()` → `pool.query()` con `result.rows[0]`
- `db.run()` → `pool.query()` con `RETURNING`
- Parámetros `?` → `$1, $2, $3...` (PostgreSQL)
- `this.lastID` → `result.rows[0].id`
- `this.changes` → `result.rowCount`
- `LIKE` → `ILIKE` (búsqueda insensible a mayúsculas)

#### 5. **src/seed.ts**

- ✅ Conversión a async/await
- ✅ Cambio de valores booleanos `0/1` → `false/true`
- ✅ Parámetros adaptados a PostgreSQL

---

## 🚀 Pasos para Configurar PostgreSQL

### Requisitos Previos:

- Tener PostgreSQL instalado y ejecutándose
- Puerto 5432 disponible (o configurar uno diferente en `.env`)

### 1. Crear Base de Datos y Usuario

Abre `psql` (PostgreSQL CLI) o cualquier cliente de PostgreSQL y ejecuta:

```sql
-- Crear usuario nuevo
CREATE USER postgres WITH PASSWORD 'newpass';

-- Crear base de datos
CREATE DATABASE gymbdb OWNER postgres;

-- Dar permisos al usuario
ALTER USER postgres SUPERUSER;
```

O si necesitas cambiar la contraseña de un usuario existente:

```sql
ALTER USER postgres WITH PASSWORD 'newpass';
```

### 2. Verificar Conexión

Prueba la conexión desde la terminal:

```bash
psql -h localhost -U postgres -d gymbdb -c "SELECT version();"
```

Cuando se te pida la contraseña, ingresa: `newpass`

### 3. Inicializar Base de Datos

Desde el directorio `gym-backend`:

```bash
npm run build
node dist/index.ts
```

Esto ejecutará `initDatabase()` que creará todas las tablas automáticamente.

### 4. Popular Base de Datos (Opcional)

Para agregar datos de prueba:

```bash
npx ts-node src/seed.ts
```

---

## 📋 Variables de Entorno (.env)

```bash
PORT=3001
NODE_ENV=development
JWT_SECRET=gym_admin_jwt_secret_key_2026_change_in_production_a8f9d2e1c4b7
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:3000

# PostgreSQL Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gymbdb
DB_USER=postgres
DB_PASSWORD=newpass
```

**Nota:** Cambia `newpass` por una contraseña más segura en producción.

---

## 📊 Tablas Creadas

1. **users** - Usuarios del sistema (admin)
2. **clients** - Información de clientes/miembros
3. **trainers** - Información de entrenadores
4. **trainer_schedules** - Horarios disponibles
5. **membership_plans** - Planes de membresía
6. **client_memberships** - Membresías asignadas
7. **inventory** - Inventario de suplementos/accesorios
8. **machines** - Máquinas del gimnasio
9. **machine_maintenance** - Histórico de mantenimiento
10. **transactions** - Transacciones financieras
11. **access_logs** - Registro de acceso de clientes

---

## 🔄 Usuario Admin por Defecto

Se crea automáticamente al inicializar:

- **Usuario:** admin
- **Email:** admin@gym.com
- **Contraseña:** (hash bcrypt de la contraseña del seed)

---

## 🛠️ Troubleshooting

### Error: "ECONNREFUSED 127.0.0.1:5432"

- PostgreSQL no está corriendo
- **Solución:** Inicia el servicio de PostgreSQL

### Error: "password authentication failed"

- Contraseña incorrecta
- **Solución:** Verifica las credenciales en `.env` y PostgreSQL

### Error: "database gymbdb does not exist"

- Base de datos no creada
- **Solución:** Ejecuta los comandos SQL del paso 1

### Error: "relation \"users\" does not exist"

- Tablas no creadas
- **Solución:** Ejecuta el servidor para que se cree automáticamente

---

## 📚 Comandos Útiles

```bash
# Instalar dependencias
npm install

# Compilar TypeScript
npm run build

# Iniciar en desarrollo
npm run dev

# Iniciar en producción
npm start

# Ver logs de PostgreSQL
tail -f /var/log/postgresql/postgresql.log  # Linux/Mac

# Conectar a la BD desde terminal
psql -h localhost -U postgres -d gymbdb
```

---

## ✨ Próximos Pasos

1. ✅ Configura PostgreSQL según las instrucciones
2. ✅ Instala dependencias: `npm install`
3. ✅ Inicia el servidor: `npm run dev`
4. ✅ Prueba el endpoint: `http://localhost:3001/api/health`
5. ✅ Inicia sesión: `POST /api/auth/login` con credenciales admin

---

## 📝 Notas Importantes

- **Backups:** Configura backups regulares de PostgreSQL en producción
- **Seguridad:** Usa contraseñas fuertes en producción
- **Migraciones:** Si hay datos existentes en SQLite, necesitarás exportar/importar manualmente
- **Conexión Pool:** PostgreSQL maneja automáticamente un pool de conexiones

---

**Migración completada:** ✅ del 11 de Abril de 2026
**Base de Datos:** gymbdb
**Usuario:** postgres
**Puerto:** 5432
