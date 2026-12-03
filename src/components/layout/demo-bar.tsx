"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { FlaskConical, RotateCcw, X } from "lucide-react";
import { customers } from "@/mocks/data";
import { useDemo, type DemoRole } from "@/features/demo-store";
import { Select } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * Thanh "Chế độ xem thử": chỉ dùng trong giai đoạn giao diện, khi chưa có đăng nhập thật.
 * Ẩn hoàn toàn khi NEXT_PUBLIC_DEMO_BAR=off (sẽ gỡ bỏ ở Bước 4).
 */
export function DemoBar({ className }: { className?: string }) {
  const t = useTranslations("demo");
  const demo = useDemo();
  const [open, setOpen] = React.useState(false);
  if (process.env.NEXT_PUBLIC_DEMO_BAR === "off") return null;
  const roles: DemoRole[] = ["guest", "customer", "staff", "admin"];
  return (
    <div className={cn("fixed bottom-20 left-3 z-[55] md:bottom-4 md:left-4", className)}>
      {open ? (
        <div className="w-[300px] animate-fade-up rounded-md border border-dashed border-warning bg-surface p-3 shadow-pop">
          <div className="mb-2 flex items-center justify-between">
            <p className="inline-flex items-center gap-1.5 text-small font-semibold text-warning-ink"><FlaskConical className="size-4" />{t("title")}</p>
            <button onClick={() => setOpen(false)} className="rounded-sm p-1 text-ink-subtle hover:bg-surface-sunken" aria-label={t("hide")}><X className="size-4" /></button>
          </div>
          <p className="mb-3 text-caption text-ink-muted">{t("explain")}</p>
          <div className="grid grid-cols-2 gap-1.5" role="radiogroup" aria-label={t("title")}>
            {roles.map((r) => (
              <button key={r} role="radio" aria-checked={demo.role === r} onClick={() => demo.setRole(r)} className={cn("h-9 rounded-sm border text-caption font-medium", demo.role === r ? "border-primary bg-primary-soft text-primary-ink" : "border-border text-ink-muted hover:bg-surface-sunken")}>
                {t(r)}
              </button>
            ))}
          </div>
          {demo.role === "customer" && (
            <div className="mt-2">
              <label className="sr-only" htmlFor="demo-cus">{t("pickCustomer")}</label>
              <Select id="demo-cus" value={demo.customerId} onChange={(e) => demo.setCustomer(e.target.value)} className="h-9 text-small">
                {customers.map((c) => <option key={c.id} value={c.id}>{c.full_name}{c.is_locked ? " ×" : ""}</option>)}
              </Select>
            </div>
          )}
          <button onClick={demo.reset} className="mt-3 inline-flex items-center gap-1 text-caption text-ink-subtle hover:text-ink"><RotateCcw className="size-3" />{t("reset")}</button>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-dashed border-warning bg-surface px-3 text-caption font-semibold text-warning-ink shadow-raise" aria-label={t("open")}>
          <FlaskConical className="size-4" />
          {t("title")}: {t(demo.role)}
        </button>
      )}
    </div>
  );
}
