import { Quote } from "lucide-react";
import { testimonials } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            We built it for Cambodia
            <span className="block text-teal">Cambodia uses it every day</span>
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
            A ministry, a research centre and a data company — the people whose
            meetings run in Khmer, in their own words
          </p>
        </Reveal>

        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2">
          {testimonials.map((t, i) => (
            <figure
              key={i}
              className="flex w-[86%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-line bg-white/70 p-6 sm:w-[48%] lg:w-[31%]"
            >
              <Quote className="h-7 w-7 text-teal/50" strokeWidth={1.6} />
              <blockquote className="mt-4 text-[15px] leading-relaxed text-ink-2">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4 text-sm">
                <span className="font-semibold">{t.role}</span>
                <span className="mt-0.5 block text-xs text-muted">{t.org}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted">
          Testimonial portraits and personal names are intentionally not
          redistributed in this unofficial clone.
        </p>
      </div>
    </section>
  );
}
