-- =====================================================================
-- BƯỚC 3 — TẠO CÁC BẢNG CỦA CỬA HÀNG (theo docs/plan.md mục 6)
-- Chạy file này MỘT LẦN trong Supabase > SQL Editor (trước file dữ liệu mẫu).
--
-- Quy ước:
--   • Mỗi bảng có cột id riêng (uuid, tự sinh). Bảng nối với nhau bằng cột *_id.
--   • Tỉnh / phường-xã dùng mã (code) làm khóa chính.
--   • Tiền lưu bằng số nguyên đồng (bigint), ví dụ 150000.
--   • Trường hai ngôn ngữ: *_vi và *_en.
--   • Sản phẩm/danh mục không xóa hẳn mà đánh dấu deleted_at (xóa mềm).
-- =====================================================================

-- Tự cập nhật cột updated_at mỗi khi sửa một dòng
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------------------------------------------------------------------
-- 1. NGƯỜI DÙNG
-- ---------------------------------------------------------------------
create table public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  full_name    text not null default '' check (char_length(full_name) <= 100),
  phone        text check (phone is null or phone ~ '^0[0-9]{9}$'),
  role         text not null default 'customer' check (role in ('admin', 'staff', 'customer')),
  is_locked    boolean not null default false,
  preferred_locale text not null default 'vi' check (preferred_locale in ('vi', 'en')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
comment on table public.profiles is 'Thông tin người dùng, gắn 1–1 với tài khoản đăng nhập (auth.users).';

-- ---------------------------------------------------------------------
-- 2. ĐỊA CHỈ HÀNH CHÍNH (34 tỉnh/thành, 2 cấp)
-- ---------------------------------------------------------------------
create table public.provinces (
  code       text primary key,
  name       text not null,
  is_city    boolean not null default false,
  sort_order int not null default 0
);

create table public.wards (
  code          text primary key,
  province_code text not null references public.provinces (code) on update cascade,
  name          text not null
);
create index wards_province_idx on public.wards (province_code);

create table public.addresses (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.profiles (id) on delete cascade,
  recipient_name text not null check (char_length(recipient_name) between 2 and 100),
  phone          text not null check (phone ~ '^0[0-9]{9}$'),
  province_code  text not null references public.provinces (code),
  ward_code      text not null references public.wards (code),
  street         text not null check (char_length(street) between 5 and 255),
  is_default     boolean not null default false,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index addresses_user_idx on public.addresses (user_id);
-- Mỗi người chỉ có 1 địa chỉ mặc định
create unique index addresses_one_default on public.addresses (user_id) where is_default;

-- ---------------------------------------------------------------------
-- 3. DANH MỤC & SẢN PHẨM
-- ---------------------------------------------------------------------
create table public.categories (
  id         uuid primary key default gen_random_uuid(),
  parent_id  uuid references public.categories (id) on delete set null,
  name_vi    text not null,
  name_en    text not null default '',
  slug       text not null unique check (slug ~ '^[a-z0-9-]+$'),
  icon       text not null default 'Package',
  image_url  text,
  sort_order int not null default 0,
  is_active  boolean not null default true,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id             uuid primary key default gen_random_uuid(),
  category_id    uuid not null references public.categories (id),
  name_vi        text not null check (char_length(name_vi) between 1 and 200),
  name_en        text not null default '',
  slug           text not null unique check (slug ~ '^[a-z0-9-]+$'),
  short_desc_vi  text not null default '' check (char_length(short_desc_vi) <= 160),
  short_desc_en  text not null default '' check (char_length(short_desc_en) <= 160),
  description_vi text not null default '',
  description_en text not null default '',
  brand          text not null default '',
  status         text not null default 'draft' check (status in ('draft', 'active', 'hidden')),
  sold_count     int not null default 0 check (sold_count >= 0),
  rating_avg     numeric(2, 1) not null default 0 check (rating_avg between 0 and 5),
  rating_count   int not null default 0 check (rating_count >= 0),
  deleted_at     timestamptz,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index products_category_idx on public.products (category_id);
create index products_status_idx on public.products (status) where deleted_at is null;

-- Lựa chọn của sản phẩm, ví dụ "Kích cỡ", "Màu sắc"
create table public.product_options (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  name_vi    text not null,
  name_en    text not null default '',
  sort_order int not null default 0
);
create index product_options_product_idx on public.product_options (product_id);

-- Giá trị của lựa chọn, ví dụ "M", "Đen"
create table public.product_option_values (
  id         uuid primary key default gen_random_uuid(),
  option_id  uuid not null references public.product_options (id) on delete cascade,
  value_vi   text not null,
  value_en   text not null default '',
  sort_order int not null default 0
);
create index product_option_values_option_idx on public.product_option_values (option_id);

-- Phân loại cụ thể có thể mua (một tổ hợp giá trị), có giá và tồn kho riêng
create table public.product_variants (
  id                  uuid primary key default gen_random_uuid(),
  product_id          uuid not null references public.products (id) on delete cascade,
  sku                 text not null unique check (sku ~ '^[A-Za-z0-9-]{1,50}$'),
  price               bigint not null check (price between 0 and 1000000000),
  stock               int not null default 0 check (stock >= 0),
  low_stock_threshold int not null default 5 check (low_stock_threshold >= 0),
  weight_grams        int not null default 0 check (weight_grams >= 0),
  image_url           text,
  is_active           boolean not null default true,
  sort_order          int not null default 0,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
create index product_variants_product_idx on public.product_variants (product_id);

-- Phân loại gồm những giá trị nào (bảng nối nhiều–nhiều)
create table public.variant_option_values (
  variant_id      uuid not null references public.product_variants (id) on delete cascade,
  option_value_id uuid not null references public.product_option_values (id) on delete cascade,
  primary key (variant_id, option_value_id)
);
create index variant_option_values_value_idx on public.variant_option_values (option_value_id);

create table public.product_images (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  url        text not null,
  alt        text not null default '',
  sort_order int not null default 0
);
create index product_images_product_idx on public.product_images (product_id);

create table public.product_specs (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  name_vi    text not null,
  name_en    text not null default '',
  value_vi   text not null,
  value_en   text not null default '',
  sort_order int not null default 0
);
create index product_specs_product_idx on public.product_specs (product_id);

-- ---------------------------------------------------------------------
-- 4. KHUYẾN MÃI & MÃ GIẢM GIÁ
-- ---------------------------------------------------------------------
create table public.promotions (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  discount_type text not null check (discount_type in ('percent', 'fixed')),
  value         bigint not null check (value > 0),
  starts_at     timestamptz not null,
  ends_at       timestamptz not null,
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  check (ends_at > starts_at),
  check (discount_type <> 'percent' or value <= 100)
);

-- Chương trình áp cho sản phẩm nào / danh mục nào (đúng một trong hai)
create table public.promotion_targets (
  id           uuid primary key default gen_random_uuid(),
  promotion_id uuid not null references public.promotions (id) on delete cascade,
  product_id   uuid references public.products (id) on delete cascade,
  category_id  uuid references public.categories (id) on delete cascade,
  check ((product_id is null) <> (category_id is null))
);
create index promotion_targets_promotion_idx on public.promotion_targets (promotion_id);

create table public.coupons (
  id               uuid primary key default gen_random_uuid(),
  code             text not null unique check (code ~ '^[A-Z0-9]{3,30}$'),
  type             text not null check (type in ('percent', 'fixed', 'free_shipping')),
  value            bigint not null default 0 check (value >= 0),
  max_discount     bigint check (max_discount is null or max_discount > 0),
  min_order_amount bigint not null default 0 check (min_order_amount >= 0),
  starts_at        timestamptz not null,
  ends_at          timestamptz not null,
  usage_limit      int check (usage_limit is null or usage_limit > 0),
  used_count       int not null default 0 check (used_count >= 0),
  is_active        boolean not null default true,
  description_vi   text not null default '',
  description_en   text not null default '',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  check (ends_at > starts_at),
  check (type <> 'percent' or value between 1 and 100)
);

-- ---------------------------------------------------------------------
-- 5. VẬN CHUYỂN
-- ---------------------------------------------------------------------
create table public.shipping_zones (
  id         uuid primary key default gen_random_uuid(),
  name_vi    text not null,
  name_en    text not null default '',
  fee        bigint not null check (fee >= 0),
  sort_order int not null default 0
);

-- Mỗi tỉnh thuộc đúng một vùng
create table public.shipping_zone_provinces (
  zone_id       uuid not null references public.shipping_zones (id) on delete cascade,
  province_code text not null unique references public.provinces (code),
  primary key (zone_id, province_code)
);

-- ---------------------------------------------------------------------
-- 6. GIỎ HÀNG & YÊU THÍCH
-- ---------------------------------------------------------------------
create table public.carts (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid unique references public.profiles (id) on delete cascade,
  guest_token text unique,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  check (user_id is not null or guest_token is not null)
);

create table public.cart_items (
  id         uuid primary key default gen_random_uuid(),
  cart_id    uuid not null references public.carts (id) on delete cascade,
  variant_id uuid not null references public.product_variants (id) on delete cascade,
  quantity   int not null check (quantity between 1 and 99),
  selected   boolean not null default true,
  created_at timestamptz not null default now(),
  unique (cart_id, variant_id)
);

create table public.wishlists (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

-- ---------------------------------------------------------------------
-- 7. ĐƠN HÀNG
-- ---------------------------------------------------------------------
create table public.orders (
  id               uuid primary key default gen_random_uuid(),
  code             text not null unique,
  user_id          uuid references public.profiles (id) on delete set null, -- trống = khách vãng lai
  customer_name    text not null check (char_length(customer_name) between 2 and 100),
  phone            text not null check (phone ~ '^0[0-9]{9}$'),
  email            text not null default '',
  -- Địa chỉ được CHÉP LẠI lúc đặt hàng, để sửa sổ địa chỉ không làm sai đơn cũ
  province_code    text not null references public.provinces (code),
  ward_code        text not null references public.wards (code),
  street           text not null,
  subtotal         bigint not null check (subtotal >= 0),
  discount_amount  bigint not null default 0 check (discount_amount >= 0),
  shipping_fee     bigint not null default 0 check (shipping_fee >= 0),
  total            bigint not null check (total >= 0),
  coupon_code      text,
  payment_method   text not null check (payment_method in ('cod', 'bank_transfer')),
  payment_status   text not null default 'unpaid' check (payment_status in ('unpaid', 'paid', 'refund_pending', 'refunded')),
  status           text not null default 'pending' check (status in ('pending', 'confirmed', 'packing', 'shipping', 'delivered', 'cancelled', 'returned')),
  payment_deadline timestamptz,
  tracking_code    text,
  carrier_name     text,
  note             text not null default '' check (char_length(note) <= 500),
  cancel_reason    text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index orders_user_idx on public.orders (user_id, created_at desc);
create index orders_status_idx on public.orders (status, created_at desc);

create table public.order_items (
  id            uuid primary key default gen_random_uuid(),
  order_id      uuid not null references public.orders (id) on delete cascade,
  variant_id    uuid references public.product_variants (id) on delete set null,
  product_id    uuid references public.products (id) on delete set null,
  -- Tên, phân loại, giá được CHÉP LẠI lúc mua
  product_name  text not null,
  variant_label text not null default '',
  sku           text not null default '',
  image_url     text,
  unit_price    bigint not null check (unit_price >= 0),
  quantity      int not null check (quantity between 1 and 99),
  line_total    bigint not null check (line_total >= 0)
);
create index order_items_order_idx on public.order_items (order_id);

create table public.order_status_history (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references public.orders (id) on delete cascade,
  from_status text,
  to_status   text not null,
  changed_by  uuid references public.profiles (id) on delete set null,
  note        text,
  created_at  timestamptz not null default now()
);
create index order_status_history_order_idx on public.order_status_history (order_id, created_at);

create table public.coupon_redemptions (
  id        uuid primary key default gen_random_uuid(),
  coupon_id uuid not null references public.coupons (id) on delete cascade,
  order_id  uuid not null unique references public.orders (id) on delete cascade,
  user_id   uuid references public.profiles (id) on delete set null,
  phone     text,
  created_at timestamptz not null default now()
);
create index coupon_redemptions_coupon_idx on public.coupon_redemptions (coupon_id);

-- ---------------------------------------------------------------------
-- 8. KHO, ĐÁNH GIÁ, THÔNG BÁO, CÀI ĐẶT, NHẬT KÝ
-- ---------------------------------------------------------------------
create table public.inventory_movements (
  id         uuid primary key default gen_random_uuid(),
  variant_id uuid not null references public.product_variants (id) on delete cascade,
  change     int not null check (change <> 0),
  reason     text not null check (reason in ('import', 'order', 'cancel', 'adjust', 'return')),
  order_id   uuid references public.orders (id) on delete set null,
  note       text not null default '',
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
create index inventory_movements_variant_idx on public.inventory_movements (variant_id, created_at desc);

create table public.reviews (
  id            uuid primary key default gen_random_uuid(),
  product_id    uuid not null references public.products (id) on delete cascade,
  order_item_id uuid not null unique references public.order_items (id) on delete cascade, -- mỗi món mua chỉ đánh giá 1 lần
  user_id       uuid not null references public.profiles (id) on delete cascade,
  rating        smallint not null check (rating between 1 and 5),
  content       text not null default '' check (char_length(content) <= 1000),
  is_hidden     boolean not null default false,
  staff_reply   text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index reviews_product_idx on public.reviews (product_id, created_at desc);

create table public.review_images (
  id         uuid primary key default gen_random_uuid(),
  review_id  uuid not null references public.reviews (id) on delete cascade,
  url        text not null,
  sort_order int not null default 0
);

create table public.notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles (id) on delete cascade,
  type       text not null check (type in ('order', 'promo', 'stock', 'system')),
  title_vi   text not null,
  title_en   text not null default '',
  body_vi    text not null default '',
  body_en    text not null default '',
  link       text,
  is_read    boolean not null default false,
  created_at timestamptz not null default now()
);
create index notifications_user_idx on public.notifications (user_id, is_read, created_at desc);

create table public.store_settings (
  key        text primary key,
  value      jsonb not null,
  is_public  boolean not null default false, -- true = khách xem được (vd: số tài khoản nhận chuyển khoản)
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id         uuid primary key default gen_random_uuid(),
  actor_id   uuid references public.profiles (id) on delete set null,
  action     text not null,
  target     text,
  detail     jsonb,
  created_at timestamptz not null default now()
);
create index audit_logs_created_idx on public.audit_logs (created_at desc);

-- ---------------------------------------------------------------------
-- 9. TRIGGER updated_at
-- ---------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array['profiles','addresses','categories','products','product_variants','promotions','coupons','carts','orders','reviews','store_settings']
  loop
    execute format('create trigger %I_updated_at before update on public.%I for each row execute function public.set_updated_at()', t, t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- 10. TỰ TẠO HỒ SƠ KHI CÓ NGƯỜI ĐĂNG KÝ (vai trò mặc định: customer)
-- ---------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''));
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
