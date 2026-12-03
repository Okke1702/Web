// Trang 404 ngoài phạm vi ngôn ngữ (hiếm gặp) — chuyển người dùng về trang chủ tiếng Việt.
import { redirect } from "next/navigation";

export default function RootNotFound() {
  redirect("/");
}
