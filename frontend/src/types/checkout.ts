import { CartItem } from "./cart";

export interface CheckoutPayload {
  fullName: string;
  phone: string;
  address: string;
  paymentMethod: "COD" | "MOMO";
  items: { productId: number; quantity: number }[];
  totalAmount: number;
}
