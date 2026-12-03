"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { customers } from "@/mocks/data";
import type { Profile } from "@/mocks/types";
import { normalizeVi } from "@/features/catalog";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { Chip } from "@/components/ui/badge";
import { PageHeader } from "@/components/admin/admin-shell";
import { DataTable, SearchInput, type Column } from "@/components/admin/data-table";
import { useCustomerStats } from "@/components/admin/customer-stats";

export default function CustomersAdmin() {
  const t = useTranslations("admin.customers");
  const locale = useLocale();
  const router = useRouter();
  const stats = useCustomerStats();
  const [q, setQ] = React.useState("");
  const rows = customers.filter((c) => !q || normalizeVi(`${c.full_name} ${c.email} ${c.phone}`).includes(normalizeVi(q)));
  const cols: Column<Profile>[] = [
    { key: "name", header: t("name"), sort: (c) => c.full_name, cell: (c) => <span className="flex items-center gap-3"><span className="flex size-9 shrink-0 items-center justify-center rounded-full text-small font-semibold text-white" style={{ background: c.avatar_color }}>{c.full_name.split(" ").pop()![0]}</span><span className="min-w-0"><span className="block font-medium">{c.full_name}</span><span className="text-caption text-ink-subtle">{c.email}</span></span></span> },
    { key: "phone", header: t("phone"), cell: (c) => <span className="tabular-nums">{c.phone}</span> },
    { key: "orders", header: t("orders"), align: "right", sort: (c) => stats(c.id).orders, cell: (c) => <span className="tabular-nums">{stats(c.id).orders}</span> },
    { key: "spent", header: t("spent"), align: "right", sort: (c) => stats(c.id).spent, cell: (c) => <span className="font-medium tabular-nums">{formatVND(stats(c.id).spent)}</span> },
    { key: "joined", header: t("joined"), sort: (c) => c.created_at, cell: (c) => <span className="text-ink-muted">{formatDate(c.created_at, locale)}</span>, hideOnMobile: true },
    { key: "st", header: t("status"), cell: (c) => <Chip tone={c.is_locked ? "danger" : "success"} dot>{c.is_locked ? t("locked") : t("active")}</Chip> },
  ];
  return (
    <div>
      <PageHeader title={t("title")} description={`${customers.length} ${t("name").toLowerCase()}`} />
      <DataTable rows={rows} columns={cols} rowKey={(c) => c.id} onRowClick={(c) => router.push(`/admin/khach-hang/${c.id}`)} toolbar={<SearchInput value={q} onChange={setQ} placeholder={t("searchPlaceholder")} />} />
    </div>
  );
}
