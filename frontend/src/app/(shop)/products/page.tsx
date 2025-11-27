"use client";
import { useFetch } from "@/lib/hooks/useFetch";
import ProductCard from "@/components/products/ProductCard";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";

export default function ProductsPage() {
  const { data: products, loading } = useFetch("/products");

  if (loading) return <LoadingSkeleton lines={6} />;

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-6 text-center">
        Tất cả sản phẩm
      </h1>
      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
        {products?.data?.map((p: any) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
