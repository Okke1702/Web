/**
 * Kiểu dữ liệu giống các bảng trong docs/plan.md (mục 6).
 * Khi nối Supabase, chỉ cần thay nguồn dữ liệu — giao diện giữ nguyên.
 * Tiền là số nguyên đồng.
 */
export type Role = "admin" | "staff" | "customer";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: Role;
  is_locked: boolean;
  created_at: string;
  avatar_color: string;
}

export interface Province { code: string; name: string; is_city: boolean }
export interface Ward { code: string; province_code: string; name: string }

export interface Address {
  id: string;
  user_id: string;
  recipient_name: string;
  phone: string;
  province_code: string;
  ward_code: string;
  street: string;
  is_default: boolean;
}

export interface Category {
  id: string;
  parent_id: string | null;
  name_vi: string;
  name_en: string;
  slug: string;
  icon: string; // tên icon Lucide
  sort_order: number;
  is_active: boolean;
}

export interface ProductOption { id: string; name_vi: string; name_en: string; values: { id: string; value_vi: string; value_en: string }[] }

export interface ProductVariant {
  id: string;
  product_id: string;
  sku: string;
  option_value_ids: string[];
  price: number;
  stock: number;
  low_stock_threshold: number;
  weight_grams: number;
  is_active: boolean;
}

export interface ProductSpec { name_vi: string; name_en: string; value_vi: string; value_en: string }

export type ProductStatus = "draft" | "active" | "hidden";

/** Chương trình giá khuyến mãi đang chạy cho sản phẩm (tính sẵn khi tải dữ liệu). */
export interface ActivePromotion { id: string; name: string; discount_type: "percent" | "fixed"; value: number; ends_at: string }

export interface Product {
  id: string;
  category_id: string;
  name_vi: string;
  name_en: string;
  slug: string;
  short_desc_vi: string;
  short_desc_en: string;
  description_vi: string;
  description_en: string;
  brand: string;
  status: ProductStatus;
  images: string[];
  options: ProductOption[];
  variants: ProductVariant[];
  specs: ProductSpec[];
  sold_count: number;
  rating_avg: number;
  rating_count: number;
  created_at: string;
  promotion?: ActivePromotion | null;
}

export interface Promotion {
  id: string;
  name: string;
  discount_type: "percent" | "fixed";
  value: number;
  starts_at: string;
  ends_at: string;
  is_active: boolean;
  product_ids: string[];
  category_ids: string[];
}

export type CouponType = "percent" | "fixed" | "free_shipping";
export interface Coupon {
  id: string;
  code: string;
  type: CouponType;
  value: number;
  max_discount: number | null;
  min_order_amount: number;
  starts_at: string;
  ends_at: string;
  usage_limit: number | null;
  used_count: number;
  is_active: boolean;
  description_vi: string;
  description_en: string;
}

export interface ShippingZone { id: string; name_vi: string; name_en: string; fee: number; province_codes: string[] }

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "packing"
  | "shipping"
  | "delivered"
  | "cancelled"
  | "returned";
export type PaymentMethod = "cod" | "bank_transfer";
export type PaymentStatus = "unpaid" | "paid" | "refund_pending" | "refunded";

export interface OrderItem {
  id: string;
  variant_id: string;
  product_id: string;
  product_name: string;
  variant_label: string;
  sku: string;
  image: string;
  unit_price: number;
  quantity: number;
  line_total: number;
}

export interface OrderStatusEvent { to_status: OrderStatus; at: string; by: string; note?: string }

export interface Order {
  id: string;
  code: string;
  user_id: string | null;
  customer_name: string;
  phone: string;
  email: string;
  province_code: string;
  ward_code: string;
  street: string;
  items: OrderItem[];
  subtotal: number;
  discount_amount: number;
  shipping_fee: number;
  total: number;
  coupon_code: string | null;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  status: OrderStatus;
  payment_deadline: string | null;
  tracking_code: string | null;
  carrier_name: string | null;
  note: string;
  cancel_reason: string | null;
  history: OrderStatusEvent[];
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  content: string;
  images: string[];
  is_hidden: boolean;
  staff_reply: string | null;
  variant_label: string;
  created_at: string;
}

export interface AppNotification {
  id: string;
  user_id: string;
  type: "order" | "promo" | "stock" | "system";
  title_vi: string;
  title_en: string;
  body_vi: string;
  body_en: string;
  link: string;
  is_read: boolean;
  created_at: string;
}

export interface InventoryMovement {
  id: string;
  variant_id: string;
  change: number;
  reason: "import" | "order" | "cancel" | "adjust" | "return";
  note: string;
  by: string;
  created_at: string;
}
