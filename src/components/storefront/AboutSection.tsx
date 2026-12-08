"use client";

import { Globe, Scissors, Feather, ArrowRight } from "lucide-react";
import { useStorefront } from "./StorefrontContext";

const STATS = [
  { value: "2.4M+", label: "Pieces cut to date" },
  { value: "120+", label: "Countries served" },
  { value: "38K", label: "5-star reviews" },
  { value: "09", label: "Years in the dark" },
];

const PILLARS = [
  {
    icon: Feather,
    title: "Obsessive Fabrics",
    text: "480gsm brushed fleece, open-end heavyweight cottons, ripstop blends — specified, tested and washed before they ever earn the falcon.",
  },
  {
    icon: Scissors,
    title: "Cut & Sewn In Porto",
    text: "Our atelier in Porto cuts every panel in-house. Small runs, numbered drops, no faceless bulk production — ever.",
  },
  {
    icon: Globe,
    title: "Worldwide, Obsessed",
    text: "From Tokyo to Toronto, Falcon orders leave in 24–48h with door-to-door express tracking and 30-day returns.",
  },
];

export default function AboutSection() {
  const { scrollToId, setActiveTab } = useStorefront();

  return (
    <section id="about" className="relative overflow-hidden bg-navy-900 py-16 sm:py-24" aria-label="About DARK FALCON">
      {/* watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-10 select-none font-heading text-[16vw] leading-none text-transparent"
        style={{ WebkitTextStroke: "1px rgba(61,139,255,0.08)" }}
      >
        MMXVI
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* ── image column ─────────────────── */}
          <div className="relative lg:col-span-5">
            <div className="absolute -left-4 -top-4 h-full w-full border border-electric/30" aria-hidden="true" />
            <div className="relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/about.jpg"
                alt="DARK FALCON models on a rain-lit night street"
                className="aspect-[4/5] w-full object-cover object-[center_20%] transition-transform duration-[1400ms] ease-out hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              {/* floating atelier card */}
              <div className="absolute bottom-5 left-5 right-5 border border-white/10 bg-navy-950/80 p-4 backdrop-blur-md">
                <p className="text-[8px] font-bold uppercase tracking-[0.4em] text-electric-bright">
                  The Falcon Atelier
                </p>
                <p className="mt-1 font-heading text-2xl leading-none text-white">
                  PORTO, PORTUGAL
                </p>
                <p className="mt-1 text-[10px] font-medium text-mist">
                  Where every Stormfront piece is cut, washed and numbered by hand.
                </p>
              </div>
            </div>
          </div>

          {/* ── copy column ─────────────────── */}
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.42em] text-electric-bright sm:text-[10px]">
              <span className="h-px w-10 bg-electric" /> The House of Dark Falcon
            </p>
            <h2 className="mt-4 font-heading text-5xl leading-[0.92] text-white sm:text-6xl xl:text-7xl">
              FORGED IN THE DARK.<br />
              <span className="text-electric-bright">BUILT FOR THE NIGHT.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[13px] font-medium leading-relaxed text-ice/85">
              DARK FALCON was born on a Porto rooftop in 2016, where two friends screen-printed
              200 hoodies and sold out by sunrise. Nine years and 2.4 million pieces later, the
              obsession is unchanged: clothes that earn their place in your rotation — heavy
              fleece, honest construction, and a falcon that only flies at night.
            </p>
            <p className="mt-4 max-w-xl text-[13px] font-medium leading-relaxed text-mist">
              We don't chase trends. We release collections, not noise — each drop numbered,
              each piece garment-washed and inspected by human hands before it earns the
              embroidered talon.
            </p>

            {/* pillars */}
            <div className="mt-8 space-y-5">
              {PILLARS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="group flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center border border-electric/30 bg-electric/10 text-electric-bright transition-all duration-300 group-hover:bg-electric group-hover:text-white">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-ice">
                      {title}
                    </span>
                    <span className="mt-1 block max-w-md text-[11px] leading-relaxed text-mist">
                      {text}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            {/* stats */}
            <div className="mt-10 grid grid-cols-2 gap-px bg-white/8 sm:grid-cols-4">
              {STATS.map(({ value, label }) => (
                <div key={label} className="bg-navy-900 px-4 py-5 text-center sm:text-left">
                  <p className="font-heading text-3xl leading-none text-white sm:text-4xl">{value}</p>
                  <p className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-mist">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                setActiveTab("all");
                scrollToId("shop");
              }}
              className="group mt-9 inline-flex items-center gap-3 border-b-2 border-electric pb-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-ice transition-colors hover:text-white"
            >
              Explore The Catalog
              <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
