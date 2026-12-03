"use client";
import * as React from "react";
import { useLocale, useTranslations } from "next-intl";
import { EyeOff, Eye, MessageSquareReply, Store } from "lucide-react";
import { customers, products, reviews as seed } from "@/mocks/data";
import { useDemo } from "@/features/demo-store";
import { tx } from "@/features/catalog";
import { formatDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { Stars, EmptyState } from "@/components/common/states";
import { PageHeader } from "@/components/admin/admin-shell";
import { FilterChips } from "@/components/admin/data-table";
import { MessageSquare } from "lucide-react";

export default function ReviewsAdmin() {
  const t = useTranslations("admin.reviews");
  const tc = useTranslations("common");
  const tt = useTranslations("admin.table");
  const locale = useLocale();
  const demo = useDemo();
  const toast = useToast();
  const [f, setF] = React.useState<"all" | "low" | "noreply" | "hidden">("all");
  const [replies, setReplies] = React.useState<Record<string, string>>({});
  const [open, setOpen] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState("");
  const hidden = (id: string, base: boolean) => demo.reviewHidden[id] ?? base;
  const reply = (r: (typeof seed)[number]) => replies[r.id] ?? r.staff_reply;
  const list = seed.filter((r) => f === "all" || (f === "low" ? r.rating <= 3 : f === "noreply" ? !reply(r) : hidden(r.id, r.is_hidden)));
  return (
    <div>
      <PageHeader title={t("title")} />
      <div className="mb-3 rounded-md border border-border bg-surface p-3">
        <FilterChips value={f} onChange={setF} options={[
          { key: "all", label: t("filterAll"), count: seed.length },
          { key: "low", label: t("filterLow"), count: seed.filter((r) => r.rating <= 3).length },
          { key: "noreply", label: t("filterNoReply"), count: seed.filter((r) => !reply(r)).length },
          { key: "hidden", label: t("filterHidden"), count: seed.filter((r) => hidden(r.id, r.is_hidden)).length },
        ]} />
      </div>
      {list.length === 0 ? <div className="rounded-md border border-border bg-surface"><EmptyState compact icon={MessageSquare} title={tt("noMatch")} /></div> : (
        <ul className="space-y-3">
          {list.map((r) => {
            const p = products.find((x) => x.id === r.product_id)!;
            const u = customers.find((c) => c.id === r.user_id)!;
            const h = hidden(r.id, r.is_hidden);
            return (
              <li key={r.id} className={cn("rounded-md border border-border bg-surface p-4", h && "opacity-70")}>
                <div className="flex flex-wrap items-start gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.images[0]} alt="" className="size-12 rounded-sm border border-border object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-small font-medium">{tx(p, "name", locale)}</p>
                    <p className="flex flex-wrap items-center gap-2 text-caption text-ink-subtle"><Stars value={r.rating} />{u.full_name} · {formatDate(r.created_at, locale)} · {r.variant_label}</p>
                  </div>
                  <div className="flex gap-1">
                    {h && <Chip tone="warning">{t("hidden")}</Chip>}
                    <Button size="sm" variant="ghost" onClick={() => { demo.setReviewHidden(r.id, !h); toast({ tone: "success", title: t("updated") }); }}>{h ? <Eye /> : <EyeOff />}{h ? t("show") : t("hide")}</Button>
                    <Button size="sm" variant="ghost" onClick={() => { setOpen(open === r.id ? null : r.id); setDraft(reply(r) ?? ""); }}><MessageSquareReply />{t("reply")}</Button>
                  </div>
                </div>
                <p className="mt-3 text-small">{r.content}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {r.images.length > 0 && <div className="mt-2 flex gap-2">{r.images.map((s) => <img key={s} src={s} alt="" className="size-16 rounded-sm border border-border object-cover" />)}</div>}
                {reply(r) && open !== r.id && <p className="mt-3 rounded-sm border-l-2 border-primary bg-surface-muted p-3 text-small text-ink-muted"><Store className="mr-1.5 inline size-3.5" />{reply(r)}</p>}
                {open === r.id && (
                  <div className="mt-3 space-y-2">
                    <Textarea aria-label={t("reply")} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={t("replyPlaceholder")} className="min-h-20" />
                    <div className="flex justify-end gap-2"><Button size="sm" variant="secondary" onClick={() => setOpen(null)}>{tc("cancel")}</Button><Button size="sm" onClick={() => { setReplies((x) => ({ ...x, [r.id]: draft })); setOpen(null); toast({ tone: "success", title: t("replySaved") }); }}>{tc("save")}</Button></div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
