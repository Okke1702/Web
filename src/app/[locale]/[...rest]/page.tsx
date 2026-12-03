import { notFound } from "next/navigation";

// Mọi đường dẫn không tồn tại trong /vi hoặc /en đều hiện trang 404 có giao diện
export default function CatchAll() {
  notFound();
}
