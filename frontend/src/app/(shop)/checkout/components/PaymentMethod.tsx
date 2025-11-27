"use client";
import { useCheckoutStore } from "@/store/checkoutSlice";

export default function PaymentMethod() {
  const { paymentMethod, setPaymentMethod } = useCheckoutStore();

  return (
    <div className="space-y-2 mt-4">
      <label className="text-sm text-gray-700 font-medium">
        Phương thức thanh toán
      </label>

      <div className="flex flex-col gap-2 mt-2">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={paymentMethod === "COD"}
            onChange={() => setPaymentMethod("COD")}
          />
          Thanh toán khi nhận hàng (COD)
        </label>

        <label className="flex items-center gap-2">
          <input
            type="radio"
            checked={paymentMethod === "MOMO"}
            onChange={() => setPaymentMethod("MOMO")}
          />
          Thanh toán qua Momo
        </label>
      </div>
    </div>
  );
}
