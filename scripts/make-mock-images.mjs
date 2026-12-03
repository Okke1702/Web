// Vẽ ảnh minh họa SVG cho sản phẩm giả (chạy: node --experimental-strip-types scripts/make-mock-images.mjs)
import { writeFileSync, mkdirSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as Icons from "lucide-react";
import { SEED_PRODUCTS } from "../src/mocks/seed-products.ts";

const out = "public/mock/products";
mkdirSync(out, { recursive: true });

function inner(iconName) {
  const svg = renderToStaticMarkup(createElement(Icons[iconName], { size: 24 }));
  return svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
}

const variants = [
  { scale: 15, x: 220, y: 200, rot: 0 },
  { scale: 11, x: 268, y: 250, rot: -12 },
  { scale: 22, x: 136, y: 120, rot: 8 },
];

for (const p of SEED_PRODUCTS) {
  const h = p.hue;
  const paths = inner(p.icon);
  variants.forEach((v, i) => {
    const bgA = `hsl(${h} 55% ${i === 1 ? 93 : 95}%)`;
    const bgB = `hsl(${(h + 20) % 360} 50% ${i === 2 ? 84 : 88}%)`;
    const ink = `hsl(${h} 45% 30%)`;
    const fill = `hsl(${h} 60% 80%)`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bgA}"/><stop offset="1" stop-color="${bgB}"/></linearGradient>
<radialGradient id="s" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="hsl(${h} 40% 30%)" stop-opacity="0.22"/><stop offset="1" stop-color="hsl(${h} 40% 30%)" stop-opacity="0"/></radialGradient></defs>
<rect width="800" height="800" fill="url(#g)"/>
${i === 1 ? `<g fill="hsl(${h} 50% 85%)">${Array.from({ length: 6 }, (_, k) => `<circle cx="${80 + k * 130}" cy="${100 + (k % 2) * 40}" r="10"/>`).join("")}</g>` : ""}
<ellipse cx="400" cy="${i === 2 ? 700 : 640}" rx="${i === 2 ? 300 : 220}" ry="38" fill="url(#s)"/>
<g transform="translate(${v.x} ${v.y}) rotate(${v.rot} ${12 * v.scale} ${12 * v.scale}) scale(${v.scale})" fill="${fill}" fill-opacity="0.55" stroke="${ink}" stroke-width="${1.6 / (v.scale / 15)}" stroke-linecap="round" stroke-linejoin="round">${paths}</g>
</svg>`;
    writeFileSync(`${out}/${p.key}-${i + 1}.svg`, svg);
  });
}
console.log("Đã vẽ", SEED_PRODUCTS.length * 3, "ảnh");
