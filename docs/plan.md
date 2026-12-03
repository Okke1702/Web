# KẾ HOẠCH DỰ ÁN — WEBSITE CỬA HÀNG TỔNG HỢP TRỰC TUYẾN

> Phiên bản: 1.2 — ngày 03/12/2026 (thêm Bước 2B: dựng giao diện bằng dữ liệu giả)
> Trạng thái: **CHỜ DUYỆT** — chưa viết code cho đến khi chủ dự án duyệt bản này.
> Bản này **thay thế hoàn toàn** kế hoạch cũ “chợ đồ cũ nhiều người bán”.

---

## 0. Tóm tắt các quyết định đã thống nhất

| # | Câu hỏi | Quyết định |
|---|---|---|
| 1 | Mô hình | Cửa hàng của riêng chủ web (một người bán), bỏ ý tưởng chợ nhiều người bán |
| 2 | Loại hàng | Tổng hợp nhiều nhóm hàng |
| 3 | Số sản phẩm lúc mở | 100 – 1.000 → cần nhập hàng loạt từ Excel |
| 4 | Biến thể | Có: một sản phẩm có nhiều lựa chọn (size, màu, trọng lượng…), mỗi lựa chọn có giá, tồn kho, ảnh riêng |
| 5 | Khách hàng | Người mua lẻ, một mức giá bán lẻ |
| 6 | Khu vực giao | Toàn quốc (34 tỉnh/thành, địa chỉ 2 cấp: Tỉnh/Thành → Phường/Xã) |
| 7 | Phí ship | Bảng phí theo vùng do Admin tự đặt + miễn phí ship khi đơn đủ X đồng |
| 8 | Thanh toán MVP | COD + Chuyển khoản quét mã VietQR (nhân viên xác nhận đã nhận tiền) |
| 9 | Đặt hàng | Cho cả khách vãng lai (không cần tài khoản) và khách có tài khoản |
| 10 | Đăng nhập | Email + mật khẩu, Google (MVP); Số điện thoại + OTP (V2) |
| 11 | Trạng thái đơn | Chờ xác nhận → Đã xác nhận → Đang đóng gói → Đang giao → Đã giao; thêm Đã hủy, Trả hàng/Hoàn tiền |
| 12 | Trừ kho | Ngay khi đặt hàng; đơn hủy thì cộng lại; đơn chuyển khoản chưa trả sau 24 giờ tự hủy |
| 13 | Hủy / trả | Khách tự hủy khi đơn còn “Chờ xác nhận” hoặc “Đã xác nhận”; yêu cầu trả hàng (V2) |
| 14 | Hạn trả hàng | 7 ngày sau khi nhận (Admin sửa được) |
| 15 | Mã giảm giá | Theo %, số tiền cố định, miễn phí ship (MVP); giới hạn theo khách/danh mục (V2) |
| 16 | Khuyến mãi | Giá khuyến mãi có thời hạn theo sản phẩm/danh mục (MVP); Flash Sale (V3) |
| 17 | Đánh giá | Chỉ khách đã nhận hàng; hiện ngay, tối đa 5 ảnh; nhân viên ẩn/trả lời được |
| 18 | Quyền Staff | Xử lý đơn; quản lý sản phẩm & tồn kho (không xóa hẳn); xem khách & đánh giá. **Không** xem doanh thu, không quản lý mã giảm giá/khuyến mãi |
| 19 | Thông báo | Chuông thông báo trên web (MVP); Email/Zalo (V3) |
| 20 | AI | Viết mô tả + dịch sản phẩm cho Admin (MVP); chat tư vấn, tìm kiếm bằng câu tự nhiên, gợi ý sản phẩm (V2) |
| 21 | Tiếng Anh | Giao diện VI/EN; tên & mô tả sản phẩm có bản tiếng Anh do AI dịch sẵn, nhân viên sửa được; giá luôn là VNĐ |
| 22 | Giao diện | **Đổi (v1.1):** màu chính xanh dương #2563EB (xanh lá #16A34A chỉ dùng báo thành công), nền trắng + xám nhạt #F8FAFC, font Be Vietnam Pro, bố cục kiểu sàn TMĐT lớn; vẫn có chế độ tối; thanh menu dưới đáy trên điện thoại (4 mục) |
| 23 | Pháp lý | Chưa có giấy đăng ký kinh doanh → làm sẵn trang chính sách; VNPay/MoMo chờ đến khi có giấy |
| 24 | Chia giai đoạn | Đồng ý chia MVP / V2 / V3 như mục 14 |
| 25 | Thiết kế trước V2/V3 | Nút trợ lý AI (V2) và Flash Sale (V3) được thiết kế sẵn, đánh dấu rõ, nhưng không làm ở MVP |
| 26 | Thông số kỹ thuật | Mỗi sản phẩm có bảng thông số (tên – giá trị, VI/EN), ví dụ Chất liệu, Xuất xứ, Kích thước |

**Giá trị mặc định** (Admin sửa được trong “Cài đặt cửa hàng”, ghi ở đây để khỏi phải hỏi lại):
ngưỡng “sắp hết hàng” = 5 sản phẩm; miễn phí ship cho đơn từ 500.000đ; hạn chuyển khoản = 24 giờ; hạn trả hàng = 7 ngày; giới hạn AI (V2) = 20 lượt/khách/ngày.

---

## 1. Tổng quan và mục tiêu dự án

**Tổng quan:** Một website bán hàng tổng hợp cho thị trường Việt Nam. Chủ cửa hàng (Admin) và nhân viên (Staff) quản lý sản phẩm, kho, đơn hàng trên cùng hệ thống; khách hàng tìm, chọn, mua và theo dõi đơn dễ dàng trên cả máy tính và điện thoại.

**Mục tiêu:**
1. Khách tìm được sản phẩm nhanh, đặt hàng trong vài bước, không bắt buộc đăng ký.
2. Người bán quản lý sản phẩm (kể cả nhập từ Excel), tồn kho, đơn hàng, khách hàng, khuyến mãi và xem doanh thu ở một nơi.
3. Không bao giờ bán quá số hàng có trong kho.
4. An toàn: mỗi vai trò chỉ thấy và làm đúng việc của mình; không lộ dữ liệu khách.
5. Dễ bảo trì, dễ mở rộng: thêm VNPay/MoMo, GHN/GHTK, AI tư vấn sau này mà không phải làm lại.

**Thước đo thành công của MVP:** một khách lạ có thể đặt và nhận một đơn COD hoặc chuyển khoản từ đầu đến cuối; nhân viên xử lý đơn mà không cần hỏi lập trình viên.

---

## 2. Phạm vi dự án

**Trong phạm vi (MVP):** mọi chức năng ghi “MVP” ở mục 14.

**Ngoài phạm vi MVP** (để V2/V3): trợ lý AI cho khách, trả hàng trên web, OTP điện thoại, VNPay/MoMo, nối GHN/GHTK, Flash Sale, Email/Zalo/SMS.

**Không làm** (trong mọi giai đoạn hiện tại): nhiều người bán, giá sỉ, xuất hóa đơn công ty, ứng dụng điện thoại riêng (web đã dùng tốt trên điện thoại), nhiều kho hàng.

**Giả định:** một kho hàng duy nhất; một loại tiền là VNĐ; giá đã gồm thuế (nếu có).

---

## 3. Danh sách chức năng

### 3.1 Khách hàng (Customer & khách vãng lai)
- Xem trang chủ, danh mục, sản phẩm mà không cần đăng nhập.
- Tìm kiếm theo tên (có gợi ý khi gõ, tìm được cả khi gõ không dấu).
- Lọc theo danh mục, khoảng giá, thương hiệu, số sao đánh giá, thuộc tính (size, màu…), đang khuyến mãi, còn hàng; bộ lọc đang dùng hiện thành chip xóa nhanh; sắp xếp: phổ biến, mới nhất, bán chạy, giá tăng/giảm.
- Trang chi tiết: nhiều ảnh (phóng to được), chọn biến thể (giá/ảnh/tồn kho đổi theo), thông tin vận chuyển, mô tả, bảng thông số kỹ thuật, đánh giá, sản phẩm liên quan.
- Giỏ hàng: thêm/sửa số lượng/xóa; tích chọn món muốn mua (món không chọn vẫn nằm lại trong giỏ); giỏ của khách vãng lai được giữ trên trình duyệt và gộp vào tài khoản khi đăng nhập.
- Đặt hàng: nhập/chọn địa chỉ, xem phí ship, nhập mã giảm giá, chọn COD hoặc chuyển khoản, ghi chú.
- Chuyển khoản: hiện mã VietQR có sẵn số tiền + nội dung là mã đơn; đếm ngược 24 giờ.
- Tra cứu đơn cho khách vãng lai: mã đơn + số điện thoại.
- Tài khoản: thông tin cá nhân, sổ địa chỉ, lịch sử đơn, chi tiết + dòng thời gian trạng thái, hủy đơn, sản phẩm yêu thích, đánh giá sản phẩm đã nhận, chuông thông báo.
- Đăng ký/đăng nhập bằng Email + mật khẩu hoặc Google; quên mật khẩu.
- Đổi ngôn ngữ VI/EN, chế độ sáng/tối.

### 3.2 Nhân viên (Staff)
- Đơn hàng: xem, lọc, xác nhận, đổi trạng thái, xác nhận đã nhận tiền chuyển khoản, hủy đơn (có lý do), in phiếu giao hàng.
- Sản phẩm & danh mục: thêm/sửa, ẩn/hiện, quản lý biến thể và ảnh, nhập từ Excel, dùng AI viết mô tả và dịch.
- Tồn kho: nhập thêm, điều chỉnh (bắt buộc ghi lý do), xem lịch sử kho, danh sách sắp hết hàng.
- Khách hàng: xem danh sách, thông tin, lịch sử đơn.
- Đánh giá: ẩn/hiện, trả lời.
- Nhận thông báo đơn mới, sắp hết hàng.

### 3.3 Quản trị viên (Admin)
Tất cả quyền của Staff, cộng thêm:
- Dashboard doanh thu, số đơn, khách mới, sản phẩm bán chạy, sản phẩm sắp hết hàng.
- Xóa sản phẩm/danh mục (xóa mềm — có thể khôi phục).
- Mã giảm giá và chương trình giá khuyến mãi.
- Bảng phí vận chuyển theo vùng, ngưỡng miễn phí ship.
- Quản lý tài khoản nhân viên (tạo, đổi vai trò, khóa); khóa/mở khóa tài khoản khách.
- Cài đặt cửa hàng: tên, logo, thông tin ngân hàng cho VietQR, liên hệ, nội dung trang chính sách, các giá trị mặc định.

### 3.4 Hệ thống (tự động)
- Trừ kho khi đặt, cộng lại khi hủy — làm trong **một thao tác duy nhất** để hai người không mua cùng một món cuối cùng.
- Tự hủy đơn chuyển khoản quá 24 giờ chưa thanh toán (chạy định kỳ mỗi 15 phút).
- Tạo thông báo khi: đặt hàng thành công, đổi trạng thái đơn, có đơn mới (cho Staff/Admin), biến thể xuống dưới ngưỡng tồn kho.
- Tự áp giá khuyến mãi khi đến ngày bắt đầu, tự bỏ khi hết hạn.

---

## 4. Danh sách màn hình

### 4.1 Phía khách hàng
| Màn hình | Đường dẫn | Chức năng chính |
|---|---|---|
| Trang chủ | `/` | Banner nhỏ, danh mục nổi bật, sản phẩm khuyến mãi, mới về, bán chạy |
| Danh sách / Tìm kiếm | `/danh-muc/[slug]`, `/tim-kiem?q=` | Lưới sản phẩm (5 cột desktop / 3 tablet / 2 mobile), bộ lọc, sắp xếp, phân trang |
| Chi tiết sản phẩm | `/san-pham/[slug]` | Ảnh, chọn biến thể, giá (gạch ngang nếu khuyến mãi), tồn kho, thêm giỏ / mua ngay, yêu thích, mô tả, đánh giá, sản phẩm liên quan |
| Giỏ hàng | `/gio-hang` | Danh sách, đổi số lượng, báo hết hàng/đổi giá, tạm tính |
| Thanh toán | `/thanh-toan` | Một trang chia các bước đánh số: người nhận → địa chỉ (Tỉnh → Phường/Xã) → vận chuyển (MVP chỉ có “Giao hàng tiêu chuẩn”, phí theo vùng) → thanh toán (COD/chuyển khoản) → xác nhận; tổng tiền luôn hiện bên cạnh |
| Đặt hàng thành công | `/dat-hang-thanh-cong/[ma]` | Mã đơn; nếu chuyển khoản: mã VietQR + đếm ngược 24 giờ |
| Tra cứu đơn | `/tra-cuu-don` | Nhập mã đơn + SĐT → xem trạng thái, hủy nếu được phép |
| Đăng nhập / Đăng ký / Quên mật khẩu | `/dang-nhap`, `/dang-ky`, `/quen-mat-khau` | Email + mật khẩu, nút Google |
| Tài khoản | `/tai-khoan` | Thông tin cá nhân, đổi mật khẩu |
| Sổ địa chỉ | `/tai-khoan/dia-chi` | Thêm/sửa/xóa, chọn mặc định |
| Đơn hàng của tôi | `/tai-khoan/don-hang` | Danh sách theo tab trạng thái |
| Chi tiết đơn | `/tai-khoan/don-hang/[ma]` | Dòng thời gian trạng thái, sản phẩm, tiền, hủy, đánh giá |
| Yêu thích | `/tai-khoan/yeu-thich` | Sản phẩm đã lưu |
| Thông báo | `/tai-khoan/thong-bao` | Danh sách, đánh dấu đã đọc |
| Trang chính sách | `/gioi-thieu`, `/chinh-sach-doi-tra`, `/chinh-sach-van-chuyen`, `/chinh-sach-bao-mat`, `/dieu-khoan`, `/lien-he` | Nội dung do Admin soạn |
| Không tìm thấy / Lỗi | `404`, `500` | Thông báo thân thiện, nút về trang chủ |

Thành phần chung: header cố định (logo, ô tìm kiếm lớn, tài khoản, chuông, yêu thích, giỏ hàng có số, nút VI/EN, sáng/tối; bên dưới là thanh danh mục), footer (thông tin cửa hàng, chính sách), thanh menu dưới đáy trên điện thoại (Trang chủ · Danh mục · Giỏ hàng · Tài khoản).

### 4.2 Phía quản trị (`/admin`, chỉ Admin & Staff)
| Màn hình | Đường dẫn | Ai dùng |
|---|---|---|
| Dashboard | `/admin` | Admin (Staff thấy bản rút gọn: đơn cần xử lý, sắp hết hàng — không có doanh thu) |
| Đơn hàng | `/admin/don-hang` | Admin, Staff — lọc theo trạng thái/thanh toán/ngày, tìm theo mã/SĐT |
| Chi tiết đơn | `/admin/don-hang/[ma]` | Admin, Staff — đổi trạng thái, xác nhận tiền, hủy, in phiếu |
| Sản phẩm | `/admin/san-pham` | Admin, Staff — danh sách, lọc, ẩn/hiện |
| Thêm/sửa sản phẩm | `/admin/san-pham/moi`, `/admin/san-pham/[id]` | Admin, Staff — thông tin VI/EN, nút AI, ảnh, biến thể |
| Nhập Excel | `/admin/san-pham/nhap-excel` | Admin, Staff — tải file mẫu, tải lên, xem trước lỗi, xác nhận nhập |
| Danh mục | `/admin/danh-muc` | Admin, Staff (xóa: chỉ Admin) |
| Tồn kho | `/admin/ton-kho` | Admin, Staff — danh sách biến thể, nhập/điều chỉnh, lịch sử |
| Khách hàng | `/admin/khach-hang`, `/admin/khach-hang/[id]` | Admin, Staff (khóa: chỉ Admin) |
| Đánh giá | `/admin/danh-gia` | Admin, Staff |
| Mã giảm giá | `/admin/ma-giam-gia` | Admin |
| Khuyến mãi | `/admin/khuyen-mai` | Admin |
| Phí vận chuyển | `/admin/van-chuyen` | Admin |
| Nhân viên | `/admin/nhan-vien` | Admin |
| Cài đặt cửa hàng | `/admin/cai-dat` | Admin |
| Thông báo | `/admin/thong-bao` | Admin, Staff |

---

## 5. Luồng hoạt động

### 5.1 Khách mua hàng
1. Vào web → tìm/lọc → mở chi tiết → chọn biến thể → **Thêm vào giỏ** (hoặc **Mua ngay**).
2. Vào giỏ → kiểm tra → **Thanh toán**.
3. Nhập người nhận + địa chỉ (khách có tài khoản chọn từ sổ địa chỉ). Hệ thống tính phí ship theo tỉnh.
4. Nhập mã giảm giá (nếu có) → hệ thống kiểm tra và hiện số tiền giảm.
5. Chọn **COD** hoặc **Chuyển khoản** → **Đặt hàng**.
6. Máy chủ tính lại toàn bộ giá (không tin số tiền từ trình duyệt), kiểm tra tồn kho, trừ kho, tạo đơn trạng thái **Chờ xác nhận** → báo thành công.
   - Nếu có món hết hàng ngay lúc đó: báo rõ món nào, không tạo đơn.
7. Chuyển khoản: màn hình hiện mã VietQR (số tiền + nội dung = mã đơn). Khách chuyển tiền rồi chờ nhân viên xác nhận.
8. Khách theo dõi đơn qua chuông thông báo (có tài khoản) hoặc trang tra cứu đơn (vãng lai).
9. Khi đơn **Đã giao**, khách có tài khoản được đánh giá từng sản phẩm.

### 5.2 Khách hủy đơn
- Được tự hủy khi đơn ở **Chờ xác nhận** hoặc **Đã xác nhận** → hàng được cộng lại kho, mã giảm giá trả lại lượt dùng.
- Nếu đơn chuyển khoản đã trả tiền mà bị hủy → đơn chuyển sang cần hoàn tiền; nhân viên chuyển trả tiền thủ công rồi bấm **Đã hoàn tiền**.

### 5.3 Nhân viên xử lý đơn
1. Có đơn mới → chuông báo.
2. Đơn chuyển khoản: kiểm tra tài khoản ngân hàng → bấm **Đã nhận tiền** (đơn chưa nhận tiền thì không xác nhận được).
3. **Xác nhận** → **Đang đóng gói** (in phiếu giao hàng) → giao cho shipper, nhập mã vận đơn → **Đang giao** → **Đã giao** (đơn COD: đồng thời ghi nhận đã thu tiền).
4. Mỗi bước tự ghi lại ai làm, lúc nào, và gửi thông báo cho khách.
5. Giao thất bại / khách bom hàng → **Hủy** với lý do, hàng cộng lại kho.

### 5.4 Quản lý sản phẩm & kho
1. Thêm sản phẩm: nhập tên tiếng Việt → bấm **AI viết mô tả** → sửa → bấm **AI dịch sang tiếng Anh** → kiểm tra → thêm ảnh, biến thể (giá, tồn kho, mã SKU) → lưu ở dạng **Nháp** hoặc **Đang bán**.
2. Nhập Excel: tải file mẫu → điền → tải lên → hệ thống báo dòng lỗi → xác nhận nhập.
3. Nhập thêm hàng / điều chỉnh kho: luôn ghi lý do, lưu vào lịch sử kho.
4. Biến thể xuống dưới ngưỡng → chuông báo + hiện trong danh sách “sắp hết hàng”.

### 5.5 Admin
Xem Dashboard theo ngày/tuần/tháng → tạo mã giảm giá, khuyến mãi → chỉnh phí ship → quản lý nhân viên → cập nhật cài đặt và trang chính sách.

---

## 6. Dữ liệu cần lưu và quan hệ giữa các bảng

**Nguyên tắc:**
- Tiền lưu bằng **số nguyên đồng** (không có số lẻ), ví dụ 150000.
- Trường có hai ngôn ngữ đặt tên `_vi` và `_en`.
- Đơn hàng **chụp lại** tên, giá, địa chỉ tại thời điểm mua, để sau này sửa sản phẩm không làm sai đơn cũ.
- Không xóa hẳn sản phẩm/danh mục mà đánh dấu đã xóa (xóa mềm).
- Mọi bảng có `created_at`, `updated_at`.

### 6.1 Các bảng (MVP)

| Bảng | Lưu gì | Cột chính |
|---|---|---|
| `profiles` | Thông tin người dùng (gắn với tài khoản Supabase Auth) | id, full_name, phone, role (`admin`/`staff`/`customer`), is_locked, preferred_locale |
| `addresses` | Sổ địa chỉ | user_id, recipient_name, phone, province_code, ward_code, street, is_default |
| `provinces`, `wards` | Danh mục hành chính 2 cấp (34 tỉnh/thành) | code, name |
| `categories` | Danh mục (có danh mục con) | parent_id, name_vi, name_en, slug, image_url, sort_order, is_active, deleted_at |
| `product_specs` | Thông số kỹ thuật | product_id, name_vi, name_en, value_vi, value_en, sort_order |
| `products` | Sản phẩm | category_id, name_vi, name_en, slug, short_desc_vi/en, description_vi/en, brand, status (`draft`/`active`/`hidden`), sold_count, rating_avg, rating_count, deleted_at |
| `product_options` | Tên lựa chọn của sản phẩm | product_id, name_vi, name_en (vd “Size”), sort_order |
| `product_option_values` | Giá trị lựa chọn | option_id, value_vi, value_en (vd “M”) |
| `product_variants` | Từng phiên bản cụ thể có thể mua | product_id, sku (duy nhất), price, stock, low_stock_threshold, weight_grams, image_url, is_active |
| `variant_option_values` | Biến thể gồm những giá trị nào | variant_id, option_value_id |
| `product_images` | Ảnh sản phẩm | product_id, url, alt, sort_order |
| `promotions` | Chương trình giá khuyến mãi | name, discount_type (`percent`/`fixed`), value, starts_at, ends_at, is_active |
| `promotion_targets` | Áp cho sản phẩm/danh mục nào | promotion_id, product_id hoặc category_id |
| `coupons` | Mã giảm giá | code, type (`percent`/`fixed`/`free_shipping`), value, max_discount, min_order_amount, starts_at, ends_at, usage_limit, used_count, is_active *(V2: per_user_limit, new_customer_only, category_id)* |
| `coupon_redemptions` | Lượt dùng mã | coupon_id, order_id, user_id hoặc phone |
| `shipping_zones` | Vùng phí ship | name, fee |
| `shipping_zone_provinces` | Tỉnh nào thuộc vùng nào | zone_id, province_code |
| `carts`, `cart_items` | Giỏ hàng | carts: user_id hoặc guest_token · cart_items: cart_id, variant_id, quantity |
| `wishlists` | Yêu thích | user_id, product_id |
| `orders` | Đơn hàng | code (vd `DH261203001`), user_id (có thể trống), customer_name, phone, email, địa chỉ chụp lại, subtotal, discount_amount, shipping_fee, total, coupon_code, payment_method (`cod`/`bank_transfer`), payment_status (`unpaid`/`paid`/`refund_pending`/`refunded`), status, payment_deadline, tracking_code, carrier_name, note, cancel_reason |
| `order_items` | Dòng sản phẩm trong đơn | order_id, variant_id, product_name, variant_label, sku, unit_price, quantity, line_total |
| `order_status_history` | Dòng thời gian đơn | order_id, from_status, to_status, changed_by, note |
| `inventory_movements` | Lịch sử kho | variant_id, change (+/-), reason (`import`/`order`/`cancel`/`adjust`/`return`), order_id, note, created_by |
| `reviews` | Đánh giá | product_id, order_item_id (duy nhất — mỗi món mua đánh giá 1 lần), user_id, rating 1–5, content, is_hidden, staff_reply |
| `review_images` | Ảnh đánh giá (tối đa 5) | review_id, url |
| `notifications` | Chuông thông báo | user_id, type, title_vi/en, body_vi/en, link, is_read |
| `store_settings` | Cài đặt cửa hàng | key, value (tên shop, thông tin ngân hàng, ngưỡng miễn phí ship, hạn chuyển khoản, hạn trả hàng, nội dung trang chính sách…) |
| `audit_logs` | Nhật ký thao tác quản trị quan trọng | actor_id, action, target, detail |

**V2 thêm:** `return_requests` (+ ảnh), `ai_usage` (đếm lượt AI để giới hạn), `ai_chat_sessions`, `ai_chat_messages`.
**V3 thêm:** `payments` (giao dịch VNPay/MoMo), `shipments` (vận đơn GHN/GHTK), `flash_sales`.

### 6.2 Quan hệ chính (đọc là “một … có nhiều …”)
```
categories ─< categories (danh mục con)
categories ─< products ─< product_variants ─< variant_option_values >─ product_option_values >─ product_options >─ products
products ─< product_images, product_specs
profiles ─< addresses, orders, wishlists, reviews, notifications
orders ─< order_items >─ product_variants
orders ─< order_status_history
product_variants ─< inventory_movements
order_items ─ reviews (1–1) ─< review_images
coupons ─< coupon_redemptions >─ orders
promotions ─< promotion_targets >─ products / categories
shipping_zones ─< shipping_zone_provinces >─ provinces ─< wards
```

---

## 7. Phân quyền người dùng

| Việc | Khách vãng lai | Customer | Staff | Admin |
|---|:-:|:-:|:-:|:-:|
| Xem sản phẩm, tìm kiếm | ✓ | ✓ | ✓ | ✓ |
| Giỏ hàng, đặt hàng | ✓ | ✓ | ✓ | ✓ |
| Tra cứu đơn bằng mã + SĐT | ✓ | ✓ | – | – |
| Sổ địa chỉ, lịch sử đơn, yêu thích, thông báo | – | ✓ (của mình) | – | – |
| Đánh giá sản phẩm đã nhận | – | ✓ | – | – |
| Xem/xử lý mọi đơn hàng | – | – | ✓ | ✓ |
| Thêm/sửa sản phẩm, danh mục, tồn kho, nhập Excel | – | – | ✓ | ✓ |
| Xóa sản phẩm/danh mục | – | – | – | ✓ |
| Xem khách hàng | – | – | ✓ | ✓ |
| Khóa tài khoản khách | – | – | – | ✓ |
| Ẩn/trả lời đánh giá | – | – | ✓ | ✓ |
| Mã giảm giá, khuyến mãi, phí ship | – | – | – | ✓ |
| Doanh thu trên Dashboard | – | – | – | ✓ |
| Quản lý nhân viên, cài đặt cửa hàng | – | – | – | ✓ |

**Cách bảo vệ (giải thích đơn giản):** quyền được kiểm tra ở **ba lớp**:
1. Giao diện ẩn nút không được dùng (chỉ để dễ nhìn, không phải bảo mật).
2. Máy chủ kiểm tra vai trò trước mỗi thao tác.
3. Chính database có “luật” (Row Level Security): dù ai đó gửi yêu cầu trực tiếp, database vẫn chỉ trả về dữ liệu họ được phép thấy — ví dụ khách chỉ đọc được đơn của chính mình.

Tài khoản Admin đầu tiên được tạo thủ công một lần; sau đó Admin tạo nhân viên trong trang quản trị. Không ai tự đăng ký thành Staff/Admin được.

---

## 8. Kiến trúc hệ thống và cấu trúc thư mục

### 8.1 Kiến trúc (giải thích đơn giản)
```
Trình duyệt khách / nhân viên
        │
        ▼
 Vercel (chạy web Next.js)
   ├─ Trang giao diện (Next.js + Tailwind + shadcn/ui)
   ├─ API Routes (máy chủ: tính giá, đặt hàng, gọi AI…)  ──► Claude API (AI)
   └─ Cron (mỗi 15 phút: tự hủy đơn chuyển khoản quá hạn, bật/tắt khuyến mãi)
        │
        ▼
 Supabase
   ├─ PostgreSQL (dữ liệu + luật phân quyền RLS + hàm đặt hàng an toàn)
   ├─ Auth (đăng nhập Email, Google)
   └─ Storage (ảnh sản phẩm, ảnh đánh giá)
```

**Lựa chọn kỹ thuật chính:**
- **Next.js App Router + TypeScript**: một dự án chứa cả giao diện lẫn API.
- **Đa ngôn ngữ**: thư viện `next-intl`; mọi chữ giao diện nằm trong `messages/vi.json` và `messages/en.json`, không viết thẳng vào code.
- **Kiểm tra dữ liệu đầu vào**: thư viện `zod`, dùng chung cho form (trình duyệt) và API (máy chủ).
- **Đặt hàng an toàn**: một hàm trong database (`place_order`) làm tất cả trong một lần — kiểm tra kho, trừ kho, ghi đơn, ghi lượt mã giảm giá. Lỗi giữa chừng thì không có gì bị ghi.
- **Mã VietQR**: tạo ảnh QR theo chuẩn VietQR từ số tài khoản trong Cài đặt + số tiền + mã đơn. Không cần hợp đồng với ngân hàng.
- **Nhập Excel**: đọc file `.xlsx` trên máy chủ, kiểm tra từng dòng, xem trước rồi mới ghi.
- **Ảnh**: tải lên Supabase Storage, giới hạn dung lượng và loại file; hiển thị qua `next/image` để tự thu nhỏ.
- **Khóa bí mật** (Supabase service key, Claude API key) chỉ nằm trong biến môi trường trên Vercel, không bao giờ ở trong code hay gửi về trình duyệt.

### 8.2 Cấu trúc thư mục
```
/
├─ CLAUDE.md                  # quy tắc làm việc cho Claude Code
├─ docs/
│  ├─ plan.md                 # bản kế hoạch này
│  └─ excel-template.md       # mô tả file Excel mẫu
├─ design/                    # bản thiết kế giao diện
├─ messages/
│  ├─ vi.json
│  └─ en.json
├─ public/                    # logo, ảnh tĩnh, file Excel mẫu
├─ supabase/
│  ├─ migrations/             # các file tạo/sửa bảng, luật RLS, hàm place_order
│  └─ seed.sql                # dữ liệu mẫu (danh mục, sản phẩm giả, tỉnh/xã)
├─ src/
│  ├─ app/
│  │  ├─ [locale]/
│  │  │  ├─ (shop)/           # trang khách: trang chủ, danh mục, sản phẩm, giỏ, thanh toán…
│  │  │  ├─ (auth)/           # đăng nhập, đăng ký, quên mật khẩu
│  │  │  ├─ tai-khoan/        # khu vực tài khoản khách
│  │  │  └─ admin/            # khu vực quản trị
│  │  └─ api/                 # API Routes (xem mục 9)
│  ├─ components/
│  │  ├─ ui/                  # thành phần shadcn/ui
│  │  ├─ shop/                # thẻ sản phẩm, bộ lọc, giỏ hàng…
│  │  ├─ admin/               # bảng dữ liệu, form sản phẩm…
│  │  └─ layout/              # header, footer, menu dưới đáy
│  ├─ features/               # mỗi nhóm nghiệp vụ một thư mục
│  │  ├─ products/            #   (truy vấn, kiểm tra dữ liệu, hàm xử lý)
│  │  ├─ cart/
│  │  ├─ checkout/
│  │  ├─ orders/
│  │  ├─ inventory/
│  │  ├─ coupons/
│  │  ├─ promotions/
│  │  ├─ shipping/
│  │  ├─ reviews/
│  │  ├─ notifications/
│  │  ├─ dashboard/
│  │  └─ ai/
│  ├─ lib/
│  │  ├─ supabase/            # kết nối Supabase (phía trình duyệt / máy chủ / quyền admin)
│  │  ├─ auth/                # lấy người dùng hiện tại, kiểm tra vai trò
│  │  ├─ money.ts             # định dạng VNĐ (150.000 ₫)
│  │  ├─ vietqr.ts
│  │  └─ rate-limit.ts
│  ├─ i18n/                   # cấu hình next-intl
│  └─ middleware.ts           # chặn /admin và /tai-khoan nếu chưa đăng nhập/không đủ quyền
├─ tests/
│  ├─ unit/                   # kiểm tra hàm tính giá, phí ship, mã giảm giá
│  └─ e2e/                    # kiểm tra luồng mua hàng bằng trình duyệt tự động (Playwright)
├─ vercel.json                # lịch chạy cron
└─ .env.example               # danh sách biến môi trường (không có giá trị thật)
```

---

## 9. Danh sách API cần xây dựng

Ghi chú: phần lớn việc **đọc** dữ liệu công khai (danh sách sản phẩm…) được trang lấy trực tiếp trên máy chủ. API dưới đây dùng cho các thao tác **ghi** và các việc cần kiểm tra quyền. Cột “Quyền”: Công khai / Customer / Staff / Admin.

### 9.1 Công khai & khách hàng
| Phương thức | Đường dẫn | Việc | Quyền |
|---|---|---|---|
| GET | `/api/products` | Danh sách + lọc + sắp xếp + phân trang | Công khai |
| GET | `/api/products/[slug]` | Chi tiết sản phẩm | Công khai |
| GET | `/api/search/suggest?q=` | Gợi ý khi gõ tìm kiếm | Công khai |
| GET | `/api/categories` | Cây danh mục | Công khai |
| GET | `/api/locations/provinces`, `/api/locations/wards?province=` | Tỉnh, phường/xã | Công khai |
| GET/POST/PATCH/DELETE | `/api/cart`, `/api/cart/items/[id]` | Giỏ hàng | Công khai (theo mã giỏ) / Customer |
| POST | `/api/cart/merge` | Gộp giỏ vãng lai vào tài khoản | Customer |
| POST | `/api/checkout/quote` | Tính tạm: tiền hàng, giảm giá, phí ship, tổng | Công khai |
| POST | `/api/coupons/validate` | Kiểm tra mã giảm giá | Công khai |
| POST | `/api/orders` | Đặt hàng | Công khai / Customer |
| POST | `/api/orders/lookup` | Tra đơn bằng mã + SĐT | Công khai (giới hạn số lần thử) |
| GET | `/api/me/orders`, `/api/me/orders/[code]` | Đơn của tôi | Customer |
| POST | `/api/orders/[code]/cancel` | Khách hủy đơn | Customer / vãng lai (kèm SĐT) |
| GET/POST/PATCH/DELETE | `/api/me/addresses` | Sổ địa chỉ | Customer |
| GET/POST/DELETE | `/api/me/wishlist` | Yêu thích | Customer |
| POST | `/api/reviews` | Viết đánh giá (kèm ảnh) | Customer |
| GET/PATCH | `/api/me/notifications` | Xem, đánh dấu đã đọc | Customer / Staff / Admin |
| PATCH | `/api/me/profile` | Sửa thông tin cá nhân | Customer |

*(Đăng ký, đăng nhập, Google, quên mật khẩu dùng trực tiếp Supabase Auth, không cần API riêng.)*

### 9.2 Quản trị
| Phương thức | Đường dẫn | Việc | Quyền |
|---|---|---|---|
| GET | `/api/admin/dashboard` | Số liệu tổng hợp | Admin (Staff: bản không có doanh thu) |
| GET/POST | `/api/admin/products` | Danh sách / tạo | Staff, Admin |
| GET/PATCH | `/api/admin/products/[id]` | Xem / sửa | Staff, Admin |
| DELETE | `/api/admin/products/[id]` | Xóa mềm | Admin |
| POST | `/api/admin/products/import/preview` | Đọc file Excel, trả lỗi từng dòng | Staff, Admin |
| POST | `/api/admin/products/import/commit` | Ghi dữ liệu đã xem trước | Staff, Admin |
| POST | `/api/admin/uploads` | Tải ảnh lên | Staff, Admin |
| CRUD | `/api/admin/categories` | Danh mục (xóa: Admin) | Staff, Admin |
| GET | `/api/admin/inventory` | Tồn kho, lọc sắp hết | Staff, Admin |
| POST | `/api/admin/inventory/adjust` | Nhập thêm / điều chỉnh (bắt buộc lý do) | Staff, Admin |
| GET | `/api/admin/inventory/[variantId]/history` | Lịch sử kho | Staff, Admin |
| GET | `/api/admin/orders`, `/api/admin/orders/[code]` | Danh sách / chi tiết | Staff, Admin |
| PATCH | `/api/admin/orders/[code]/status` | Đổi trạng thái (theo đúng thứ tự cho phép) | Staff, Admin |
| POST | `/api/admin/orders/[code]/mark-paid` | Xác nhận đã nhận tiền | Staff, Admin |
| POST | `/api/admin/orders/[code]/mark-refunded` | Xác nhận đã hoàn tiền | Staff, Admin |
| GET | `/api/admin/customers`, `/api/admin/customers/[id]` | Khách hàng | Staff, Admin |
| PATCH | `/api/admin/customers/[id]/lock` | Khóa/mở | Admin |
| GET/PATCH | `/api/admin/reviews`, `/api/admin/reviews/[id]` | Ẩn/hiện, trả lời | Staff, Admin |
| CRUD | `/api/admin/coupons` | Mã giảm giá | Admin |
| CRUD | `/api/admin/promotions` | Khuyến mãi | Admin |
| CRUD | `/api/admin/shipping-zones` | Phí ship | Admin |
| CRUD | `/api/admin/staff` | Nhân viên | Admin |
| GET/PATCH | `/api/admin/settings` | Cài đặt cửa hàng | Admin |
| POST | `/api/admin/ai/describe` | AI viết mô tả | Staff, Admin |
| POST | `/api/admin/ai/translate` | AI dịch VI → EN | Staff, Admin |

### 9.3 Hệ thống
| Phương thức | Đường dẫn | Việc | Quyền |
|---|---|---|---|
| GET | `/api/cron/expire-orders` | Hủy đơn chuyển khoản quá hạn, trả kho | Chỉ Vercel Cron (mã bí mật) |

### 9.4 V2 / V3
- V2: `POST /api/ai/chat`, `POST /api/ai/search`, `GET /api/recommendations`, `POST /api/returns`, `/api/admin/returns`.
- V3: `POST /api/payments/vnpay/create`, `GET /api/payments/vnpay/ipn`, `POST /api/payments/momo/create`, `POST /api/payments/momo/ipn`, `POST /api/shipping/quote`, `POST /api/admin/shipments`.

---

## 10. Bảo mật và kiểm tra dữ liệu đầu vào

### 10.1 Bảo mật
1. **Bật RLS cho mọi bảng**; viết luật riêng cho từng vai trò. Kiểm tra bằng cách thử đọc dữ liệu của người khác và phải bị chặn.
2. **Không tin trình duyệt**: giá, giảm giá, phí ship, tổng tiền luôn được máy chủ tính lại khi đặt hàng.
3. **Khóa bí mật** chỉ ở biến môi trường; có `.env.example` không chứa giá trị thật; file `.env` nằm trong `.gitignore`. Khóa “service role” của Supabase chỉ dùng trên máy chủ, ở đúng những chỗ cần thiết.
4. **Giới hạn số lần gọi**: tra cứu đơn, mã giảm giá, đăng nhập, gọi AI — chống dò mã đơn và lạm dụng.
5. **Tải file**: chỉ nhận ảnh JPG/PNG/WebP ≤ 5 MB; file Excel `.xlsx` ≤ 5 MB và ≤ 2.000 dòng; đổi tên file ngẫu nhiên khi lưu.
6. **Chống chèn mã độc**: không hiển thị HTML do người dùng nhập; mô tả sản phẩm dùng định dạng đơn giản và được lọc trước khi hiển thị.
7. **Cron** chỉ chạy được khi có mã bí mật.
8. **Tài khoản bị khóa** không đăng nhập được và không đặt hàng được.
9. **Nhật ký** (`audit_logs`) ghi các thao tác quan trọng: đổi trạng thái đơn, xác nhận tiền, điều chỉnh kho, đổi quyền nhân viên.
10. **AI**: không gửi thông tin cá nhân của khách (SĐT, địa chỉ) cho AI; nội dung AI tạo ra chỉ là bản nháp để nhân viên duyệt.
11. **Mật khẩu** do Supabase Auth quản lý (không tự lưu); yêu cầu tối thiểu 8 ký tự.
12. **Cookie** đăng nhập ở chế độ an toàn (HttpOnly, Secure); dùng HTTPS (Vercel có sẵn).
13. **Dữ liệu cá nhân**: có trang Chính sách bảo mật; khách xem và sửa được thông tin của mình.

### 10.2 Quy tắc kiểm tra dữ liệu (ví dụ chính)
| Dữ liệu | Quy tắc |
|---|---|
| Họ tên | 2–100 ký tự |
| Số điện thoại | Số di động Việt Nam 10 số, bắt đầu bằng 0 (chấp nhận nhập +84 rồi tự đổi) |
| Email | Đúng định dạng, ≤ 255 ký tự |
| Địa chỉ | Tỉnh và Phường/Xã phải có trong danh mục; số nhà/đường 5–255 ký tự |
| Số lượng mua | Số nguyên 1–99 và ≤ tồn kho |
| Giá | Số nguyên ≥ 0, ≤ 1.000.000.000 |
| Mã SKU | Duy nhất, chữ/số/gạch ngang, ≤ 50 ký tự |
| Mã giảm giá | Chữ in hoa + số, 3–30 ký tự; % từ 1–100; ngày kết thúc sau ngày bắt đầu |
| Đánh giá | 1–5 sao; nội dung ≤ 1.000 ký tự; ≤ 5 ảnh |
| Ghi chú đơn | ≤ 500 ký tự |
| Chuyển trạng thái đơn | Chỉ theo các bước cho phép (vd không thể từ “Đã giao” về “Chờ xác nhận”) |

Mọi lỗi kiểm tra đều báo **bằng ngôn ngữ đang chọn**, ngay dưới ô nhập sai.

---

## 11. Giao diện và trải nghiệm người dùng

- **Phong cách** (chi tiết ở `docs/design.md`): hiện đại, tối giản; màu chính xanh dương **#2563EB**; nền trắng + **#F8FAFC**; chữ **#0F172A**; thành công #16A34A, cảnh báo #F59E0B, lỗi #EF4444; font **Be Vietnam Pro**; bo góc 8/12/16px; khoảng cách 8/16/24/32/48px; icon Lucide; thẻ sản phẩm bo góc 12px, viền mảnh, ảnh vuông 1:1; chip trạng thái màu; chuyển động 150–250ms; toast khi thành công/thất bại.
- **Sáng/tối**: nút cạnh nút VI/EN; nền sáng là mặc định.
- **Điện thoại trước**: thiết kế cho màn hình nhỏ trước; lưới 2 cột (mobile) / 3 (tablet) / 5 (desktop); thanh menu dưới đáy; nút “Thêm vào giỏ / Mua ngay” dính ở đáy trang chi tiết.
- **Giỏ hàng & thanh toán**: một trang, ít ô nhập nhất có thể; tự điền địa chỉ đã lưu; hiện rõ tổng tiền trước khi bấm Đặt hàng.
- **Tiền**: luôn hiển thị dạng `150.000 ₫` ở cả hai ngôn ngữ.
- **Tính năng AI**: dùng biểu tượng Sparkles + một màu nhấn riêng không trùng màu trạng thái. Nút trợ lý AI ở góc dưới bên phải (V2).
- **Tốc độ**: ảnh tự thu nhỏ, tải dần khi cuộn; hiện khung xám chờ (skeleton) khi đang tải.
- **Trạng thái rõ ràng**: luôn có thông báo khi thành công/lỗi; danh sách trống có hướng dẫn; nút bị khóa khi đang xử lý để tránh bấm hai lần.
- **Dễ tiếp cận**: chữ đủ to và đủ tương phản; dùng được bằng bàn phím; ảnh có mô tả.
- **Trang quản trị**: bố cục thanh bên trái; bảng có tìm kiếm, lọc, phân trang; thao tác nguy hiểm (xóa, hủy đơn) luôn hỏi xác nhận.
- **SEO**: mỗi sản phẩm có tiêu đề, mô tả, ảnh chia sẻ; có sitemap; đường dẫn tiếng Việt không dấu.

---

## 12. Tiêu chí nghiệm thu và kiểm thử

### 12.1 Cách kiểm thử
- **Kiểm tra tự động nhỏ** cho các phép tính quan trọng: giá khuyến mãi, mã giảm giá, phí ship, tổng tiền, chuyển trạng thái đơn.
- **Kiểm tra luồng tự động** bằng trình duyệt (Playwright) cho: đặt hàng COD, đặt hàng chuyển khoản, hủy đơn, xử lý đơn trên trang quản trị.
- **Kiểm tra quyền**: đăng nhập từng vai trò, thử vào trang/API không được phép → phải bị chặn.
- **Kiểm tra tay** theo danh sách cuối mỗi bước (mục 13), trên Chrome máy tính và trên điện thoại thật.

### 12.2 Tiêu chí nghiệm thu MVP
1. Khách vãng lai đặt được đơn COD trên điện thoại trong ≤ 3 phút từ trang chủ.
2. Đơn chuyển khoản hiện đúng mã VietQR (đúng số tiền, đúng mã đơn); quét bằng app ngân hàng thấy đúng thông tin.
3. Hai người cùng đặt món cuối cùng → chỉ một người thành công, người kia được báo hết hàng; tồn kho không bao giờ âm.
4. Đơn chuyển khoản chưa trả sau 24 giờ tự hủy và hàng được cộng lại kho.
5. Giá trên đơn luôn khớp với tính tay: tiền hàng – giảm giá + phí ship.
6. Mã giảm giá hết hạn / hết lượt / chưa đủ đơn tối thiểu bị từ chối với lý do rõ ràng.
7. Khách chỉ thấy đơn của mình; Staff không thấy doanh thu và không vào được trang mã giảm giá, nhân viên, cài đặt.
8. Nhập file Excel 500 sản phẩm: báo đúng các dòng lỗi; dòng đúng được nhập đủ biến thể.
9. Mỗi lần đổi trạng thái đơn, khách thấy thông báo trên chuông.
10. Dashboard hiện đúng số liệu so với dữ liệu thử.
11. Đổi VI/EN: mọi chữ giao diện đổi theo, sản phẩm có bản tiếng Anh thì hiện tiếng Anh; không còn chữ nào bị “cứng”.
12. Trang chủ và trang sản phẩm tải dưới 3 giây trên 4G; điểm Lighthouse (mobile) ≥ 80 cho hiệu năng, ≥ 90 cho khả năng tiếp cận.
13. Không có khóa bí mật nào trong mã nguồn trên GitHub.

---

## 13. Thứ tự triển khai từng bước nhỏ

> Quy tắc: làm **một bước** → chủ dự án kiểm tra → duyệt → mới làm bước tiếp theo. Mỗi bước kết thúc bằng một lần lưu (commit) lên GitHub.

### Giai đoạn MVP

**Bước 0 — Chuẩn bị tài khoản** *(chủ dự án làm, có hướng dẫn)*
- Mục tiêu: có đủ “chìa khóa” để bắt đầu.
- Công việc: tạo tài khoản GitHub, Supabase (một dự án, vùng Singapore cho nhanh), Vercel, Anthropic Console (lấy Claude API key), Google Cloud (để bật đăng nhập Google). Chuẩn bị thông tin ngân hàng cho VietQR.
- Kết quả: danh sách tài khoản sẵn sàng; khóa được lưu ở nơi an toàn (không gửi qua chat).
- Kiểm tra: đăng nhập được cả 5 trang quản lý.

**Bước 1 — Khởi tạo dự án và đưa lên mạng lần đầu**
- Mục tiêu: có một web “trống” chạy được trên Vercel.
- Công việc: tạo dự án Next.js + TypeScript + Tailwind + shadcn/ui; cấu trúc thư mục như mục 8.2; `CLAUDE.md`; `.env.example`; nối GitHub → Vercel.
- Kết quả: đường link Vercel mở ra trang chào.
- Kiểm tra: mở link trên máy tính và điện thoại; mỗi lần đẩy code lên GitHub thì Vercel tự cập nhật.

**Bước 2 — Khung giao diện, đa ngôn ngữ, sáng/tối**
- Mục tiêu: có “bộ khung” dùng chung cho mọi trang.
- Công việc: màu, font, header, footer, menu dưới đáy trên điện thoại, nút VI/EN, nút sáng/tối, trang 404; file `vi.json`/`en.json`; hàm định dạng VNĐ.
- Kết quả: trang chủ giả có đủ khung, đổi được ngôn ngữ và chế độ.
- Kiểm tra: bấm VI/EN → mọi chữ đổi; bấm sáng/tối → màu đổi; xem trên điện thoại thấy menu dưới đáy.

**Bước 2B — Dựng giao diện bằng dữ liệu giả** *(đã làm — 03/12/2026)*
- Mục tiêu: nhìn thấy và bấm thử toàn bộ giao diện trước khi làm database.
- Công việc: dựng tất cả màn hình khách hàng và quản trị ở mục 4 theo `docs/design.md`; dữ liệu giả trong `src/mocks/` (10 khách hàng, 40 sản phẩm, 30 đơn…); thanh “Chế độ xem thử” để đổi vai trò; giỏ hàng/đơn hàng lưu tạm trong trình duyệt.
- Kết quả: chạy `npm run dev` là xem được mọi màn hình, đổi được VI/EN và sáng/tối.
- Kiểm tra: bấm thử từng màn hình theo danh sách trong `design/README.md`, trên máy tính và điện thoại.
- Lưu ý cho các bước sau: **không dựng lại** các màn hình này — chỉ thay nguồn dữ liệu trong `src/features/` và `src/mocks/` bằng Supabase. Thanh “Chế độ xem thử” và kho tạm `src/features/demo-store.tsx` sẽ được gỡ ở Bước 4 (đăng nhập thật) và Bước 9–13.

**Bước 3 — Database và dữ liệu mẫu** *(đã làm — 03/12/2026; làm thêm: trang cửa hàng đọc danh mục/sản phẩm/khuyến mãi từ database — phần đọc của Bước 7–8)*
- Mục tiêu: có đủ bảng của MVP với luật bảo vệ.
- Công việc: viết migrations cho các bảng ở mục 6; luật RLS; danh mục 34 tỉnh/thành và phường/xã; dữ liệu mẫu ~30 sản phẩm có biến thể.
- Kết quả: xem được bảng và dữ liệu trong Supabase.
- Kiểm tra: khi chưa đăng nhập chỉ đọc được sản phẩm “Đang bán”; không đọc được bảng đơn hàng.

**Bước 4 — Đăng ký, đăng nhập, phân quyền**
- Mục tiêu: người dùng có tài khoản và vai trò.
- Công việc: trang đăng ký/đăng nhập/quên mật khẩu; Google; tự tạo `profiles` với vai trò `customer`; tạo Admin đầu tiên; chặn `/admin` và `/tai-khoan`.
- Kết quả: đăng nhập được bằng cả hai cách; vào `/admin` bằng tài khoản khách bị chặn.
- Kiểm tra: thử 3 vai trò; tài khoản bị khóa không đăng nhập được.

**Bước 5 — Quản trị danh mục và sản phẩm**
- Mục tiêu: nhân viên tự đăng sản phẩm.
- Công việc: khung trang quản trị; danh mục; danh sách/thêm/sửa sản phẩm (VI/EN), ảnh, lựa chọn & biến thể, bảng thông số; ẩn/hiện; xóa mềm (Admin).
- Kết quả: tạo được sản phẩm “Áo thun” có 3 size × 2 màu, mỗi biến thể giá/kho riêng.
- Kiểm tra: tạo, sửa, ẩn, xóa; Staff không thấy nút Xóa.

**Bước 6 — Nhập Excel và tồn kho**
- Mục tiêu: nhập hàng trăm sản phẩm nhanh; quản lý kho có lịch sử.
- Công việc: file Excel mẫu; xem trước + báo lỗi từng dòng; xác nhận nhập; trang tồn kho; nhập thêm/điều chỉnh có lý do; lịch sử kho; danh sách sắp hết hàng.
- Kết quả: nhập file mẫu 200 dòng thành công.
- Kiểm tra: cố tình để vài dòng sai (thiếu giá, trùng SKU) → hệ thống chỉ ra đúng dòng; điều chỉnh kho → lịch sử ghi lại.

**Bước 7 — Trang chủ, danh sách, tìm kiếm, lọc**
- Mục tiêu: khách tìm được sản phẩm.
- Công việc: trang chủ thật; trang danh mục; tìm kiếm (có gợi ý, tìm không dấu); lọc giá/thuộc tính/còn hàng/khuyến mãi; sắp xếp; phân trang.
- Kết quả: tìm “ao thun” ra “Áo thun”.
- Kiểm tra: thử từng bộ lọc, kết hợp lọc; xem trên điện thoại.

**Bước 8 — Chi tiết sản phẩm**
- Mục tiêu: khách hiểu sản phẩm và chọn đúng biến thể.
- Công việc: thư viện ảnh; chọn biến thể (giá/ảnh/kho đổi theo; biến thể hết hàng bị làm mờ); mô tả; khu vực đánh giá; sản phẩm liên quan; nút yêu thích; SEO.
- Kết quả: trang chi tiết đầy đủ.
- Kiểm tra: chọn từng tổ hợp size/màu; biến thể hết hàng không bấm mua được.

**Bước 9 — Giỏ hàng**
- Mục tiêu: thêm và quản lý giỏ.
- Công việc: giỏ cho khách vãng lai và có tài khoản; gộp giỏ khi đăng nhập; báo khi hàng trong giỏ hết hoặc đổi giá; số trên biểu tượng giỏ.
- Kết quả: giỏ hoạt động trên mọi trang.
- Kiểm tra: thêm hàng khi chưa đăng nhập → đăng nhập → hàng vẫn còn trong giỏ.

**Bước 10 — Phí ship, mã giảm giá, giá khuyến mãi**
- Mục tiêu: máy chủ tính đúng tiền.
- Công việc: trang quản trị phí ship theo vùng; mã giảm giá (%, cố định, freeship); chương trình giá khuyến mãi có thời hạn; hàm tính giá dùng chung + kiểm tra tự động.
- Kết quả: `/api/checkout/quote` trả về con số đúng.
- Kiểm tra: chạy các bài kiểm tra tự động; thử bằng tay 10 tình huống (mã hết hạn, chưa đủ đơn tối thiểu, freeship + khuyến mãi…).

**Bước 11 — Thanh toán và đặt hàng**
- Mục tiêu: khách đặt được đơn thật.
- Công việc: trang thanh toán; hàm `place_order` trong database (kiểm tra kho, trừ kho, ghi đơn, ghi lượt mã); COD; chuyển khoản với mã VietQR + đếm ngược; trang thành công; tra cứu đơn cho khách vãng lai.
- Kết quả: đặt được đơn COD và đơn chuyển khoản.
- Kiểm tra: tồn kho giảm đúng; thử hai người đặt món cuối cùng cùng lúc; quét QR bằng app ngân hàng thấy đúng số tiền và nội dung.

**Bước 12 — Quản lý đơn hàng (quản trị) và tự hủy đơn quá hạn**
- Mục tiêu: nhân viên xử lý đơn từ đầu đến cuối.
- Công việc: danh sách và chi tiết đơn; đổi trạng thái theo đúng thứ tự; xác nhận đã nhận tiền / đã hoàn tiền; hủy có lý do (trả kho); mã vận đơn; in phiếu giao hàng; lịch sử trạng thái; cron tự hủy đơn quá 24 giờ.
- Kết quả: một đơn đi hết các bước đến “Đã giao”.
- Kiểm tra: không nhảy cóc trạng thái được; đổi giờ hạn của một đơn thử về quá khứ → cron hủy và trả kho.

**Bước 13 — Khu vực tài khoản khách**
- Mục tiêu: khách tự theo dõi và quản lý.
- Công việc: thông tin cá nhân; sổ địa chỉ; danh sách và chi tiết đơn có dòng thời gian; khách tự hủy; trang yêu thích.
- Kết quả: khách xem và hủy được đơn của mình.
- Kiểm tra: không xem được đơn của người khác (thử sửa mã đơn trên đường dẫn).

**Bước 14 — Đánh giá sản phẩm**
- Mục tiêu: khách đã mua đánh giá được.
- Công việc: form đánh giá (sao, nội dung, ≤ 5 ảnh) cho món thuộc đơn “Đã giao”; cập nhật điểm trung bình; quản trị ẩn/hiện, trả lời.
- Kết quả: đánh giá hiện trên trang sản phẩm.
- Kiểm tra: chưa nhận hàng thì không đánh giá được; mỗi món chỉ đánh giá một lần.

**Bước 15 — Chuông thông báo**
- Mục tiêu: mọi người biết khi có thay đổi.
- Công việc: tạo thông báo khi đặt hàng, đổi trạng thái, có đơn mới, sắp hết hàng; biểu tượng chuông có số; trang thông báo.
- Kết quả: thông báo hiện ngay sau sự kiện.
- Kiểm tra: đổi trạng thái đơn bằng tài khoản Staff → tài khoản khách thấy thông báo.

**Bước 16 — Dashboard, khách hàng, nhân viên, cài đặt**
- Mục tiêu: chủ cửa hàng nắm toàn cảnh.
- Công việc: Dashboard (doanh thu theo ngày/tuần/tháng — chỉ tính đơn đã giao/đã thanh toán, số đơn theo trạng thái, khách mới, top bán chạy, sắp hết hàng); trang khách hàng (khóa/mở); trang nhân viên; trang cài đặt (ngân hàng, ngưỡng, trang chính sách).
- Kết quả: số liệu khớp dữ liệu thử.
- Kiểm tra: so số liệu Dashboard với tính tay; Staff không thấy doanh thu.

**Bước 17 — AI viết mô tả và dịch**
- Mục tiêu: tiết kiệm thời gian đăng sản phẩm.
- Công việc: nút “AI viết mô tả” (từ tên, danh mục, thuộc tính); nút “AI dịch sang tiếng Anh” (tên, mô tả, tên biến thể); kết quả chỉ là bản nháp; giới hạn số lượt; tự dịch hàng loạt sản phẩm nhập từ Excel (tùy chọn).
- Kết quả: tạo sản phẩm mới có mô tả VI/EN trong dưới 1 phút.
- Kiểm tra: kết quả dễ đọc, đúng thông tin; khi AI lỗi → báo lỗi nhẹ nhàng, không mất dữ liệu đã nhập.

**Bước 18 — Trang chính sách, SEO, rà soát và chạy chính thức**
- Mục tiêu: sẵn sàng đón khách thật.
- Công việc: các trang chính sách; sitemap; ảnh chia sẻ; chạy toàn bộ kiểm tra tự động; rà bảo mật (RLS, khóa bí mật, giới hạn số lần gọi); kiểm tra trên điện thoại thật; gắn tên miền riêng (nếu có); sao lưu database.
- Kết quả: web chính thức hoạt động.
- Kiểm tra: đối chiếu toàn bộ 13 tiêu chí ở mục 12.2.

### Giai đoạn V2 (sau khi MVP chạy ổn định)
| Bước | Mục tiêu | Công việc chính | Kết quả & cách kiểm tra |
|---|---|---|---|
| V2.1 | Chat AI tư vấn | Khung chat; AI chỉ gợi ý sản phẩm **có thật, còn hàng** trong kho, kèm link; giới hạn 20 lượt/ngày; không gửi dữ liệu cá nhân cho AI | Hỏi “quà sinh nhật mẹ dưới 500k” → nhận 3–5 sản phẩm thật, link đúng |
| V2.2 | Tìm kiếm bằng câu tự nhiên | AI đổi câu khách gõ thành bộ lọc (danh mục, giá, thuộc tính) | “áo khoác nam dưới 300k màu đen” → ra đúng bộ lọc |
| V2.3 | Gợi ý sản phẩm | Mục “Có thể bạn thích” trên trang chi tiết & giỏ hàng | Gợi ý cùng/liên quan danh mục, còn hàng |
| V2.4 | Trả hàng | Khách gửi yêu cầu trong 7 ngày (ảnh, lý do); nhân viên duyệt/từ chối; cộng kho; hoàn tiền thủ công | Đi hết một yêu cầu trả hàng; quá 7 ngày không gửi được |
| V2.5 | Đăng nhập OTP | Chọn nhà cung cấp SMS (có chi phí), bật đăng nhập SĐT trong Supabase | Nhận mã OTP và đăng nhập được |
| V2.6 | Mã giảm giá nâng cao | Mỗi khách dùng N lần, chỉ khách mới, chỉ một danh mục | Thử từng giới hạn |

### Giai đoạn V3 (khi đã có giấy đăng ký kinh doanh)
| Bước | Mục tiêu | Công việc chính | Kết quả & cách kiểm tra |
|---|---|---|---|
| V3.1 | VNPay | Ký hợp đồng; nối cổng; nhận kết quả tự động; tự đánh dấu “Đã thanh toán” | Thanh toán thử trên môi trường thử nghiệm của VNPay thành công |
| V3.2 | MoMo | Tương tự VNPay | Như trên với MoMo |
| V3.3 | GHN/GHTK | Tính phí ship theo cân nặng; tạo vận đơn; cập nhật trạng thái giao tự động | Phí khớp với bảng giá của hãng; vận đơn tạo được |
| V3.4 | Flash Sale | Khung giờ, đồng hồ đếm ngược, giới hạn số suất | Hết suất thì về giá thường |
| V3.5 | Email / Zalo | Email xác nhận đơn; Zalo ZNS (cần Zalo OA đã xác thực) | Đặt đơn → nhận email/Zalo |
| V3.6 | Pháp lý | Thông tin doanh nghiệp ở chân trang; thông báo website với Bộ Công Thương; gắn logo | Logo hiển thị, link xác thực đúng |

---

## 14. Phân chia chức năng MVP / V2 / V3

| Nhóm | MVP | V2 | V3 |
|---|---|---|---|
| Sản phẩm | Danh mục, biến thể, ảnh, VI/EN, nhập Excel, ẩn/hiện, xóa mềm | Gợi ý sản phẩm | — |
| Tìm kiếm | Theo tên (không dấu), lọc, sắp xếp | Tìm bằng câu tự nhiên (AI) | — |
| Giỏ & đặt hàng | Vãng lai + tài khoản, phí ship theo vùng, freeship theo ngưỡng | — | Phí ship theo GHN/GHTK |
| Thanh toán | COD, VietQR (xác nhận tay), tự hủy sau 24 giờ | — | VNPay, MoMo (tự xác nhận) |
| Đơn hàng | 7 trạng thái, khách tự hủy, tra cứu đơn, in phiếu, lịch sử | Trả hàng trong 7 ngày | Vận đơn tự động |
| Khuyến mãi | Mã %, cố định, freeship; giá khuyến mãi có thời hạn | Mã giới hạn theo khách/danh mục | Flash Sale |
| Tài khoản | Email + mật khẩu, Google, sổ địa chỉ, yêu thích | Đăng nhập SĐT + OTP | — |
| Đánh giá | Sao + chữ + ảnh, ẩn/trả lời | — | — |
| Thông báo | Chuông trên web | — | Email, Zalo |
| Quản trị | Dashboard, tồn kho, khách hàng, nhân viên, cài đặt, nhật ký | Quản lý yêu cầu trả hàng | — |
| AI | Viết mô tả, dịch VI→EN (cho Admin/Staff) | Chat tư vấn, tìm kiếm thông minh, gợi ý | — |
| Pháp lý | Trang chính sách | — | Thông tin doanh nghiệp, Bộ Công Thương |

---

## 15. Rủi ro và lưu ý

- **Chuyển khoản xác nhận tay** dễ sót khi đơn nhiều → V3 chuyển sang cổng thanh toán, hoặc sớm hơn dùng dịch vụ đối soát tự động (cần tìm hiểu thêm khi đến lúc).
- **Bom hàng COD**: theo dõi số đơn hủy theo SĐT; có thể thêm giới hạn COD cho đơn giá trị lớn sau này.
- **Chi phí**: Supabase và Vercel có gói miễn phí đủ để bắt đầu; Claude API tính theo lượt; SMS/Zalo tính theo tin. Cần theo dõi khi lượng khách tăng.
- **Pháp lý**: nên đăng ký hộ kinh doanh trước khi bán số lượng lớn; đây không phải tư vấn pháp lý — nên hỏi thêm người có chuyên môn.
- **Danh mục hành chính** có thể còn điều chỉnh → để trong database để cập nhật được, không viết cứng trong code.
