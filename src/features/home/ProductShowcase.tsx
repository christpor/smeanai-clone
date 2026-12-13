"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { products } from "@/data/home";

export function ProductShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });

  useEffect(() => {
    if (!inView || paused) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % products.length);
    }, 6500);
    return () => clearInterval(id);
  }, [inView, paused]);

  const p = products[active];

  return (
    <section
      ref={ref}
      className="border-b border-line py-16 sm:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            More than a note taker
            <span className="block text-teal">One Khmer engine, six jobs</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Smean hears Khmer the way it is spoken, then turns it into notes,
            captions, voices, subtitles and data your product can use
          </p>
        </div>

        <div className="mt-10 grid gap-6 rounded-[1.8rem] border border-line bg-white/70 p-5 sm:p-7 lg:grid-cols-[1fr_340px]">
          <div className="order-2 min-h-[320px] lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={p.key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal">
                  {p.name}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                  {p.desc}
                </p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {p.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" strokeWidth={2.2} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <p className="text-xs text-muted">
                    <span className="font-semibold text-ink">Who it&apos;s for.</span>{" "}
                    {p.audience}
                  </p>
                  <Link
                    href={p.href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-cream transition-colors hover:bg-ink-2"
                  >
                    Learn more
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-1 flex flex-col gap-1.5 lg:order-2">
            {products.map((item, i) => {
              const isActive = i === active;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`group relative overflow-hidden rounded-xl border px-4 py-3 text-left transition-colors ${
                    isActive
                      ? "border-teal/30 bg-teal-soft"
                      : "border-transparent hover:border-line hover:bg-white"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="text-sm font-medium">{item.name}</span>
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        isActive ? "text-teal" : "text-muted"
                      }`}
                    >
                      {item.index}
                    </span>
                  </span>
                  <span
                    className={`mt-1 block text-xs ${
                      isActive ? "text-ink-2" : "text-muted"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className="mt-2 block h-1 w-full overflow-hidden rounded-full bg-ink/10">
                    <motion.span
                      className="block h-full rounded-full bg-teal"
                      initial={false}
                      animate={{ width: isActive ? "100%" : "0%" }}
                      transition={{ duration: isActive && !paused ? 6.4 : 0.3, ease: "linear" }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
