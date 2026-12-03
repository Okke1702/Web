"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ShoppingCart, Trash2, Truck, AlertCircle, ArrowLeft } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { useDemo } from "@/features/demo-store";
import { useCartLines } from "@/features/use-cart";
import { computeQuote } from "@/features/pricing";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/components/ui/toast";
import { QtyStepper } from "@/components/shop/qty-stepper";
import { CouponBox } from "@/components/shop/coupon-box";
import { EmptyState } from "@/components/common/states";

export default function CartPage() {
  const t = useTranslations("cart");
  const demo = useDemo();
  const toast = useToast();
  const router = useRouter();
  const { lines, selected, subtotal, count, ready } = useCartLines();
  const [coupon, setCoupon] = React.useState<string | null>(null);
  const q = computeQuote(subtotal, null, coupon);
  const allSelected = lines.length > 0 && lines.every((l) => l.selected || l.out);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc mã giảm giá đã nhập ở bước trước (chỉ có trên trình duyệt)
    try { const c = sessionStorage.getItem("coupon"); if (c) setCoupon(c); } catch {}
  }, []);
  React.useEffect(() => {
    try { if (coupon) sessionStorage.setItem("coupon", coupon); else sessionStorage.removeItem("coupon"); } catch {}
  }, [coupon]);

  if (!ready) {
    return (
      <div className="container-page py-6">
        <Skeleton className="mb-6 h-8 w-48" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-28" />)}</div>
          <Skeleton className="h-72" />
        </div>
      </div>
    );
  }

  if (!lines.length) {
    return (
      <div className="container-page py-10">
        <div className="rounded-lg border border-border bg-surface">
          <EmptyState icon={ShoppingCart} title={t("emptyTitle")} text={t("emptyText")} action={<Link href="/" className={buttonVariants({ size: "lg" })}>{t("emptyCta")}</Link>} />
        </div>
      </div>
    );
  }

  const remove = (variantId: string) => {
    demo.removeFromCart(variantId);
    toast({ tone: "success", title: t("removed") });
  };

  return (
    <div className="container-page py-6">
      <h1 className="mb-5 text-h2 font-bold">{t("title")} <span className="text-h4 font-normal text-ink-subtle">({lines.length})</span></h1>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <div className="mb-3 flex items-center justify-between rounded-md border border-border bg-surface px-4 py-3">
            <label className="flex cursor-pointer items-center gap-3 text-small font-medium">
              <Checkbox checked={allSelected} onChange={(e) => demo.selectAll(e.target.checked)} />
              {t("selectAll", { count: lines.length })}
            </label>
            <button disabled={!selected.length} onClick={() => { demo.clearSelected(); toast({ tone: "success", title: t("removed") }); }} className="inline-flex items-center gap-1.5 text-small text-ink-muted hover:text-danger-ink disabled:opacity-40">
              <Trash2 className="size-4" />{t("removeSelected")}
            </button>
          </div>

          <div className="hidden grid-cols-[minmax(0,1fr)_120px_130px_120px_40px] gap-4 px-4 pb-2 text-caption font-medium text-ink-subtle md:grid">
            <span className="pl-8">{t("product")}</span><span className="text-right">{t("unitPrice")}</span><span className="text-center">{t("quantity")}</span><span className="text-right">{t("lineTotal")}</span><span />
          </div>

          <ul className="space-y-3">
            {lines.map((l) => (
              <li key={l.variantId} className={cn("rounded-md border bg-surface p-4", l.out ? "border-danger/30" : "border-border")}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 md:grid-cols-[auto_minmax(0,1fr)_120px_130px_120px_40px] md:items-center md:gap-4">
                  <Checkbox checked={l.selected && !l.out} disabled={l.out} onChange={() => demo.toggleSelect(l.variantId)} aria-label={l.name} className="mt-8 md:mt-0" />
                  <div className="flex min-w-0 gap-3">
                    <Link href={`/san-pham/${l.product.slug}`} className="shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.product.images[0]} alt="" className={cn("size-20 rounded-sm border border-border object-cover", l.out && "opacity-50 grayscale")} />
                    </Link>
                    <div className="min-w-0">
                      <Link href={`/san-pham/${l.product.slug}`} className="line-clamp-2 text-small font-medium text-ink hover:text-primary">{l.name}</Link>
                      {l.label && <p className="mt-1 inline-block rounded-[4px] bg-surface-sunken px-1.5 py-0.5 text-caption text-ink-muted">{t("variant", { variant: l.label })}</p>}
                      {l.out && <p className="mt-1 flex items-center gap-1 text-caption text-danger-ink"><AlertCircle className="size-3.5" />{t("outOfStock")}</p>}
                      {l.over && <p className="mt-1 text-caption text-warning-ink">{t("overStock", { count: l.variant.stock })}</p>}
                      <div className="mt-2 flex items-center gap-3 md:hidden">
                        <span className="text-small font-semibold tabular-nums text-ink">{formatVND(l.price.price)}</span>
                        {l.price.compareAt && <span className="text-caption text-ink-subtle line-through">{formatVND(l.price.compareAt)}</span>}
                      </div>
                      <div className="mt-2 flex items-center justify-between md:hidden">
                        <QtyStepper size="sm" value={l.qty} onChange={(v) => demo.setQty(l.variantId, v)} max={Math.max(1, l.variant.stock)} disabled={l.out} />
                        <button onClick={() => remove(l.variantId)} className="rounded-sm p-2 text-ink-subtle hover:text-danger-ink" aria-label={t("remove")}><Trash2 className="size-4" /></button>
                      </div>
                    </div>
                  </div>
                  <div className="hidden text-right md:block">
                    <p className="text-small font-medium tabular-nums">{formatVND(l.price.price)}</p>
                    {l.price.compareAt && <p className="text-caption text-ink-subtle line-through tabular-nums">{formatVND(l.price.compareAt)}</p>}
                  </div>
                  <div className="hidden justify-center md:flex"><QtyStepper size="sm" value={l.qty} onChange={(v) => demo.setQty(l.variantId, v)} max={Math.max(1, l.variant.stock)} disabled={l.out} /></div>
                  <p className="hidden text-right text-small font-semibold text-danger-ink tabular-nums md:block">{formatVND(l.lineTotal)}</p>
                  <button onClick={() => remove(l.variantId)} className="hidden rounded-sm p-2 text-ink-subtle hover:bg-surface-sunken hover:text-danger-ink md:block" aria-label={t("remove")}><Trash2 className="size-4" /></button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-caption text-ink-subtle">{t("unselectedNote")}</p>
          <Link href="/" className="mt-4 inline-flex items-center gap-1 text-small font-medium text-primary hover:underline"><ArrowLeft className="size-4" />{t("continue")}</Link>
        </div>

        <aside className="lg:sticky lg:top-[100px] lg:self-start">
          <div className="space-y-4 rounded-md border border-border bg-surface p-5">
            <h2 className="text-h4 font-semibold">{t("summary")}</h2>
            <div className="rounded-sm bg-primary-soft/60 p-3 text-caption text-primary-ink">
              <p className="mb-2 flex items-center gap-1.5 font-medium"><Truck className="size-4" />{q.freeShipRemaining > 0 ? t("freeShipProgress", { amount: formatVND(q.freeShipRemaining) }) : t("freeShipReached")}</p>
              <div className="h-1.5 overflow-hidden rounded-full bg-primary/15"><div className="h-full rounded-full bg-primary transition-[width] duration-200" style={{ width: `${Math.min(100, (subtotal / 500000) * 100)}%` }} /></div>
            </div>
            <CouponBox subtotal={subtotal} code={q.coupon?.code ?? null} onChange={setCoupon} />
            <dl className="space-y-2 border-t border-border pt-4 text-small">
              <div className="flex justify-between"><dt className="text-ink-muted">{t("subtotal", { count })}</dt><dd className="tabular-nums">{formatVND(subtotal)}</dd></div>
              {q.discount > 0 && <div className="flex justify-between text-success-ink"><dt>{t("discount")}</dt><dd className="tabular-nums">−{formatVND(q.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-ink-muted">{t("shipping")}</dt><dd className="text-ink-subtle">{q.coupon?.type === "free_shipping" || q.freeShipRemaining === 0 ? formatVND(0) : t("shippingEstimate")}</dd></div>
            </dl>
            <div className="flex items-baseline justify-between border-t border-border pt-4">
              <span className="font-medium">{t("total")}</span>
              <span className="text-h3 font-bold text-danger-ink tabular-nums">{formatVND(subtotal - q.discount)}</span>
            </div>
            <p className="-mt-3 text-right text-caption text-ink-subtle">{t("vatNote")}</p>
            <Button size="lg" className="w-full" disabled={!count} onClick={() => router.push("/thanh-toan")}>
              {count ? t("checkout", { count }) : t("selectToCheckout")}
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
