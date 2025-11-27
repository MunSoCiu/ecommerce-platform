"use client";
import ProductCard from "@/components/products/ProductCard";
import { useProducts } from "@/lib/hooks/useProducts";

export default function ProductList() {
  const { products, loading } = useProducts();

  if (loading) return <p>Đang tải...</p>;

  return (
    <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
