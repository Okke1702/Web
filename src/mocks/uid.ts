/**
 * Tạo ID dạng UUID cố định từ một chuỗi (cùng chuỗi -> cùng ID).
 * Dùng để dữ liệu giả và dữ liệu mẫu trong database (supabase/seed.sql) có cùng ID.
 */
function h53(str: string, seed: number) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}

export function uid(key: string): string {
  const hex = (h53(key, 1) + h53(key, 2)).slice(0, 32);
  // Đặt các bit phiên bản/biến thể cho đúng dạng UUID v4
  const v = hex.slice(0, 12) + "4" + hex.slice(13, 16) + ((parseInt(hex[16], 16) & 0x3) | 0x8).toString(16) + hex.slice(17);
  return `${v.slice(0, 8)}-${v.slice(8, 12)}-${v.slice(12, 16)}-${v.slice(16, 20)}-${v.slice(20, 32)}`;
}
