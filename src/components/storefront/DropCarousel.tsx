"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ArrowRight, Flame } from "lucide-react";
import { useStorefront } from "./StorefrontContext";
import { formatPrice, colorHex } from "@/lib/format";
import type { ProductDTO } from "@/lib/types";

function DropCard({ product }: { product: ProductDTO }) {
  const { openQuickView, scrollToId, setActiveTab } = useStorefront();
  return (
    <button
      onClick={() => openQuickView(product)}
      className="group w-[240px] shrink-0 snap-start text-left sm:w-[300px]"
      aria-label={`Quick view ${product.name}`}
    >
      <div className="relative overflow-hidden border border-white/8 bg-navy-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="card-zoom aspect-[4/5] w-full object-cover"
        />
        <span className="absolute left-3 top-3 bg-electric px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.3em] text-white">
          New
        </span>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent opacity-80" />
        <div className="pointer-events-none absolute bottom-3 left-3 right-3">
          <div className="flex gap-1.5">
            {product.colors.slice(0, 4).map((c) => (
              <span
                key={c}
                className="h-3.5 w-3.5 rounded-full border border-white/40"
                style={{ backgroundColor: colorHex(c) }}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="text-[8px] font-bold uppercase tracking-[0.32em] text-electric-bright sm:text-[9px]">
            {product.line}
          </p>
          <p className="mt-1 text-[13px] font-semibold leading-snug text-ice transition-colors group-hover:text-white sm:text-sm">
            {product.name}
          </p>
        </div>
        <p className="shrink-0 font-heading text-lg leading-none text-white sm:text-xl">
          {formatPrice(product.priceCents)}
        </p>
      </div>
    </button>
  );
}

export default function DropCarousel() {
  const { products, scrollToId, setActiveTab } = useStorefront();
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const drop = products.filter((p) => p.badge === "new" || p.featured).slice(0, 8);

  const updateState = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  };

  useEffect(() => {
    updateState();
    window.addEventListener("resize", updateState);
    return () => window.removeEventListener("resize", updateState);
  }, []);

  const nudge = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 620, behavior: "smooth" });
  };

  return (
    <section id="drop" className="relative overflow-hidden border-b border-white/5 bg-navy-900 py-14 sm:py-20" aria-label="The Stormfront drop">
      {/* backdrop flourishes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-8 select-none font-heading text-[22vw] leading-none text-transparent"
        style={{ WebkitTextStroke: "1px rgba(61,139,255,0.10)" }}
      >
        004
      </div>
      <div className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-electric/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-10">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center bg-electric">
                <Flame size={14} className="text-white" strokeWidth={2} />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-electric-bright sm:text-[10px]">
                Just Landed — Drop 004
              </span>
            </div>
            <h2 className="font-heading text-6xl leading-[0.9] text-white sm:text-7xl">
              THE STORM<span className="text-electric-bright">FRONT</span>
            </h2>
            <p className="mt-3 max-w-xs text-[11px] font-medium leading-relaxed text-mist">
              Electric blue washed against storm grey. Limited units, first come first served.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveTab("all");
                scrollToId("shop");
              }}
              className="group hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-mist transition-colors hover:text-white sm:inline-flex"
            >
              View Full Catalog
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => nudge(-1)}
              disabled={!canPrev}
              className="grid h-12 w-12 place-items-center border border-white/10 text-ice transition-all hover:border-electric hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
              aria-label="Scroll drop backwards"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => nudge(1)}
              disabled={!canNext}
              className="grid h-12 w-12 place-items-center border border-electric/50 bg-electric/10 text-electric-bright transition-all hover:bg-electric hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
              aria-label="Scroll drop forwards"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* swipeable track */}
      <div
        ref={trackRef}
        onScroll={updateState}
        className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 sm:gap-6 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        role="region"
        aria-label="Swipeable Stormfront product carousel"
      >
        {drop.map((p) => (
          <DropCard key={p.id} product={p} />
        ))}
        {/* end cap */}
        <div className="flex w-[200px] shrink-0 snap-start flex-col items-start justify-center gap-4 border border-white/8 bg-navy-850/60 p-6">
          <p className="font-heading text-4xl leading-[0.9] text-white">
            SEE THE<br />FULL<br />DROP
          </p>
          <button
            onClick={() => {
              setActiveTab("all");
              scrollToId("shop");
            }}
            className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em] text-electric-bright transition-colors hover:text-white"
          >
            Shop All
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* progress bar */}
      <div className="mx-auto mt-6 max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="h-[3px] w-full bg-white/8">
          <div
            className="h-full bg-gradient-to-r from-electric-dim via-electric to-electric-bright transition-[width] duration-150"
            style={{ width: `${12 + progress * 88}%` }}
          />
        </div>
      </div>
    </section>
  );
}
