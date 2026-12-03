"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Ticket, X } from "lucide-react";
import { coupons } from "@/mocks/data";
import { checkCoupon } from "@/features/pricing";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CouponBox({ subtotal, code, onChange }: { subtotal: number; code: string | null; onChange: (c: string | null) => void }) {
  const t = useTranslations("cart");
  const tco = useTranslations("coupon");
  const tc = useTranslations("common");
  const locale = useLocale();
  const [value, setValue] = React.useState("");
  const [err, setErr] = React.useState<string | null>(null);
  const apply = (c: string) => {
    const r = checkCoupon(c, subtotal);
    if (r.error) {
      const min = coupons.find((x) => x.code === c.trim().toUpperCase())?.min_order_amount ?? 0;
      setErr(tco(r.error, { amount: formatVND(min) }));
      return;
    }
    setErr(null);
    setValue("");
    onChange(r.coupon!.code);
  };
  const usable = coupons.filter((c) => c.is_active && new Date(c.ends_at) > new Date("2026-12-03") && new Date(c.starts_at) <= new Date("2026-12-03"));
  return (
    <div>
      {code ? (
        <div className="flex items-center justify-between rounded-sm border border-success/30 bg-success-soft px-3 py-2 text-small text-success-ink">
          <span className="inline-flex items-center gap-2 font-medium"><Ticket className="size-4" />{t("couponApplied", { code })}</span>
          <button onClick={() => onChange(null)} className="rounded-sm p-1 hover:bg-success/10" aria-label={t("couponRemove")}><X className="size-4" /></button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); if (value.trim()) apply(value); }} className="flex gap-2">
          <label htmlFor="coupon" className="sr-only">{t("coupon")}</label>
          <Input id="coupon" value={value} onChange={(e) => { setValue(e.target.value.toUpperCase()); setErr(null); }} placeholder={t("couponPlaceholder")} aria-invalid={!!err} aria-describedby={err ? "coupon-err" : undefined} className="h-10 uppercase placeholder:normal-case" />
          <Button type="submit" variant="secondary" className="h-10" disabled={!value.trim()}>{tc("apply")}</Button>
        </form>
      )}
      {err && <p id="coupon-err" className="mt-1.5 text-caption text-danger-ink" role="alert">{err}</p>}
      {!code && (
        <details className="mt-2 text-small">
          <summary className="cursor-pointer text-primary">{t("availableCoupons")} ({usable.length})</summary>
          <ul className="mt-2 space-y-2">
            {usable.map((c) => {
              const ok = subtotal >= c.min_order_amount;
              return (
                <li key={c.id} className={cn("flex items-center gap-3 rounded-sm border border-dashed p-2", ok ? "border-primary/40" : "border-border opacity-70")}>
                  <span className="rounded-[4px] bg-primary-soft px-2 py-1 font-mono text-caption font-semibold text-primary-ink">{c.code}</span>
                  <span className="min-w-0 flex-1 text-caption text-ink-muted">
                    {c.type === "percent" ? tco("percent", { value: c.value }) : c.type === "fixed" ? tco("fixed", { value: formatVND(c.value) }) : tco("free_shipping")}
                    {c.max_discount ? ` ${tco("maxDiscount", { amount: formatVND(c.max_discount) })}` : ""} · {tco("minOrder", { amount: formatVND(c.min_order_amount) })} · {tco("expires", { date: formatDate(c.ends_at, locale) })}
                  </span>
                  <Button size="sm" variant="ghost" disabled={!ok} onClick={() => apply(c.code)} className="h-8 text-primary">{tc("apply")}</Button>
                </li>
              );
            })}
          </ul>
        </details>
      )}
    </div>
  );
}
