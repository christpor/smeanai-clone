import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { plans } from "@/data/home";
import { Reveal } from "@/components/ui/Reveal";

export function PricingCards({ heading = true }: { heading?: boolean }) {
  return (
    <section className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {heading && (
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Pay for minutes
              <span className="block text-teal">Never expires</span>
            </h2>
          </Reveal>
        )}

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-6 ${
                plan.recommended
                  ? "border-teal/40 bg-teal-soft/60 shadow-[0_20px_60px_-40px_rgba(15,118,110,0.6)]"
                  : "border-line bg-white/70"
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-5 inline-flex items-center gap-1 rounded-full bg-teal px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                  <Sparkles className="h-3 w-3" strokeWidth={2} />
                  Recommended
                </span>
              )}
              <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
              <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-muted">
                {plan.tagline}
              </p>
              <p className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
              </p>
              <p className="mt-1 text-xs text-muted">{plan.period}</p>

              <div className="mt-5 rounded-xl border border-line bg-cream/60 p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                  Overview
                </p>
                <ul className="mt-2 space-y-1">
                  {plan.overview.map((o) => (
                    <li key={o} className="text-xs text-ink-2">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              <ul className="mt-4 flex-1 space-y-2">
                {plan.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs leading-relaxed">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" strokeWidth={2.4} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/signup/"
                className={`mt-6 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                  plan.recommended
                    ? "bg-teal text-white hover:bg-teal/90"
                    : "bg-ink text-cream hover:bg-ink-2"
                }`}
              >
                Choose {plan.name}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <p>Pay with ABA KHQR</p>
          <Link href="/pricing/" className="font-medium text-teal hover:underline">
            Compare all plans
          </Link>
        </div>
      </div>
    </section>
  );
}
