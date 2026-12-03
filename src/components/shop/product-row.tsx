"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Product } from "@/mocks/types";
import { ProductCard } from "./product-card";

/** Hàng sản phẩm cuộn ngang (snap), có nút trái/phải trên máy tính. */
export function ProductRow({ products }: { products: Product[] }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const t = useTranslations("common");
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="relative">
      <div ref={ref} className="scrollbar-none -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-4 md:px-0">
        {products.map((p) => (
          <div key={p.id} className="w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[calc((100%-64px)/5)]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
      <button onClick={() => scroll(-1)} aria-label={t("previous")} className="absolute -left-4 top-1/3 hidden size-10 items-center justify-center rounded-full border border-border bg-surface shadow-raise hover:bg-surface-sunken lg:flex"><ChevronLeft className="size-5" /></button>
      <button onClick={() => scroll(1)} aria-label={t("nextPage")} className="absolute -right-4 top-1/3 hidden size-10 items-center justify-center rounded-full border border-border bg-surface shadow-raise hover:bg-surface-sunken lg:flex"><ChevronRight className="size-5" /></button>
    </div>
  );
}
