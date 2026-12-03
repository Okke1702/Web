// Kiểm tra vi.json và en.json có cùng bộ khóa (chạy: node scripts/check-messages.mjs)
import { readFileSync } from "node:fs";
const flat = (o, p = "") => Object.entries(o).flatMap(([k, v]) => (typeof v === "object" ? flat(v, `${p}${k}.`) : [`${p}${k}`]));
const vi = new Set(flat(JSON.parse(readFileSync("messages/vi.json", "utf8"))));
const en = new Set(flat(JSON.parse(readFileSync("messages/en.json", "utf8"))));
const a = [...vi].filter((k) => !en.has(k));
const b = [...en].filter((k) => !vi.has(k));
if (a.length || b.length) { console.log("Thiếu trong en:", a, "\nThiếu trong vi:", b); process.exit(1); }
console.log(`OK — ${vi.size} khóa khớp nhau`);
