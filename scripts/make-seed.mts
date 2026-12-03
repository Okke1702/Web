// Tạo supabase/seed.sql từ dữ liệu giả trong src/mocks/ (chạy: npx tsx scripts/make-seed.mts)
// Dữ liệu mẫu và dữ liệu giả dùng CHUNG ID, nên giỏ hàng/yêu thích mẫu vẫn khớp sản phẩm.
import { writeFileSync } from "node:fs";
import {
  categories, coupons, products, promotions, provinces, shippingZones, storeSettings, wards,
} from "../src/mocks/data.ts";
import { uid } from "../src/mocks/uid.ts";

const q = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "number") return String(v);
  if (typeof v === "boolean") return v ? "true" : "false";
  return `'${String(v).replace(/'/g, "''")}'`;
};
const rows = (table: string, cols: string[], data: unknown[][], conflict = "do nothing") =>
  data.length
    ? `insert into public.${table} (${cols.join(", ")}) values\n${data.map((r) => `  (${r.map(q).join(", ")})`).join(",\n")}\non conflict ${conflict};\n`
    : "";

let sql = `-- =====================================================================
-- BƯỚC 3 — DỮ LIỆU MẪU (tạo tự động bằng scripts/make-seed.mts — đừng sửa tay)
-- Chạy SAU hai file trong supabase/migrations/. Chạy lại nhiều lần cũng không bị trùng.
-- Gồm: 34 tỉnh/thành (phường/xã MẪU), ${categories.length} danh mục, ${products.length} sản phẩm, khuyến mãi,
--      mã giảm giá, phí vận chuyển, cài đặt cửa hàng.
-- Chưa có: khách hàng, đơn hàng, đánh giá — sẽ thêm khi có đăng nhập thật (Bước 4).
-- =====================================================================
begin;

`;

sql += "-- Tỉnh/thành và phường/xã (phường/xã chỉ là MẪU, danh mục đầy đủ nhập sau)\n";
sql += rows("provinces", ["code", "name", "is_city", "sort_order"], provinces.map((p, i) => [p.code, p.name, p.is_city, i + 1]), "(code) do nothing");
sql += rows("wards", ["code", "province_code", "name"], wards.map((w) => [w.code, w.province_code, w.name]), "(code) do nothing");

sql += "\n-- Danh mục\n";
sql += rows("categories", ["id", "name_vi", "name_en", "slug", "icon", "sort_order", "is_active"],
  categories.map((c) => [c.id, c.name_vi, c.name_en, c.slug, c.icon, c.sort_order, c.is_active]), "(id) do nothing");

sql += "\n-- Sản phẩm\n";
sql += rows("products",
  ["id", "category_id", "name_vi", "name_en", "slug", "short_desc_vi", "short_desc_en", "description_vi", "description_en", "brand", "status", "sold_count", "rating_avg", "rating_count", "created_at"],
  products.map((p) => [p.id, p.category_id, p.name_vi, p.name_en, p.slug, p.short_desc_vi, p.short_desc_en, p.description_vi, p.description_en, p.brand, p.status, p.sold_count, p.rating_avg, p.rating_count, p.created_at]),
  "(id) do nothing");

sql += "\n-- Ảnh sản phẩm (tạm dùng ảnh minh họa trong public/mock/; sẽ chuyển sang Supabase Storage)\n";
sql += rows("product_images", ["id", "product_id", "url", "alt", "sort_order"],
  products.flatMap((p) => p.images.map((u, i) => [uid(`${p.id}-img-${i}`), p.id, u, p.name_vi, i])), "(id) do nothing");

sql += "\n-- Thông số kỹ thuật\n";
sql += rows("product_specs", ["id", "product_id", "name_vi", "name_en", "value_vi", "value_en", "sort_order"],
  products.flatMap((p) => p.specs.map((s, i) => [uid(`${p.id}-spec-${i}`), p.id, s.name_vi, s.name_en, s.value_vi, s.value_en, i])), "(id) do nothing");

sql += "\n-- Lựa chọn và giá trị lựa chọn\n";
sql += rows("product_options", ["id", "product_id", "name_vi", "name_en", "sort_order"],
  products.flatMap((p) => p.options.map((o, i) => [o.id, p.id, o.name_vi, o.name_en, i])), "(id) do nothing");
sql += rows("product_option_values", ["id", "option_id", "value_vi", "value_en", "sort_order"],
  products.flatMap((p) => p.options.flatMap((o) => o.values.map((v, i) => [v.id, o.id, v.value_vi, v.value_en, i]))), "(id) do nothing");

sql += "\n-- Phân loại (giá, tồn kho)\n";
sql += rows("product_variants", ["id", "product_id", "sku", "price", "stock", "low_stock_threshold", "weight_grams", "is_active", "sort_order"],
  products.flatMap((p) => p.variants.map((v, i) => [v.id, p.id, v.sku, v.price, v.stock, v.low_stock_threshold, v.weight_grams, v.is_active, i])), "(id) do nothing");
sql += rows("variant_option_values", ["variant_id", "option_value_id"],
  products.flatMap((p) => p.variants.flatMap((v) => v.option_value_ids.map((ov) => [v.id, ov]))), "do nothing");

sql += "\n-- Chương trình giá khuyến mãi\n";
sql += rows("promotions", ["id", "name", "discount_type", "value", "starts_at", "ends_at", "is_active"],
  promotions.map((p) => [p.id, p.name, p.discount_type, p.value, p.starts_at, p.ends_at, p.is_active]), "(id) do nothing");
sql += `delete from public.promotion_targets where promotion_id in (${promotions.map((p) => q(p.id)).join(", ")});\n`;
sql += rows("promotion_targets", ["promotion_id", "product_id", "category_id"],
  promotions.flatMap((p) => [...p.product_ids.map((id) => [p.id, id, null]), ...p.category_ids.map((id) => [p.id, null, id])]), "do nothing");

sql += "\n-- Mã giảm giá\n";
sql += rows("coupons", ["id", "code", "type", "value", "max_discount", "min_order_amount", "starts_at", "ends_at", "usage_limit", "used_count", "is_active", "description_vi", "description_en"],
  coupons.map((c) => [c.id, c.code, c.type, c.value, c.max_discount, c.min_order_amount, c.starts_at, c.ends_at, c.usage_limit, c.used_count, c.is_active, c.description_vi, c.description_en]),
  "(id) do nothing");

sql += "\n-- Phí vận chuyển theo vùng\n";
sql += rows("shipping_zones", ["id", "name_vi", "name_en", "fee", "sort_order"], shippingZones.map((z, i) => [z.id, z.name_vi, z.name_en, z.fee, i + 1]), "(id) do nothing");
sql += rows("shipping_zone_provinces", ["zone_id", "province_code"], shippingZones.flatMap((z) => z.province_codes.map((c) => [z.id, c])), "(province_code) do nothing");

sql += "\n-- Cài đặt cửa hàng (is_public = khách xem được)\n";
const pub = new Set(["store_name", "hotline", "email", "address", "bank_name", "bank_bin", "bank_account", "bank_holder", "free_ship_threshold", "payment_hours", "return_days"]);
sql += Object.entries(storeSettings)
  .map(([k, v]) => `insert into public.store_settings (key, value, is_public) values (${q(k)}, ${q(JSON.stringify(v))}::jsonb, ${pub.has(k)}) on conflict (key) do nothing;`)
  .join("\n") + "\n";

sql += "\ncommit;\n";
writeFileSync("supabase/seed.sql", sql);
console.log(`Đã tạo supabase/seed.sql (${(sql.length / 1024).toFixed(0)} KB)`);
