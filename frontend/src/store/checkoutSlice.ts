import { create } from "zustand";

interface CheckoutState {
  shippingInfo: {
    name: string;
    phone: string;
    address: string;
  };
  paymentMethod: string;
  setShippingInfo: (info: CheckoutState["shippingInfo"]) => void;
  setPaymentMethod: (method: string) => void;
  resetCheckout: () => void;
}

export const useCheckoutStore = create<CheckoutState>((set) => ({
  shippingInfo: {
    name: "",
    phone: "",
    address: "",
  },
  paymentMethod: "momo",
  setShippingInfo: (info) => set({ shippingInfo: info }),
  setPaymentMethod: (method) => set({ paymentMethod: method }),
  resetCheckout: () =>
    set({
      shippingInfo: { name: "", phone: "", address: "" },
      paymentMethod: "momo",
    }),
}));
