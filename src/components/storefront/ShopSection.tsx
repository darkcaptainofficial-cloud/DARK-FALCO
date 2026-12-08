"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { useStorefront, type ShopTab } from "./StorefrontContext";
import ProductCard from "./ProductCard";
import type { ProductCategory } from "@/lib/types";

const TABS: { id: ShopTab; label: string; match?: ProductCategory }[] = [
  { id: "all", label: "Shop All" },
  { id: "tshirt", label: "T-Shirts", match: "tshirt" },
  { id: "hoodie", label: "Hoodies", match: "hoodie" },
  { id: "pants", label: "Pants", match: "pants" },
];

export default function ShopSection() {
  const { products, activeTab, setActiveTab } = useStorefront();

  const filtered = useMemo(
    () => (activeTab === "all" ? products : products.filter((p) => p.category === activeTab)),
    [products, activeTab]
  );

  const countFor = (tab: ShopTab) =>
    tab === "all" ? products.length : products.filter((p) => p.category === tab).length;

  return (
    <section id="shop" className="relative bg-navy-950 py-16 sm:py-24" aria-label="Shop the catalog">
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-12">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.42em] text-electric-bright sm:text-[10px]">
              <span className="h-px w-8 bg-electric" /> The Catalog
            </p>
            <h2 className="font-heading text-6xl leading-[0.9] text-white sm:text-7xl lg:text-8xl">
              SHOP <span className="text-outline">DARK FALCON</span>
            </h2>
          </div>
          <p className="max-w-[240px] text-[10px] font-medium leading-relaxed text-mist sm:text-right sm:text-[11px]">
            {filtered.length} {filtered.length === 1 ? "piece" : "pieces"} in the catalog —
            garment-washed, numbered in small runs.
          </p>
        </div>

        {/* tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2 border-b border-white/8 pb-6 sm:mb-10" role="tablist" aria-label="Filter by category">
          {TABS.map(({ id, label }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(id)}
                className={`relative flex h-11 items-center gap-2 px-4 text-[10px] font-bold uppercase tracking-[0.24em] transition-all duration-300 sm:px-6 sm:text-[11px] ${
                  active
                    ? "bg-electric text-white shadow-[0_0_28px_rgba(15,107,255,0.4)]"
                    : "border border-white/10 text-mist hover:border-electric hover:text-white"
                }`}
              >
                {label}
                <span
                  className={`text-[9px] font-bold ${
                    active ? "text-white/80" : "text-electric-bright"
                  }`}
                >
                  {countFor(id)}
                </span>
              </button>
            );
          })}
        </div>

        {/* grid */}
        <motion.div layout className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* assurance strip */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-6">
          {[
            { icon: Truck, title: "Express Worldwide", text: "24–48h dispatch on every order, tracked door-to-door to 120+ countries." },
            { icon: RotateCcw, title: "30-Day Falcon Returns", text: "Changed your mind? Send it back within 30 days — no questions, no forms maze." },
            { icon: ShieldCheck, title: "Lifetime Stitch Warranty", text: "Every seam is guaranteed for life. If it fails, we repair or replace — forever." },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group flex items-start gap-4 border border-white/8 bg-navy-900/60 p-4 transition-colors duration-300 hover:border-electric/40 sm:p-5"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center border border-electric/30 bg-electric/10 text-electric-bright transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
                <Icon size={20} strokeWidth={1.5} />
              </span>
              <span>
                <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-ice">
                  {title}
                </span>
                <span className="mt-1.5 block text-[11px] leading-relaxed text-mist">{text}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
