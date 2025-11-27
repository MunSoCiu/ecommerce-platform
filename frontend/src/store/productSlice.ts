import { create } from "zustand";
import { Product } from "@/types/product";

interface ProductState {
  products: Product[];
  setProducts: (p: Product[]) => void;
}

export const useProductStore = create<ProductState>((set) => ({
  products: [],
  setProducts: (p) => set({ products: p }),
}));
