import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabasePublicEnv } from "./env";

/**
 * Kết nối Supabase bằng khóa publishable, dùng ở MÁY CHỦ để đọc dữ liệu công khai
 * (danh mục, sản phẩm…). Luật bảo vệ (RLS) vẫn áp dụng như với khách chưa đăng nhập.
 * Kết nối theo tài khoản người dùng (cookie) sẽ thêm ở Bước 4.
 */
export function createPublicClient() {
  const env = supabasePublicEnv();
  if (!env) return null;
  return createClient(env.url, env.key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
