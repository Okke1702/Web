/** Định dạng tiền VNĐ: 150000 -> "150.000 ₫" (giống nhau ở cả hai ngôn ngữ). */
export function formatVND(amount: number): string {
  return `${Math.round(amount).toLocaleString("vi-VN")} ₫`;
}

/** Số gọn: 1250 -> "1,2k" */
export function formatCompact(n: number, locale: string): string {
  if (n < 1000) return String(n);
  const v = (n / 1000).toFixed(1).replace(/\.0$/, "");
  return locale === "vi" ? `${v.replace(".", ",")}k` : `${v}k`;
}

export function discountPercent(price: number, compareAt?: number | null) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}
