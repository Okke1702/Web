import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Bỏ qua file tĩnh, ảnh và các đường dẫn nội bộ của Next.js
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
