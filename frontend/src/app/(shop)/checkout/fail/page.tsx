"use client";
import Link from "next/link";
import Alert from "@/components/ui/Alert";

export default function CheckoutFail() {
  return (
    <div className="text-center mt-16">
      <Alert
        type="error"
        title="Thanh toán thất bại ❌"
        message="Có lỗi xảy ra trong quá trình thanh toán. Vui lòng thử lại sau."
      />
      <div className="mt-6">
        <Link
          href="/(shop)/cart"
          className="text-primary underline text-lg font-semibold"
        >
          Quay lại giỏ hàng
        </Link>
      </div>
    </div>
  );
}
