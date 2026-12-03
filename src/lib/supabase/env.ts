/** Đọc cấu hình Supabase từ biến môi trường (.env.local / Vercel). Không bao giờ in giá trị ra. */
export function supabasePublicEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? { url, key } : null;
}
