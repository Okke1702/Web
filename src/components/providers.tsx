"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { DemoStoreProvider } from "@/features/demo-store";
import { ToastProvider } from "@/components/ui/toast";

export function Providers({ children }: { children: React.ReactNode }) {
  const t = useTranslations("common");
  return (
    <DemoStoreProvider>
      <ToastProvider closeLabel={t("close")}>{children}</ToastProvider>
    </DemoStoreProvider>
  );
}
