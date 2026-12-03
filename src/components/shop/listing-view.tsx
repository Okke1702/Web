"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, SearchX, X, ChevronRight } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { allBrands, getCategory, searchProducts, tx, type SortKey } from "@/features/catalog";
import { useCatalog } from "@/features/catalog-context";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { ProductGrid, ProductCardSkeleton } from "./product-card";
import { Checkbox, Radio } from "@/components/ui/checkbox";
import { Select, Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogTrigger, SheetContent, DialogClose } from "@/components/ui/dialog";
import { EmptyState, Stars } from "@/components/common/states";

const PAGE_SIZE = 20;
const PRICE_PRESETS = [
  { key: "under200", min: undefined, max: 200000 },
  { key: "200to500", min: 200000, max: 500000 },
  { key: "500to1m", min: 500000, max: 1000000 },
  { key: "over1m", min: 1000000, max: undefined },
] as const;

function useFilters(fixedCategory?: string) {
  const sp = useSearchParams();
  const num = (k: string) => (sp.get(k) ? Number(sp.get(k)) : undefined);
  return {
    q: sp.get("q") ?? "",
    category: fixedCategory ?? sp.get("cat") ?? undefined,
    minPrice: num("min"),
    maxPrice: num("max"),
    brands: sp.getAll("brand"),
    minRating: num("rating"),
    inStock: sp.get("stock") === "1",
    onSale: sp.get("sale") === "1",
    sort: (sp.get("sort") as SortKey) || "popular",
    page: num("page") ?? 1,
    sp,
  };
}

function FilterPanel({ fixedCategory, f, set }: { fixedCategory?: string; f: ReturnType<typeof useFilters>; set: (patch: Record<string, string | string[] | undefined>) => void }) {
  const t = useTranslations("listing");
  const tc = useTranslations("common");
  const locale = useLocale();
  const cat = useCatalog();
  const { categories } = cat;
  const brands = allBrands(cat, f.category);
  const [min, setMin] = React.useState(f.minPrice?.toString() ?? "");
  const [max, setMax] = React.useState(f.maxPrice?.toString() ?? "");
  const group = "border-b border-border pb-5 mb-5 last:border-0 last:mb-0";
  const title = "mb-3 text-small font-semibold text-ink";
  return (
    <div>
      {!fixedCategory && (
        <div className={group}>
          <h3 className={title}>{t("category")}</h3>
          <ul className="space-y-1">
            <li>
              <label className="flex cursor-pointer items-center gap-2.5 py-1 text-small"><Radio name="cat" checked={!f.category} onChange={() => set({ cat: undefined })} />{tc("all")}</label>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <label className="flex cursor-pointer items-center gap-2.5 py-1 text-small"><Radio name="cat" checked={f.category === c.slug} onChange={() => set({ cat: c.slug, brand: undefined })} />{tx(c, "name", locale)}</label>
              </li>
            ))}
          </ul>
        </div>
      )}
      {fixedCategory && (
        <div className={group}>
          <h3 className={title}>{t("category")}</h3>
          <ul className="space-y-0.5">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/danh-muc/${c.slug}`} className={cn("flex items-center justify-between rounded-sm px-2 py-1.5 text-small", c.slug === fixedCategory ? "bg-primary-soft font-medium text-primary-ink" : "text-ink-muted hover:bg-surface-sunken")}>
                  {tx(c, "name", locale)} <ChevronRight className="size-4 opacity-50" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className={group}>
        <h3 className={title}>{t("price")}</h3>
        <div className="mb-3 flex flex-wrap gap-2">
          {PRICE_PRESETS.map((p) => {
            const active = f.minPrice === p.min && f.maxPrice === p.max;
            return (
              <button key={p.key} type="button" onClick={() => { set({ min: p.min?.toString(), max: p.max?.toString() }); setMin(p.min?.toString() ?? ""); setMax(p.max?.toString() ?? ""); }} className={cn("rounded-full border px-3 py-1 text-caption", active ? "border-primary bg-primary-soft text-primary-ink" : "border-border text-ink-muted hover:border-border-strong")}>
                {t(p.key)}
              </button>
            );
          })}
        </div>
        <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); set({ min: min || undefined, max: max || undefined }); }}>
          <Input inputMode="numeric" aria-label={t("priceFrom")} placeholder={t("priceFrom")} value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} className="h-9 text-small" />
          <span className="text-ink-subtle">–</span>
          <Input inputMode="numeric" aria-label={t("priceTo")} placeholder={t("priceTo")} value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} className="h-9 text-small" />
          <Button type="submit" variant="secondary" size="sm">{tc("apply")}</Button>
        </form>
      </div>
      <div className={group}>
        <h3 className={title}>{t("brand")}</h3>
        <ul className="max-h-56 space-y-1 overflow-y-auto">
          {brands.map((b) => (
            <li key={b}>
              <label className="flex cursor-pointer items-center gap-2.5 py-1 text-small">
                <Checkbox checked={f.brands.includes(b)} onChange={(e) => set({ brand: e.target.checked ? [...f.brands, b] : f.brands.filter((x) => x !== b) })} />
                {b}
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className={group}>
        <h3 className={title}>{t("rating")}</h3>
        <ul className="space-y-1">
          {[4.5, 4, 3].map((r) => (
            <li key={r}>
              <label className="flex cursor-pointer items-center gap-2.5 py-1 text-small">
                <Radio name="rating" checked={f.minRating === r} onChange={() => set({ rating: String(r) })} />
                <Stars value={r} size="md" /> <span className="text-ink-muted">{t("ratingUp", { n: r })}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className={group}>
        <h3 className={title}>{t("availability")}</h3>
        <label className="flex cursor-pointer items-center gap-2.5 py-1 text-small"><Checkbox checked={f.inStock} onChange={(e) => set({ stock: e.target.checked ? "1" : undefined })} />{t("inStock")}</label>
        <label className="flex cursor-pointer items-center gap-2.5 py-1 text-small"><Checkbox checked={f.onSale} onChange={(e) => set({ sale: e.target.checked ? "1" : undefined })} />{t("onSale")}</label>
      </div>
    </div>
  );
}

export function ListingView({ fixedCategory }: { fixedCategory?: string }) {
  const t = useTranslations("listing");
  const ts = useTranslations("sort");
  const tc = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const f = useFilters(fixedCategory);
  const [pending, startTransition] = React.useTransition();
  const catalog = useCatalog();

  const set = (patch: Record<string, string | string[] | undefined>) => {
    const next = new URLSearchParams(f.sp.toString());
    for (const [k, v] of Object.entries(patch)) {
      next.delete(k);
      if (Array.isArray(v)) v.forEach((x) => next.append(k, x));
      else if (v != null && v !== "") next.set(k, v);
    }
    if (!("page" in patch)) next.delete("page");
    startTransition(() => router.replace(`${pathname}?${next.toString()}`, { scroll: false }));
  };

  const results = searchProducts(catalog, f);
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(f.page, pages);
  const shown = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const cat = f.category ? getCategory(catalog, f.category) : undefined;

  const chips: { label: string; clear: Record<string, undefined | string[]> }[] = [];
  if (f.q) chips.push({ label: `“${f.q}”`, clear: { q: undefined } });
  if (!fixedCategory && cat) chips.push({ label: tx(cat, "name", locale), clear: { cat: undefined } });
  if (f.minPrice != null || f.maxPrice != null) chips.push({ label: `${f.minPrice != null ? formatVND(f.minPrice) : "0 ₫"} – ${f.maxPrice != null ? formatVND(f.maxPrice) : "∞"}`, clear: { min: undefined, max: undefined } });
  f.brands.forEach((b) => chips.push({ label: b, clear: { brand: f.brands.filter((x) => x !== b) } }));
  if (f.minRating) chips.push({ label: t("ratingUp", { n: f.minRating }), clear: { rating: undefined } });
  if (f.inStock) chips.push({ label: t("inStock"), clear: { stock: undefined } });
  if (f.onSale) chips.push({ label: t("onSale"), clear: { sale: undefined } });

  const title = fixedCategory && cat ? tx(cat, "name", locale) : f.q ? t("searchTitle", { q: f.q }) : f.onSale ? t("onSale") : t("searchAll");

  return (
    <div className="container-page py-6">
      <nav aria-label={tc("breadcrumb")} className="mb-3 flex items-center gap-1 text-caption text-ink-subtle">
        <Link href="/" className="hover:text-primary">{tc("home")}</Link>
        <ChevronRight className="size-3.5" />
        <span className="text-ink-muted">{title}</span>
      </nav>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-h2 font-bold text-ink">{title}</h1>
          <p className="mt-1 text-small text-ink-muted">{t("count", { count: results.length })}</p>
        </div>
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "lg:hidden")}>
              <SlidersHorizontal /> {t("openFilters")} {chips.length > 0 && <span className="rounded-full bg-primary px-1.5 text-[11px] text-on-primary">{chips.length}</span>}
            </DialogTrigger>
            <SheetContent
              side="bottom"
              title={t("filters")}
              closeLabel={tc("close")}
              footer={
                <div className="flex gap-2">
                  <Button variant="secondary" className="flex-1" onClick={() => router.replace(fixedCategory ? pathname : `${pathname}${f.q ? `?q=${encodeURIComponent(f.q)}` : ""}`)}>{t("clearAll")}</Button>
                  <DialogClose className={cn(buttonVariants(), "flex-1")}>{t("showResults", { count: results.length })}</DialogClose>
                </div>
              }
            >
              <FilterPanel fixedCategory={fixedCategory} f={f} set={set} />
            </SheetContent>
          </Dialog>
          <label className="sr-only" htmlFor="sort">{t("sortBy")}</label>
          <span className="hidden text-small text-ink-muted sm:inline">{t("sortBy")}</span>
          <Select id="sort" value={f.sort} onChange={(e) => set({ sort: e.target.value })} className="h-9 w-auto text-small">
            {(["popular", "newest", "best", "price_asc", "price_desc"] as const).map((k) => <option key={k} value={k}>{ts(k)}</option>)}
          </Select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[248px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-[132px] rounded-md border border-border bg-surface p-4">
            <h2 className="mb-4 flex items-center gap-2 text-body font-semibold"><SlidersHorizontal className="size-4" />{t("filters")}</h2>
            <FilterPanel fixedCategory={fixedCategory} f={f} set={set} />
          </div>
        </aside>
        <div>
          {chips.length > 0 && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {chips.map((c) => (
                <button key={c.label} type="button" onClick={() => set(c.clear)} className="inline-flex h-8 items-center gap-1 rounded-full border border-primary/30 bg-primary-soft pl-3 pr-2 text-small text-primary-ink hover:border-primary" aria-label={t("removeFilter", { name: c.label })}>
                  {c.label} <X className="size-3.5" />
                </button>
              ))}
              <button type="button" onClick={() => router.replace(fixedCategory ? pathname : pathname)} className="text-small font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline">{t("clearAll")}</button>
            </div>
          )}
          <div className={cn("transition-opacity duration-150", pending && "opacity-60")} aria-busy={pending}>
            {shown.length ? (
              <ProductGrid products={shown} className="xl:grid-cols-4" priorityCount={4} />
            ) : (
              <div className="rounded-md border border-border bg-surface">
                <EmptyState
                  icon={SearchX}
                  title={t("noResultsTitle")}
                  text={t("noResultsText")}
                  action={
                    <>
                      <Button variant="secondary" onClick={() => router.replace(pathname)}>{t("clearAll")}</Button>
                      <Link href="/" className={buttonVariants()}>{tc("home")}</Link>
                    </>
                  }
                />
              </div>
            )}
          </div>
          {pages > 1 && (
            <nav className="mt-8 flex items-center justify-center gap-2" aria-label={tc("page", { page, total: pages })}>
              <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => set({ page: String(page - 1) })}>{tc("previous")}</Button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Button key={n} variant={n === page ? "primary" : "ghost"} size="icon-sm" aria-current={n === page ? "page" : undefined} onClick={() => set({ page: String(n) })}>{n}</Button>
              ))}
              <Button variant="secondary" size="sm" disabled={page >= pages} onClick={() => set({ page: String(page + 1) })}>{tc("nextPage")}</Button>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}

export function ListingSkeleton() {
  return (
    <div className="container-page py-6">
      <div className="mb-6 h-14" />
      <div className="grid gap-6 lg:grid-cols-[248px_minmax(0,1fr)]">
        <div className="hidden h-96 rounded-md border border-border bg-surface lg:block" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => <ProductCardSkeleton key={i} />)}
        </div>
      </div>
    </div>
  );
}
