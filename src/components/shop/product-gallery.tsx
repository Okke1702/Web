"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const t = useTranslations("detail");
  const tc = useTranslations("common");
  const [i, setI] = React.useState(0);
  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row md:items-start">
      <div className="scrollbar-none flex gap-2 overflow-x-auto md:w-20 md:flex-col">
        {images.map((src, k) => (
          <button key={src} type="button" onClick={() => setI(k)} aria-label={t("image", { n: k + 1 })} aria-current={k === i} className={cn("size-16 shrink-0 overflow-hidden rounded-sm border-2 md:size-20", k === i ? "border-primary" : "border-transparent opacity-70 hover:opacity-100")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
      <Dialog>
        <DialogTrigger className="group relative flex-1 cursor-zoom-in overflow-hidden rounded-lg border border-border bg-surface-sunken" aria-label={t("zoom")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[i]} alt={alt} className="aspect-square w-full object-cover" />
          <span className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-surface/90 text-ink-muted shadow-sm"><ZoomIn className="size-4" /></span>
        </DialogTrigger>
        <DialogContent title={alt} closeLabel={tc("close")} size="xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={images[i]} alt={alt} className="mx-auto max-h-[70dvh] w-auto rounded-md" />
          <div className="mt-4 flex justify-center gap-2">
            {images.map((src, k) => (
              <button key={src} onClick={() => setI(k)} aria-label={t("image", { n: k + 1 })} className={cn("size-14 overflow-hidden rounded-sm border-2", k === i ? "border-primary" : "border-transparent")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
