"use client";
import { useFetch } from "@/lib/hooks/useFetch";
import { useParams } from "next/navigation";
import { useCartStore } from "@/store/cartSlice";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { data: product, loading } = useFetch(`/products/${id}`);
  const { addToCart } = useCartStore();

  if (loading) return <LoadingSkeleton lines={5} />;
  if (!product) return <p>Không tìm thấy sản phẩm</p>;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img
        src={product.images?.[0]}
        alt={product.name}
        className="rounded-lg shadow-md"
      />
      <div>
        <h2 className="text-2xl font-semibold mb-2">{product.name}</h2>
        <p className="text-gray-600 mb-3">{product.description}</p>
        <p className="text-primary text-xl font-bold mb-4">
          {product.price.toLocaleString()}₫
        </p>
        <button
          onClick={() => addToCart(product)}
          className="bg-primary text-white px-6 py-2 rounded-md"
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}
