import "server-only";
import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public-client";
import { categories as mockCategories, products as mockProducts, activePromotionFor } from "@/mocks/data";
import type { Category } from "@/mocks/types";
import { mapProducts } from "./catalog-map";
import type { Catalog } from "./catalog";

/**
 * Tải danh mục + sản phẩm đang bán từ Supabase (một lần cho mỗi lượt xem trang).
 * - Chưa điền Supabase trong .env.local  -> dùng dữ liệu giả (để giao diện vẫn chạy).
 * - Đã điền nhưng database báo lỗi        -> báo lỗi rõ ràng (không âm thầm dùng dữ liệu giả).
 */
export const getCatalog = cache(async (): Promise<Catalog> => {
  const sb = createPublicClient();
  if (!sb) return mockCatalog();

  const nowIso = new Date().toISOString();
  const [cats, prods, promos] = await Promise.all([
    sb.from("categories").select("id, parent_id, name_vi, name_en, slug, icon, sort_order, is_active").eq("is_active", true).is("deleted_at", null).order("sort_order"),
    sb
      .from("products")
      .select(
        `id, category_id, name_vi, name_en, slug, short_desc_vi, short_desc_en, description_vi, description_en, brand, status,
         sold_count, rating_avg, rating_count, created_at,
         product_images ( url, sort_order ),
         product_specs ( name_vi, name_en, value_vi, value_en, sort_order ),
         product_options ( id, name_vi, name_en, sort_order, product_option_values ( id, value_vi, value_en, sort_order ) ),
         product_variants ( id, product_id, sku, price, stock, low_stock_threshold, weight_grams, is_active, sort_order, variant_option_values ( option_value_id ) )`,
      )
      .eq("status", "active")
      .is("deleted_at", null),
    sb
      .from("promotions")
      .select("id, name, discount_type, value, starts_at, ends_at, promotion_targets ( product_id, category_id )")
      .eq("is_active", true)
      .lte("starts_at", nowIso)
      .gte("ends_at", nowIso),
  ]);
  const err = cats.error ?? prods.error ?? promos.error;
  if (err) throw new Error(`Không đọc được dữ liệu sản phẩm từ Supabase: ${err.message}. Kiểm tra đã chạy các file SQL trong thư mục supabase/ chưa.`);

  return {
    source: "database",
    categories: (cats.data ?? []) as Category[],
    products: mapProducts(prods.data ?? [], promos.data ?? []),
  };
});
function mockCatalog(): Catalog {
  return {
    source: "mock",
    categories: mockCategories,
    products: mockProducts
      .filter((p) => p.status === "active")
      .map((p) => {
        const pr = activePromotionFor(p);
        return { ...p, promotion: pr ? { id: pr.id, name: pr.name, discount_type: pr.discount_type, value: pr.value, ends_at: pr.ends_at } : null };
      }),
  };
}
