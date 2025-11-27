import axios from "axios";

// ✅ Lấy URL backend từ biến môi trường (.env.local)
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1",
  withCredentials: true, // để gửi cookie JWT (nếu có)
});

// ✅ Interceptor để log hoặc xử lý lỗi chung
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// ✅ Thêm header Authorization nếu có token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

//

export { apiClient };
