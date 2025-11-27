"use client";
import { useCartStore } from "@/store/cartSlice";
import { Product } from "@/types/product";

export default function ProductDetail({ product }: { product: Product }) {
  const { addToCart } = useCartStore();

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img
        src={product.images?.[0]}
        alt={product.name}
        className="rounded-lg"
      />
      <div>
        <h2 className="text-3xl font-semibold">{product.name}</h2>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <p className="mt-4 text-xl font-bold text-primary">
          {product.price.toLocaleString()}₫
        </p>
        <button
          onClick={() =>
            addToCart({ ...product, id: String(product.id), quantity: 1 })
          }
          className="bg-primary text-white px-6 py-2 mt-4 rounded-md"
        >
          Thêm vào giỏ hàng
        </button>
      </div>
    </div>
  );
}
