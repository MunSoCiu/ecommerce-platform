import { Product } from "./product";

export interface CartItem extends Product {
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalPrice: number;
  totalItems: number;
}

export interface AddToCartPayload {
  productId: string;
  quantity: number;
}

export interface RemoveFromCartPayload {
  productId: string;
}
export interface UpdateCartItemPayload {
  productId: string;
  quantity: number;
}
export interface ClearCartPayload {
  userId: string;
}
export interface CartState {
  cart: Cart | null;
  loading: boolean;
  error: string | null;
}
export interface ApplyDiscountPayload {
  code: string;
  userId: string;
}
