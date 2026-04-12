import api from "@/lib/api";

export interface Machine {
  id: number;
  name: string;
  category: string;
  brand?: string;
  model?: string;
  purchase_date?: string;
  purchase_price?: number;
  status: "operational" | "maintenance" | "broken" | "retired";
  last_maintenance_date?: string;
  next_maintenance_date?: string;
  maintenance_notes?: string;
  location?: string;
  serial_number?: string;
  created_at?: string;
  updated_at?: string;
}

export interface MaintenanceRecord {
  id: number;
  machine_id: number;
  maintenance_date: string;
  maintenance_type: string;
  description?: string;
  cost: number;
  performed_by?: string;
  next_maintenance_date?: string;
  created_at?: string;
}

export const machineService = {
  getAll: async (): Promise<Machine[]> => {
    const response = await api.get("/machines");
    return response.data;
  },

  getById: async (id: number): Promise<Machine> => {
    const response = await api.get(`/machines/${id}`);
    return response.data;
  },

  create: async (
    data: Partial<Machine>,
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/machines", data);
    return response.data;
  },

  update: async (
    id: number,
    data: Partial<Machine>,
  ): Promise<{ message: string }> => {
    const response = await api.put(`/machines/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/machines/${id}`);
    return response.data;
  },

  // Mantenimiento
  getMaintenance: async (machineId: number): Promise<MaintenanceRecord[]> => {
    const response = await api.get(`/machines/${machineId}/maintenance`);
    return response.data;
  },

  addMaintenance: async (
    machineId: number,
    data: Partial<MaintenanceRecord>,
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post(`/machines/${machineId}/maintenance`, data);
    return response.data;
  },

  getByStatus: async (status: string): Promise<Machine[]> => {
    const response = await api.get(`/machines?status=${status}`);
    return response.data;
  },
};

export default machineService;
