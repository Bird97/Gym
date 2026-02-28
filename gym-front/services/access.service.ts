import api from "@/lib/api";

export interface AccessLog {
  id: number;
  client_id: number;
  entry_time: string;
  exit_time?: string;
  duration_minutes?: number;
  notes?: string;
  created_at?: string;
  client_name?: string;
}

export const accessService = {
  getAll: async (): Promise<AccessLog[]> => {
    const response = await api.get("/access");
    return response.data;
  },

  getById: async (id: number): Promise<AccessLog> => {
    const response = await api.get(`/access/${id}`);
    return response.data;
  },

  registerEntry: async (
    clientId: number,
    notes?: string
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/access/entry", {
      client_id: clientId,
      notes,
    });
    return response.data;
  },

  registerExit: async (
    id: number
  ): Promise<{ message: string; duration: number }> => {
    const response = await api.put(`/access/${id}/exit`);
    return response.data;
  },

  getActiveClients: async (): Promise<AccessLog[]> => {
    const response = await api.get("/access/active");
    return response.data;
  },

  getClientHistory: async (clientId: number): Promise<AccessLog[]> => {
    const response = await api.get(`/access/client/${clientId}`);
    return response.data;
  },

  getByDateRange: async (
    startDate: string,
    endDate: string
  ): Promise<AccessLog[]> => {
    const response = await api.get(
      `/access/range?start=${startDate}&end=${endDate}`
    );
    return response.data;
  },
};

export default accessService;
