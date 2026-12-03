# Database (Supabase)

## Các file

| File | Việc | Chạy khi nào |
|---|---|---|
| `migrations/20261203000100_tao_bang.sql` | Tạo 30 bảng, khóa nối, chỉ mục, tự tạo hồ sơ khi có người đăng ký | Một lần, đầu tiên |
| `migrations/20261203000200_luat_bao_ve.sql` | Bật luật bảo vệ (RLS) cho mọi bảng theo phân quyền ở `docs/plan.md` mục 7 | Một lần, sau file trên |
| `seed.sql` | Dữ liệu mẫu: 34 tỉnh/thành, 8 danh mục, 40 sản phẩm, khuyến mãi, mã giảm giá, phí ship, cài đặt | Sau hai file trên; chạy lại nhiều lần không bị trùng |

## Cách chạy (Supabase → SQL Editor)

1. Vào trang dự án trên supabase.com → menu trái **SQL Editor** → **New query**.
2. Mở file `migrations/20261203000100_tao_bang.sql` bằng Notepad, chép toàn bộ (`Ctrl+A`, `Ctrl+C`), dán vào ô soạn → bấm **Run**. Phải thấy “Success. No rows returned”.
3. Làm tương tự với `migrations/20261203000200_luat_bao_ve.sql`.
4. Làm tương tự với `seed.sql`.
5. Kiểm tra: menu trái **Table Editor** → thấy các bảng `products` (40 dòng), `categories` (8 dòng), `product_variants` (118 dòng).

Nếu Supabase hiện cảnh báo “query has destructive operations” ở `seed.sql`: đó là dòng xóa liên kết khuyến mãi cũ trước khi thêm lại — bấm **Run this query** để tiếp tục.

## Cập nhật dữ liệu mẫu

`seed.sql` được tạo tự động từ `src/mocks/`. Sau khi sửa dữ liệu giả:
```
npx tsx scripts/make-seed.mts
```

## Ghi chú

- ID là `uuid`. Dữ liệu mẫu dùng ID cố định (tạo từ `src/mocks/uid.ts`) nên giống hệt ID trong dữ liệu giả.
- Phường/xã hiện chỉ là **mẫu** (vài phường cho mỗi tỉnh). Danh mục đầy đủ sẽ nhập trước khi bán thật.
- Ảnh sản phẩm đang trỏ tới ảnh minh họa trong `public/mock/products/`; sẽ chuyển sang Supabase Storage.
- Khách hàng, đơn hàng, đánh giá chưa có trong database — sẽ có từ Bước 4 (đăng nhập thật).
- Bảng đơn hàng chưa cho phép khách tự thêm: đặt hàng sẽ đi qua hàm an toàn `place_order` ở Bước 11.
