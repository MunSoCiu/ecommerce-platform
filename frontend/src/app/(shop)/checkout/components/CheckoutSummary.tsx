"use client";
import { useCartStore } from "@/store/cartSlice";

export default function CheckoutSummary() {
  const { cart, total } = useCartStore();

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4">
      <h3 className="font-semibold mb-3">Tóm tắt đơn hàng</h3>
      <ul className="divide-y divide-gray-200 mb-4">
        {cart.map((item) => (
          <li key={item.id} className="flex justify-between py-2">
            <span>
              {item.name} x {item.quantity}
            </span>
            <span>{(item.price * item.quantity).toLocaleString()}₫</span>
          </li>
        ))}
      </ul>
      <p className="text-lg font-semibold text-right">
        Tổng cộng: {total().toLocaleString()}₫
      </p>
    </div>
  );
}
