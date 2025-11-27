"use client";

import { useEffect, useState } from "react";
import { ProductsAPI } from "@/lib/api/products";

export const useProducts = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ProductsAPI.getAll().then((res) => {
      setProducts(res.data?.data || []);
      setLoading(false);
    });
  }, []);

  return { products, loading };
};
