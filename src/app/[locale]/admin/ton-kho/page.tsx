"use client";
import * as React from "react";
import { Suspense } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { History, PackagePlus } from "lucide-react";
import { products, inventoryMovements } from "@/mocks/data";
import type { Product, ProductVariant } from "@/mocks/types";
import { normalizeVi, tx, variantLabel } from "@/features/catalog";
import { formatDate } from "@/lib/date";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Radio } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/admin/admin-shell";
import { DataTable, FilterChips, SearchInput, type Column } from "@/components/admin/data-table";
import { cn } from "@/lib/utils";

type R = { p: Product; v: ProductVariant };

function Thumb({ src }: { src: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className="size-10 rounded-sm border border-border object-cover" />;
}

function Inner() {
  const t = useTranslations("admin.inventory");
  const tc = useTranslations("common");
  const tv = useTranslations("validation");
  const locale = useLocale();
  const toast = useToast();
  const sp = useSearchParams();
  const [stock, setStock] = React.useState<Record<string, number>>({});
  const [f, setF] = React.useState<"all" | "low" | "out">((sp.get("f") as "low") || "all");
  const [q, setQ] = React.useState("");
  const [adj, setAdj] = React.useState<R | null>(null);
  const [hist, setHist] = React.useState<R | null>(null);
  const [form, setForm] = React.useState({ type: "import", amount: "", reason: "" });
  const [err, setErr] = React.useState<Record<string, string>>({});
  const s = (v: ProductVariant) => stock[v.id] ?? v.stock;
  const all: R[] = products.flatMap((p) => p.variants.map((v) => ({ p, v })));
  const rows = all.filter(({ p, v }) => (f === "all" || (f === "low" ? s(v) > 0 && s(v) <= v.low_stock_threshold : s(v) === 0)) && (!q || normalizeVi(`${p.name_vi} ${v.sku}`).includes(normalizeVi(q))));
  const cols: Column<R>[] = [
    { key: "p", header: t("product"), sort: (r) => r.p.name_vi, cell: ({ p, v }) => <span className="flex items-center gap-3"><Thumb src={p.images[0]} /><span className="min-w-0"><span className="line-clamp-1">{tx(p, "name", locale)}</span><span className="text-caption text-ink-subtle">{variantLabel(p, v, locale as "vi") || tc("default")}</span></span></span> },
    { key: "sku", header: t("sku"), sort: (r) => r.v.sku, cell: ({ v }) => <span className="font-mono text-caption">{v.sku}</span> },
    { key: "stock", header: t("stock"), align: "right", sort: (r) => s(r.v), cell: ({ v }) => s(v) === 0 ? <Chip tone="danger">0</Chip> : s(v) <= v.low_stock_threshold ? <Chip tone="warning">{s(v)}</Chip> : <span className="font-medium tabular-nums">{s(v)}</span> },
    { key: "th", header: t("threshold"), align: "right", cell: ({ v }) => <span className="text-ink-muted tabular-nums">{v.low_stock_threshold}</span>, hideOnMobile: true },
    { key: "act", header: <span className="sr-only">{tc("actions")}</span>, align: "right", cell: (r) => <span className="inline-flex gap-1"><Button size="sm" variant="secondary" onClick={() => { setAdj(r); setForm({ type: "import", amount: "", reason: "" }); setErr({}); }}><PackagePlus />{t("adjust")}</Button><Button size="icon-sm" variant="ghost" aria-label={t("history")} onClick={() => setHist(r)}><History /></Button></span> },
  ];
  const amount = parseInt(form.amount.replace("−", "-"), 10);
  const save = () => {
    const e: Record<string, string> = {};
    if (Number.isNaN(amount) || amount === 0 || (form.type === "import" && amount < 0)) e.amount = tv("positiveInt");
    if (adj && s(adj.v) + (amount || 0) < 0) e.amount = tv("positiveInt");
    if (!form.reason.trim()) e.reason = tv("reasonRequired");
    setErr(e);
    if (Object.keys(e).length || !adj) return;
    setStock((st) => ({ ...st, [adj.v.id]: s(adj.v) + amount }));
    setAdj(null);
    toast({ tone: "success", title: t("saved") });
  };
  return (
    <div>
      <PageHeader title={t("title")} />
      <DataTable rows={rows} columns={cols} rowKey={(r) => r.v.id} pageSize={20} toolbar={<><FilterChips value={f} onChange={setF} options={[{ key: "all", label: t("filterAll"), count: all.length }, { key: "low", label: t("filterLow"), count: all.filter(({ v }) => s(v) > 0 && s(v) <= v.low_stock_threshold).length }, { key: "out", label: t("filterOut"), count: all.filter(({ v }) => s(v) === 0).length }]} /><SearchInput value={q} onChange={setQ} placeholder={t("searchPlaceholder")} /></>} />
      <Dialog open={!!adj} onOpenChange={(v) => !v && setAdj(null)}>
        {adj && (
          <DialogContent title={t("adjustTitle")} description={`${tx(adj.p, "name", locale)} · ${variantLabel(adj.p, adj.v, locale as "vi") || tc("default")} · ${adj.v.sku}`} closeLabel={tc("close")}>
            <fieldset className="mb-4 grid gap-2 sm:grid-cols-2">
              <legend className="mb-2 text-small font-medium">{t("type")}</legend>
              {(["import", "adjust"] as const).map((k) => (
                <label key={k} className={cn("flex cursor-pointer items-center gap-2 rounded-sm border p-3 text-small", form.type === k ? "border-primary bg-primary-soft/40" : "border-border")}><Radio name="type" checked={form.type === k} onChange={() => setForm({ ...form, type: k })} />{k === "import" ? t("typeImport") : t("typeAdjust")}</label>
              ))}
            </fieldset>
            <div className="grid gap-4">
              <Field label={t("amount")} htmlFor="amt" error={err.amount} hint={form.type === "adjust" ? t("amountHint") : undefined} required><Input id="amt" inputMode="numeric" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} aria-invalid={!!err.amount} /></Field>
              <Field label={t("reason")} htmlFor="rsn" error={err.reason} required><Textarea id="rsn" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder={t("reasonPlaceholder")} aria-invalid={!!err.reason} className="min-h-20" /></Field>
              <p className="text-small text-ink-muted">{t("newStock", { count: s(adj.v) + (Number.isNaN(amount) ? 0 : amount) })}</p>
            </div>
            <div className="mt-6 flex justify-end gap-2"><Button variant="secondary" onClick={() => setAdj(null)}>{tc("cancel")}</Button><Button onClick={save}>{tc("save")}</Button></div>
          </DialogContent>
        )}
      </Dialog>
      <Dialog open={!!hist} onOpenChange={(v) => !v && setHist(null)}>
        {hist && (
          <DialogContent title={t("historyTitle", { name: hist.v.sku })} closeLabel={tc("close")}>
            {(() => { const m = inventoryMovements.filter((x) => x.variant_id === hist.v.id); return m.length ? (
              <ul className="divide-y divide-border text-small">
                {m.map((x) => (
                  <li key={x.id} className="flex items-center justify-between gap-3 py-3">
                    <span><span className="block font-medium">{t(`reasons.${x.reason}`)}</span><span className="text-caption text-ink-subtle">{formatDate(x.created_at, locale, true)} · {x.by} · {x.note}</span></span>
                    <span className={cn("font-semibold tabular-nums", x.change > 0 ? "text-success-ink" : "text-danger-ink")}>{x.change > 0 ? `+${x.change}` : x.change}</span>
                  </li>
                ))}
              </ul>
            ) : <p className="py-6 text-center text-small text-ink-muted">{t("noHistory")}</p>; })()}
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}

export default function InventoryPage() {
  return <Suspense><Inner /></Suspense>;
}
