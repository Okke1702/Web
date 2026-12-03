"use client";
import * as React from "react";
import QRCode from "qrcode";

/**
 * Mã QR MINH HỌA. Ở Bước 11 sẽ thay bằng chuỗi VietQR chuẩn (NAPAS EMVCo)
 * tạo từ số tài khoản trong Cài đặt + số tiền + mã đơn.
 */
export function DemoQR({ payload, alt, size = 220 }: { payload: string; alt: string; size?: number }) {
  const [src, setSrc] = React.useState<string | null>(null);
  React.useEffect(() => {
    QRCode.toDataURL(payload, { margin: 1, width: size * 2, color: { dark: "#0f172a", light: "#ffffff" } }).then(setSrc).catch(() => setSrc(null));
  }, [payload, size]);
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} width={size} height={size} className="rounded-sm" />
  ) : (
    <div style={{ width: size, height: size }} className="animate-pulse rounded-sm bg-surface-sunken" />
  );
}
