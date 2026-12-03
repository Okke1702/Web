/**
 * Danh sách sản phẩm mẫu (dữ liệu giả). Dùng chung cho:
 *  - src/mocks/products.ts (tạo biến thể, tồn kho…)
 *  - scripts/make-mock-images.mjs (vẽ ảnh minh họa)
 */
export interface SeedOption {
  vi: string;
  en: string;
  values: [vi: string, en: string, priceDelta?: number][];
}

export interface SeedProduct {
  key: string;
  cat: string;
  vi: string;
  en: string;
  brand: string;
  price: number;
  icon: string;
  hue: number;
  sold: number;
  rating: number;
  short_vi: string;
  short_en: string;
  options: SeedOption[];
  specs: [string, string, string, string][]; // tên VI, tên EN, giá trị VI, giá trị EN
  status?: "draft" | "active" | "hidden";
}

const SIZE_AO: SeedOption = {
  vi: "Kích cỡ",
  en: "Size",
  values: [["S", "S"], ["M", "M"], ["L", "L"], ["XL", "XL", 10000]],
};

export const SEED_PRODUCTS: SeedProduct[] = [
  // ---------- Thời trang ----------
  {
    key: "ao-thun-cotton-co-tron", cat: "thoi-trang", vi: "Áo thun cotton cổ tròn basic", en: "Basic crew-neck cotton tee",
    brand: "Lá Studio", price: 159000, icon: "Shirt", hue: 214, sold: 2340, rating: 4.8,
    short_vi: "Cotton 100% co giãn 4 chiều, mặc mát cả ngày.", short_en: "100% stretch cotton that stays cool all day.",
    options: [SIZE_AO, { vi: "Màu sắc", en: "Colour", values: [["Trắng", "White"], ["Đen", "Black"], ["Xanh navy", "Navy"]] }],
    specs: [["Chất liệu", "Material", "100% cotton", "100% cotton"], ["Xuất xứ", "Origin", "Việt Nam", "Vietnam"], ["Kiểu dáng", "Fit", "Suông vừa", "Regular fit"]],
  },
  {
    key: "ao-so-mi-linen-tay-dai", cat: "thoi-trang", vi: "Áo sơ mi linen tay dài", en: "Long-sleeve linen shirt",
    brand: "Lá Studio", price: 349000, icon: "Shirt", hue: 36, sold: 860, rating: 4.7,
    short_vi: "Vải linen thoáng khí, đứng form, ít nhăn.", short_en: "Breathable linen that keeps its shape.",
    options: [SIZE_AO, { vi: "Màu sắc", en: "Colour", values: [["Be", "Beige"], ["Trắng", "White"]] }],
    specs: [["Chất liệu", "Material", "Linen pha cotton", "Linen-cotton blend"], ["Xuất xứ", "Origin", "Việt Nam", "Vietnam"]],
  },
  {
    key: "ao-khoac-gio-chong-nuoc", cat: "thoi-trang", vi: "Áo khoác gió chống nước 2 lớp", en: "Two-layer waterproof windbreaker",
    brand: "Phượt", price: 459000, icon: "CloudRain", hue: 200, sold: 1210, rating: 4.6,
    short_vi: "Chống nước nhẹ, có mũ trùm, gấp gọn vào túi.", short_en: "Water-resistant, hooded, packs into its pocket.",
    options: [SIZE_AO, { vi: "Màu sắc", en: "Colour", values: [["Xanh rêu", "Olive"], ["Đen", "Black"]] }],
    specs: [["Chất liệu", "Material", "Polyester phủ chống thấm", "Coated polyester"], ["Chống nước", "Water resistance", "Mưa nhỏ", "Light rain"], ["Xuất xứ", "Origin", "Việt Nam", "Vietnam"]],
  },
  {
    key: "ba-lo-canvas-di-hoc", cat: "thoi-trang", vi: "Ba lô canvas đựng laptop 15.6 inch", en: "Canvas backpack for 15.6-inch laptops",
    brand: "Mộc", price: 389000, icon: "Backpack", hue: 28, sold: 640, rating: 4.7,
    short_vi: "Ngăn chống sốc cho laptop, vải canvas dày dặn.", short_en: "Padded laptop sleeve, heavy-duty canvas.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Nâu bò", "Tan"], ["Xám", "Grey"], ["Đen", "Black"]] }],
    specs: [["Chất liệu", "Material", "Canvas 16 oz", "16 oz canvas"], ["Kích thước", "Dimensions", "44 × 30 × 14 cm", "44 × 30 × 14 cm"], ["Dung tích", "Capacity", "22 lít", "22 litres"]],
  },
  {
    key: "kinh-mat-phan-cuc", cat: "thoi-trang", vi: "Kính mát phân cực gọng vuông", en: "Square polarised sunglasses",
    brand: "Nắng", price: 249000, icon: "Glasses", hue: 260, sold: 420, rating: 4.4,
    short_vi: "Tròng phân cực giảm chói, chống UV400.", short_en: "Polarised lenses with UV400 protection.",
    options: [{ vi: "Màu gọng", en: "Frame", values: [["Đen nhám", "Matte black"], ["Đồi mồi", "Tortoise"]] }],
    specs: [["Tròng kính", "Lens", "Phân cực, UV400", "Polarised, UV400"], ["Gọng", "Frame", "Nhựa TR90", "TR90"]],
  },
  // ---------- Giày dép & Phụ kiện ----------
  {
    key: "giay-sneaker-trang", cat: "giay-dep", vi: "Giày sneaker trắng đế cao su", en: "White rubber-sole sneakers",
    brand: "Bước Êm", price: 529000, icon: "Footprints", hue: 210, sold: 1980, rating: 4.7,
    short_vi: "Da tổng hợp dễ lau, đế êm đi cả ngày.", short_en: "Wipe-clean upper, cushioned all-day sole.",
    options: [{ vi: "Cỡ giày", en: "Shoe size", values: [["38", "38"], ["39", "39"], ["40", "40"], ["41", "41"], ["42", "42"]] }],
    specs: [["Chất liệu", "Material", "Da tổng hợp", "Synthetic leather"], ["Đế", "Sole", "Cao su đúc", "Moulded rubber"], ["Xuất xứ", "Origin", "Việt Nam", "Vietnam"]],
  },
  {
    key: "dep-quai-ngang-eva", cat: "giay-dep", vi: "Dép quai ngang EVA siêu nhẹ", en: "Ultralight EVA slides",
    brand: "Bước Êm", price: 99000, icon: "Footprints", hue: 150, sold: 5120, rating: 4.5,
    short_vi: "Đúc nguyên khối, không thấm nước, chống trơn.", short_en: "One-piece, waterproof and non-slip.",
    options: [{ vi: "Cỡ dép", en: "Size", values: [["36-37", "36-37"], ["38-39", "38-39"], ["40-41", "40-41"], ["42-43", "42-43"]] }, { vi: "Màu sắc", en: "Colour", values: [["Kem", "Cream"], ["Đen", "Black"]] }],
    specs: [["Chất liệu", "Material", "EVA", "EVA"], ["Trọng lượng", "Weight", "180 g/đôi", "180 g/pair"]],
  },
  {
    key: "dong-ho-day-da-nam", cat: "giay-dep", vi: "Đồng hồ dây da mặt tròn tối giản", en: "Minimalist leather-strap watch",
    brand: "Thời Khắc", price: 890000, icon: "Watch", hue: 30, sold: 310, rating: 4.8,
    short_vi: "Máy Nhật, kính sapphire, chống nước 3ATM.", short_en: "Japanese movement, sapphire glass, 3ATM.",
    options: [{ vi: "Màu dây", en: "Strap", values: [["Nâu", "Brown"], ["Đen", "Black"]] }],
    specs: [["Bộ máy", "Movement", "Quartz Nhật Bản", "Japanese quartz"], ["Đường kính", "Case size", "40 mm", "40 mm"], ["Chống nước", "Water resistance", "3ATM", "3ATM"], ["Bảo hành", "Warranty", "12 tháng", "12 months"]],
  },
  {
    key: "vi-da-nam-gap-doi", cat: "giay-dep", vi: "Ví da bò gập đôi", en: "Bifold cowhide wallet",
    brand: "Mộc", price: 279000, icon: "Wallet", hue: 22, sold: 760, rating: 4.6,
    short_vi: "Da bò thật, 8 ngăn thẻ, may tay viền.", short_en: "Genuine cowhide, 8 card slots, hand-stitched.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Nâu bò", "Tan"], ["Đen", "Black"]] }],
    specs: [["Chất liệu", "Material", "Da bò thật", "Genuine cowhide"], ["Kích thước", "Dimensions", "11 × 9 cm", "11 × 9 cm"]],
  },
  {
    key: "o-gap-tu-dong", cat: "giay-dep", vi: "Ô gấp tự động chống tia UV", en: "Automatic folding UV umbrella",
    brand: "Nắng", price: 189000, icon: "Umbrella", hue: 200, sold: 1450, rating: 4.5,
    short_vi: "Bấm một nút để mở/đóng, lớp phủ chống UV.", short_en: "One-button open/close with UV coating.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Xanh dương", "Blue"], ["Đen", "Black"], ["Be", "Beige"]] }],
    specs: [["Đường kính tán", "Canopy", "105 cm", "105 cm"], ["Trọng lượng", "Weight", "380 g", "380 g"]],
  },
  // ---------- Gia dụng ----------
  {
    key: "noi-chien-khong-dau-5l", cat: "gia-dung", vi: "Nồi chiên không dầu 5 lít", en: "5-litre air fryer",
    brand: "Bếp Việt", price: 1290000, icon: "CookingPot", hue: 0, sold: 980, rating: 4.7,
    short_vi: "Lòng nồi chống dính, 8 chế độ nấu cài sẵn.", short_en: "Non-stick basket, 8 preset modes.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Đen", "Black"], ["Trắng kem", "Cream"]] }],
    specs: [["Dung tích", "Capacity", "5 lít", "5 litres"], ["Công suất", "Power", "1500 W", "1500 W"], ["Bảo hành", "Warranty", "12 tháng", "12 months"]],
  },
  {
    key: "binh-giu-nhiet-750ml", cat: "gia-dung", vi: "Bình giữ nhiệt inox 304 dung tích 750ml", en: "750 ml stainless steel flask",
    brand: "An Nhiên", price: 219000, icon: "CupSoda", hue: 170, sold: 3020, rating: 4.8,
    short_vi: "Giữ nóng 12 giờ, giữ lạnh 24 giờ.", short_en: "Hot for 12 hours, cold for 24.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Xanh mint", "Mint"], ["Hồng đào", "Peach"], ["Đen", "Black"]] }],
    specs: [["Chất liệu", "Material", "Inox 304", "304 stainless steel"], ["Dung tích", "Capacity", "750 ml", "750 ml"]],
  },
  {
    key: "bo-dao-inox-5-mon", cat: "gia-dung", vi: "Bộ dao nhà bếp inox 5 món", en: "5-piece stainless kitchen knife set",
    brand: "Bếp Việt", price: 459000, icon: "UtensilsCrossed", hue: 210, sold: 410, rating: 4.6,
    short_vi: "Thép không gỉ, kèm giá cắm gỗ.", short_en: "Stainless steel with a wooden block.",
    options: [],
    specs: [["Chất liệu lưỡi", "Blade", "Thép 3Cr13", "3Cr13 steel"], ["Bộ gồm", "Includes", "5 dao + giá gỗ", "5 knives + block"]],
  },
  {
    key: "den-ban-led-chong-can", cat: "gia-dung", vi: "Đèn bàn LED chống cận 3 chế độ", en: "3-mode eye-care LED desk lamp",
    brand: "Sáng", price: 329000, icon: "Lamp", hue: 45, sold: 1320, rating: 4.7,
    short_vi: "Ánh sáng không nhấp nháy, cảm ứng chỉnh độ sáng.", short_en: "Flicker-free, touch dimming.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Trắng", "White"], ["Đen", "Black"]] }],
    specs: [["Công suất", "Power", "8 W", "8 W"], ["Nhiệt độ màu", "Colour temp.", "3000–6500 K", "3000–6500 K"], ["Nguồn", "Power source", "USB-C", "USB-C"]],
  },
  {
    key: "bo-chan-ga-cotton", cat: "gia-dung", vi: "Bộ chăn ga gối cotton Hàn", en: "Cotton bedding set",
    brand: "An Nhiên", price: 690000, icon: "BedDouble", hue: 330, sold: 540, rating: 4.5,
    short_vi: "Gồm 1 ga, 1 vỏ chăn, 2 vỏ gối.", short_en: "Fitted sheet, duvet cover and 2 pillowcases.",
    options: [{ vi: "Kích thước", en: "Size", values: [["1m6 × 2m", "160 × 200 cm"], ["1m8 × 2m", "180 × 200 cm", 80000]] }, { vi: "Màu sắc", en: "Colour", values: [["Xám nhạt", "Light grey"], ["Xanh pastel", "Pastel blue"]] }],
    specs: [["Chất liệu", "Material", "Cotton 100%", "100% cotton"], ["Xuất xứ", "Origin", "Việt Nam", "Vietnam"]],
  },
  // ---------- Mẹ & Bé ----------
  {
    key: "ta-quan-em-be", cat: "me-be", vi: "Tã quần siêu thấm cho bé", en: "Super-absorbent baby pull-ups",
    brand: "Bé Yêu", price: 289000, icon: "Baby", hue: 195, sold: 4100, rating: 4.8,
    short_vi: "Mỏng nhẹ, thấm hút nhanh, chống hăm.", short_en: "Thin, fast-absorbing, gentle on skin.",
    options: [{ vi: "Cỡ", en: "Size", values: [["M (6–11 kg) – 58 miếng", "M (6–11 kg) – 58 pcs"], ["L (9–14 kg) – 50 miếng", "L (9–14 kg) – 50 pcs"], ["XL (12–17 kg) – 44 miếng", "XL (12–17 kg) – 44 pcs"]] }],
    specs: [["Xuất xứ", "Origin", "Nhật Bản", "Japan"], ["Loại", "Type", "Tã quần", "Pull-ups"]],
  },
  {
    key: "binh-sua-ppsu-240ml", cat: "me-be", vi: "Bình sữa PPSU cổ rộng 240ml", en: "240 ml wide-neck PPSU bottle",
    brand: "Bé Yêu", price: 245000, icon: "Milk", hue: 40, sold: 1260, rating: 4.7,
    short_vi: "Nhựa PPSU chịu nhiệt, núm silicone mềm.", short_en: "Heat-safe PPSU with a soft silicone teat.",
    options: [{ vi: "Dung tích", en: "Capacity", values: [["160 ml", "160 ml", -30000], ["240 ml", "240 ml"]] }],
    specs: [["Chất liệu", "Material", "PPSU, không BPA", "PPSU, BPA-free"], ["Độ tuổi", "Age", "0 tháng trở lên", "0 months+"]],
  },
  {
    key: "do-choi-xep-hinh-go", cat: "me-be", vi: "Đồ chơi xếp hình gỗ 100 chi tiết", en: "100-piece wooden building blocks",
    brand: "Gỗ Xinh", price: 199000, icon: "ToyBrick", hue: 15, sold: 890, rating: 4.9,
    short_vi: "Gỗ tự nhiên, sơn gốc nước an toàn.", short_en: "Natural wood with water-based paint.",
    options: [],
    specs: [["Chất liệu", "Material", "Gỗ thông", "Pine wood"], ["Độ tuổi", "Age", "Từ 3 tuổi", "3 years+"], ["Số chi tiết", "Pieces", "100", "100"]],
  },
  {
    key: "khan-sua-soi-tre", cat: "me-be", vi: "Khăn sữa sợi tre (set 5 chiếc)", en: "Bamboo muslin cloths (set of 5)",
    brand: "Bé Yêu", price: 129000, icon: "Baby", hue: 330, sold: 2210, rating: 4.7,
    short_vi: "Mềm mịn, kháng khuẩn tự nhiên.", short_en: "Soft and naturally antibacterial.",
    options: [],
    specs: [["Chất liệu", "Material", "Sợi tre", "Bamboo fibre"], ["Kích thước", "Size", "30 × 30 cm", "30 × 30 cm"]],
  },
  {
    key: "sua-tam-goi-tre-em", cat: "me-be", vi: "Sữa tắm gội 2 trong 1 cho bé", en: "2-in-1 baby wash & shampoo",
    brand: "Bé Yêu", price: 149000, icon: "Droplets", hue: 190, sold: 1730, rating: 4.6,
    short_vi: "Không cay mắt, chiết xuất hoa cúc.", short_en: "Tear-free with chamomile extract.",
    options: [{ vi: "Dung tích", en: "Volume", values: [["250 ml", "250 ml"], ["500 ml", "500 ml", 90000]] }],
    specs: [["Thành phần nổi bật", "Key ingredient", "Hoa cúc", "Chamomile"], ["Độ tuổi", "Age", "0 tháng trở lên", "0 months+"]],
  },
  // ---------- Thực phẩm khô ----------
  {
    key: "ca-phe-rang-xay-da-lat", cat: "thuc-pham", vi: "Cà phê Arabica Cầu Đất rang mộc", en: "Cau Dat Arabica coffee, medium roast",
    brand: "Rang Xay", price: 165000, icon: "Coffee", hue: 25, sold: 3560, rating: 4.9,
    short_vi: "Rang mộc, hương trái cây, hậu ngọt.", short_en: "Medium roast, fruity with a sweet finish.",
    options: [{ vi: "Khối lượng", en: "Weight", values: [["250 g", "250 g"], ["500 g", "500 g", 140000]] }, { vi: "Dạng", en: "Grind", values: [["Xay pha phin", "Ground for phin"], ["Nguyên hạt", "Whole bean"]] }],
    specs: [["Vùng trồng", "Origin", "Cầu Đất, Lâm Đồng", "Cau Dat, Lam Dong"], ["Độ rang", "Roast", "Vừa", "Medium"], ["Hạn dùng", "Shelf life", "12 tháng", "12 months"]],
  },
  {
    key: "gao-st25", cat: "thuc-pham", vi: "Gạo ST25 Sóc Trăng", en: "ST25 Soc Trang rice",
    brand: "Đất Phương Nam", price: 99000, icon: "Wheat", hue: 48, sold: 6240, rating: 4.9,
    short_vi: "Hạt dài, dẻo thơm, đạt giải gạo ngon.", short_en: "Long grain, fragrant and soft.",
    options: [{ vi: "Khối lượng", en: "Weight", values: [["2 kg", "2 kg"], ["5 kg", "5 kg", 135000]] }],
    specs: [["Xuất xứ", "Origin", "Sóc Trăng", "Soc Trang"], ["Hạn dùng", "Shelf life", "12 tháng", "12 months"]],
  },
  {
    key: "hat-dieu-rang-muoi", cat: "thuc-pham", vi: "Hạt điều rang muối Bình Phước", en: "Salted roasted Binh Phuoc cashews",
    brand: "Đất Phương Nam", price: 189000, icon: "Nut", hue: 35, sold: 2890, rating: 4.8,
    short_vi: "Hạt to, giòn, còn vỏ lụa.", short_en: "Large, crunchy, skin-on cashews.",
    options: [{ vi: "Khối lượng", en: "Weight", values: [["250 g", "250 g"], ["500 g", "500 g", 160000]] }],
    specs: [["Xuất xứ", "Origin", "Bình Phước (nay thuộc Đồng Nai)", "Binh Phuoc (now Dong Nai)"], ["Hạn dùng", "Shelf life", "6 tháng", "6 months"]],
  },
  {
    key: "tra-o-long-bao-loc", cat: "thuc-pham", vi: "Trà ô long Bảo Lộc hút chân không", en: "Bao Loc oolong tea, vacuum-packed",
    brand: "An Nhiên", price: 135000, icon: "Leaf", hue: 120, sold: 970, rating: 4.7,
    short_vi: "Lá trà cuộn tròn, nước vàng, hương hoa.", short_en: "Rolled leaves, golden liquor, floral aroma.",
    options: [{ vi: "Khối lượng", en: "Weight", values: [["200 g", "200 g"], ["500 g", "500 g", 160000]] }],
    specs: [["Vùng trồng", "Origin", "Bảo Lộc, Lâm Đồng", "Bao Loc, Lam Dong"], ["Hạn dùng", "Shelf life", "18 tháng", "18 months"]],
  },
  {
    key: "banh-trang-phoi-suong", cat: "thuc-pham", vi: "Bánh tráng phơi sương Tây Ninh", en: "Tay Ninh dew-dried rice paper",
    brand: "Đất Phương Nam", price: 55000, icon: "Cookie", hue: 40, sold: 4510, rating: 4.6,
    short_vi: "Dẻo, không cần nhúng nước, cuốn thịt luộc.", short_en: "Soft, no soaking needed, great for rolls.",
    options: [{ vi: "Quy cách", en: "Pack", values: [["Gói 500 g", "500 g pack"], ["Combo 3 gói", "3-pack", 100000]] }],
    specs: [["Xuất xứ", "Origin", "Tây Ninh", "Tay Ninh"], ["Hạn dùng", "Shelf life", "3 tháng", "3 months"]],
  },
  // ---------- Điện tử nhỏ ----------
  {
    key: "tai-nghe-bluetooth-chong-on", cat: "dien-tu", vi: "Tai nghe Bluetooth chống ồn chủ động", en: "Active noise-cancelling Bluetooth headphones",
    brand: "Âm Vang", price: 1490000, icon: "Headphones", hue: 225, sold: 720, rating: 4.6,
    short_vi: "Chống ồn ANC, pin 40 giờ, sạc nhanh.", short_en: "ANC, 40-hour battery, fast charging.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Đen", "Black"], ["Trắng ngà", "Ivory"]] }],
    specs: [["Kết nối", "Connectivity", "Bluetooth 5.3", "Bluetooth 5.3"], ["Thời lượng pin", "Battery life", "40 giờ", "40 hours"], ["Bảo hành", "Warranty", "12 tháng", "12 months"]],
  },
  {
    key: "sac-du-phong-20000mah", cat: "dien-tu", vi: "Sạc dự phòng 20.000mAh sạc nhanh 22.5W", en: "20,000 mAh 22.5 W power bank",
    brand: "Âm Vang", price: 459000, icon: "BatteryCharging", hue: 140, sold: 2650, rating: 4.7,
    short_vi: "2 cổng USB-C + USB-A, màn hình báo pin.", short_en: "USB-C + USB-A with battery display.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Đen", "Black"], ["Trắng", "White"]] }],
    specs: [["Dung lượng", "Capacity", "20.000 mAh", "20,000 mAh"], ["Công suất", "Output", "22.5 W", "22.5 W"], ["Bảo hành", "Warranty", "12 tháng", "12 months"]],
  },
  {
    key: "chuot-khong-day-im-lang", cat: "dien-tu", vi: "Chuột không dây click im lặng", en: "Silent-click wireless mouse",
    brand: "Âm Vang", price: 199000, icon: "Mouse", hue: 250, sold: 1880, rating: 4.5,
    short_vi: "Kết nối 2.4G + Bluetooth, pin 12 tháng.", short_en: "2.4G + Bluetooth, 12-month battery.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Xám", "Grey"], ["Hồng", "Pink"], ["Đen", "Black"]] }],
    specs: [["Kết nối", "Connectivity", "2.4G + Bluetooth", "2.4G + Bluetooth"], ["DPI", "DPI", "800–1600", "800–1600"]],
  },
  {
    key: "ban-phim-co-khong-day", cat: "dien-tu", vi: "Bàn phím cơ không dây 75%", en: "75% wireless mechanical keyboard",
    brand: "Âm Vang", price: 1190000, icon: "Keyboard", hue: 210, sold: 390, rating: 4.8,
    short_vi: "Hot-swap, đèn nền, 3 chế độ kết nối.", short_en: "Hot-swappable, backlit, tri-mode.",
    options: [{ vi: "Switch", en: "Switch", values: [["Red (êm)", "Red (linear)"], ["Brown (khấc nhẹ)", "Brown (tactile)"]] }],
    specs: [["Bố cục", "Layout", "75% – 82 phím", "75% – 82 keys"], ["Kết nối", "Connectivity", "USB-C, 2.4G, Bluetooth", "USB-C, 2.4G, Bluetooth"]],
    status: "active",
  },
  {
    key: "loa-bluetooth-mini", cat: "dien-tu", vi: "Loa Bluetooth mini chống nước IPX7", en: "IPX7 waterproof mini Bluetooth speaker",
    brand: "Âm Vang", price: 590000, icon: "Speaker", hue: 10, sold: 0, rating: 0,
    short_vi: "Âm trầm mạnh, chống nước, pin 12 giờ.", short_en: "Punchy bass, waterproof, 12-hour battery.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Đỏ", "Red"], ["Xanh", "Blue"]] }],
    specs: [["Chống nước", "Water resistance", "IPX7", "IPX7"], ["Thời lượng pin", "Battery life", "12 giờ", "12 hours"]],
    status: "draft",
  },
  // ---------- Làm đẹp ----------
  {
    key: "kem-chong-nang-spf50", cat: "lam-dep", vi: "Kem chống nắng SPF50+ PA++++ dạng gel", en: "SPF50+ PA++++ gel sunscreen",
    brand: "Nắng", price: 239000, icon: "Sun", hue: 50, sold: 5300, rating: 4.8,
    short_vi: "Mỏng nhẹ, không bết dính, không vệt trắng.", short_en: "Light, non-sticky, no white cast.",
    options: [{ vi: "Dung tích", en: "Volume", values: [["50 ml", "50 ml"]] }],
    specs: [["Chỉ số chống nắng", "Protection", "SPF50+ PA++++", "SPF50+ PA++++"], ["Loại da", "Skin type", "Mọi loại da", "All skin types"], ["Hạn dùng", "Shelf life", "36 tháng", "36 months"]],
  },
  {
    key: "sua-rua-mat-diu-nhe", cat: "lam-dep", vi: "Sữa rửa mặt dịu nhẹ pH 5.5", en: "Gentle pH 5.5 facial cleanser",
    brand: "Hoa Sen", price: 169000, icon: "Droplets", hue: 180, sold: 2480, rating: 4.7,
    short_vi: "Làm sạch không khô căng, cho da nhạy cảm.", short_en: "Cleans without tightness; for sensitive skin.",
    options: [{ vi: "Dung tích", en: "Volume", values: [["150 ml", "150 ml"], ["300 ml", "300 ml", 110000]] }],
    specs: [["Độ pH", "pH", "5.5", "5.5"], ["Loại da", "Skin type", "Da nhạy cảm", "Sensitive skin"]],
  },
  {
    key: "son-duong-moi-mat-ong", cat: "lam-dep", vi: "Son dưỡng môi sáp ong mật ong", en: "Beeswax & honey lip balm",
    brand: "Hoa Sen", price: 79000, icon: "Flower2", hue: 345, sold: 3900, rating: 4.6,
    short_vi: "Dưỡng ẩm lâu, có màu nhẹ tự nhiên.", short_en: "Long-lasting moisture with a sheer tint.",
    options: [{ vi: "Màu", en: "Shade", values: [["Không màu", "Clear"], ["Hồng đào", "Peach"], ["Đỏ mận", "Plum"]] }],
    specs: [["Thành phần", "Ingredients", "Sáp ong, mật ong, dầu dừa", "Beeswax, honey, coconut oil"]],
  },
  {
    key: "nuoc-tay-trang-micellar", cat: "lam-dep", vi: "Nước tẩy trang micellar 400ml", en: "400 ml micellar cleansing water",
    brand: "Hoa Sen", price: 199000, icon: "Droplet", hue: 300, sold: 2100, rating: 4.7,
    short_vi: "Làm sạch lớp trang điểm, không cần rửa lại.", short_en: "Removes make-up, no rinse needed.",
    options: [],
    specs: [["Dung tích", "Volume", "400 ml", "400 ml"], ["Loại da", "Skin type", "Mọi loại da", "All skin types"]],
  },
  {
    key: "dau-goi-buoi", cat: "lam-dep", vi: "Dầu gội tinh dầu bưởi giảm rụng tóc", en: "Pomelo-oil anti-hair-fall shampoo",
    brand: "Hoa Sen", price: 145000, icon: "Leaf", hue: 90, sold: 3340, rating: 4.6,
    short_vi: "Tinh dầu vỏ bưởi, không silicone.", short_en: "Pomelo peel oil, silicone-free.",
    options: [{ vi: "Dung tích", en: "Volume", values: [["300 ml", "300 ml"], ["500 ml", "500 ml", 60000]] }],
    specs: [["Thành phần nổi bật", "Key ingredient", "Tinh dầu vỏ bưởi", "Pomelo peel oil"], ["Xuất xứ", "Origin", "Việt Nam", "Vietnam"]],
    status: "hidden",
  },
  // ---------- Thể thao & Dã ngoại ----------
  {
    key: "tham-yoga-tpe-6mm", cat: "the-thao", vi: "Thảm yoga TPE 2 lớp dày 6mm", en: "6 mm two-layer TPE yoga mat",
    brand: "Khỏe+", price: 259000, icon: "Activity", hue: 280, sold: 1670, rating: 4.7,
    short_vi: "Bám tốt, không mùi, kèm túi đựng.", short_en: "Grippy, odour-free, bag included.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Tím", "Purple"], ["Xanh ngọc", "Teal"], ["Xám", "Grey"]] }],
    specs: [["Chất liệu", "Material", "TPE", "TPE"], ["Kích thước", "Size", "183 × 61 cm", "183 × 61 cm"], ["Độ dày", "Thickness", "6 mm", "6 mm"]],
  },
  {
    key: "ta-tay-boc-cao-su", cat: "the-thao", vi: "Tạ tay bọc cao su (cặp)", en: "Rubber-coated dumbbells (pair)",
    brand: "Khỏe+", price: 199000, icon: "Dumbbell", hue: 215, sold: 980, rating: 4.6,
    short_vi: "Bọc cao su chống trơn, không làm xước sàn.", short_en: "Non-slip coating that protects floors.",
    options: [{ vi: "Trọng lượng", en: "Weight", values: [["2 kg × 2", "2 kg × 2"], ["3 kg × 2", "3 kg × 2", 70000], ["5 kg × 2", "5 kg × 2", 190000]] }],
    specs: [["Chất liệu", "Material", "Gang bọc cao su", "Rubber-coated cast iron"]],
  },
  {
    key: "binh-nuoc-the-thao-1l", cat: "the-thao", vi: "Bình nước thể thao 1 lít có vạch giờ", en: "1-litre sports bottle with time markers",
    brand: "Khỏe+", price: 119000, icon: "CupSoda", hue: 160, sold: 2010, rating: 4.5,
    short_vi: "Nhựa Tritan không BPA, nắp bật một tay.", short_en: "BPA-free Tritan, one-hand flip lid.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Xanh lá", "Green"], ["Cam", "Orange"], ["Trong suốt", "Clear"]] }],
    specs: [["Dung tích", "Capacity", "1 lít", "1 litre"], ["Chất liệu", "Material", "Tritan", "Tritan"]],
  },
  {
    key: "day-nhay-dem-so", cat: "the-thao", vi: "Dây nhảy đếm số điện tử", en: "Digital counting skipping rope",
    brand: "Khỏe+", price: 149000, icon: "Timer", hue: 20, sold: 760, rating: 4.4,
    short_vi: "Đếm vòng, tính calo, dây chỉnh độ dài.", short_en: "Counts jumps and calories, adjustable.",
    options: [],
    specs: [["Chiều dài", "Length", "Tối đa 3 m", "Up to 3 m"], ["Pin", "Battery", "CR2032", "CR2032"]],
  },
  {
    key: "leu-cam-trai-4-nguoi", cat: "the-thao", vi: "Lều cắm trại tự bung 4 người", en: "4-person pop-up camping tent",
    brand: "Phượt", price: 990000, icon: "Tent", hue: 100, sold: 280, rating: 4.7,
    short_vi: "Tự bung trong 30 giây, chống mưa nhẹ.", short_en: "Pops up in 30 seconds, light-rain proof.",
    options: [{ vi: "Màu sắc", en: "Colour", values: [["Xanh rêu", "Olive"], ["Cam đất", "Terracotta"]] }],
    specs: [["Sức chứa", "Capacity", "3–4 người", "3–4 people"], ["Kích thước", "Size", "210 × 210 × 140 cm", "210 × 210 × 140 cm"], ["Trọng lượng", "Weight", "3,2 kg", "3.2 kg"]],
  },
];
