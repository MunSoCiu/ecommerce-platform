"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { apiClient } from "@/lib/api/client";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleRegister = async (e: any) => {
    e.preventDefault();
    try {
      await apiClient.post("/auth/register", form);
      toast.success("Đăng ký thành công!");
      router.push("/login");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Đăng ký thất bại!");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md mt-12">
      <h1 className="text-2xl font-semibold mb-4">Đăng ký</h1>
      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="text"
          placeholder="Tên hiển thị"
          className="w-full border rounded-md p-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full border rounded-md p-2"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Mật khẩu"
          className="w-full border rounded-md p-2"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button
          type="submit"
          className="bg-primary text-white px-4 py-2 rounded-md w-full"
        >
          Đăng ký
        </button>
      </form>
    </div>
  );
}
