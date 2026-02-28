import api from "@/lib/api";

export interface Trainer {
  id: number;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  certifications: string;
  session_rate: number;
  monthly_rate: number;
  active_clients: number;
  rating: number;
  status: "active" | "inactive";
  image?: string;
  created_at?: string;
  updated_at?: string;
}

export interface TrainerSchedule {
  id: number;
  trainer_id: number;
  day_of_week: string;
  start_time: string;
  end_time: string;
  is_available: boolean;
}

export const trainerService = {
  getAll: async (): Promise<Trainer[]> => {
    const response = await api.get("/trainers");
    return response.data;
  },

  getById: async (id: number): Promise<Trainer> => {
    const response = await api.get(`/trainers/${id}`);
    return response.data;
  },

  create: async (
    data: Partial<Trainer>
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post("/trainers", data);
    return response.data;
  },

  update: async (
    id: number,
    data: Partial<Trainer>
  ): Promise<{ message: string }> => {
    const response = await api.put(`/trainers/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/trainers/${id}`);
    return response.data;
  },

  getSchedules: async (id: number): Promise<TrainerSchedule[]> => {
    const response = await api.get(`/trainers/${id}/schedules`);
    return response.data;
  },

  addSchedule: async (
    id: number,
    schedule: Partial<TrainerSchedule>
  ): Promise<{ id: number; message: string }> => {
    const response = await api.post(`/trainers/${id}/schedules`, schedule);
    return response.data;
  },

  deleteSchedule: async (
    trainerId: number,
    scheduleId: number
  ): Promise<{ message: string }> => {
    const response = await api.delete(
      `/trainers/${trainerId}/schedules/${scheduleId}`
    );
    return response.data;
  },
};

export default trainerService;
