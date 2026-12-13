import Image from "next/image";
import { Plus } from "lucide-react";
import { faqs } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

export function FAQ() {
  return (
    <section id="faq" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="lg:sticky lg:top-24">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Questions
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              The things people ask before their first upload.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-white/60">
              <Image
                src="/assets/images/help/faq-support.webp"
                alt="Smean support"
                width={420}
                height={280}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div className="divide-y divide-line rounded-2xl border border-line bg-white/60">
          {faqs.map((f, i) => (
            <details key={i} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-[15px] font-medium">
                {f.q}
                <Plus
                  className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
                  strokeWidth={2}
                />
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
