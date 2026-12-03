"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Heart, ShoppingCart } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import type { Product } from "@/mocks/types";
import { cardPrice, priceOfVariant, tx } from "@/features/catalog";
import { useDemo } from "@/features/demo-store";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { QtyStepper } from "./qty-stepper";
import { VariantPicker, useVariantSelection } from "./variant-picker";

/** Khối giá + chọn phân loại + số lượng + nút mua. Dùng ở trang chi tiết và Xem nhanh. */
export function PurchasePanel({ product: p, compact, onAdded }: { product: Product; compact?: boolean; onAdded?: () => void }) {
  const t = useTranslations("detail");
  const tcard = useTranslations("card");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const router = useRouter();
  const { sel, variant, choose, missing } = useVariantSelection(p);
  const [qty, setQty] = React.useState(1);
  const [err, setErr] = React.useState<string | null>(null);
  const price = variant ? priceOfVariant(p, variant) : { ...cardPrice(p) };
  const stock = variant?.stock ?? null;
  const out = stock === 0;
  const wished = demo.ready && demo.wishlist.includes(p.id);

  const add = (buyNow: boolean) => {
    if (!variant) {
      setErr(t("selectVariant", { name: missing ? tx(missing, "name", locale).toLowerCase() : "" }));
      return;
    }
    if (out) return;
    demo.addToCart(variant.id, qty);
    if (buyNow) {
      demo.cart.forEach((l) => l.variantId !== variant.id && demo.toggleSelect(l.variantId, false));
      router.push("/thanh-toan");
      return;
    }
    toast({ tone: "success", title: t("added"), description: `${tx(p, "name", locale)} × ${qty}` });
    onAdded?.();
  };

  return (
    <div className="space-y-5">
      <div className={cn("rounded-md bg-surface-muted p-4", compact && "p-3")}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className={cn("font-bold tabular-nums", compact ? "text-h2" : "text-h1", price.compareAt ? "text-danger-ink" : "text-ink")}>{formatVND(price.price)}</span>
          {price.compareAt && (
            <>
              <span className="text-body text-ink-subtle line-through tabular-nums">{formatVND(price.compareAt)}</span>
              <Chip tone="solidDanger">-{price.percent}%</Chip>
            </>
          )}
        </div>
        {price.compareAt && <p className="mt-1 text-small text-danger-ink">{t("save", { amount: formatVND(price.compareAt - price.price) })}</p>}
      </div>

      {p.options.length > 0 && <VariantPicker product={p} sel={sel} onChoose={(oi, vid) => { choose(oi, vid); setErr(null); setQty(1); }} error={err} />}

      <div className="flex flex-wrap items-center gap-4">
        <span className="text-small text-ink-muted">{t("quantity")}</span>
        <QtyStepper value={qty} onChange={setQty} max={Math.max(1, Math.min(99, stock ?? 99))} disabled={out} />
        {variant && (
          <span className={cn("text-small", out ? "font-medium text-danger-ink" : stock! <= 5 ? "font-medium text-warning-ink" : "text-ink-subtle")}>
            {out ? t("variantOut") : stock! <= 5 ? t("lowStock", { count: stock! }) : t("inStock", { count: stock! })}
          </span>
        )}
      </div>

      <div className="flex gap-3">
        <Button variant="soft" size="lg" className="flex-1" onClick={() => add(false)} disabled={out}>
          <ShoppingCart />
          {t("addToCart")}
        </Button>
        <Button size="lg" className="flex-1" onClick={() => add(true)} disabled={out}>
          {out ? tcard("outOfStock") : t("buyNow")}
        </Button>
        {!compact && (
          <Button
            variant="secondary"
            size="lg"
            className="w-12 px-0"
            aria-pressed={wished}
            aria-label={wished ? tcard("removeWish") : tcard("addWish")}
            onClick={() => demo.toggleWish(p.id)}
          >
            <Heart className={cn(wished && "fill-danger text-danger")} />
          </Button>
        )}
      </div>
    </div>
  );
}
