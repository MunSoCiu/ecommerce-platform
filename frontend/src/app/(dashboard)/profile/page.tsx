"use client";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api/client";
import { toast } from "react-hot-toast";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    apiClient
      .get("/users/me")
      .then((res) => setUser(res.data))
      .catch(() => toast.error("Không thể tải thông tin người dùng"));
  }, []);

  if (!user) return <p>Đang tải...</p>;

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-sm">
      <h1 className="text-2xl font-semibold mb-4">Thông tin cá nhân</h1>
      <div className="space-y-3">
        <p>
          <b>Tên:</b> {user.name}
        </p>
        <p>
          <b>Email:</b> {user.email}
        </p>
        <p>
          <b>Vai trò:</b> {user.role}
        </p>
      </div>
    </div>
  );
}
