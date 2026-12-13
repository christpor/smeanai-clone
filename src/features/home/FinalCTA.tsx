import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Send } from "lucide-react";

const strip = [
  "/assets/images/cta/cta-student.webp",
  "/assets/images/cta/cta-headset.webp",
  "/assets/images/cta/cta-team.webp",
  "/assets/images/cta/cta-notes.webp",
];

export function FinalCTA() {
  return (
    <section className="overflow-hidden border-b border-line bg-cream-2/50 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="rounded-[2rem] border border-line bg-white/70 p-8 text-center sm:p-14">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Your first 15 minutes are on us
          </h2>
          <p className="mt-4 text-sm text-muted">No card. No timer</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/signup/"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-teal/90"
            >
              Start transcribing
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              href="/tutorials/"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-5 py-3 text-sm font-medium transition-colors hover:bg-white"
            >
              Watch the tutorials
            </Link>
            <a
              href="https://t.me/smean_ai"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              <Send className="h-4 w-4" strokeWidth={1.8} />
              Join us on Telegram
            </a>
          </div>
        </div>

        <div className="marquee-mask mt-10">
          <div className="flex w-max animate-marquee gap-4">
            {[...strip, ...strip, ...strip].map((src, i) => (
              <div
                key={i}
                className="relative h-28 w-44 shrink-0 overflow-hidden rounded-2xl border border-line bg-white/60"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
