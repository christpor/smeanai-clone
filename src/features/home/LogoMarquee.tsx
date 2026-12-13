import { partners } from "@/data/home";

export function LogoMarquee() {
  const row = [...partners, ...partners];
  const row2 = [...partners.slice().reverse(), ...partners.slice().reverse()];
  return (
    <section className="border-b border-line bg-cream-2/40 py-10">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Trusted by teams at
        </p>
        <div className="marquee-mask mt-6 space-y-3">
          <div className="flex w-max animate-marquee gap-3">
            {row.map((name, i) => (
              <span
                key={`a${i}`}
                className="inline-flex shrink-0 items-center rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-medium text-ink-2"
              >
                {name}
              </span>
            ))}
          </div>
          <div className="flex w-max animate-marquee-rev gap-3">
            {row2.map((name, i) => (
              <span
                key={`b${i}`}
                className="inline-flex shrink-0 items-center rounded-full border border-line bg-white/50 px-4 py-2 text-sm font-medium text-muted"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
