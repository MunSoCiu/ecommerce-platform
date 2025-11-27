"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { LayoutDashboard, Package, Users, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Sidebar() {
  const pathname = usePathname();
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 200) setParallax(scrollY * 0.05);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navs = [
    { label: "Tổng quan", href: "/(dashboard)/admin", icon: LayoutDashboard },
    { label: "Sản phẩm", href: "/(dashboard)/admin/products", icon: Package },
    { label: "Đơn hàng", href: "/(dashboard)/admin/orders", icon: ShoppingBag },
    { label: "Người dùng", href: "/(dashboard)/admin/users", icon: Users },
  ];

  return (
    <aside
      style={{ transform: `translateY(${parallax * -1}px)` }}
      className="
        w-64 h-screen p-6 relative
        bg-white/10 dark:bg-gray-900/20
        backdrop-blur-3xl border-r border-white/20
        shadow-[0_0_25px_rgba(0,0,0,0.15)]
      "
    >
      {/* Neon Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-20 w-40 h-40 bg-cyan-400/15 blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/10 blur-[100px]" />
      </div>

      <h2 className="font-bold text-xl mb-6 bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
        Admin Panel
      </h2>

      <nav className="flex flex-col space-y-2 relative">
        {navs.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                `
                flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-300 relative
                backdrop-blur-xl cursor-pointer
                `,
                active
                  ? "text-cyan-300 bg-cyan-400/20 shadow-[0_0_10px_rgba(0,255,255,0.2)] translate-x-1"
                  : "text-gray-300 hover:bg-white/10 hover:translate-x-1"
              )}
            >
              {/* Animated Active Indicator */}
              {active && (
                <motion.div
                  layoutId="sidebar-active-indicator"
                  className="absolute left-0 top-0 h-full w-[4px]
                             bg-gradient-to-b from-cyan-300 to-blue-400 rounded-r-lg"
                />
              )}

              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
