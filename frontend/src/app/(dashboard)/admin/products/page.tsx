"use client";
import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api/client";
import { toast } from "react-hot-toast";
import Image from "next/image";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await apiClient.get("/products");
      setProducts(res.data.data);
    } catch {
      toast.error("Không thể tải danh sách sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Xóa sản phẩm này?")) return;
    try {
      await apiClient.delete(`/products/${id}`);
      toast.success("Đã xóa sản phẩm");
      fetchProducts();
    } catch {
      toast.error("Xóa thất bại");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <p>Đang tải...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Quản lý sản phẩm</h1>
      <table className="w-full border-collapse bg-white shadow-sm">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3 border">Ảnh</th>
            <th className="p-3 border">Tên</th>
            <th className="p-3 border">Giá</th>
            <th className="p-3 border">Danh mục</th>
            <th className="p-3 border text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="border p-3">
                <Image
                  src={p.images?.[0] || "/placeholder.png"}
                  alt={p.name}
                  width={60}
                  height={60}
                  className="rounded"
                />
              </td>
              <td className="border p-3">{p.name}</td>
              <td className="border p-3">{p.price.toLocaleString()}₫</td>
              <td className="border p-3">{p.category?.name || "-"}</td>
              <td className="border p-3 text-center">
                <button
                  onClick={() => handleDelete(p.id)}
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
