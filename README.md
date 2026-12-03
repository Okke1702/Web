# Nhà Sắm — website cửa hàng tổng hợp

Giai đoạn hiện tại: **Bước 2B — giao diện với dữ liệu giả** (chưa có database, chưa có AI thật).
Kế hoạch: `docs/plan.md` · Quy chuẩn thiết kế: `docs/design.md` · Ảnh màn hình: `design/`.

## Chạy trên máy (Windows)

1. Cài **Node.js bản LTS** (20 trở lên) từ https://nodejs.org nếu máy chưa có. Kiểm tra: mở PowerShell, gõ `node -v`.
2. Mở PowerShell **trong thư mục này** (trong File Explorer: giữ Shift + chuột phải vào khoảng trống → “Open PowerShell window here”).
3. Lần đầu, cài thư viện (mất vài phút):
   ```
   npm install
   ```
4. Chạy web:
   ```
   npm run dev
   ```
5. Mở trình duyệt vào **http://localhost:3000**. Trang quản trị: **http://localhost:3000/admin**.
6. Dừng web: bấm `Ctrl + C` trong cửa sổ PowerShell.

Mẹo xem như trên điện thoại: bấm `F12` trong trình duyệt → biểu tượng điện thoại (Toggle device toolbar).

## Lệnh hữu ích

| Lệnh | Việc |
|---|---|
| `npm run dev` | Chạy để xem/sửa |
| `npm run build` | Kiểm tra bản chạy thật có lỗi không |
| `npm run lint` | Kiểm tra code |
| `node scripts/check-messages.mjs` | Kiểm tra hai file ngôn ngữ vi/en có đủ chữ như nhau |
