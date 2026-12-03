/**
 * Tính tiền đơn hàng: tạm tính – giảm giá + phí ship.
 * Ở bản thật, máy chủ luôn tính lại bằng chính hàm này (không tin số từ trình duyệt).
 */
import { coupons, shippingZones, storeSettings } from "@/mocks/data";
import type { Coupon } from "@/mocks/types";

export type CouponError = "not_found" | "inactive" | "expired" | "not_started" | "used_up" | "min_order";

export interface Quote {
  subtotal: number;
  shippingFee: number;
  shippingBeforeDiscount: number;
  discount: number;
  total: number;
  coupon: Coupon | null;
  couponError: CouponError | null;
  freeShipRemaining: number;
}

export function shippingFeeFor(provinceCode: string | null | undefined): number {
  if (!provinceCode) return 0;
  return shippingZones.find((z) => z.province_codes.includes(provinceCode))?.fee ?? 40000;
}

export function checkCoupon(code: string, subtotal: number, now = new Date("2026-12-03T10:00:00+07:00")): { coupon: Coupon | null; error: CouponError | null } {
  const c = coupons.find((x) => x.code === code.trim().toUpperCase());
  if (!c) return { coupon: null, error: "not_found" };
  if (!c.is_active) return { coupon: null, error: "inactive" };
  if (new Date(c.starts_at) > now) return { coupon: null, error: "not_started" };
  if (new Date(c.ends_at) < now) return { coupon: null, error: "expired" };
  if (c.usage_limit != null && c.used_count >= c.usage_limit) return { coupon: null, error: "used_up" };
  if (subtotal < c.min_order_amount) return { coupon: null, error: "min_order" };
  return { coupon: c, error: null };
}

export function computeQuote(subtotal: number, provinceCode: string | null, couponCode?: string | null): Quote {
  const threshold = storeSettings.free_ship_threshold;
  const baseShip = shippingFeeFor(provinceCode);
  const shippingBeforeDiscount = subtotal >= threshold ? 0 : baseShip;
  let discount = 0;
  let coupon: Coupon | null = null;
  let couponError: CouponError | null = null;
  let shippingFee = shippingBeforeDiscount;
  if (couponCode) {
    const r = checkCoupon(couponCode, subtotal);
    coupon = r.coupon;
    couponError = r.error;
    if (coupon) {
      if (coupon.type === "fixed") discount = Math.min(coupon.value, subtotal);
      if (coupon.type === "percent") discount = Math.min(Math.round((subtotal * coupon.value) / 100), coupon.max_discount ?? Infinity);
      if (coupon.type === "free_shipping") shippingFee = 0;
    }
  }
  return {
    subtotal,
    shippingFee,
    shippingBeforeDiscount,
    discount,
    total: Math.max(0, subtotal - discount + shippingFee),
    coupon,
    couponError,
    freeShipRemaining: Math.max(0, threshold - subtotal),
  };
}
