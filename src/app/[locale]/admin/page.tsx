"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, ArrowDownRight, Wallet, ShoppingBag, UserPlus, Receipt, AlertTriangle, EyeOff } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { customers, products, revenueSeries, MOCK_NOW } from "@/mocks/data";
import type { OrderStatus } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { tx, variantLabel } from "@/features/catalog";
import { formatVND, formatCompact } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { Card, PageHeader } from "@/components/admin/admin-shell";
import { RevenueChart } from "@/components/admin/revenue-chart";
import { FilterChips } from "@/components/admin/data-table";
import { OrderStatusChip, PaymentChip } from "@/components/shop/order-bits";
import { Chip } from "@/components/ui/badge";

function Kpi({ icon: Icon, label, value, delta, tone }: { icon: typeof Wallet; label: string; value: string; delta: number; tone: string }) {
  const t = useTranslations("admin.dashboard");
  const up = delta >= 0;
  return (
    <div className="rounded-md border border-border bg-surface p-4">
      <div className="flex items-center justify-between">
        <span className="text-small text-ink-muted">{label}</span>
        <span className={cn("flex size-9 items-center justify-center rounded-sm", tone)}><Icon className="size-[18px]" /></span>
      </div>
      <p className="mt-2 text-h2 font-bold tabular-nums">{value}</p>
      <p className={cn("mt-1 inline-flex items-center gap-1 text-caption", up ? "text-success-ink" : "text-danger-ink")}>
        {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}{Math.abs(delta)}% <span className="text-ink-subtle">{t("vsPrev")}</span>
      </p>
    </div>
  );
}

export default function Dashboard() {
  const t = useTranslations("admin.dashboard");
  const to = useTranslations("order");
  const tc = useTranslations("common");
  const tp = useTranslations("admin.products");
  const locale = useLocale();
  const demo = useDemo();
  const isAdmin = demo.role === "admin";
  const [range, setRange] = React.useState<"7" | "30">("30");
  const series = revenueSeries.slice(range === "7" ? -7 : -30);
  const revenue = series.reduce((s, d) => s + d.revenue, 0);
  const ordersN = series.reduce((s, d) => s + d.orders, 0);
  const since = new Date(MOCK_NOW).getTime() - +range * 86400000;
  const newCus = customers.filter((c) => new Date(c.created_at).getTime() >= since).length;
  const statuses: OrderStatus[] = ["pending", "confirmed", "packing", "shipping", "delivered", "cancelled", "returned"];
  const byStatus = statuses.map((s) => ({ s, n: demo.allOrders.filter((o) => o.status === s).length }));
  const maxS = Math.max(...byStatus.map((b) => b.n));
  const todo = demo.allOrders.filter((o) => o.status === "pending" || o.status === "confirmed" || o.status === "packing");
  const top = [...products].filter((p) => p.status === "active").sort((a, b) => b.sold_count - a.sold_count).slice(0, 5);
  const low = products.flatMap((p) => p.variants.filter((v) => v.stock <= v.low_stock_threshold).map((v) => ({ p, v }))).sort((a, b) => a.v.stock - b.v.stock).slice(0, 6);

  return (
    <div>
      <PageHeader
        title={t("title")}
        description={t("greeting", { name: demo.me?.full_name.split(" ").pop() ?? "" })}
        actions={<FilterChips value={range} onChange={setRange} options={[{ key: "7", label: t("range7") }, { key: "30", label: t("range30") }]} />}
      />
      {!isAdmin && <p className="mb-4 inline-flex items-center gap-2 rounded-sm bg-surface-sunken px-3 py-2 text-small text-ink-muted"><EyeOff className="size-4" />{t("staffNote")}</p>}

      <div className={cn("grid gap-4", isAdmin ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2")}>
        {isAdmin && <Kpi icon={Wallet} label={t("revenue")} value={formatVND(revenue)} delta={12.4} tone="bg-primary-soft text-primary-ink" />}
        <Kpi icon={ShoppingBag} label={t("orders")} value={String(ordersN)} delta={8.1} tone="bg-success-soft text-success-ink" />
        <Kpi icon={UserPlus} label={t("newCustomers")} value={String(newCus)} delta={-3.2} tone="bg-ai-soft text-ai-ink" />
        {isAdmin && <Kpi icon={Receipt} label={t("avgOrder")} value={formatVND(Math.round(revenue / ordersN / 1000) * 1000)} delta={4.0} tone="bg-warning-soft text-warning-ink" />}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        {isAdmin ? (
          <Card title={t("revenueChart")} action={<span className="text-caption text-ink-subtle">{t("revenueNote")}</span>}>
            <RevenueChart data={series} />
          </Card>
        ) : (
          <Card title={t("toProcess")} padded={false}>
            <TodoList />
          </Card>
        )}
        <Card title={t("ordersByStatus")}>
          <ul className="space-y-2.5">
            {byStatus.map(({ s, n }) => (
              <li key={s}>
                <Link href={`/admin/don-hang?status=${s}`} className="grid grid-cols-[110px_minmax(0,1fr)_28px] items-center gap-3 text-small hover:text-primary">
                  <span className="truncate text-ink-muted">{to(`status.${s}`)}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-surface-sunken"><span className="block h-full rounded-full bg-primary/70" style={{ width: `${(n / maxS) * 100}%` }} /></span>
                  <span className="text-right font-medium tabular-nums">{n}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-3">
        {isAdmin && (
          <Card title={t("toProcess")} padded={false} action={<Chip tone="warning">{todo.length}</Chip>}>
            <TodoList />
          </Card>
        )}
        <Card title={t("topProducts")} padded={false}>
          <ul className="divide-y divide-border">
            {top.map((p, i) => (
              <li key={p.id} className="flex items-center gap-3 px-5 py-3">
                <span className="w-4 text-small font-semibold text-ink-subtle">{i + 1}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.images[0]} alt="" className="size-10 rounded-sm border border-border object-cover" />
                <span className="min-w-0 flex-1 truncate text-small">{tx(p, "name", locale)}</span>
                <span className="text-caption text-ink-muted tabular-nums">{t("sold", { count: formatCompact(p.sold_count, locale) })}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title={<span className="inline-flex items-center gap-2"><AlertTriangle className="size-4 text-warning" />{t("lowStock")}</span>} padded={false} action={<Link href="/admin/ton-kho?f=low" className="text-small text-primary hover:underline">{tc("seeAll")}</Link>} className={isAdmin ? "" : "xl:col-span-2"}>
          {low.length === 0 ? <p className="p-5 text-small text-ink-muted">{t("lowStockEmpty")}</p> : (
            <ul className="divide-y divide-border">
              {low.map(({ p, v }) => (
                <li key={v.id} className="flex items-center gap-3 px-5 py-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.images[0]} alt="" className="size-10 rounded-sm border border-border object-cover" />
                  <span className="min-w-0 flex-1 text-small"><span className="block truncate">{tx(p, "name", locale)}</span><span className="text-caption text-ink-subtle">{variantLabel(p, v, locale as "vi") || "—"} · {v.sku}</span></span>
                  <Chip tone={v.stock === 0 ? "danger" : "warning"}>{v.stock === 0 ? tp("stockOut") : t("left", { count: v.stock })}</Chip>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

function TodoList() {
  const t = useTranslations("admin.dashboard");
  const locale = useLocale();
  const demo = useDemo();
  const todo = demo.allOrders.filter((o) => ["pending", "confirmed", "packing"].includes(o.status)).slice(0, 6);
  if (!todo.length) return <p className="p-5 text-small text-ink-muted">{t("toProcessEmpty")}</p>;
  return (
    <ul className="divide-y divide-border">
      {todo.map((o) => (
        <li key={o.id}>
          <Link href={`/admin/don-hang/${o.code}`} className="flex items-center gap-3 px-5 py-3 hover:bg-surface-muted">
            <span className="min-w-0 flex-1">
              <span className="block font-mono text-small font-semibold">{o.code}</span>
              <span className="block truncate text-caption text-ink-subtle">{o.customer_name} · {formatDate(o.created_at, locale, true)}</span>
            </span>
            <span className="text-right">
              <span className="block text-small font-medium tabular-nums">{formatVND(o.total)}</span>
              <span className="mt-0.5 flex justify-end gap-1">{o.payment_method === "bank_transfer" && o.payment_status === "unpaid" ? <PaymentChip status="unpaid" /> : <OrderStatusChip status={o.status} />}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
