import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getPage, withLocale } from "@/data/pages";
import { dict } from "@/data/locales";
import type { Block, Locale } from "@/types";

const CHROME = new Set([
  "Back to home",
  "All products",
  "Privacy",
  "Terms of Service",
  "Cookies",
  "EULA",
  "Get it onGoogle Play",
  "Get it on",
  "Google Play",
  "© 2026 Smean — All rights reserved",
  "English",
  "ភាសាខ្មែរ",
]);

type Chunk =
  | { type: "h2" | "h3" | "h1" | "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "link"; text: string };

function cleanLi(text: string, heading: string): string {
  if (heading && text.startsWith(heading)) {
    return text.slice(heading.length).trim();
  }
  return text;
}

function toChunks(blocks: Block[]): Chunk[] {
  const chunks: Chunk[] = [];
  let list: string[] = [];
  let lastHeading = "";
  const flush = () => {
    if (list.length) {
      chunks.push({ type: "ul", items: list });
      list = [];
    }
  };
  for (const b of blocks) {
    const text = b.text.trim();
    if (!text || CHROME.has(text)) continue;
    if (b.tag === "li") {
      list.push(cleanLi(text, lastHeading));
      continue;
    }
    flush();
    if (b.tag === "h2") {
      lastHeading = text;
      chunks.push({ type: "h2", text });
    } else if (b.tag === "h3") {
      lastHeading = text;
      chunks.push({ type: "h3", text });
    } else if (b.tag === "h1") {
      chunks.push({ type: "h1", text });
    } else if (b.tag === "a" || b.tag === "button") {
      chunks.push({ type: "link", text });
    } else {
      chunks.push({ type: "p", text });
    }
  }
  flush();
  return chunks;
}

function hrefFor(text: string, locale: Locale): string | null {
  const t = text.toLowerCase();
  if (/talk to us|contact|sales/.test(t)) return withLocale("/contact/", locale);
  if (/all tutorials|tutorials/.test(t)) return withLocale("/tutorials/", locale);
  if (/start transcrib|try free|sign ?up|get started|start free/.test(t))
    return withLocale("/signup/", locale);
  if (/log ?in|login/.test(t)) return withLocale("/login/", locale);
  if (/playground/.test(t)) return withLocale("/playground/get_started/", locale);
  if (/all products/.test(t)) return withLocale("/products/", locale);
  if (/pricing|compare all plans/.test(t)) return withLocale("/pricing/", locale);
  return null;
}

function productHref(text: string, locale: Locale): string | null {
  const t = text.toLowerCase();
  const map: Record<string, string> = {
    scribe: "/products/scribe/",
    halo: "/products/halo/",
    speak: "/products/speak/",
    studio: "/products/studio/",
    prism: "/products/prism/",
  };
  for (const k of Object.keys(map)) {
    if (t.includes(k)) return withLocale(map[k], locale);
  }
  return null;
}

export function ContentPage({
  route,
  locale,
  children,
}: {
  route: string;
  locale: Locale;
  children?: React.ReactNode;
}) {
  const page = getPage(route);
  if (!page) notFound();

  const blocks = page.blocks;
  const h1Index = blocks.findIndex((b) => b.tag === "h1");
  const h1 =
    h1Index >= 0 ? blocks[h1Index].text : page.title || route;
  const eyebrow =
    h1Index > 0
      ? [...blocks.slice(0, h1Index)].reverse().find((b) => b.tag === "p")?.text
      : undefined;
  const after = blocks.slice(h1Index + 1);
  const subIndex = after.findIndex((b) => b.tag === "p");
  const subtitle = subIndex >= 0 ? after[subIndex].text : undefined;
  const ctaBlock = after.find((b) => b.tag === "a" || b.tag === "button");
  const ctaHref = ctaBlock ? hrefFor(ctaBlock.text, locale) : null;

  const bodyBlocks = after.filter((b, i) => i !== subIndex && b !== ctaBlock);
  const relatedIndex = bodyBlocks.findIndex(
    (b) => b.tag === "h2" && /more from smean/i.test(b.text),
  );
  const mainBlocks = relatedIndex >= 0 ? bodyBlocks.slice(0, relatedIndex) : bodyBlocks;
  const related = relatedIndex >= 0 ? bodyBlocks.slice(relatedIndex + 1) : [];
  const chunks = toChunks(mainBlocks);

  return (
    <article lang={locale === "km" ? "km" : "en"} className={locale === "km" ? "font-khmer" : ""}>
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_-20%,#e6f2ef_0%,transparent_55%)]"
        />
        <div className="mx-auto w-full max-w-4xl px-5 pb-14 pt-14 sm:px-8 sm:pb-20 sm:pt-20">
          <Link
            href={withLocale("/", locale)}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
          >
            <ArrowRight className="h-3.5 w-3.5 rotate-180" strokeWidth={2} />
            {dict[locale].backHome}
          </Link>
          {eyebrow && (
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            {h1}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{subtitle}</p>
          )}
          {ctaBlock && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {ctaHref ? (
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal/90"
                >
                  {ctaBlock.text}
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-5 py-2.5 text-sm font-medium">
                  {ctaBlock.text}
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8">
        <div className="space-y-6">
          {chunks.map((c, i) => (
            <ChunkView key={i} chunk={c} locale={locale} />
          ))}
        </div>

        {children}

        {related.length > 0 && <RelatedProducts blocks={related} locale={locale} />}
      </div>
    </article>
  );
}

function ChunkView({ chunk, locale }: { chunk: Chunk; locale: Locale }) {
  if (chunk.type === "h1") {
    return (
      <h2 className="pt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
        {chunk.text}
      </h2>
    );
  }
  if (chunk.type === "h2") {
    return (
      <h2 className="pt-8 text-2xl font-semibold tracking-tight sm:text-3xl">
        {chunk.text}
      </h2>
    );
  }
  if (chunk.type === "h3") {
    return (
      <h3 className="pt-4 text-lg font-semibold tracking-tight sm:text-xl">
        {chunk.text}
      </h3>
    );
  }
  if (chunk.type === "ul") {
    return (
      <ul className="grid gap-2 sm:grid-cols-2">
        {chunk.items.map((it, i) => (
          <li
            key={i}
            className="flex gap-2.5 rounded-xl border border-line bg-white/60 px-4 py-3 text-sm leading-relaxed"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (chunk.type === "link") {
    const href = hrefFor(chunk.text, locale);
    if (href) {
      return (
        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-teal hover:underline"
        >
          {chunk.text}
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
        </Link>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/70 px-3.5 py-1.5 text-sm text-muted">
        {chunk.text}
      </span>
    );
  }
  return <p className="max-w-3xl text-[15px] leading-relaxed text-muted">{chunk.text}</p>;
}

function RelatedProducts({ blocks, locale }: { blocks: Block[]; locale: Locale }) {
  const links = blocks.filter((b) => b.tag === "a");
  if (!links.length) return null;
  return (
    <section className="mt-16 border-t border-line pt-8">
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
        {dict[locale].product}
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {links.map((b, i) => {
          const href = productHref(b.text, locale);
          const label = b.text.replace(/(Live captions|A natural|Khmer subtitles|One voice).*$/i, "").trim() || b.text;
          return href ? (
            <Link
              key={i}
              href={href}
              className="group flex items-center justify-between rounded-2xl border border-line bg-white/70 px-5 py-4 transition-colors hover:border-teal/40"
            >
              <span className="text-sm font-medium">{label}</span>
              <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
          ) : (
            <div key={i} className="rounded-2xl border border-line bg-white/50 px-5 py-4 text-sm text-muted">
              {b.text}
            </div>
          );
        })}
      </div>
    </section>
  );
}
