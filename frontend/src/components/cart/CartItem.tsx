"use client";
import { useCartStore } from "@/store/cartSlice";

export default function CartItem({ item }: { item: any }) {
  const { updateQuantity, removeFromCart } = useCartStore();

  return (
    <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-md shadow-sm">
      <div>
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-gray-500">{item.price.toLocaleString()}₫</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="px-2 bg-gray-200 rounded"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="px-2 bg-gray-200 rounded"
        >
          +
        </button>
      </div>
      <button
        onClick={() => removeFromCart(item.id)}
        className="text-red-500 ml-4"
      >
        Xóa
      </button>
    </div>
  );
}
