"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ProductDTO, ProductCategory, CartResponse } from "@/lib/types";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/format";

export type ShopTab = "all" | ProductCategory;

interface ToastState {
  id: number;
  text: string;
}

interface StorefrontContextType {
  products: ProductDTO[];
  items: CartResponse["items"];
  count: number;
  subtotalCents: number;
  freeShippingThresholdCents: number;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: ProductDTO, size: string, color: string, qty?: number) => Promise<void>;
  updateQty: (id: number, qty: number) => Promise<void>;
  removeItem: (id: number) => Promise<void>;
  refreshCart: () => Promise<void>;
  quickView: ProductDTO | null;
  openQuickView: (p: ProductDTO) => void;
  closeQuickView: () => void;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
  activeTab: ShopTab;
  setActiveTab: (t: ShopTab) => void;
  toast: ToastState | null;
  showToast: (text: string) => void;
  scrollToId: (id: string) => void;
}

const StorefrontContext = createContext<StorefrontContextType | null>(null);

export function useStorefront() {
  const ctx = useContext(StorefrontContext);
  if (!ctx) throw new Error("useStorefront must be used inside StorefrontProvider");
  return ctx;
}

export function StorefrontProvider({
  products,
  children,
}: {
  products: ProductDTO[];
  children: ReactNode;
}) {
  const [items, setItems] = useState<CartResponse["items"]>([]);
  const [count, setCount] = useState(0);
  const [subtotalCents, setSubtotalCents] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<ProductDTO | null>(null);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<ShopTab>("all");
  const [toast, setToast] = useState<ToastState | null>(null);

  const applyCart = useCallback((data: CartResponse) => {
    setItems(data.items);
    setCount(data.count);
    setSubtotalCents(data.subtotalCents);
  }, []);

  const refreshCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (res.ok) applyCart(await res.json());
    } catch {
      /* offline — keep current state */
    }
  }, [applyCart]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  // wishlist persistence
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem("df_wishlist");
      if (raw) setWishlist(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const toggleWishlist = useCallback((id: number) => {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem("df_wishlist", JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  // toast auto-dismiss
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  const addToCart = useCallback(
    async (product: ProductDTO, size: string, color: string, qty = 1) => {
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: product.id, size, color, qty }),
        });
        if (res.ok) {
          applyCart(await res.json());
          setCartOpen(true);
        } else {
          showToast("Couldn't add to bag — please try again");
        }
      } catch {
        showToast("Couldn't add to bag — please try again");
      }
    },
    [applyCart, showToast]
  );

  const updateQty = useCallback(
    async (id: number, qty: number) => {
      // optimistic
      setItems((prev) =>
        prev.map((l) => (l.id === id ? { ...l, qty: Math.max(0, qty) } : l)).filter((l) => l.qty > 0)
      );
      try {
        const res = await fetch("/api/cart", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, qty }),
        });
        if (res.ok) applyCart(await res.json());
      } catch {
        refreshCart();
      }
    },
    [applyCart, refreshCart]
  );

  const removeItem = useCallback(
    async (id: number) => {
      setItems((prev) => prev.filter((l) => l.id !== id));
      try {
        const res = await fetch(`/api/cart?id=${id}`, { method: "DELETE" });
        if (res.ok) applyCart(await res.json());
      } catch {
        refreshCart();
      }
    },
    [applyCart, refreshCart]
  );

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openQuickView = useCallback((p: ProductDTO) => setQuickView(p), []);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  const scrollToId = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const value = useMemo<StorefrontContextType>(
    () => ({
      products,
      items,
      count,
      subtotalCents,
      freeShippingThresholdCents: FREE_SHIPPING_THRESHOLD_CENTS,
      cartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQty,
      removeItem,
      refreshCart,
      quickView,
      openQuickView,
      closeQuickView,
      wishlist,
      toggleWishlist,
      activeTab,
      setActiveTab,
      toast,
      showToast,
      scrollToId,
    }),
    [
      products,
      items,
      count,
      subtotalCents,
      cartOpen,
      openCart,
      closeCart,
      addToCart,
      updateQty,
      removeItem,
      refreshCart,
      quickView,
      openQuickView,
      closeQuickView,
      wishlist,
      toggleWishlist,
      activeTab,
      toast,
      showToast,
      scrollToId,
    ]
  );

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}
