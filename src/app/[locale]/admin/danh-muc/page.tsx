"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { categories as seed, products } from "@/mocks/data";
import type { Category } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { tx } from "@/features/catalog";

const visibleProducts = () => products.filter((p) => p.status === "active");
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/checkbox";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { CategoryIcon } from "@/components/common/icon";
import { PageHeader } from "@/components/admin/admin-shell";
import { DataTable, type Column } from "@/components/admin/data-table";

export default function CategoriesAdmin() {
  const t = useTranslations("admin.categories");
  const tc = useTranslations("common");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const [list, setList] = React.useState<Category[]>(seed);
  const [edit, setEdit] = React.useState<Category | "new" | null>(null);
  const [form, setForm] = React.useState({ name_vi: "", name_en: "", slug: "" });
  const open = (c: Category | "new") => { setEdit(c); setForm(c === "new" ? { name_vi: "", name_en: "", slug: "" } : { name_vi: c.name_vi, name_en: c.name_en, slug: c.slug }); };
  const cols: Column<Category>[] = [
    { key: "name", header: t("name"), sort: (c) => c.name_vi, cell: (c) => <span className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-primary-soft text-primary-ink"><CategoryIcon name={c.icon} className="size-4" /></span><span><span className="block font-medium">{tx(c, "name", locale)}</span><span className="text-caption text-ink-subtle">/{c.slug}</span></span></span> },
    { key: "en", header: t("nameEn"), cell: (c) => <span className="text-ink-muted">{c.name_en}</span>, hideOnMobile: true },
    { key: "n", header: t("products"), align: "right", sort: (c) => visibleProducts().filter((p) => p.category_id === c.id).length, cell: (c) => <span className="tabular-nums">{visibleProducts().filter((p) => p.category_id === c.id).length}</span> },
    { key: "order", header: t("order"), align: "right", sort: (c) => c.sort_order, cell: (c) => <span className="tabular-nums text-ink-muted">{c.sort_order}</span>, hideOnMobile: true },
    { key: "vis", header: t("visible"), cell: (c) => <Switch checked={c.is_active} label={t("visible")} onCheckedChange={(v) => setList((l) => l.map((x) => (x.id === c.id ? { ...x, is_active: v } : x)))} /> },
    { key: "act", header: <span className="sr-only">{tc("actions")}</span>, align: "right", cell: (c) => <span className="inline-flex gap-1"><Button variant="ghost" size="icon-sm" aria-label={tc("edit")} onClick={() => open(c)}><Pencil /></Button><Button variant="ghost" size="icon-sm" aria-label={tc("delete")} title={demo.role === "admin" ? tc("delete") : t("onlyAdminDelete")} disabled={demo.role !== "admin"}><Trash2 /></Button></span> },
  ];
  return (
    <div>
      <PageHeader title={t("title")} actions={<Button onClick={() => open("new")}><Plus />{t("add")}</Button>} />
      <DataTable rows={list} columns={cols} rowKey={(c) => c.id} />
      <Dialog open={!!edit} onOpenChange={(v) => !v && setEdit(null)}>
        {edit && (
          <DialogContent title={edit === "new" ? t("add") : tc("edit")} closeLabel={tc("close")}>
            <div className="space-y-4">
              <Field label={t("name")} htmlFor="c-vi" required><Input id="c-vi" value={form.name_vi} onChange={(e) => setForm({ ...form, name_vi: e.target.value })} /></Field>
              <Field label={t("nameEn")} htmlFor="c-en"><Input id="c-en" value={form.name_en} onChange={(e) => setForm({ ...form, name_en: e.target.value })} /></Field>
              <Field label={t("slug")} htmlFor="c-slug"><Input id="c-slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="font-mono" /></Field>
            </div>
            <div className="mt-6 flex justify-end gap-2"><Button variant="secondary" onClick={() => setEdit(null)}>{tc("cancel")}</Button><Button onClick={() => { setEdit(null); toast({ tone: "success", title: t("saved") }); }}>{tc("save")}</Button></div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
