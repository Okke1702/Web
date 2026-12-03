/**
 * Chuyển dữ liệu thô từ Supabase sang kiểu Product mà giao diện dùng.
 * Tách riêng (không "server-only") để kiểm tra được bằng scripts/test-catalog-map.mts.
 */
import type { ActivePromotion, Product, ProductStatus } from "@/mocks/types";

export interface ProductRow {
  id: string; category_id: string; name_vi: string; name_en: string; slug: string;
  short_desc_vi: string; short_desc_en: string; description_vi: string; description_en: string;
  brand: string; status: string; sold_count: number; rating_avg: number | string; rating_count: number; created_at: string;
  product_images: { url: string; sort_order: number }[];
  product_specs: { name_vi: string; name_en: string; value_vi: string; value_en: string; sort_order: number }[];
  product_options: { id: string; name_vi: string; name_en: string; sort_order: number; product_option_values: { id: string; value_vi: string; value_en: string; sort_order: number }[] }[];
  product_variants: { id: string; product_id: string; sku: string; price: number | string; stock: number; low_stock_threshold: number; weight_grams: number; is_active: boolean; sort_order: number; variant_option_values: { option_value_id: string }[] }[];
}
export interface PromotionRow {
  id: string; name: string; discount_type: string; value: number | string; starts_at: string; ends_at: string;
  promotion_targets: { product_id: string | null; category_id: string | null }[];
}

export function mapProducts(rows: ProductRow[], promos: PromotionRow[]): Product[] {
  const bySort = <T extends { sort_order: number }>(a: T, b: T) => a.sort_order - b.sort_order;

  const promoFor = (productId: string, categoryId: string): ActivePromotion | null => {
    const p = promos.find((pr) => pr.promotion_targets.some((t) => t.product_id === productId || t.category_id === categoryId));
    return p ? { id: p.id, name: p.name, discount_type: p.discount_type as ActivePromotion["discount_type"], value: Number(p.value), ends_at: p.ends_at } : null;
  };

  const toProduct = (r: ProductRow): Product => {
    const options = [...r.product_options].sort(bySort).map((o) => ({
      id: o.id,
      name_vi: o.name_vi,
      name_en: o.name_en,
      values: [...o.product_option_values].sort(bySort).map((v) => ({ id: v.id, value_vi: v.value_vi, value_en: v.value_en })),
    }));
    // Thứ tự giá trị trong phân loại theo thứ tự lựa chọn, để nhãn luôn là "Kích cỡ / Màu sắc"
    const optionIndex = new Map(options.flatMap((o, i) => o.values.map((v) => [v.id, i] as const)));
    return {
      id: r.id,
      category_id: r.category_id,
      name_vi: r.name_vi,
      name_en: r.name_en,
      slug: r.slug,
      short_desc_vi: r.short_desc_vi,
      short_desc_en: r.short_desc_en,
      description_vi: r.description_vi,
      description_en: r.description_en,
      brand: r.brand,
      status: r.status as ProductStatus,
      images: [...r.product_images].sort(bySort).map((i) => i.url),
      options,
      variants: [...r.product_variants].sort(bySort).map((v) => ({
        id: v.id,
        product_id: v.product_id,
        sku: v.sku,
        price: Number(v.price),
        stock: v.stock,
        low_stock_threshold: v.low_stock_threshold,
        weight_grams: v.weight_grams,
        is_active: v.is_active,
        option_value_ids: v.variant_option_values.map((x) => x.option_value_id).sort((a, b) => (optionIndex.get(a) ?? 0) - (optionIndex.get(b) ?? 0)),
      })),
      specs: [...r.product_specs].sort(bySort).map((s) => ({ name_vi: s.name_vi, name_en: s.name_en, value_vi: s.value_vi, value_en: s.value_en })),
      sold_count: r.sold_count,
      rating_avg: Number(r.rating_avg),
      rating_count: r.rating_count,
      created_at: r.created_at,
      promotion: promoFor(r.id, r.category_id),
    };
  };

  return rows.map(toProduct);
}
