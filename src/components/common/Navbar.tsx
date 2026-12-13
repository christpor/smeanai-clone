"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Languages, ArrowUpRight } from "lucide-react";
import { dict } from "@/data/locales";
import { stripLocale, withLocale } from "@/data/pages";
import type { Locale } from "@/types";

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const t = dict[locale];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const plain = stripLocale(pathname);
  const other = locale === "en" ? "/km" : "";
  const toggleHref = other === "/km" ? `/km${plain === "/" ? "/" : plain}` : plain;

  const links = [
    { label: t.nav.products, href: "/products/" },
    { label: t.nav.pricing, href: "/pricing/" },
    { label: t.nav.business, href: "/business/" },
    { label: t.nav.solutions, href: "/solutions/government/" },
    { label: t.nav.tutorials, href: "/tutorials/" },
  ];

  const isActive = (href: string) => {
    const p = withLocale(href, locale);
    return plain === href || pathname === p;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link href={withLocale("/", locale)} className="flex items-center gap-2.5">
          <Image
            src="/assets/images/brand/smean-mark.png"
            alt="Smean"
            width={30}
            height={30}
            className="h-7 w-7 rounded-md object-contain"
          />
          <span className="text-[17px] font-semibold tracking-tight">Smean</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={withLocale(l.href, locale)}
              className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                isActive(l.href)
                  ? "bg-ink/5 font-medium text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href={toggleHref}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-ink"
          >
            <Languages className="h-4 w-4" strokeWidth={1.6} />
            {t.language}
          </Link>
          <Link
            href={withLocale("/login/", locale)}
            className="rounded-full px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink/5"
          >
            {t.login}
          </Link>
          <Link
            href={withLocale("/signup/", locale)}
            className="inline-flex items-center gap-1 rounded-full bg-teal px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-teal/90"
          >
            {t.free}
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm lg:hidden"
          aria-label={t.menu}
        >
          <Menu className="h-4 w-4" strokeWidth={1.8} />
          {t.menu}
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-[60] lg:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink/25 transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          data-lenis-prevent
          className={`absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col overscroll-contain border-l border-line bg-cream p-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted">{t.menu}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-line p-2"
              aria-label={t.close}
            >
              <X className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={withLocale(l.href, locale)}
                className="rounded-2xl px-4 py-3 text-lg font-medium transition-colors hover:bg-ink/5"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-auto flex flex-col gap-3 border-t border-line pt-5">
            <Link href={toggleHref} className="inline-flex items-center gap-2 px-4 py-2 text-sm text-muted">
              <Languages className="h-4 w-4" strokeWidth={1.6} />
              {t.language}
            </Link>
            <Link
              href={withLocale("/login/", locale)}
              className="rounded-full border border-line px-4 py-3 text-center text-sm font-medium"
            >
              {t.login}
            </Link>
            <Link
              href={withLocale("/signup/", locale)}
              className="rounded-full bg-teal px-4 py-3 text-center text-sm font-medium text-white"
            >
              {t.free}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
