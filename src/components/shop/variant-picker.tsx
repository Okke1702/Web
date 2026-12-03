"use client";
import * as React from "react";
import { useLocale } from "next-intl";
import type { Product, ProductVariant } from "@/mocks/types";
import { tx } from "@/features/catalog";
import { cn } from "@/lib/utils";

/** Chọn phân loại: mỗi lựa chọn là một hàng nút; giá trị không còn hàng bị làm mờ. */
export function useVariantSelection(p: Product) {
  const firstInStock = p.variants.find((v) => v.stock > 0) ?? p.variants[0];
  const [sel, setSel] = React.useState<string[]>(p.options.length ? (p.options.length === 1 && p.variants.length > 1 ? [] : firstInStock.option_value_ids) : []);
  const variant: ProductVariant | null = p.options.length
    ? p.variants.find((v) => v.option_value_ids.length === sel.length && v.option_value_ids.every((id) => sel.includes(id))) ?? null
    : p.variants[0];
  const choose = (optionIndex: number, valueId: string) => {
    const next = [...sel];
    const opt = p.options[optionIndex];
    const filtered = next.filter((id) => !opt.values.some((v) => v.id === id));
    filtered.splice(optionIndex, 0, valueId);
    setSel(filtered);
  };
  return { sel, variant, choose, missing: p.options.find((o) => !o.values.some((v) => sel.includes(v.id))) ?? null };
}

export function VariantPicker({ product, sel, onChoose, error }: { product: Product; sel: string[]; onChoose: (oi: number, vid: string) => void; error?: string | null }) {
  const locale = useLocale();
  return (
    <div className="space-y-4">
      {product.options.map((o, oi) => {
        const chosen = o.values.find((v) => sel.includes(v.id));
        return (
          <fieldset key={o.id}>
            <legend className="mb-2 text-small text-ink-muted">
              {tx(o, "name", locale)}
              {chosen && <>: <span className="font-medium text-ink">{tx(chosen, "value", locale)}</span></>}
            </legend>
            <div className="flex flex-wrap gap-2">
              {o.values.map((v) => {
                // Còn hàng nếu có ít nhất 1 biến thể chứa giá trị này + các lựa chọn khác đang chọn
                const others = sel.filter((id) => !o.values.some((x) => x.id === id));
                const avail = product.variants.some((pv) => pv.option_value_ids.includes(v.id) && others.every((id) => pv.option_value_ids.includes(id)) && pv.stock > 0);
                const active = sel.includes(v.id);
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onChoose(oi, v.id)}
                    aria-pressed={active}
                    className={cn(
                      "min-h-10 min-w-12 rounded-sm border px-3 text-small transition-colors duration-150",
                      active ? "border-primary bg-primary-soft font-medium text-primary-ink" : "border-border bg-surface text-ink hover:border-border-strong",
                      !avail && "border-dashed text-ink-subtle line-through decoration-ink-subtle/60",
                    )}
                  >
                    {tx(v, "value", locale)}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
      {error && <p className="text-caption text-danger-ink" role="alert">{error}</p>}
    </div>
  );
}
