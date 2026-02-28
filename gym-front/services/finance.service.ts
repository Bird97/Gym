import api from "@/lib/api";

export interface Transaction {
  id: number;
  type: "income" | "expense";
  category: string;
  amount: number;
  description: string;
  payment_method?: string;
  reference_id?: number;
  reference_type?: string;
  transaction_date: string;
  created_by?: string;
  notes?: string;
  created_at?: string;
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  incomeByCategory: { category: string; total: number }[];
  expensesByCategory: { category: string; total: number }[];
}

export const financeService = {
  getAll: async (): Promise<Transaction[]> => {
    const response = await api.get("/finances");
    return response.data;
  },

  getById: async (id: number): Promise<Transaction> => {
    const response = await api.get(`/finances/${id}`);
    return response.data;
  },

  create: async (
    data: Partial<Transaction>
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/finances", data);
    return response.data;
  },

  update: async (
    id: number,
    data: Partial<Transaction>
  ): Promise<{ message: string }> => {
    const response = await api.put(`/finances/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/finances/${id}`);
    return response.data;
  },

  getSummary: async (
    startDate?: string,
    endDate?: string
  ): Promise<FinancialSummary> => {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);

    const response = await api.get(`/finances/summary?${params.toString()}`);
    return response.data;
  },

  getByType: async (type: "income" | "expense"): Promise<Transaction[]> => {
    const response = await api.get(`/finances/type/${type}`);
    return response.data;
  },

  getByDateRange: async (
    startDate: string,
    endDate: string
  ): Promise<Transaction[]> => {
    const response = await api.get(
      `/finances/range?start=${startDate}&end=${endDate}`
    );
    return response.data;
  },
};

export default financeService;
