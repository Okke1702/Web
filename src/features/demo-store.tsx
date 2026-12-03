"use client";
/**
 * KHO TRẠNG THÁI TẠM (chỉ cho giai đoạn giao diện với dữ liệu giả).
 * Lưu trong trình duyệt (localStorage). Sẽ được thay bằng Supabase ở các bước sau.
 */
import * as React from "react";
import { customers, orders as seedOrders, staffMembers, prdId } from "@/mocks/data";
import { uid } from "@/mocks/uid";
import type { Order, OrderStatus, PaymentStatus, Profile } from "@/mocks/types";

export type DemoRole = "guest" | "customer" | "staff" | "admin";
export interface CartLine { variantId: string; qty: number; selected: boolean }

interface State {
  role: DemoRole;
  customerId: string;
  cart: CartLine[];
  wishlist: string[];
  placedOrders: Order[];
  orderPatches: Record<string, { status?: OrderStatus; payment_status?: PaymentStatus; tracking_code?: string; cancel_reason?: string; history?: Order["history"] }>;
  readNotifs: string[];
  productStatus: Record<string, "active" | "hidden" | "draft">;
  reviewHidden: Record<string, boolean>;
}

const DEFAULT: State = {
  role: "customer",
  customerId: "cus-01",
  cart: [
    { variantId: uid("prd-021-v1"), qty: 1, selected: true },
    { variantId: uid("prd-012-v1"), qty: 2, selected: true },
    { variantId: uid("prd-031-v1"), qty: 1, selected: false },
  ],
  wishlist: [8, 26, 11, 36].map(prdId),
  placedOrders: [],
  orderPatches: {},
  readNotifs: [],
  productStatus: {},
  reviewHidden: {},
};

const KEY = "nhasam-demo-v2"; // đổi khi ID sản phẩm đổi sang dạng UUID

interface Ctx extends State {
  ready: boolean;
  me: Profile | null;
  setRole: (r: DemoRole) => void;
  setCustomer: (id: string) => void;
  addToCart: (variantId: string, qty?: number) => void;
  setQty: (variantId: string, qty: number) => void;
  removeFromCart: (variantId: string) => void;
  toggleSelect: (variantId: string, v?: boolean) => void;
  selectAll: (v: boolean) => void;
  clearSelected: () => void;
  toggleWish: (productId: string) => boolean;
  placeOrder: (o: Order) => void;
  patchOrder: (code: string, patch: State["orderPatches"][string]) => void;
  allOrders: Order[];
  markRead: (ids: string[]) => void;
  setProductStatus: (id: string, s: "active" | "hidden" | "draft") => void;
  setReviewHidden: (id: string, hidden: boolean) => void;
  reset: () => void;
}

function derive(state: State) {
  const allOrders = [...state.placedOrders, ...seedOrders].map((o) => {
    const p = state.orderPatches[o.code];
    return p ? { ...o, ...p, history: p.history ?? o.history } : o;
  });
  let me: Profile | null = null;
  if (state.role === "customer") me = customers.find((c) => c.id === state.customerId) ?? customers[0];
  else if (state.role === "admin") me = staffMembers[0];
  else if (state.role === "staff") me = staffMembers[1];
  return { allOrders, me };
}

const DemoContext = React.createContext<{ live: Ctx; initial: Ctx } | null>(null);

const noop = () => () => {};
/** true sau khi trang đã "gắn" xong trên trình duyệt; false khi render trên máy chủ và lúc hydrate. */
export function useHydrated() {
  return React.useSyncExternalStore(noop, () => true, () => false);
}

export function DemoStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<State>(DEFAULT);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- đọc dữ liệu đã lưu sau khi trang hiện lên
      if (raw) setState({ ...DEFAULT, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, ready]);

  const up = React.useCallback((fn: (s: State) => State) => setState(fn), []);

  const derived = React.useMemo(() => derive(state), [state]);
  const derivedDefault = React.useMemo(() => derive(DEFAULT), []);

  type Actions = Omit<Ctx, keyof State | "ready" | "me" | "allOrders" | "toggleWish">;
  const actions: Actions = {
    setRole: (role: DemoRole) => up((s) => ({ ...s, role })),
    setCustomer: (customerId) => up((s) => ({ ...s, customerId, role: "customer" })),
    addToCart: (variantId, qty = 1) =>
      up((s) => {
        const ex = s.cart.find((l) => l.variantId === variantId);
        const cart = ex
          ? s.cart.map((l) => (l.variantId === variantId ? { ...l, qty: Math.min(99, l.qty + qty), selected: true } : l))
          : [{ variantId, qty, selected: true }, ...s.cart];
        return { ...s, cart };
      }),
    setQty: (variantId, qty) => up((s) => ({ ...s, cart: s.cart.map((l) => (l.variantId === variantId ? { ...l, qty: Math.max(1, Math.min(99, qty)) } : l)) })),
    removeFromCart: (variantId) => up((s) => ({ ...s, cart: s.cart.filter((l) => l.variantId !== variantId) })),
    toggleSelect: (variantId, v) => up((s) => ({ ...s, cart: s.cart.map((l) => (l.variantId === variantId ? { ...l, selected: v ?? !l.selected } : l)) })),
    selectAll: (v) => up((s) => ({ ...s, cart: s.cart.map((l) => ({ ...l, selected: v })) })),
    clearSelected: () => up((s) => ({ ...s, cart: s.cart.filter((l) => !l.selected) })),
    placeOrder: (o) => up((s) => ({ ...s, placedOrders: [o, ...s.placedOrders] })),
    patchOrder: (code, patch) => up((s) => ({ ...s, orderPatches: { ...s.orderPatches, [code]: { ...s.orderPatches[code], ...patch } } })),
    markRead: (ids) => up((s) => ({ ...s, readNotifs: [...new Set([...s.readNotifs, ...ids])] })),
    setProductStatus: (id, st) => up((s) => ({ ...s, productStatus: { ...s.productStatus, [id]: st } })),
    setReviewHidden: (id, hidden) => up((s) => ({ ...s, reviewHidden: { ...s.reviewHidden, [id]: hidden } })),
    reset: () => setState(DEFAULT),
  };
  const toggleWish = (productId: string) => {
    const has = state.wishlist.includes(productId);
    up((s) => ({ ...s, wishlist: has ? s.wishlist.filter((x) => x !== productId) : [productId, ...s.wishlist] }));
    return !has;
  };

  const value = { live: { ...state, ...derived, ready, ...actions, toggleWish } as Ctx, initial: { ...DEFAULT, ...derivedDefault, ready: false, ...actions, toggleWish } as Ctx };
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): Ctx {
  const ctx = React.useContext(DemoContext);
  const hydrated = useHydrated();
  if (!ctx) throw new Error("useDemo phải nằm trong DemoStoreProvider");
  // Lúc hydrate luôn dùng dữ liệu mặc định để khớp HTML từ máy chủ, sau đó mới dùng dữ liệu đã lưu.
  return hydrated ? ctx.live : ctx.initial;
}
