import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "animate-shimmer rounded-sm bg-[linear-gradient(90deg,var(--surface-sunken)_0%,var(--border)_50%,var(--surface-sunken)_100%)] bg-[length:800px_100%]",
        className,
      )}
    />
  );
}
