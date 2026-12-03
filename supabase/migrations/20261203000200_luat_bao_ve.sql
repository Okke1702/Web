-- =====================================================================
-- BƯỚC 3 — LUẬT BẢO VỆ DỮ LIỆU (Row Level Security), theo docs/plan.md mục 7
-- Chạy SAU file tạo bảng.
--
-- Ý nghĩa đơn giản: database tự kiểm tra "ai đang hỏi" trước khi trả dữ liệu.
--   • Khách (chưa đăng nhập): chỉ xem sản phẩm đang bán, danh mục, tỉnh/xã, phí ship.
--   • Khách hàng: thêm quyền xem/sửa đồ của CHÍNH MÌNH (địa chỉ, giỏ, yêu thích, đơn, thông báo).
--   • Staff: xem mọi đơn & khách, sửa sản phẩm/tồn kho/đơn hàng; KHÔNG xóa sản phẩm/danh mục.
--   • Admin: toàn quyền, kể cả khuyến mãi, phí ship, cài đặt.
-- Khóa bí mật (secret key) trên máy chủ bỏ qua các luật này — chỉ dùng ở máy chủ.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Hàm kiểm tra vai trò của người đang đăng nhập
-- ---------------------------------------------------------------------
create or replace function public.my_role()
returns text language sql stable security definer set search_path = '' as $$
  select p.role from public.profiles p where p.id = auth.uid() and not p.is_locked
$$;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(public.my_role() in ('staff', 'admin'), false)
$$;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(public.my_role() = 'admin', false)
$$;

-- Sản phẩm có đang hiển thị cho khách không
create or replace function public.product_is_public(pid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.products p where p.id = pid and p.status = 'active' and p.deleted_at is null)
$$;

-- ---------------------------------------------------------------------
-- Bật RLS cho MỌI bảng (bảng nào chưa có luật thì không ai đọc được)
-- ---------------------------------------------------------------------
do $$
declare t record;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t.tablename);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- Quyền cơ bản cho API (RLS bên dưới mới quyết định từng dòng)
-- ---------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.provinces, public.wards, public.categories, public.products, public.product_options,
  public.product_option_values, public.product_variants, public.variant_option_values, public.product_images,
  public.product_specs, public.promotions, public.promotion_targets, public.shipping_zones,
  public.shipping_zone_provinces, public.store_settings, public.reviews, public.review_images
  to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
-- Khách hàng chỉ được sửa tên, SĐT, ngôn ngữ của mình — không tự đổi vai trò hay mở khóa
revoke update on public.profiles from authenticated;
grant update (full_name, phone, preferred_locale) on public.profiles to authenticated;
grant execute on function public.my_role(), public.is_staff(), public.is_admin(), public.product_is_public(uuid) to anon, authenticated;

-- ---------------------------------------------------------------------
-- NGƯỜI DÙNG
-- ---------------------------------------------------------------------
create policy "profiles: tự xem" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "profiles: tự sửa" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

create policy "addresses: chủ sở hữu" on public.addresses for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "addresses: staff xem" on public.addresses for select using (public.is_staff());

-- ---------------------------------------------------------------------
-- DỮ LIỆU CÔNG KHAI: tỉnh/xã, vận chuyển
-- ---------------------------------------------------------------------
create policy "provinces: ai cũng xem" on public.provinces for select using (true);
create policy "wards: ai cũng xem" on public.wards for select using (true);
create policy "shipping_zones: ai cũng xem" on public.shipping_zones for select using (true);
create policy "shipping_zone_provinces: ai cũng xem" on public.shipping_zone_provinces for select using (true);
create policy "provinces: admin sửa" on public.provinces for all using (public.is_admin()) with check (public.is_admin());
create policy "wards: admin sửa" on public.wards for all using (public.is_admin()) with check (public.is_admin());
create policy "shipping_zones: admin sửa" on public.shipping_zones for all using (public.is_admin()) with check (public.is_admin());
create policy "shipping_zone_provinces: admin sửa" on public.shipping_zone_provinces for all using (public.is_admin()) with check (public.is_admin());

-- ---------------------------------------------------------------------
-- DANH MỤC & SẢN PHẨM
-- ---------------------------------------------------------------------
create policy "categories: khách xem danh mục đang hiện" on public.categories for select using ((is_active and deleted_at is null) or public.is_staff());
create policy "categories: staff thêm" on public.categories for insert with check (public.is_staff());
create policy "categories: staff sửa" on public.categories for update using (public.is_staff()) with check (public.is_staff());
create policy "categories: chỉ admin xóa" on public.categories for delete using (public.is_admin());

create policy "products: khách xem sản phẩm đang bán" on public.products for select using ((status = 'active' and deleted_at is null) or public.is_staff());
create policy "products: staff thêm" on public.products for insert with check (public.is_staff());
create policy "products: staff sửa" on public.products for update using (public.is_staff()) with check (public.is_staff());
create policy "products: chỉ admin xóa" on public.products for delete using (public.is_admin());

-- Phần con của sản phẩm: xem được khi sản phẩm đang bán; staff quản lý
create policy "product_options: xem" on public.product_options for select using (public.product_is_public(product_id) or public.is_staff());
create policy "product_options: staff" on public.product_options for all using (public.is_staff()) with check (public.is_staff());
create policy "product_option_values: xem" on public.product_option_values for select
  using (public.is_staff() or exists (select 1 from public.product_options o where o.id = option_id and public.product_is_public(o.product_id)));
create policy "product_option_values: staff" on public.product_option_values for all using (public.is_staff()) with check (public.is_staff());
create policy "product_variants: xem" on public.product_variants for select using (public.product_is_public(product_id) or public.is_staff());
create policy "product_variants: staff" on public.product_variants for all using (public.is_staff()) with check (public.is_staff());
create policy "variant_option_values: xem" on public.variant_option_values for select
  using (public.is_staff() or exists (select 1 from public.product_variants v where v.id = variant_id and public.product_is_public(v.product_id)));
create policy "variant_option_values: staff" on public.variant_option_values for all using (public.is_staff()) with check (public.is_staff());
create policy "product_images: xem" on public.product_images for select using (public.product_is_public(product_id) or public.is_staff());
create policy "product_images: staff" on public.product_images for all using (public.is_staff()) with check (public.is_staff());
create policy "product_specs: xem" on public.product_specs for select using (public.product_is_public(product_id) or public.is_staff());
create policy "product_specs: staff" on public.product_specs for all using (public.is_staff()) with check (public.is_staff());

-- ---------------------------------------------------------------------
-- KHUYẾN MÃI & MÃ GIẢM GIÁ
-- ---------------------------------------------------------------------
create policy "promotions: khách xem chương trình đang bật" on public.promotions for select using (is_active or public.is_staff());
create policy "promotions: admin" on public.promotions for all using (public.is_admin()) with check (public.is_admin());
create policy "promotion_targets: xem" on public.promotion_targets for select using (true);
create policy "promotion_targets: admin" on public.promotion_targets for all using (public.is_admin()) with check (public.is_admin());
-- Mã giảm giá KHÔNG công khai (tránh dò mã); máy chủ kiểm tra mã khi khách nhập
create policy "coupons: staff xem" on public.coupons for select using (public.is_staff());
create policy "coupons: admin" on public.coupons for all using (public.is_admin()) with check (public.is_admin());
create policy "coupon_redemptions: staff xem" on public.coupon_redemptions for select using (public.is_staff());

-- ---------------------------------------------------------------------
-- GIỎ HÀNG & YÊU THÍCH (khách vãng lai: máy chủ xử lý bằng guest_token ở Bước 9)
-- ---------------------------------------------------------------------
create policy "carts: chủ sở hữu" on public.carts for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "cart_items: chủ sở hữu" on public.cart_items for all
  using (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = auth.uid()))
  with check (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = auth.uid()));
create policy "wishlists: chủ sở hữu" on public.wishlists for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------------------------------------------------------------------
-- ĐƠN HÀNG (tạo đơn sẽ đi qua hàm place_order an toàn ở Bước 11 — chưa mở quyền thêm)
-- ---------------------------------------------------------------------
create policy "orders: khách xem đơn của mình" on public.orders for select using (user_id = auth.uid() or public.is_staff());
create policy "orders: staff cập nhật" on public.orders for update using (public.is_staff()) with check (public.is_staff());
create policy "order_items: xem theo đơn" on public.order_items for select
  using (public.is_staff() or exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy "order_status_history: xem theo đơn" on public.order_status_history for select
  using (public.is_staff() or exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));
create policy "order_status_history: staff ghi" on public.order_status_history for insert with check (public.is_staff());

-- ---------------------------------------------------------------------
-- KHO, ĐÁNH GIÁ, THÔNG BÁO, CÀI ĐẶT, NHẬT KÝ
-- ---------------------------------------------------------------------
create policy "inventory_movements: staff" on public.inventory_movements for select using (public.is_staff());
create policy "inventory_movements: staff ghi" on public.inventory_movements for insert with check (public.is_staff());

create policy "reviews: ai cũng xem đánh giá không bị ẩn" on public.reviews for select using (not is_hidden or user_id = auth.uid() or public.is_staff());
-- Chỉ đánh giá được món mình đã mua và đơn đã giao
create policy "reviews: khách viết" on public.reviews for insert with check (
  user_id = auth.uid() and exists (
    select 1 from public.order_items oi join public.orders o on o.id = oi.order_id
    where oi.id = order_item_id and oi.product_id = reviews.product_id and o.user_id = auth.uid() and o.status = 'delivered'
  )
);
create policy "reviews: staff ẩn/trả lời" on public.reviews for update using (public.is_staff()) with check (public.is_staff());
create policy "review_images: xem" on public.review_images for select
  using (exists (select 1 from public.reviews r where r.id = review_id and (not r.is_hidden or r.user_id = auth.uid() or public.is_staff())));
create policy "review_images: khách thêm ảnh đánh giá của mình" on public.review_images for insert
  with check (exists (select 1 from public.reviews r where r.id = review_id and r.user_id = auth.uid()));

create policy "notifications: của mình" on public.notifications for select using (user_id = auth.uid());
create policy "notifications: đánh dấu đã đọc" on public.notifications for update using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "store_settings: khách xem mục công khai" on public.store_settings for select using (is_public or public.is_staff());
create policy "store_settings: admin" on public.store_settings for all using (public.is_admin()) with check (public.is_admin());

create policy "audit_logs: admin xem" on public.audit_logs for select using (public.is_admin());
create policy "audit_logs: staff ghi" on public.audit_logs for insert with check (public.is_staff() and actor_id = auth.uid());
