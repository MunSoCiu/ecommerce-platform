import { apiClient } from "./client";

export const OrdersAPI = {
  getMine: () => apiClient.get("/orders/me"),
  getById: (id: number) => apiClient.get(`/orders/${id}`),
  create: (data: any) => apiClient.post("/orders", data),
};
