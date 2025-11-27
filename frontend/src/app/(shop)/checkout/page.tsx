"use client";

import { useCartStore } from "@/store/cartSlice";
import { toast } from "react-hot-toast";
import CheckoutForm from "./components/CheckoutForm";
import CheckoutSummary from "./components/CheckoutSummary";
import PaymentMethod from "./components/PaymentMethod";
import Button from "@/components/ui/Button";
import { useCheckoutStore } from "@/store/checkoutSlice";
import { paymentApi } from "@/lib/api/payments";
import { apiClient } from "@/lib/api/client";

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCartStore();
  const { shippingInfo, paymentMethod } = useCheckoutStore();

  const handleCheckout = async () => {
    try {
      // Kiểm tra thông tin giao hàng
      if (!shippingInfo.name || !shippingInfo.address || !shippingInfo.phone) {
        toast.error("Vui lòng điền đầy đủ thông tin giao hàng!");
        return;
      }

      const orderData = {
        name: shippingInfo.name,
        address: shippingInfo.address,
        phone: shippingInfo.phone,
        totalAmount: total(),
        paymentMethod,
        items: cart.map((c) => ({
          productId: c.id,
          quantity: c.quantity,
        })),
      };

      if (paymentMethod === "MOMO") {
        // Gọi API thanh toán Momo (payment service)
        const res = await paymentApi.createMomoPayment(
          orderData.totalAmount,
          orderData.items
        );
        // tuỳ backend, res có thể trả payUrl ở res.payUrl hoặc res.data.payUrl
        const payUrl = res?.payUrl ?? res?.data?.payUrl;
        if (payUrl) {
          window.location.href = payUrl;
        } else {
          toast.error("Lỗi thanh toán: không tìm thấy payUrl");
        }
      } else {
        // Thanh toán COD -> tạo order qua endpoint orders của backend
        // (giải pháp thay thế vì paymentApi không có createOrder)
        await apiClient.post("/orders", orderData);
        clearCart();
        toast.success("Đặt hàng thành công!");
      }
    } catch (err: any) {
      console.error(err);
      toast.error("Thanh toán thất bại!");
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Cột 1: form thông tin */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Thông tin giao hàng</h1>
        <CheckoutForm />
        <PaymentMethod />
        <Button className="mt-6 w-full" onClick={handleCheckout}>
          Xác nhận đặt hàng
        </Button>
      </div>

      {/* Cột 2: tóm tắt đơn hàng */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Tóm tắt đơn hàng</h1>
        <CheckoutSummary />
      </div>
    </div>
  );
}
