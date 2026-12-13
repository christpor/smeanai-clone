import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/data/home";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function SolutionsGrid() {
  return (
    <section className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Built for teams
            <span className="block text-teal">that work in Khmer</span>
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            The same engine serves a ministry meeting, a field interview and a
            call centre. Find the work that looks like yours
          </p>
        </Reveal>

        <Stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <StaggerItem key={s.key}>
              <Link
                href={s.href}
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-white/70 p-6 transition-colors hover:border-teal/40 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold">{s.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{s.desc}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
          <StaggerItem>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-line bg-cream-2/60 p-6">
              <p className="text-sm font-semibold">Not sure where you fit?</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Talk to us and we will point you at the right setup for your team.
              </p>
              <Link
                href="/contact/"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-teal hover:underline"
              >
                Contact
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </div>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
