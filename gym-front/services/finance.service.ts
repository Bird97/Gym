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
    const response = await api.get("/finances/transactions");
    return response.data;
  },

  create: async (
    data: Partial<Transaction>,
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/finances/transactions", data);
    return response.data;
  },

  getSummary: async (): Promise<FinancialSummary> => {
    const response = await api.get("/finances/summary");
    return response.data;
  },

  getByType: async (type: "income" | "expense"): Promise<Transaction[]> => {
    const response = await api.get("/finances/reports/" + type);
    const data = (response.data as any).data || [];
    return data;
  },

  getByDateRange: async (
    startDate: string,
    endDate: string,
  ): Promise<Transaction[]> => {
    const response = await api.get(
      `/finances/transactions?start_date=${startDate}&end_date=${endDate}`,
    );
    return response.data;
  },
};

export default financeService;
