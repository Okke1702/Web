"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Eye, Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/mocks/types";
import { MOCK_NOW } from "@/mocks/data";
import { cardPrice, totalStock, tx } from "@/features/catalog";
import { useDemo } from "@/features/demo-store";
import { formatCompact, formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { Chip } from "@/components/ui/badge";
import { Stars } from "@/components/common/states";
import { useToast } from "@/components/ui/toast";
import { QuickView } from "./quick-view";
import { Skeleton } from "@/components/ui/skeleton";

export function ProductCard({ product: p, priority }: { product: Product; priority?: boolean }) {
  const t = useTranslations("card");
  const td = useTranslations("detail");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const [qvOpen, setQvOpen] = React.useState(false);
  const price = cardPrice(p);
  const stock = totalStock(p);
  const out = stock === 0;
  const low = !out && stock <= 5;
  const wished = demo.ready && demo.wishlist.includes(p.id);
  const name = tx(p, "name", locale);
  // "Mới" = đăng trong 7 ngày (tính theo ngày của dữ liệu giả)
  const isNew = new Date(MOCK_NOW).getTime() - new Date(p.created_at).getTime() < 7 * 86400000;

  const quickAdd = () => {
    if (p.variants.length > 1) return setQvOpen(true);
    demo.addToCart(p.variants[0].id);
    toast({ tone: "success", title: td("added"), description: name });
  };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-md border border-border bg-surface transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-raise">
      <div className="relative aspect-square overflow-hidden bg-surface-sunken">
        <Link href={`/san-pham/${p.slug}`} tabIndex={-1} aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.images[0]}
            alt=""
            loading={priority ? "eager" : "lazy"}
            className={cn("size-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.04]", out && "opacity-60 grayscale")}
          />
        </Link>
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1">
          {price.percent > 0 && <Chip tone="solidDanger">-{price.percent}%</Chip>}
          {isNew && !price.percent && <Chip tone="primary">{t("new")}</Chip>}
          {out && <Chip tone="neutral">{t("outOfStock")}</Chip>}
          {low && <Chip tone="warning">{t("lowStock")}</Chip>}
        </div>
        <button
          type="button"
          onClick={() => {
            const added = demo.toggleWish(p.id);
            toast({ tone: "success", title: added ? t("addWish") : t("removeWish"), description: name });
          }}
          aria-pressed={wished}
          aria-label={wished ? t("removeWish") : t("addWish")}
          className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full bg-surface/90 text-ink-muted shadow-sm transition-colors hover:text-danger"
        >
          <Heart className={cn("size-[18px]", wished && "fill-danger text-danger")} />
        </button>
        <button
          type="button"
          onClick={() => setQvOpen(true)}
          className="absolute inset-x-2 bottom-2 hidden h-9 translate-y-2 items-center justify-center gap-1.5 rounded-sm bg-surface/95 text-small font-medium text-ink opacity-0 shadow-sm transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 md:flex"
        >
          <Eye className="size-4" />
          {t("quickView")}
        </button>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="line-clamp-2 min-h-10 text-small font-medium text-ink">
          <Link href={`/san-pham/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {name}
          </Link>
        </h3>
        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <span className={cn("text-h4 font-semibold tabular-nums", price.compareAt ? "text-danger-ink" : "text-ink")}>
            {price.from && <span className="mr-1 text-caption font-normal text-ink-subtle">{t("from")}</span>}
            {formatVND(price.price)}
          </span>
          {price.compareAt && <span className="text-caption text-ink-subtle line-through tabular-nums">{formatVND(price.compareAt)}</span>}
        </div>
        <div className="mt-1.5 flex min-w-0 items-center gap-2 whitespace-nowrap text-caption text-ink-subtle">
          {p.rating_count ? (
            <span className="inline-flex items-center gap-1" aria-label={t("rating", { rating: p.rating_avg })}>
              <Stars value={p.rating_avg} className="hidden sm:inline-flex" />
              <Star className="size-3 fill-rating text-rating sm:hidden" aria-hidden />
              <span className="tabular-nums">{p.rating_avg.toFixed(1)}</span>
            </span>
          ) : (
            <span className="truncate">{t("noReviews")}</span>
          )}
          {p.sold_count > 0 && <span className="truncate border-l border-border pl-2">{t("sold", { count: formatCompact(p.sold_count, locale) })}</span>}
        </div>
        <div className="relative z-10 mt-auto pt-3">
          <button
            type="button"
            disabled={out}
            onClick={quickAdd}
            className="flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-sm border border-primary/30 px-2 text-caption font-medium sm:text-small [&_svg]:hidden sm:[&_svg]:block text-primary transition-colors hover:bg-primary hover:text-on-primary disabled:border-border disabled:text-ink-subtle disabled:hover:bg-transparent"
          >
            <ShoppingCart className="size-4" />
            {out ? t("outOfStock") : p.variants.length > 1 ? t("chooseOptions") : t("addToCart")}
          </button>
        </div>
      </div>
      <QuickView product={p} open={qvOpen} onOpenChange={setQvOpen} />
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-md border border-border bg-surface">
      <Skeleton className="aspect-square rounded-none" />
      <div className="space-y-2 p-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-9 w-full" />
      </div>
    </div>
  );
}

export function ProductGrid({ products, className, priorityCount = 0 }: { products: Product[]; className?: string; priorityCount?: number }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-5", className)}>
      {products.map((p, i) => <ProductCard key={p.id} product={p} priority={i < priorityCount} />)}
    </div>
  );
}
