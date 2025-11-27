"use client";
import { useState, useEffect } from "react";
import { AuthAPI } from "@/lib/api/auth";
import { useAuthStore } from "@/store/authSlice";

export const useAuth = () => {
  const { user, setUser } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AuthAPI.me()
      .then((res) => setUser(res.data))
      .finally(() => setLoading(false));
  }, [setUser]);

  return { user, loading };
};
