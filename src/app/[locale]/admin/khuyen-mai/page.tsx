"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Plus, Zap } from "lucide-react";
import { coupons, promotions, categories } from "@/mocks/data";
import type { Coupon, Promotion } from "@/mocks/types";
import { tx } from "@/features/catalog";
import { formatVND } from "@/lib/money";
import { formatDate } from "@/lib/date";
import { Button } from "@/components/ui/button";
import { Chip, PhaseTag } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast";
import { AdminOnly, PageHeader } from "@/components/admin/admin-shell";
import { DataTable, type Column } from "@/components/admin/data-table";

const NOW = new Date("2026-12-03T10:00:00+07:00").getTime();
function phase(start: string, end: string, active: boolean): "running" | "scheduled" | "ended" | "paused" {
  if (!active) return "paused";
  if (new Date(start).getTime() > NOW) return "scheduled";
  if (new Date(end).getTime() < NOW) return "ended";
  return "running";
}
const TONE = { running: "success", scheduled: "primary", ended: "neutral", paused: "warning" } as const;

export default function PromotionsAdmin() {
  const t = useTranslations("admin.promotions");
  const tco = useTranslations("coupon");
  const tc = useTranslations("common");
  const locale = useLocale();
  const toast = useToast();
  const [dlg, setDlg] = React.useState<null | "coupon" | "sale">(null);
  const [type, setType] = React.useState<"percent" | "fixed" | "free_shipping">("percent");

  const typeLabel = (c: Coupon) => (c.type === "percent" ? tco("percent", { value: c.value }) : c.type === "fixed" ? tco("fixed", { value: formatVND(c.value) }) : tco("free_shipping"));
  const cCols: Column<Coupon>[] = [
    { key: "code", header: t("code"), sort: (c) => c.code, cell: (c) => <span><span className="rounded-[4px] bg-primary-soft px-2 py-0.5 font-mono text-small font-semibold text-primary-ink">{c.code}</span><span className="mt-1 block text-caption text-ink-subtle">{tx(c, "description", locale)}</span></span> },
    { key: "type", header: t("value"), cell: (c) => <span>{typeLabel(c)}{c.max_discount ? <span className="block text-caption text-ink-subtle">{tco("maxDiscount", { amount: formatVND(c.max_discount) })}</span> : null}</span> },
    { key: "min", header: t("minOrder"), align: "right", sort: (c) => c.min_order_amount, cell: (c) => <span className="tabular-nums">{formatVND(c.min_order_amount)}</span> },
    { key: "use", header: t("usage"), align: "right", sort: (c) => c.used_count, cell: (c) => <span className="tabular-nums">{c.used_count}{c.usage_limit ? ` / ${c.usage_limit}` : ""}</span> },
    { key: "period", header: t("period"), cell: (c) => <span className="text-caption text-ink-muted">{formatDate(c.starts_at, locale)} – {formatDate(c.ends_at, locale)}</span>, hideOnMobile: true },
    { key: "st", header: tc("status"), cell: (c) => { const p = c.usage_limit && c.used_count >= c.usage_limit ? "ended" : phase(c.starts_at, c.ends_at, c.is_active); return <Chip tone={TONE[p]} dot>{t(p)}</Chip>; } },
  ];
  const sCols: Column<Promotion>[] = [
    { key: "name", header: t("saleName"), cell: (p) => <span className="font-medium">{p.name}</span> },
    { key: "val", header: t("value"), cell: (p) => <span>{p.discount_type === "percent" ? `-${p.value}%` : `-${formatVND(p.value)}`}</span> },
    { key: "to", header: t("appliesTo"), cell: (p) => <span className="text-ink-muted">{p.product_ids.length ? t("productsCount", { count: p.product_ids.length }) : t("categoriesList", { list: p.category_ids.map((id) => tx(categories.find((c) => c.id === id)!, "name", locale)).join(", ") })}</span> },
    { key: "period", header: t("period"), cell: (p) => <span className="text-caption text-ink-muted">{formatDate(p.starts_at, locale)} – {formatDate(p.ends_at, locale)}</span> },
    { key: "st", header: tc("status"), cell: (p) => { const s = phase(p.starts_at, p.ends_at, p.is_active); return <Chip tone={TONE[s]} dot>{t(s)}</Chip>; } },
  ];

  return (
    <AdminOnly>
      <PageHeader title={t("title")} />
      <Tabs defaultValue="coupons">
        <TabsList className="mb-4">
          <TabsTrigger value="coupons">{t("tabCoupons")}</TabsTrigger>
          <TabsTrigger value="sales">{t("tabSales")}</TabsTrigger>
          <TabsTrigger value="flash"><span className="inline-flex items-center gap-1.5">{t("tabFlash")} <PhaseTag phase="V3" /></span></TabsTrigger>
        </TabsList>
        <TabsContent value="coupons" className="pt-0">
          <div className="mb-3 flex justify-end"><Button onClick={() => setDlg("coupon")}><Plus />{t("addCoupon")}</Button></div>
          <DataTable rows={coupons} columns={cCols} rowKey={(c) => c.id} />
        </TabsContent>
        <TabsContent value="sales" className="pt-0">
          <div className="mb-3 flex justify-end"><Button onClick={() => setDlg("sale")}><Plus />{t("addSale")}</Button></div>
          <DataTable rows={promotions} columns={sCols} rowKey={(p) => p.id} />
        </TabsContent>
        <TabsContent value="flash" className="pt-0">
          <div className="flex items-center gap-3 rounded-md border border-dashed border-warning/60 bg-warning-soft/40 p-6 text-small text-ink-muted"><Zap className="size-6 text-warning" />{t("flashNote")}</div>
        </TabsContent>
      </Tabs>

      <Dialog open={!!dlg} onOpenChange={(v) => !v && setDlg(null)}>
        {dlg === "coupon" && (
          <DialogContent title={t("addCoupon")} closeLabel={tc("close")} size="lg">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("code")} htmlFor="cp-code" required hint="A–Z, 0–9"><Input id="cp-code" className="font-mono uppercase placeholder:normal-case" placeholder="VD: GIAM20K" /></Field>
              <Field label={t("type")} htmlFor="cp-type"><Select id="cp-type" value={type} onChange={(e) => setType(e.target.value as typeof type)}><option value="percent">{tco("percent", { value: "%" })}</option><option value="fixed">{tco("fixed", { value: "₫" })}</option><option value="free_shipping">{tco("free_shipping")}</option></Select></Field>
              {type !== "free_shipping" && <Field label={t("value")} htmlFor="cp-val" required><Input id="cp-val" inputMode="numeric" /></Field>}
              {type === "percent" && <Field label={t("maxDiscount")} htmlFor="cp-max"><Input id="cp-max" inputMode="numeric" /></Field>}
              <Field label={t("minOrder")} htmlFor="cp-min"><Input id="cp-min" inputMode="numeric" defaultValue="0" /></Field>
              <Field label={t("limit")} htmlFor="cp-lim" hint={t("unlimited")}><Input id="cp-lim" inputMode="numeric" /></Field>
              <Field label={t("start")} htmlFor="cp-s"><Input id="cp-s" type="datetime-local" /></Field>
              <Field label={t("end")} htmlFor="cp-e"><Input id="cp-e" type="datetime-local" /></Field>
            </div>
            <fieldset className="mt-5 rounded-sm border border-dashed border-ai/40 p-4">
              <legend className="flex items-center gap-2 px-1 text-small font-medium">{t("advanced")} <PhaseTag phase="V2" /></legend>
              <div className="grid gap-3 opacity-60 sm:grid-cols-3" aria-disabled>
                <Field label={t("perUser")} htmlFor="cp-pu"><Input id="cp-pu" disabled /></Field>
                <label className="flex items-center gap-2 pt-7 text-small"><Checkbox disabled />{t("newOnly")}</label>
                <Field label={t("categoryOnly")} htmlFor="cp-cat"><Select id="cp-cat" disabled><option>{tc("all")}</option></Select></Field>
              </div>
            </fieldset>
            <div className="mt-6 flex justify-end gap-2"><Button variant="secondary" onClick={() => setDlg(null)}>{tc("cancel")}</Button><Button onClick={() => { setDlg(null); toast({ tone: "success", title: t("saved") }); }}>{tc("save")}</Button></div>
          </DialogContent>
        )}
        {dlg === "sale" && (
          <DialogContent title={t("addSale")} closeLabel={tc("close")} size="lg">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("saleName")} htmlFor="s-n" required className="sm:col-span-2"><Input id="s-n" /></Field>
              <Field label={t("type")} htmlFor="s-t"><Select id="s-t"><option>{tco("percent", { value: "%" })}</option><option>{tco("fixed", { value: "₫" })}</option></Select></Field>
              <Field label={t("value")} htmlFor="s-v" required><Input id="s-v" inputMode="numeric" /></Field>
              <Field label={t("appliesTo")} htmlFor="s-a" className="sm:col-span-2"><Select id="s-a">{categories.map((c) => <option key={c.id}>{tx(c, "name", locale)}</option>)}</Select></Field>
              <Field label={t("start")} htmlFor="s-s"><Input id="s-s" type="datetime-local" /></Field>
              <Field label={t("end")} htmlFor="s-e"><Input id="s-e" type="datetime-local" /></Field>
            </div>
            <div className="mt-6 flex justify-end gap-2"><Button variant="secondary" onClick={() => setDlg(null)}>{tc("cancel")}</Button><Button onClick={() => { setDlg(null); toast({ tone: "success", title: t("saved") }); }}>{tc("save")}</Button></div>
          </DialogContent>
        )}
      </Dialog>
    </AdminOnly>
  );
}
