"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, Download, Upload, FileSpreadsheet, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/toast";
import { Card, PageHeader } from "@/components/admin/admin-shell";
import { IMPORT_SAMPLE as SAMPLE, type ImportRow as Row } from "@/mocks/ui-samples";


export default function ImportPage() {
  const t = useTranslations("admin.import");
  const tp = useTranslations("admin.products");
  const tc = useTranslations("common");
  const toast = useToast();
  const [rows, setRows] = React.useState<Row[] | null>(null);
  const [fileName, setFileName] = React.useState("");
  const [translate, setTranslate] = React.useState(true);
  const valid = rows?.filter((r) => !r.error) ?? [];
  const invalid = rows?.filter((r) => r.error) ?? [];
  const step = (n: number, title: string, text: string, done: boolean, children: React.ReactNode) => (
    <Card>
      <div className="flex gap-4">
        <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-small font-bold", done ? "bg-success text-white" : "bg-primary text-on-primary")}>{done ? <CheckCircle2 className="size-5" /> : n}</span>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold">{title}</h2>
          <p className="mb-3 text-small text-ink-muted">{text}</p>
          {children}
        </div>
      </div>
    </Card>
  );
  return (
    <div className="space-y-4">
      <PageHeader back={<Link href="/admin/san-pham" className="mb-2 inline-flex items-center gap-1 text-small text-ink-muted hover:text-primary"><ArrowLeft className="size-4" />{tp("title")}</Link>} title={t("title")} />
      {step(1, t("step1"), t("step1Text"), !!rows, <Button variant="secondary" onClick={() => toast({ tone: "info", title: "mau-nhap-san-pham.xlsx" })}><Download />{t("download")}</Button>)}
      {step(2, t("step2"), t("step2Text"), !!rows, (
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-sm border border-dashed border-border-strong px-4 text-small font-medium hover:border-primary hover:text-primary">
            <Upload className="size-4" />{t("choose")}
            <input type="file" accept=".xlsx" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setFileName(f.name); setRows(SAMPLE); } }} />
          </label>
          <Button variant="ghost" onClick={() => { setFileName("san-pham-thang-12.xlsx"); setRows(SAMPLE); }}><FileSpreadsheet />{t("useSample")}</Button>
          {fileName && <span className="text-small text-ink-muted">{fileName}</span>}
        </div>
      ))}
      {rows && (
        <Card title={t("step3")} action={<div className="flex gap-2"><Chip tone="success">{t("valid", { count: valid.length })}</Chip><Chip tone="danger">{t("invalid", { count: invalid.length })}</Chip></div>} padded={false}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-small">
              <thead className="bg-surface-muted text-caption text-ink-muted">
                <tr>{[t("row"), tp("name"), tp("category"), "SKU", tp("price"), tp("stock"), tc("status")].map((h) => <th key={h} className="px-4 py-2 text-left font-medium">{h}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.row} className={cn("border-t border-border", r.error && "bg-danger-soft/50")}>
                    <td className="px-4 py-2.5 tabular-nums text-ink-subtle">{r.row}</td>
                    <td className="px-4 py-2.5"><span className="block">{r.name}</span><span className="text-caption text-ink-subtle">{r.brand} · {r.option}</span></td>
                    <td className={cn("px-4 py-2.5", r.error === "unknownCategory" && "font-medium text-danger-ink")}>{r.category}</td>
                    <td className={cn("px-4 py-2.5 font-mono text-caption", r.error === "duplicateSku" && "font-semibold text-danger-ink")}>{r.sku}</td>
                    <td className={cn("px-4 py-2.5 tabular-nums", r.error === "missingPrice" && "text-danger-ink")}>{r.price != null ? formatVND(r.price) : "—"}</td>
                    <td className={cn("px-4 py-2.5 tabular-nums", r.error === "negativeStock" && "font-semibold text-danger-ink")}>{r.stock}</td>
                    <td className="px-4 py-2.5">{r.error ? <span className="inline-flex items-center gap-1 text-caption text-danger-ink"><AlertCircle className="size-3.5" />{t(`errors.${r.error}`)}</span> : <span className="inline-flex items-center gap-1 text-caption text-success-ink"><CheckCircle2 className="size-3.5" />{t("ok")}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-4">
            <label className="flex cursor-pointer items-center gap-2 text-small text-ink-muted"><Checkbox checked={translate} onChange={(e) => setTranslate(e.target.checked)} /><Sparkles className="size-4 text-ai" />{t("autoTranslate")}</label>
            <div className="flex items-center gap-3">
              <span className="text-caption text-ink-subtle">{t("onlyValid")}</span>
              <Button disabled={!valid.length} onClick={() => { toast({ tone: "success", title: t("done", { count: valid.length }) }); setRows(null); setFileName(""); }}>{t("commit", { count: valid.length })}</Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
