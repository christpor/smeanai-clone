import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { dict } from "@/data/locales";
import { withLocale } from "@/data/pages";
import type { Locale } from "@/types";

export function Footer({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const product = [
    { label: "Smean Scribe", href: "/products/scribe/" },
    { label: "Smean Studio", href: "/products/studio/" },
    { label: "Smean Prism", href: "/products/prism/" },
    { label: t.allProducts, href: "/products/" },
    { label: t.nav.pricing, href: "/pricing/" },
  ];
  const company = [
    { label: "About", href: "/" },
    { label: "Contact", href: "/contact/" },
    { label: "Tutorials", href: "/tutorials/" },
    { label: "Blog", href: "https://blog.smean.ai", external: true },
  ];
  const legal = [
    { label: "Privacy", href: "/privacy-policy/" },
    { label: "Terms of Service", href: "/terms-of-service/" },
    { label: "Cookies", href: "/cookie-policy/" },
    { label: "EULA", href: "/eula/" },
  ];
  const social = [
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61577486514113",
    },
    { label: "Instagram", href: "https://www.instagram.com/smean.ai/" },
    { label: "LinkedIn", href: "https://linkedin.com/company/smean-ai" },
  ];

  return (
    <footer className="border-t border-line bg-cream-2/60">
      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-3xl font-semibold tracking-tight">{t.tagline}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-2 text-xs text-muted transition-colors hover:text-ink"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                </a>
              ))}
              <a
                href="mailto:info@smean.ai"
                className="rounded-full border border-line px-3 py-2 text-xs text-muted transition-colors hover:text-ink"
              >
                info@smean.ai
              </a>
            </div>
          </div>

          <FooterCol title={t.product} links={product} locale={locale} />
          <FooterCol title={t.company} links={company} locale={locale} />
          <FooterCol title={t.legal} links={legal} locale={locale} />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t.rights}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://play.google.com/store/apps/details?id=ai.smean.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              Get it on Google Play
              <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
            </a>
            <span className="text-muted/70">{t.unofficial}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
  locale,
}: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
  locale: Locale;
}) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => (
          <li key={l.href + l.label}>
            {l.external ? (
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ) : (
              <Link
                href={withLocale(l.href, locale)}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
