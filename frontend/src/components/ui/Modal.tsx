"use client";
import { useEffect } from "react";

export default function Modal({ open, onClose, title, children }: any) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg w-[90%] md:w-[400px] p-5">
        {title && <h2 className="text-lg font-semibold mb-3">{title}</h2>}
        {children}
        <button
          className="text-sm text-gray-500 mt-3 underline"
          onClick={onClose}
        >
          Đóng
        </button>
      </div>
    </div>
  );
}
