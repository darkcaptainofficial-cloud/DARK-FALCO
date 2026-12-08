"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Minus,
  Plus,
  Trash2,
  Lock,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  Truck,
  Tag,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import FalconMark from "./FalconMark";
import { useStorefront } from "./StorefrontContext";
import { formatPrice, PROMO_CODES, SHIPPING_FLAT_CENTS, colorHex } from "@/lib/format";

type Step = "cart" | "checkout" | "success";

const COUNTRIES = [
  "Portugal", "United States", "United Kingdom", "Germany", "France", "Spain", "Italy",
  "Netherlands", "Belgium", "Ireland", "Canada", "Australia", "Japan", "Brazil", "United Arab Emirates",
  "Poland", "Sweden", "Austria", "Switzerland", "Mexico", "Other",
];

const inputClass =
  "h-12 w-full border border-white/12 bg-navy-950 px-4 text-[12px] font-medium text-ice placeholder:text-mist/50 transition-colors focus:border-electric focus:outline-none";

export default function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    items,
    count,
    subtotalCents,
    freeShippingThresholdCents,
    updateQty,
    removeItem,
    refreshCart,
    scrollToId,
    setActiveTab,
  } = useStorefront();

  const [step, setStep] = useState<Step>("cart");
  const [promo, setPromo] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  const [placing, setPlacing] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [orderTotal, setOrderTotal] = useState(0);
  const [emailEcho, setEmailEcho] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    country: "Portugal",
  });

  // body scroll lock
  useEffect(() => {
    if (!cartOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [cartOpen, closeCart]);

  // reset flow shortly after closing success screen
  useEffect(() => {
    if (!cartOpen && step === "success") {
      const t = setTimeout(() => {
        setStep("cart");
        setAppliedPromo(null);
        setPromo("");
      }, 400);
      return () => clearTimeout(t);
    }
  }, [cartOpen, step]);

  const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] ?? 0 : 0;
  const discountCents = Math.round(subtotalCents * discountRate);
  const freeShipping = subtotalCents - discountCents >= freeShippingThresholdCents;
  const shippingCents = count === 0 ? 0 : freeShipping ? 0 : SHIPPING_FLAT_CENTS;
  const totalCents = subtotalCents - discountCents + shippingCents;
  const shippingProgress = Math.min(100, (subtotalCents / freeShippingThresholdCents) * 100);
  const awayFromFree = Math.max(0, freeShippingThresholdCents - subtotalCents);

  const applyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError("");
    } else {
      setPromoError("That code doesn't exist — try FALCON10");
    }
  };

  const placeOrder = async (e: FormEvent) => {
    e.preventDefault();
    setPlacing(true);
    setCheckoutError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, promoCode: appliedPromo ?? "" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCheckoutError(data?.error ?? "Checkout failed — please try again.");
        setPlacing(false);
        return;
      }
      setOrderNumber(data.orderNumber);
      setOrderTotal(data.totalCents);
      setEmailEcho(data.email);
      await refreshCart();
      setStep("success");
    } catch {
      setCheckoutError("Connection issue — your card was not charged. Try again.");
    } finally {
      setPlacing(false);
    }
  };

  const field =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const shopNow = () => {
    closeCart();
    setActiveTab("all");
    setTimeout(() => scrollToId("shop"), 150);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* backdrop */}
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-[80] bg-navy-950/70 backdrop-blur-sm"
          />

          {/* panel */}
          <motion.aside
            key="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="fixed inset-y-0 right-0 z-[85] flex h-[100svh] w-full max-w-md flex-col border-l border-white/10 bg-navy-900"
          >
            {/* header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/8 px-5 sm:h-[72px] sm:px-6">
              <div className="flex items-center gap-3">
                <p className="font-heading text-3xl tracking-[0.06em] text-white">YOUR BAG</p>
                {count > 0 && (
                  <span className="grid h-6 min-w-6 place-items-center bg-electric px-1.5 text-[10px] font-bold text-white">
                    {count}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="grid h-11 w-11 place-items-center text-mist transition-colors hover:text-white"
                aria-label="Close bag"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>

            {/* ══════ STEP: CART ══════ */}
            {step === "cart" && (
              <>
                {/* free shipping progress */}
                {count > 0 && (
                  <div className="shrink-0 border-b border-white/8 bg-navy-850/60 px-5 py-3 sm:px-6">
                    <div className="flex items-center justify-between gap-3 text-[9px] font-bold uppercase tracking-[0.2em]">
                      <span className="flex items-center gap-2 text-ice">
                        <Truck size={13} className="text-electric-bright" />
                        {freeShipping ? (
                          <span className="text-electric-bright">Free express shipping unlocked</span>
                        ) : (
                          <>You're {formatPrice(awayFromFree)} away from free express</>
                        )}
                      </span>
                      <span className="text-mist">$150</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden bg-white/8">
                      <div
                        className="h-full bg-gradient-to-r from-electric-dim via-electric to-electric-bright transition-all duration-700 ease-out"
                        style={{ width: `${shippingProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* lines */}
                <div className="scrollbar-none flex-1 overflow-y-auto px-5 py-4 sm:px-6">
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center gap-5 text-center">
                      <FalconMark className="h-24 w-24 opacity-25" />
                      <div>
                        <p className="font-heading text-4xl text-white">THE BAG IS EMPTY</p>
                        <p className="mt-2 max-w-[260px] text-[11px] font-medium leading-relaxed text-mist">
                          Every falcon needs a wingspan. Start with the Stormfront collection.
                        </p>
                      </div>
                      <button
                        onClick={shopNow}
                        className="group inline-flex h-12 items-center gap-2 bg-electric px-6 text-[10px] font-bold uppercase tracking-[0.28em] text-white transition-colors hover:bg-electric-bright"
                      >
                        Shop The Drop
                        <ChevronRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-white/6">
                      {items.map((line) => (
                        <li key={line.id} className="flex gap-4 py-4">
                          <div className="h-28 w-[5.5rem] shrink-0 overflow-hidden border border-white/8 bg-navy-850">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={line.product.image}
                              alt={line.product.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-[7px] font-bold uppercase tracking-[0.3em] text-electric-bright">
                                  {line.product.line}
                                </p>
                                <p className="mt-0.5 text-[12px] font-semibold leading-snug text-ice">
                                  {line.product.name}
                                </p>
                                <p className="mt-1.5 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-mist">
                                  <span className="inline-block h-3 w-3 rounded-full border border-white/25 align-middle" style={{ backgroundColor: colorHex(line.color) }} />
                                  {line.color} · Size {line.size}
                                </p>
                              </div>
                              <button
                                onClick={() => removeItem(line.id)}
                                className="grid h-9 w-9 shrink-0 place-items-center text-mist transition-colors hover:text-red-400"
                                aria-label={`Remove ${line.product.name}`}
                              >
                                <Trash2 size={16} strokeWidth={1.5} />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-2.5">
                              {/* qty stepper */}
                              <div className="flex h-9 items-stretch border border-white/12">
                                <button
                                  onClick={() => updateQty(line.id, line.qty - 1)}
                                  className="grid w-9 place-items-center text-ice transition-colors hover:bg-white/5 hover:text-white"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus size={13} />
                                </button>
                                <span className="grid w-9 place-items-center border-x border-white/12 text-[11px] font-bold text-white">
                                  {line.qty}
                                </span>
                                <button
                                  onClick={() => updateQty(line.id, line.qty + 1)}
                                  className="grid w-9 place-items-center text-ice transition-colors hover:bg-white/5 hover:text-white"
                                  aria-label="Increase quantity"
                                >
                                  <Plus size={13} />
                                </button>
                              </div>
                              <p className="font-heading text-xl leading-none text-white">
                                {formatPrice(line.product.priceCents * line.qty)}
                              </p>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* footer: promo + totals + CTA */}
                {items.length > 0 && (
                  <div className="shrink-0 border-t border-white/8 bg-navy-850/70 px-5 py-4 sm:px-6">
                    {/* promo */}
                    {appliedPromo ? (
                      <div className="mb-3 flex items-center justify-between border border-electric/40 bg-electric/10 px-3 py-2">
                        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-electric-bright">
                          <Tag size={13} /> {appliedPromo} — {Math.round(discountRate * 100)}% OFF
                        </span>
                        <button onClick={() => setAppliedPromo(null)} className="text-mist transition-colors hover:text-white" aria-label="Remove promo">
                          <X size={15} />
                        </button>
                      </div>
                    ) : (
                      <div className="mb-3">
                        <div className="flex h-11 border border-white/12">
                          <input
                            value={promo}
                            onChange={(e) => {
                              setPromo(e.target.value.toUpperCase());
                              setPromoError("");
                            }}
                            onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                            placeholder="PROMO CODE — TRY FALCON10"
                            aria-label="Promo code"
                            className="h-full w-full bg-transparent px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-ice placeholder:text-mist/50 focus:outline-none"
                          />
                          <button
                            onClick={applyPromo}
                            className="h-full shrink-0 border-l border-white/12 px-4 text-[9px] font-bold uppercase tracking-[0.25em] text-electric-bright transition-colors hover:bg-electric hover:text-white"
                          >
                            Apply
                          </button>
                        </div>
                        {promoError && (
                          <p className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-red-400">
                            {promoError}
                          </p>
                        )}
                      </div>
                    )}

                    {/* totals */}
                    <div className="space-y-1.5 text-[11px] font-medium text-mist">
                      <div className="flex justify-between"><span>Subtotal</span><span className="text-ice">{formatPrice(subtotalCents)}</span></div>
                      {discountCents > 0 && (
                        <div className="flex justify-between text-electric-bright"><span>Discount ({appliedPromo})</span><span>−{formatPrice(discountCents)}</span></div>
                      )}
                      <div className="flex justify-between"><span>Shipping — Express</span><span className={freeShipping ? "font-bold text-electric-bright" : "text-ice"}>{freeShipping ? "FREE" : formatPrice(shippingCents)}</span></div>
                    </div>
                    <div className="mt-3 flex items-baseline justify-between border-t border-white/10 pt-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-mist">Total</span>
                      <span className="font-heading text-4xl leading-none text-white">{formatPrice(totalCents)}</span>
                    </div>

                    <button
                      onClick={() => setStep("checkout")}
                      className="group mt-4 flex h-14 w-full items-center justify-center gap-3 bg-electric text-[11px] font-bold uppercase tracking-[0.28em] text-white shadow-[0_0_32px_rgba(15,107,255,0.4)] transition-all hover:bg-electric-bright"
                    >
                      <Lock size={15} strokeWidth={2.25} />
                      Secure Checkout
                      <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className="mt-2 flex items-center justify-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.24em] text-mist/60">
                      <ShieldCheck size={10} /> 256-bit SSL · Falcon buyer protection
                    </p>
                  </div>
                )}
              </>
            )}

            {/* ══════ STEP: CHECKOUT ══════ */}
            {step === "checkout" && (
              <form onSubmit={placeOrder} className="flex flex-1 flex-col overflow-hidden">
                <div className="scrollbar-none flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                  <button
                    type="button"
                    onClick={() => setStep("cart")}
                    className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.28em] text-mist transition-colors hover:text-white"
                  >
                    <ArrowLeft size={13} /> Back to bag
                  </button>
                  <p className="mt-4 font-heading text-3xl text-white">EXPRESS CHECKOUT</p>
                  <p className="mt-1 text-[10px] font-medium text-mist">
                    No account needed. Your order is reserved for 30 minutes.
                  </p>

                  <div className="mt-5 space-y-3">
                    <div>
                      <label htmlFor="co-name" className="mb-1.5 block text-[8px] font-bold uppercase tracking-[0.28em] text-mist">Full Name</label>
                      <input id="co-name" required minLength={2} value={form.fullName} onChange={field("fullName")} placeholder="Alex Falcon" className={inputClass} autoComplete="name" />
                    </div>
                    <div>
                      <label htmlFor="co-email" className="mb-1.5 block text-[8px] font-bold uppercase tracking-[0.28em] text-mist">Email</label>
                      <input id="co-email" required type="email" value={form.email} onChange={field("email")} placeholder="you@afterdark.com" className={inputClass} autoComplete="email" />
                    </div>
                    <div>
                      <label htmlFor="co-address" className="mb-1.5 block text-[8px] font-bold uppercase tracking-[0.28em] text-mist">Address</label>
                      <input id="co-address" required minLength={4} value={form.address} onChange={field("address")} placeholder="Rua do Falcon 16, 2º" className={inputClass} autoComplete="street-address" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="co-city" className="mb-1.5 block text-[8px] font-bold uppercase tracking-[0.28em] text-mist">City</label>
                        <input id="co-city" required value={form.city} onChange={field("city")} placeholder="Porto" className={inputClass} autoComplete="address-level2" />
                      </div>
                      <div>
                        <label htmlFor="co-country" className="mb-1.5 block text-[8px] font-bold uppercase tracking-[0.28em] text-mist">Country</label>
                        <select id="co-country" value={form.country} onChange={field("country")} className={inputClass}>
                          {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* payment placeholder */}
                    <div className="border border-white/12 bg-navy-950 p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[8px] font-bold uppercase tracking-[0.28em] text-mist">Payment — On Delivery (COD)</p>
                        <span className="bg-emerald-400/15 px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-emerald-400">No prepay</span>
                      </div>
                      <p className="mt-2 text-[10px] leading-relaxed text-mist">
                        Review your order now — pay cash or card when the courier arrives. No card details required.
                      </p>
                    </div>

                    {checkoutError && (
                      <p className="border border-red-500/30 bg-red-500/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-red-400">
                        {checkoutError}
                      </p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 border-t border-white/8 bg-navy-850/70 px-5 py-4 sm:px-6">
                  <div className="flex items-baseline justify-between text-[10px] font-medium text-mist">
                    <span>{count} {count === 1 ? "item" : "items"}{appliedPromo ? ` · ${appliedPromo} applied` : ""}</span>
                    <span>{freeShipping ? "FREE express shipping" : `+ ${formatPrice(SHIPPING_FLAT_CENTS)} express`}</span>
                  </div>
                  <button
                    type="submit"
                    disabled={placing}
                    className="mt-3 flex h-14 w-full items-center justify-center gap-3 bg-electric text-[11px] font-bold uppercase tracking-[0.26em] text-white transition-all hover:bg-electric-bright disabled:opacity-60"
                  >
                    {placing ? (
                      <><Loader2 size={17} className="animate-spin" /> Placing your order…</>
                    ) : (
                      <>Place Order — {formatPrice(totalCents)}</>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* ══════ STEP: SUCCESS ══════ */}
            {step === "success" && (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 overflow-y-auto px-6 py-10 text-center">
                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 220, damping: 15 }}
                >
                  <CheckCircle2 size={84} strokeWidth={1.1} className="text-electric-bright" />
                </motion.div>
                <div>
                  <p className="font-heading text-5xl leading-[0.9] text-white">WELCOME<br />TO THE FLOCK</p>
                  <p className="mt-3 text-[11px] font-medium leading-relaxed text-mist">
                    Your order is locked in. A confirmation is soaring toward{" "}
                    <span className="text-ice">{emailEcho}</span>.
                  </p>
                </div>
                <div className="w-full max-w-[280px] border border-electric/30 bg-electric/5 px-5 py-4">
                  <p className="text-[8px] font-bold uppercase tracking-[0.4em] text-electric-bright">Order Number</p>
                  <p className="mt-1.5 font-mono text-lg font-bold tracking-[0.12em] text-white">{orderNumber}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] font-semibold text-mist">
                    <span>Total charged on delivery</span>
                    <span className="font-heading text-xl text-white">{formatPrice(orderTotal)}</span>
                  </div>
                </div>
                <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.25em] text-mist">
                  <Truck size={13} className="text-electric-bright" /> Express dispatch in 24–48H
                </p>
                <button
                  onClick={closeCart}
                  className="mt-2 inline-flex h-12 items-center gap-2 border border-white/15 px-8 text-[10px] font-bold uppercase tracking-[0.28em] text-ice transition-all hover:border-electric hover:text-white"
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
