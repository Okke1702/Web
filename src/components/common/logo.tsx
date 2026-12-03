import { ShoppingBag } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function Logo({ name, className, compact }: { name: string; className?: string; compact?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex shrink-0 items-center gap-2 rounded-sm", className)} aria-label={name}>
      <span className="flex size-9 items-center justify-center rounded-sm bg-primary text-on-primary">
        <ShoppingBag className="size-5" strokeWidth={2.2} />
      </span>
      {!compact && <span className="text-h4 font-bold tracking-tight text-ink">{name}</span>}
    </Link>
  );
}
