"use client";
import { useDemo } from "@/features/demo-store";

export function useCustomerStats() {
  const demo = useDemo();
  return (id: string) => {
    const os = demo.allOrders.filter((o) => o.user_id === id);
    return { orders: os.length, spent: os.filter((o) => o.status === "delivered").reduce((s, o) => s + o.total, 0) };
  };
}

