"use client";
import * as React from "react";
import { Tabs as T } from "radix-ui";
import { cn } from "@/lib/utils";

export const Tabs = T.Root;

export function TabsList({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <T.List className={cn("scrollbar-none flex gap-1 overflow-x-auto border-b border-border", className)}>
      {children}
    </T.List>
  );
}

export function TabsTrigger({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  return (
    <T.Trigger
      value={value}
      className={cn(
        "relative -mb-px shrink-0 cursor-pointer whitespace-nowrap border-b-2 border-transparent px-4 py-3 text-small font-medium text-ink-muted transition-colors duration-150 hover:text-ink data-[state=active]:border-primary data-[state=active]:text-primary",
        className,
      )}
    >
      {children}
    </T.Trigger>
  );
}

export function TabsContent({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  return (
    <T.Content value={value} className={cn("pt-6 data-[state=active]:animate-fade-up", className)}>
      {children}
    </T.Content>
  );
}
