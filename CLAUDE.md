# CLAUDE.md — Quy tắc dự án

Dự án: website cửa hàng tổng hợp trực tuyến cho thị trường Việt Nam.
Kế hoạch chi tiết: `docs/plan.md` — luôn đọc file này trước khi làm việc.

Thiết kế giao diện: `docs/design.md` (quy chuẩn) và thư mục `design/` (màn hình mẫu, ảnh chụp, tokens). Khi làm bất kỳ phần giao diện nào, đọc `design/README.md` và màn hình mẫu tương ứng trước, làm cho khớp; lấy màu, cỡ chữ, khoảng cách từ `design/tokens.json`, không tự đặt giá trị mới.

Công nghệ: Next.js (App Router) + TypeScript, Tailwind CSS, shadcn/ui, Supabase (PostgreSQL, Auth, Storage), Vercel, Claude API, Git/GitHub.

Chủ dự án không rành kỹ thuật.

## Quy tắc bắt buộc

### 1. Ngôn ngữ giao diện
- Giao diện mặc định là **tiếng Việt**, có nút chuyển sang **tiếng Anh**.
- **Mọi chữ hiển thị trên giao diện** (nút, tiêu đề, thông báo, lỗi kiểm tra dữ liệu, email…) phải nằm trong file ngôn ngữ `messages/vi.json` và `messages/en.json`. **Không viết chữ thẳng vào code.**
- Mỗi khi thêm một chữ mới, thêm vào **cả hai** file ngôn ngữ.
- Giá luôn hiển thị bằng VNĐ (ví dụ `150.000 ₫`) ở cả hai ngôn ngữ.

### 2. Giải thích bằng lời đơn giản
- **Trước mỗi thay đổi lớn**, giải thích cho chủ dự án bằng lời đơn giản, không dùng thuật ngữ khó: sắp làm gì, vì sao, ảnh hưởng đến đâu.
- Thay đổi lớn gồm: thêm/sửa/xóa bảng database, đổi phân quyền, thêm thư viện mới, đổi cấu trúc thư mục, thay đổi luồng đặt hàng/thanh toán, xóa dữ liệu.
- Nếu có nhiều cách làm: nêu ưu điểm, nhược điểm, đề xuất cách phù hợp nhất và **chờ chủ dự án chọn**.
- Không tự quyết định những yêu cầu quan trọng khi chưa hỏi.

### 3. Bảo mật key và mật khẩu
- **Không bao giờ** đưa key, mật khẩu, token hay bất kỳ thông tin bí mật nào vào code.
- **Không bao giờ** in key/mật khẩu ra màn hình, log hay câu trả lời.
- Thông tin bí mật chỉ để trong biến môi trường (`.env.local` trên máy, Environment Variables trên Vercel). File `.env*` phải nằm trong `.gitignore`.
- Chỉ ghi **tên** biến (không có giá trị thật) vào `.env.example`.
- Không yêu cầu chủ dự án dán key vào khung chat; hướng dẫn họ tự điền vào file `.env.local` hoặc trang cài đặt của Vercel.

### 4. Làm từng bước nhỏ theo kế hoạch
- Làm **đúng thứ tự** các bước trong `docs/plan.md` (mục 13), **mỗi lần một bước**.
- Không làm trước chức năng của bước sau, V2 hoặc V3.
- Sau mỗi bước: **dừng lại**, tóm tắt đã làm gì, hướng dẫn chủ dự án cách kiểm tra (theo mục "Kiểm tra" của bước đó), và **chờ chủ dự án duyệt** rồi mới sang bước tiếp theo.
- Mỗi bước hoàn thành thì lưu một commit rõ ràng lên Git.
- Nếu trong lúc làm thấy kế hoạch cần thay đổi: dừng lại, giải thích và hỏi trước khi sửa `docs/plan.md`.
