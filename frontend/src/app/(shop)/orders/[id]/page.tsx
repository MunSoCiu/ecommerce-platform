"use client";
import { useParams } from "next/navigation";
import { useOrders } from "@/lib/hooks/useOrders";
import Loading from "@/components/ui/Loading";
import OrderDetail from "@/components/orders/OrderDetail";

export default function OrderDetailPage() {
  const { id } = useParams();
  const { order, loading } = useOrders(Number(id));

  if (loading) return <Loading />;
  if (!order) return <p>Không tìm thấy đơn hàng.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Chi tiết đơn hàng #{order.id}</h1>
      <OrderDetail order={order} />
    </div>
  );
}
