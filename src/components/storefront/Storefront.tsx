"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ArrowUp } from "lucide-react";
import { StorefrontProvider, useStorefront } from "./StorefrontContext";
import Navbar from "./Navbar";
import Hero from "./Hero";
import DropCarousel from "./DropCarousel";
import ShopSection from "./ShopSection";
import AboutSection from "./AboutSection";
import Newsletter from "./Newsletter";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";
import QuickView from "./QuickView";
import type { ProductDTO } from "@/lib/types";

function Toast() {
  const { toast } = useStorefront();
  return (
    <AnimatePresence>
      {toast && (
        <motion.button
          key={toast.id}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8 }}
          className="fixed bottom-6 left-1/2 z-[95] flex w-max max-w-[92vw] -translate-x-1/2 items-center gap-2.5 border border-electric/40 bg-navy-950/95 py-3 pl-4 pr-6 text-[10px] font-bold uppercase tracking-[0.22em] text-ice shadow-[0_8px_40px_rgba(0,0,0,0.55),0_0_24px_rgba(15,107,255,0.25)] backdrop-blur-xl"
          role="status"
        >
          <CheckCircle2 size={16} className="shrink-0 text-electric-bright" />
          <span className="truncate">{toast.text}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-5 z-[90] grid h-13 w-13 place-items-center border border-white/12 bg-navy-950/90 p-4 text-ice shadow-xl backdrop-blur-xl transition-colors hover:border-electric hover:text-white"
        >
          <ArrowUp size={19} strokeWidth={1.75} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function Storefront({ products }: { products: ProductDTO[] }) {
  return (
    <StorefrontProvider products={products}>
      <Navbar />
      <main>
        <Hero />
        <DropCarousel />
        <ShopSection />
        <AboutSection />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
      <QuickView />
      <Toast />
      <BackToTop />
    </StorefrontProvider>
  );
}
