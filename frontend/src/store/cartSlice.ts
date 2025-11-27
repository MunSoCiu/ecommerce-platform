import { create } from "zustand";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartState {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],

  // ➕ Thêm sản phẩm
  addToCart: (item) =>
    set((state) => {
      const existing = state.cart.find((c) => c.id === item.id);
      if (existing) {
        return {
          cart: state.cart.map((c) =>
            c.id === item.id
              ? { ...c, quantity: c.quantity + item.quantity }
              : c
          ),
        };
      }
      return { cart: [...state.cart, item] };
    }),

  // ❌ Xóa sản phẩm
  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((c) => c.id !== id),
    })),

  // 🔄 Cập nhật số lượng
  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((c) =>
        c.id === id ? { ...c, quantity: Math.max(1, quantity) } : c
      ),
    })),

  // 🧹 Xóa toàn bộ giỏ hàng
  clearCart: () => set({ cart: [] }),

  // 💰 Tính tổng tiền
  total: () =>
    get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
}));
