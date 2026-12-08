"use client";

import { Globe, MapPin, Mail } from "lucide-react";
import FalconMark from "./FalconMark";
import { useStorefront } from "./StorefrontContext";
import type { ShopTab } from "./StorefrontContext";

function InstagramGlyph({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.6" cy="6.4" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XGlyph({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.7 3H21l-7.1 8.1L22.2 21h-6.4l-4.4-5.3L6.5 21H3.1l7.6-8.6L2.3 3h6.5l4 4.9L17.7 3z" />
    </svg>
  );
}

function YoutubeGlyph({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.3 12s0-3.6-.45-5.3a2.8 2.8 0 0 0-2.1-2C19.1 4.3 12 4.3 12 4.3s-7.1 0-8.75.4a2.8 2.8 0 0 0-2.1 2C.7 8.4.7 12 .7 12s0 3.6.45 5.3a2.8 2.8 0 0 0 2.1 2c1.65.4 8.75.4 8.75.4s7.1 0 8.75-.4a2.8 2.8 0 0 0 2.1-2C23.3 15.6 23.3 12 23.3 12zM10.4 15.3V8.7l6 3.3-6 3.3z" />
    </svg>
  );
}

export default function Footer() {
  const { scrollToId, setActiveTab, showToast } = useStorefront();

  const goTab = (tab: ShopTab) => {
    setActiveTab(tab);
    scrollToId("shop");
  };
  const soon = () => showToast("That page is being forged — check back at the next drop.");

  const shopLinks: { label: string; action: () => void }[] = [
    { label: "All Products", action: () => goTab("all") },
    { label: "T-Shirts", action: () => goTab("tshirt") },
    { label: "Hoodies", action: () => goTab("hoodie") },
    { label: "Pants", action: () => goTab("pants") },
    { label: "The Stormfront Drop", action: () => scrollToId("drop") },
  ];

  const supportLinks = ["Shipping & Delivery", "Returns & Exchanges", "Size Guide", "Garment Care", "FAQ"];
  const companyLinks = ["Our Story", "Sustainability", "Wholesale", "Careers — Porto & NYC", "Press"];

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-navy-950" aria-label="DARK FALCON footer">
      <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <FalconMark className="h-10 w-10" />
              <div className="leading-none">
                <p className="font-heading text-3xl tracking-[0.08em] text-white">DARK FALCON</p>
                <p className="mt-1 text-[7px] font-semibold uppercase tracking-[0.42em] text-mist">
                  Premium Streetwear · Est. 2016
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-[11px] font-medium leading-relaxed text-mist">
              International premium streetwear forged in the after-dark. Designed in Porto,
              worn worldwide — numbered drops, heavyweight fabrics, zero compromise.
            </p>
            <div className="mt-6 space-y-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mist">
              <p className="flex items-center gap-2"><MapPin size={12} className="text-electric-bright" /> Rua do Falcon 16, Porto, PT</p>
              <a href="mailto:concierge@darkfalcon.com" className="flex items-center gap-2 transition-colors hover:text-white">
                <Mail size={12} className="text-electric-bright" /> concierge@darkfalcon.com
              </a>
            </div>
            {/* socials */}
            <div className="mt-6 flex gap-2">
              {[
                { glyph: <InstagramGlyph />, label: "Instagram", href: "https://www.instagram.com/darkfalcon" },
                { glyph: <XGlyph />, label: "X / Twitter", href: "https://www.x.com/darkfalcon" },
                { glyph: <YoutubeGlyph />, label: "YouTube", href: "https://www.youtube.com/@darkfalcon" },
                { glyph: <Globe size={17} strokeWidth={1.6} />, label: "DARKFALCON.COM", href: "https://www.darkfalcon.com" },
              ].map(({ glyph, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center border border-white/10 text-mist transition-all duration-300 hover:border-electric hover:bg-electric/10 hover:text-white"
                >
                  {glyph}
                </a>
              ))}
            </div>
          </div>

          {/* link columns */}
          <nav className="lg:col-span-2" aria-label="Shop">
            <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-ice">Shop</p>
            <ul className="mt-4 space-y-2.5">
              {shopLinks.map(({ label, action }) => (
                <li key={label}>
                  <button onClick={action} className="text-[11px] font-medium text-mist transition-colors hover:text-white">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Support">
            <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-ice">Support</p>
            <ul className="mt-4 space-y-2.5">
              {supportLinks.map((label) => (
                <li key={label}>
                  <button onClick={soon} className="text-[11px] font-medium text-mist transition-colors hover:text-white">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label="Company">
            <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-ice">Company</p>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((label) => (
                <li key={label}>
                  <button
                    onClick={label === "Our Story" ? () => scrollToId("about") : soon}
                    className="text-[11px] font-medium text-mist transition-colors hover:text-white"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/8 py-5 sm:flex-row">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-mist/80">
            © 2026 Dark Falcon Apparel Co. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[9px] font-semibold uppercase tracking-[0.2em] text-mist/80">
            {["Privacy", "Terms", "Accessibility"].map((l) => (
              <button key={l} onClick={soon} className="transition-colors hover:text-white">
                {l}
              </button>
            ))}
          </div>
          {/* payment badges */}
          <div className="flex items-center gap-1.5" aria-label="Accepted payment methods">
            {["VISA", "MASTERCARD", "AMEX", "PAYPAL", "APPLE PAY"].map((p) => (
              <span
                key={p}
                className="border border-white/12 bg-white/[0.03] px-2 py-1 text-[7px] font-bold tracking-[0.14em] text-mist"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* giant watermark */}
      <div aria-hidden="true" className="relative h-[13vw] select-none overflow-hidden sm:h-[11vw]">
        <p className="text-outline-faint absolute left-1/2 top-2 w-full -translate-x-1/2 text-center font-heading text-[16.5vw] leading-none tracking-[0.04em] sm:text-[13.5vw]">
          DARK FALCON
        </p>
      </div>
    </footer>
  );
}
