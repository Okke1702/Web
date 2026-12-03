"use client";
import * as React from "react";
import { DropdownMenu as M } from "radix-ui";
import { cn } from "@/lib/utils";

export const Dropdown = M.Root;
export const DropdownTrigger = M.Trigger;

export function DropdownContent({ className, align = "end", children }: { className?: string; align?: "start" | "end" | "center"; children: React.ReactNode }) {
  return (
    <M.Portal>
      <M.Content
        align={align}
        sideOffset={8}
        className={cn("z-50 min-w-48 rounded-md border border-border bg-surface p-1 shadow-pop data-[state=open]:animate-fade-up", className)}
      >
        {children}
      </M.Content>
    </M.Portal>
  );
}

export const DropdownItem = React.forwardRef<HTMLDivElement, React.ComponentProps<typeof M.Item>>(
  ({ className, ...props }, ref) => (
    <M.Item
      ref={ref}
      className={cn(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-3 py-2 text-small text-ink outline-none data-[highlighted]:bg-surface-sunken [&_svg]:size-4 [&_svg]:text-ink-subtle",
        className,
      )}
      {...props}
    />
  ),
);
DropdownItem.displayName = "DropdownItem";

export function DropdownSeparator() {
  return <M.Separator className="my-1 h-px bg-border" />;
}
export function DropdownLabel({ children }: { children: React.ReactNode }) {
  return <M.Label className="px-3 py-1.5 text-caption font-medium text-ink-subtle">{children}</M.Label>;
}
