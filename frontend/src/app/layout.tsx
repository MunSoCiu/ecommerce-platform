import "@/styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "MC Store - Fashion E-commerce",
  description: "Cua hang thoi trang hien dai",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="scroll-smooth">
      <body
        className={`min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900
          text-gray-800 dark:text-gray-200 overflow-x-hidden relative
          transition-colors duration-300`}
      >
        {/* ============================== */}
        {/* 🔹 TOP BAR (Free ship + Hotline) */}
        {/* ============================== */}
        <div className="w-full bg-black text-gray-200 text-sm py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <p className="text-xs md:text-sm tracking-wide">
              🚚 FREE SHIP don tu 399.000đ
            </p>
            <p className="text-xs md:text-sm">
              ☎ Hotline: <span className="text-cyan-300">0888 222 444</span>
            </p>
          </div>
        </div>

        {/* ============================== */}
        {/* 🔹 HEADER chính */}
        {/* ============================== */}
        <Header />

        {/* ============================== */}
        {/* 🔹 NỀN GRADIENT đẹp nhẹ nhàng */}
        {/* ============================== */}
        <div
          className="
            fixed inset-0 pointer-events-none -z-20
            bg-gradient-to-br from-cyan-100/20 via-blue-100/10 to-transparent
            dark:from-cyan-900/10 dark:via-blue-800/10 dark:to-transparent
          "
        />

        {/* Glow nhẹ hiện đại */}
        <div className="absolute inset-0 -z-10 opacity-40">
          <div className="absolute top-[20%] left-[10%] w-[450px] h-[350px] bg-cyan-400/20 blur-[150px]" />
          <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[300px] bg-blue-500/20 blur-[150px]" />
        </div>

        {/* ============================== */}
        {/* 🔹 NỘI DUNG TRANG */}
        {/* ============================== */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-8 z-10">
          {children}
        </main>

        {/* ============================== */}
        {/* 🔹 FOOTER */}
        {/* ============================== */}
        <Footer />

        {/* Toast */}
        <Toaster position="top-right" reverseOrder={false} />
      </body>
    </html>
  );
}
