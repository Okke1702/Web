-- =====================================================================
-- BƯỚC 3 — DỮ LIỆU MẪU (tạo tự động bằng scripts/make-seed.mts — đừng sửa tay)
-- Chạy SAU hai file trong supabase/migrations/. Chạy lại nhiều lần cũng không bị trùng.
-- Gồm: 34 tỉnh/thành (phường/xã MẪU), 8 danh mục, 40 sản phẩm, khuyến mãi,
--      mã giảm giá, phí vận chuyển, cài đặt cửa hàng.
-- Chưa có: khách hàng, đơn hàng, đánh giá — sẽ thêm khi có đăng nhập thật (Bước 4).
-- =====================================================================
begin;

-- Tỉnh/thành và phường/xã (phường/xã chỉ là MẪU, danh mục đầy đủ nhập sau)
insert into public.provinces (code, name, is_city, sort_order) values
  ('P01', 'Hà Nội', true, 1),
  ('P02', 'Huế', true, 2),
  ('P03', 'Hải Phòng', true, 3),
  ('P04', 'Đà Nẵng', true, 4),
  ('P05', 'TP. Hồ Chí Minh', true, 5),
  ('P06', 'Cần Thơ', true, 6),
  ('P07', 'Tuyên Quang', false, 7),
  ('P08', 'Cao Bằng', false, 8),
  ('P09', 'Lai Châu', false, 9),
  ('P10', 'Lào Cai', false, 10),
  ('P11', 'Thái Nguyên', false, 11),
  ('P12', 'Điện Biên', false, 12),
  ('P13', 'Lạng Sơn', false, 13),
  ('P14', 'Sơn La', false, 14),
  ('P15', 'Phú Thọ', false, 15),
  ('P16', 'Bắc Ninh', false, 16),
  ('P17', 'Quảng Ninh', false, 17),
  ('P18', 'Hưng Yên', false, 18),
  ('P19', 'Ninh Bình', false, 19),
  ('P20', 'Thanh Hóa', false, 20),
  ('P21', 'Nghệ An', false, 21),
  ('P22', 'Hà Tĩnh', false, 22),
  ('P23', 'Quảng Trị', false, 23),
  ('P24', 'Quảng Ngãi', false, 24),
  ('P25', 'Gia Lai', false, 25),
  ('P26', 'Khánh Hòa', false, 26),
  ('P27', 'Lâm Đồng', false, 27),
  ('P28', 'Đắk Lắk', false, 28),
  ('P29', 'Đồng Nai', false, 29),
  ('P30', 'Tây Ninh', false, 30),
  ('P31', 'Vĩnh Long', false, 31),
  ('P32', 'Đồng Tháp', false, 32),
  ('P33', 'Cà Mau', false, 33),
  ('P34', 'An Giang', false, 34)
on conflict (code) do nothing;
insert into public.wards (code, province_code, name) values
  ('P01-W1', 'P01', 'Phường Hoàn Kiếm'),
  ('P01-W2', 'P01', 'Phường Ba Đình'),
  ('P01-W3', 'P01', 'Phường Cầu Giấy'),
  ('P01-W4', 'P01', 'Phường Đống Đa'),
  ('P01-W5', 'P01', 'Phường Tây Hồ'),
  ('P02-W1', 'P02', 'Phường Thuận Hóa'),
  ('P02-W2', 'P02', 'Phường Phú Xuân'),
  ('P03-W1', 'P03', 'Phường Hồng Bàng'),
  ('P03-W2', 'P03', 'Phường Lê Chân'),
  ('P04-W1', 'P04', 'Phường Hải Châu'),
  ('P04-W2', 'P04', 'Phường Thanh Khê'),
  ('P04-W3', 'P04', 'Phường Sơn Trà'),
  ('P05-W1', 'P05', 'Phường Sài Gòn'),
  ('P05-W2', 'P05', 'Phường Bến Thành'),
  ('P05-W3', 'P05', 'Phường Tân Định'),
  ('P05-W4', 'P05', 'Phường Bình Thạnh'),
  ('P05-W5', 'P05', 'Phường Thủ Đức'),
  ('P06-W1', 'P06', 'Phường Ninh Kiều'),
  ('P06-W2', 'P06', 'Phường Cái Khế'),
  ('P07-W1', 'P07', 'Phường Trung Tâm'),
  ('P07-W2', 'P07', 'Xã Mẫu 1'),
  ('P07-W3', 'P07', 'Xã Mẫu 2'),
  ('P08-W1', 'P08', 'Phường Trung Tâm'),
  ('P08-W2', 'P08', 'Xã Mẫu 1'),
  ('P08-W3', 'P08', 'Xã Mẫu 2'),
  ('P09-W1', 'P09', 'Phường Trung Tâm'),
  ('P09-W2', 'P09', 'Xã Mẫu 1'),
  ('P09-W3', 'P09', 'Xã Mẫu 2'),
  ('P10-W1', 'P10', 'Phường Trung Tâm'),
  ('P10-W2', 'P10', 'Xã Mẫu 1'),
  ('P10-W3', 'P10', 'Xã Mẫu 2'),
  ('P11-W1', 'P11', 'Phường Trung Tâm'),
  ('P11-W2', 'P11', 'Xã Mẫu 1'),
  ('P11-W3', 'P11', 'Xã Mẫu 2'),
  ('P12-W1', 'P12', 'Phường Trung Tâm'),
  ('P12-W2', 'P12', 'Xã Mẫu 1'),
  ('P12-W3', 'P12', 'Xã Mẫu 2'),
  ('P13-W1', 'P13', 'Phường Trung Tâm'),
  ('P13-W2', 'P13', 'Xã Mẫu 1'),
  ('P13-W3', 'P13', 'Xã Mẫu 2'),
  ('P14-W1', 'P14', 'Phường Trung Tâm'),
  ('P14-W2', 'P14', 'Xã Mẫu 1'),
  ('P14-W3', 'P14', 'Xã Mẫu 2'),
  ('P15-W1', 'P15', 'Phường Trung Tâm'),
  ('P15-W2', 'P15', 'Xã Mẫu 1'),
  ('P15-W3', 'P15', 'Xã Mẫu 2'),
  ('P16-W1', 'P16', 'Phường Trung Tâm'),
  ('P16-W2', 'P16', 'Xã Mẫu 1'),
  ('P16-W3', 'P16', 'Xã Mẫu 2'),
  ('P17-W1', 'P17', 'Phường Trung Tâm'),
  ('P17-W2', 'P17', 'Xã Mẫu 1'),
  ('P17-W3', 'P17', 'Xã Mẫu 2'),
  ('P18-W1', 'P18', 'Phường Trung Tâm'),
  ('P18-W2', 'P18', 'Xã Mẫu 1'),
  ('P18-W3', 'P18', 'Xã Mẫu 2'),
  ('P19-W1', 'P19', 'Phường Trung Tâm'),
  ('P19-W2', 'P19', 'Xã Mẫu 1'),
  ('P19-W3', 'P19', 'Xã Mẫu 2'),
  ('P20-W1', 'P20', 'Phường Trung Tâm'),
  ('P20-W2', 'P20', 'Xã Mẫu 1'),
  ('P20-W3', 'P20', 'Xã Mẫu 2'),
  ('P21-W1', 'P21', 'Phường Trung Tâm'),
  ('P21-W2', 'P21', 'Xã Mẫu 1'),
  ('P21-W3', 'P21', 'Xã Mẫu 2'),
  ('P22-W1', 'P22', 'Phường Trung Tâm'),
  ('P22-W2', 'P22', 'Xã Mẫu 1'),
  ('P22-W3', 'P22', 'Xã Mẫu 2'),
  ('P23-W1', 'P23', 'Phường Trung Tâm'),
  ('P23-W2', 'P23', 'Xã Mẫu 1'),
  ('P23-W3', 'P23', 'Xã Mẫu 2'),
  ('P24-W1', 'P24', 'Phường Trung Tâm'),
  ('P24-W2', 'P24', 'Xã Mẫu 1'),
  ('P24-W3', 'P24', 'Xã Mẫu 2'),
  ('P25-W1', 'P25', 'Phường Trung Tâm'),
  ('P25-W2', 'P25', 'Xã Mẫu 1'),
  ('P25-W3', 'P25', 'Xã Mẫu 2'),
  ('P26-W1', 'P26', 'Phường Trung Tâm'),
  ('P26-W2', 'P26', 'Xã Mẫu 1'),
  ('P26-W3', 'P26', 'Xã Mẫu 2'),
  ('P27-W1', 'P27', 'Phường Trung Tâm'),
  ('P27-W2', 'P27', 'Xã Mẫu 1'),
  ('P27-W3', 'P27', 'Xã Mẫu 2'),
  ('P28-W1', 'P28', 'Phường Trung Tâm'),
  ('P28-W2', 'P28', 'Xã Mẫu 1'),
  ('P28-W3', 'P28', 'Xã Mẫu 2'),
  ('P29-W1', 'P29', 'Phường Trung Tâm'),
  ('P29-W2', 'P29', 'Xã Mẫu 1'),
  ('P29-W3', 'P29', 'Xã Mẫu 2'),
  ('P30-W1', 'P30', 'Phường Trung Tâm'),
  ('P30-W2', 'P30', 'Xã Mẫu 1'),
  ('P30-W3', 'P30', 'Xã Mẫu 2'),
  ('P31-W1', 'P31', 'Phường Trung Tâm'),
  ('P31-W2', 'P31', 'Xã Mẫu 1'),
  ('P31-W3', 'P31', 'Xã Mẫu 2'),
  ('P32-W1', 'P32', 'Phường Trung Tâm'),
  ('P32-W2', 'P32', 'Xã Mẫu 1'),
  ('P32-W3', 'P32', 'Xã Mẫu 2'),
  ('P33-W1', 'P33', 'Phường Trung Tâm'),
  ('P33-W2', 'P33', 'Xã Mẫu 1'),
  ('P33-W3', 'P33', 'Xã Mẫu 2'),
  ('P34-W1', 'P34', 'Phường Trung Tâm'),
  ('P34-W2', 'P34', 'Xã Mẫu 1'),
  ('P34-W3', 'P34', 'Xã Mẫu 2')
on conflict (code) do nothing;

-- Danh mục
insert into public.categories (id, name_vi, name_en, slug, icon, sort_order, is_active) values
  ('7cb0f7f9-17ab-4795-97a7-0fbd29bb0ce8', 'Thời trang', 'Fashion', 'thoi-trang', 'Shirt', 1, true),
  ('ece7b1f7-71b8-4ca8-b1d0-b669e6b052b1', 'Giày dép & Phụ kiện', 'Shoes & Accessories', 'giay-dep', 'Footprints', 2, true),
  ('3ccb7fb1-95e1-4272-ba7d-4708f4265ed8', 'Gia dụng', 'Home & Kitchen', 'gia-dung', 'CookingPot', 3, true),
  ('08b7df6f-d9cc-4755-a657-7b97103f4641', 'Mẹ & Bé', 'Mother & Baby', 'me-be', 'Baby', 4, true),
  ('0fab4264-b9d3-44f0-90af-fea3511a5261', 'Thực phẩm khô', 'Pantry', 'thuc-pham', 'Coffee', 5, true),
  ('6863a5fc-a94b-4113-bd74-1064daffa744', 'Điện tử nhỏ', 'Gadgets', 'dien-tu', 'Headphones', 6, true),
  ('fe52776d-b036-46d9-867e-3b4aac300e5b', 'Làm đẹp', 'Beauty', 'lam-dep', 'Flower2', 7, true),
  ('08a27477-949c-4462-8983-b86778015e98', 'Thể thao & Dã ngoại', 'Sports & Outdoors', 'the-thao', 'Dumbbell', 8, true)
on conflict (id) do nothing;

-- Sản phẩm
insert into public.products (id, category_id, name_vi, name_en, slug, short_desc_vi, short_desc_en, description_vi, description_en, brand, status, sold_count, rating_avg, rating_count, created_at) values
  ('ff198b9e-0f4b-4741-8aa6-271859c55a72', '7cb0f7f9-17ab-4795-97a7-0fbd29bb0ce8', 'Áo thun cotton cổ tròn basic', 'Basic crew-neck cotton tee', 'ao-thun-cotton-co-tron', 'Cotton 100% co giãn 4 chiều, mặc mát cả ngày.', '100% stretch cotton that stays cool all day.', 'Cotton 100% co giãn 4 chiều, mặc mát cả ngày.

Áo thun cotton cổ tròn basic của Lá Studio được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', '100% stretch cotton that stays cool all day.

The basic crew-neck cotton tee by Lá Studio is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Lá Studio', 'active', 2340, 4.8, 260, '2026-11-29T03:00:00.000Z'),
  ('1363da50-484e-4aa4-9c80-7cfbaf56adf3', '7cb0f7f9-17ab-4795-97a7-0fbd29bb0ce8', 'Áo sơ mi linen tay dài', 'Long-sleeve linen shirt', 'ao-so-mi-linen-tay-dai', 'Vải linen thoáng khí, đứng form, ít nhăn.', 'Breathable linen that keeps its shape.', 'Vải linen thoáng khí, đứng form, ít nhăn.

Áo sơ mi linen tay dài của Lá Studio được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Breathable linen that keeps its shape.

The long-sleeve linen shirt by Lá Studio is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Lá Studio', 'active', 860, 4.7, 96, '2026-06-19T03:00:00.000Z'),
  ('d1bbc7cb-90de-492e-a5b6-12ba96881f0d', '7cb0f7f9-17ab-4795-97a7-0fbd29bb0ce8', 'Áo khoác gió chống nước 2 lớp', 'Two-layer waterproof windbreaker', 'ao-khoac-gio-chong-nuoc', 'Chống nước nhẹ, có mũ trùm, gấp gọn vào túi.', 'Water-resistant, hooded, packs into its pocket.', 'Chống nước nhẹ, có mũ trùm, gấp gọn vào túi.

Áo khoác gió chống nước 2 lớp của Phượt được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Water-resistant, hooded, packs into its pocket.

The two-layer waterproof windbreaker by Phượt is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Phượt', 'active', 1210, 4.6, 134, '2026-09-16T03:00:00.000Z'),
  ('d54b1446-0229-4fc1-a1ea-ffe01068567d', '7cb0f7f9-17ab-4795-97a7-0fbd29bb0ce8', 'Ba lô canvas đựng laptop 15.6 inch', 'Canvas backpack for 15.6-inch laptops', 'ba-lo-canvas-di-hoc', 'Ngăn chống sốc cho laptop, vải canvas dày dặn.', 'Padded laptop sleeve, heavy-duty canvas.', 'Ngăn chống sốc cho laptop, vải canvas dày dặn.

Ba lô canvas đựng laptop 15.6 inch của Mộc được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Padded laptop sleeve, heavy-duty canvas.

The canvas backpack for 15.6-inch laptops by Mộc is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Mộc', 'active', 640, 4.7, 71, '2026-05-23T03:00:00.000Z'),
  ('017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', '7cb0f7f9-17ab-4795-97a7-0fbd29bb0ce8', 'Kính mát phân cực gọng vuông', 'Square polarised sunglasses', 'kinh-mat-phan-cuc', 'Tròng phân cực giảm chói, chống UV400.', 'Polarised lenses with UV400 protection.', 'Tròng phân cực giảm chói, chống UV400.

Kính mát phân cực gọng vuông của Nắng được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Polarised lenses with UV400 protection.

The square polarised sunglasses by Nắng is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Nắng', 'active', 420, 4.4, 47, '2026-09-15T03:00:00.000Z'),
  ('78a72cc5-aba9-42c6-9fd3-369071a55f85', 'ece7b1f7-71b8-4ca8-b1d0-b669e6b052b1', 'Giày sneaker trắng đế cao su', 'White rubber-sole sneakers', 'giay-sneaker-trang', 'Da tổng hợp dễ lau, đế êm đi cả ngày.', 'Wipe-clean upper, cushioned all-day sole.', 'Da tổng hợp dễ lau, đế êm đi cả ngày.

Giày sneaker trắng đế cao su của Bước Êm được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Wipe-clean upper, cushioned all-day sole.

The white rubber-sole sneakers by Bước Êm is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Bước Êm', 'active', 1980, 4.7, 220, '2026-09-24T03:00:00.000Z'),
  ('de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'ece7b1f7-71b8-4ca8-b1d0-b669e6b052b1', 'Dép quai ngang EVA siêu nhẹ', 'Ultralight EVA slides', 'dep-quai-ngang-eva', 'Đúc nguyên khối, không thấm nước, chống trơn.', 'One-piece, waterproof and non-slip.', 'Đúc nguyên khối, không thấm nước, chống trơn.

Dép quai ngang EVA siêu nhẹ của Bước Êm được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'One-piece, waterproof and non-slip.

The ultralight eva slides by Bước Êm is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Bước Êm', 'active', 5120, 4.5, 569, '2026-07-10T03:00:00.000Z'),
  ('4939ac30-ccee-4887-b5a7-885c2117f378', 'ece7b1f7-71b8-4ca8-b1d0-b669e6b052b1', 'Đồng hồ dây da mặt tròn tối giản', 'Minimalist leather-strap watch', 'dong-ho-day-da-nam', 'Máy Nhật, kính sapphire, chống nước 3ATM.', 'Japanese movement, sapphire glass, 3ATM.', 'Máy Nhật, kính sapphire, chống nước 3ATM.

Đồng hồ dây da mặt tròn tối giản của Thời Khắc được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Japanese movement, sapphire glass, 3ATM.

The minimalist leather-strap watch by Thời Khắc is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Thời Khắc', 'active', 310, 4.8, 34, '2026-11-28T03:00:00.000Z'),
  ('322a7549-e324-48ae-99c0-c71f6ce0b0c3', 'ece7b1f7-71b8-4ca8-b1d0-b669e6b052b1', 'Ví da bò gập đôi', 'Bifold cowhide wallet', 'vi-da-nam-gap-doi', 'Da bò thật, 8 ngăn thẻ, may tay viền.', 'Genuine cowhide, 8 card slots, hand-stitched.', 'Da bò thật, 8 ngăn thẻ, may tay viền.

Ví da bò gập đôi của Mộc được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Genuine cowhide, 8 card slots, hand-stitched.

The bifold cowhide wallet by Mộc is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Mộc', 'active', 760, 4.6, 84, '2026-07-31T03:00:00.000Z'),
  ('0b0d8562-be8e-41ba-b76d-2beda1f7030a', 'ece7b1f7-71b8-4ca8-b1d0-b669e6b052b1', 'Ô gấp tự động chống tia UV', 'Automatic folding UV umbrella', 'o-gap-tu-dong', 'Bấm một nút để mở/đóng, lớp phủ chống UV.', 'One-button open/close with UV coating.', 'Bấm một nút để mở/đóng, lớp phủ chống UV.

Ô gấp tự động chống tia UV của Nắng được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'One-button open/close with UV coating.

The automatic folding uv umbrella by Nắng is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Nắng', 'active', 1450, 4.5, 161, '2026-08-07T03:00:00.000Z'),
  ('3eb0ce26-00be-457f-a3f2-4a3cb98387a9', '3ccb7fb1-95e1-4272-ba7d-4708f4265ed8', 'Nồi chiên không dầu 5 lít', '5-litre air fryer', 'noi-chien-khong-dau-5l', 'Lòng nồi chống dính, 8 chế độ nấu cài sẵn.', 'Non-stick basket, 8 preset modes.', 'Lòng nồi chống dính, 8 chế độ nấu cài sẵn.

Nồi chiên không dầu 5 lít của Bếp Việt được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Non-stick basket, 8 preset modes.

The 5-litre air fryer by Bếp Việt is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Bếp Việt', 'active', 980, 4.7, 109, '2026-07-04T03:00:00.000Z'),
  ('e28aa9da-9d85-4290-b008-34a6fafc0370', '3ccb7fb1-95e1-4272-ba7d-4708f4265ed8', 'Bình giữ nhiệt inox 304 dung tích 750ml', '750 ml stainless steel flask', 'binh-giu-nhiet-750ml', 'Giữ nóng 12 giờ, giữ lạnh 24 giờ.', 'Hot for 12 hours, cold for 24.', 'Giữ nóng 12 giờ, giữ lạnh 24 giờ.

Bình giữ nhiệt inox 304 dung tích 750ml của An Nhiên được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Hot for 12 hours, cold for 24.

The 750 ml stainless steel flask by An Nhiên is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'An Nhiên', 'active', 3020, 4.8, 336, '2026-05-24T03:00:00.000Z'),
  ('ba556154-a38d-4bbc-a5ad-545229d2a521', '3ccb7fb1-95e1-4272-ba7d-4708f4265ed8', 'Bộ dao nhà bếp inox 5 món', '5-piece stainless kitchen knife set', 'bo-dao-inox-5-mon', 'Thép không gỉ, kèm giá cắm gỗ.', 'Stainless steel with a wooden block.', 'Thép không gỉ, kèm giá cắm gỗ.

Bộ dao nhà bếp inox 5 món của Bếp Việt được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Stainless steel with a wooden block.

The 5-piece stainless kitchen knife set by Bếp Việt is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Bếp Việt', 'active', 410, 4.6, 46, '2026-08-08T03:00:00.000Z'),
  ('22724bca-184c-4394-8a14-bd6ea78d63ef', '3ccb7fb1-95e1-4272-ba7d-4708f4265ed8', 'Đèn bàn LED chống cận 3 chế độ', '3-mode eye-care LED desk lamp', 'den-ban-led-chong-can', 'Ánh sáng không nhấp nháy, cảm ứng chỉnh độ sáng.', 'Flicker-free, touch dimming.', 'Ánh sáng không nhấp nháy, cảm ứng chỉnh độ sáng.

Đèn bàn LED chống cận 3 chế độ của Sáng được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Flicker-free, touch dimming.

The 3-mode eye-care led desk lamp by Sáng is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Sáng', 'active', 1320, 4.7, 147, '2026-06-25T03:00:00.000Z'),
  ('003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', '3ccb7fb1-95e1-4272-ba7d-4708f4265ed8', 'Bộ chăn ga gối cotton Hàn', 'Cotton bedding set', 'bo-chan-ga-cotton', 'Gồm 1 ga, 1 vỏ chăn, 2 vỏ gối.', 'Fitted sheet, duvet cover and 2 pillowcases.', 'Gồm 1 ga, 1 vỏ chăn, 2 vỏ gối.

Bộ chăn ga gối cotton Hàn của An Nhiên được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Fitted sheet, duvet cover and 2 pillowcases.

The cotton bedding set by An Nhiên is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'An Nhiên', 'active', 540, 4.5, 60, '2026-11-29T03:00:00.000Z'),
  ('34d18a0c-5683-4751-9bb2-ba342c6ffe9e', '08b7df6f-d9cc-4755-a657-7b97103f4641', 'Tã quần siêu thấm cho bé', 'Super-absorbent baby pull-ups', 'ta-quan-em-be', 'Mỏng nhẹ, thấm hút nhanh, chống hăm.', 'Thin, fast-absorbing, gentle on skin.', 'Mỏng nhẹ, thấm hút nhanh, chống hăm.

Tã quần siêu thấm cho bé của Bé Yêu được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Thin, fast-absorbing, gentle on skin.

The super-absorbent baby pull-ups by Bé Yêu is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Bé Yêu', 'active', 4100, 4.8, 456, '2026-09-23T03:00:00.000Z'),
  ('f81b919a-cdc6-430f-96c2-463e92454ecb', '08b7df6f-d9cc-4755-a657-7b97103f4641', 'Bình sữa PPSU cổ rộng 240ml', '240 ml wide-neck PPSU bottle', 'binh-sua-ppsu-240ml', 'Nhựa PPSU chịu nhiệt, núm silicone mềm.', 'Heat-safe PPSU with a soft silicone teat.', 'Nhựa PPSU chịu nhiệt, núm silicone mềm.

Bình sữa PPSU cổ rộng 240ml của Bé Yêu được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Heat-safe PPSU with a soft silicone teat.

The 240 ml wide-neck ppsu bottle by Bé Yêu is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Bé Yêu', 'active', 1260, 4.7, 140, '2026-08-10T03:00:00.000Z'),
  ('d68f7665-cb16-4b48-ab2c-1310f55f94cc', '08b7df6f-d9cc-4755-a657-7b97103f4641', 'Đồ chơi xếp hình gỗ 100 chi tiết', '100-piece wooden building blocks', 'do-choi-xep-hinh-go', 'Gỗ tự nhiên, sơn gốc nước an toàn.', 'Natural wood with water-based paint.', 'Gỗ tự nhiên, sơn gốc nước an toàn.

Đồ chơi xếp hình gỗ 100 chi tiết của Gỗ Xinh được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Natural wood with water-based paint.

The 100-piece wooden building blocks by Gỗ Xinh is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Gỗ Xinh', 'active', 890, 4.9, 99, '2026-09-28T03:00:00.000Z'),
  ('68f178ac-cd36-4715-ac86-bdaf27289297', '08b7df6f-d9cc-4755-a657-7b97103f4641', 'Khăn sữa sợi tre (set 5 chiếc)', 'Bamboo muslin cloths (set of 5)', 'khan-sua-soi-tre', 'Mềm mịn, kháng khuẩn tự nhiên.', 'Soft and naturally antibacterial.', 'Mềm mịn, kháng khuẩn tự nhiên.

Khăn sữa sợi tre (set 5 chiếc) của Bé Yêu được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Soft and naturally antibacterial.

The bamboo muslin cloths (set of 5) by Bé Yêu is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Bé Yêu', 'active', 2210, 4.7, 246, '2026-05-17T03:00:00.000Z'),
  ('3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', '08b7df6f-d9cc-4755-a657-7b97103f4641', 'Sữa tắm gội 2 trong 1 cho bé', '2-in-1 baby wash & shampoo', 'sua-tam-goi-tre-em', 'Không cay mắt, chiết xuất hoa cúc.', 'Tear-free with chamomile extract.', 'Không cay mắt, chiết xuất hoa cúc.

Sữa tắm gội 2 trong 1 cho bé của Bé Yêu được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Tear-free with chamomile extract.

The 2-in-1 baby wash & shampoo by Bé Yêu is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Bé Yêu', 'active', 1730, 4.6, 192, '2026-07-08T03:00:00.000Z'),
  ('21d80056-4723-497e-9819-6ebeaf870d34', '0fab4264-b9d3-44f0-90af-fea3511a5261', 'Cà phê Arabica Cầu Đất rang mộc', 'Cau Dat Arabica coffee, medium roast', 'ca-phe-rang-xay-da-lat', 'Rang mộc, hương trái cây, hậu ngọt.', 'Medium roast, fruity with a sweet finish.', 'Rang mộc, hương trái cây, hậu ngọt.

Cà phê Arabica Cầu Đất rang mộc của Rang Xay được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Medium roast, fruity with a sweet finish.

The cau dat arabica coffee, medium roast by Rang Xay is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Rang Xay', 'active', 3560, 4.9, 396, '2026-05-30T03:00:00.000Z'),
  ('98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', '0fab4264-b9d3-44f0-90af-fea3511a5261', 'Gạo ST25 Sóc Trăng', 'ST25 Soc Trang rice', 'gao-st25', 'Hạt dài, dẻo thơm, đạt giải gạo ngon.', 'Long grain, fragrant and soft.', 'Hạt dài, dẻo thơm, đạt giải gạo ngon.

Gạo ST25 Sóc Trăng của Đất Phương Nam được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Long grain, fragrant and soft.

The st25 soc trang rice by Đất Phương Nam is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Đất Phương Nam', 'active', 6240, 4.9, 693, '2026-12-01T03:00:00.000Z'),
  ('9c1aa43b-6d73-44df-8a9a-83d50af61036', '0fab4264-b9d3-44f0-90af-fea3511a5261', 'Hạt điều rang muối Bình Phước', 'Salted roasted Binh Phuoc cashews', 'hat-dieu-rang-muoi', 'Hạt to, giòn, còn vỏ lụa.', 'Large, crunchy, skin-on cashews.', 'Hạt to, giòn, còn vỏ lụa.

Hạt điều rang muối Bình Phước của Đất Phương Nam được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Large, crunchy, skin-on cashews.

The salted roasted binh phuoc cashews by Đất Phương Nam is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Đất Phương Nam', 'active', 2890, 4.8, 321, '2026-10-14T03:00:00.000Z'),
  ('11614d2b-ef00-4e72-82cf-4889086fb889', '0fab4264-b9d3-44f0-90af-fea3511a5261', 'Trà ô long Bảo Lộc hút chân không', 'Bao Loc oolong tea, vacuum-packed', 'tra-o-long-bao-loc', 'Lá trà cuộn tròn, nước vàng, hương hoa.', 'Rolled leaves, golden liquor, floral aroma.', 'Lá trà cuộn tròn, nước vàng, hương hoa.

Trà ô long Bảo Lộc hút chân không của An Nhiên được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Rolled leaves, golden liquor, floral aroma.

The bao loc oolong tea, vacuum-packed by An Nhiên is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'An Nhiên', 'active', 970, 4.7, 108, '2026-08-03T03:00:00.000Z'),
  ('06aef3e9-4a40-41dd-b96f-92746c478dff', '0fab4264-b9d3-44f0-90af-fea3511a5261', 'Bánh tráng phơi sương Tây Ninh', 'Tay Ninh dew-dried rice paper', 'banh-trang-phoi-suong', 'Dẻo, không cần nhúng nước, cuốn thịt luộc.', 'Soft, no soaking needed, great for rolls.', 'Dẻo, không cần nhúng nước, cuốn thịt luộc.

Bánh tráng phơi sương Tây Ninh của Đất Phương Nam được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Soft, no soaking needed, great for rolls.

The tay ninh dew-dried rice paper by Đất Phương Nam is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Đất Phương Nam', 'active', 4510, 4.6, 501, '2026-09-06T03:00:00.000Z'),
  ('1fc9f9ca-e985-45d3-a12b-76513a64116d', '6863a5fc-a94b-4113-bd74-1064daffa744', 'Tai nghe Bluetooth chống ồn chủ động', 'Active noise-cancelling Bluetooth headphones', 'tai-nghe-bluetooth-chong-on', 'Chống ồn ANC, pin 40 giờ, sạc nhanh.', 'ANC, 40-hour battery, fast charging.', 'Chống ồn ANC, pin 40 giờ, sạc nhanh.

Tai nghe Bluetooth chống ồn chủ động của Âm Vang được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'ANC, 40-hour battery, fast charging.

The active noise-cancelling bluetooth headphones by Âm Vang is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Âm Vang', 'active', 720, 4.6, 80, '2026-08-15T03:00:00.000Z'),
  ('e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', '6863a5fc-a94b-4113-bd74-1064daffa744', 'Sạc dự phòng 20.000mAh sạc nhanh 22.5W', '20,000 mAh 22.5 W power bank', 'sac-du-phong-20000mah', '2 cổng USB-C + USB-A, màn hình báo pin.', 'USB-C + USB-A with battery display.', '2 cổng USB-C + USB-A, màn hình báo pin.

Sạc dự phòng 20.000mAh sạc nhanh 22.5W của Âm Vang được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'USB-C + USB-A with battery display.

The 20,000 mah 22.5 w power bank by Âm Vang is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Âm Vang', 'active', 2650, 4.7, 294, '2026-09-23T03:00:00.000Z'),
  ('61e3c3f8-d85e-49ba-a418-9a064d313fb0', '6863a5fc-a94b-4113-bd74-1064daffa744', 'Chuột không dây click im lặng', 'Silent-click wireless mouse', 'chuot-khong-day-im-lang', 'Kết nối 2.4G + Bluetooth, pin 12 tháng.', '2.4G + Bluetooth, 12-month battery.', 'Kết nối 2.4G + Bluetooth, pin 12 tháng.

Chuột không dây click im lặng của Âm Vang được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', '2.4G + Bluetooth, 12-month battery.

The silent-click wireless mouse by Âm Vang is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Âm Vang', 'active', 1880, 4.5, 209, '2026-11-12T03:00:00.000Z'),
  ('ba75d5f2-ded8-4841-ae5d-a89bd69590de', '6863a5fc-a94b-4113-bd74-1064daffa744', 'Bàn phím cơ không dây 75%', '75% wireless mechanical keyboard', 'ban-phim-co-khong-day', 'Hot-swap, đèn nền, 3 chế độ kết nối.', 'Hot-swappable, backlit, tri-mode.', 'Hot-swap, đèn nền, 3 chế độ kết nối.

Bàn phím cơ không dây 75% của Âm Vang được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Hot-swappable, backlit, tri-mode.

The 75% wireless mechanical keyboard by Âm Vang is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Âm Vang', 'active', 390, 4.8, 43, '2026-11-30T03:00:00.000Z'),
  ('a790ef8e-557c-47aa-ba90-15b0bc0ece49', '6863a5fc-a94b-4113-bd74-1064daffa744', 'Loa Bluetooth mini chống nước IPX7', 'IPX7 waterproof mini Bluetooth speaker', 'loa-bluetooth-mini', 'Âm trầm mạnh, chống nước, pin 12 giờ.', 'Punchy bass, waterproof, 12-hour battery.', 'Âm trầm mạnh, chống nước, pin 12 giờ.

Loa Bluetooth mini chống nước IPX7 của Âm Vang được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Punchy bass, waterproof, 12-hour battery.

The ipx7 waterproof mini bluetooth speaker by Âm Vang is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Âm Vang', 'draft', 0, 0, 0, '2026-07-16T03:00:00.000Z'),
  ('b217de12-05d5-482a-8630-be50e7b32b63', 'fe52776d-b036-46d9-867e-3b4aac300e5b', 'Kem chống nắng SPF50+ PA++++ dạng gel', 'SPF50+ PA++++ gel sunscreen', 'kem-chong-nang-spf50', 'Mỏng nhẹ, không bết dính, không vệt trắng.', 'Light, non-sticky, no white cast.', 'Mỏng nhẹ, không bết dính, không vệt trắng.

Kem chống nắng SPF50+ PA++++ dạng gel của Nắng được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Light, non-sticky, no white cast.

The spf50+ pa++++ gel sunscreen by Nắng is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Nắng', 'active', 5300, 4.8, 589, '2026-09-08T03:00:00.000Z'),
  ('03b6ed26-d745-4c63-909a-99a419de3f92', 'fe52776d-b036-46d9-867e-3b4aac300e5b', 'Sữa rửa mặt dịu nhẹ pH 5.5', 'Gentle pH 5.5 facial cleanser', 'sua-rua-mat-diu-nhe', 'Làm sạch không khô căng, cho da nhạy cảm.', 'Cleans without tightness; for sensitive skin.', 'Làm sạch không khô căng, cho da nhạy cảm.

Sữa rửa mặt dịu nhẹ pH 5.5 của Hoa Sen được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Cleans without tightness; for sensitive skin.

The gentle ph 5.5 facial cleanser by Hoa Sen is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Hoa Sen', 'active', 2480, 4.7, 276, '2026-09-19T03:00:00.000Z'),
  ('24f0f61e-03ec-4925-babf-10c4c9946f42', 'fe52776d-b036-46d9-867e-3b4aac300e5b', 'Son dưỡng môi sáp ong mật ong', 'Beeswax & honey lip balm', 'son-duong-moi-mat-ong', 'Dưỡng ẩm lâu, có màu nhẹ tự nhiên.', 'Long-lasting moisture with a sheer tint.', 'Dưỡng ẩm lâu, có màu nhẹ tự nhiên.

Son dưỡng môi sáp ong mật ong của Hoa Sen được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Long-lasting moisture with a sheer tint.

The beeswax & honey lip balm by Hoa Sen is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Hoa Sen', 'active', 3900, 4.6, 433, '2026-07-23T03:00:00.000Z'),
  ('a24739aa-e936-4f5f-9be9-7b9480fd17ed', 'fe52776d-b036-46d9-867e-3b4aac300e5b', 'Nước tẩy trang micellar 400ml', '400 ml micellar cleansing water', 'nuoc-tay-trang-micellar', 'Làm sạch lớp trang điểm, không cần rửa lại.', 'Removes make-up, no rinse needed.', 'Làm sạch lớp trang điểm, không cần rửa lại.

Nước tẩy trang micellar 400ml của Hoa Sen được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Removes make-up, no rinse needed.

The 400 ml micellar cleansing water by Hoa Sen is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Hoa Sen', 'active', 2100, 4.7, 233, '2026-05-17T03:00:00.000Z'),
  ('3757eba0-05c7-4e7c-9f92-982c83d03376', 'fe52776d-b036-46d9-867e-3b4aac300e5b', 'Dầu gội tinh dầu bưởi giảm rụng tóc', 'Pomelo-oil anti-hair-fall shampoo', 'dau-goi-buoi', 'Tinh dầu vỏ bưởi, không silicone.', 'Pomelo peel oil, silicone-free.', 'Tinh dầu vỏ bưởi, không silicone.

Dầu gội tinh dầu bưởi giảm rụng tóc của Hoa Sen được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Pomelo peel oil, silicone-free.

The pomelo-oil anti-hair-fall shampoo by Hoa Sen is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Hoa Sen', 'hidden', 3340, 4.6, 371, '2026-10-19T03:00:00.000Z'),
  ('e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', '08a27477-949c-4462-8983-b86778015e98', 'Thảm yoga TPE 2 lớp dày 6mm', '6 mm two-layer TPE yoga mat', 'tham-yoga-tpe-6mm', 'Bám tốt, không mùi, kèm túi đựng.', 'Grippy, odour-free, bag included.', 'Bám tốt, không mùi, kèm túi đựng.

Thảm yoga TPE 2 lớp dày 6mm của Khỏe+ được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Grippy, odour-free, bag included.

The 6 mm two-layer tpe yoga mat by Khỏe+ is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Khỏe+', 'active', 1670, 4.7, 186, '2026-11-29T03:00:00.000Z'),
  ('157e1b65-0a35-457e-b286-751a2b25d07f', '08a27477-949c-4462-8983-b86778015e98', 'Tạ tay bọc cao su (cặp)', 'Rubber-coated dumbbells (pair)', 'ta-tay-boc-cao-su', 'Bọc cao su chống trơn, không làm xước sàn.', 'Non-slip coating that protects floors.', 'Bọc cao su chống trơn, không làm xước sàn.

Tạ tay bọc cao su (cặp) của Khỏe+ được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Non-slip coating that protects floors.

The rubber-coated dumbbells (pair) by Khỏe+ is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Khỏe+', 'active', 980, 4.6, 109, '2026-07-14T03:00:00.000Z'),
  ('d9bbedbb-5d6f-423b-b977-5ecab827cd22', '08a27477-949c-4462-8983-b86778015e98', 'Bình nước thể thao 1 lít có vạch giờ', '1-litre sports bottle with time markers', 'binh-nuoc-the-thao-1l', 'Nhựa Tritan không BPA, nắp bật một tay.', 'BPA-free Tritan, one-hand flip lid.', 'Nhựa Tritan không BPA, nắp bật một tay.

Bình nước thể thao 1 lít có vạch giờ của Khỏe+ được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'BPA-free Tritan, one-hand flip lid.

The 1-litre sports bottle with time markers by Khỏe+ is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Khỏe+', 'active', 2010, 4.5, 223, '2026-09-02T03:00:00.000Z'),
  ('8c012232-de85-4a71-bb81-a0e72893c172', '08a27477-949c-4462-8983-b86778015e98', 'Dây nhảy đếm số điện tử', 'Digital counting skipping rope', 'day-nhay-dem-so', 'Đếm vòng, tính calo, dây chỉnh độ dài.', 'Counts jumps and calories, adjustable.', 'Đếm vòng, tính calo, dây chỉnh độ dài.

Dây nhảy đếm số điện tử của Khỏe+ được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Counts jumps and calories, adjustable.

The digital counting skipping rope by Khỏe+ is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Khỏe+', 'active', 760, 4.4, 84, '2026-06-25T03:00:00.000Z'),
  ('9cb5d888-6f22-4193-884e-73a0fc3df3b4', '08a27477-949c-4462-8983-b86778015e98', 'Lều cắm trại tự bung 4 người', '4-person pop-up camping tent', 'leu-cam-trai-4-nguoi', 'Tự bung trong 30 giây, chống mưa nhẹ.', 'Pops up in 30 seconds, light-rain proof.', 'Tự bung trong 30 giây, chống mưa nhẹ.

Lều cắm trại tự bung 4 người của Phượt được chọn lọc cho nhu cầu dùng hằng ngày. Sản phẩm được kiểm tra trước khi đóng gói, giao kèm hóa đơn bán lẻ.

Hướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.', 'Pops up in 30 seconds, light-rain proof.

The 4-person pop-up camping tent by Phượt is picked for everyday use. Every item is checked before packing and ships with a sales receipt.

Care: keep in a cool, dry place away from direct sunlight.', 'Phượt', 'active', 280, 4.7, 31, '2026-10-07T03:00:00.000Z')
on conflict (id) do nothing;

-- Ảnh sản phẩm (tạm dùng ảnh minh họa trong public/mock/; sẽ chuyển sang Supabase Storage)
insert into public.product_images (id, product_id, url, alt, sort_order) values
  ('9c34649b-d410-4ff2-a5e5-314eaa731b06', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', '/mock/products/ao-thun-cotton-co-tron-1.svg', 'Áo thun cotton cổ tròn basic', 0),
  ('8e5abe74-9936-4f8b-ac3e-b74fbeca93df', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', '/mock/products/ao-thun-cotton-co-tron-2.svg', 'Áo thun cotton cổ tròn basic', 1),
  ('6b9d44e5-f94e-425d-93c0-f193c7893229', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', '/mock/products/ao-thun-cotton-co-tron-3.svg', 'Áo thun cotton cổ tròn basic', 2),
  ('8b8a8ba9-6406-401f-94de-18c392f082ad', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', '/mock/products/ao-so-mi-linen-tay-dai-1.svg', 'Áo sơ mi linen tay dài', 0),
  ('5c220a31-4664-47f5-be9e-87a9b167357b', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', '/mock/products/ao-so-mi-linen-tay-dai-2.svg', 'Áo sơ mi linen tay dài', 1),
  ('5fe30865-1cb7-4136-bb02-79fb4c60b658', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', '/mock/products/ao-so-mi-linen-tay-dai-3.svg', 'Áo sơ mi linen tay dài', 2),
  ('b1fbf0a9-e3f9-4ef6-a389-76d2ad26dab0', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', '/mock/products/ao-khoac-gio-chong-nuoc-1.svg', 'Áo khoác gió chống nước 2 lớp', 0),
  ('c77c6a79-e24d-4326-a420-e3a6eb02b13f', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', '/mock/products/ao-khoac-gio-chong-nuoc-2.svg', 'Áo khoác gió chống nước 2 lớp', 1),
  ('a477120b-f756-43f8-8566-8b3e2849f745', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', '/mock/products/ao-khoac-gio-chong-nuoc-3.svg', 'Áo khoác gió chống nước 2 lớp', 2),
  ('f6db6442-0b8b-4a10-98f7-3b83e83f604f', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', '/mock/products/ba-lo-canvas-di-hoc-1.svg', 'Ba lô canvas đựng laptop 15.6 inch', 0),
  ('b1cd583b-ccd8-4e3c-977f-ac845b530239', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', '/mock/products/ba-lo-canvas-di-hoc-2.svg', 'Ba lô canvas đựng laptop 15.6 inch', 1),
  ('710e07d1-58a9-44ee-8960-9a958ca3ba18', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', '/mock/products/ba-lo-canvas-di-hoc-3.svg', 'Ba lô canvas đựng laptop 15.6 inch', 2),
  ('4f4146c9-ec18-403a-9823-1d16226e8434', '017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', '/mock/products/kinh-mat-phan-cuc-1.svg', 'Kính mát phân cực gọng vuông', 0),
  ('6aa2621e-e85e-4533-996f-6efd4f06fa88', '017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', '/mock/products/kinh-mat-phan-cuc-2.svg', 'Kính mát phân cực gọng vuông', 1),
  ('2ca6aa5d-ce3b-4af9-8d2c-9fced6529c6b', '017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', '/mock/products/kinh-mat-phan-cuc-3.svg', 'Kính mát phân cực gọng vuông', 2),
  ('86f52de0-6412-44bb-9fc6-6d59c61da8ec', '78a72cc5-aba9-42c6-9fd3-369071a55f85', '/mock/products/giay-sneaker-trang-1.svg', 'Giày sneaker trắng đế cao su', 0),
  ('a286ddee-90a2-4675-8a24-cb633f174a01', '78a72cc5-aba9-42c6-9fd3-369071a55f85', '/mock/products/giay-sneaker-trang-2.svg', 'Giày sneaker trắng đế cao su', 1),
  ('f60ed3f4-f938-49ab-8503-1afb48789f9f', '78a72cc5-aba9-42c6-9fd3-369071a55f85', '/mock/products/giay-sneaker-trang-3.svg', 'Giày sneaker trắng đế cao su', 2),
  ('d2c42f8b-3b2c-4b17-a546-9902e84b89f3', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', '/mock/products/dep-quai-ngang-eva-1.svg', 'Dép quai ngang EVA siêu nhẹ', 0),
  ('fc86adec-0911-41e2-8373-a1bec3ded3b4', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', '/mock/products/dep-quai-ngang-eva-2.svg', 'Dép quai ngang EVA siêu nhẹ', 1),
  ('5251b620-be7c-4ece-a493-f84fef89f898', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', '/mock/products/dep-quai-ngang-eva-3.svg', 'Dép quai ngang EVA siêu nhẹ', 2),
  ('26289819-1411-459d-90f2-3a9a0e7f68f2', '4939ac30-ccee-4887-b5a7-885c2117f378', '/mock/products/dong-ho-day-da-nam-1.svg', 'Đồng hồ dây da mặt tròn tối giản', 0),
  ('e4df9b4b-5592-419b-a09e-2f8ed3a7bda2', '4939ac30-ccee-4887-b5a7-885c2117f378', '/mock/products/dong-ho-day-da-nam-2.svg', 'Đồng hồ dây da mặt tròn tối giản', 1),
  ('8412b00d-86a6-4228-a575-72ad127e6ad1', '4939ac30-ccee-4887-b5a7-885c2117f378', '/mock/products/dong-ho-day-da-nam-3.svg', 'Đồng hồ dây da mặt tròn tối giản', 2),
  ('38901656-c8bd-4faf-b408-f0b0bf9c3ba9', '322a7549-e324-48ae-99c0-c71f6ce0b0c3', '/mock/products/vi-da-nam-gap-doi-1.svg', 'Ví da bò gập đôi', 0),
  ('b574a09e-a6fc-4af1-bf41-fca5b70ab48c', '322a7549-e324-48ae-99c0-c71f6ce0b0c3', '/mock/products/vi-da-nam-gap-doi-2.svg', 'Ví da bò gập đôi', 1),
  ('3a9803f0-d50d-4a50-bc3c-96c056f26bb2', '322a7549-e324-48ae-99c0-c71f6ce0b0c3', '/mock/products/vi-da-nam-gap-doi-3.svg', 'Ví da bò gập đôi', 2),
  ('f73899c5-0a28-4831-94bc-c6f3cb283b4e', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', '/mock/products/o-gap-tu-dong-1.svg', 'Ô gấp tự động chống tia UV', 0),
  ('360c2a86-e45d-4857-9b4a-51feec25d180', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', '/mock/products/o-gap-tu-dong-2.svg', 'Ô gấp tự động chống tia UV', 1),
  ('e20471c4-a611-4fde-a343-3803a7bf82fc', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', '/mock/products/o-gap-tu-dong-3.svg', 'Ô gấp tự động chống tia UV', 2),
  ('62d9af90-bb06-435f-8152-a6f6ad38e5a6', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', '/mock/products/noi-chien-khong-dau-5l-1.svg', 'Nồi chiên không dầu 5 lít', 0),
  ('e9efd1b7-5d0d-4344-bf80-bf7132973921', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', '/mock/products/noi-chien-khong-dau-5l-2.svg', 'Nồi chiên không dầu 5 lít', 1),
  ('273ec0d2-c395-4030-b367-93c6b61e78e7', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', '/mock/products/noi-chien-khong-dau-5l-3.svg', 'Nồi chiên không dầu 5 lít', 2),
  ('48e418e8-65bd-439e-97b0-29d7a1580c62', 'e28aa9da-9d85-4290-b008-34a6fafc0370', '/mock/products/binh-giu-nhiet-750ml-1.svg', 'Bình giữ nhiệt inox 304 dung tích 750ml', 0),
  ('678f2311-1621-4c7e-ba3b-ca42ad792217', 'e28aa9da-9d85-4290-b008-34a6fafc0370', '/mock/products/binh-giu-nhiet-750ml-2.svg', 'Bình giữ nhiệt inox 304 dung tích 750ml', 1),
  ('fb449112-6eee-4649-bb67-b735421ef6a3', 'e28aa9da-9d85-4290-b008-34a6fafc0370', '/mock/products/binh-giu-nhiet-750ml-3.svg', 'Bình giữ nhiệt inox 304 dung tích 750ml', 2),
  ('7d4a09c9-62f2-479b-9f92-eedb580aaa9b', 'ba556154-a38d-4bbc-a5ad-545229d2a521', '/mock/products/bo-dao-inox-5-mon-1.svg', 'Bộ dao nhà bếp inox 5 món', 0),
  ('094883cb-a8e0-48b6-9e87-20f884795b55', 'ba556154-a38d-4bbc-a5ad-545229d2a521', '/mock/products/bo-dao-inox-5-mon-2.svg', 'Bộ dao nhà bếp inox 5 món', 1),
  ('fde00e57-5e17-4142-b27a-2d5bdb0e162a', 'ba556154-a38d-4bbc-a5ad-545229d2a521', '/mock/products/bo-dao-inox-5-mon-3.svg', 'Bộ dao nhà bếp inox 5 món', 2),
  ('69adad90-052e-4863-92ac-736154625100', '22724bca-184c-4394-8a14-bd6ea78d63ef', '/mock/products/den-ban-led-chong-can-1.svg', 'Đèn bàn LED chống cận 3 chế độ', 0),
  ('ed16c466-31ba-4a86-9f9e-96bf8df5347b', '22724bca-184c-4394-8a14-bd6ea78d63ef', '/mock/products/den-ban-led-chong-can-2.svg', 'Đèn bàn LED chống cận 3 chế độ', 1),
  ('ced0b174-7af3-4da8-9d54-8c0db89fcc17', '22724bca-184c-4394-8a14-bd6ea78d63ef', '/mock/products/den-ban-led-chong-can-3.svg', 'Đèn bàn LED chống cận 3 chế độ', 2),
  ('1581afe7-b96c-4964-976d-47b74f4dfffe', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', '/mock/products/bo-chan-ga-cotton-1.svg', 'Bộ chăn ga gối cotton Hàn', 0),
  ('00561c28-407c-4ff8-b34f-1617ba91bac9', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', '/mock/products/bo-chan-ga-cotton-2.svg', 'Bộ chăn ga gối cotton Hàn', 1),
  ('524fdf0d-c4e9-4277-8b27-2f38557c408f', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', '/mock/products/bo-chan-ga-cotton-3.svg', 'Bộ chăn ga gối cotton Hàn', 2),
  ('42216978-8dad-4588-befd-7c4d6a3ad9c1', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', '/mock/products/ta-quan-em-be-1.svg', 'Tã quần siêu thấm cho bé', 0),
  ('1e3bce8e-d6b0-4fd4-8eec-7c9f507778c6', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', '/mock/products/ta-quan-em-be-2.svg', 'Tã quần siêu thấm cho bé', 1),
  ('1ab9e6f0-8e99-41a3-9ebf-1d3eaccf30ee', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', '/mock/products/ta-quan-em-be-3.svg', 'Tã quần siêu thấm cho bé', 2),
  ('5c791393-e7cc-47bc-9e22-b9f6442b3097', 'f81b919a-cdc6-430f-96c2-463e92454ecb', '/mock/products/binh-sua-ppsu-240ml-1.svg', 'Bình sữa PPSU cổ rộng 240ml', 0),
  ('a169688d-6d7d-4841-841c-446a690da9c2', 'f81b919a-cdc6-430f-96c2-463e92454ecb', '/mock/products/binh-sua-ppsu-240ml-2.svg', 'Bình sữa PPSU cổ rộng 240ml', 1),
  ('32853a30-15db-48db-bcc1-31712ece8f16', 'f81b919a-cdc6-430f-96c2-463e92454ecb', '/mock/products/binh-sua-ppsu-240ml-3.svg', 'Bình sữa PPSU cổ rộng 240ml', 2),
  ('67465933-decf-4e58-82c5-04af35c6e90f', 'd68f7665-cb16-4b48-ab2c-1310f55f94cc', '/mock/products/do-choi-xep-hinh-go-1.svg', 'Đồ chơi xếp hình gỗ 100 chi tiết', 0),
  ('005753b5-f135-4090-8d3c-62fa4349c57d', 'd68f7665-cb16-4b48-ab2c-1310f55f94cc', '/mock/products/do-choi-xep-hinh-go-2.svg', 'Đồ chơi xếp hình gỗ 100 chi tiết', 1),
  ('735a3f66-45b9-4282-9c51-14095ac5900f', 'd68f7665-cb16-4b48-ab2c-1310f55f94cc', '/mock/products/do-choi-xep-hinh-go-3.svg', 'Đồ chơi xếp hình gỗ 100 chi tiết', 2),
  ('8de89538-18f2-498d-bb06-274bbac7d360', '68f178ac-cd36-4715-ac86-bdaf27289297', '/mock/products/khan-sua-soi-tre-1.svg', 'Khăn sữa sợi tre (set 5 chiếc)', 0),
  ('aae952ca-209d-47a3-8b6a-f94005be66fc', '68f178ac-cd36-4715-ac86-bdaf27289297', '/mock/products/khan-sua-soi-tre-2.svg', 'Khăn sữa sợi tre (set 5 chiếc)', 1),
  ('57d03dae-cb31-4958-9826-2b0891f7d24b', '68f178ac-cd36-4715-ac86-bdaf27289297', '/mock/products/khan-sua-soi-tre-3.svg', 'Khăn sữa sợi tre (set 5 chiếc)', 2),
  ('0989391f-d6af-4337-ab65-c522fb6e6cd3', '3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', '/mock/products/sua-tam-goi-tre-em-1.svg', 'Sữa tắm gội 2 trong 1 cho bé', 0),
  ('a755c401-ae95-4e19-92e3-5177d74bbcd1', '3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', '/mock/products/sua-tam-goi-tre-em-2.svg', 'Sữa tắm gội 2 trong 1 cho bé', 1),
  ('1c0a93cb-1eaa-472e-a573-0d4e58a002f3', '3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', '/mock/products/sua-tam-goi-tre-em-3.svg', 'Sữa tắm gội 2 trong 1 cho bé', 2),
  ('bc9517b3-274c-43a6-b5af-e71faa38bb47', '21d80056-4723-497e-9819-6ebeaf870d34', '/mock/products/ca-phe-rang-xay-da-lat-1.svg', 'Cà phê Arabica Cầu Đất rang mộc', 0),
  ('6653a2ec-ed44-4fb3-99e5-a7dc57750068', '21d80056-4723-497e-9819-6ebeaf870d34', '/mock/products/ca-phe-rang-xay-da-lat-2.svg', 'Cà phê Arabica Cầu Đất rang mộc', 1),
  ('b30070d1-83c9-4ab7-8a42-676a7b0f2cd6', '21d80056-4723-497e-9819-6ebeaf870d34', '/mock/products/ca-phe-rang-xay-da-lat-3.svg', 'Cà phê Arabica Cầu Đất rang mộc', 2),
  ('6ede315c-122e-48d5-837f-096200325680', '98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', '/mock/products/gao-st25-1.svg', 'Gạo ST25 Sóc Trăng', 0),
  ('9406c443-2b34-4c6c-a147-8307a63ff85c', '98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', '/mock/products/gao-st25-2.svg', 'Gạo ST25 Sóc Trăng', 1),
  ('29ba7220-9e68-4a50-932f-2a78aad6824b', '98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', '/mock/products/gao-st25-3.svg', 'Gạo ST25 Sóc Trăng', 2),
  ('a2b8e47f-3f96-460c-b726-84345dd79499', '9c1aa43b-6d73-44df-8a9a-83d50af61036', '/mock/products/hat-dieu-rang-muoi-1.svg', 'Hạt điều rang muối Bình Phước', 0),
  ('30e4f7eb-07bd-4857-a762-eb8b669d194b', '9c1aa43b-6d73-44df-8a9a-83d50af61036', '/mock/products/hat-dieu-rang-muoi-2.svg', 'Hạt điều rang muối Bình Phước', 1),
  ('767e5561-8232-4266-bbe1-efce5d5a8a64', '9c1aa43b-6d73-44df-8a9a-83d50af61036', '/mock/products/hat-dieu-rang-muoi-3.svg', 'Hạt điều rang muối Bình Phước', 2),
  ('5f92d135-499f-4d99-ab62-663094c58c0e', '11614d2b-ef00-4e72-82cf-4889086fb889', '/mock/products/tra-o-long-bao-loc-1.svg', 'Trà ô long Bảo Lộc hút chân không', 0),
  ('0c3d0814-96af-4dc8-8cba-aa491e111d37', '11614d2b-ef00-4e72-82cf-4889086fb889', '/mock/products/tra-o-long-bao-loc-2.svg', 'Trà ô long Bảo Lộc hút chân không', 1),
  ('08e3c36c-ca25-4a1c-bf18-3e8b8ad96891', '11614d2b-ef00-4e72-82cf-4889086fb889', '/mock/products/tra-o-long-bao-loc-3.svg', 'Trà ô long Bảo Lộc hút chân không', 2),
  ('33efdabd-127f-4c81-94fd-b3e93337c5c8', '06aef3e9-4a40-41dd-b96f-92746c478dff', '/mock/products/banh-trang-phoi-suong-1.svg', 'Bánh tráng phơi sương Tây Ninh', 0),
  ('8fb78c8d-6fd5-47a3-9b01-7c0bebb9534c', '06aef3e9-4a40-41dd-b96f-92746c478dff', '/mock/products/banh-trang-phoi-suong-2.svg', 'Bánh tráng phơi sương Tây Ninh', 1),
  ('6088b9a7-2e21-4564-92f5-4b4626334c52', '06aef3e9-4a40-41dd-b96f-92746c478dff', '/mock/products/banh-trang-phoi-suong-3.svg', 'Bánh tráng phơi sương Tây Ninh', 2),
  ('b3641318-0cd7-41d7-9cd3-ec2837e2ec72', '1fc9f9ca-e985-45d3-a12b-76513a64116d', '/mock/products/tai-nghe-bluetooth-chong-on-1.svg', 'Tai nghe Bluetooth chống ồn chủ động', 0),
  ('3e172881-0b1c-4d59-ac64-de233a7a0387', '1fc9f9ca-e985-45d3-a12b-76513a64116d', '/mock/products/tai-nghe-bluetooth-chong-on-2.svg', 'Tai nghe Bluetooth chống ồn chủ động', 1),
  ('46daf682-6ac0-42d8-8d2d-6e320cc11e38', '1fc9f9ca-e985-45d3-a12b-76513a64116d', '/mock/products/tai-nghe-bluetooth-chong-on-3.svg', 'Tai nghe Bluetooth chống ồn chủ động', 2),
  ('bc24bb9d-2628-4abd-b979-6a7494c3dd7c', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', '/mock/products/sac-du-phong-20000mah-1.svg', 'Sạc dự phòng 20.000mAh sạc nhanh 22.5W', 0),
  ('b3ab12d7-9e65-4027-b4d4-89606ac5c248', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', '/mock/products/sac-du-phong-20000mah-2.svg', 'Sạc dự phòng 20.000mAh sạc nhanh 22.5W', 1),
  ('4a4e7f9d-51a8-4a3e-9b28-bad64f3de1c2', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', '/mock/products/sac-du-phong-20000mah-3.svg', 'Sạc dự phòng 20.000mAh sạc nhanh 22.5W', 2),
  ('5bd68405-baf7-4c4a-af17-f060fef88e3f', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', '/mock/products/chuot-khong-day-im-lang-1.svg', 'Chuột không dây click im lặng', 0),
  ('1445f99d-3001-4343-8680-9e532c53c380', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', '/mock/products/chuot-khong-day-im-lang-2.svg', 'Chuột không dây click im lặng', 1),
  ('2530f527-bc24-4619-84b1-16e80461ee2c', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', '/mock/products/chuot-khong-day-im-lang-3.svg', 'Chuột không dây click im lặng', 2),
  ('8a042d41-4d6d-4cf3-9901-b27fe767a943', 'ba75d5f2-ded8-4841-ae5d-a89bd69590de', '/mock/products/ban-phim-co-khong-day-1.svg', 'Bàn phím cơ không dây 75%', 0),
  ('d71936dc-3fb9-47ce-9799-803d60f77159', 'ba75d5f2-ded8-4841-ae5d-a89bd69590de', '/mock/products/ban-phim-co-khong-day-2.svg', 'Bàn phím cơ không dây 75%', 1),
  ('c0e1d5dc-eeba-4a22-8451-aa4bc1a8f5f4', 'ba75d5f2-ded8-4841-ae5d-a89bd69590de', '/mock/products/ban-phim-co-khong-day-3.svg', 'Bàn phím cơ không dây 75%', 2),
  ('c49f566b-5e4d-4ba2-8900-d2d389abb660', 'a790ef8e-557c-47aa-ba90-15b0bc0ece49', '/mock/products/loa-bluetooth-mini-1.svg', 'Loa Bluetooth mini chống nước IPX7', 0),
  ('6bda803e-6830-45ba-8f66-5c8bedd3d803', 'a790ef8e-557c-47aa-ba90-15b0bc0ece49', '/mock/products/loa-bluetooth-mini-2.svg', 'Loa Bluetooth mini chống nước IPX7', 1),
  ('eea04c9e-faf6-4f53-b19d-79e40c9182ed', 'a790ef8e-557c-47aa-ba90-15b0bc0ece49', '/mock/products/loa-bluetooth-mini-3.svg', 'Loa Bluetooth mini chống nước IPX7', 2),
  ('0228b6c3-1354-4a77-942f-aaf98e972467', 'b217de12-05d5-482a-8630-be50e7b32b63', '/mock/products/kem-chong-nang-spf50-1.svg', 'Kem chống nắng SPF50+ PA++++ dạng gel', 0),
  ('3c150535-ee17-4d38-a02b-cff1c8e0abb2', 'b217de12-05d5-482a-8630-be50e7b32b63', '/mock/products/kem-chong-nang-spf50-2.svg', 'Kem chống nắng SPF50+ PA++++ dạng gel', 1),
  ('1b89a377-c874-48a4-8733-78f5991591cb', 'b217de12-05d5-482a-8630-be50e7b32b63', '/mock/products/kem-chong-nang-spf50-3.svg', 'Kem chống nắng SPF50+ PA++++ dạng gel', 2),
  ('49363c9a-3f4b-4ebd-ae9c-4fcdb688e0cd', '03b6ed26-d745-4c63-909a-99a419de3f92', '/mock/products/sua-rua-mat-diu-nhe-1.svg', 'Sữa rửa mặt dịu nhẹ pH 5.5', 0),
  ('674addbe-7729-4ecc-a81c-3c2e6adfe8a3', '03b6ed26-d745-4c63-909a-99a419de3f92', '/mock/products/sua-rua-mat-diu-nhe-2.svg', 'Sữa rửa mặt dịu nhẹ pH 5.5', 1),
  ('a695fca3-8a31-44f0-8faf-4c5e86884baa', '03b6ed26-d745-4c63-909a-99a419de3f92', '/mock/products/sua-rua-mat-diu-nhe-3.svg', 'Sữa rửa mặt dịu nhẹ pH 5.5', 2),
  ('cae4d3a2-f7db-406f-a6fc-e6153350b535', '24f0f61e-03ec-4925-babf-10c4c9946f42', '/mock/products/son-duong-moi-mat-ong-1.svg', 'Son dưỡng môi sáp ong mật ong', 0),
  ('345ac100-a673-41d6-8e63-b0a935c8d700', '24f0f61e-03ec-4925-babf-10c4c9946f42', '/mock/products/son-duong-moi-mat-ong-2.svg', 'Son dưỡng môi sáp ong mật ong', 1),
  ('f5c92e16-eaad-40e7-a818-d575fda85315', '24f0f61e-03ec-4925-babf-10c4c9946f42', '/mock/products/son-duong-moi-mat-ong-3.svg', 'Son dưỡng môi sáp ong mật ong', 2),
  ('2460533d-2ca7-4164-ace3-430049ddb833', 'a24739aa-e936-4f5f-9be9-7b9480fd17ed', '/mock/products/nuoc-tay-trang-micellar-1.svg', 'Nước tẩy trang micellar 400ml', 0),
  ('3e8bed89-0bc1-4801-bb84-f5d7216d9171', 'a24739aa-e936-4f5f-9be9-7b9480fd17ed', '/mock/products/nuoc-tay-trang-micellar-2.svg', 'Nước tẩy trang micellar 400ml', 1),
  ('ff7fd7c9-2b79-49ef-9cb1-92d18bc1d380', 'a24739aa-e936-4f5f-9be9-7b9480fd17ed', '/mock/products/nuoc-tay-trang-micellar-3.svg', 'Nước tẩy trang micellar 400ml', 2),
  ('ca094d03-89f5-4d4b-8162-d579cd8697dc', '3757eba0-05c7-4e7c-9f92-982c83d03376', '/mock/products/dau-goi-buoi-1.svg', 'Dầu gội tinh dầu bưởi giảm rụng tóc', 0),
  ('f2cc753f-766d-47e0-a5f7-d8610a515afc', '3757eba0-05c7-4e7c-9f92-982c83d03376', '/mock/products/dau-goi-buoi-2.svg', 'Dầu gội tinh dầu bưởi giảm rụng tóc', 1),
  ('379806e6-a6da-4ed4-aa4b-42fea20731c3', '3757eba0-05c7-4e7c-9f92-982c83d03376', '/mock/products/dau-goi-buoi-3.svg', 'Dầu gội tinh dầu bưởi giảm rụng tóc', 2),
  ('eab765c2-a718-4420-bfbe-8633ca298c4d', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', '/mock/products/tham-yoga-tpe-6mm-1.svg', 'Thảm yoga TPE 2 lớp dày 6mm', 0),
  ('5a3be273-3eed-4264-af41-003662874b97', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', '/mock/products/tham-yoga-tpe-6mm-2.svg', 'Thảm yoga TPE 2 lớp dày 6mm', 1),
  ('b875ab23-b2cc-4a1f-bca8-9d49c7da407e', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', '/mock/products/tham-yoga-tpe-6mm-3.svg', 'Thảm yoga TPE 2 lớp dày 6mm', 2),
  ('7bad8016-304e-4f8d-959e-02a21859c663', '157e1b65-0a35-457e-b286-751a2b25d07f', '/mock/products/ta-tay-boc-cao-su-1.svg', 'Tạ tay bọc cao su (cặp)', 0),
  ('4a7384b7-069a-4906-a17d-6d6a92bf15a8', '157e1b65-0a35-457e-b286-751a2b25d07f', '/mock/products/ta-tay-boc-cao-su-2.svg', 'Tạ tay bọc cao su (cặp)', 1),
  ('5bf103ff-34d1-4fb0-9e08-fa9330510fb7', '157e1b65-0a35-457e-b286-751a2b25d07f', '/mock/products/ta-tay-boc-cao-su-3.svg', 'Tạ tay bọc cao su (cặp)', 2),
  ('5f25f764-7657-4019-bb78-ff100128e860', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', '/mock/products/binh-nuoc-the-thao-1l-1.svg', 'Bình nước thể thao 1 lít có vạch giờ', 0),
  ('4f096f09-b542-4914-867c-0e033b0aa043', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', '/mock/products/binh-nuoc-the-thao-1l-2.svg', 'Bình nước thể thao 1 lít có vạch giờ', 1),
  ('7f099ece-a80e-4dd1-b420-8a28504eb6d5', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', '/mock/products/binh-nuoc-the-thao-1l-3.svg', 'Bình nước thể thao 1 lít có vạch giờ', 2),
  ('a57567a2-7d6c-4914-bb90-5d4c3bb5a0f2', '8c012232-de85-4a71-bb81-a0e72893c172', '/mock/products/day-nhay-dem-so-1.svg', 'Dây nhảy đếm số điện tử', 0),
  ('63286e96-3413-4f3c-abb3-db26d0d5745c', '8c012232-de85-4a71-bb81-a0e72893c172', '/mock/products/day-nhay-dem-so-2.svg', 'Dây nhảy đếm số điện tử', 1),
  ('8c840df0-4dec-4a29-b76b-fac73f34b3f8', '8c012232-de85-4a71-bb81-a0e72893c172', '/mock/products/day-nhay-dem-so-3.svg', 'Dây nhảy đếm số điện tử', 2),
  ('5d2e0b9e-2438-4d99-ae64-a02be32c5346', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', '/mock/products/leu-cam-trai-4-nguoi-1.svg', 'Lều cắm trại tự bung 4 người', 0),
  ('c005fe7b-7f7c-4b02-bbfb-bcb2736dc191', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', '/mock/products/leu-cam-trai-4-nguoi-2.svg', 'Lều cắm trại tự bung 4 người', 1),
  ('62e38bb4-3963-4539-a0be-f6208343ff8b', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', '/mock/products/leu-cam-trai-4-nguoi-3.svg', 'Lều cắm trại tự bung 4 người', 2)
on conflict (id) do nothing;

-- Thông số kỹ thuật
insert into public.product_specs (id, product_id, name_vi, name_en, value_vi, value_en, sort_order) values
  ('f13e3527-010a-49db-bbbb-c6e6e7ecfdf5', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'Chất liệu', 'Material', '100% cotton', '100% cotton', 0),
  ('3fdbed63-6623-4190-8e29-eca801ad8250', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'Xuất xứ', 'Origin', 'Việt Nam', 'Vietnam', 1),
  ('d90e135d-9e87-4fbf-920e-cf05bebfcc1a', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'Kiểu dáng', 'Fit', 'Suông vừa', 'Regular fit', 2),
  ('29b64133-2e05-4eec-9544-5e39ab701187', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'Chất liệu', 'Material', 'Linen pha cotton', 'Linen-cotton blend', 0),
  ('c298beff-9dba-4071-be2c-d90a80615d92', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'Xuất xứ', 'Origin', 'Việt Nam', 'Vietnam', 1),
  ('df3ee487-bc73-437f-bcde-61b9626f8257', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'Chất liệu', 'Material', 'Polyester phủ chống thấm', 'Coated polyester', 0),
  ('0f518d10-2c91-48dd-8d3f-fb9fda543bed', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'Chống nước', 'Water resistance', 'Mưa nhỏ', 'Light rain', 1),
  ('1c146f5f-e119-40ac-82d7-6e25cd87fb9c', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'Xuất xứ', 'Origin', 'Việt Nam', 'Vietnam', 2),
  ('ec790821-4d8d-4348-926b-565b6ce75f43', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', 'Chất liệu', 'Material', 'Canvas 16 oz', '16 oz canvas', 0),
  ('d53d60b7-a8be-45cb-a12c-8f37da92618e', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', 'Kích thước', 'Dimensions', '44 × 30 × 14 cm', '44 × 30 × 14 cm', 1),
  ('d58e0ea0-bce6-46f2-8081-32ba82332682', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', 'Dung tích', 'Capacity', '22 lít', '22 litres', 2),
  ('5b092ce3-1192-4d75-b808-f27ba107d5b9', '017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', 'Tròng kính', 'Lens', 'Phân cực, UV400', 'Polarised, UV400', 0),
  ('3f762510-ce5b-4410-a23f-5eff2ef03693', '017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', 'Gọng', 'Frame', 'Nhựa TR90', 'TR90', 1),
  ('92c19b50-7c7a-4169-aa18-8e6602f5677b', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'Chất liệu', 'Material', 'Da tổng hợp', 'Synthetic leather', 0),
  ('aa51a454-0642-48bb-a208-b7e2a13317fc', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'Đế', 'Sole', 'Cao su đúc', 'Moulded rubber', 1),
  ('ed40ca1c-c7fd-4c14-97de-6f8c3bbbb3f2', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'Xuất xứ', 'Origin', 'Việt Nam', 'Vietnam', 2),
  ('0ef05e31-8233-4972-9916-c2b084aaabcd', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'Chất liệu', 'Material', 'EVA', 'EVA', 0),
  ('47e2a193-eb5b-486d-90f2-d290e7dd1080', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'Trọng lượng', 'Weight', '180 g/đôi', '180 g/pair', 1),
  ('a403c69f-c2b2-4b4e-89ba-223cc41c7e83', '4939ac30-ccee-4887-b5a7-885c2117f378', 'Bộ máy', 'Movement', 'Quartz Nhật Bản', 'Japanese quartz', 0),
  ('359b5d8c-98c5-480d-b03e-c76fb7535885', '4939ac30-ccee-4887-b5a7-885c2117f378', 'Đường kính', 'Case size', '40 mm', '40 mm', 1),
  ('2c41efd8-dfd3-469f-b3dc-50a7a3f45204', '4939ac30-ccee-4887-b5a7-885c2117f378', 'Chống nước', 'Water resistance', '3ATM', '3ATM', 2),
  ('8d58c108-2c11-4d6d-9578-020987a036a8', '4939ac30-ccee-4887-b5a7-885c2117f378', 'Bảo hành', 'Warranty', '12 tháng', '12 months', 3),
  ('fd6e6d9f-43c7-4ad0-b832-8615ae5e2c10', '322a7549-e324-48ae-99c0-c71f6ce0b0c3', 'Chất liệu', 'Material', 'Da bò thật', 'Genuine cowhide', 0),
  ('4323ab98-e500-4338-9e7a-f7765cf6aecb', '322a7549-e324-48ae-99c0-c71f6ce0b0c3', 'Kích thước', 'Dimensions', '11 × 9 cm', '11 × 9 cm', 1),
  ('913d852a-609b-49ab-a085-35df27905647', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', 'Đường kính tán', 'Canopy', '105 cm', '105 cm', 0),
  ('bf487c83-9bd6-4eda-90ba-69ee545d821d', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', 'Trọng lượng', 'Weight', '380 g', '380 g', 1),
  ('7eb95ba6-d6e9-4e12-baac-3faa088ab6cb', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', 'Dung tích', 'Capacity', '5 lít', '5 litres', 0),
  ('3975d17a-e8b7-4b42-bff4-635fc3a4ed49', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', 'Công suất', 'Power', '1500 W', '1500 W', 1),
  ('e3b5a6bd-3560-47d9-afeb-2600c07686d8', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', 'Bảo hành', 'Warranty', '12 tháng', '12 months', 2),
  ('1e9ec780-d0d5-4a10-b226-f68e5c7feba3', 'e28aa9da-9d85-4290-b008-34a6fafc0370', 'Chất liệu', 'Material', 'Inox 304', '304 stainless steel', 0),
  ('83fff84e-7bbd-401a-b77c-f6a4f0420336', 'e28aa9da-9d85-4290-b008-34a6fafc0370', 'Dung tích', 'Capacity', '750 ml', '750 ml', 1),
  ('4e1a1184-f6a9-4dac-8a28-ecc2ca7ba880', 'ba556154-a38d-4bbc-a5ad-545229d2a521', 'Chất liệu lưỡi', 'Blade', 'Thép 3Cr13', '3Cr13 steel', 0),
  ('a49d5d8b-dce9-4ac8-ab5a-2adc1da5a3e8', 'ba556154-a38d-4bbc-a5ad-545229d2a521', 'Bộ gồm', 'Includes', '5 dao + giá gỗ', '5 knives + block', 1),
  ('789ad066-c987-4725-9fe2-e1aa7d1ab18e', '22724bca-184c-4394-8a14-bd6ea78d63ef', 'Công suất', 'Power', '8 W', '8 W', 0),
  ('461965a1-c835-4b0b-81d2-f1f15c207c66', '22724bca-184c-4394-8a14-bd6ea78d63ef', 'Nhiệt độ màu', 'Colour temp.', '3000–6500 K', '3000–6500 K', 1),
  ('61cac6a2-3086-483a-88a2-9345656f1281', '22724bca-184c-4394-8a14-bd6ea78d63ef', 'Nguồn', 'Power source', 'USB-C', 'USB-C', 2),
  ('60ce16f2-72f8-45bc-8314-3e8a49f17c23', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', 'Chất liệu', 'Material', 'Cotton 100%', '100% cotton', 0),
  ('074ac1d8-b812-4d83-b424-2731f400eef1', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', 'Xuất xứ', 'Origin', 'Việt Nam', 'Vietnam', 1),
  ('007dc51a-54e2-4a64-88a6-ce3f2db1f0a5', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', 'Xuất xứ', 'Origin', 'Nhật Bản', 'Japan', 0),
  ('0f584489-1526-44f5-9074-2b4f3770e3e7', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', 'Loại', 'Type', 'Tã quần', 'Pull-ups', 1),
  ('5f917dc5-63ce-4a45-ab67-7a5587fd232c', 'f81b919a-cdc6-430f-96c2-463e92454ecb', 'Chất liệu', 'Material', 'PPSU, không BPA', 'PPSU, BPA-free', 0),
  ('68c7d9c9-0635-40d7-9ee0-6dac5e02aff4', 'f81b919a-cdc6-430f-96c2-463e92454ecb', 'Độ tuổi', 'Age', '0 tháng trở lên', '0 months+', 1),
  ('20efaf5f-a086-4676-b11e-735835e1ca82', 'd68f7665-cb16-4b48-ab2c-1310f55f94cc', 'Chất liệu', 'Material', 'Gỗ thông', 'Pine wood', 0),
  ('f66e00cd-129f-47fd-85ea-47d3186f966f', 'd68f7665-cb16-4b48-ab2c-1310f55f94cc', 'Độ tuổi', 'Age', 'Từ 3 tuổi', '3 years+', 1),
  ('50aa98ba-354c-41e8-a3e5-c41bbf5ccaa4', 'd68f7665-cb16-4b48-ab2c-1310f55f94cc', 'Số chi tiết', 'Pieces', '100', '100', 2),
  ('d5e506eb-dfd7-4d7c-b363-6d01c88fa16d', '68f178ac-cd36-4715-ac86-bdaf27289297', 'Chất liệu', 'Material', 'Sợi tre', 'Bamboo fibre', 0),
  ('1fd418d6-1cf9-403c-984a-0c4e299e95f2', '68f178ac-cd36-4715-ac86-bdaf27289297', 'Kích thước', 'Size', '30 × 30 cm', '30 × 30 cm', 1),
  ('99b8d76f-d7f6-4608-aa81-58d8e7340374', '3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', 'Thành phần nổi bật', 'Key ingredient', 'Hoa cúc', 'Chamomile', 0),
  ('4ea8016f-b2eb-4896-a675-751a378e6a75', '3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', 'Độ tuổi', 'Age', '0 tháng trở lên', '0 months+', 1),
  ('5bdcf064-0d09-4f2a-a3e2-f8eaecf09344', '21d80056-4723-497e-9819-6ebeaf870d34', 'Vùng trồng', 'Origin', 'Cầu Đất, Lâm Đồng', 'Cau Dat, Lam Dong', 0),
  ('48574307-78ee-40ea-9fcf-4cd018c4607c', '21d80056-4723-497e-9819-6ebeaf870d34', 'Độ rang', 'Roast', 'Vừa', 'Medium', 1),
  ('4c4d3f31-38ce-4e89-b839-9ea11a493fd9', '21d80056-4723-497e-9819-6ebeaf870d34', 'Hạn dùng', 'Shelf life', '12 tháng', '12 months', 2),
  ('2bb7fc50-d21a-4b43-9f7c-9f5ff97ae15b', '98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', 'Xuất xứ', 'Origin', 'Sóc Trăng', 'Soc Trang', 0),
  ('24bfea22-8f1d-406d-a535-4822fa814509', '98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', 'Hạn dùng', 'Shelf life', '12 tháng', '12 months', 1),
  ('bbc55eed-5479-4de1-9b5b-bbe86b233b1d', '9c1aa43b-6d73-44df-8a9a-83d50af61036', 'Xuất xứ', 'Origin', 'Bình Phước (nay thuộc Đồng Nai)', 'Binh Phuoc (now Dong Nai)', 0),
  ('8fec1de7-05c6-4ca0-8246-3e6d98c8e502', '9c1aa43b-6d73-44df-8a9a-83d50af61036', 'Hạn dùng', 'Shelf life', '6 tháng', '6 months', 1),
  ('43feb73e-708a-4bd8-b5cd-3cc5286377b4', '11614d2b-ef00-4e72-82cf-4889086fb889', 'Vùng trồng', 'Origin', 'Bảo Lộc, Lâm Đồng', 'Bao Loc, Lam Dong', 0),
  ('39514ddf-d36b-4397-9016-468922cc5ed0', '11614d2b-ef00-4e72-82cf-4889086fb889', 'Hạn dùng', 'Shelf life', '18 tháng', '18 months', 1),
  ('aa467322-5c70-4823-8bfa-5c553947bbf3', '06aef3e9-4a40-41dd-b96f-92746c478dff', 'Xuất xứ', 'Origin', 'Tây Ninh', 'Tay Ninh', 0),
  ('3bba4462-64f9-41e4-a4c5-541071501439', '06aef3e9-4a40-41dd-b96f-92746c478dff', 'Hạn dùng', 'Shelf life', '3 tháng', '3 months', 1),
  ('41190230-72df-45c8-990e-073e9d26486d', '1fc9f9ca-e985-45d3-a12b-76513a64116d', 'Kết nối', 'Connectivity', 'Bluetooth 5.3', 'Bluetooth 5.3', 0),
  ('9eb33746-d381-4b7d-98dd-02226c08d1db', '1fc9f9ca-e985-45d3-a12b-76513a64116d', 'Thời lượng pin', 'Battery life', '40 giờ', '40 hours', 1),
  ('3ac72c93-9ee6-475f-b405-d6a3b5aaef78', '1fc9f9ca-e985-45d3-a12b-76513a64116d', 'Bảo hành', 'Warranty', '12 tháng', '12 months', 2),
  ('2bb46842-3d83-4d4f-b720-9999c480e0c8', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', 'Dung lượng', 'Capacity', '20.000 mAh', '20,000 mAh', 0),
  ('b3788167-a1b7-4aa4-926e-8519f7e9ad0a', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', 'Công suất', 'Output', '22.5 W', '22.5 W', 1),
  ('f8ad8e12-8fab-4f9f-8d5b-842d5501d0b2', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', 'Bảo hành', 'Warranty', '12 tháng', '12 months', 2),
  ('b1e973a6-82b2-4f8b-a13d-8df591722e80', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', 'Kết nối', 'Connectivity', '2.4G + Bluetooth', '2.4G + Bluetooth', 0),
  ('1822826e-a7c9-49cd-a2b2-8ddf793144b0', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', 'DPI', 'DPI', '800–1600', '800–1600', 1),
  ('2a08f16c-3822-4f27-8e2b-926c35b74022', 'ba75d5f2-ded8-4841-ae5d-a89bd69590de', 'Bố cục', 'Layout', '75% – 82 phím', '75% – 82 keys', 0),
  ('203f8165-4380-46d1-a91a-81482ef164ef', 'ba75d5f2-ded8-4841-ae5d-a89bd69590de', 'Kết nối', 'Connectivity', 'USB-C, 2.4G, Bluetooth', 'USB-C, 2.4G, Bluetooth', 1),
  ('51b7e276-d50d-4afd-963e-a6768bf2292a', 'a790ef8e-557c-47aa-ba90-15b0bc0ece49', 'Chống nước', 'Water resistance', 'IPX7', 'IPX7', 0),
  ('6be10000-8137-4ce3-92ee-732f81a1dada', 'a790ef8e-557c-47aa-ba90-15b0bc0ece49', 'Thời lượng pin', 'Battery life', '12 giờ', '12 hours', 1),
  ('1ab9f1d9-aff0-4d09-bbf8-94174f55df09', 'b217de12-05d5-482a-8630-be50e7b32b63', 'Chỉ số chống nắng', 'Protection', 'SPF50+ PA++++', 'SPF50+ PA++++', 0),
  ('8eddfc83-b925-4fae-8a92-a1c546904c47', 'b217de12-05d5-482a-8630-be50e7b32b63', 'Loại da', 'Skin type', 'Mọi loại da', 'All skin types', 1),
  ('45150463-f74c-4e01-9fc7-72fe053ebc0e', 'b217de12-05d5-482a-8630-be50e7b32b63', 'Hạn dùng', 'Shelf life', '36 tháng', '36 months', 2),
  ('6f61f883-7273-4af6-b3c5-69d1aead59ae', '03b6ed26-d745-4c63-909a-99a419de3f92', 'Độ pH', 'pH', '5.5', '5.5', 0),
  ('909e285d-c1c3-4bf6-a816-e86f6bcc4d95', '03b6ed26-d745-4c63-909a-99a419de3f92', 'Loại da', 'Skin type', 'Da nhạy cảm', 'Sensitive skin', 1),
  ('5d30ae5e-5350-44cf-818c-8baaeff67cfb', '24f0f61e-03ec-4925-babf-10c4c9946f42', 'Thành phần', 'Ingredients', 'Sáp ong, mật ong, dầu dừa', 'Beeswax, honey, coconut oil', 0),
  ('d7e8b25e-bf58-4368-964f-8112469a90e8', 'a24739aa-e936-4f5f-9be9-7b9480fd17ed', 'Dung tích', 'Volume', '400 ml', '400 ml', 0),
  ('67bc2726-807b-41fb-8ad9-70619cdd72dd', 'a24739aa-e936-4f5f-9be9-7b9480fd17ed', 'Loại da', 'Skin type', 'Mọi loại da', 'All skin types', 1),
  ('9f7d1072-2fb8-4883-8cf8-1b5aa54a4d7a', '3757eba0-05c7-4e7c-9f92-982c83d03376', 'Thành phần nổi bật', 'Key ingredient', 'Tinh dầu vỏ bưởi', 'Pomelo peel oil', 0),
  ('edaf7a96-f3ea-4994-8374-f62065e8f465', '3757eba0-05c7-4e7c-9f92-982c83d03376', 'Xuất xứ', 'Origin', 'Việt Nam', 'Vietnam', 1),
  ('d7b6a077-1691-4c99-923d-ffc58748a9f8', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', 'Chất liệu', 'Material', 'TPE', 'TPE', 0),
  ('380839b9-fd40-45c2-9e84-593ea62c202b', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', 'Kích thước', 'Size', '183 × 61 cm', '183 × 61 cm', 1),
  ('fea79cfc-41f7-4e0c-8b0c-7c5c88af885d', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', 'Độ dày', 'Thickness', '6 mm', '6 mm', 2),
  ('8f91c7de-2850-407d-a221-21c6bfd11a47', '157e1b65-0a35-457e-b286-751a2b25d07f', 'Chất liệu', 'Material', 'Gang bọc cao su', 'Rubber-coated cast iron', 0),
  ('368cd6b1-c5d0-4505-9925-237335ea398b', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', 'Dung tích', 'Capacity', '1 lít', '1 litre', 0),
  ('8ce0d249-12e1-4cfb-b0ff-b3c84beeaaa6', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', 'Chất liệu', 'Material', 'Tritan', 'Tritan', 1),
  ('66ab485f-4215-4b51-8854-c11c5a2e72f0', '8c012232-de85-4a71-bb81-a0e72893c172', 'Chiều dài', 'Length', 'Tối đa 3 m', 'Up to 3 m', 0),
  ('4aa913e6-c175-479c-a260-a988ade5bc7c', '8c012232-de85-4a71-bb81-a0e72893c172', 'Pin', 'Battery', 'CR2032', 'CR2032', 1),
  ('df093171-436e-4658-9fe3-c825e3f24098', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', 'Sức chứa', 'Capacity', '3–4 người', '3–4 people', 0),
  ('6783f1de-770b-4416-bc5f-ef68515808ea', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', 'Kích thước', 'Size', '210 × 210 × 140 cm', '210 × 210 × 140 cm', 1),
  ('9903931e-33e2-4f4e-aa1b-ced3cf1376a2', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', 'Trọng lượng', 'Weight', '3,2 kg', '3.2 kg', 2)
on conflict (id) do nothing;

-- Lựa chọn và giá trị lựa chọn
insert into public.product_options (id, product_id, name_vi, name_en, sort_order) values
  ('6288f492-77a6-416c-be5f-d260e42edf5d', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'Kích cỡ', 'Size', 0),
  ('ca86e736-87cd-4616-b44b-2e31ffd2c675', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'Màu sắc', 'Colour', 1),
  ('0c14f02a-9f73-4f5b-9e8b-09ef89332339', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'Kích cỡ', 'Size', 0),
  ('f64a2295-1b10-44f4-9c68-4f904408c6c0', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'Màu sắc', 'Colour', 1),
  ('8fa293fd-f31b-44f4-8ada-a71929d8c3da', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'Kích cỡ', 'Size', 0),
  ('fd7d3400-46ef-4de8-8a78-63094d79b44b', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'Màu sắc', 'Colour', 1),
  ('1b2c4a32-98d0-4be5-9c56-e20e259d9313', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', 'Màu sắc', 'Colour', 0),
  ('0780c307-5f24-44fd-aa6c-c09214f4a64c', '017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', 'Màu gọng', 'Frame', 0),
  ('f1a7d370-22b0-426b-aa1d-2ae5e2cca1f4', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'Cỡ giày', 'Shoe size', 0),
  ('a9094171-a36b-4c79-acae-afbd2c394a18', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'Cỡ dép', 'Size', 0),
  ('9148d93d-2c6e-4cf7-8f32-ede9f0650df4', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'Màu sắc', 'Colour', 1),
  ('c7a9cada-0b86-4a64-bf70-bd45b08541c9', '4939ac30-ccee-4887-b5a7-885c2117f378', 'Màu dây', 'Strap', 0),
  ('e2f44a24-53a3-49dc-9287-bab5bcc5689b', '322a7549-e324-48ae-99c0-c71f6ce0b0c3', 'Màu sắc', 'Colour', 0),
  ('742a6dc0-2719-45e4-a96f-a98b051f5404', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', 'Màu sắc', 'Colour', 0),
  ('9c66b9f8-d016-4a21-a480-f2a1ec36095d', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', 'Màu sắc', 'Colour', 0),
  ('c657ec6e-d01f-4dde-af6c-e910ae023664', 'e28aa9da-9d85-4290-b008-34a6fafc0370', 'Màu sắc', 'Colour', 0),
  ('8fc85673-0b4b-4b90-9dd1-952ea84f56a5', '22724bca-184c-4394-8a14-bd6ea78d63ef', 'Màu sắc', 'Colour', 0),
  ('1e85d0f8-84dc-4b7d-95bf-25186c831c1d', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', 'Kích thước', 'Size', 0),
  ('f34183e2-b091-4faf-a982-0e46906960a2', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', 'Màu sắc', 'Colour', 1),
  ('1bb27dc3-e65c-47d2-b686-8b2088c2ff5c', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', 'Cỡ', 'Size', 0),
  ('0d80ab84-fedb-4257-bdce-59815a7ccabe', 'f81b919a-cdc6-430f-96c2-463e92454ecb', 'Dung tích', 'Capacity', 0),
  ('fdb251a3-8b6c-4f80-84b3-4d20d54ad16e', '3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', 'Dung tích', 'Volume', 0),
  ('c96d5761-01fc-47be-a010-3a8242e38c41', '21d80056-4723-497e-9819-6ebeaf870d34', 'Khối lượng', 'Weight', 0),
  ('70b93e8d-863f-4f1f-8689-22fa30ad8aeb', '21d80056-4723-497e-9819-6ebeaf870d34', 'Dạng', 'Grind', 1),
  ('37d87201-f0f5-4f2e-862a-8293a0cb7aac', '98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', 'Khối lượng', 'Weight', 0),
  ('0f86534d-d9d9-4656-a892-832594fdccff', '9c1aa43b-6d73-44df-8a9a-83d50af61036', 'Khối lượng', 'Weight', 0),
  ('7fb394ed-cdcf-449b-b1cc-f3f2a51e94f4', '11614d2b-ef00-4e72-82cf-4889086fb889', 'Khối lượng', 'Weight', 0),
  ('3e0526c1-bddd-42ba-91a3-58d2f7b75eba', '06aef3e9-4a40-41dd-b96f-92746c478dff', 'Quy cách', 'Pack', 0),
  ('ac668e67-662a-4728-a86d-1d4c0baf3751', '1fc9f9ca-e985-45d3-a12b-76513a64116d', 'Màu sắc', 'Colour', 0),
  ('89f7b1f1-1ec6-4573-97e2-eee9d99ac613', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', 'Màu sắc', 'Colour', 0),
  ('39d4e455-9b2a-46a5-b932-f5d853e74641', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', 'Màu sắc', 'Colour', 0),
  ('cd343e5f-36ce-44ee-a1f0-ba74e5ba088d', 'ba75d5f2-ded8-4841-ae5d-a89bd69590de', 'Switch', 'Switch', 0),
  ('d008b1ac-4048-4021-bd67-dc4af3d89499', 'a790ef8e-557c-47aa-ba90-15b0bc0ece49', 'Màu sắc', 'Colour', 0),
  ('547a9151-8216-4418-960e-7566d3368533', 'b217de12-05d5-482a-8630-be50e7b32b63', 'Dung tích', 'Volume', 0),
  ('82f6cb95-0eee-4e9c-b945-c4a9c5e154f6', '03b6ed26-d745-4c63-909a-99a419de3f92', 'Dung tích', 'Volume', 0),
  ('e616b6b4-06d3-40f1-a17f-fd34b26dc749', '24f0f61e-03ec-4925-babf-10c4c9946f42', 'Màu', 'Shade', 0),
  ('9c0ec79d-55a1-4a28-81ec-94c0a6ab4646', '3757eba0-05c7-4e7c-9f92-982c83d03376', 'Dung tích', 'Volume', 0),
  ('d401d716-d876-4fb1-9ac1-a05b359304d0', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', 'Màu sắc', 'Colour', 0),
  ('89f44076-6c41-4dc2-a292-0de0603631d8', '157e1b65-0a35-457e-b286-751a2b25d07f', 'Trọng lượng', 'Weight', 0),
  ('0a33411d-a67b-44e0-8444-99d3dec8af1e', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', 'Màu sắc', 'Colour', 0),
  ('874d0db9-7047-4522-b264-7650c8afd11c', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', 'Màu sắc', 'Colour', 0)
on conflict (id) do nothing;
insert into public.product_option_values (id, option_id, value_vi, value_en, sort_order) values
  ('ebcce51e-a13e-4f04-9799-01c0ae7d1c02', '6288f492-77a6-416c-be5f-d260e42edf5d', 'S', 'S', 0),
  ('c560992e-a1d0-47e7-a947-810fe815f2a9', '6288f492-77a6-416c-be5f-d260e42edf5d', 'M', 'M', 1),
  ('9896aa5b-2258-4c59-8693-0504a03e04b3', '6288f492-77a6-416c-be5f-d260e42edf5d', 'L', 'L', 2),
  ('3a675c75-dd55-427e-a548-85c4644373a3', '6288f492-77a6-416c-be5f-d260e42edf5d', 'XL', 'XL', 3),
  ('d227f054-2ac2-4628-8c82-408cf76df82d', 'ca86e736-87cd-4616-b44b-2e31ffd2c675', 'Trắng', 'White', 0),
  ('ee913ec8-e188-4d5c-9e0a-35d2e54f6123', 'ca86e736-87cd-4616-b44b-2e31ffd2c675', 'Đen', 'Black', 1),
  ('4e2ec60a-e2d7-460d-8d9b-6297aba9a9fd', 'ca86e736-87cd-4616-b44b-2e31ffd2c675', 'Xanh navy', 'Navy', 2),
  ('20343816-1f50-4482-a2f6-b82ec6bc3f3e', '0c14f02a-9f73-4f5b-9e8b-09ef89332339', 'S', 'S', 0),
  ('28f195f2-0883-4f53-baea-2200a33a85bf', '0c14f02a-9f73-4f5b-9e8b-09ef89332339', 'M', 'M', 1),
  ('a07d6432-74d8-49e4-83b5-e53ccb3296b5', '0c14f02a-9f73-4f5b-9e8b-09ef89332339', 'L', 'L', 2),
  ('e9f39a41-a946-41c0-826c-451900befd00', '0c14f02a-9f73-4f5b-9e8b-09ef89332339', 'XL', 'XL', 3),
  ('94e06694-881f-4983-82cc-0916d3869c88', 'f64a2295-1b10-44f4-9c68-4f904408c6c0', 'Be', 'Beige', 0),
  ('15734832-9cb7-45f5-84fe-325ea6018e24', 'f64a2295-1b10-44f4-9c68-4f904408c6c0', 'Trắng', 'White', 1),
  ('d92c3c74-d478-4b30-bd9f-e729da211968', '8fa293fd-f31b-44f4-8ada-a71929d8c3da', 'S', 'S', 0),
  ('11a6cf4a-dd96-4a05-85da-dfd42c2cbb7d', '8fa293fd-f31b-44f4-8ada-a71929d8c3da', 'M', 'M', 1),
  ('fbdc2b4d-1c4a-45da-a19e-5f8ca37b4a52', '8fa293fd-f31b-44f4-8ada-a71929d8c3da', 'L', 'L', 2),
  ('4ae063c9-4d23-4c2b-8a08-9a7744cf4f90', '8fa293fd-f31b-44f4-8ada-a71929d8c3da', 'XL', 'XL', 3),
  ('0402c2f2-9efd-4634-84cb-bce9f05ac61e', 'fd7d3400-46ef-4de8-8a78-63094d79b44b', 'Xanh rêu', 'Olive', 0),
  ('01c27391-9bd2-4cbe-a8fa-bff366357c48', 'fd7d3400-46ef-4de8-8a78-63094d79b44b', 'Đen', 'Black', 1),
  ('d53708a0-08ed-4d6b-ac54-e75d69c04808', '1b2c4a32-98d0-4be5-9c56-e20e259d9313', 'Nâu bò', 'Tan', 0),
  ('6470dfb7-2f24-4b30-bf56-785da52458a5', '1b2c4a32-98d0-4be5-9c56-e20e259d9313', 'Xám', 'Grey', 1),
  ('4f8b8498-23da-4800-ac86-f4d3611649ae', '1b2c4a32-98d0-4be5-9c56-e20e259d9313', 'Đen', 'Black', 2),
  ('bfd6ef7d-1793-48ca-8ebc-412a52358f16', '0780c307-5f24-44fd-aa6c-c09214f4a64c', 'Đen nhám', 'Matte black', 0),
  ('b9bd57e7-69f1-4433-82bc-442a32bbfb6a', '0780c307-5f24-44fd-aa6c-c09214f4a64c', 'Đồi mồi', 'Tortoise', 1),
  ('eb3b82ef-315f-4810-9836-6925a2c85e6e', 'f1a7d370-22b0-426b-aa1d-2ae5e2cca1f4', '38', '38', 0),
  ('344dbe50-60dd-4d7c-8f6a-9a10adae6769', 'f1a7d370-22b0-426b-aa1d-2ae5e2cca1f4', '39', '39', 1),
  ('333292a5-31ac-47ec-a610-657bc43c43af', 'f1a7d370-22b0-426b-aa1d-2ae5e2cca1f4', '40', '40', 2),
  ('0da95d48-03c6-4891-8d3a-f0349fcae742', 'f1a7d370-22b0-426b-aa1d-2ae5e2cca1f4', '41', '41', 3),
  ('660e4e2a-cadc-4472-844b-635c3aa0ab41', 'f1a7d370-22b0-426b-aa1d-2ae5e2cca1f4', '42', '42', 4),
  ('789ea82a-1b22-4f61-ba3a-4588ec37a366', 'a9094171-a36b-4c79-acae-afbd2c394a18', '36-37', '36-37', 0),
  ('da3d647d-e0fa-49fd-86f5-7ccee8f01070', 'a9094171-a36b-4c79-acae-afbd2c394a18', '38-39', '38-39', 1),
  ('eb6e7eb2-157b-4b6c-9ef4-9d5f4c855887', 'a9094171-a36b-4c79-acae-afbd2c394a18', '40-41', '40-41', 2),
  ('b105e914-f693-4925-ae26-81f2bea8534c', 'a9094171-a36b-4c79-acae-afbd2c394a18', '42-43', '42-43', 3),
  ('a73e47b5-e22e-4fe1-8155-53bc59b05eb2', '9148d93d-2c6e-4cf7-8f32-ede9f0650df4', 'Kem', 'Cream', 0),
  ('74127753-3116-4725-9dcd-c1767a7af4f4', '9148d93d-2c6e-4cf7-8f32-ede9f0650df4', 'Đen', 'Black', 1),
  ('b921f394-591d-44f1-a78e-678f5efdd478', 'c7a9cada-0b86-4a64-bf70-bd45b08541c9', 'Nâu', 'Brown', 0),
  ('878c64d0-5b0b-4be0-9793-d47b5e904231', 'c7a9cada-0b86-4a64-bf70-bd45b08541c9', 'Đen', 'Black', 1),
  ('f52c7ee5-96d1-48b8-aeeb-09fd8c04a482', 'e2f44a24-53a3-49dc-9287-bab5bcc5689b', 'Nâu bò', 'Tan', 0),
  ('43ddf5cb-6b7f-47b7-b782-7719e1e2aad2', 'e2f44a24-53a3-49dc-9287-bab5bcc5689b', 'Đen', 'Black', 1),
  ('d6352cbd-421c-4814-82fc-228f4bd9a4ff', '742a6dc0-2719-45e4-a96f-a98b051f5404', 'Xanh dương', 'Blue', 0),
  ('6e2b1f9a-8d12-43d0-8356-cecc4d9f6734', '742a6dc0-2719-45e4-a96f-a98b051f5404', 'Đen', 'Black', 1),
  ('dc4e4b0f-0ad0-46a9-8f75-32c7f4b1b440', '742a6dc0-2719-45e4-a96f-a98b051f5404', 'Be', 'Beige', 2),
  ('695a8f04-3c7f-4e0c-9df6-da47e8249df2', '9c66b9f8-d016-4a21-a480-f2a1ec36095d', 'Đen', 'Black', 0),
  ('863811c0-9251-46ae-b27f-e54c208897bc', '9c66b9f8-d016-4a21-a480-f2a1ec36095d', 'Trắng kem', 'Cream', 1),
  ('5a7648db-4b50-4d44-a6d4-5046ba2928f9', 'c657ec6e-d01f-4dde-af6c-e910ae023664', 'Xanh mint', 'Mint', 0),
  ('3e79ed4c-0b05-469a-9df2-96aa706abebb', 'c657ec6e-d01f-4dde-af6c-e910ae023664', 'Hồng đào', 'Peach', 1),
  ('8243f0a0-85d9-4b99-af89-c5081a1f1b91', 'c657ec6e-d01f-4dde-af6c-e910ae023664', 'Đen', 'Black', 2),
  ('00cdbfed-7ba3-4d49-8f95-8ffd93dd4720', '8fc85673-0b4b-4b90-9dd1-952ea84f56a5', 'Trắng', 'White', 0),
  ('1c614d60-d979-4294-bc80-e672abed98ea', '8fc85673-0b4b-4b90-9dd1-952ea84f56a5', 'Đen', 'Black', 1),
  ('6b669e32-27a2-47b9-86a6-d79f500eff4c', '1e85d0f8-84dc-4b7d-95bf-25186c831c1d', '1m6 × 2m', '160 × 200 cm', 0),
  ('56a1e89b-a2eb-4eb7-bdb3-b29224acd546', '1e85d0f8-84dc-4b7d-95bf-25186c831c1d', '1m8 × 2m', '180 × 200 cm', 1),
  ('880b3002-48ef-4316-99ae-b3a3b22b26de', 'f34183e2-b091-4faf-a982-0e46906960a2', 'Xám nhạt', 'Light grey', 0),
  ('8506c2af-1820-438c-a7ae-8328291582ad', 'f34183e2-b091-4faf-a982-0e46906960a2', 'Xanh pastel', 'Pastel blue', 1),
  ('395e29de-24b6-4431-8d07-20eb7a806294', '1bb27dc3-e65c-47d2-b686-8b2088c2ff5c', 'M (6–11 kg) – 58 miếng', 'M (6–11 kg) – 58 pcs', 0),
  ('8caf2025-4158-451f-ab81-6a3963164a36', '1bb27dc3-e65c-47d2-b686-8b2088c2ff5c', 'L (9–14 kg) – 50 miếng', 'L (9–14 kg) – 50 pcs', 1),
  ('51f71800-293d-4f51-adbb-4562f7c3bdef', '1bb27dc3-e65c-47d2-b686-8b2088c2ff5c', 'XL (12–17 kg) – 44 miếng', 'XL (12–17 kg) – 44 pcs', 2),
  ('aa243b3c-97cb-4e04-8fd0-b67629fafb8c', '0d80ab84-fedb-4257-bdce-59815a7ccabe', '160 ml', '160 ml', 0),
  ('46fc10f2-d446-4891-bb99-b4851859a2bb', '0d80ab84-fedb-4257-bdce-59815a7ccabe', '240 ml', '240 ml', 1),
  ('03ff6e1d-753e-4abc-b52d-3e1f256a83d4', 'fdb251a3-8b6c-4f80-84b3-4d20d54ad16e', '250 ml', '250 ml', 0),
  ('cf7eef4b-f624-47e9-bea4-b5d2f29d6e58', 'fdb251a3-8b6c-4f80-84b3-4d20d54ad16e', '500 ml', '500 ml', 1),
  ('329a091a-5f8c-424d-b2d0-feb37348b13c', 'c96d5761-01fc-47be-a010-3a8242e38c41', '250 g', '250 g', 0),
  ('6c4cd1a0-d1d8-44a9-80ef-2b5df1a269ce', 'c96d5761-01fc-47be-a010-3a8242e38c41', '500 g', '500 g', 1),
  ('ba963b68-b89c-4881-844a-683f9a13af19', '70b93e8d-863f-4f1f-8689-22fa30ad8aeb', 'Xay pha phin', 'Ground for phin', 0),
  ('af576b97-5665-476d-92f1-e200be56c02c', '70b93e8d-863f-4f1f-8689-22fa30ad8aeb', 'Nguyên hạt', 'Whole bean', 1),
  ('5a09ccf6-f785-4537-844d-deae94e99f56', '37d87201-f0f5-4f2e-862a-8293a0cb7aac', '2 kg', '2 kg', 0),
  ('226fa662-2c69-48e3-ada8-e82a442d183f', '37d87201-f0f5-4f2e-862a-8293a0cb7aac', '5 kg', '5 kg', 1),
  ('e5ec3078-44c9-4d15-813c-714d877794ee', '0f86534d-d9d9-4656-a892-832594fdccff', '250 g', '250 g', 0),
  ('86bb0360-d366-452a-9a0a-29a1c96c8085', '0f86534d-d9d9-4656-a892-832594fdccff', '500 g', '500 g', 1),
  ('0ccb2d3a-2d78-4771-b4bb-d9208fc17da8', '7fb394ed-cdcf-449b-b1cc-f3f2a51e94f4', '200 g', '200 g', 0),
  ('1b2adaab-3459-4e4c-bbe8-a2f1d9e9f073', '7fb394ed-cdcf-449b-b1cc-f3f2a51e94f4', '500 g', '500 g', 1),
  ('95e024d2-eed8-4414-84b2-76cc0f07e751', '3e0526c1-bddd-42ba-91a3-58d2f7b75eba', 'Gói 500 g', '500 g pack', 0),
  ('432e9c02-d264-4e46-8242-1505cf0349e4', '3e0526c1-bddd-42ba-91a3-58d2f7b75eba', 'Combo 3 gói', '3-pack', 1),
  ('a80934d2-6c49-41d5-bb22-d7d27beded82', 'ac668e67-662a-4728-a86d-1d4c0baf3751', 'Đen', 'Black', 0),
  ('c9a2de04-c990-4a1f-90b2-1c8e0c9aebf3', 'ac668e67-662a-4728-a86d-1d4c0baf3751', 'Trắng ngà', 'Ivory', 1),
  ('a1e3c13d-214d-4583-9836-944f0cb69ae3', '89f7b1f1-1ec6-4573-97e2-eee9d99ac613', 'Đen', 'Black', 0),
  ('0ce25360-2adc-4622-a215-5d6486044472', '89f7b1f1-1ec6-4573-97e2-eee9d99ac613', 'Trắng', 'White', 1),
  ('61080c19-cb56-4b89-88fb-b76e1cde2653', '39d4e455-9b2a-46a5-b932-f5d853e74641', 'Xám', 'Grey', 0),
  ('a0605c97-f791-40a3-be00-5536a97f27b4', '39d4e455-9b2a-46a5-b932-f5d853e74641', 'Hồng', 'Pink', 1),
  ('3024a87c-e1cc-4d59-be9e-9dc44486444b', '39d4e455-9b2a-46a5-b932-f5d853e74641', 'Đen', 'Black', 2),
  ('2246bb15-e3f3-4b74-b2d9-a48f851f7935', 'cd343e5f-36ce-44ee-a1f0-ba74e5ba088d', 'Red (êm)', 'Red (linear)', 0),
  ('37aed618-c76e-4666-a4fa-874756697c74', 'cd343e5f-36ce-44ee-a1f0-ba74e5ba088d', 'Brown (khấc nhẹ)', 'Brown (tactile)', 1),
  ('0e0f59fe-24f2-4fca-93c5-0b7af0acf353', 'd008b1ac-4048-4021-bd67-dc4af3d89499', 'Đỏ', 'Red', 0),
  ('d4341f79-2255-4f63-813e-8dcadfb7d11f', 'd008b1ac-4048-4021-bd67-dc4af3d89499', 'Xanh', 'Blue', 1),
  ('2e756e4b-d1a5-466b-9918-51e65dfcb6b1', '547a9151-8216-4418-960e-7566d3368533', '50 ml', '50 ml', 0),
  ('089dd008-79d0-4093-a403-31fea16c2d36', '82f6cb95-0eee-4e9c-b945-c4a9c5e154f6', '150 ml', '150 ml', 0),
  ('b8cc9395-544a-49a9-8ac5-1c1a3cfcf986', '82f6cb95-0eee-4e9c-b945-c4a9c5e154f6', '300 ml', '300 ml', 1),
  ('01bac7c4-b84a-4991-858b-1120e247f969', 'e616b6b4-06d3-40f1-a17f-fd34b26dc749', 'Không màu', 'Clear', 0),
  ('b7e981da-ab95-4667-a973-9948375520a2', 'e616b6b4-06d3-40f1-a17f-fd34b26dc749', 'Hồng đào', 'Peach', 1),
  ('f95924bf-c0c1-4409-9c16-2f5c2e3e93d2', 'e616b6b4-06d3-40f1-a17f-fd34b26dc749', 'Đỏ mận', 'Plum', 2),
  ('37e54de2-f0c7-4f9d-985d-0cde43446485', '9c0ec79d-55a1-4a28-81ec-94c0a6ab4646', '300 ml', '300 ml', 0),
  ('6f96d96b-cf4c-4122-a783-92c3e82238a6', '9c0ec79d-55a1-4a28-81ec-94c0a6ab4646', '500 ml', '500 ml', 1),
  ('3b14af15-63a5-4fc5-976c-e3b6770791a4', 'd401d716-d876-4fb1-9ac1-a05b359304d0', 'Tím', 'Purple', 0),
  ('666ecd5a-bde6-456a-80a4-ff17303ef75e', 'd401d716-d876-4fb1-9ac1-a05b359304d0', 'Xanh ngọc', 'Teal', 1),
  ('a985972e-6490-4ec2-b00c-142eaa827bc6', 'd401d716-d876-4fb1-9ac1-a05b359304d0', 'Xám', 'Grey', 2),
  ('dce2f976-a068-4c18-aa14-8bf3b55e6562', '89f44076-6c41-4dc2-a292-0de0603631d8', '2 kg × 2', '2 kg × 2', 0),
  ('8dc9ed23-2a85-458a-a0b6-55caa91fa35c', '89f44076-6c41-4dc2-a292-0de0603631d8', '3 kg × 2', '3 kg × 2', 1),
  ('a42d6f55-f702-4d58-886a-2a265eb8f7b3', '89f44076-6c41-4dc2-a292-0de0603631d8', '5 kg × 2', '5 kg × 2', 2),
  ('30c13603-57d6-4e84-8d87-3e1686d86bc2', '0a33411d-a67b-44e0-8444-99d3dec8af1e', 'Xanh lá', 'Green', 0),
  ('4927fc79-1f1f-4cb2-a734-02a10411de61', '0a33411d-a67b-44e0-8444-99d3dec8af1e', 'Cam', 'Orange', 1),
  ('816f8e1f-c665-473b-8c9b-350c40a506cb', '0a33411d-a67b-44e0-8444-99d3dec8af1e', 'Trong suốt', 'Clear', 2),
  ('3cfe7c56-ff6d-4002-800f-f158e51ced5f', '874d0db9-7047-4522-b264-7650c8afd11c', 'Xanh rêu', 'Olive', 0),
  ('706692b5-908c-44c0-9afa-a9b338b24c54', '874d0db9-7047-4522-b264-7650c8afd11c', 'Cam đất', 'Terracotta', 1)
on conflict (id) do nothing;

-- Phân loại (giá, tồn kho)
insert into public.product_variants (id, product_id, sku, price, stock, low_stock_threshold, weight_grams, is_active, sort_order) values
  ('f744a057-1992-4a65-8f25-2fa00ffbb1b8', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-01', 159000, 0, 5, 266, true, 0),
  ('ccbe6339-b1b7-4dfa-98e1-48682dc74c75', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-02', 159000, 3, 5, 399, true, 1),
  ('011b4c76-6b9d-4655-bc41-c0e5863c7883', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-03', 159000, 51, 5, 1608, true, 2),
  ('d46d7e3a-8ee5-4c3a-b606-eab7300fa6ef', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-04', 159000, 120, 5, 1490, true, 3),
  ('0775e530-48cb-461b-8a53-b77f32aac79a', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-05', 159000, 18, 5, 1872, true, 4),
  ('094c2a3b-12e8-4dbd-94d5-c9304d59d2db', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-06', 159000, 48, 5, 2345, true, 5),
  ('940da848-812d-4940-8510-a2d2d8106f91', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-07', 159000, 4, 5, 1864, true, 6),
  ('cfcf22f9-37fc-4eb3-88a4-3241ef1b72b3', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-08', 159000, 90, 5, 583, true, 7),
  ('5a7bd4ef-1f0a-4064-9020-f161ea1b0ca9', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-09', 159000, 108, 5, 343, true, 8),
  ('89551968-fd33-48ac-b6ec-fa290532a18e', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-10', 169000, 116, 5, 335, true, 9),
  ('296700f8-f7ce-4f19-ae11-229e92b3d57e', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-11', 169000, 84, 5, 315, true, 10),
  ('51a51b25-2142-47c7-97df-036ab4a2d78f', 'ff198b9e-0f4b-4741-8aa6-271859c55a72', 'ATCCT-12', 169000, 47, 5, 2292, true, 11),
  ('b2bf6691-a32c-4f9f-8798-93587bc383c1', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'ASMLT-01', 349000, 20, 5, 521, true, 0),
  ('df812ce5-2536-4f45-8871-ae0532420aae', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'ASMLT-02', 349000, 53, 5, 1852, true, 1),
  ('c5ed33df-633d-4000-8576-3b71e12e3436', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'ASMLT-03', 349000, 49, 5, 1620, true, 2),
  ('f0529523-0d61-47a3-a6f8-e5e23d14a35e', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'ASMLT-04', 349000, 0, 5, 918, true, 3),
  ('67c9d8ac-c82d-41dd-b91b-8e2fdf6a516e', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'ASMLT-05', 349000, 113, 5, 1060, true, 4),
  ('3d658e09-5037-491b-9aea-c2a30f3acc99', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'ASMLT-06', 349000, 0, 5, 801, true, 5),
  ('cfdbea96-72dc-40ba-9617-bc99495a407f', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'ASMLT-07', 359000, 109, 5, 522, true, 6),
  ('0e29d38a-831a-4af9-b23e-ea380aac0fcd', '1363da50-484e-4aa4-9c80-7cfbaf56adf3', 'ASMLT-08', 359000, 105, 5, 188, true, 7),
  ('f7f2e4b9-7bce-4e9c-a80c-a9eb0884a20b', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'AKGCN-01', 459000, 49, 5, 1608, true, 0),
  ('945f4fcc-aedc-4e7d-b571-4db35da1b46a', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'AKGCN-02', 459000, 29, 5, 1806, true, 1),
  ('086be1d1-d3df-4c2f-955d-16a01b7f521a', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'AKGCN-03', 459000, 0, 5, 853, true, 2),
  ('63036174-9f2a-434e-b9c5-f099cb0efdaf', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'AKGCN-04', 459000, 4, 5, 558, true, 3),
  ('ce15e163-5db1-41ae-9c9d-24baf7711425', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'AKGCN-05', 459000, 54, 5, 984, true, 4),
  ('78e1b411-cb2e-4518-af52-76baad51e30f', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'AKGCN-06', 459000, 96, 5, 1382, true, 5),
  ('ec2f77a9-1626-4590-954b-02489548f965', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'AKGCN-07', 469000, 34, 5, 2270, true, 6),
  ('54271a34-e212-4eb9-bdb6-08c4dfc4ac22', 'd1bbc7cb-90de-492e-a5b6-12ba96881f0d', 'AKGCN-08', 469000, 96, 5, 269, true, 7),
  ('0011a18a-733d-42bf-889d-9a0bfee85f9d', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', 'BLCDH-01', 389000, 110, 5, 851, true, 0),
  ('78115e26-59b6-41bb-88ca-b48f0432f90d', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', 'BLCDH-02', 389000, 100, 5, 1521, true, 1),
  ('8b3fb78d-4ce4-46fe-b667-c43e97cbf95e', 'd54b1446-0229-4fc1-a1ea-ffe01068567d', 'BLCDH-03', 389000, 8, 5, 1589, true, 2),
  ('7dd19afb-fe11-4ea4-be7f-030f49b20938', '017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', 'KMPC-01', 249000, 0, 5, 230, true, 0),
  ('8341502a-c28f-4428-826a-40addb50ae4d', '017ef55f-9f69-4e0c-a9de-7e0efbf4eddb', 'KMPC-02', 249000, 0, 5, 880, true, 1),
  ('98684efc-ff3e-490c-a3bf-87495cc46583', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'GST-01', 529000, 100, 5, 634, true, 0),
  ('355261bb-040b-4558-8ec3-c4067119b8ec', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'GST-02', 529000, 42, 5, 993, true, 1),
  ('df89553a-ee7c-43ba-a56d-701bc88adcab', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'GST-03', 529000, 75, 5, 157, true, 2),
  ('c9a7ce67-1389-4db6-a425-a8b2f90fb041', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'GST-04', 529000, 0, 5, 653, true, 3),
  ('5ae5af2e-59b3-41e7-9096-b1e5f4a31902', '78a72cc5-aba9-42c6-9fd3-369071a55f85', 'GST-05', 529000, 9, 5, 1592, true, 4),
  ('0a9d9304-2826-43ad-a530-f3c013dc6944', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'DQNE-01', 99000, 60, 5, 551, true, 0),
  ('3dbc853d-8111-430b-99dd-0093e2cf58d7', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'DQNE-02', 99000, 63, 5, 657, true, 1),
  ('4b5c928d-f6ac-414d-82aa-fa4f8e1f1639', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'DQNE-03', 99000, 4, 5, 2063, true, 2),
  ('5591d8a3-ae48-43ad-9178-163b78884305', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'DQNE-04', 99000, 53, 5, 374, true, 3),
  ('d3018501-3bc1-400b-8059-9b6e0f3fb603', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'DQNE-05', 99000, 103, 5, 2310, true, 4),
  ('5240d572-0d0a-4630-87fb-79477e82f96d', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'DQNE-06', 99000, 34, 5, 1776, true, 5),
  ('3a30ef04-082b-4358-8ade-a237133d85cf', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'DQNE-07', 99000, 108, 5, 2303, true, 6),
  ('fc1d9340-0693-4010-9c37-a5233387c00b', 'de1c75b9-5cd5-4c6f-bfa8-f8c40e8c5e53', 'DQNE-08', 99000, 46, 5, 677, true, 7),
  ('6d0fae2a-3cec-476f-9bba-425de5963385', '4939ac30-ccee-4887-b5a7-885c2117f378', 'DHDDN-01', 890000, 2, 5, 2146, true, 0),
  ('d7e00119-3854-4410-8a8d-40bf35d68e33', '4939ac30-ccee-4887-b5a7-885c2117f378', 'DHDDN-02', 890000, 3, 5, 869, true, 1),
  ('8b388284-7339-40a0-a46f-9f3cf22da3ad', '322a7549-e324-48ae-99c0-c71f6ce0b0c3', 'VDNGD-01', 279000, 73, 5, 2377, true, 0),
  ('40edb396-30d2-4954-a83a-95dbf4d37d0f', '322a7549-e324-48ae-99c0-c71f6ce0b0c3', 'VDNGD-02', 279000, 56, 5, 917, true, 1),
  ('3f04acfe-de81-4203-a237-b01df19093c1', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', 'OGTD-01', 189000, 3, 5, 1691, true, 0),
  ('98e8c691-3f06-4679-bbc7-5683a140fe54', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', 'OGTD-02', 189000, 119, 5, 736, true, 1),
  ('778093f4-3051-4ceb-9934-5cfae2284064', '0b0d8562-be8e-41ba-b76d-2beda1f7030a', 'OGTD-03', 189000, 59, 5, 1478, true, 2),
  ('158bf7f1-467b-4dc9-9d8e-33e4e961052a', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', 'NCKD5-01', 1290000, 1, 5, 1025, true, 0),
  ('c73ff6fd-e514-46cf-81e0-59a7581c1c28', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', 'NCKD5-02', 1290000, 110, 5, 1932, true, 1),
  ('5516484f-80de-46e2-b3b7-5eb8dd4e35c9', 'e28aa9da-9d85-4290-b008-34a6fafc0370', 'BGN7-01', 219000, 20, 5, 2425, true, 0),
  ('0e26a0cd-df9b-45ed-9eb0-c33cc6e297f1', 'e28aa9da-9d85-4290-b008-34a6fafc0370', 'BGN7-02', 219000, 58, 5, 1838, true, 1),
  ('a03c3763-1ae1-4a43-b5ce-24c106e5064a', 'e28aa9da-9d85-4290-b008-34a6fafc0370', 'BGN7-03', 219000, 70, 5, 1265, true, 2),
  ('a795d7ca-30bf-4f1d-8072-cd889a40ec9f', 'ba556154-a38d-4bbc-a5ad-545229d2a521', 'BDI5M-01', 459000, 79, 5, 2462, true, 0),
  ('ad8ddb7b-5a2d-43a1-8954-cdac8a13194e', '22724bca-184c-4394-8a14-bd6ea78d63ef', 'DBLCC-01', 329000, 91, 5, 724, true, 0),
  ('e7d86281-05c0-4932-8610-42f5627b5345', '22724bca-184c-4394-8a14-bd6ea78d63ef', 'DBLCC-02', 329000, 33, 5, 978, true, 1),
  ('5bdff2bf-103a-4d22-bab3-768d202d696c', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', 'BCGC-01', 690000, 52, 5, 1605, true, 0),
  ('639a5e69-f0ef-4973-b984-47dcb1ceacaa', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', 'BCGC-02', 690000, 11, 5, 1502, true, 1),
  ('a4f24ea1-da39-4ae5-aa79-f501dd68bbb1', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', 'BCGC-03', 770000, 82, 5, 933, true, 2),
  ('6f0808f2-99de-4ddc-b174-c181be92bf24', '003a5a0e-ea3c-4dc4-8cf9-dbcf9211c29a', 'BCGC-04', 770000, 63, 5, 874, true, 3),
  ('9d7e5ec2-ab38-451c-a955-233d7853abb6', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', 'TQEB-01', 289000, 49, 5, 857, true, 0),
  ('87e4f095-d986-4dd7-a694-e084099bea34', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', 'TQEB-02', 289000, 106, 5, 412, true, 1),
  ('25c337ae-dae7-4c49-ad23-f7ec385b1749', '34d18a0c-5683-4751-9bb2-ba342c6ffe9e', 'TQEB-03', 289000, 48, 5, 260, true, 2),
  ('9c84b820-570e-41b4-b2aa-baa06b72e178', 'f81b919a-cdc6-430f-96c2-463e92454ecb', 'BSP2-01', 215000, 3, 5, 498, true, 0),
  ('3c9cb189-8c18-45c0-8cf9-0b22d16b775c', 'f81b919a-cdc6-430f-96c2-463e92454ecb', 'BSP2-02', 245000, 58, 5, 705, true, 1),
  ('fa95ec48-32b1-4d60-a52e-993cc433900b', 'd68f7665-cb16-4b48-ab2c-1310f55f94cc', 'DCXHG-01', 199000, 3, 5, 1212, true, 0),
  ('dcca4bb3-0e17-406e-8d02-af8adb82b88a', '68f178ac-cd36-4715-ac86-bdaf27289297', 'KSST-01', 129000, 0, 5, 437, true, 0),
  ('1dd3a498-6936-4965-89cf-dba66bc88910', '3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', 'STGTE-01', 149000, 25, 5, 787, true, 0),
  ('ecb5212b-cdf1-407a-85f6-edac2455dd5c', '3e22e6ff-fc98-4b7b-9da0-139dd8fdbb57', 'STGTE-02', 239000, 105, 5, 2174, true, 1),
  ('ca6cb64b-1d6a-4994-99c3-76bf712be36a', '21d80056-4723-497e-9819-6ebeaf870d34', 'CPRXD-01', 165000, 1, 5, 1174, true, 0),
  ('0dc9ac2a-019a-4de6-a9d0-fd6e8d49b108', '21d80056-4723-497e-9819-6ebeaf870d34', 'CPRXD-02', 165000, 18, 5, 1305, true, 1),
  ('f6195360-35f1-4471-bd69-71079d62c19c', '21d80056-4723-497e-9819-6ebeaf870d34', 'CPRXD-03', 305000, 102, 5, 1888, true, 2),
  ('56772dba-2f52-460d-85ba-7e32ae8efe99', '21d80056-4723-497e-9819-6ebeaf870d34', 'CPRXD-04', 305000, 108, 5, 1425, true, 3),
  ('c8f74c13-f5fc-40e2-8293-dd3e14abb5bd', '98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', 'GS-01', 99000, 66, 5, 1412, true, 0),
  ('c336dedd-808e-4f61-b025-7b3f0d32caae', '98e4ec5f-bf62-4e3a-b104-51cc84d1b39f', 'GS-02', 234000, 64, 5, 1072, true, 1),
  ('98e073c8-259d-4f11-af94-447594c0fc0f', '9c1aa43b-6d73-44df-8a9a-83d50af61036', 'HDRM-01', 189000, 108, 5, 1972, true, 0),
  ('95ea9e2b-bf6e-46e2-9436-9316d8fd74ae', '9c1aa43b-6d73-44df-8a9a-83d50af61036', 'HDRM-02', 349000, 55, 5, 1762, true, 1),
  ('3292312b-7aa7-4f3a-8632-6c02b0c8d398', '11614d2b-ef00-4e72-82cf-4889086fb889', 'TOLBL-01', 135000, 51, 5, 2112, true, 0),
  ('a8e4e06f-a289-40d8-80e7-5a3e6c1d3ee3', '11614d2b-ef00-4e72-82cf-4889086fb889', 'TOLBL-02', 295000, 118, 5, 150, true, 1),
  ('18bc581c-ac31-4e2e-ba9b-aa2db4e6a29c', '06aef3e9-4a40-41dd-b96f-92746c478dff', 'BTPS-01', 55000, 39, 5, 2118, true, 0),
  ('500ffe1a-5c3e-42d0-aa03-56f52dcd44aa', '06aef3e9-4a40-41dd-b96f-92746c478dff', 'BTPS-02', 155000, 89, 5, 729, true, 1),
  ('db7e2376-fb21-4454-8ec6-3051cf2169b3', '1fc9f9ca-e985-45d3-a12b-76513a64116d', 'TNBCO-01', 1490000, 19, 5, 2335, true, 0),
  ('eb2de9ee-fc12-402b-8c9f-f4cf387f6734', '1fc9f9ca-e985-45d3-a12b-76513a64116d', 'TNBCO-02', 1490000, 37, 5, 705, true, 1),
  ('8e67c432-679c-4371-b726-782a2fc72f8e', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', 'SDP2-01', 459000, 94, 5, 621, true, 0),
  ('6bab4c46-f13e-4657-a546-b019783ca032', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', 'SDP2-02', 459000, 95, 5, 1530, true, 1),
  ('220867d3-6542-4587-ab1b-55e505924fa8', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', 'CKDIL-01', 199000, 46, 5, 236, true, 0),
  ('0814cff5-e96e-4649-94a5-10489ca8b81c', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', 'CKDIL-02', 199000, 56, 5, 1381, true, 1),
  ('aa7ae018-f691-4a14-b9d1-74756fec2a4b', '61e3c3f8-d85e-49ba-a418-9a064d313fb0', 'CKDIL-03', 199000, 78, 5, 294, true, 2),
  ('993da80c-83c3-400e-a896-9592d436b370', 'ba75d5f2-ded8-4841-ae5d-a89bd69590de', 'BPCKD-01', 1190000, 2, 5, 964, true, 0),
  ('265ceb37-3b76-4838-9bb9-c67d7c57a5ae', 'ba75d5f2-ded8-4841-ae5d-a89bd69590de', 'BPCKD-02', 1190000, 3, 5, 1993, true, 1),
  ('13ab9a3b-1a4c-4014-9f31-d8a69f9ea59d', 'a790ef8e-557c-47aa-ba90-15b0bc0ece49', 'LBM-01', 590000, 23, 5, 1277, true, 0),
  ('2e19f936-e7e5-46ea-b36a-594156eb0f06', 'a790ef8e-557c-47aa-ba90-15b0bc0ece49', 'LBM-02', 590000, 21, 5, 1254, true, 1),
  ('db464b9e-61cc-4b45-9c99-c660fd66197c', 'b217de12-05d5-482a-8630-be50e7b32b63', 'KCNS-01', 239000, 93, 5, 1896, true, 0),
  ('e8743d03-0088-44ce-8094-8c6f2854b493', '03b6ed26-d745-4c63-909a-99a419de3f92', 'SRMDN-01', 169000, 35, 5, 1474, true, 0),
  ('f1a69ab3-d005-482f-9e44-32f866080732', '03b6ed26-d745-4c63-909a-99a419de3f92', 'SRMDN-02', 279000, 116, 5, 1078, true, 1),
  ('cdb7ef71-bc46-4b29-90eb-35ebd3cde51d', '24f0f61e-03ec-4925-babf-10c4c9946f42', 'SDMMO-01', 79000, 110, 5, 1872, true, 0),
  ('c916234d-1dfd-4038-8ade-56e611a279e1', '24f0f61e-03ec-4925-babf-10c4c9946f42', 'SDMMO-02', 79000, 33, 5, 770, true, 1),
  ('aba7b185-9d1b-4cc4-be2b-67a2e6fec3e8', '24f0f61e-03ec-4925-babf-10c4c9946f42', 'SDMMO-03', 79000, 57, 5, 777, true, 2),
  ('01cd4073-f684-4365-aa81-f95de69f8b6b', 'a24739aa-e936-4f5f-9be9-7b9480fd17ed', 'NTTM-01', 199000, 110, 5, 1368, true, 0),
  ('947f3111-8a9e-4d98-b4f6-20dc959c81dd', '3757eba0-05c7-4e7c-9f92-982c83d03376', 'DGB-01', 145000, 108, 5, 2270, true, 0),
  ('336e4d85-8a91-4259-a614-f6f7badecb07', '3757eba0-05c7-4e7c-9f92-982c83d03376', 'DGB-02', 205000, 0, 5, 192, true, 1),
  ('966332aa-5a4c-4ba3-a219-bea2b8f0875f', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', 'TYT6-01', 259000, 89, 5, 1041, true, 0),
  ('c1689af7-6be9-4751-9d82-b7f79683d23e', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', 'TYT6-02', 259000, 42, 5, 2450, true, 1),
  ('0b0a44dd-6edf-4d32-8623-e133b0f9e81e', 'e5ca0fc4-8c43-4b6e-8062-f6711f9bc6e5', 'TYT6-03', 259000, 31, 5, 827, true, 2),
  ('a2ea540e-c0da-4d39-8cf4-2b5c4b0d7a27', '157e1b65-0a35-457e-b286-751a2b25d07f', 'TTBCS-01', 199000, 31, 5, 1937, true, 0),
  ('18f4cabd-f496-4720-96be-f89247df19e3', '157e1b65-0a35-457e-b286-751a2b25d07f', 'TTBCS-02', 269000, 42, 5, 1765, true, 1),
  ('65346364-e5a9-4aec-a934-5ed776f75316', '157e1b65-0a35-457e-b286-751a2b25d07f', 'TTBCS-03', 389000, 43, 5, 2413, true, 2),
  ('c42f06b1-99d2-4d5b-95a5-3bcb33f98c7e', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', 'BNTT1-01', 119000, 64, 5, 1535, true, 0),
  ('86b79144-9fd3-43ba-b5a9-6d929a877024', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', 'BNTT1-02', 119000, 58, 5, 603, true, 1),
  ('062f2118-3f52-44c3-b9b4-13341f70832c', 'd9bbedbb-5d6f-423b-b977-5ecab827cd22', 'BNTT1-03', 119000, 65, 5, 1464, true, 2),
  ('23a2060e-d3f6-4805-9242-2a469be7b866', '8c012232-de85-4a71-bb81-a0e72893c172', 'DNDS-01', 149000, 86, 5, 1864, true, 0),
  ('5a4ccaae-8cf4-48be-829f-00429d27e0f5', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', 'LCT4N-01', 990000, 106, 5, 375, true, 0),
  ('77844550-5031-4e18-8459-74b42a8ff15a', '9cb5d888-6f22-4193-884e-73a0fc3df3b4', 'LCT4N-02', 990000, 17, 5, 1550, true, 1)
on conflict (id) do nothing;
insert into public.variant_option_values (variant_id, option_value_id) values
  ('f744a057-1992-4a65-8f25-2fa00ffbb1b8', 'ebcce51e-a13e-4f04-9799-01c0ae7d1c02'),
  ('f744a057-1992-4a65-8f25-2fa00ffbb1b8', 'd227f054-2ac2-4628-8c82-408cf76df82d'),
  ('ccbe6339-b1b7-4dfa-98e1-48682dc74c75', 'ebcce51e-a13e-4f04-9799-01c0ae7d1c02'),
  ('ccbe6339-b1b7-4dfa-98e1-48682dc74c75', 'ee913ec8-e188-4d5c-9e0a-35d2e54f6123'),
  ('011b4c76-6b9d-4655-bc41-c0e5863c7883', 'ebcce51e-a13e-4f04-9799-01c0ae7d1c02'),
  ('011b4c76-6b9d-4655-bc41-c0e5863c7883', '4e2ec60a-e2d7-460d-8d9b-6297aba9a9fd'),
  ('d46d7e3a-8ee5-4c3a-b606-eab7300fa6ef', 'c560992e-a1d0-47e7-a947-810fe815f2a9'),
  ('d46d7e3a-8ee5-4c3a-b606-eab7300fa6ef', 'd227f054-2ac2-4628-8c82-408cf76df82d'),
  ('0775e530-48cb-461b-8a53-b77f32aac79a', 'c560992e-a1d0-47e7-a947-810fe815f2a9'),
  ('0775e530-48cb-461b-8a53-b77f32aac79a', 'ee913ec8-e188-4d5c-9e0a-35d2e54f6123'),
  ('094c2a3b-12e8-4dbd-94d5-c9304d59d2db', 'c560992e-a1d0-47e7-a947-810fe815f2a9'),
  ('094c2a3b-12e8-4dbd-94d5-c9304d59d2db', '4e2ec60a-e2d7-460d-8d9b-6297aba9a9fd'),
  ('940da848-812d-4940-8510-a2d2d8106f91', '9896aa5b-2258-4c59-8693-0504a03e04b3'),
  ('940da848-812d-4940-8510-a2d2d8106f91', 'd227f054-2ac2-4628-8c82-408cf76df82d'),
  ('cfcf22f9-37fc-4eb3-88a4-3241ef1b72b3', '9896aa5b-2258-4c59-8693-0504a03e04b3'),
  ('cfcf22f9-37fc-4eb3-88a4-3241ef1b72b3', 'ee913ec8-e188-4d5c-9e0a-35d2e54f6123'),
  ('5a7bd4ef-1f0a-4064-9020-f161ea1b0ca9', '9896aa5b-2258-4c59-8693-0504a03e04b3'),
  ('5a7bd4ef-1f0a-4064-9020-f161ea1b0ca9', '4e2ec60a-e2d7-460d-8d9b-6297aba9a9fd'),
  ('89551968-fd33-48ac-b6ec-fa290532a18e', '3a675c75-dd55-427e-a548-85c4644373a3'),
  ('89551968-fd33-48ac-b6ec-fa290532a18e', 'd227f054-2ac2-4628-8c82-408cf76df82d'),
  ('296700f8-f7ce-4f19-ae11-229e92b3d57e', '3a675c75-dd55-427e-a548-85c4644373a3'),
  ('296700f8-f7ce-4f19-ae11-229e92b3d57e', 'ee913ec8-e188-4d5c-9e0a-35d2e54f6123'),
  ('51a51b25-2142-47c7-97df-036ab4a2d78f', '3a675c75-dd55-427e-a548-85c4644373a3'),
  ('51a51b25-2142-47c7-97df-036ab4a2d78f', '4e2ec60a-e2d7-460d-8d9b-6297aba9a9fd'),
  ('b2bf6691-a32c-4f9f-8798-93587bc383c1', '20343816-1f50-4482-a2f6-b82ec6bc3f3e'),
  ('b2bf6691-a32c-4f9f-8798-93587bc383c1', '94e06694-881f-4983-82cc-0916d3869c88'),
  ('df812ce5-2536-4f45-8871-ae0532420aae', '20343816-1f50-4482-a2f6-b82ec6bc3f3e'),
  ('df812ce5-2536-4f45-8871-ae0532420aae', '15734832-9cb7-45f5-84fe-325ea6018e24'),
  ('c5ed33df-633d-4000-8576-3b71e12e3436', '28f195f2-0883-4f53-baea-2200a33a85bf'),
  ('c5ed33df-633d-4000-8576-3b71e12e3436', '94e06694-881f-4983-82cc-0916d3869c88'),
  ('f0529523-0d61-47a3-a6f8-e5e23d14a35e', '28f195f2-0883-4f53-baea-2200a33a85bf'),
  ('f0529523-0d61-47a3-a6f8-e5e23d14a35e', '15734832-9cb7-45f5-84fe-325ea6018e24'),
  ('67c9d8ac-c82d-41dd-b91b-8e2fdf6a516e', 'a07d6432-74d8-49e4-83b5-e53ccb3296b5'),
  ('67c9d8ac-c82d-41dd-b91b-8e2fdf6a516e', '94e06694-881f-4983-82cc-0916d3869c88'),
  ('3d658e09-5037-491b-9aea-c2a30f3acc99', 'a07d6432-74d8-49e4-83b5-e53ccb3296b5'),
  ('3d658e09-5037-491b-9aea-c2a30f3acc99', '15734832-9cb7-45f5-84fe-325ea6018e24'),
  ('cfdbea96-72dc-40ba-9617-bc99495a407f', 'e9f39a41-a946-41c0-826c-451900befd00'),
  ('cfdbea96-72dc-40ba-9617-bc99495a407f', '94e06694-881f-4983-82cc-0916d3869c88'),
  ('0e29d38a-831a-4af9-b23e-ea380aac0fcd', 'e9f39a41-a946-41c0-826c-451900befd00'),
  ('0e29d38a-831a-4af9-b23e-ea380aac0fcd', '15734832-9cb7-45f5-84fe-325ea6018e24'),
  ('f7f2e4b9-7bce-4e9c-a80c-a9eb0884a20b', 'd92c3c74-d478-4b30-bd9f-e729da211968'),
  ('f7f2e4b9-7bce-4e9c-a80c-a9eb0884a20b', '0402c2f2-9efd-4634-84cb-bce9f05ac61e'),
  ('945f4fcc-aedc-4e7d-b571-4db35da1b46a', 'd92c3c74-d478-4b30-bd9f-e729da211968'),
  ('945f4fcc-aedc-4e7d-b571-4db35da1b46a', '01c27391-9bd2-4cbe-a8fa-bff366357c48'),
  ('086be1d1-d3df-4c2f-955d-16a01b7f521a', '11a6cf4a-dd96-4a05-85da-dfd42c2cbb7d'),
  ('086be1d1-d3df-4c2f-955d-16a01b7f521a', '0402c2f2-9efd-4634-84cb-bce9f05ac61e'),
  ('63036174-9f2a-434e-b9c5-f099cb0efdaf', '11a6cf4a-dd96-4a05-85da-dfd42c2cbb7d'),
  ('63036174-9f2a-434e-b9c5-f099cb0efdaf', '01c27391-9bd2-4cbe-a8fa-bff366357c48'),
  ('ce15e163-5db1-41ae-9c9d-24baf7711425', 'fbdc2b4d-1c4a-45da-a19e-5f8ca37b4a52'),
  ('ce15e163-5db1-41ae-9c9d-24baf7711425', '0402c2f2-9efd-4634-84cb-bce9f05ac61e'),
  ('78e1b411-cb2e-4518-af52-76baad51e30f', 'fbdc2b4d-1c4a-45da-a19e-5f8ca37b4a52'),
  ('78e1b411-cb2e-4518-af52-76baad51e30f', '01c27391-9bd2-4cbe-a8fa-bff366357c48'),
  ('ec2f77a9-1626-4590-954b-02489548f965', '4ae063c9-4d23-4c2b-8a08-9a7744cf4f90'),
  ('ec2f77a9-1626-4590-954b-02489548f965', '0402c2f2-9efd-4634-84cb-bce9f05ac61e'),
  ('54271a34-e212-4eb9-bdb6-08c4dfc4ac22', '4ae063c9-4d23-4c2b-8a08-9a7744cf4f90'),
  ('54271a34-e212-4eb9-bdb6-08c4dfc4ac22', '01c27391-9bd2-4cbe-a8fa-bff366357c48'),
  ('0011a18a-733d-42bf-889d-9a0bfee85f9d', 'd53708a0-08ed-4d6b-ac54-e75d69c04808'),
  ('78115e26-59b6-41bb-88ca-b48f0432f90d', '6470dfb7-2f24-4b30-bf56-785da52458a5'),
  ('8b3fb78d-4ce4-46fe-b667-c43e97cbf95e', '4f8b8498-23da-4800-ac86-f4d3611649ae'),
  ('7dd19afb-fe11-4ea4-be7f-030f49b20938', 'bfd6ef7d-1793-48ca-8ebc-412a52358f16'),
  ('8341502a-c28f-4428-826a-40addb50ae4d', 'b9bd57e7-69f1-4433-82bc-442a32bbfb6a'),
  ('98684efc-ff3e-490c-a3bf-87495cc46583', 'eb3b82ef-315f-4810-9836-6925a2c85e6e'),
  ('355261bb-040b-4558-8ec3-c4067119b8ec', '344dbe50-60dd-4d7c-8f6a-9a10adae6769'),
  ('df89553a-ee7c-43ba-a56d-701bc88adcab', '333292a5-31ac-47ec-a610-657bc43c43af'),
  ('c9a7ce67-1389-4db6-a425-a8b2f90fb041', '0da95d48-03c6-4891-8d3a-f0349fcae742'),
  ('5ae5af2e-59b3-41e7-9096-b1e5f4a31902', '660e4e2a-cadc-4472-844b-635c3aa0ab41'),
  ('0a9d9304-2826-43ad-a530-f3c013dc6944', '789ea82a-1b22-4f61-ba3a-4588ec37a366'),
  ('0a9d9304-2826-43ad-a530-f3c013dc6944', 'a73e47b5-e22e-4fe1-8155-53bc59b05eb2'),
  ('3dbc853d-8111-430b-99dd-0093e2cf58d7', '789ea82a-1b22-4f61-ba3a-4588ec37a366'),
  ('3dbc853d-8111-430b-99dd-0093e2cf58d7', '74127753-3116-4725-9dcd-c1767a7af4f4'),
  ('4b5c928d-f6ac-414d-82aa-fa4f8e1f1639', 'da3d647d-e0fa-49fd-86f5-7ccee8f01070'),
  ('4b5c928d-f6ac-414d-82aa-fa4f8e1f1639', 'a73e47b5-e22e-4fe1-8155-53bc59b05eb2'),
  ('5591d8a3-ae48-43ad-9178-163b78884305', 'da3d647d-e0fa-49fd-86f5-7ccee8f01070'),
  ('5591d8a3-ae48-43ad-9178-163b78884305', '74127753-3116-4725-9dcd-c1767a7af4f4'),
  ('d3018501-3bc1-400b-8059-9b6e0f3fb603', 'eb6e7eb2-157b-4b6c-9ef4-9d5f4c855887'),
  ('d3018501-3bc1-400b-8059-9b6e0f3fb603', 'a73e47b5-e22e-4fe1-8155-53bc59b05eb2'),
  ('5240d572-0d0a-4630-87fb-79477e82f96d', 'eb6e7eb2-157b-4b6c-9ef4-9d5f4c855887'),
  ('5240d572-0d0a-4630-87fb-79477e82f96d', '74127753-3116-4725-9dcd-c1767a7af4f4'),
  ('3a30ef04-082b-4358-8ade-a237133d85cf', 'b105e914-f693-4925-ae26-81f2bea8534c'),
  ('3a30ef04-082b-4358-8ade-a237133d85cf', 'a73e47b5-e22e-4fe1-8155-53bc59b05eb2'),
  ('fc1d9340-0693-4010-9c37-a5233387c00b', 'b105e914-f693-4925-ae26-81f2bea8534c'),
  ('fc1d9340-0693-4010-9c37-a5233387c00b', '74127753-3116-4725-9dcd-c1767a7af4f4'),
  ('6d0fae2a-3cec-476f-9bba-425de5963385', 'b921f394-591d-44f1-a78e-678f5efdd478'),
  ('d7e00119-3854-4410-8a8d-40bf35d68e33', '878c64d0-5b0b-4be0-9793-d47b5e904231'),
  ('8b388284-7339-40a0-a46f-9f3cf22da3ad', 'f52c7ee5-96d1-48b8-aeeb-09fd8c04a482'),
  ('40edb396-30d2-4954-a83a-95dbf4d37d0f', '43ddf5cb-6b7f-47b7-b782-7719e1e2aad2'),
  ('3f04acfe-de81-4203-a237-b01df19093c1', 'd6352cbd-421c-4814-82fc-228f4bd9a4ff'),
  ('98e8c691-3f06-4679-bbc7-5683a140fe54', '6e2b1f9a-8d12-43d0-8356-cecc4d9f6734'),
  ('778093f4-3051-4ceb-9934-5cfae2284064', 'dc4e4b0f-0ad0-46a9-8f75-32c7f4b1b440'),
  ('158bf7f1-467b-4dc9-9d8e-33e4e961052a', '695a8f04-3c7f-4e0c-9df6-da47e8249df2'),
  ('c73ff6fd-e514-46cf-81e0-59a7581c1c28', '863811c0-9251-46ae-b27f-e54c208897bc'),
  ('5516484f-80de-46e2-b3b7-5eb8dd4e35c9', '5a7648db-4b50-4d44-a6d4-5046ba2928f9'),
  ('0e26a0cd-df9b-45ed-9eb0-c33cc6e297f1', '3e79ed4c-0b05-469a-9df2-96aa706abebb'),
  ('a03c3763-1ae1-4a43-b5ce-24c106e5064a', '8243f0a0-85d9-4b99-af89-c5081a1f1b91'),
  ('ad8ddb7b-5a2d-43a1-8954-cdac8a13194e', '00cdbfed-7ba3-4d49-8f95-8ffd93dd4720'),
  ('e7d86281-05c0-4932-8610-42f5627b5345', '1c614d60-d979-4294-bc80-e672abed98ea'),
  ('5bdff2bf-103a-4d22-bab3-768d202d696c', '6b669e32-27a2-47b9-86a6-d79f500eff4c'),
  ('5bdff2bf-103a-4d22-bab3-768d202d696c', '880b3002-48ef-4316-99ae-b3a3b22b26de'),
  ('639a5e69-f0ef-4973-b984-47dcb1ceacaa', '6b669e32-27a2-47b9-86a6-d79f500eff4c'),
  ('639a5e69-f0ef-4973-b984-47dcb1ceacaa', '8506c2af-1820-438c-a7ae-8328291582ad'),
  ('a4f24ea1-da39-4ae5-aa79-f501dd68bbb1', '56a1e89b-a2eb-4eb7-bdb3-b29224acd546'),
  ('a4f24ea1-da39-4ae5-aa79-f501dd68bbb1', '880b3002-48ef-4316-99ae-b3a3b22b26de'),
  ('6f0808f2-99de-4ddc-b174-c181be92bf24', '56a1e89b-a2eb-4eb7-bdb3-b29224acd546'),
  ('6f0808f2-99de-4ddc-b174-c181be92bf24', '8506c2af-1820-438c-a7ae-8328291582ad'),
  ('9d7e5ec2-ab38-451c-a955-233d7853abb6', '395e29de-24b6-4431-8d07-20eb7a806294'),
  ('87e4f095-d986-4dd7-a694-e084099bea34', '8caf2025-4158-451f-ab81-6a3963164a36'),
  ('25c337ae-dae7-4c49-ad23-f7ec385b1749', '51f71800-293d-4f51-adbb-4562f7c3bdef'),
  ('9c84b820-570e-41b4-b2aa-baa06b72e178', 'aa243b3c-97cb-4e04-8fd0-b67629fafb8c'),
  ('3c9cb189-8c18-45c0-8cf9-0b22d16b775c', '46fc10f2-d446-4891-bb99-b4851859a2bb'),
  ('1dd3a498-6936-4965-89cf-dba66bc88910', '03ff6e1d-753e-4abc-b52d-3e1f256a83d4'),
  ('ecb5212b-cdf1-407a-85f6-edac2455dd5c', 'cf7eef4b-f624-47e9-bea4-b5d2f29d6e58'),
  ('ca6cb64b-1d6a-4994-99c3-76bf712be36a', '329a091a-5f8c-424d-b2d0-feb37348b13c'),
  ('ca6cb64b-1d6a-4994-99c3-76bf712be36a', 'ba963b68-b89c-4881-844a-683f9a13af19'),
  ('0dc9ac2a-019a-4de6-a9d0-fd6e8d49b108', '329a091a-5f8c-424d-b2d0-feb37348b13c'),
  ('0dc9ac2a-019a-4de6-a9d0-fd6e8d49b108', 'af576b97-5665-476d-92f1-e200be56c02c'),
  ('f6195360-35f1-4471-bd69-71079d62c19c', '6c4cd1a0-d1d8-44a9-80ef-2b5df1a269ce'),
  ('f6195360-35f1-4471-bd69-71079d62c19c', 'ba963b68-b89c-4881-844a-683f9a13af19'),
  ('56772dba-2f52-460d-85ba-7e32ae8efe99', '6c4cd1a0-d1d8-44a9-80ef-2b5df1a269ce'),
  ('56772dba-2f52-460d-85ba-7e32ae8efe99', 'af576b97-5665-476d-92f1-e200be56c02c'),
  ('c8f74c13-f5fc-40e2-8293-dd3e14abb5bd', '5a09ccf6-f785-4537-844d-deae94e99f56'),
  ('c336dedd-808e-4f61-b025-7b3f0d32caae', '226fa662-2c69-48e3-ada8-e82a442d183f'),
  ('98e073c8-259d-4f11-af94-447594c0fc0f', 'e5ec3078-44c9-4d15-813c-714d877794ee'),
  ('95ea9e2b-bf6e-46e2-9436-9316d8fd74ae', '86bb0360-d366-452a-9a0a-29a1c96c8085'),
  ('3292312b-7aa7-4f3a-8632-6c02b0c8d398', '0ccb2d3a-2d78-4771-b4bb-d9208fc17da8'),
  ('a8e4e06f-a289-40d8-80e7-5a3e6c1d3ee3', '1b2adaab-3459-4e4c-bbe8-a2f1d9e9f073'),
  ('18bc581c-ac31-4e2e-ba9b-aa2db4e6a29c', '95e024d2-eed8-4414-84b2-76cc0f07e751'),
  ('500ffe1a-5c3e-42d0-aa03-56f52dcd44aa', '432e9c02-d264-4e46-8242-1505cf0349e4'),
  ('db7e2376-fb21-4454-8ec6-3051cf2169b3', 'a80934d2-6c49-41d5-bb22-d7d27beded82'),
  ('eb2de9ee-fc12-402b-8c9f-f4cf387f6734', 'c9a2de04-c990-4a1f-90b2-1c8e0c9aebf3'),
  ('8e67c432-679c-4371-b726-782a2fc72f8e', 'a1e3c13d-214d-4583-9836-944f0cb69ae3'),
  ('6bab4c46-f13e-4657-a546-b019783ca032', '0ce25360-2adc-4622-a215-5d6486044472'),
  ('220867d3-6542-4587-ab1b-55e505924fa8', '61080c19-cb56-4b89-88fb-b76e1cde2653'),
  ('0814cff5-e96e-4649-94a5-10489ca8b81c', 'a0605c97-f791-40a3-be00-5536a97f27b4'),
  ('aa7ae018-f691-4a14-b9d1-74756fec2a4b', '3024a87c-e1cc-4d59-be9e-9dc44486444b'),
  ('993da80c-83c3-400e-a896-9592d436b370', '2246bb15-e3f3-4b74-b2d9-a48f851f7935'),
  ('265ceb37-3b76-4838-9bb9-c67d7c57a5ae', '37aed618-c76e-4666-a4fa-874756697c74'),
  ('13ab9a3b-1a4c-4014-9f31-d8a69f9ea59d', '0e0f59fe-24f2-4fca-93c5-0b7af0acf353'),
  ('2e19f936-e7e5-46ea-b36a-594156eb0f06', 'd4341f79-2255-4f63-813e-8dcadfb7d11f'),
  ('db464b9e-61cc-4b45-9c99-c660fd66197c', '2e756e4b-d1a5-466b-9918-51e65dfcb6b1'),
  ('e8743d03-0088-44ce-8094-8c6f2854b493', '089dd008-79d0-4093-a403-31fea16c2d36'),
  ('f1a69ab3-d005-482f-9e44-32f866080732', 'b8cc9395-544a-49a9-8ac5-1c1a3cfcf986'),
  ('cdb7ef71-bc46-4b29-90eb-35ebd3cde51d', '01bac7c4-b84a-4991-858b-1120e247f969'),
  ('c916234d-1dfd-4038-8ade-56e611a279e1', 'b7e981da-ab95-4667-a973-9948375520a2'),
  ('aba7b185-9d1b-4cc4-be2b-67a2e6fec3e8', 'f95924bf-c0c1-4409-9c16-2f5c2e3e93d2'),
  ('947f3111-8a9e-4d98-b4f6-20dc959c81dd', '37e54de2-f0c7-4f9d-985d-0cde43446485'),
  ('336e4d85-8a91-4259-a614-f6f7badecb07', '6f96d96b-cf4c-4122-a783-92c3e82238a6'),
  ('966332aa-5a4c-4ba3-a219-bea2b8f0875f', '3b14af15-63a5-4fc5-976c-e3b6770791a4'),
  ('c1689af7-6be9-4751-9d82-b7f79683d23e', '666ecd5a-bde6-456a-80a4-ff17303ef75e'),
  ('0b0a44dd-6edf-4d32-8623-e133b0f9e81e', 'a985972e-6490-4ec2-b00c-142eaa827bc6'),
  ('a2ea540e-c0da-4d39-8cf4-2b5c4b0d7a27', 'dce2f976-a068-4c18-aa14-8bf3b55e6562'),
  ('18f4cabd-f496-4720-96be-f89247df19e3', '8dc9ed23-2a85-458a-a0b6-55caa91fa35c'),
  ('65346364-e5a9-4aec-a934-5ed776f75316', 'a42d6f55-f702-4d58-886a-2a265eb8f7b3'),
  ('c42f06b1-99d2-4d5b-95a5-3bcb33f98c7e', '30c13603-57d6-4e84-8d87-3e1686d86bc2'),
  ('86b79144-9fd3-43ba-b5a9-6d929a877024', '4927fc79-1f1f-4cb2-a734-02a10411de61'),
  ('062f2118-3f52-44c3-b9b4-13341f70832c', '816f8e1f-c665-473b-8c9b-350c40a506cb'),
  ('5a4ccaae-8cf4-48be-829f-00429d27e0f5', '3cfe7c56-ff6d-4002-800f-f158e51ced5f'),
  ('77844550-5031-4e18-8459-74b42a8ff15a', '706692b5-908c-44c0-9afa-a9b338b24c54')
on conflict do nothing;

-- Chương trình giá khuyến mãi
insert into public.promotions (id, name, discount_type, value, starts_at, ends_at, is_active) values
  ('1b2140bc-f0ab-4204-8a12-9e5472bc2555', 'Sale cuối năm – Thời trang giảm 20%', 'percent', 20, '2026-12-01T00:00:00+07:00', '2026-12-31T23:59:00+07:00', true),
  ('351c9e1c-eaad-4dd6-915c-f810a949790b', 'Giá sốc đồ gia dụng & điện tử', 'fixed', 50000, '2026-11-25T00:00:00+07:00', '2026-12-10T23:59:00+07:00', true),
  ('0ed0c2eb-6f01-42f6-a440-68c046793b80', 'Tết Bính Ngọ – Thực phẩm khô', 'percent', 15, '2027-01-20T00:00:00+07:00', '2027-02-10T23:59:00+07:00', true)
on conflict (id) do nothing;
delete from public.promotion_targets where promotion_id in ('1b2140bc-f0ab-4204-8a12-9e5472bc2555', '351c9e1c-eaad-4dd6-915c-f810a949790b', '0ed0c2eb-6f01-42f6-a440-68c046793b80');
insert into public.promotion_targets (promotion_id, product_id, category_id) values
  ('1b2140bc-f0ab-4204-8a12-9e5472bc2555', null, '7cb0f7f9-17ab-4795-97a7-0fbd29bb0ce8'),
  ('351c9e1c-eaad-4dd6-915c-f810a949790b', '3eb0ce26-00be-457f-a3f2-4a3cb98387a9', null),
  ('351c9e1c-eaad-4dd6-915c-f810a949790b', 'e28aa9da-9d85-4290-b008-34a6fafc0370', null),
  ('351c9e1c-eaad-4dd6-915c-f810a949790b', '22724bca-184c-4394-8a14-bd6ea78d63ef', null),
  ('351c9e1c-eaad-4dd6-915c-f810a949790b', '1fc9f9ca-e985-45d3-a12b-76513a64116d', null),
  ('351c9e1c-eaad-4dd6-915c-f810a949790b', 'e1d5461c-206e-4cf0-85a5-7d7f6bbb7538', null),
  ('0ed0c2eb-6f01-42f6-a440-68c046793b80', null, '0fab4264-b9d3-44f0-90af-fea3511a5261')
on conflict do nothing;

-- Mã giảm giá
insert into public.coupons (id, code, type, value, max_discount, min_order_amount, starts_at, ends_at, usage_limit, used_count, is_active, description_vi, description_en) values
  ('4e248715-9737-4e65-92b4-2d5c767cfbe4', 'CHAOBAN', 'fixed', 30000, null, 200000, '2026-01-01T00:00:00+07:00', '2026-12-31T23:59:00+07:00', null, 412, true, 'Giảm 30.000đ cho đơn từ 200.000đ', '30,000₫ off orders from 200,000₫'),
  ('07f4bd62-1e59-4400-8760-8a439a917919', 'GIAM10', 'percent', 10, 50000, 300000, '2026-12-01T00:00:00+07:00', '2026-12-15T23:59:00+07:00', 500, 188, true, 'Giảm 10% tối đa 50.000đ cho đơn từ 300.000đ', '10% off (max 50,000₫) on orders from 300,000₫'),
  ('6c48aeb9-23dc-45d0-9f2b-cce123d4f382', 'FREESHIP', 'free_shipping', 0, null, 150000, '2026-11-01T00:00:00+07:00', '2026-12-31T23:59:00+07:00', 1000, 640, true, 'Miễn phí vận chuyển cho đơn từ 150.000đ', 'Free shipping on orders from 150,000₫'),
  ('ac3be907-5f88-4001-a5e6-69167d90f971', 'BLACKFRIDAY', 'percent', 25, 100000, 500000, '2026-11-27T00:00:00+07:00', '2026-11-30T23:59:00+07:00', 300, 300, false, 'Đã kết thúc', 'Ended'),
  ('5c984c72-ef10-487b-9c02-1872e51cfcf8', 'TET2027', 'fixed', 50000, null, 400000, '2027-01-15T00:00:00+07:00', '2027-02-15T23:59:00+07:00', 800, 0, true, 'Sắp diễn ra', 'Upcoming')
on conflict (id) do nothing;

-- Phí vận chuyển theo vùng
insert into public.shipping_zones (id, name_vi, name_en, fee, sort_order) values
  ('9bb5c90c-88fd-4277-a574-bbc91a7ba6a6', 'Nội thành TP. Hồ Chí Minh', 'Ho Chi Minh City', 20000, 1),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'Miền Nam lân cận', 'Southern provinces', 30000, 2),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'Miền Trung & Tây Nguyên', 'Central & Highlands', 35000, 3),
  ('165a0a89-323b-477a-9a2e-836302896388', 'Miền Bắc & các tỉnh còn lại', 'North & other provinces', 40000, 4)
on conflict (id) do nothing;
insert into public.shipping_zone_provinces (zone_id, province_code) values
  ('9bb5c90c-88fd-4277-a574-bbc91a7ba6a6', 'P05'),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'P29'),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'P30'),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'P31'),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'P32'),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'P06'),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'P34'),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'P33'),
  ('597554e8-da2e-4d9b-aeeb-1f7cb9452e01', 'P27'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P04'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P02'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P23'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P24'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P25'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P26'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P28'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P22'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P21'),
  ('7888e619-7e4a-43bc-99a2-165bf9732fb7', 'P20'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P01'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P03'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P07'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P08'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P09'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P10'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P11'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P12'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P13'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P14'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P15'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P16'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P17'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P18'),
  ('165a0a89-323b-477a-9a2e-836302896388', 'P19')
on conflict (province_code) do nothing;

-- Cài đặt cửa hàng (is_public = khách xem được)
insert into public.store_settings (key, value, is_public) values ('store_name', '"Nhà Sắm"'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('hotline', '"1900 6868"'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('email', '"hotro@nhasam.vn"'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('address', '"72 Lê Thánh Tôn, Phường Sài Gòn, TP. Hồ Chí Minh"'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('bank_name', '"Vietcombank"'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('bank_bin', '"970436"'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('bank_account', '"0123456789"'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('bank_holder', '"PHAN THANH TAM"'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('free_ship_threshold', '500000'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('payment_hours', '24'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('return_days', '7'::jsonb, true) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('low_stock_default', '5'::jsonb, false) on conflict (key) do nothing;
insert into public.store_settings (key, value, is_public) values ('ai_daily_limit', '20'::jsonb, false) on conflict (key) do nothing;

commit;
