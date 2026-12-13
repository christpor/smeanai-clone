import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import { TUTORIAL_IDS } from "@/data/pages";
import { tutorialTitles } from "@/data/locales";

export function AllTutorials({ locale = "en" }: { locale?: "en" | "km" }) {
  return (
    <section className="mt-14 border-t border-line pt-10">
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        {locale === "km" ? "ការបង្រៀនទាំង ១០" : "All 10 lessons"}
      </h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {TUTORIAL_IDS.map((id, i) => (
          <Link
            key={id}
            href={locale === "km" ? `/km/tutorials/${id}/` : `/tutorials/${id}/`}
            className="group overflow-hidden rounded-2xl border border-line bg-white/70 transition-colors hover:border-teal/40"
          >
            <div className="relative aspect-video overflow-hidden bg-ink/5">
              <Image
                src={`/assets/images/tutorials/${id}.jpg`}
                alt={tutorialTitles[id]}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-cream">
                Part {i + 1}
              </span>
              <PlayCircle
                className="absolute bottom-3 right-3 h-7 w-7 text-white/90 drop-shadow"
                strokeWidth={1.6}
              />
            </div>
            <p className="p-4 text-sm font-medium leading-snug">{tutorialTitles[id]}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
