"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { searchProducts, tx, cardPrice } from "@/features/catalog";
import { useCatalog } from "@/features/catalog-context";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { POPULAR_SEARCHES } from "@/mocks/ui-samples";


export function SearchBox({ className }: { className?: string }) {
  const t = useTranslations("header");
  const tc = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const cat = useCatalog();
  const sp = useSearchParams();
  const [q, setQ] = React.useState(sp.get("q") ?? "");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const id = React.useId();

  const results = React.useMemo(() => (q.trim().length >= 2 ? searchProducts(cat, { q, sort: "best" }).slice(0, 6) : []), [q, cat]);

  const submit = (value = q) => {
    const v = value.trim();
    setOpen(false);
    router.push(v ? `/tim-kiem?q=${encodeURIComponent(v)}` : "/tim-kiem");
  };

  return (
    <div className={cn("relative", className)}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (active >= 0 && results[active]) {
            setOpen(false);
            router.push(`/san-pham/${results[active].slug}`);
          } else submit();
        }}
      >
        <label htmlFor={id} className="sr-only">{t("searchPlaceholder")}</label>
        <div className="flex h-11 items-center rounded-sm border border-border bg-surface-muted transition-colors focus-within:border-primary focus-within:bg-surface focus-within:ring-2 focus-within:ring-primary/20">
          <Search className="ml-3 size-5 shrink-0 text-ink-subtle" aria-hidden />
          <input
            id={id}
            value={q}
            onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(-1); }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, -1)); }
              if (e.key === "Escape") setOpen(false);
            }}
            placeholder={t("searchPlaceholder")}
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-body text-ink placeholder:text-ink-subtle focus:outline-none"
            role="combobox"
            aria-expanded={open && q.length >= 2}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            autoComplete="off"
            enterKeyHint="search"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} className="mr-1 rounded-sm p-1.5 text-ink-subtle hover:text-ink" aria-label={tc("close")}>
              <X className="size-4" />
            </button>
          )}
          <button type="submit" className="mr-1 hidden h-9 rounded-[6px] bg-primary px-5 text-small font-medium text-on-primary hover:bg-primary-hover md:block">
            {tc("search")}
          </button>
        </div>
      </form>

      {open && (
        <div id={`${id}-list`} role="listbox" className="absolute inset-x-0 top-[calc(100%+6px)] z-50 animate-fade-up overflow-hidden rounded-md border border-border bg-surface shadow-pop">
          {q.trim().length < 2 ? (
            <div className="p-3">
              <p className="mb-2 px-1 text-caption font-medium text-ink-subtle">{t("popularSearches")}</p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((p) => (
                  <button key={p} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { setQ(p); submit(p); }} className="rounded-full border border-border px-3 py-1 text-small text-ink-muted hover:border-primary hover:text-primary">
                    {p}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length ? (
            <ul className="py-1">
              {results.map((p, i) => (
                <li key={p.id} role="option" aria-selected={i === active}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => { setOpen(false); router.push(`/san-pham/${p.slug}`); }}
                    className={cn("flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-surface-sunken", i === active && "bg-surface-sunken")}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.images[0]} alt="" className="size-10 rounded-[6px] border border-border object-cover" />
                    <span className="min-w-0 flex-1 truncate text-small text-ink">{tx(p, "name", locale)}</span>
                    <span className="text-small font-semibold text-ink tabular-nums">{formatVND(cardPrice(p).price)}</span>
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => submit()} className="w-full border-t border-border px-3 py-2.5 text-left text-small font-medium text-primary hover:bg-surface-sunken">
                  {t("searchNoSuggest", { q })}
                </button>
              </li>
            </ul>
          ) : (
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => submit()} className="w-full px-4 py-3 text-left text-small text-ink-muted hover:bg-surface-sunken">
              {t("searchNoSuggest", { q })}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
