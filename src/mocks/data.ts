/**
 * DỮ LIỆU GIẢ cho giai đoạn dựng giao diện (Bước 2B).
 * Ngày "hôm nay" của dữ liệu giả: 03/12/2026.
 * Sẽ được thay bằng dữ liệu Supabase ở các bước sau.
 */
import type {
  Address, AppNotification, Category, Coupon, InventoryMovement, Order, OrderItem, OrderStatus,
  PaymentMethod, PaymentStatus, Product, ProductOption, ProductVariant, Profile, Promotion, Province,
  Review, ShippingZone, Ward,
} from "./types";
import { SEED_PRODUCTS } from "./seed-products";
import { uid } from "./uid";

/** ID cố định: dùng chung giữa dữ liệu giả và supabase/seed.sql */
export const catId = (slug: string) => uid(`cat-${slug}`);
export const prdKey = (n: number) => `prd-${String(n).padStart(3, "0")}`;
export const prdId = (n: number) => uid(prdKey(n));

export const MOCK_NOW = "2026-12-03T10:00:00+07:00";
const NOW = new Date(MOCK_NOW).getTime();
const DAY = 86400000;
const iso = (t: number) => new Date(t).toISOString();

// Bộ sinh số ngẫu nhiên cố định để dữ liệu giống nhau mỗi lần chạy
let seed = 20261203;
function rand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}
const pick = <T,>(a: readonly T[]) => a[Math.floor(rand() * a.length)];
const int = (min: number, max: number) => Math.floor(rand() * (max - min + 1)) + min;

// ---------------------------------------------------------------------------
// Đơn vị hành chính: 34 tỉnh/thành (từ 01/07/2025), địa chỉ 2 cấp.
// Phường/xã ở đây chỉ là VÀI MẪU cho mỗi tỉnh — danh mục đầy đủ sẽ nhập ở Bước 3.
// ---------------------------------------------------------------------------
const PROVINCE_NAMES: [string, boolean][] = [
  ["Hà Nội", true], ["Huế", true], ["Hải Phòng", true], ["Đà Nẵng", true], ["TP. Hồ Chí Minh", true], ["Cần Thơ", true],
  ["Tuyên Quang", false], ["Cao Bằng", false], ["Lai Châu", false], ["Lào Cai", false], ["Thái Nguyên", false],
  ["Điện Biên", false], ["Lạng Sơn", false], ["Sơn La", false], ["Phú Thọ", false], ["Bắc Ninh", false],
  ["Quảng Ninh", false], ["Hưng Yên", false], ["Ninh Bình", false], ["Thanh Hóa", false], ["Nghệ An", false],
  ["Hà Tĩnh", false], ["Quảng Trị", false], ["Quảng Ngãi", false], ["Gia Lai", false], ["Khánh Hòa", false],
  ["Lâm Đồng", false], ["Đắk Lắk", false], ["Đồng Nai", false], ["Tây Ninh", false], ["Vĩnh Long", false],
  ["Đồng Tháp", false], ["Cà Mau", false], ["An Giang", false],
];
export const provinces: Province[] = PROVINCE_NAMES.map(([name, is_city], i) => ({
  code: `P${String(i + 1).padStart(2, "0")}`,
  name,
  is_city,
}));
const provinceCode = (name: string) => provinces.find((p) => p.name === name)!.code;

const KNOWN_WARDS: Record<string, string[]> = {
  "Hà Nội": ["Phường Hoàn Kiếm", "Phường Ba Đình", "Phường Cầu Giấy", "Phường Đống Đa", "Phường Tây Hồ"],
  "TP. Hồ Chí Minh": ["Phường Sài Gòn", "Phường Bến Thành", "Phường Tân Định", "Phường Bình Thạnh", "Phường Thủ Đức"],
  "Đà Nẵng": ["Phường Hải Châu", "Phường Thanh Khê", "Phường Sơn Trà"],
  "Cần Thơ": ["Phường Ninh Kiều", "Phường Cái Khế"],
  "Hải Phòng": ["Phường Hồng Bàng", "Phường Lê Chân"],
  "Huế": ["Phường Thuận Hóa", "Phường Phú Xuân"],
};
export const wards: Ward[] = provinces.flatMap((p) => {
  const names = KNOWN_WARDS[p.name] ?? [p.is_city ? "Phường Trung Tâm" : "Phường Trung Tâm", "Xã Mẫu 1", "Xã Mẫu 2"];
  return names.map((name, i) => ({ code: `${p.code}-W${i + 1}`, province_code: p.code, name }));
});
const wardCode = (prov: string, wardName: string) =>
  wards.find((w) => w.province_code === provinceCode(prov) && w.name === wardName)!.code;

// ---------------------------------------------------------------------------
// Danh mục
// ---------------------------------------------------------------------------
export const categories: Category[] = [
  ["thoi-trang", "Thời trang", "Fashion", "Shirt"],
  ["giay-dep", "Giày dép & Phụ kiện", "Shoes & Accessories", "Footprints"],
  ["gia-dung", "Gia dụng", "Home & Kitchen", "CookingPot"],
  ["me-be", "Mẹ & Bé", "Mother & Baby", "Baby"],
  ["thuc-pham", "Thực phẩm khô", "Pantry", "Coffee"],
  ["dien-tu", "Điện tử nhỏ", "Gadgets", "Headphones"],
  ["lam-dep", "Làm đẹp", "Beauty", "Flower2"],
  ["the-thao", "Thể thao & Dã ngoại", "Sports & Outdoors", "Dumbbell"],
].map(([slug, vi, en, icon], i) => ({
  id: catId(slug),
  parent_id: null,
  name_vi: vi,
  name_en: en,
  slug,
  icon,
  sort_order: i + 1,
  is_active: true,
}));

// ---------------------------------------------------------------------------
// Sản phẩm + biến thể
// ---------------------------------------------------------------------------
function cartesian<T>(lists: T[][]): T[][] {
  return lists.reduce<T[][]>((acc, list) => acc.flatMap((a) => list.map((x) => [...a, x])), [[]]);
}

export const products: Product[] = SEED_PRODUCTS.map((s, pi) => {
  const key = prdKey(pi + 1);
  const id = uid(key);
  const options: ProductOption[] = s.options.map((o, oi) => ({
    id: uid(`${key}-o${oi + 1}`),
    name_vi: o.vi,
    name_en: o.en,
    values: o.values.map((v, vi) => ({ id: uid(`${key}-o${oi + 1}-v${vi + 1}`), value_vi: v[0], value_en: v[1] })),
  }));
  const combos = options.length ? cartesian(options.map((o) => o.values.map((v, vi) => ({ v, delta: s.options[options.indexOf(o)].values[vi][2] ?? 0 })))) : [[]];
  const variants: ProductVariant[] = combos.map((combo, ci) => {
    // Tồn kho: đa số còn nhiều, vài biến thể sắp hết, vài biến thể hết hàng
    const r = rand();
    const stock = r < 0.08 ? 0 : r < 0.2 ? int(1, 4) : int(8, 120);
    return {
      id: uid(`${key}-v${ci + 1}`),
      product_id: id,
      sku: `${s.key.split("-").map((w) => w[0]).join("").toUpperCase().slice(0, 5)}-${String(ci + 1).padStart(2, "0")}`,
      option_value_ids: combo.map((c) => c.v.id),
      price: s.price + combo.reduce((sum, c) => sum + c.delta, 0),
      stock,
      low_stock_threshold: 5,
      weight_grams: int(150, 2500),
      is_active: true,
    };
  });
  // Đảm bảo có ví dụ rõ ràng: 1 sản phẩm hết sạch hàng, 1 sản phẩm sắp hết
  if (s.key === "kinh-mat-phan-cuc") variants.forEach((v) => (v.stock = 0));
  if (s.key === "dong-ho-day-da-nam") variants.forEach((v, i) => (v.stock = i === 0 ? 2 : 3));
  if (s.key === "ao-thun-cotton-co-tron") { variants[0].stock = 0; variants[1].stock = 3; }

  const desc_vi = `${s.short_vi}\n\n${s.vi} của ${s.brand} được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.\n\nHướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.`;
  const desc_en = `${s.short_en}\n\nThe ${s.en.toLowerCase()} by ${s.brand} is picked for everyday use. Every item is checked before packing and ships with a sales receipt.\n\nCare: keep in a cool, dry place away from direct sunlight.`;
  return {
    id,
    category_id: catId(s.cat),
    name_vi: s.vi,
    name_en: s.en,
    slug: s.key,
    short_desc_vi: s.short_vi,
    short_desc_en: s.short_en,
    description_vi: desc_vi,
    description_en: desc_en,
    brand: s.brand,
    status: s.status ?? "active",
    images: [1, 2, 3].map((n) => `/mock/products/${s.key}-${n}.svg`),
    options,
    variants,
    specs: s.specs.map(([nv, ne, vv, ve]) => ({ name_vi: nv, name_en: ne, value_vi: vv, value_en: ve })),
    sold_count: s.sold,
    rating_avg: s.rating,
    rating_count: s.sold ? Math.max(3, Math.round(s.sold / 9)) : 0,
    created_at: iso(NOW - (pi % 7 === 0 ? int(1, 6) : int(10, 200)) * DAY),
  };
});

// ---------------------------------------------------------------------------
// Khuyến mãi (giá khuyến mãi có thời hạn) & mã giảm giá
// ---------------------------------------------------------------------------
export const promotions: Promotion[] = [
  {
    id: uid("promo-1"), name: "Sale cuối năm – Thời trang giảm 20%", discount_type: "percent", value: 20,
    starts_at: "2026-12-01T00:00:00+07:00", ends_at: "2026-12-31T23:59:00+07:00", is_active: true,
    product_ids: [], category_ids: [catId("thoi-trang")],
  },
  {
    id: uid("promo-2"), name: "Giá sốc đồ gia dụng & điện tử", discount_type: "fixed", value: 50000,
    starts_at: "2026-11-25T00:00:00+07:00", ends_at: "2026-12-10T23:59:00+07:00", is_active: true,
    product_ids: [11, 12, 14, 26, 27].map(prdId), category_ids: [],
  },
  {
    id: uid("promo-3"), name: "Tết Bính Ngọ – Thực phẩm khô", discount_type: "percent", value: 15,
    starts_at: "2027-01-20T00:00:00+07:00", ends_at: "2027-02-10T23:59:00+07:00", is_active: true,
    product_ids: [], category_ids: [catId("thuc-pham")],
  },
];

export const coupons: Coupon[] = [
  { id: uid("cp-1"), code: "CHAOBAN", type: "fixed", value: 30000, max_discount: null, min_order_amount: 200000, starts_at: "2026-01-01T00:00:00+07:00", ends_at: "2026-12-31T23:59:00+07:00", usage_limit: null, used_count: 412, is_active: true, description_vi: "Giảm 30.000đ cho đơn từ 200.000đ", description_en: "30,000₫ off orders from 200,000₫" },
  { id: uid("cp-2"), code: "GIAM10", type: "percent", value: 10, max_discount: 50000, min_order_amount: 300000, starts_at: "2026-12-01T00:00:00+07:00", ends_at: "2026-12-15T23:59:00+07:00", usage_limit: 500, used_count: 188, is_active: true, description_vi: "Giảm 10% tối đa 50.000đ cho đơn từ 300.000đ", description_en: "10% off (max 50,000₫) on orders from 300,000₫" },
  { id: uid("cp-3"), code: "FREESHIP", type: "free_shipping", value: 0, max_discount: null, min_order_amount: 150000, starts_at: "2026-11-01T00:00:00+07:00", ends_at: "2026-12-31T23:59:00+07:00", usage_limit: 1000, used_count: 640, is_active: true, description_vi: "Miễn phí vận chuyển cho đơn từ 150.000đ", description_en: "Free shipping on orders from 150,000₫" },
  { id: uid("cp-4"), code: "BLACKFRIDAY", type: "percent", value: 25, max_discount: 100000, min_order_amount: 500000, starts_at: "2026-11-27T00:00:00+07:00", ends_at: "2026-11-30T23:59:00+07:00", usage_limit: 300, used_count: 300, is_active: false, description_vi: "Đã kết thúc", description_en: "Ended" },
  { id: uid("cp-5"), code: "TET2027", type: "fixed", value: 50000, max_discount: null, min_order_amount: 400000, starts_at: "2027-01-15T00:00:00+07:00", ends_at: "2027-02-15T23:59:00+07:00", usage_limit: 800, used_count: 0, is_active: true, description_vi: "Sắp diễn ra", description_en: "Upcoming" },
];

// ---------------------------------------------------------------------------
// Phí vận chuyển theo vùng
// ---------------------------------------------------------------------------
const zoneOf = (names: string[]) => names.map(provinceCode);
export const shippingZones: ShippingZone[] = [
  { id: uid("zone-1"), name_vi: "Nội thành TP. Hồ Chí Minh", name_en: "Ho Chi Minh City", fee: 20000, province_codes: zoneOf(["TP. Hồ Chí Minh"]) },
  { id: uid("zone-2"), name_vi: "Miền Nam lân cận", name_en: "Southern provinces", fee: 30000, province_codes: zoneOf(["Đồng Nai", "Tây Ninh", "Vĩnh Long", "Đồng Tháp", "Cần Thơ", "An Giang", "Cà Mau", "Lâm Đồng"]) },
  { id: uid("zone-3"), name_vi: "Miền Trung & Tây Nguyên", name_en: "Central & Highlands", fee: 35000, province_codes: zoneOf(["Đà Nẵng", "Huế", "Quảng Trị", "Quảng Ngãi", "Gia Lai", "Khánh Hòa", "Đắk Lắk", "Hà Tĩnh", "Nghệ An", "Thanh Hóa"]) },
  { id: uid("zone-4"), name_vi: "Miền Bắc & các tỉnh còn lại", name_en: "North & other provinces", fee: 40000, province_codes: provinces.map((p) => p.code).filter((c) => !["TP. Hồ Chí Minh", "Đồng Nai", "Tây Ninh", "Vĩnh Long", "Đồng Tháp", "Cần Thơ", "An Giang", "Cà Mau", "Lâm Đồng", "Đà Nẵng", "Huế", "Quảng Trị", "Quảng Ngãi", "Gia Lai", "Khánh Hòa", "Đắk Lắk", "Hà Tĩnh", "Nghệ An", "Thanh Hóa"].map(provinceCode).includes(c)) },
];

// ---------------------------------------------------------------------------
// Người dùng: 10 khách hàng + 2 nhân viên + 1 quản trị viên
// ---------------------------------------------------------------------------
const AVATAR = ["#2563eb", "#16a34a", "#db2777", "#ea580c", "#7c3aed", "#0891b2", "#ca8a04", "#4f46e5", "#059669", "#dc2626"];
type C = [string, string, string, string, string, string, number];
const CUSTOMERS: C[] = [
  ["Nguyễn Thị Mai Anh", "maianh.nguyen@gmail.com", "0912345678", "TP. Hồ Chí Minh", "Phường Tân Định", "45 Trần Quang Khải", 320],
  ["Trần Quốc Bảo", "quocbao.tran@gmail.com", "0987654321", "Hà Nội", "Phường Cầu Giấy", "12 ngõ 68 Xuân Thủy", 290],
  ["Lê Hoàng Yến", "hoangyen.le@yahoo.com", "0935112233", "Đà Nẵng", "Phường Hải Châu", "88 Bạch Đằng", 210],
  ["Phạm Minh Tuấn", "minhtuan.pham@gmail.com", "0903998877", "TP. Hồ Chí Minh", "Phường Bình Thạnh", "201/5 Xô Viết Nghệ Tĩnh", 180],
  ["Võ Thị Thu Hà", "thuha.vo@gmail.com", "0978223344", "Cần Thơ", "Phường Ninh Kiều", "17 Hai Bà Trưng", 150],
  ["Đặng Gia Huy", "giahuy.dang@outlook.com", "0388776655", "Hải Phòng", "Phường Lê Chân", "9 Tô Hiệu", 96],
  ["Bùi Ngọc Lan", "ngoclan.bui@gmail.com", "0326554433", "Huế", "Phường Phú Xuân", "34 Lê Lợi", 60],
  ["Hoàng Văn Nam", "vannam.hoang@gmail.com", "0868112299", "Hà Nội", "Phường Đống Đa", "56 Thái Hà", 21],
  ["Đỗ Khánh Linh", "khanhlinh.do@gmail.com", "0794556677", "Lâm Đồng", "Phường Trung Tâm", "22 Phan Đình Phùng", 5],
  ["Ngô Thanh Phong", "thanhphong.ngo@gmail.com", "0359887766", "Đồng Nai", "Phường Trung Tâm", "130 Võ Thị Sáu", 2],
];
export const customers: Profile[] = CUSTOMERS.map(([name, email, phone, , , , days], i) => ({
  id: `cus-${String(i + 1).padStart(2, "0")}`,
  full_name: name,
  email,
  phone,
  role: "customer",
  is_locked: i === 9, // 1 khách bị khóa để minh họa
  created_at: iso(NOW - days * DAY),
  avatar_color: AVATAR[i],
}));

export const staffMembers: Profile[] = [
  { id: "adm-01", full_name: "Phan Thanh Tâm", email: "tam.chucuahang@gmail.com", phone: "0901000111", role: "admin", is_locked: false, created_at: iso(NOW - 400 * DAY), avatar_color: "#0f172a" },
  { id: "stf-01", full_name: "Lý Thị Hồng", email: "hong.nhanvien@gmail.com", phone: "0902000222", role: "staff", is_locked: false, created_at: iso(NOW - 200 * DAY), avatar_color: "#be185d" },
  { id: "stf-02", full_name: "Trương Văn Đức", email: "duc.kho@gmail.com", phone: "0903000333", role: "staff", is_locked: false, created_at: iso(NOW - 90 * DAY), avatar_color: "#0369a1" },
];

export const addresses: Address[] = CUSTOMERS.flatMap(([name, , phone, prov, ward, street], i) => {
  const uid = customers[i].id;
  const list: Address[] = [
    { id: `addr-${i + 1}-1`, user_id: uid, recipient_name: name, phone, province_code: provinceCode(prov), ward_code: wardCode(prov, ward), street, is_default: true },
  ];
  if (i % 3 === 0) {
    list.push({ id: `addr-${i + 1}-2`, user_id: uid, recipient_name: `${name} (công ty)`, phone, province_code: provinceCode("TP. Hồ Chí Minh"), ward_code: wardCode("TP. Hồ Chí Minh", "Phường Sài Gòn"), street: "Tầng 8, 72 Lê Thánh Tôn", is_default: false });
  }
  return list;
});

// ---------------------------------------------------------------------------
// Giá bán hiện tại (áp khuyến mãi đang chạy) — logic thật nằm ở src/features/pricing.ts
// ---------------------------------------------------------------------------
export function activePromotionFor(p: Product, at = NOW): Promotion | null {
  return (
    promotions.find(
      (pr) =>
        pr.is_active &&
        new Date(pr.starts_at).getTime() <= at &&
        new Date(pr.ends_at).getTime() >= at &&
        (pr.product_ids.includes(p.id) || pr.category_ids.includes(p.category_id)),
    ) ?? null
  );
}
export function salePrice(p: Product, basePrice: number): number {
  const pr = activePromotionFor(p);
  if (!pr) return basePrice;
  const off = pr.discount_type === "percent" ? Math.round((basePrice * pr.value) / 100 / 1000) * 1000 : pr.value;
  return Math.max(0, basePrice - off);
}

export function variantLabel(p: Product, v: ProductVariant, locale: "vi" | "en" = "vi"): string {
  return v.option_value_ids
    .map((vid) => {
      for (const o of p.options) {
        const val = o.values.find((x) => x.id === vid);
        if (val) return locale === "vi" ? val.value_vi : val.value_en;
      }
      return "";
    })
    .join(" / ");
}

// ---------------------------------------------------------------------------
// Đơn hàng: ~30 đơn trong 30 ngày qua, trải đủ 7 trạng thái
// ---------------------------------------------------------------------------
const FLOW: OrderStatus[] = ["pending", "confirmed", "packing", "shipping", "delivered"];
const STATUS_PLAN: OrderStatus[] = [
  "pending", "pending", "pending", "confirmed", "confirmed", "packing", "packing", "shipping", "shipping", "shipping",
  "delivered", "delivered", "delivered", "delivered", "delivered", "delivered", "delivered", "delivered", "delivered",
  "delivered", "delivered", "delivered", "delivered", "cancelled", "cancelled", "cancelled", "returned", "delivered",
  "pending", "delivered",
];
const GUESTS = [
  ["Trịnh Thị Kim Oanh", "0917223344", "Khánh Hòa", "Phường Trung Tâm", "15 Trần Phú"],
  ["Lâm Chí Thanh", "0909887123", "TP. Hồ Chí Minh", "Phường Thủ Đức", "48 Võ Văn Ngân"],
  ["Mai Xuân Trường", "0383112456", "Nghệ An", "Phường Trung Tâm", "7 Lê Hồng Phong"],
  ["Châu Ngọc Hân", "0765443322", "An Giang", "Xã Mẫu 1", "Ấp Hòa Long"],
];
const activeProducts = products.filter((p) => p.status === "active");
const CANCEL_REASONS = ["Khách đặt nhầm sản phẩm", "Quá hạn chuyển khoản 24 giờ", "Khách không nghe máy khi giao"];
const CARRIERS = ["Giao Hàng Nhanh", "Giao Hàng Tiết Kiệm", "Viettel Post"];

function shippingFeeFor(provCode: string) {
  return shippingZones.find((z) => z.province_codes.includes(provCode))?.fee ?? 40000;
}

export const orders: Order[] = STATUS_PLAN.map((status, i) => {
  const daysAgo = status === "pending" ? rand() * 1.5 : status === "confirmed" || status === "packing" ? 1 + rand() * 2 : status === "shipping" ? 2 + rand() * 3 : 4 + rand() * 26;
  const created = NOW - daysAgo * DAY;
  const guest = i % 7 === 3;
  const ci = i % 10 === 9 ? int(0, 8) : i % 10; // khách bị khóa không đặt đơn mới
  const cust = customers[ci];
  const addr = addresses.find((a) => a.user_id === cust.id && a.is_default)!;
  const g = GUESTS[i % GUESTS.length];

  const n = int(1, 3);
  const items: OrderItem[] = [];
  for (let k = 0; k < n; k++) {
    const p = pick(activeProducts);
    const v = pick(p.variants);
    const qty = rand() < 0.75 ? 1 : 2;
    const unit = salePrice(p, v.price);
    if (items.some((it) => it.variant_id === v.id)) continue;
    items.push({
      id: `oi-${i + 1}-${k + 1}`, variant_id: v.id, product_id: p.id, product_name: p.name_vi,
      variant_label: variantLabel(p, v), sku: v.sku, image: p.images[0], unit_price: unit, quantity: qty, line_total: unit * qty,
    });
  }
  const subtotal = items.reduce((s, it) => s + it.line_total, 0);
  const prov = guest ? provinceCode(g[2]) : addr.province_code;
  let shipping = subtotal >= 500000 ? 0 : shippingFeeFor(prov);
  let discount = 0;
  let coupon: string | null = null;
  if (i % 5 === 1 && subtotal >= 200000) { coupon = "CHAOBAN"; discount = 30000; }
  else if (i % 6 === 2 && subtotal >= 150000 && shipping > 0) { coupon = "FREESHIP"; discount = shipping; }
  const total = subtotal - discount + shipping;
  if (coupon === "FREESHIP") { shipping = shipping; }

  const method: PaymentMethod = i % 3 === 0 ? "bank_transfer" : "cod";
  let payment: PaymentStatus = "unpaid";
  if (method === "bank_transfer" && status !== "pending") payment = "paid";
  if (method === "cod" && status === "delivered") payment = "paid";
  if (status === "cancelled" && method === "bank_transfer") payment = i === 24 ? "refund_pending" : "unpaid";
  if (status === "returned") payment = method === "cod" ? "refunded" : "refunded";

  const steps = status === "cancelled" ? ["pending", ...(i === 25 ? ["confirmed"] : []), "cancelled"] : status === "returned" ? [...FLOW, "returned"] : FLOW.slice(0, FLOW.indexOf(status) + 1);
  const span = Math.min(daysAgo, 4) * DAY;
  const history = (steps as OrderStatus[]).map((s, k) => ({
    to_status: s,
    at: iso(created + (k === 0 ? 0 : (span * k) / steps.length)),
    by: k === 0 ? (guest ? "Khách vãng lai" : cust.full_name) : pick(["Lý Thị Hồng", "Trương Văn Đức"]),
    note: s === "cancelled" ? CANCEL_REASONS[i % 3] : s === "shipping" ? "Đã bàn giao cho đơn vị vận chuyển" : undefined,
  }));

  const code = `DH${new Date(created).toISOString().slice(2, 10).replace(/-/g, "")}${String(i + 1).padStart(3, "0")}`;
  return {
    id: `ord-${String(i + 1).padStart(3, "0")}`,
    code,
    user_id: guest ? null : cust.id,
    customer_name: guest ? g[0] : addr.recipient_name,
    phone: guest ? g[1] : addr.phone,
    email: guest ? "" : cust.email,
    province_code: prov,
    ward_code: guest ? wardCode(g[2], g[3]) : addr.ward_code,
    street: guest ? g[4] : addr.street,
    items,
    subtotal,
    discount_amount: discount,
    shipping_fee: shipping,
    total,
    coupon_code: coupon,
    payment_method: method,
    payment_status: payment,
    status,
    payment_deadline: method === "bank_transfer" ? iso(created + DAY) : null,
    tracking_code: ["shipping", "delivered", "returned"].includes(status) ? `GHN${int(100000000, 999999999)}` : null,
    carrier_name: ["shipping", "delivered", "returned"].includes(status) ? pick(CARRIERS) : null,
    note: i % 4 === 0 ? "Giao giờ hành chính giúp mình" : "",
    cancel_reason: status === "cancelled" ? CANCEL_REASONS[i % 3] : null,
    history,
    created_at: iso(created),
  };
}).sort((a, b) => b.created_at.localeCompare(a.created_at));

// ---------------------------------------------------------------------------
// Đánh giá: từ các món đã giao
// ---------------------------------------------------------------------------
const REVIEW_TEXT: Record<number, string[]> = {
  5: [
    "Hàng đúng mô tả, đóng gói cẩn thận, giao nhanh hơn dự kiến. Sẽ ủng hộ shop tiếp!",
    "Chất lượng vượt mong đợi so với giá tiền. Shop tư vấn nhiệt tình.",
    "Mua lần thứ hai rồi, vẫn ưng như lần đầu. 10 điểm.",
    "Màu y hình, chất liệu tốt. Cả nhà đều thích.",
    "Giao hàng nhanh, có hóa đơn kèm theo, rất yên tâm.",
  ],
  4: [
    "Sản phẩm tốt, chỉ có hộp hơi móp nhẹ khi giao. Vẫn cho 4 sao.",
    "Dùng ổn, đáng tiền. Mong shop có thêm nhiều màu hơn.",
    "Hàng đẹp nhưng giao hơi lâu một chút do cuối tuần.",
  ],
  3: ["Tạm được, size hơi rộng so với bảng size. Shop nên ghi rõ hơn."],
  2: ["Sản phẩm không giống ảnh lắm, màu nhạt hơn."],
};
const deliveredItems = orders.filter((o) => o.status === "delivered" && o.user_id).flatMap((o) => o.items.map((it) => ({ o, it })));
export const reviews: Review[] = deliveredItems.slice(0, 30).map(({ o, it }, i) => {
  const rating = i % 11 === 7 ? 3 : i % 13 === 5 ? 2 : i % 4 === 1 ? 4 : 5;
  return {
    id: `rv-${String(i + 1).padStart(3, "0")}`,
    product_id: it.product_id,
    user_id: o.user_id!,
    rating,
    content: pick(REVIEW_TEXT[rating]),
    images: i % 4 === 0 ? [products.find((p) => p.id === it.product_id)!.images[i % 2 === 0 ? 1 : 2]] : [],
    is_hidden: i === 12,
    staff_reply: i % 5 === 0 ? "Cảm ơn anh/chị đã tin tưởng ủng hộ shop ạ! Hẹn gặp lại anh/chị ở đơn sau." : rating <= 3 ? "Shop xin lỗi vì trải nghiệm chưa tốt, nhân viên sẽ liên hệ để hỗ trợ đổi hàng cho mình ạ." : null,
    variant_label: it.variant_label,
    created_at: iso(new Date(o.created_at).getTime() + 4 * DAY),
  };
});

// ---------------------------------------------------------------------------
// Thông báo
// ---------------------------------------------------------------------------
const STATUS_VI: Record<OrderStatus, string> = { pending: "Chờ xác nhận", confirmed: "Đã xác nhận", packing: "Đang đóng gói", shipping: "Đang giao", delivered: "Đã giao", cancelled: "Đã hủy", returned: "Trả hàng/Hoàn tiền" };
const STATUS_EN: Record<OrderStatus, string> = { pending: "Pending", confirmed: "Confirmed", packing: "Packing", shipping: "Shipping", delivered: "Delivered", cancelled: "Cancelled", returned: "Returned" };
export const notifications: AppNotification[] = [
  ...orders.filter((o) => o.user_id).slice(0, 18).map((o, i) => ({
    id: `nt-${i + 1}`,
    user_id: o.user_id!,
    type: "order" as const,
    title_vi: `Đơn ${o.code}: ${STATUS_VI[o.status]}`,
    title_en: `Order ${o.code}: ${STATUS_EN[o.status]}`,
    body_vi: o.status === "shipping" ? `Đơn đang được ${o.carrier_name} giao đến bạn.` : o.status === "delivered" ? "Đơn đã giao thành công. Hãy đánh giá sản phẩm nhé!" : "Trạng thái đơn hàng vừa được cập nhật.",
    body_en: o.status === "shipping" ? `Your order is on its way with ${o.carrier_name}.` : o.status === "delivered" ? "Delivered. Tell us what you think!" : "Your order status has been updated.",
    link: `/tai-khoan/don-hang/${o.code}`,
    is_read: i > 3,
    created_at: o.history[o.history.length - 1].at,
  })),
  ...customers.map((c, i) => ({
    id: `nt-promo-${i + 1}`,
    user_id: c.id,
    type: "promo" as const,
    title_vi: "Sale cuối năm: Thời trang giảm 20%",
    title_en: "Year-end sale: 20% off fashion",
    body_vi: "Áp dụng đến hết 31/12. Nhập thêm mã FREESHIP để miễn phí vận chuyển.",
    body_en: "Until 31 Dec. Add code FREESHIP for free delivery.",
    link: "/danh-muc/thoi-trang",
    is_read: i % 2 === 0,
    created_at: "2026-12-01T08:00:00+07:00",
  })),
];

export const staffNotifications: AppNotification[] = [
  ...orders.filter((o) => o.status === "pending").map((o, i) => ({
    id: `snt-${i + 1}`, user_id: "staff", type: "order" as const,
    title_vi: `Đơn mới ${o.code}`, title_en: `New order ${o.code}`,
    body_vi: `${o.customer_name} vừa đặt ${o.items.length} sản phẩm.`, body_en: `${o.customer_name} placed an order for ${o.items.length} item(s).`,
    link: `/admin/don-hang/${o.code}`, is_read: false, created_at: o.created_at,
  })),
  ...products.flatMap((p) => p.variants.filter((v) => v.stock > 0 && v.stock <= v.low_stock_threshold).slice(0, 1).map((v) => ({
    id: `snt-stock-${v.id}`, user_id: "staff", type: "stock" as const,
    title_vi: `Sắp hết hàng: ${p.name_vi}`, title_en: `Low stock: ${p.name_en}`,
    body_vi: `${variantLabel(p, v) || "Mặc định"} chỉ còn ${v.stock}.`, body_en: `${variantLabel(p, v, "en") || "Default"} has ${v.stock} left.`,
    link: "/admin/ton-kho", is_read: true, created_at: iso(NOW - 6 * 3600000),
  }))).slice(0, 6),
];

// ---------------------------------------------------------------------------
// Lịch sử kho (mẫu)
// ---------------------------------------------------------------------------
export const inventoryMovements: InventoryMovement[] = products.slice(0, 12).flatMap((p, i) => [
  { id: `mv-${i}-1`, variant_id: p.variants[0].id, change: 50, reason: "import" as const, note: "Nhập hàng đầu tháng", by: "Trương Văn Đức", created_at: iso(NOW - 30 * DAY) },
  { id: `mv-${i}-2`, variant_id: p.variants[0].id, change: -int(1, 3), reason: "order" as const, note: orders[i % orders.length].code, by: "Hệ thống", created_at: iso(NOW - int(1, 20) * DAY) },
  ...(i % 3 === 0 ? [{ id: `mv-${i}-3`, variant_id: p.variants[0].id, change: -1, reason: "adjust" as const, note: "Hàng lỗi bao bì, loại bỏ", by: "Lý Thị Hồng", created_at: iso(NOW - 3 * DAY) }] : []),
]);

// ---------------------------------------------------------------------------
// Cài đặt cửa hàng
// ---------------------------------------------------------------------------
export const storeSettings = {
  store_name: "Nhà Sắm",
  hotline: "1900 6868",
  email: "hotro@nhasam.vn",
  address: "72 Lê Thánh Tôn, Phường Sài Gòn, TP. Hồ Chí Minh",
  bank_name: "Vietcombank",
  bank_bin: "970436",
  bank_account: "0123456789",
  bank_holder: "PHAN THANH TAM",
  free_ship_threshold: 500000,
  payment_hours: 24,
  return_days: 7,
  low_stock_default: 5,
  ai_daily_limit: 20,
};

// Doanh thu theo ngày cho biểu đồ (30 ngày) — dựa trên đơn giả + số liệu nền
export const revenueSeries = Array.from({ length: 30 }, (_, k) => {
  const day = new Date(NOW - (29 - k) * DAY);
  const key = day.toISOString().slice(0, 10);
  const fromOrders = orders
    .filter((o) => o.created_at.slice(0, 10) === key && !["cancelled", "returned"].includes(o.status))
    .reduce((s, o) => s + o.total, 0);
  const base = 2200000 + Math.round(Math.sin(k / 3) * 600000) + (day.getDay() === 0 || day.getDay() === 6 ? 900000 : 0) + k * 45000;
  return { date: key, revenue: base + fromOrders, orders: 6 + Math.round((base + fromOrders) / 420000) };
});
