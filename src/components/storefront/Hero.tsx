"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Star, Truck, Globe } from "lucide-react";
import { useStorefront } from "./StorefrontContext";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const { scrollToId, setActiveTab } = useStorefront();

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden" aria-label="DARK FALCON — Stormfront campaign">
      {/* ── backdrop ─────────────────────────── */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero.jpg"
          alt="Model wearing the DARK FALCON Stormfront hoodie in dark fog"
          className="animate-kenburns h-full w-full object-cover object-[64%_center] sm:object-[70%_center]"
        />
        {/* left-to-right legibility gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/72 to-transparent sm:via-navy-950/45 lg:via-navy-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/70" />
        <div className="hero-vignette absolute inset-0" />
        {/* electric floor glow */}
        <div className="absolute bottom-0 left-1/2 h-64 w-[130%] -translate-x-1/2 rounded-[100%] bg-electric/15 blur-[130px]" />
      </div>

      {/* ── vertical rail text ────────────────── */}
      <div className="pointer-events-none absolute left-5 top-1/2 hidden -translate-y-1/2 xl:block">
        <p className="text-[10px] font-semibold uppercase tracking-[0.55em] text-mist/70 [writing-mode:vertical-rl] rotate-180">
          DARK FALCON — EST. MMXVI — PORTO / NYC
        </p>
      </div>

      {/* ── rotating badge ───────────────────── */}
      <div className="pointer-events-none absolute bottom-28 right-6 hidden h-36 w-36 md:block lg:bottom-32 lg:right-14">
        <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full">
          <defs>
            <path id="circlePath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
          </defs>
          <circle cx="60" cy="60" r="58" fill="rgba(3,12,29,0.45)" stroke="rgba(219,231,255,0.15)" strokeWidth="1" />
          <text className="fill-ice" style={{ fontSize: 10.5, letterSpacing: "0.32em", fontWeight: 600 }}>
            <textPath href="#circlePath">
              DARK FALCON · STORMFRONT COLLECTION · DROP 004 · DARK FALCON · STORMFRONT ·
            </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-heading text-2xl text-electric-bright">04</span>
        </div>
      </div>

      {/* ── content ───────────────────────────── */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-28 pt-32 sm:px-6 sm:pt-36 lg:justify-center lg:px-8 lg:pb-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-electric sm:w-16" />
            <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-electric-bright sm:text-[10px]">
              Stormfront Collection — Live
            </span>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-electric" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-bright" />
            </span>
          </motion.div>

          <h1 className="font-heading leading-[0.88]">
            <motion.span
              initial={{ opacity: 0, y: 90 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.3 }}
              className="block text-[clamp(4.6rem,17vw,10.5rem)] tracking-[0.015em] text-white"
            >
              RULE THE
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 90 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.43 }}
              className="text-outline block text-[clamp(4.6rem,17vw,10.5rem)] tracking-[0.015em]"
            >
              NIGHT
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.58 }}
            className="mt-6 max-w-md text-[13px] font-medium leading-relaxed text-ice/85 sm:text-sm"
          >
            Heavyweight hoodies, boxy tees and tactical pants — garment-washed,
            obsessively finished, and built for the ones who move after dark.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.72 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => {
                setActiveTab("all");
                scrollToId("shop");
              }}
              className="group inline-flex h-14 items-center gap-3 bg-electric px-7 text-[11px] font-bold uppercase tracking-[0.25em] text-white shadow-[0_0_36px_rgba(15,107,255,0.45)] transition-all duration-300 hover:bg-electric-bright hover:shadow-[0_0_54px_rgba(61,139,255,0.55)]"
            >
              Shop The Drop
              <ArrowRight size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
            <button
              onClick={() => scrollToId("about")}
              className="inline-flex h-14 items-center gap-3 border border-ice/25 px-7 text-[11px] font-bold uppercase tracking-[0.25em] text-ice backdrop-blur-sm transition-all duration-300 hover:border-electric-bright hover:text-white"
            >
              Our Story
            </button>
          </motion.div>

          {/* trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-mist sm:text-[10px]"
          >
            <span className="flex items-center gap-2">
              <Star size={12} className="fill-electric-bright text-electric-bright" /> 4.9 · 38K Reviews
            </span>
            <span className="flex items-center gap-2">
              <Truck size={13} className="text-electric-bright" /> 24–48H Dispatch
            </span>
            <span className="flex items-center gap-2">
              <Globe size={12} className="text-electric-bright" /> 120+ Countries
            </span>
          </motion.div>
        </div>
      </div>

      {/* ── scroll cue ────────────────────────── */}
      <button
        onClick={() => scrollToId("drop")}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-mist transition-colors hover:text-white"
        aria-label="Scroll to the drop"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.45em]">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown size={18} />
        </motion.span>
      </button>
    </section>
  );
}
