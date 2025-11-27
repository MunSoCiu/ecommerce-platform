"use client";

import Link from "next/link";
import { ShoppingCart, User, Menu, X, Search, Sparkles } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useState, useEffect } from "react";

export default function HeaderAI() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [parallax, setParallax] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      setParallax(window.scrollY * 0.2);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{ transform: `translateY(${parallax * -0.2}px)` }}
      className={`
        fixed top-0 w-full z-50 
        transition-all duration-500 
        backdrop-blur-3xl 
        shadow-[0_0_25px_rgba(0,0,0,0.1)]
        border-b border-white/10
        ${
          scrolled
            ? "bg-white/10 dark:bg-gray-900/20"
            : "bg-white/5 dark:bg-gray-900/10"
        }
      `}
    >
      {/* Glow light effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[400px] h-[200px] bg-cyan-400/20 blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[180px] bg-blue-500/10 blur-[120px] animate-pulse delay-300"></div>
      </div>

      <div className="container mx-auto flex justify-between items-center p-4 relative">
        {/* Logo - AI Glow */}
        <Link
          href="/"
          className="text-3xl font-extrabold tracking-tight flex items-center gap-2 
            bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 
            bg-clip-text text-transparent 
            drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]
            hover:scale-105 transition-all"
        >
          <Sparkles size={24} className="text-cyan-300 animate-spin-slow" />
          MC Labs
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex w-1/3 relative group">
          <input
            placeholder="Search anything ....."
            className="
              w-full px-5 py-2 rounded-2xl 
              bg-white/10 dark:bg-gray-800/30
              border border-white/20 
              text-sm
              focus:ring-2 focus:ring-cyan-400/40
              transition-all outline-none
            "
          />
          <Search
            size={18}
            className="absolute right-4 top-2 text-gray-300 group-hover:text-cyan-300 transition"
          />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 text-[15px]">
          <Link
            href="/products"
            className="hover:text-cyan-300 transition-all hover:translate-y-[-2px]"
          >
            Sản Phẩm
          </Link>

          <Link
            href="/cart"
            className="hover:text-cyan-300 transition-all flex items-center gap-1 hover:translate-y-[-2px]"
          >
            <ShoppingCart size={20} />
          </Link>

          <Link
            href="/login"
            className="hover:text-cyan-300 transition-all hover:translate-y-[-2px]"
          >
            <User size={20} />
          </Link>

          <ThemeToggle />
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden hover:scale-110 transition"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile panel AI */}
      <div
        className={`
          md:hidden transition-all duration-500 overflow-hidden 
          bg-white/10 dark:bg-gray-900/30 backdrop-blur-xl
          ${open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="p-4 space-y-4 text-lg">
          <input
            placeholder="Search..."
            className="w-full px-4 py-2 rounded-xl bg-white/10 dark:bg-gray-800/30 border border-white/20 outline-none"
          />

          <Link href="/products" onClick={() => setOpen(false)}>
            Sản Phẩm
          </Link>
          <Link href="/cart" onClick={() => setOpen(false)}>
            Giỏ Hàng
          </Link>
          <Link href="/login" onClick={() => setOpen(false)}>
            Tài Khoản
          </Link>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
