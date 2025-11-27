"use client";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api/client";
import { toast } from "react-hot-toast";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await apiClient.get("/users");
      setUsers(res.data);
    } catch {
      toast.error("Không thể tải danh sách người dùng");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc muốn xóa người dùng này?")) return;
    try {
      await apiClient.delete(`/users/${id}`);
      toast.success("Đã xóa người dùng");
      fetchUsers();
    } catch {
      toast.error("Xóa thất bại");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <p>Đang tải...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Quản lý người dùng</h1>
      <table className="w-full border-collapse bg-white shadow-sm">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Tên</th>
            <th className="p-3 border">Email</th>
            <th className="p-3 border">Vai trò</th>
            <th className="p-3 border text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-gray-50">
              <td className="border p-3">{u.id}</td>
              <td className="border p-3">{u.name}</td>
              <td className="border p-3">{u.email}</td>
              <td className="border p-3">{u.role}</td>
              <td className="border p-3 text-center">
                <button
                  onClick={() => handleDelete(u.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
