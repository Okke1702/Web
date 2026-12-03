# Quy chuẩn thiết kế — Nhà Sắm

> Phiên bản 1.0 — 03/12/2026 · Đi kèm `docs/plan.md` (bản 1.2) và thư mục `design/`.
> Bản thiết kế **chính là phần giao diện đang chạy** trong `src/` (dựng ở Bước 2B). Ảnh chụp từng màn hình nằm ở `design/screenshots/`.
> “Nhà Sắm” là **tên tạm**, đổi được trong Cài đặt.

## 1. Nguyên tắc

- Hiện đại, tối giản, chuyên nghiệp; giống các sàn thương mại điện tử lớn nhưng gọn hơn.
- Nền sáng là chính; một màu thương hiệu (xanh dương) dùng nhất quán; màu trạng thái chỉ để báo trạng thái.
- Không lạm dụng gradient, bóng đổ, thẻ lồng thẻ. Bóng đổ chỉ dùng khi nhấc lên (hover, popup).
- Mọi chữ trên giao diện nằm trong `messages/vi.json` và `messages/en.json`.
- Chức năng chưa làm ở MVP vẫn được vẽ sẵn, gắn nhãn **V2** (viền tím đứt) hoặc **V3** (viền cam đứt), bấm vào không làm gì.

## 2. Màu sắc

Nguồn: `design/tokens.json`. Dùng qua lớp Tailwind, ví dụ `bg-primary`, `text-ink-muted`, `border-border`.

| Token | Sáng | Tối | Dùng cho |
|---|---|---|---|
| `primary` | #2563EB | #3B82F6 | Nút chính, liên kết, mục đang chọn |
| `primary-soft` / `primary-ink` | #EFF6FF / #1E40AF | #172554 / #93C5FD | Nền nhạt + chữ của mục được chọn |
| `bg` / `surface` | #FFFFFF / #FFFFFF | #0B1220 / #111A2E | Nền trang / nền thẻ |
| `surface-muted` | #F8FAFC | #0F1729 | Nền khu vực (trang cửa hàng, trang quản trị) |
| `surface-sunken` | #F1F5F9 | #16213A | Nền ảnh, hover, ô phụ |
| `border` / `border-strong` | #E2E8F0 / #CBD5E1 | #24324D / #33445F | Viền mảnh / viền khi rê chuột |
| `ink` / `ink-muted` / `ink-subtle` | #0F172A / #475569 / #64748B | #E2E8F0 / #A6B3C7 / #8A99B0 | Chữ chính / phụ / ghi chú |
| `success` | #16A34A | — | Thành công, Đã giao, Đã thanh toán |
| `warning` | #F59E0B | — | Chờ xác nhận, Sắp hết, Chưa thanh toán |
| `danger` | #EF4444 | — | Lỗi, Hết hàng, giá khuyến mãi, % giảm |
| `ai` | #7C3AED | — | Riêng cho tính năng AI (biểu tượng Sparkles) |
| `rating` | #F59E0B | — | Ngôi sao đánh giá |

Mỗi màu trạng thái có thêm `-soft` (nền nhạt) và `-ink` (chữ đậm, đủ tương phản trên nền nhạt).
Chữ trên nền màu luôn đạt tương phản WCAG AA (≥ 4.5:1 cho chữ thường).

**Giá tiền:** giá đang khuyến mãi màu `danger-ink`; giá gốc gạch ngang màu `ink-subtle`; giá thường màu `ink`.

## 3. Chữ (typography)

Font duy nhất: **Be Vietnam Pro** (đủ dấu tiếng Việt), độ đậm 400/500/600/700, nạp từ gói `@fontsource/be-vietnam-pro` (không phụ thuộc Google Fonts).

| Lớp | Cỡ / dòng | Dùng cho |
|---|---|---|
| `text-display` | 40 / 48 | Tiêu đề banner lớn (desktop 44/52) |
| `text-h1` | 30 / 38 | Tiêu đề trang chi tiết |
| `text-h2` | 24 / 32 | Tiêu đề trang |
| `text-h3` | 20 / 28 | Tiêu đề khu vực |
| `text-h4` | 18 / 26 | Tiêu đề thẻ, giá trên thẻ sản phẩm |
| `text-body` | 16 / 24 | Nội dung chính, ô nhập (16px để điện thoại không tự phóng to) |
| `text-small` | 14 / 20 | Bảng, nút, nhãn |
| `text-caption` | 12 / 16 | Ghi chú, chip trạng thái |

Số tiền và số lượng dùng `tabular-nums` để các cột số thẳng hàng. Tiền luôn hiển thị `150.000 ₫` qua `formatVND()` ở cả hai ngôn ngữ.

## 4. Khoảng cách, bo góc, bóng, chuyển động

- **Khoảng cách:** thang 8 / 16 / 24 / 32 / 48px (Tailwind `2 / 4 / 6 / 8 / 12`). Lề trang 16px (mobile), 24px (desktop); khung nội dung tối đa 1280px.
- **Bo góc:** `rounded-sm` 8px (nút, ô nhập) · `rounded-md` 12px (thẻ) · `rounded-lg` 16px (popup, khối lớn) · `rounded-full` (chip, avatar).
- **Bóng:** `shadow-raise` (thẻ khi rê chuột, header khi cuộn) · `shadow-pop` (popup, menu, toast).
- **Chuyển động:** 150–250ms, `ease-out`. Thẻ nâng 2px + ảnh phóng 4% khi rê chuột; số trên giỏ hàng “nảy” khi thêm; popup/drawer trượt nhẹ. Tắt khi thiết bị bật “giảm chuyển động”.
- **Vùng bấm:** tối thiểu 44px trên điện thoại; luôn có viền focus xanh khi dùng bàn phím.

## 5. Chế độ tối

Nút sáng/tối ở header (cạnh nút VI/EN) và trong Tài khoản → Cài đặt. Lưu trong trình duyệt (`localStorage.theme`). Nền navy đậm, giữ màu thương hiệu, ảnh sản phẩm giữ nguyên. Mặc định: sáng.

## 6. Thành phần dùng chung (component)

| Thành phần | File | Trạng thái có sẵn |
|---|---|---|
| Nút `Button` | `src/components/ui/button.tsx` | primary, secondary, soft, ghost, danger, danger-outline, ai, link · sm/md/lg/icon · disabled |
| Ô nhập `Input`, `Textarea`, `Select`, `Field` | `src/components/ui/input.tsx` | thường, hover, focus, lỗi (`aria-invalid`), disabled, gợi ý |
| `Checkbox`, `Radio`, `Switch` | `src/components/ui/checkbox.tsx` | bật/tắt, disabled |
| Chip trạng thái `Chip`, nhãn giai đoạn `PhaseTag` | `src/components/ui/badge.tsx` | neutral, primary, success, warning, danger, ai, solidDanger |
| Popup `Dialog`, ngăn kéo `SheetContent` | `src/components/ui/dialog.tsx` | trái / phải / dưới |
| Menu thả `Dropdown` | `src/components/ui/dropdown.tsx` | — |
| Tab `Tabs` | `src/components/ui/tabs.tsx` | — |
| Thông báo nổi `Toast` | `src/components/ui/toast.tsx` | success, error, info · tự ẩn sau 3,5 giây |
| Khung chờ `Skeleton` | `src/components/ui/skeleton.tsx` | hiệu ứng ánh sáng chạy |
| Trạng thái trống/lỗi `EmptyState`, sao `Stars` | `src/components/common/states.tsx` | neutral, danger, compact |
| Thẻ sản phẩm `ProductCard` | `src/components/shop/product-card.tsx` | thường, khuyến mãi, mới, sắp hết, hết hàng, đã yêu thích, xem nhanh, skeleton |
| Chọn phân loại + mua `PurchasePanel` | `src/components/shop/purchase-panel.tsx` | còn hàng, sắp hết, hết hàng, chưa chọn |
| Tiến trình đơn `OrderProgress`, chip đơn/thanh toán | `src/components/shop/order-bits.tsx` | 5 bước, hủy, hoàn |
| Địa chỉ 2 cấp `AddressFields` | `src/components/shop/address-fields.tsx` | kèm hàm kiểm tra dữ liệu |
| Bảng quản trị `DataTable` | `src/components/admin/data-table.tsx` | sắp xếp, phân trang, chọn nhiều dòng, thao tác hàng loạt, dạng thẻ trên mobile, trống |

## 7. Bố cục màn hình

### Khung chung (cửa hàng)
- **Header cố định:** dải đen mỏng (miễn phí ship, tra cứu đơn, hotline — chỉ desktop) → hàng chính: logo · ô tìm kiếm lớn (gợi ý khi gõ, tìm không dấu) · VI/EN · sáng/tối · chuông · yêu thích · giỏ · tài khoản → thanh danh mục (tự thu lại khi cuộn).
- **Mobile:** header gọn (menu ☰, logo, chuông, yêu thích) + ô tìm kiếm bên dưới; **thanh menu đáy 4 mục**: Trang chủ · Danh mục · Giỏ hàng · Tài khoản.
- **Nút trợ lý AI** (V2) tròn tím ở góc dưới phải; mobile nằm trên thanh menu đáy.

### Màn hình khách hàng
| Màn hình | Desktop | Mobile | Giai đoạn |
|---|---|---|---|
| Trang chủ | Hero 2 cột (chữ + ghép 3 ảnh) → ưu điểm → danh mục 8 ô → Đang khuyến mãi (đếm ngược, cuộn ngang) → **Flash Sale (V3)** → Bán chạy (lưới 5 cột) → 2 banner → Mới về → Đánh giá cao → **Có thể bạn thích (V2)** | Ảnh trên, chữ dưới; lưới 2 cột | MVP |
| Danh mục / Tìm kiếm | Bộ lọc cột trái 248px (danh mục, giá, thương hiệu, sao, còn hàng, khuyến mãi) + lưới 4 cột; chip bộ lọc xóa nhanh; sắp xếp; phân trang | Nút “Lọc” mở ngăn kéo từ dưới | MVP |
| Chi tiết sản phẩm | Ảnh lớn trái (ảnh nhỏ + phóng to) · phải: giá, phân loại, số lượng, tồn kho, nút Thêm giỏ/Mua ngay/Yêu thích, vận chuyển · dưới: tab Mô tả / Thông số / Đánh giá · sản phẩm liên quan | Xếp dọc | MVP (nút hỏi AI: V2) |
| Giỏ hàng | Danh sách có ô chọn từng món + bảng tóm tắt phải (thanh tiến độ freeship, mã giảm giá, tổng) | Dạng thẻ, tóm tắt dưới | MVP |
| Thanh toán | Một trang, 5 bước đánh số; tóm tắt dính bên phải | Thanh tổng tiền + nút Đặt hàng dính đáy | MVP (GHN/GHTK, VNPay, MoMo: V3) |
| Đặt hàng thành công | COD: lời cảm ơn · Chuyển khoản: mã VietQR, thông tin TK, nút sao chép, đếm ngược 24 giờ | Xếp dọc | MVP |
| Tra cứu đơn | Mã đơn + SĐT → trạng thái + tiến trình | — | MVP |
| Đăng nhập / Đăng ký / Quên MK | Thẻ giữa màn hình; Google + email; tab OTP | — | MVP (OTP: V2) |
| Tài khoản | Cột trái: thông tin, đơn hàng, địa chỉ, yêu thích, thông báo, cài đặt | Menu thành hàng chip cuộn ngang | MVP (Trả hàng: V2) |
| Trang chính sách, 404, 500 | Một cột đọc | — | MVP |

### Màn hình quản trị (phong cách SaaS)
- Sidebar trái 256px chia nhóm: Bán hàng · Sản phẩm & kho · Khách & đánh giá · Cửa hàng. Mobile: sidebar mở từ nút ☰.
- **Bản Staff:** ẩn Khuyến mãi, Vận chuyển, Nhân viên, Cài đặt; Tổng quan không có doanh thu; nút Xóa bị khóa.

| Màn hình | Nội dung chính |
|---|---|
| Tổng quan | 4 chỉ số (doanh thu, đơn, khách mới, giá trị đơn TB) · biểu đồ doanh thu theo ngày · đơn theo trạng thái · đơn cần xử lý · bán chạy · cảnh báo tồn kho |
| Đơn hàng / Chi tiết đơn | Bảng lọc theo trạng thái & thanh toán, in phiếu hàng loạt · chi tiết: tiến trình, nút chuyển bước, “Đã nhận tiền”, hủy có lý do, mã vận đơn, lịch sử |
| Sản phẩm / Thêm–sửa | Bảng có ẩn/hiện hàng loạt · form: tab VI/EN, **AI viết mô tả**, **AI dịch**, ảnh kéo thả, lựa chọn → bảng phân loại (SKU, giá, tồn kho), thông số |
| Nhập Excel | 3 bước: tải mẫu → tải file → xem trước, tô đỏ dòng lỗi → nhập dòng hợp lệ |
| Danh mục, Tồn kho, Khách hàng, Đánh giá | Bảng + popup thao tác; tồn kho có nhập/điều chỉnh bắt buộc lý do và lịch sử |
| Khuyến mãi, Vận chuyển, Nhân viên, Cài đặt | Chỉ Admin |

## 8. Trạng thái giao diện

- **Đang tải:** khung `Skeleton` có hiệu ứng (lưới sản phẩm, giỏ hàng, tài khoản, quản trị).
- **Trống:** biểu tượng + câu giải thích + nút hành động (giỏ trống, chưa có đơn, chưa yêu thích, không có thông báo).
- **Không có kết quả tìm kiếm:** gợi ý bỏ bớt bộ lọc + nút xóa bộ lọc.
- **Lỗi:** báo ngay dưới ô nhập; trang 404/500 thân thiện có nút về trang chủ.
- **Thành công:** toast góc trên phải (desktop) / phía trên thanh menu (mobile).
- **Disabled:** mờ 50%, con trỏ cấm; nút đặt hàng bị khóa khi đang xử lý.

## 9. Ngôn ngữ & ảnh

- Đường dẫn: tiếng Việt không tiền tố (`/san-pham/...`), tiếng Anh có `/en/...`. Đường dẫn giữ tiếng Việt không dấu ở cả hai ngôn ngữ.
- Tên/mô tả sản phẩm có bản `_en`; trống thì hiện tiếng Việt.
- Ảnh sản phẩm tỷ lệ 1:1. Ảnh mẫu hiện là hình minh họa SVG trong `public/mock/products/` (tạo bằng `scripts/make-mock-images.mjs`), sẽ thay bằng ảnh thật từ Supabase Storage.

## 10. Ghi chú kỹ thuật cho các bước sau

- Next.js 16.5 (App Router), Tailwind CSS 4, các component theo kiểu shadcn/ui viết sẵn trong `src/components/ui/` (dùng thư viện `radix-ui`), `next-intl` 4, Lucide Icons.
- **Cache Components đang tắt** trong `next.config.ts` để giai đoạn dữ liệu giả đơn giản. Xem lại khi nối Supabase.
- Dữ liệu giả: `src/mocks/` (kiểu dữ liệu `types.ts` khớp các bảng ở plan mục 6). Hàm truy vấn: `src/features/catalog.ts`, tính tiền: `src/features/pricing.ts` — các bước sau chỉ thay phần bên trong các hàm này.
- Trạng thái tạm (giỏ, đơn mới, vai trò xem thử) ở `src/features/demo-store.tsx`, lưu trong trình duyệt — **sẽ gỡ** khi có đăng nhập và database thật.
- Mã VietQR hiện là **mã minh họa**; Bước 11 sẽ tạo chuỗi VietQR chuẩn.
- Kiểm tra hai file ngôn ngữ khớp nhau: `node scripts/check-messages.mjs`.
- Lỗi nhỏ đã biết: thỉnh thoảng bản build production báo một cảnh báo hydrate (React #418) ở trang Đăng nhập; trang vẫn hoạt động bình thường. Cần xem lại ở Bước 4 khi làm đăng nhập thật.
