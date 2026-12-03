# Thiết kế giao diện — Nhà Sắm

Quy chuẩn đầy đủ: [`docs/design.md`](../docs/design.md). Bản thiết kế **chính là giao diện chạy được** trong `src/` — ảnh bên dưới được chụp từ đó (03/12/2026).

## Cách xem bản bấm thử

```
npm install      # chỉ cần lần đầu
npm run dev
```
Mở http://localhost:3000. Ở góc dưới trái có nút **“Chế độ xem thử”** để đổi vai trò: Khách vãng lai · Khách hàng (chọn 1 trong 10 khách) · Staff · Admin.

## File trong thư mục này

| File | Nội dung |
|---|---|
| `tokens.json` | Màu (sáng + tối), cỡ chữ, khoảng cách, bo góc, bóng, chuyển động — nguồn gốc |
| `tokens.css` | Cùng giá trị dạng biến CSS (bản dùng thật ở `src/app/globals.css`) |
| `screenshots/` | Ảnh từng màn hình: `-desktop` (1440px), `-mobile` (390px), `-desktop-dark` (chế độ tối) |

## Danh sách màn hình

| # | Màn hình | Đường dẫn | Ảnh | Giai đoạn |
|---|---|---|---|---|
| 01 | Trang chủ | `/` | `01-trang-chu-*` | MVP (Flash Sale: V3, Có thể bạn thích: V2) |
| 02 | Danh mục | `/danh-muc/thoi-trang` | `02-danh-muc-*` | MVP |
| 03 | Tìm kiếm (không có kết quả) | `/tim-kiem?q=…` | `03-tim-kiem-khong-ket-qua-*` | MVP |
| 04 | Chi tiết sản phẩm | `/san-pham/ao-thun-cotton-co-tron` | `04-chi-tiet-san-pham-*` | MVP |
| 05 | Giỏ hàng | `/gio-hang` | `05-gio-hang-*` | MVP |
| 06 | Thanh toán | `/thanh-toan` | `06-thanh-toan-*` | MVP (VNPay/MoMo, GHN/GHTK: V3) |
| 07 | Đặt hàng thành công – chuyển khoản | `/dat-hang-thanh-cong/DH261202001` | `07-…` | MVP |
| 08 | Tra cứu đơn | `/tra-cuu-don` | `08-tra-cuu-don-*` | MVP |
| 09–10 | Đăng nhập / Đăng ký | `/dang-nhap`, `/dang-ky` | `09-…`, `10-…` | MVP (OTP: V2) |
| 11–13 | Tài khoản: đơn hàng, chi tiết đơn, địa chỉ | `/tai-khoan/...` | `11-…` → `13-…` | MVP (Trả hàng: V2) |
| 14 | Trang chính sách | `/chinh-sach-doi-tra` | `14-…` | MVP |
| 15 | 404 | đường dẫn sai bất kỳ | `15-404-*` | MVP |
| 20 | Admin – Tổng quan (Admin / Staff) | `/admin` | `20-admin-tong-quan-*` | MVP |
| 21–22 | Admin – Đơn hàng, chi tiết đơn | `/admin/don-hang` | `21-…`, `22-…` | MVP |
| 23–25 | Admin – Sản phẩm, sửa sản phẩm, nhập Excel | `/admin/san-pham` | `23-…` → `25-…` | MVP (AI mô tả/dịch: MVP – Bước 17) |
| 26–28 | Admin – Tồn kho, Khách hàng, Đánh giá | | `26-…` → `28-…` | MVP |
| 29–31 | Admin – Khuyến mãi, Vận chuyển, Cài đặt (chỉ Admin) | | `29-…` → `31-…` | MVP (Flash Sale tab: V3) |
| — | Trợ lý AI (nút tím góc dưới phải) | mọi trang cửa hàng | thấy trong ảnh trang chủ | V2 |

Các màn hình khác có trong app: Quên mật khẩu, Tài khoản (thông tin, yêu thích, thông báo, cài đặt), Admin (thêm sản phẩm, danh mục, chi tiết khách hàng, nhân viên, thông báo), các trang chính sách còn lại.
