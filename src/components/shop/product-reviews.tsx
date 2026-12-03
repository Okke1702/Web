"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { MessageSquare, Store } from "lucide-react";
import type { Product } from "@/mocks/types";
import { customers } from "@/mocks/data";
import { productReviews } from "@/features/catalog";
import { useDemo } from "@/features/demo-store";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { EmptyState, Stars } from "@/components/common/states";

export function ProductReviews({ product: p }: { product: Product }) {
  const t = useTranslations("detail");
  const locale = useLocale();
  const demo = useDemo();
  const [filter, setFilter] = React.useState<"all" | "photos" | number>("all");
  const all = productReviews(p.id).filter((r) => !demo.reviewHidden[r.id]);
  const list = all.filter((r) => (filter === "all" ? true : filter === "photos" ? r.images.length > 0 : r.rating === filter));
  const dist = [5, 4, 3, 2, 1].map((n) => ({ n, c: all.filter((r) => r.rating === n).length }));

  if (!p.rating_count && !all.length) {
    return <EmptyState icon={MessageSquare} title={t("noReviewsTitle")} text={t("noReviewsText")} compact />;
  }

  return (
    <div className="grid gap-8 md:grid-cols-[260px_minmax(0,1fr)]">
      <div className="space-y-3">
        <div className="flex items-end gap-2">
          <span className="text-[44px] font-bold leading-none text-ink">{p.rating_avg.toFixed(1)}</span>
          <span className="pb-1 text-small text-ink-muted">{t("outOf5")}</span>
        </div>
        <Stars value={p.rating_avg} size="lg" />
        <p className="text-small text-ink-muted">{t("reviewsCount", { count: p.rating_count })}</p>
        <ul className="space-y-1.5 pt-2">
          {dist.map(({ n, c }) => (
            <li key={n} className="flex items-center gap-2 text-caption text-ink-muted">
              <span className="w-8 tabular-nums">{n} ★</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-sunken">
                <span className="block h-full rounded-full bg-rating" style={{ width: `${all.length ? (c / all.length) * 100 : 0}%` }} />
              </span>
              <span className="w-6 text-right tabular-nums">{c}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <div className="mb-4 flex flex-wrap gap-2">
          {(["all", 5, 4, 3, 2, 1, "photos"] as const).map((f) => (
            <button key={String(f)} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={cn("h-9 rounded-full border px-3 text-small", filter === f ? "border-primary bg-primary-soft text-primary-ink" : "border-border text-ink-muted hover:border-border-strong")}>
              {f === "all" ? t("filterAll") : f === "photos" ? t("filterWithPhotos") : t("filterStars", { n: f })}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <p className="rounded-md bg-surface-muted p-6 text-center text-small text-ink-muted">{t("noReviewsFilter")}</p>
        ) : (
          <ul className="divide-y divide-border">
            {list.map((r) => {
              const u = customers.find((c) => c.id === r.user_id)!;
              const masked = u.full_name.split(" ").map((w, i, a) => (i === a.length - 1 ? w : `${w[0]}.`)).join(" ");
              return (
                <li key={r.id} className="py-4 first:pt-0">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full text-small font-semibold text-white" style={{ background: u.avatar_color }}>{u.full_name.split(" ").pop()![0]}</span>
                    <div>
                      <p className="text-small font-medium text-ink">{masked}</p>
                      <div className="flex items-center gap-2 text-caption text-ink-subtle"><Stars value={r.rating} />{formatDate(r.created_at, locale)}</div>
                    </div>
                  </div>
                  <p className="mt-1 pl-12 text-caption text-ink-subtle">{t("boughtVariant", { variant: r.variant_label || "—" })}</p>
                  <p className="mt-2 pl-12 text-small text-ink">{r.content}</p>
                  {r.images.length > 0 && (
                    <div className="mt-2 flex gap-2 pl-12">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {r.images.map((src) => <img key={src} src={src} alt="" className="size-20 rounded-sm border border-border object-cover" />)}
                    </div>
                  )}
                  {r.staff_reply && (
                    <div className="ml-12 mt-3 rounded-sm border-l-2 border-primary bg-surface-muted p-3">
                      <p className="mb-1 inline-flex items-center gap-1.5 text-caption font-semibold text-ink"><Store className="size-3.5" />{t("shopReply")}</p>
                      <p className="text-small text-ink-muted">{r.staff_reply}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
