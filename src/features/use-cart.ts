"use client";
import { useLocale } from "next-intl";
import { useDemo } from "./demo-store";
import { findVariant, priceOfVariant, tx, variantLabel } from "./catalog";
import { useCatalog } from "./catalog-context";

export function useCartLines() {
  const demo = useDemo();
  const locale = useLocale() as "vi" | "en";
  const cat = useCatalog();
  const lines = demo.cart
    .map((l) => {
      const f = findVariant(cat, l.variantId);
      if (!f) return null;
      const price = priceOfVariant(f.product, f.variant);
      return {
        ...l,
        product: f.product,
        variant: f.variant,
        name: tx(f.product, "name", locale),
        label: variantLabel(f.product, f.variant, locale),
        price,
        out: f.variant.stock === 0,
        over: f.variant.stock > 0 && l.qty > f.variant.stock,
        lineTotal: price.price * l.qty,
      };
    })
    .filter((x): x is NonNullable<typeof x> => !!x);
  const selected = lines.filter((l) => l.selected && !l.out);
  const subtotal = selected.reduce((s, l) => s + l.lineTotal, 0);
  const count = selected.reduce((s, l) => s + l.qty, 0);
  return { lines, selected, subtotal, count, ready: demo.ready };
}
