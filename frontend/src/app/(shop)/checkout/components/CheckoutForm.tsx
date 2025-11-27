"use client";
import Input from "@/components/ui/Input";
import { useCheckoutStore } from "@/store/checkoutSlice";

export default function CheckoutForm() {
  const { shippingInfo, setShippingInfo } = useCheckoutStore();

  return (
    <div className="space-y-4">
      <Input
        label="name"
        value={shippingInfo.name}
        onChange={(e) =>
          setShippingInfo({ ...shippingInfo, name: e.target.value })
        }
      />
      <Input
        label="address"
        value={shippingInfo.address}
        onChange={(e) =>
          setShippingInfo({ ...shippingInfo, address: e.target.value })
        }
      />
      <Input
        label="phone"
        value={shippingInfo.phone}
        onChange={(e) =>
          setShippingInfo({ ...shippingInfo, phone: e.target.value })
        }
      />
    </div>
  );
}
