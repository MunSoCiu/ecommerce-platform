"use client";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { useCartStore } from "@/store/cartSlice";
import { toast } from "react-hot-toast";

export default function ProductCard({ product }: { product: any }) {
  const { addToCart } = useCartStore();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="border rounded-xl bg-white overflow-hidden shadow-sm hover:shadow-md transition"
    >
      <Image
        src={product.images?.[0] || "/placeholder.png"}
        alt={product.name}
        width={300}
        height={300}
        className="w-full h-56 object-cover"
      />
      <div className="p-4">
        <h2 className="font-semibold text-lg">{product.name}</h2>
        <p className="text-gray-500 line-clamp-2 text-sm">
          {product.description}
        </p>
        <div className="flex justify-between items-center mt-3">
          <span className="font-bold text-primary">
            {product.price.toLocaleString()}₫
          </span>
          <button
            onClick={() => {
              addToCart(product);
              toast.success(`Đã thêm ${product.name} vào giỏ hàng!`);
            }}
            className="bg-primary text-white rounded-md px-3 py-1 flex items-center gap-1"
          >
            <ShoppingCart size={16} /> Mua
          </button>
        </div>
      </div>
    </motion.div>
  );
}
