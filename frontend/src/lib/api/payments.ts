import { apiClient } from "./client";

/**
 * API xử lý thanh toán (Momo, PayPal, COD)
 * Tất cả API này tương ứng với các endpoint trong backend NestJS.
 */
export const paymentApi = {
  // =============================
  // 🔹 Tạo giao dịch Momo
  // =============================
  createMomoPayment: async (amount: number, items: any[]) => {
    const res = await apiClient.post("/payments/momo", { amount, items });
    return res.data;
  },

  // =============================
  // 🔹 Xác minh thanh toán Momo (callback)
  // =============================
  verifyMomo: async (query: Record<string, any>) => {
    const res = await apiClient.get("/payments/momo/verify", { params: query });
    return res.data;
  },

  // =============================
  // 🔹 Kiểm tra trạng thái giao dịch
  // =============================
  checkPaymentStatus: async (orderId: string) => {
    const res = await apiClient.get(`/payments/status/${orderId}`);
    return res.data;
  },

  // =============================
  // 🔹 Xác minh thanh toán chung (cho PayPal, COD, ... )
  // =============================
  verifyPayment: async (data: any) => {
    const res = await apiClient.post("/payments/verify", data);
    return res.data;
  },

  // =============================
  // 🔹 Lấy danh sách giao dịch của người dùng
  // =============================
  getUserPayments: async () => {
    const res = await apiClient.get("/payments/user");
    return res.data;
  },

  // =============================
  // 🔹 Hủy thanh toán
  // =============================
  cancelPayment: async (orderId: string) => {
    const res = await apiClient.post(`/payments/cancel/${orderId}`);
    return res.data;
  },

  // =============================
  // 🔹 Tạo giao dịch PayPal
  // =============================
  createPayPalPayment: async (amount: number, items: any[]) => {
    const res = await apiClient.post("/payments/paypal", { amount, items });
    return res.data;
  },

  // =============================
  // 🔹 Xác nhận giao dịch PayPal
  // =============================
  executePayPalPayment: async (paymentId: string, payerId: string) => {
    const res = await apiClient.post("/payments/paypal/execute", {
      paymentId,
      payerId,
    });
    return res.data;
  },

  // =============================
  // 🔹 Lấy chi tiết giao dịch
  // =============================
  getPaymentDetails: async (orderId: string) => {
    const res = await apiClient.get(`/payments/details/${orderId}`);
    return res.data;
  },

  // =============================
  // 🔹 Tạo đơn hàng COD (chưa thanh toán online)
  // =============================
  createOrder: async (orderData: any) => {
    const res = await apiClient.post("/orders", orderData);
    return res.data;
  },
};
