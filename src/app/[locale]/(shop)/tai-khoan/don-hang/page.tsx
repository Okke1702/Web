"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Package, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { OrderStatus } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/common/states";
import { PanelCard } from "@/components/shop/account-shell";
import { OrderProgress, OrderStatusChip, PaymentChip } from "@/components/shop/order-bits";

const TABS: ("all" | OrderStatus)[] = ["all", "pending", "confirmed", "packing", "shipping", "delivered", "cancelled", "returned"];

export default function MyOrdersPage() {
  const t = useTranslations("account");
  const to = useTranslations("order");
  const tc = useTranslations("common");
  const tcart = useTranslations("cart");
  const locale = useLocale();
  const demo = useDemo();
  const [tab, setTab] = React.useState<(typeof TABS)[number]>("all");
  const mine = demo.allOrders.filter((o) => o.user_id === demo.customerId);
  const list = mine.filter((o) => tab === "all" || o.status === tab);

  return (
    <PanelCard title={t("orders")}>
      {mine.length === 0 ? (
        <EmptyState compact icon={Package} title={t("ordersEmpty")} text={t("ordersEmptyText")} action={<Link href="/" className={buttonVariants()}>{tcart("emptyCta")}</Link>} />
      ) : (
        <>
          <div role="tablist" className="scrollbar-none -mx-5 mb-4 flex overflow-x-auto border-b border-border px-5 md:-mx-6 md:px-6">
            {TABS.map((k) => {
              const n = k === "all" ? mine.length : mine.filter((o) => o.status === k).length;
              return (
                <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={cn("-mb-px shrink-0 border-b-2 px-3 py-3 text-small", tab === k ? "border-primary font-medium text-primary" : "border-transparent text-ink-muted hover:text-ink")}>
                  {k === "all" ? tc("all") : to(`status.${k}`)} {n > 0 && <span className="text-ink-subtle">({n})</span>}
                </button>
              );
            })}
          </div>
          {list.length === 0 ? (
            <p className="py-10 text-center text-small text-ink-muted">{t("ordersEmptyTab")}</p>
          ) : (
            <ul className="space-y-3">
              {list.map((o) => (
                <li key={o.id} className="rounded-md border border-border p-4 transition-colors hover:border-border-strong">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-small">
                    <span className="font-mono font-semibold">{o.code} <span className="ml-2 font-sans font-normal text-ink-subtle">{formatDate(o.created_at, locale, true)}</span></span>
                    <span className="flex gap-2"><PaymentChip status={o.payment_status} /><OrderStatusChip status={o.status} /></span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      {o.items.slice(0, 3).map((it) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={it.id} src={it.image} alt="" className="size-14 rounded-sm border-2 border-surface object-cover" />
                      ))}
                    </div>
                    <div className="min-w-0 flex-1 text-small">
                      <p className="line-clamp-1 text-ink">{o.items[0].product_name}{o.items.length > 1 ? ` +${o.items.length - 1}` : ""}</p>
                      <p className="text-ink-subtle">{to("items", { count: o.items.reduce((s, i) => s + i.quantity, 0) })}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-caption text-ink-subtle">{to("total")}</p>
                      <p className="font-semibold text-danger-ink tabular-nums">{formatVND(o.total)}</p>
                    </div>
                  </div>
                  <div className="mt-4 hidden sm:block"><OrderProgress status={o.status} compact /></div>
                  <div className="mt-3 flex justify-end">
                    <Link href={`/tai-khoan/don-hang/${o.code}`} className="inline-flex items-center gap-1 text-small font-medium text-primary hover:underline">{tc("viewDetail")}<ChevronRight className="size-4" /></Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </PanelCard>
  );
}
