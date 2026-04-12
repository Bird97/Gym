import api from "@/lib/api";

export interface DashboardStats {
  active_clients?: number;
  monthly_revenue?: number;
  active_memberships?: number;
  active_trainers?: number;
  operational_machines?: number;
  total_clients?: number;
  total_revenue?: number;
  total_expenses?: number;
  balance?: number;
  today_access_logs?: number;
  total_inventory_items?: number;
  low_stock_items?: number;
}

export interface ChartData {
  monthly_revenue?: any[];
  membership_status?: any[];
  category_revenue?: any[];
  client_growth?: any[];
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    try {
      const response = await api.get("/dashboard");
      return response.data;
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      throw error;
    }
  },

  getDetailedStats: async (): Promise<DashboardStats> => {
    const response = await api.get("/dashboard/stats");
    return response.data;
  },

  getChartData: async (): Promise<ChartData> => {
    const response = await api.get("/dashboard/charts");
    return response.data;
  },
};

export default dashboardService;
