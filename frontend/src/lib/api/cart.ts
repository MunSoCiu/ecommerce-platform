import { apiClient } from "./client";
export const CartAPI = {
  get: () => apiClient.get("/cart"),
  add: (productId: number, quantity: number) =>
    apiClient.post("/cart", { productId, quantity }),
  remove: (id: number) => apiClient.delete(`/cart/${id}`),
};
