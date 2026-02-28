import api from "@/lib/api";

export interface MembershipPlan {
  id: number;
  name: string;
  duration_days: number;
  price: number;
  description?: string;
  features?: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ClientMembership {
  id: number;
  client_id: number;
  plan_id: number;
  start_date: string;
  end_date: string;
  status: "active" | "expired" | "cancelled";
  payment_status: "pending" | "paid" | "partial";
  amount_paid: number;
  payment_method?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export const membershipService = {
  // Planes de membresía
  getAllPlans: async (): Promise<MembershipPlan[]> => {
    const response = await api.get("/memberships/plans");
    return response.data;
  },

  getPlanById: async (id: number): Promise<MembershipPlan> => {
    const response = await api.get(`/memberships/plans/${id}`);
    return response.data;
  },

  createPlan: async (
    data: Partial<MembershipPlan>
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/memberships/plans", data);
    return response.data;
  },

  updatePlan: async (
    id: number,
    data: Partial<MembershipPlan>
  ): Promise<{ message: string }> => {
    const response = await api.put(`/memberships/plans/${id}`, data);
    return response.data;
  },

  deletePlan: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/memberships/plans/${id}`);
    return response.data;
  },

  // Membresías de clientes
  getClientMemberships: async (
    clientId: number
  ): Promise<ClientMembership[]> => {
    const response = await api.get(`/memberships/clients/${clientId}`);
    return response.data;
  },

  getAllMemberships: async (): Promise<ClientMembership[]> => {
    const response = await api.get("/memberships");
    return response.data;
  },

  assignMembership: async (
    data: Partial<ClientMembership>
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/memberships", data);
    return response.data;
  },

  updateMembership: async (
    id: number,
    data: Partial<ClientMembership>
  ): Promise<{ message: string }> => {
    const response = await api.put(`/memberships/${id}`, data);
    return response.data;
  },

  deleteMembership: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/memberships/${id}`);
    return response.data;
  },
};

export default membershipService;
