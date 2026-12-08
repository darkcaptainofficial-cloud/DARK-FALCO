"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Loader2, Lock } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Something went wrong");
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setError("Connection issue — try again.");
      setState("error");
    }
  };

  return (
    <section className="relative overflow-hidden border-t border-electric/20 bg-navy-850" aria-label="Join the Falcon Code newsletter">
      <div className="glow-line absolute inset-x-0 top-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-30px] top-1/2 hidden -translate-y-1/2 select-none font-heading text-[13rem] leading-none text-transparent lg:block"
        style={{ WebkitTextStroke: "1px rgba(15,107,255,0.14)" }}
      >
        10%
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-xl">
          <p className="text-[9px] font-bold uppercase tracking-[0.42em] text-electric-bright sm:text-[10px]">
            The Falcon Code
          </p>
          <h2 className="mt-3 font-heading text-5xl leading-[0.9] text-white sm:text-6xl">
            FIRST IN THE FLOCK.<br />
            <span className="text-electric-bright">10% OFF YOUR FIRST ORDER.</span>
          </h2>
          <p className="mt-4 max-w-md text-[11px] font-medium leading-relaxed text-mist">
            Early access to numbered drops, private restocks, archive sale invites and atelier
            notes from Porto. No noise — only the signal.
          </p>
        </div>

        <div className="w-full max-w-md">
          {state === "done" ? (
            <div className="border border-electric/40 bg-electric/10 p-6 text-center">
              <CheckCircle2 size={36} strokeWidth={1.5} className="mx-auto text-electric-bright" />
              <p className="mt-3 font-heading text-3xl text-white">WELCOME TO THE FLOCK</p>
              <p className="mt-1.5 text-[11px] font-medium text-ice/85">
                Your 10% code is en route to <span className="text-electric-bright">{email}</span>.
                Check your inbox — and watch the sky.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label htmlFor="falcon-newsletter" className="text-[9px] font-bold uppercase tracking-[0.3em] text-mist">
                Your email address
              </label>
              <div className="mt-2 flex h-14 border border-white/15 bg-navy-950 focus-within:border-electric">
                <input
                  id="falcon-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setState("idle");
                  }}
                  placeholder="you@afterdark.com"
                  className="h-full w-full bg-transparent px-4 text-sm font-medium text-ice placeholder:text-navy-600 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="flex h-full shrink-0 items-center gap-2 bg-electric px-5 text-[10px] font-bold uppercase tracking-[0.25em] text-white transition-colors hover:bg-electric-bright disabled:opacity-60"
                >
                  {state === "loading" ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <>
                      Sign Me Up <Send size={14} />
                    </>
                  )}
                </button>
              </div>
              {state === "error" && (
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-red-400">
                  {error}
                </p>
              )}
              <p className="mt-3 flex items-center gap-1.5 text-[8px] font-medium uppercase tracking-[0.18em] text-mist/70">
                <Lock size={10} /> No spam, ever. Unsubscribe anytime. Read the Privacy Policy.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
