/** Dữ liệu mẫu dùng riêng cho giao diện (không phải chữ giao diện) — sẽ thay bằng dữ liệu thật. */
export const POPULAR_SEARCHES = ["áo thun", "gạo ST25", "bình giữ nhiệt", "tai nghe", "kem chống nắng"];

export const CARRIERS = ["Giao Hàng Nhanh", "Giao Hàng Tiết Kiệm", "Viettel Post"];

/** Bản nháp giả lập kết quả AI (Bước 17 sẽ gọi Claude API thật). */
export const AI_DRAFT = {
  shortVi: (name: string) => `${name} chất lượng tốt, phù hợp dùng hằng ngày.`,
  descVi: (name: string, brand: string) => `${name}${brand ? ` của ${brand}` : ""} được thiết kế gọn gàng, dễ sử dụng và bền bỉ.\n\nĐiểm nổi bật:\n• Chất liệu an toàn, hoàn thiện tỉ mỉ\n• Phù hợp làm quà tặng hoặc dùng trong gia đình\n• Được kiểm tra kỹ trước khi giao\n\nHướng dẫn bảo quản: để nơi khô ráo, tránh ánh nắng trực tiếp.`,
  shortEn: "Quality everyday product.",
  descEn: "Neatly designed, easy to use and durable.\n\nHighlights:\n• Safe materials, careful finish\n• Great as a gift or for the home\n• Checked before shipping",
  defaultName: "Sản phẩm",
  defaultOption: { name: "Kích cỡ", values: "S, M, L" },
  defaultSpec: "Chất liệu",
};

export type ImportRow = { row: number; name: string; category: string; brand: string; option: string; price: number | null; stock: number; sku: string; error?: "missingPrice" | "duplicateSku" | "unknownCategory" | "negativeStock" };
export const IMPORT_SAMPLE: ImportRow[] = [
  { row: 2, name: "Nồi cơm điện 1.8L", category: "Gia dụng", brand: "Bếp Việt", option: "Trắng", price: 890000, stock: 30, sku: "NCD-01" },
  { row: 3, name: "Chảo chống dính 26cm", category: "Gia dụng", brand: "Bếp Việt", option: "—", price: 259000, stock: 45, sku: "CCD-26" },
  { row: 4, name: "Áo polo nam", category: "Thời trang", brand: "Lá Studio", option: "M / Trắng", price: null, stock: 20, sku: "POLO-M-T", error: "missingPrice" },
  { row: 5, name: "Áo polo nam", category: "Thời trang", brand: "Lá Studio", option: "L / Trắng", price: 229000, stock: 18, sku: "POLO-L-T" },
  { row: 6, name: "Mật ong rừng U Minh 500ml", category: "Thực phẩm khô", brand: "Đất Phương Nam", option: "—", price: 185000, stock: 60, sku: "ATCCT-01", error: "duplicateSku" },
  { row: 7, name: "Gối cao su non", category: "Nội thất", brand: "An Nhiên", option: "—", price: 320000, stock: 12, sku: "GCS-01", error: "unknownCategory" },
  { row: 8, name: "Cáp sạc USB-C 1m", category: "Điện tử nhỏ", brand: "Âm Vang", option: "Đen", price: 79000, stock: -3, sku: "CAP-C1", error: "negativeStock" },
  { row: 9, name: "Bánh pía sầu riêng", category: "Thực phẩm khô", brand: "Đất Phương Nam", option: "Hộp 4 cái", price: 95000, stock: 80, sku: "BPIA-4" },
];
