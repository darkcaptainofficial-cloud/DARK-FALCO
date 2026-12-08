"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, Menu, X, ChevronRight } from "lucide-react";
import FalconMark from "./FalconMark";
import { useStorefront, type ShopTab } from "./StorefrontContext";
import { formatPrice } from "@/lib/format";

const ANNOUNCEMENTS = [
  "FREE EXPRESS SHIPPING OVER $150",
  "STORMFRONT COLLECTION — NOW LIVE",
  "30-DAY EASY RETURNS",
  "CODE FALCON10 — 10% OFF YOUR FIRST ORDER",
  "EXPRESS DELIVERY TO 120+ COUNTRIES",
];

const TABS: { label: string; tab: ShopTab | null; target: string }[] = [
  { label: "SHOP", tab: "all", target: "shop" },
  { label: "T-SHIRTS", tab: "tshirt", target: "shop" },
  { label: "HOODIES", tab: "hoodie", target: "shop" },
  { label: "PANTS", tab: "pants", target: "shop" },
  { label: "ABOUT", tab: null, target: "about" },
];

export default function Navbar() {
  const {
    products,
    count,
    wishlist,
    activeTab,
    setActiveTab,
    openCart,
    openQuickView,
    scrollToId,
  } = useStorefront();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => searchRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
    setQuery("");
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.line.toLowerCase().includes(q) ||
        p.category.includes(q)
    );
  }, [products, query]);

  const goTab = (tab: ShopTab | null, target: string) => {
    if (tab) setActiveTab(tab);
    setMobileOpen(false);
    scrollToId(target);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ── announcement marquee ─────────────────────────── */}
      <div className="overflow-hidden border-b border-black/20 bg-electric py-1.5 text-navy-950">
        <div className="animate-marquee flex whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {ANNOUNCEMENTS.concat(ANNOUNCEMENTS).map((text, i) => (
                <span
                  key={`${copy}-${i}`}
                  className="mx-6 flex items-center gap-6 text-[10px] font-bold uppercase tracking-[0.22em]"
                >
                  {text}
                  <svg width="7" height="7" viewBox="0 0 8 8" aria-hidden="true">
                    <path d="M4 0 L8 4 L4 8 L0 4 Z" fill="currentColor" opacity="0.75" />
                  </svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── main bar ─────────────────────────────────────── */}
      <div
        className={`border-b transition-all duration-500 ${
          scrolled
            ? "border-white/10 bg-navy-950/85 backdrop-blur-xl"
            : "border-white/5 bg-navy-950/30 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          {/* mobile burger */}
          <button
            className="grid h-11 w-11 place-items-center text-ice transition-colors hover:text-white lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>

          {/* logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
            aria-label="DARK FALCON — home"
          >
            <FalconMark className="h-8 w-8 transition-transform duration-500 group-hover:-translate-y-0.5 sm:h-9 sm:w-9 lg:h-10 lg:w-10" />
            <span className="flex flex-col items-start leading-none">
              <span className="font-heading text-[26px] tracking-[0.08em] text-white transition-colors group-hover:text-electric-bright sm:text-[28px] lg:text-[32px]">
                DARK&nbsp;FALCON
              </span>
              <span className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.42em] text-mist sm:text-[8px]">
                Premium Streetwear
              </span>
            </span>
          </button>

          {/* desktop tabs */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-9" aria-label="Primary">
            {TABS.map(({ label, tab, target }) => {
              const isActive = tab !== null && activeTab === tab;
              return (
                <button
                  key={label}
                  onClick={() => goTab(tab, target)}
                  className={`group relative py-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors ${
                    isActive ? "text-white" : "text-mist hover:text-white"
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-[1px] left-0 h-[2px] bg-electric shadow-[0_0_12px_rgba(15,107,255,0.9)] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-1/2"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* icons */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="grid h-11 w-11 place-items-center text-ice transition-colors hover:text-white"
              aria-label="Search products"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => scrollToId("shop")}
              className="relative hidden h-11 w-11 place-items-center text-ice transition-colors hover:text-white sm:grid"
              aria-label="Wishlist"
            >
              <Heart size={20} strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-electric px-1 text-[9px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button
              onClick={openCart}
              className="relative grid h-11 w-11 place-items-center text-ice transition-colors hover:text-white"
              aria-label="Open bag"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute right-0.5 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-electric px-1 text-[9px] font-bold text-white shadow-[0_0_10px_rgba(15,107,255,0.8)]">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* ── mobile menu ─────────────────────────────────── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/5 bg-navy-950/95 backdrop-blur-xl lg:hidden"
            >
              <div className="space-y-1 px-6 py-6">
                {TABS.map(({ label, tab, target }) => (
                  <button
                    key={label}
                    onClick={() => goTab(tab, target)}
                    className="group flex w-full items-center justify-between border-b border-white/5 py-4 text-left"
                  >
                    <span className="font-heading text-3xl tracking-[0.06em] text-ice transition-colors group-hover:text-electric-bright">
                      {label}
                    </span>
                    <ChevronRight size={18} className="text-mist transition-transform group-hover:translate-x-1" />
                  </button>
                ))}
                <p className="pt-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-mist">
                  Free express shipping over $150 · Worldwide
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── search overlay ────────────────────────────────── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy-950/92 backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Search products"
          >
            <div className="mx-auto flex w-full max-w-5xl items-center gap-4 border-b border-white/10 px-5 py-6 sm:px-8">
              <Search size={26} className="shrink-0 text-electric-bright" strokeWidth={1.5} />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH THE ARMORY…"
                className="h-12 w-full bg-transparent font-heading text-2xl tracking-[0.08em] text-white placeholder:text-navy-600 focus:outline-none sm:text-4xl"
                aria-label="Search query"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="grid h-12 w-12 shrink-0 place-items-center border border-white/10 text-ice transition-colors hover:border-electric hover:text-white"
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mx-auto w-full max-w-5xl flex-1 overflow-y-auto px-5 py-6 sm:px-8">
              {query.trim() === "" ? (
                <div className="flex flex-wrap gap-2">
                  {["Hoodie", "Tee", "Cargo", "Stormfront", "Falcon"].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="border border-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-mist transition-colors hover:border-electric hover:text-white"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              ) : results.length === 0 ? (
                <p className="pt-10 text-center text-sm text-mist">
                  Nothing in the armory matches “{query}”. Try “hoodie”, “tee” or “stormfront”.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {results.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSearchOpen(false);
                        openQuickView(p);
                      }}
                      className="group text-left"
                    >
                      <div className="overflow-hidden border border-white/8 bg-navy-900">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={p.name}
                          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-electric-bright">
                        {p.line}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-ice">{p.name}</p>
                      <p className="mt-0.5 text-xs text-mist">{formatPrice(p.priceCents)}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
