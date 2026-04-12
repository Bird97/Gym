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
  client_name: string;
  plan_name: string;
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
  // ===== PLANES =====
  getAllPlans: async (): Promise<MembershipPlan[]> => {
    const response = await api.get("/memberships/plans");
    return response.data;
  },

  getPlanById: async (id: number): Promise<MembershipPlan> => {
    const response = await api.get(`/memberships/plans/${id}`);
    return response.data;
  },

  createPlan: async (
    data: Partial<MembershipPlan>,
  ): Promise<MembershipPlan> => {
    const response = await api.post("/memberships/plans", data);
    return response.data;
  },

  updatePlan: async (
    id: number,
    data: Partial<MembershipPlan>,
  ): Promise<MembershipPlan> => {
    const response = await api.put(`/memberships/plans/${id}`, data);
    return response.data;
  },

  deletePlan: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/memberships/plans/${id}`);
    return response.data;
  },

  // ===== MEMBRESÍAS DE CLIENTES =====
  getAllMemberships: async (filters?: {
    client_id?: number;
    status?: string;
  }): Promise<ClientMembership[]> => {
    const params = new URLSearchParams();
    if (filters?.client_id)
      params.append("client_id", filters.client_id.toString());
    if (filters?.status) params.append("status", filters.status);

    const response = await api.get(
      `/memberships${params.toString() ? `?${params}` : ""}`,
    );
    return response.data;
  },

  getMembershipById: async (id: number): Promise<ClientMembership> => {
    const response = await api.get(`/memberships/${id}`);
    return response.data;
  },

  getClientMemberships: async (
    clientId: number,
  ): Promise<ClientMembership[]> => {
    const response = await api.get(`/memberships?client_id=${clientId}`);
    return response.data;
  },

  createMembership: async (
    data: Partial<ClientMembership>,
  ): Promise<ClientMembership> => {
    const response = await api.post("/memberships", data);
    return response.data;
  },

  updateMembership: async (
    id: number,
    data: Partial<ClientMembership>,
  ): Promise<ClientMembership> => {
    const response = await api.put(`/memberships/${id}`, data);
    return response.data;
  },

  cancelMembership: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/memberships/${id}`);
    return response.data;
  },
};

export default membershipService;
