"use client";

import { useState } from "react";
import { Heart, Eye } from "lucide-react";
import { useStorefront } from "./StorefrontContext";
import { formatPrice, colorHex } from "@/lib/format";
import type { ProductDTO } from "@/lib/types";

const BADGE_STYLES: Record<string, string> = {
  new: "bg-electric text-white",
  bestseller: "bg-ice text-navy-950",
  limited: "bg-[#d8b656] text-navy-950",
};

export default function ProductCard({ product }: { product: ProductDTO }) {
  const { addToCart, openQuickView, wishlist, toggleWishlist, showToast } = useStorefront();
  const [adding, setAdding] = useState(false);
  const wished = wishlist.includes(product.id);
  const discount =
    product.compareAtPriceCents && product.compareAtPriceCents > product.priceCents
      ? Math.round((1 - product.priceCents / product.compareAtPriceCents) * 100)
      : null;

  const quickAdd = async (size: string) => {
    setAdding(true);
    await addToCart(product, size, product.colors[0] ?? "Midnight Navy", 1);
    setAdding(false);
  };

  return (
    <div className="group flex flex-col">
      {/* ── image / hover zone ─────────────────── */}
      <div className="relative overflow-hidden border border-white/8 bg-navy-900">
        <button
          onClick={() => openQuickView(product)}
          className="block w-full cursor-pointer"
          aria-label={`Quick view ${product.name}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="card-zoom aspect-[4/5] w-full object-cover"
          />
        </button>

        {/* badge */}
        {product.badge && (
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.3em] ${
              BADGE_STYLES[product.badge] ?? "bg-ice text-navy-950"
            }`}
          >
            {product.badge === "bestseller" ? "Best Seller" : product.badge}
          </span>
        )}

        {/* wishlist */}
        <button
          onClick={() => {
            toggleWishlist(product.id);
            showToast(wished ? "Removed from wishlist" : "Saved to your wishlist");
          }}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center border border-white/15 bg-navy-950/55 backdrop-blur-md transition-all duration-300 hover:border-electric hover:bg-navy-950/80"
        >
          <Heart
            size={17}
            strokeWidth={1.75}
            className={wished ? "fill-electric text-electric" : "text-ice"}
          />
        </button>

        {/* hover quick-add panel (desktop) */}
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-4 bg-navy-950/85 opacity-0 backdrop-blur-md transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100 md:block">
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5">
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-mist">
              Quick Add — Size
            </span>
            <button
              onClick={() => openQuickView(product)}
              className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.24em] text-electric-bright transition-colors hover:text-white"
            >
              <Eye size={12} /> Details
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-white/5 px-4 py-3">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => quickAdd(size)}
                disabled={adding}
                className="h-9 min-w-9 border border-white/15 px-2 text-[10px] font-bold text-ice transition-all hover:border-electric hover:bg-electric hover:text-white disabled:opacity-40"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── mobile add button ─────────────────── */}
      <button
        onClick={() => openQuickView(product)}
        className="mt-2 h-11 w-full border border-electric/40 bg-electric/10 text-[10px] font-bold uppercase tracking-[0.3em] text-electric-bright transition-colors active:bg-electric active:text-white md:hidden"
      >
        Add To Bag
      </button>

      {/* ── info ──────────────────────────────── */}
      <div className="flex flex-1 flex-col pt-3">
        <p className="text-[8px] font-bold uppercase tracking-[0.34em] text-electric-bright sm:text-[9px]">
          {product.line}
        </p>
        <button onClick={() => openQuickView(product)} className="mt-1 text-left">
          <h3 className="text-[13px] font-semibold leading-snug text-ice transition-colors hover:text-white sm:text-sm">
            {product.name}
          </h3>
        </button>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-heading text-xl leading-none text-white sm:text-2xl">
            {formatPrice(product.priceCents)}
          </span>
          {product.compareAtPriceCents && (
            <>
              <span className="text-[11px] font-medium text-mist line-through">
                {formatPrice(product.compareAtPriceCents)}
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-electric-bright">
                Save {discount}%
              </span>
            </>
          )}
        </div>
        <div className="mt-2 flex gap-1.5">
          {product.colors.slice(0, 5).map((c) => (
            <span
              key={c}
              title={c}
              className="h-3 w-3 rounded-full border border-white/25"
              style={{ backgroundColor: colorHex(c) }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
