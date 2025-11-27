"use client";
import { cn } from "@/lib/utils/validators";

export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className,
  ...props
}: any) {
  const base = "px-4 py-2 rounded-md font-medium transition-colors";
  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90",
    outline: "border border-gray-300 hover:bg-gray-100",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(base, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
}
