"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, ShieldCheck } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0.55]);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_20%_-10%,#e6f2ef_0%,transparent_50%),radial-gradient(80%_60%_at_100%_0%,#f3efe4_0%,transparent_45%)]"
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div style={{ opacity: fade }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-xs font-medium text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-teal" strokeWidth={1.8} />
            Khmer + English
          </span>
          <h1 className="mt-6 max-w-xl text-[2.7rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl">
            A note-taking assistant for every meeting
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
            Record a meeting, class, or interview. Read it back as notes, in Khmer
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal/90"
            >
              <Play className="h-4 w-4" strokeWidth={2} />
              Watch the demo
            </a>
            <Link
              href="/login/"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/70 px-5 py-3 text-sm font-medium transition-colors hover:bg-white"
            >
              Log in
            </Link>
            <Link
              href="/signup/"
              className="inline-flex items-center gap-1 px-1.5 py-3 text-sm font-medium text-teal hover:underline"
            >
              Try free
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </motion.div>

        <motion.div style={{ y: mediaY }} className="relative">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-teal/10 blur-2xl" />
          <div
            id="demo"
            className="overflow-hidden rounded-[1.6rem] border border-line bg-ink/5 shadow-[0_30px_80px_-40px_rgba(12,13,12,0.5)]"
          >
            <video
              className="aspect-[16/10] w-full object-cover"
              poster="/assets/images/hero/smean-demo.jpg"
              controls
              preload="none"
              playsInline
            >
              <source src="https://www.smean.ai/video/smean-demo.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-2xl border border-line bg-white/70 px-4 py-3 text-xs text-muted">
            <span>Watch the demo</span>
            <span className="inline-flex items-center gap-1.5">
              <Image
                src="/assets/images/brand/smean-mark.png"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 rounded"
              />
              Smean AI
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
