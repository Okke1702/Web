import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Cho tailwind-merge biết các cỡ chữ riêng của dự án (text-caption, text-small…)
// để không nhầm chúng với màu chữ (text-ink, text-primary…).
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["caption", "small", "body", "h4", "h3", "h2", "h1", "display"],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
