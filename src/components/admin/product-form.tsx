"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, Sparkles, Languages, ImagePlus, Plus, Trash2, X, ExternalLink, GripVertical } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { categories } from "@/mocks/data";
import type { Product } from "@/mocks/types";
import { tx, normalizeVi } from "@/features/catalog";
import { useDemo } from "@/features/demo-store";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { Card, PageHeader } from "./admin-shell";
import { AI_DRAFT } from "@/mocks/ui-samples";

interface Opt { name: string; values: string }
interface VRow { key: string; label: string; sku: string; price: string; stock: string }

const slugify = (s: string) => normalizeVi(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Form thêm/sửa sản phẩm. Nút AI chỉ MÔ PHỎNG (chưa gọi Claude API) — sẽ nối ở Bước 17.
 */
export function ProductForm({ product }: { product?: Product }) {
  const t = useTranslations("admin.productForm");
  const tp = useTranslations("admin.products");
  const tc = useTranslations("common");
  const tv = useTranslations("validation");
  const tco = useTranslations("checkout");
  const locale = useLocale();
  const toast = useToast();
  const demo = useDemo();
  const [lang, setLang] = React.useState<"vi" | "en">("vi");
  const [f, setF] = React.useState({
    name_vi: product?.name_vi ?? "", name_en: product?.name_en ?? "",
    short_vi: product?.short_desc_vi ?? "", short_en: product?.short_desc_en ?? "",
    desc_vi: product?.description_vi ?? "", desc_en: product?.description_en ?? "",
    category: product?.category_id ?? categories[0].id, brand: product?.brand ?? "",
    status: (product && demo.productStatus[product.id]) ?? product?.status ?? "draft",
    slug: product?.slug ?? "",
  });
  const [images, setImages] = React.useState<string[]>(product?.images ?? []);
  const [opts, setOpts] = React.useState<Opt[]>(product?.options.map((o) => ({ name: o.name_vi, values: o.values.map((v) => v.value_vi).join(", ") })) ?? [AI_DRAFT.defaultOption]);
  const [rows, setRows] = React.useState<VRow[]>([]);
  const [specs, setSpecs] = React.useState(product?.specs.map((s) => ({ name: s.name_vi, value: s.value_vi })) ?? [{ name: AI_DRAFT.defaultSpec, value: "" }]);
  const [ai, setAi] = React.useState<null | "write" | "translate">(null);
  const [aiDraft, setAiDraft] = React.useState<{ vi?: boolean; en?: boolean }>({});
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const set = (k: keyof typeof f, v: string) => setF((s) => ({ ...s, [k]: v, ...(k === "name_vi" && !product ? { slug: slugify(v) } : {}) }));

  // Bảng phân loại = mọi tổ hợp giá trị lựa chọn; giữ lại giá/tồn kho đã nhập theo nhãn
  React.useEffect(() => {
    const lists = opts.filter((o) => o.name.trim() && o.values.trim()).map((o) => o.values.split(",").map((v) => v.trim()).filter(Boolean));
    const combos = lists.length ? lists.reduce<string[][]>((acc, l) => acc.flatMap((a) => l.map((x) => [...a, x])), [[]]) : [[]];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- tạo lại bảng phân loại khi đổi lựa chọn, giữ giá/tồn kho đã nhập
    setRows((prev) => combos.map((c, i) => {
      const label = c.join(" / ");
      const old = prev.find((r) => r.label === label);
      const pv = product?.variants.find((v) => v.option_value_ids.map((id) => product.options.flatMap((o) => o.values).find((x) => x.id === id)?.value_vi).join(" / ") === label);
      return old ?? { key: label || "default", label, sku: pv?.sku ?? `${slugify(f.name_vi || "sp").slice(0, 6).toUpperCase()}-${String(i + 1).padStart(2, "0")}`, price: String(pv?.price ?? ""), stock: String(pv?.stock ?? "0") };
    }));
  }, [opts]); // eslint-disable-line react-hooks/exhaustive-deps

  const runAi = (kind: "write" | "translate") => {
    setAi(kind);
    setTimeout(() => {
      if (kind === "write") {
        const n = f.name_vi || AI_DRAFT.defaultName;
        setF((s) => ({
          ...s,
          short_vi: s.short_vi || AI_DRAFT.shortVi(n),
          desc_vi: AI_DRAFT.descVi(n, f.brand),
        }));
        setAiDraft((d) => ({ ...d, vi: true }));
        setLang("vi");
      } else {
        setF((s) => ({
          ...s,
          name_en: s.name_en || (product?.name_en ?? `${s.name_vi} (EN)`),
          short_en: product?.short_desc_en ?? AI_DRAFT.shortEn,
          desc_en: product?.description_en ?? AI_DRAFT.descEn,
        }));
        setAiDraft((d) => ({ ...d, en: true }));
        setLang("en");
      }
      setAi(null);
      toast({ tone: "info", title: t("aiDone") });
    }, 1200);
  };

  const save = (status: "draft" | "active") => {
    const e: Record<string, string> = {};
    if (!f.name_vi.trim()) e.name_vi = tv("required", { field: t("name").toLowerCase() });
    rows.forEach((r) => { if (r.price === "" || !/^\d+$/.test(r.price)) e[`price-${r.key}`] = "!"; if (!/^\d+$/.test(r.stock)) e[`stock-${r.key}`] = "!"; });
    setErrors(e);
    if (Object.keys(e).length) { toast({ tone: "error", title: tco("fixErrors") }); return; }
    if (product) demo.setProductStatus(product.id, status);
    setF((s) => ({ ...s, status }));
    toast({ tone: "success", title: t("saved") });
  };

  const L = lang;
  return (
    <div>
      <PageHeader
        back={<Link href="/admin/san-pham" className="mb-2 inline-flex items-center gap-1 text-small text-ink-muted hover:text-primary"><ArrowLeft className="size-4" />{tp("title")}</Link>}
        title={product ? t("editTitle") : t("newTitle")}
        description={product ? tx(product, "name", locale) : undefined}
        actions={
          <>
            {product && <Link href={`/san-pham/${product.slug}`} target="_blank" className={buttonVariants({ variant: "ghost" })}><ExternalLink />{t("preview")}</Link>}
            <Button variant="secondary" onClick={() => save("draft")}>{t("saveDraft")}</Button>
            <Button onClick={() => save("active")}>{t("publish")}</Button>
          </>
        }
      />
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-4">
          <Card
            title={t("basic")}
            action={
              <div className="inline-flex rounded-sm border border-border p-0.5 text-small" role="tablist">
                {(["vi", "en"] as const).map((l) => (
                  <button key={l} role="tab" aria-selected={lang === l} onClick={() => setLang(l)} className={cn("rounded-[6px] px-3 py-1", lang === l ? "bg-ink text-bg" : "text-ink-muted")}>{l === "vi" ? t("langVi") : t("langEn")}</button>
                ))}
              </div>
            }
          >
            <div className="mb-4 flex flex-wrap gap-2">
              <Button variant="ai" size="sm" onClick={() => runAi("write")} disabled={!!ai || !f.name_vi}><Sparkles />{ai === "write" ? t("aiWorking") : t("aiWrite")}</Button>
              <Button variant="ai" size="sm" onClick={() => runAi("translate")} disabled={!!ai || !f.name_vi}><Languages />{ai === "translate" ? t("aiWorking") : t("aiTranslate")}</Button>
              {aiDraft[L] && <Chip tone="ai"><Sparkles />{t("aiDraftBadge")}</Chip>}
            </div>
            <div className={cn("space-y-4", ai && "pointer-events-none opacity-60")} aria-busy={!!ai}>
              <Field label={t("name")} htmlFor={`name-${L}`} error={L === "vi" ? errors.name_vi : undefined} required={L === "vi"}>
                <Input id={`name-${L}`} value={f[`name_${L}`]} onChange={(e) => set(`name_${L}`, e.target.value)} aria-invalid={L === "vi" && !!errors.name_vi} />
              </Field>
              <Field label={t("shortDesc")} htmlFor={`short-${L}`} hint={`${f[`short_${L}`].length}/160`}>
                <Input id={`short-${L}`} maxLength={160} value={f[`short_${L}`]} onChange={(e) => set(`short_${L}`, e.target.value)} />
              </Field>
              <Field label={t("description")} htmlFor={`desc-${L}`}>
                <Textarea id={`desc-${L}`} value={f[`desc_${L}`]} onChange={(e) => set(`desc_${L}`, e.target.value)} className={cn("min-h-40", aiDraft[L] && "border-ai/40 bg-ai-soft/30")} />
              </Field>
            </div>
          </Card>

          <Card title={t("images")}>
            <p className="mb-3 text-caption text-ink-subtle">{t("imagesHint")}</p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              {images.map((src, i) => (
                <div key={src} className={cn("group relative aspect-square overflow-hidden rounded-sm border", i === 0 ? "border-primary" : "border-border")}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="size-full object-cover" />
                  <GripVertical className="absolute left-1 top-1 size-4 text-ink-subtle opacity-0 group-hover:opacity-100" />
                  <button onClick={() => setImages((im) => im.filter((x) => x !== src))} className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-surface/90 text-ink-muted hover:text-danger" aria-label={tc("delete")}><X className="size-3.5" /></button>
                </div>
              ))}
              <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-1 rounded-sm border border-dashed border-border-strong p-2 text-center text-caption text-ink-subtle hover:border-primary hover:text-primary">
                <ImagePlus className="size-6" />
                <span className="hidden sm:block">{t("dropHere")}</span>
                <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => { const fs = [...(e.target.files ?? [])].map((x) => URL.createObjectURL(x)); setImages((im) => [...im, ...fs]); }} />
              </label>
            </div>
          </Card>

          <Card title={t("options")}>
            <p className="mb-4 text-caption text-ink-subtle">{t("optionsHint")}</p>
            <div className="space-y-3">
              {opts.map((o, i) => (
                <div key={i} className="grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)_auto]">
                  <Input aria-label={t("optionName")} placeholder={t("optionName")} value={o.name} onChange={(e) => setOpts((s) => s.map((x, k) => (k === i ? { ...x, name: e.target.value } : x)))} />
                  <Input aria-label={t("optionValues")} placeholder={t("optionValues")} value={o.values} onChange={(e) => setOpts((s) => s.map((x, k) => (k === i ? { ...x, values: e.target.value } : x)))} />
                  <Button variant="ghost" size="icon" aria-label={tc("delete")} onClick={() => setOpts((s) => s.filter((_, k) => k !== i))}><Trash2 /></Button>
                </div>
              ))}
              {opts.length < 3 && <Button variant="secondary" size="sm" onClick={() => setOpts((s) => [...s, { name: "", values: "" }])}><Plus />{t("addOption")}</Button>}
            </div>
            <h3 className="mb-2 mt-6 text-small font-semibold">{t("variants")} ({rows.length})</h3>
            {opts.length === 0 && <p className="mb-2 text-caption text-ink-subtle">{t("noOptions")}</p>}
            <div className="overflow-x-auto rounded-sm border border-border">
              <table className="w-full min-w-[520px] text-small">
                <thead className="bg-surface-muted text-caption text-ink-muted">
                  <tr><th className="px-3 py-2 text-left font-medium">{t("variant")}</th><th className="px-3 py-2 text-left font-medium">{t("sku")}</th><th className="px-3 py-2 text-left font-medium">{t("price")}</th><th className="px-3 py-2 text-left font-medium">{t("stock")}</th></tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.key} className="border-t border-border">
                      <td className="px-3 py-2">{r.label || tc("default")}</td>
                      <td className="px-3 py-2"><Input aria-label={`${t("sku")} ${r.label}`} value={r.sku} onChange={(e) => setRows((s) => s.map((x) => (x.key === r.key ? { ...x, sku: e.target.value } : x)))} className="h-9 font-mono text-small" /></td>
                      <td className="px-3 py-2"><Input aria-label={`${t("price")} ${r.label}`} inputMode="numeric" value={r.price} aria-invalid={!!errors[`price-${r.key}`]} onChange={(e) => setRows((s) => s.map((x) => (x.key === r.key ? { ...x, price: e.target.value.replace(/\D/g, "") } : x)))} className="h-9 w-32 text-small tabular-nums" /></td>
                      <td className="px-3 py-2"><Input aria-label={`${t("stock")} ${r.label}`} inputMode="numeric" value={r.stock} aria-invalid={!!errors[`stock-${r.key}`]} onChange={(e) => setRows((s) => s.map((x) => (x.key === r.key ? { ...x, stock: e.target.value.replace(/\D/g, "") } : x)))} className="h-9 w-24 text-small tabular-nums" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card title={t("specs")}>
            <div className="space-y-2">
              {specs.map((s, i) => (
                <div key={i} className="grid gap-2 sm:grid-cols-[200px_minmax(0,1fr)_auto]">
                  <Input aria-label={t("specName")} placeholder={t("specName")} value={s.name} onChange={(e) => setSpecs((x) => x.map((y, k) => (k === i ? { ...y, name: e.target.value } : y)))} />
                  <Input aria-label={t("specValue")} placeholder={t("specValue")} value={s.value} onChange={(e) => setSpecs((x) => x.map((y, k) => (k === i ? { ...y, value: e.target.value } : y)))} />
                  <Button variant="ghost" size="icon" aria-label={tc("delete")} onClick={() => setSpecs((x) => x.filter((_, k) => k !== i))}><Trash2 /></Button>
                </div>
              ))}
              <Button variant="secondary" size="sm" onClick={() => setSpecs((x) => [...x, { name: "", value: "" }])}><Plus />{t("addSpec")}</Button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title={t("statusLabel")}>
            <Select aria-label={t("statusLabel")} value={f.status} onChange={(e) => set("status", e.target.value)}>
              {(["active", "draft", "hidden"] as const).map((s) => <option key={s} value={s}>{tp(`status.${s}`)}</option>)}
            </Select>
          </Card>
          <Card title={t("category")}>
            <div className="space-y-4">
              <Field label={t("category")} htmlFor="pf-cat"><Select id="pf-cat" value={f.category} onChange={(e) => set("category", e.target.value)}>{categories.map((c) => <option key={c.id} value={c.id}>{tx(c, "name", locale)}</option>)}</Select></Field>
              <Field label={t("brand")} htmlFor="pf-brand"><Input id="pf-brand" value={f.brand} onChange={(e) => set("brand", e.target.value)} /></Field>
            </div>
          </Card>
          <Card title={t("seo")}>
            <Field label={t("slug")} htmlFor="pf-slug" hint={`/san-pham/${f.slug || "…"}`}><Input id="pf-slug" value={f.slug} onChange={(e) => set("slug", slugify(e.target.value))} className="font-mono text-small" /></Field>
          </Card>
          {product && demo.role === "admin" && (
            <Button variant="danger-outline" className="w-full"><Trash2 />{t("deleteSoft")}</Button>
          )}
        </div>
      </div>
    </div>
  );
}
