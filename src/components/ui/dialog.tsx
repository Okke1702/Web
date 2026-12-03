"use client";
import * as React from "react";
import { Dialog as D } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

export function DialogContent({
  className,
  children,
  title,
  description,
  closeLabel,
  size = "md",
}: {
  className?: string;
  children: React.ReactNode;
  title: string;
  description?: string;
  closeLabel: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const w = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" }[size];
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-slate-950/50 data-[state=open]:animate-[fade-up_150ms]" />
      <D.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-border bg-surface p-6 shadow-pop data-[state=open]:animate-fade-up",
          w,
          className,
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <D.Title className="text-h3 font-semibold text-ink">{title}</D.Title>
            {description ? (
              <D.Description className="mt-1 text-small text-ink-muted">{description}</D.Description>
            ) : (
              <D.Description className="sr-only">{title}</D.Description>
            )}
          </div>
          <D.Close className="-m-2 rounded-sm p-2 text-ink-subtle hover:bg-surface-sunken hover:text-ink" aria-label={closeLabel}>
            <X className="size-5" />
          </D.Close>
        </div>
        {children}
      </D.Content>
    </D.Portal>
  );
}

/** Ngăn kéo trượt ra từ cạnh (dùng cho bộ lọc trên điện thoại, giỏ hàng nhanh, menu). */
export function SheetContent({
  side = "right",
  title,
  closeLabel,
  children,
  className,
  footer,
}: {
  side?: "left" | "right" | "bottom";
  title: string;
  closeLabel: string;
  children: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}) {
  const pos = {
    right: "inset-y-0 right-0 h-full w-[88vw] max-w-sm border-l",
    left: "inset-y-0 left-0 h-full w-[88vw] max-w-sm border-r",
    bottom: "inset-x-0 bottom-0 max-h-[88dvh] w-full rounded-t-lg border-t",
  }[side];
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-50 bg-slate-950/50" />
      <D.Content className={cn("fixed z-50 flex flex-col border-border bg-surface shadow-pop data-[state=open]:animate-fade-up", pos, className)}>
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <D.Title className="text-h4 font-semibold">{title}</D.Title>
          <D.Description className="sr-only">{title}</D.Description>
          <D.Close className="rounded-sm p-2 text-ink-subtle hover:bg-surface-sunken" aria-label={closeLabel}>
            <X className="size-5" />
          </D.Close>
        </div>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
        {footer && <div className="border-t border-border p-4 pb-safe">{footer}</div>}
      </D.Content>
    </D.Portal>
  );
}
