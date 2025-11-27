"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { paymentApi } from "@/lib/api/payments";
import Alert from "@/components/ui/Alert";

export default function CheckoutSuccess() {
  const params = useSearchParams();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const query = Object.fromEntries(params.entries());
        // ✅ Gọi đúng API có thật trong paymentApi
        await paymentApi.verifyPayment(query);
        setVerified(true);
      } catch (err) {
        console.error("Verification failed", err);
      }
    };
    verifyPayment();
  }, [params]);

  return (
    <div className="text-center mt-16">
      <Alert
        type="success"
        title="Thanh toán thành công 🎉"
        message={
          verified
            ? "Cảm ơn bạn đã mua hàng. Đơn hàng đang được xử lý."
            : "Đang xác nhận thanh toán..."
        }
      />
      <div className="mt-6">
        <Link
          href="/(shop)/orders"
          className="text-primary underline text-lg font-semibold"
        >
          Xem đơn hàng của bạn
        </Link>
      </div>
    </div>
  );
}
