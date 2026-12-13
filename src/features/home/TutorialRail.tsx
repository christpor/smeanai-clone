import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import { featuredTutorials } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

export function TutorialRail() {
  return (
    <section className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Learn Smean
                <span className="block text-teal">in eight short lessons</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                Watch how people record, transcribe, summarise and share - then
                do it yourself
              </p>
            </div>
            <Link
              href="/tutorials/"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-medium transition-colors hover:bg-white"
            >
              All tutorials
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTutorials.map((t) => (
            <Link
              key={t.id}
              href={`/tutorials/${t.id}/`}
              className="group overflow-hidden rounded-2xl border border-line bg-white/70 transition-colors hover:border-teal/40"
            >
              <div className="relative aspect-video overflow-hidden bg-ink/5">
                <Image
                  src={`/assets/images/tutorials/${t.id}.jpg`}
                  alt={t.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-cream">
                  {t.part}
                </span>
                <PlayCircle
                  className="absolute bottom-3 right-3 h-8 w-8 text-white/90 drop-shadow"
                  strokeWidth={1.6}
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">
                  {t.part}
                </p>
                <h3 className="mt-2 text-base font-semibold leading-snug tracking-tight">
                  {t.title}
                </h3>
                <p className="mt-3 text-xs text-muted">Smean AI · Tutorial</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
