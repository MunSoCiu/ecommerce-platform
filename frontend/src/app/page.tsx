"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { apiClient } from "@/lib/api/client";
import ProductCard from "@/components/products/ProductCard";
import LoadingSkeleton from "@/components/ui/LoadingSkeleton";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// ================================
// 🚆 TIMELINE — Đường ray + Tàu chạy
// ================================

const timeline = [
  {
    year: 2018,
    title: "Khởi nguồn ý tưởng",
    desc: "MC Store bắt đầu từ một cửa hàng nhỏ với sứ mệnh mang thời trang chất lượng đến giới trẻ.",
  },
  {
    year: 2019,
    title: "Mở rộng hệ thống",
    desc: "Phát triển thêm 3 chi nhánh và ra mắt website bán hàng online.",
  },
  {
    year: 2021,
    title: "Thương hiệu quốc gia",
    desc: "MC Store trở thành một thương hiệu thời trang được yêu thích.",
  },
  {
    year: 2023,
    title: "Công nghệ hóa sản phẩm",
    desc: "Ứng dụng AI để cá nhân hóa phong cách cho khách hàng.",
  },
];

function HistoryTimeline() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const pathId = "timeline-curve";
  const pathRef = useState<SVGPathElement | null>(null)[0]; // ref để lưu path element
  const [pathEl, setPathEl] = useState<SVGPathElement | null>(null);

  const nodes = [0, 0.25, 0.5, 0.75];

  // Lấy element SVGPathElement bằng ref để tránh dùng document
  useEffect(() => {
    const el = document.getElementById(pathId);
    if (el instanceof SVGPathElement) {
      setPathEl(el);
    }
  }, []);

  // Update con tàu
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev + 0.02 >= 1 ? 0 : prev + 0.02));
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Cập nhật node active
  useEffect(() => {
    if (!pathEl) return;
    const len = pathEl.getTotalLength();

    const newActive = nodes.findIndex((n) => {
      const pos = pathEl.getPointAtLength(len * n);
      const cur = pathEl.getPointAtLength(len * progress);
      const dist = Math.hypot(pos.x - cur.x, pos.y - cur.y);
      return dist < 20;
    });

    if (newActive !== -1) setActive(newActive);
  }, [progress, pathEl]);

  return (
    <section className="py-10 space-y-6">
      <h2 className="text-3xl font-bold text-center mb-8">
        Lịch Sử Hình Thành Thương Hiệu
      </h2>

      <div className="relative flex justify-center">
        <svg
          width="600"
          height="400"
          viewBox="0 0 600 400"
          className="overflow-visible"
        >
          {/* Curve path */}
          <path
            id={pathId}
            d="M 50 50 C 250 150, 150 250, 300 300 S 550 350, 550 200"
            stroke="#94a3b8"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
          />

          {/* Draw nodes */}
          {pathEl &&
            nodes.map((t, i) => {
              const len = pathEl.getTotalLength();
              const pos = pathEl.getPointAtLength(len * t);

              return (
                <circle
                  key={i}
                  cx={pos.x}
                  cy={pos.y}
                  r={active === i ? 10 : 7}
                  fill={active === i ? "#06b6d4" : "white"}
                  stroke={active === i ? "#06b6d4" : "#475569"}
                  strokeWidth="3"
                />
              );
            })}

          {/* Train icon */}
          {pathEl &&
            (() => {
              const len = pathEl.getTotalLength();
              const pos = pathEl.getPointAtLength(len * progress);
              return (
                <image
                  href="/images/Train.png"
                  x={pos.x - 20}
                  y={pos.y - 20}
                  width="40"
                  height="40"
                />
              );
            })()}
        </svg>
      </div>

      {/* Popup Info */}
      <div className="relative flex justify-center mt-6">
        <div className="bg-white dark:bg-gray-800 shadow-xl p-6 rounded-2xl w-80 text-center">
          <h3 className="text-2xl font-bold text-cyan-600">
            {timeline[active].year}
          </h3>
          <h4 className="text-xl font-semibold mt-2">
            {timeline[active].title}
          </h4>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            {timeline[active].desc}
          </p>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get("/products").then((res) => {
      setProducts(res.data.data || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-20">
      {/* ===================================== */}
      {/* 🔥 HERO BANNER */}
      {/* ===================================== */}
      <section className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-xl">
        <Image
          src="/images/1.jfif"
          alt="MC Store Fashion"
          fill
          priority
          className="object-cover scale-105 duration-700"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20 text-white">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-xl">
            Phong Cách Thời Trang Hiện Đại
          </h1>

          <p className="mt-4 text-lg text-gray-200 max-w-xl">
            Bộ sưu tập mới đã lên kệ — chất liệu cao cấp, thiết kế trẻ trung,
            hợp mọi phong cách.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition transform hover:scale-105 shadow"
          >
            Mua ngay <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ===================================== */}
      {/* 🔥 DANH MỤC NỔI BẬT */}
      {/* ===================================== */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Danh Mục Nổi Bật</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: "Áo thun", img: "/images/Shirts.jpg" },
            { name: "Quần jean", img: "/images/Jeans.jpg" },
            { name: "Hoodie", img: "/images/Hoddies.jpg" },
            { name: "Giày thể thao", img: "/images/Shoes.jpg" },
          ].map((c, i) => (
            <Link
              href="/products"
              key={i}
              className="group relative overflow-hidden rounded-xl shadow hover:shadow-xl transition"
            >
              <Image
                src={c.img}
                width={500}
                height={300}
                alt={c.name}
                className="object-cover w-full h-40 group-hover:scale-110 transition duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/50 py-2 text-center text-white font-semibold">
                {c.name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===================================== */}
      {/* 🔥 SẢN PHẨM NỔI BẬT */}
      {/* ===================================== */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Sản phẩm nổi bật</h2>
          <Link href="/products" className="text-cyan-600 hover:underline">
            Xem tất cả →
          </Link>
        </div>

        {loading ? (
          <LoadingSkeleton lines={8} />
        ) : (
          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
            {products.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* 🚆 TIMELINE */}
      <HistoryTimeline />

      {/* ===================================== */}
      {/* 🔥 SẢN PHẨM MỚI VỀ */}
      {/* ===================================== */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Sản phẩm mới về</h2>

        {loading ? (
          <LoadingSkeleton lines={8} />
        ) : (
          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
            {products.slice(8, 12).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* ===================================== */}
      {/* 🔥 KHÁCH HÀNG NÓI GÌ */}
      {/* ===================================== */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center">Khách Hàng Nói Gì?</h2>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true }}
          centeredSlides
          slidesPerView={1.2}
          spaceBetween={20}
          className="w-full max-w-3xl mx-auto"
        >
          {[
            {
              name: "Nguyễn Văn A",
              text: "Chất lượng sản phẩm rất tốt, giao hàng nhanh.",
            },
            {
              name: "Trần Thị B",
              text: "Hoodie rất đẹp, màu giống ảnh, vải cực dày.",
            },
            {
              name: "Võ Minh C",
              text: "Dịch vụ chăm sóc khách hàng tuyệt vời.",
            },
          ].map((t, i) => (
            <SwiperSlide key={i}>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow text-center">
                <p className="italic text-gray-700 dark:text-gray-300">
                  “{t.text}”
                </p>
                <h4 className="mt-3 font-bold text-lg">{t.name}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ===================================== */}
      {/* 🔥 CTA - ĐĂNG KÝ EMAIL */}
      {/* ===================================== */}
      <section className="bg-black text-white rounded-2xl p-10 text-center shadow-xl">
        <h2 className="text-3xl font-bold">Nhận ưu đãi đặc biệt</h2>
        <p className="mt-3 text-gray-300">
          Đăng ký email để nhận thông tin khuyến mãi sớm nhất!
        </p>

        <div className="mt-6 flex justify-center gap-3">
          <input
            type="email"
            placeholder="Nhập email của bạn"
            className="px-4 py-3 rounded-xl text-black w-64"
          />
          <button className="bg-cyan-500 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-600">
            Đăng Ký
          </button>
        </div>
      </section>
    </div>
  );
}
