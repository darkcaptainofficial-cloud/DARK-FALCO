"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Truck, RotateCcw, ShieldCheck, Ruler, Check, ShoppingBag } from "lucide-react";
import { useStorefront } from "./StorefrontContext";
import { formatPrice, colorHex } from "@/lib/format";

const SIZE_GUIDE_ROWS = [
  { size: "XS", chest: "84–88", length: "66", shoulder: "42" },
  { size: "S", chest: "88–94", length: "68", shoulder: "44" },
  { size: "M", chest: "94–102", length: "71", shoulder: "46.5" },
  { size: "L", chest: "102–110", length: "73", shoulder: "49" },
  { size: "XL", chest: "110–118", length: "75", shoulder: "51.5" },
  { size: "XXL", chest: "118–128", length: "77", shoulder: "54" },
];

export default function QuickView() {
  const { quickView, closeQuickView, addToCart } = useStorefront();
  const product = quickView;

  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string>("");
  const [guideOpen, setGuideOpen] = useState(false);
  const [adding, setAdding] = useState(false);

  // reset state whenever a new product opens
  useEffect(() => {
    if (product) {
      const preferred = product.sizes.includes("M")
        ? "M"
        : product.sizes[Math.floor(product.sizes.length / 2)] ?? null;
      setSize(preferred);
      setColor(product.colors[0] ?? "");
      setGuideOpen(false);
      setAdding(false);
    }
  }, [product]);

  // body scroll lock + escape
  useEffect(() => {
    if (!product) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuickView();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, closeQuickView]);

  const discount = useMemo(() => {
    if (!product?.compareAtPriceCents) return null;
    return Math.round((1 - product.priceCents / product.compareAtPriceCents) * 100);
  }, [product]);

  const isPants = product?.category === "pants";

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuickView}
            className="fixed inset-0 z-[70] bg-navy-950/80 backdrop-blur-sm"
          />
          {/* panel */}
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-[75] max-h-[94svh] overflow-y-auto bg-navy-900 sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[min(920px,94vw)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:border sm:border-white/10"
          >
            <button
              onClick={closeQuickView}
              className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center bg-navy-950/60 text-ice backdrop-blur transition-colors hover:text-white"
              aria-label="Close quick view"
            >
              <X size={20} />
            </button>

            <div className="grid md:grid-cols-2">
              {/* image side */}
              <div className="relative bg-navy-850">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-64 w-full object-cover object-top sm:h-80 md:h-full md:min-h-[540px]"
                />
                {product.badge && (
                  <span className="absolute left-4 top-4 bg-electric px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.3em] text-white">
                    {product.badge === "bestseller" ? "Best Seller" : product.badge}
                  </span>
                )}
              </div>

              {/* detail side */}
              <div className="flex flex-col p-5 sm:p-7">
                <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-electric-bright">
                  {product.line}
                </p>
                <h2 className="mt-1.5 font-heading text-4xl leading-[0.92] text-white sm:text-5xl">
                  {product.name}
                </h2>

                <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-heading text-3xl leading-none text-white">
                    {formatPrice(product.priceCents)}
                  </span>
                  {product.compareAtPriceCents && (
                    <>
                      <span className="text-sm font-medium text-mist line-through">
                        {formatPrice(product.compareAtPriceCents)}
                      </span>
                      <span className="bg-electric/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-electric-bright">
                        Save {discount}%
                      </span>
                    </>
                  )}
                </div>

                <p className="mt-4 text-[11px] font-medium leading-relaxed text-mist">
                  {product.description}
                </p>
                <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-mist/80">
                  {product.fabric}
                </p>

                {/* color selector */}
                <div className="mt-5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-mist">
                    Color — <span className="text-ice">{color}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((c) => {
                      const active = c === color;
                      return (
                        <button
                          key={c}
                          onClick={() => setColor(c)}
                          title={c}
                          aria-pressed={active}
                          className={`flex h-10 items-center gap-2 border px-2.5 transition-all duration-200 ${
                            active
                              ? "border-electric bg-electric/10 text-white"
                              : "border-white/10 text-mist hover:border-white/30 hover:text-ice"
                          }`}
                        >
                          <span
                            className="h-5 w-5 rounded-full border border-white/30"
                            style={{ backgroundColor: colorHex(c) }}
                          />
                          <span className="text-[9px] font-semibold uppercase tracking-[0.14em]">
                            {c.split(" ")[0]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* size selector */}
                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-mist">
                      {isPants ? "Waist (in)" : "Size"}
                    </p>
                    <button
                      onClick={() => setGuideOpen((v) => !v)}
                      className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-electric-bright transition-colors hover:text-white"
                    >
                      <Ruler size={12} /> Size Guide
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {product.sizes.map((s) => {
                      const active = s === size;
                      return (
                        <button
                          key={s}
                          onClick={() => setSize(s)}
                          aria-pressed={active}
                          className={`h-11 min-w-11 border px-2 text-[11px] font-bold transition-all duration-200 ${
                            active
                              ? "border-electric bg-electric text-white shadow-[0_0_18px_rgba(15,107,255,0.45)]"
                              : "border-white/12 text-ice hover:border-electric hover:text-white"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>

                  {/* size guide table */}
                  {guideOpen && (
                    <div className="mt-3 overflow-hidden border border-white/10">
                      <table className="w-full text-center text-[9px] text-mist">
                        <thead>
                          <tr className="bg-navy-800 text-[8px] uppercase tracking-[0.2em] text-ice">
                            <th className="px-1 py-2">Size</th>
                            <th className="px-1 py-2">Chest cm</th>
                            <th className="px-1 py-2">Length cm</th>
                            <th className="px-1 py-2">Shoulder cm</th>
                          </tr>
                        </thead>
                        <tbody>
                          {SIZE_GUIDE_ROWS.map((row) => (
                            <tr key={row.size} className="border-t border-white/5 odd:bg-white/[0.02]">
                              <td className="px-1 py-1.5 font-bold text-ice">{row.size}</td>
                              <td className="px-1 py-1.5">{row.chest}</td>
                              <td className="px-1 py-1.5">{row.length}</td>
                              <td className="px-1 py-1.5">{row.shoulder}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* stock + CTA */}
                <p className="mt-4 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  In Stock — Ships Within 24H
                </p>
                <button
                  onClick={async () => {
                    if (!size) return;
                    setAdding(true);
                    await addToCart(product, size, color, 1);
                    setAdding(false);
                    closeQuickView();
                  }}
                  disabled={!size || adding}
                  className="group mt-3 flex h-14 w-full items-center justify-center gap-3 bg-electric text-[11px] font-bold uppercase tracking-[0.28em] text-white transition-all duration-300 hover:bg-electric-bright disabled:opacity-50"
                >
                  {adding ? (
                    "Adding to your bag…"
                  ) : (
                    <>
                      <ShoppingBag size={17} strokeWidth={2} />
                      Add To Bag — {formatPrice(product.priceCents)}
                    </>
                  )}
                </button>

                {/* trust row */}
                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/8 pt-4 text-center">
                  {[
                    { icon: Truck, text: "24–48H Express" },
                    { icon: RotateCcw, text: "30-Day Returns" },
                    { icon: ShieldCheck, text: "Lifetime Stitch" },
                  ].map(({ icon: Icon, text }) => (
                    <div key={text} className="flex flex-col items-center gap-1.5">
                      <Icon size={16} strokeWidth={1.5} className="text-electric-bright" />
                      <span className="text-[8px] font-semibold uppercase tracking-[0.14em] text-mist">
                        {text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* authenticity */}
                <p className="mt-3 flex items-center justify-center gap-2 text-[8px] font-semibold uppercase tracking-[0.3em] text-mist/60">
                  <Check size={11} className="text-electric-bright" /> Authentic · Numbered
                  · Falcon Atelier Porto
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
