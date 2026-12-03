"use client";
import * as React from "react";
import { useTranslations } from "next-intl";
import { ImagePlus, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Field, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export function ReviewDialog({ open, onOpenChange, productName, image, onDone }: { open: boolean; onOpenChange: (v: boolean) => void; productName: string; image: string; onDone: () => void }) {
  const t = useTranslations("review");
  const tc = useTranslations("common");
  const toast = useToast();
  const [rating, setRating] = React.useState(5);
  const [hover, setHover] = React.useState(0);
  const [text, setText] = React.useState("");
  const [photos, setPhotos] = React.useState<string[]>([]);
  const shown = hover || rating;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {open && (
        <DialogContent title={t("title")} closeLabel={tc("close")}>
          <div className="mb-4 flex items-center gap-3 rounded-sm bg-surface-muted p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" className="size-12 rounded-sm object-cover" />
            <p className="line-clamp-2 text-small text-ink">{productName}</p>
          </div>
          <fieldset className="mb-4">
            <legend className="mb-2 text-small font-medium">{t("rating")}</legend>
            <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onMouseEnter={() => setHover(n)} onClick={() => setRating(n)} aria-label={t("star", { n })} aria-pressed={rating === n} className="p-0.5">
                  <Star className={cn("size-8 transition-colors", n <= shown ? "fill-rating text-rating" : "text-border-strong")} />
                </button>
              ))}
              <span className="ml-2 text-small font-medium text-warning-ink">{t(`ratingLabels.${shown}` as "ratingLabels.5")}</span>
            </div>
          </fieldset>
          <Field label={t("content")} htmlFor="rv-text" hint={`${text.length}/1000`}>
            <Textarea id="rv-text" value={text} maxLength={1000} onChange={(e) => setText(e.target.value)} placeholder={t("contentPlaceholder")} />
          </Field>
          <div className="mt-4">
            <p className="mb-2 text-small font-medium">{t("photos")}</p>
            <div className="flex flex-wrap gap-2">
              {photos.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p} src={p} alt="" className="size-16 rounded-sm border border-border object-cover" />
              ))}
              {photos.length < 5 && (
                <label className="flex size-16 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-sm border border-dashed border-border-strong text-[11px] text-ink-subtle hover:border-primary hover:text-primary">
                  <ImagePlus className="size-5" />{t("addPhoto")}
                  <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhotos((p) => [...p, URL.createObjectURL(f)].slice(0, 5)); }} />
                </label>
              )}
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Button variant="secondary" onClick={() => onOpenChange(false)}>{tc("cancel")}</Button>
            <Button onClick={() => { onOpenChange(false); onDone(); toast({ tone: "success", title: t("thanks") }); }}>{t("submit")}</Button>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
