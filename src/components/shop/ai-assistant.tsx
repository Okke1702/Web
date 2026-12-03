"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { Send, Sparkles, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getProduct, cardPrice, tx } from "@/features/catalog";
import { useCatalog } from "@/features/catalog-context";
import { formatVND } from "@/lib/money";
import { cn } from "@/lib/utils";
import { PhaseTag } from "@/components/ui/badge";

/**
 * TRỢ LÝ AI — chỉ là GIAO DIỆN MINH HỌA (thuộc V2). Chưa gọi Claude API.
 * Hội thoại mẫu cố định để xem bố cục: câu hỏi, thẻ sản phẩm trong câu trả lời, bảng so sánh.
 */
export function AiAssistant() {
  const t = useTranslations("ai");
  const tc = useTranslations("common");
  const tl = useTranslations("listing");
  const locale = useLocale();
  const [open, setOpen] = React.useState(false);
  const cat = useCatalog();
  const picks = ["binh-giu-nhiet-750ml", "tra-o-long-bao-loc", "kem-chong-nang-spf50"].map((s) => getProduct(cat, s)).filter((p) => !!p);
  const cmp = ["tai-nghe-bluetooth-chong-on", "loa-bluetooth-mini"].map((s) => getProduct(cat, s)).filter((p) => !!p);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t("open")}
        className="fixed bottom-20 right-4 z-[45] flex size-14 items-center justify-center rounded-full bg-ai text-white shadow-pop transition-transform duration-200 hover:scale-105 md:bottom-6 md:right-6"
      >
        {open ? <X className="size-6" /> : <Sparkles className="size-6" />}
        <PhaseTag phase="V2" className="absolute -left-2 -top-1 border-solid bg-surface" />
      </button>

      {open && (
        <section
          aria-label={t("title")}
          className="fixed inset-x-3 bottom-36 z-[46] flex max-h-[70dvh] animate-fade-up flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-pop md:inset-x-auto md:bottom-24 md:right-6 md:w-[400px]"
        >
          <header className="flex items-center gap-3 border-b border-border bg-ai-soft px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-ai text-white"><Sparkles className="size-5" /></span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 text-small font-semibold text-ink">{t("title")} <PhaseTag phase="V2" /></p>
              <p className="truncate text-caption text-ink-muted">{t("subtitle")}</p>
            </div>
            <button onClick={() => setOpen(false)} className="rounded-sm p-1.5 text-ink-subtle hover:bg-surface" aria-label={tc("close")}><X className="size-5" /></button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            <p className="rounded-sm border border-dashed border-ai/40 bg-ai-soft/50 px-3 py-2 text-caption text-ai-ink">{t("comingSoon")}</p>
            <div className="ml-auto w-fit max-w-[85%] rounded-lg rounded-br-sm bg-primary px-3 py-2 text-small text-on-primary">{t("sampleQuestion")}</div>
            <div className="max-w-[92%] space-y-2">
              <div className="rounded-lg rounded-bl-sm bg-surface-sunken px-3 py-2 text-small text-ink">{t("sampleAnswer")}</div>
              {picks.map((p) => (
                <Link key={p.id} href={`/san-pham/${p.slug}`} className="flex items-center gap-3 rounded-md border border-border p-2 hover:border-primary">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.images[0]} alt="" className="size-12 rounded-sm object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-1 text-small font-medium text-ink">{tx(p, "name", locale)}</span>
                    <span className="text-small font-semibold text-danger-ink tabular-nums">{formatVND(cardPrice(p).price)}</span>
                  </span>
                </Link>
              ))}
              <div className="overflow-hidden rounded-md border border-border">
                <p className="bg-surface-sunken px-3 py-1.5 text-caption font-semibold text-ink-muted">{t("compareTitle")}</p>
                <table className="w-full text-caption">
                  <tbody>
                    <tr className="border-t border-border">
                      <th className="w-1/3 px-3 py-1.5 text-left font-normal text-ink-subtle"></th>
                      {cmp.map((p) => <th key={p.id} className="px-2 py-1.5 text-left font-medium text-ink">{tx(p, "name", locale).split(" ").slice(0, 3).join(" ")}</th>)}
                    </tr>
                    <tr className="border-t border-border">
                      <td className="px-3 py-1.5 text-ink-subtle">{tl("price")}</td>
                      {cmp.map((p) => <td key={p.id} className="px-2 py-1.5 tabular-nums">{formatVND(cardPrice(p).price)}</td>)}
                    </tr>
                    {cmp[0].specs.slice(0, 2).map((s, i) => (
                      <tr key={i} className="border-t border-border">
                        <td className="px-3 py-1.5 text-ink-subtle">{tx(s, "name", locale)}</td>
                        {cmp.map((p) => <td key={p.id} className="px-2 py-1.5">{p.specs[i] ? tx(p.specs[i], "value", locale) : "—"}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <p className="flex items-center gap-2 text-caption text-ink-subtle"><span className="flex gap-1">{[0, 1, 2].map((i) => <span key={i} className="size-1.5 animate-pulse rounded-full bg-ai" style={{ animationDelay: `${i * 150}ms` }} />)}</span>{t("typing")}</p>
          </div>

          <div className="border-t border-border p-3">
            <div className="scrollbar-none mb-2 flex gap-2 overflow-x-auto">
              {[t("quick1"), t("quick2"), t("quick3")].map((q) => (
                <span key={q} className="shrink-0 rounded-full border border-ai/30 bg-ai-soft px-3 py-1 text-caption text-ai-ink">{q}</span>
              ))}
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input disabled placeholder={t("placeholder")} aria-label={t("placeholder")} className="h-11 min-w-0 flex-1 rounded-sm border border-border bg-surface-muted px-3 text-small disabled:cursor-not-allowed" />
              <button disabled className={cn("flex size-11 items-center justify-center rounded-sm bg-ai text-white opacity-60")} aria-label={t("send")}><Send className="size-4" /></button>
            </form>
            <p className="mt-2 text-[11px] leading-4 text-ink-subtle">{t("disclaimer")}</p>
          </div>
        </section>
      )}
    </>
  );
}
