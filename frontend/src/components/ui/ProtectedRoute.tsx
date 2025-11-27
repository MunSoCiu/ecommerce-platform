"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { jwtDecode, JwtPayload } from "jwt-decode";
import LoadingSkeleton from "./LoadingSkeleton";

interface Props {
  children: React.ReactNode;
  role?: "admin" | "user";
}

interface CustomJwtPayload extends JwtPayload {
  role?: "admin" | "user";
}

export default function ProtectedRoute({ children, role }: Props) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/(auth)/login");
      return;
    }

    try {
      const decoded = jwtDecode<CustomJwtPayload>(token);

      if (role && decoded.role !== role) {
        router.push("/");
        return;
      }

      setAuthorized(true);
    } catch {
      localStorage.removeItem("token");
      router.push("/(auth)/login");
    }
  }, [role, router]);

  if (!authorized) return <LoadingSkeleton lines={4} />;
  return <>{children}</>;
}
