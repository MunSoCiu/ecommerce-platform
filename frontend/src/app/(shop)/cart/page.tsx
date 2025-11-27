"use client";
import { useCartStore } from "@/store/cartSlice";
import CartItem from "@/components/cart/CartItem";
import Link from "next/link";

export default function CartPage() {
  const { cart, total, clearCart } = useCartStore();

  if (cart.length === 0)
    return (
      <div className="text-center mt-20">
        <h2 className="text-xl mb-3">Giỏ hàng của bạn trống!</h2>
        <Link href="/(shop)/products" className="text-primary underline">
          Tiếp tục mua sắm
        </Link>
      </div>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Giỏ hàng</h1>
      <div className="space-y-4">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="mt-6 text-right space-y-2">
        <p className="text-lg font-semibold">
          Tổng cộng: {total().toLocaleString()}₫
        </p>
        <div className="space-x-2">
          <button onClick={clearCart} className="text-gray-500 underline">
            Xóa giỏ
          </button>
          <Link
            href="/(shop)/checkout"
            className="bg-primary text-white px-4 py-2 rounded-md"
          >
            Thanh toán
          </Link>
        </div>
      </div>
    </div>
  );
}
