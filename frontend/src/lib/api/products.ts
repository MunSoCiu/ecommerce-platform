import { apiClient } from "./client";

export const ProductsAPI = {
  // 🧱 Lấy tất cả sản phẩm
  getAll: async () => {
    const res = await apiClient.get("/products");
    return res.data;
  },

  // 🧱 Lấy chi tiết sản phẩm theo ID
  getById: async (id: string | number) => {
    const res = await apiClient.get(`/products/${id}`);
    return res.data;
  },

  // 🧱 Tạo mới sản phẩm (dành cho admin)
  create: async (data: any) => {
    const res = await apiClient.post("/products", data);
    return res.data;
  },

  // 🧱 Cập nhật sản phẩm
  update: async (id: string | number, data: any) => {
    const res = await apiClient.put(`/products/${id}`, data);
    return res.data;
  },

  // 🧱 Xoá sản phẩm
  delete: async (id: string | number) => {
    const res = await apiClient.delete(`/products/${id}`);
    return res.data;
  },
};
