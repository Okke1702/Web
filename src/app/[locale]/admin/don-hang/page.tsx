"use client";
import * as React from "react";
import { Suspense } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Printer } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import type { Order, OrderStatus } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { normalizeVi } from "@/features/catalog";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/admin/admin-shell";
import { DataTable, FilterChips, SearchInput, type Column } from "@/components/admin/data-table";
import { OrderStatusChip, PaymentChip } from "@/components/shop/order-bits";

function OrdersInner() {
  const t = useTranslations("admin.orders");
  const to = useTranslations("order");
  const tc = useTranslations("common");
  const locale = useLocale();
  const demo = useDemo();
  const router = useRouter();
  const toast = useToast();
  const sp = useSearchParams();
  const [status, setStatus] = React.useState<"all" | OrderStatus>((sp.get("status") as OrderStatus) || "all");
  const [pay, setPay] = React.useState("all");
  const [q, setQ] = React.useState("");

  const statuses: OrderStatus[] = ["pending", "confirmed", "packing", "shipping", "delivered", "cancelled", "returned"];
  const rows = demo.allOrders.filter((o) =>
    (status === "all" || o.status === status) &&
    (pay === "all" || o.payment_status === pay || o.payment_method === pay) &&
    (!q || normalizeVi(`${o.code} ${o.customer_name} ${o.phone}`).includes(normalizeVi(q))),
  );

  const cols: Column<Order>[] = [
    { key: "code", header: to("code"), sort: (o) => o.code, cell: (o) => <span className="font-mono font-semibold">{o.code}</span> },
    { key: "customer", header: t("customer"), sort: (o) => o.customer_name, cell: (o) => <span><span className="block">{o.customer_name}</span><span className="text-caption text-ink-subtle">{o.user_id ? o.phone : `${o.phone} · ${t("guest")}`}</span></span> },
    { key: "date", header: t("date"), sort: (o) => o.created_at, cell: (o) => <span className="text-ink-muted">{formatDate(o.created_at, locale, true)}</span>, hideOnMobile: false },
    { key: "total", header: t("total"), align: "right", sort: (o) => o.total, cell: (o) => <span className="font-medium tabular-nums">{formatVND(o.total)}</span> },
    { key: "pay", header: t("payment"), cell: (o) => <span className="inline-flex flex-col items-end gap-1 md:items-start"><span className="text-caption text-ink-muted">{to(`method.${o.payment_method}`)}</span><PaymentChip status={o.payment_status} /></span> },
    { key: "status", header: t("status"), sort: (o) => statuses.indexOf(o.status), cell: (o) => <OrderStatusChip status={o.status} /> },
  ];

  return (
    <div>
      <PageHeader title={t("title")} />
      <DataTable
        rows={rows}
        columns={cols}
        rowKey={(o) => o.code}
        selectable
        onRowClick={(o) => router.push(`/admin/don-hang/${o.code}`)}
        bulkActions={(sel, clear) => <Button size="sm" variant="secondary" onClick={() => { toast({ tone: "success", title: t("printed", { count: sel.length }) }); clear(); }}><Printer />{t("printSelected")}</Button>}
        toolbar={
          <>
            <FilterChips value={status} onChange={setStatus} options={[{ key: "all" as const, label: tc("all"), count: demo.allOrders.length }, ...statuses.map((s) => ({ key: s, label: to(`status.${s}`), count: demo.allOrders.filter((o) => o.status === s).length }))]} />
            <div className="flex w-full flex-wrap gap-2">
              <SearchInput value={q} onChange={setQ} placeholder={t("searchPlaceholder")} />
              <Select value={pay} onChange={(e) => setPay(e.target.value)} className="h-9 w-auto text-small" aria-label={t("payment")}>
                <option value="all">{t("allPayment")}</option>
                <option value="cod">{to("method.cod")}</option>
                <option value="bank_transfer">{to("method.bank_transfer")}</option>
                {(["unpaid", "paid", "refund_pending", "refunded"] as const).map((p) => <option key={p} value={p}>{to(`payment.${p}`)}</option>)}
              </Select>
            </div>
          </>
        }
      />
    </div>
  );
}

export default function AdminOrdersPage() {
  return <Suspense><OrdersInner /></Suspense>;
}
