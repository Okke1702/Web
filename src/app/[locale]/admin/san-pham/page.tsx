"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Plus, FileSpreadsheet, Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { categories, products } from "@/mocks/data";
import type { Product } from "@/mocks/types";
import { useDemo } from "@/features/demo-store";
import { cardPrice, getCategoryById, normalizeVi, totalStock, tx } from "@/features/catalog";
import { formatVND, formatCompact } from "@/lib/money";
import { Button, buttonVariants } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Select } from "@/components/ui/input";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/toast";
import { PageHeader } from "@/components/admin/admin-shell";
import { DataTable, FilterChips, SearchInput, type Column } from "@/components/admin/data-table";

export default function AdminProducts() {
  const t = useTranslations("admin.products");
  const tc = useTranslations("common");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const router = useRouter();
  const [q, setQ] = React.useState("");
  const [cat, setCat] = React.useState("all");
  const [st, setSt] = React.useState<"all" | "active" | "draft" | "hidden" | "low">("all");
  const [del, setDel] = React.useState<Product | null>(null);
  const [deleted, setDeleted] = React.useState<string[]>([]);
  const statusOf = (p: Product) => demo.productStatus[p.id] ?? p.status;
  const isAdmin = demo.role === "admin";

  const list = products.filter((p) => !deleted.includes(p.id));
  const rows = list.filter((p) =>
    (cat === "all" || p.category_id === cat) &&
    (st === "all" || (st === "low" ? totalStock(p) <= 5 : statusOf(p) === st)) &&
    (!q || normalizeVi(`${p.name_vi} ${p.brand} ${p.variants.map((v) => v.sku).join(" ")}`).includes(normalizeVi(q))),
  );

  const cols: Column<Product>[] = [
    {
      key: "name", header: t("name"), sort: (p) => p.name_vi,
      cell: (p) => (
        <span className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.images[0]} alt="" className="size-11 shrink-0 rounded-sm border border-border object-cover" />
          <span className="min-w-0"><span className="line-clamp-1 font-medium">{tx(p, "name", locale)}</span><span className="text-caption text-ink-subtle">{p.brand} · {t("variants", { count: p.variants.length })}</span></span>
        </span>
      ),
    },
    { key: "cat", header: t("category"), cell: (p) => <span className="text-ink-muted">{tx(getCategoryById(p.category_id)!, "name", locale)}</span>, sort: (p) => p.category_id, hideOnMobile: true },
    { key: "price", header: t("price"), align: "right", sort: (p) => cardPrice(p).price, cell: (p) => <span className="tabular-nums">{formatVND(p.variants[0].price)}</span> },
    { key: "stock", header: t("stock"), align: "right", sort: (p) => totalStock(p), cell: (p) => { const s = totalStock(p); return s === 0 ? <Chip tone="danger">{t("stockOut")}</Chip> : s <= 5 ? <Chip tone="warning">{s} · {t("stockLow")}</Chip> : <span className="tabular-nums">{s}</span>; } },
    { key: "sold", header: t("sold"), align: "right", sort: (p) => p.sold_count, cell: (p) => <span className="tabular-nums text-ink-muted">{formatCompact(p.sold_count, locale)}</span>, hideOnMobile: true },
    { key: "status", header: t("statusLabel"), cell: (p) => { const s = statusOf(p); return <Chip tone={s === "active" ? "success" : s === "draft" ? "neutral" : "warning"} dot>{t(`status.${s}`)}</Chip>; } },
    {
      key: "act", header: <span className="sr-only">{tc("actions")}</span>, align: "right",
      cell: (p) => (
        <span className="inline-flex gap-1" onClick={(e) => e.stopPropagation()}>
          <Button variant="ghost" size="icon-sm" aria-label={statusOf(p) === "hidden" ? t("show") : t("hide")} title={statusOf(p) === "hidden" ? t("show") : t("hide")} onClick={() => demo.setProductStatus(p.id, statusOf(p) === "hidden" ? "active" : "hidden")}>{statusOf(p) === "hidden" ? <Eye /> : <EyeOff />}</Button>
          <Link href={`/admin/san-pham/${p.id}`} className={buttonVariants({ variant: "ghost", size: "icon-sm" })} aria-label={tc("edit")}><Pencil /></Link>
          <Button variant="ghost" size="icon-sm" disabled={!isAdmin} title={isAdmin ? tc("delete") : t("onlyAdminDelete")} aria-label={tc("delete")} onClick={() => setDel(p)}><Trash2 /></Button>
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t("title")}
        description={`${list.length} ${t("name").toLowerCase()}`}
        actions={<><Link href="/admin/san-pham/nhap-excel" className={buttonVariants({ variant: "secondary" })}><FileSpreadsheet />{t("import")}</Link><Link href="/admin/san-pham/moi" className={buttonVariants()}><Plus />{t("add")}</Link></>}
      />
      <DataTable
        rows={rows}
        columns={cols}
        rowKey={(p) => p.id}
        selectable
        onRowClick={(p) => router.push(`/admin/san-pham/${p.id}`)}
        bulkActions={(sel, clear) => (
          <>
            <Button size="sm" variant="secondary" onClick={() => { sel.forEach((id) => demo.setProductStatus(id, "hidden")); toast({ tone: "success", title: t("updated", { count: sel.length }) }); clear(); }}><EyeOff />{t("hideSelected")}</Button>
            <Button size="sm" variant="secondary" onClick={() => { sel.forEach((id) => demo.setProductStatus(id, "active")); toast({ tone: "success", title: t("updated", { count: sel.length }) }); clear(); }}><Eye />{t("showSelected")}</Button>
          </>
        )}
        toolbar={
          <>
            <FilterChips value={st} onChange={setSt} options={[
              { key: "all", label: tc("all"), count: list.length },
              { key: "active", label: t("status.active"), count: list.filter((p) => statusOf(p) === "active").length },
              { key: "draft", label: t("status.draft"), count: list.filter((p) => statusOf(p) === "draft").length },
              { key: "hidden", label: t("status.hidden"), count: list.filter((p) => statusOf(p) === "hidden").length },
              { key: "low", label: t("stockLow"), count: list.filter((p) => totalStock(p) <= 5).length },
            ]} />
            <div className="flex w-full flex-wrap gap-2">
              <SearchInput value={q} onChange={setQ} placeholder={t("searchPlaceholder")} />
              <Select value={cat} onChange={(e) => setCat(e.target.value)} className="h-9 w-auto text-small" aria-label={t("category")}>
                <option value="all">{t("allCategories")}</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{tx(c, "name", locale)}</option>)}
              </Select>
            </div>
          </>
        }
      />
      <Dialog open={!!del} onOpenChange={(v) => !v && setDel(null)}>
        {del && (
          <DialogContent title={t("deleteConfirmTitle", { name: tx(del, "name", locale) })} description={t("deleteConfirmText")} closeLabel={tc("close")} size="sm">
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setDel(null)}>{tc("cancel")}</Button>
              <Button variant="danger" onClick={() => { setDeleted((d) => [...d, del.id]); setDel(null); toast({ tone: "success", title: t("deleted") }); }}><Trash2 />{tc("delete")}</Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
