"use client";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/mocks/types";
import { tx } from "@/features/catalog";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Stars } from "@/components/common/states";
import { PurchasePanel } from "./purchase-panel";

export function QuickView({ product: p, open, onOpenChange }: { product: Product; open: boolean; onOpenChange: (v: boolean) => void }) {
  const locale = useLocale();
  const tc = useTranslations("common");
  const td = useTranslations("detail");
  if (!open) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={tx(p, "name", locale)} closeLabel={tc("close")} size="xl">
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.images[0]} alt={tx(p, "name", locale)} className="aspect-square w-full rounded-md border border-border object-cover" />
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-small text-ink-muted">
              <Stars value={p.rating_avg} size="md" />
              <span>{p.rating_avg.toFixed(1)}</span>
              <span className="text-ink-subtle">· {td("reviewsCount", { count: p.rating_count })}</span>
            </div>
            <p className="text-small text-ink-muted">{tx(p, "short_desc", locale)}</p>
            <PurchasePanel product={p} compact onAdded={() => onOpenChange(false)} />
            <Link href={`/san-pham/${p.slug}`} className="inline-flex items-center gap-1 text-small font-medium text-primary hover:underline">
              {tc("viewDetail")} <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
