# Guía de Integración Frontend - Backend

## 🔗 Configuración del Frontend

### 1. Instalar Axios (cliente HTTP)

```bash
cd gym-front
npm install axios
```

### 2. Crear archivo de configuración API

Crea `lib/api.ts` en tu proyecto frontend:

```typescript
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para agregar token JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token inválido o expirado
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
```

### 3. Crear servicios para cada módulo

#### `services/auth.service.ts`

```typescript
import api from "@/lib/api";

export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post("/auth/login", { email, password });
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  },

  getCurrentUser: () => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  },
};
```

#### `services/trainer.service.ts`

```typescript
import api from "@/lib/api";

export const trainerService = {
  getAll: async () => {
    const response = await api.get("/trainers");
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/trainers/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post("/trainers", data);
    return response.data;
  },

  update: async (id: number, data: any) => {
    const response = await api.put(`/trainers/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/trainers/${id}`);
    return response.data;
  },

  getSchedules: async (id: number) => {
    const response = await api.get(`/trainers/${id}/schedules`);
    return response.data;
  },

  addSchedule: async (id: number, schedule: any) => {
    const response = await api.post(`/trainers/${id}/schedules`, schedule);
    return response.data;
  },
};
```

#### `services/client.service.ts`

```typescript
import api from "@/lib/api";

export const clientService = {
  getAll: async () => {
    const response = await api.get("/clients");
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get(`/clients/${id}`);
    return response.data;
  },

  create: async (data: any) => {
    const response = await api.post("/clients", data);
    return response.data;
  },

  update: async (id: number, data: any) => {
    const response = await api.put(`/clients/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete(`/clients/${id}`);
    return response.data;
  },
};
```

### 4. Ejemplo de uso en componentes

#### Actualizar `app/entrenadores/page.tsx`

```typescript
"use client";

import { useEffect, useState } from "react";
import { trainerService } from "@/services/trainer.service";
import { toast } from "sonner";

export default function EntrenadoresPage() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrainers();
  }, []);

  const loadTrainers = async () => {
    try {
      setLoading(true);
      const data = await trainerService.getAll();
      setTrainers(data);
    } catch (error) {
      toast.error("Error al cargar entrenadores");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await trainerService.delete(id);
      toast.success("Entrenador eliminado");
      loadTrainers();
    } catch (error) {
      toast.error("Error al eliminar entrenador");
    }
  };

  // ... resto del componente
}
```

### 5. Variables de Entorno del Frontend

Crea `.env.local` en `gym-front`:

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## 🧪 Testing

### 1. Probar Login

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gym.com","password":"admin123"}'
```

### 2. Probar Endpoints con Token

```bash
# Obtener token del login anterior
TOKEN="tu_token_aqui"

# Obtener entrenadores
curl http://localhost:3001/api/trainers \
  -H "Authorization: Bearer $TOKEN"
```

## 📊 Estructura de Datos

### Entrenador (Trainer)

```typescript
interface Trainer {
  id: number;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  certifications: string;
  session_rate: number;
  monthly_rate: number;
  active_clients: number;
  rating: number;
  status: "active" | "inactive";
  image: string;
  created_at: string;
  updated_at: string;
}
```

### Cliente (Client)

```typescript
interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  date_of_birth: string;
  gender: string;
  address: string;
  emergency_contact: string;
  emergency_phone: string;
  health_issues: string;
  has_health_issues: boolean;
  join_date: string;
  status: "active" | "inactive" | "expired";
  notes: string;
  created_at: string;
  updated_at: string;
}
```

## 🚀 Pasos para Iniciar

1. **Backend**:

   ```bash
   cd gym-backend
   npm install
   npm run dev
   ```

2. **Frontend**:

   ```bash
   cd gym-front
   npm install
   npm run dev
   ```

3. **Login**:
   - Usuario: admin@gym.com
   - Password: admin123

## 📝 Notas Importantes

- El backend corre en `http://localhost:3001`
- El frontend corre en `http://localhost:3000`
- Todos los endpoints requieren autenticación (excepto login)
- El token expira en 7 días por defecto
- La base de datos SQLite se crea automáticamente

## 🔒 Seguridad

- Cambiar `JWT_SECRET` en producción
- Cambiar contraseña del admin
- Usar HTTPS en producción
- Implementar rate limiting
- Validar datos del lado del servidor

## 📚 Próximos Pasos

1. Integrar todos los componentes del frontend con la API
2. Agregar manejo de estados con Context API o Zustand
3. Implementar cache con React Query
4. Agregar tests unitarios e integración
5. Configurar CI/CD
