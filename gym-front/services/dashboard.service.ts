import api from "@/lib/api";

export interface DashboardStats {
  totalClients: number;
  activeClients: number;
  totalRevenue: number;
  monthlyRevenue: number;
  activeMembers: number;
  expiringMemberships: number;
  totalTrainers: number;
  activeTrainersToday: number;
  totalMachines: number;
  machinesInMaintenance: number;
  lowStockItems: number;
  todayEntries: number;
  clientsByStatus: { status: string; count: number }[];
  revenueByMonth: { month: string; income: number; expenses: number }[];
  topCategories: { category: string; count: number }[];
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await api.get("/dashboard/stats");
    return response.data;
  },

  getRevenueChart: async (months: number = 6) => {
    const response = await api.get(`/dashboard/revenue?months=${months}`);
    return response.data;
  },

  getClientStats: async () => {
    const response = await api.get("/dashboard/clients");
    return response.data;
  },

  getMembershipStats: async () => {
    const response = await api.get("/dashboard/memberships");
    return response.data;
  },
};

export default dashboardService;
