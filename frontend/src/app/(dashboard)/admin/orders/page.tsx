"use client";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api/client";
import { toast } from "react-hot-toast";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await apiClient.get("/orders");
      setOrders(res.data);
    } catch {
      toast.error("Không thể tải danh sách đơn hàng");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      await apiClient.patch(`/orders/${id}`, { status });
      toast.success("Cập nhật trạng thái thành công");
      fetchOrders();
    } catch {
      toast.error("Lỗi khi cập nhật trạng thái");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <p>Đang tải...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Quản lý đơn hàng</h1>
      <table className="w-full border-collapse bg-white shadow-sm">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3 border">Mã đơn</th>
            <th className="p-3 border">Người đặt</th>
            <th className="p-3 border">Tổng tiền</th>
            <th className="p-3 border">Trạng thái</th>
            <th className="p-3 border text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-gray-50">
              <td className="border p-3">{o.id}</td>
              <td className="border p-3">{o.user?.name}</td>
              <td className="border p-3">{o.total.toLocaleString()}₫</td>
              <td className="border p-3">{o.status}</td>
              <td className="border p-3 text-center space-x-2">
                <button
                  onClick={() => updateStatus(o.id, "shipped")}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Giao hàng
                </button>
                <button
                  onClick={() => updateStatus(o.id, "delivered")}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Hoàn tất
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
