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

  registerEntry: async (
    clientId: number,
    notes?: string,
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/access", {
      client_id: clientId,
      notes,
    });
    return response.data;
  },

  registerExit: async (
    id: number,
    notes?: string,
  ): Promise<{ message: string; duration_minutes?: number }> => {
    const response = await api.put(`/access/${id}`, { notes });
    return response.data;
  },

  getClientHistory: async (clientId: number): Promise<AccessLog[]> => {
    const response = await api.get(`/access?client_id=${clientId}`);
    return response.data;
  },

  getByDateRange: async (
    startDate: string,
    endDate: string,
  ): Promise<AccessLog[]> => {
    const response = await api.get(
      `/access?start_date=${startDate}&end_date=${endDate}`,
    );
    return response.data;
  },
};

export default accessService;
