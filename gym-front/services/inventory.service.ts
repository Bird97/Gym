import api from "@/lib/api";

export interface InventoryItem {
  id: number;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  min_stock: number;
  price: number;
  supplier?: string;
  last_purchase_date?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export const inventoryService = {
  getAll: async (lowStock?: boolean): Promise<InventoryItem[]> => {
    const params = lowStock ? "?low_stock=true" : "";
    const response = await api.get(`/inventory${params}`);
    return response.data;
  },

  getById: async (id: number): Promise<InventoryItem> => {
    const response = await api.get(`/inventory/${id}`);
    return response.data;
  },

  create: async (
    data: Partial<InventoryItem>,
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/inventory", data);
    return response.data;
  },

  update: async (
    id: number,
    data: Partial<InventoryItem>,
  ): Promise<{ message: string }> => {
    const response = await api.put(`/inventory/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/inventory/${id}`);
    return response.data;
  },

  getLowStock: async (): Promise<InventoryItem[]> => {
    const response = await api.get("/inventory?low_stock=true");
    return response.data;
  },
};

export default inventoryService;
