import {
  Shirt, Footprints, CookingPot, Baby, Coffee, Headphones, Flower2, Dumbbell, Package, type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = { Shirt, Footprints, CookingPot, Baby, Coffee, Headphones, Flower2, Dumbbell };

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const I = MAP[name] ?? Package;
  return <I className={className} aria-hidden />;
}
