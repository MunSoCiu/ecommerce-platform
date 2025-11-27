"use client";
import { useEffect, useState } from "react";
import { OrdersAPI } from "@/lib/api/orders";

export const useOrders = (id?: number) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [order, setOrder] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      if (id) {
        const res = await OrdersAPI.getById(id);
        setOrder(res.data);
      } else {
        const res = await OrdersAPI.getMine();
        setOrders(res.data);
      }
      setLoading(false);
    };
    fetchOrders();
  }, [id]);

  return { orders, order, loading };
};
