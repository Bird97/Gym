import api from "@/lib/api";

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  date_of_birth?: string;
  gender?: string;
  address?: string;
  emergency_contact?: string;
  emergency_phone?: string;
  health_issues?: string;
  has_health_issues: boolean;
  join_date: string;
  status: "active" | "inactive" | "expired";
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export const clientService = {
  getAll: async (): Promise<Client[]> => {
    const response = await api.get("/clients");
    return response.data;
  },

  getById: async (id: number): Promise<Client> => {
    const response = await api.get(`/clients/${id}`);
    return response.data;
  },

  create: async (
    data: Partial<Client>
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/clients", data);
    return response.data;
  },

  update: async (
    id: number,
    data: Partial<Client>
  ): Promise<{ message: string }> => {
    const response = await api.put(`/clients/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/clients/${id}`);
    return response.data;
  },
};

export default clientService;
