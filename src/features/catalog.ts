/**
 * Các hàm xử lý danh mục & sản phẩm (tìm kiếm, lọc, tính giá…).
 * Dữ liệu (`Catalog`) được tải từ Supabase ở máy chủ — xem catalog-server.ts —
 * rồi truyền xuống trình duyệt qua CatalogProvider (catalog-context.tsx).
 * Các hàm ở đây chỉ tính toán, không tự đi lấy dữ liệu.
 */
import { reviews } from "@/mocks/data";
import type { Category, Product, ProductVariant } from "@/mocks/types";

export type Loc = "vi" | "en";

export interface Catalog {
  categories: Category[];
  /** Chỉ gồm sản phẩm đang bán (status = active). */
  products: Product[];
  /** "database" = đọc từ Supabase; "mock" = chưa cấu hình Supabase, dùng dữ liệu giả. */
  source: "database" | "mock";
}

/** Lấy trường theo ngôn ngữ: tx(p, "name", "en") -> p.name_en (rỗng thì dùng tiếng Việt). */
export function tx<T extends object>(obj: T, field: string, locale: string): string {
  const o = obj as Record<string, unknown>;
  const v = o[`${field}_${locale}`];
  return (typeof v === "string" && v) || (o[`${field}_vi`] as string) || "";
}

export const visibleProducts = (cat: Catalog) => cat.products.filter((p) => p.status === "active");
export const getProduct = (cat: Catalog, slug: string) => cat.products.find((p) => p.slug === slug);
export const getProductById = (cat: Catalog, id: string) => cat.products.find((p) => p.id === id);
export const getCategory = (cat: Catalog, slug: string) => cat.categories.find((c) => c.slug === slug);
export const getCategoryById = (cat: Catalog, id: string) => cat.categories.find((c) => c.id === id);

export function totalStock(p: Product) {
  return p.variants.reduce((s, v) => s + (v.is_active ? v.stock : 0), 0);
}

/** Giá sau khuyến mãi (làm tròn đến nghìn đồng với khuyến mãi theo %). */
export function salePrice(p: Product, basePrice: number): number {
  const pr = p.promotion;
  if (!pr) return basePrice;
  const off = pr.discount_type === "percent" ? Math.round((basePrice * pr.value) / 100 / 1000) * 1000 : pr.value;
  return Math.max(0, basePrice - off);
}

export interface PriceInfo { price: number; compareAt: number | null; percent: number }

export function priceOfVariant(p: Product, v: ProductVariant): PriceInfo {
  const price = salePrice(p, v.price);
  const compareAt = price < v.price ? v.price : null;
  return { price, compareAt, percent: compareAt ? Math.round(((compareAt - price) / compareAt) * 100) : 0 };
}

/** Giá hiển thị trên thẻ: giá thấp nhất trong các biến thể còn bán. */
export function cardPrice(p: Product): PriceInfo & { from: boolean } {
  const active = p.variants.filter((v) => v.is_active);
  const infos = (active.length ? active : p.variants).map((v) => priceOfVariant(p, v));
  const min = infos.reduce((a, b) => (b.price < a.price ? b : a), infos[0] ?? { price: 0, compareAt: null, percent: 0 });
  const distinct = new Set(infos.map((i) => i.price)).size > 1;
  return { ...min, from: distinct };
}

export const isOnSale = (p: Product) => !!p.promotion;

export function variantLabel(p: Product, v: ProductVariant, locale: Loc = "vi"): string {
  return v.option_value_ids
    .map((vid) => {
      for (const o of p.options) {
        const val = o.values.find((x) => x.id === vid);
        if (val) return locale === "vi" ? val.value_vi : val.value_en || val.value_vi;
      }
      return "";
    })
    .filter(Boolean)
    .join(" / ");
}

/** Đánh giá vẫn là dữ liệu giả cho đến khi có đơn hàng thật (Bước 14). */
export function productReviews(productId: string) {
  return reviews.filter((r) => r.product_id === productId && !r.is_hidden);
}

export type SortKey = "popular" | "newest" | "best" | "price_asc" | "price_desc";

export interface ProductFilter {
  q?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  brands?: string[];
  minRating?: number;
  inStock?: boolean;
  onSale?: boolean;
  sort?: SortKey;
}

/** Bỏ dấu tiếng Việt để tìm "ao thun" ra "Áo thun". */
export function normalizeVi(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
}

export function searchProducts(cat: Catalog, f: ProductFilter): Product[] {
  let list = visibleProducts(cat);
  if (f.q) {
    const q = normalizeVi(f.q);
    list = list.filter((p) => normalizeVi(`${p.name_vi} ${p.name_en} ${p.brand}`).includes(q));
  }
  if (f.category) {
    const c = getCategory(cat, f.category);
    list = list.filter((p) => p.category_id === c?.id);
  }
  if (f.minPrice != null) list = list.filter((p) => cardPrice(p).price >= f.minPrice!);
  if (f.maxPrice != null) list = list.filter((p) => cardPrice(p).price <= f.maxPrice!);
  if (f.brands?.length) list = list.filter((p) => f.brands!.includes(p.brand));
  if (f.minRating) list = list.filter((p) => p.rating_avg >= f.minRating!);
  if (f.inStock) list = list.filter((p) => totalStock(p) > 0);
  if (f.onSale) list = list.filter(isOnSale);
  const sort = f.sort ?? "popular";
  const by: Record<SortKey, (a: Product, b: Product) => number> = {
    popular: (a, b) => b.rating_count * b.rating_avg - a.rating_count * a.rating_avg,
    newest: (a, b) => b.created_at.localeCompare(a.created_at),
    best: (a, b) => b.sold_count - a.sold_count,
    price_asc: (a, b) => cardPrice(a).price - cardPrice(b).price,
    price_desc: (a, b) => cardPrice(b).price - cardPrice(a).price,
  };
  return [...list].sort(by[sort]);
}

export function relatedProducts(cat: Catalog, p: Product, n = 5) {
  return visibleProducts(cat).filter((x) => x.category_id === p.category_id && x.id !== p.id).slice(0, n);
}

export function allBrands(cat: Catalog, categorySlug?: string) {
  const c = categorySlug ? getCategory(cat, categorySlug) : undefined;
  return [...new Set(visibleProducts(cat).filter((p) => !c || p.category_id === c.id).map((p) => p.brand))].sort();
}

export function findVariant(cat: Catalog, variantId: string) {
  for (const p of cat.products) {
    const v = p.variants.find((x) => x.id === variantId);
    if (v) return { product: p, variant: v };
  }
  return null;
}
