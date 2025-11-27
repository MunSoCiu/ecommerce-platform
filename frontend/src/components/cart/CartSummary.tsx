"use client";
import { useCartStore } from "@/store/cartSlice";
import Link from "next/link";

export default function CartSummary() {
  const { total } = useCartStore();

  return (
    <div className="border-t mt-6 pt-4 text-right">
      <p className="text-lg font-semibold mb-3">
        Tổng cộng: {total().toLocaleString()}₫
      </p>
      <Link
        href="/checkout"
        className="bg-primary text-white px-5 py-2 rounded-md"
      >
        Thanh toán
      </Link>
    </div>
  );
}
