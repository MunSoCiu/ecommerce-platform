import Link from "next/link";

export default function OrderCard({ order }: { order: any }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex justify-between items-center">
      <div>
        <p className="font-semibold">Đơn #{order.id}</p>
        <p className="text-sm text-gray-500">
          Ngày: {new Date(order.createdAt).toLocaleDateString("vi-VN")}
        </p>
        <p className="text-sm">Trạng thái: {order.status}</p>
      </div>
      <div className="text-right">
        <p className="text-primary font-semibold">
          {order.totalAmount.toLocaleString()}₫
        </p>
        <Link
          href={`/(shop)/orders/${order.id}`}
          className="text-sm text-blue-600 underline mt-2 block"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
}
