// Kiểm tra: dữ liệu đọc từ database (sau khi chuyển đổi) khớp với dữ liệu giả ban đầu.
// Dùng: npx tsx scripts/test-catalog-map.mts <rows.json> <promos.json>
import { readFileSync } from "node:fs";
import { mapProducts } from "../src/features/catalog-map.ts";
import { products, activePromotionFor } from "../src/mocks/data.ts";

const rows = JSON.parse(readFileSync(process.argv[2], "utf8"));
const promos = JSON.parse(readFileSync(process.argv[3], "utf8")) ?? [];
const mapped = mapProducts(rows, promos);
let bad = 0;
for (const m of mapped) {
  const o = products.find((p) => p.id === m.id)!;
  const norm = (v: unknown): unknown =>
    Array.isArray(v) ? v.map(norm) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== "created_at" && k !== "promotion").sort(([a], [b]) => a.localeCompare(b)).map(([k, x]) => [k, norm(x)])) : v;
  const a = JSON.stringify(norm(m)), b = JSON.stringify(norm(o));
  if (a !== b) {
    bad++;
    let i = 0; while (a[i] === b[i]) i++;
    console.log("Khác:", m.slug, "\n  db  :", a.slice(Math.max(0, i - 60), i + 60), "\n  mock:", b.slice(Math.max(0, i - 60), i + 60));
  }
  const op = activePromotionFor(o)?.id ?? null;
  if ((m.promotion?.id ?? null) !== op) { bad++; console.log("Khuyến mãi khác:", m.slug); }
}
console.log(`${mapped.length} sản phẩm, ${bad} chỗ khác`);
process.exit(bad ? 1 : 0);
