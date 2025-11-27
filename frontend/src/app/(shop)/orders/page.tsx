"use client";
import { useOrders } from "@/lib/hooks/useOrders";
import Loading from "@/components/ui/Loading";
import OrderCard from "@/components/orders/OrderCard";

export default function OrdersPage() {
  const { orders, loading } = useOrders();

  if (loading) return <Loading />;
  if (!orders.length)
    return <p className="text-center mt-12">Bạn chưa có đơn hàng nào.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Đơn hàng của tôi</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}
