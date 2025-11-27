"use client";
import { useCartStore } from "@/store/cartSlice";
import { useEffect } from "react";

export const useCart = () => {
  const { cart, total } = useCartStore();

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return { cart, total };
};
