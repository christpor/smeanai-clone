import raw from "./pages.json";
import type { Locale, PageData } from "@/types";

const pages = raw as unknown as Record<string, PageData>;

export const PRODUCT_SLUGS = ["scribe", "halo", "speak", "studio", "prism"] as const;

export const SOLUTION_SLUGS = ["government", "ngo", "education", "media"] as const;

export const TUTORIAL_IDS = [
  "9kTm7_NuB2U",
  "VWNfMms9pvs",
  "m2v05EPKQPo",
  "5FNWaboJCSA",
  "BPuppFBpCV0",
  "FSgKYj-dRNQ",
  "JZj8giS5sko",
  "MMHzCx3EVY0",
  "RavscMv9AwA",
  "UH5vjBc1_ks",
] as const;

export const EN_ROUTES = [
  "/",
  "/products/",
  "/pricing/",
  "/business/",
  "/solutions/government/",
  "/solutions/ngo/",
  "/solutions/education/",
  "/solutions/media/",
  "/tutorials/",
  "/contact/",
  "/help-center/",
  "/documentation/",
  "/privacy-policy/",
  "/terms-of-service/",
  "/cookie-policy/",
  "/eula/",
] as const;

export function normalizeRoute(route: string): string {
  let r = route.startsWith("/") ? route : `/${route}`;
  if (!r.endsWith("/")) r += "/";
  return r;
}

export function getPage(route: string): PageData | undefined {
  const r = normalizeRoute(route);
  return pages[r] ?? pages[r.replace(/\/$/, "")];
}

export function stripLocale(path: string): string {
  if (path === "/km") return "/";
  if (path.startsWith("/km/")) return path.slice(3);
  return path;
}

export function withLocale(href: string, locale: Locale): string {
  if (locale === "en") return href;
  if (href.startsWith("http")) return href;
  if (href === "/") return "/km/";
  return `/km${href}`;
}

export function tileFor(route: string): string {
  const page = getPage(route);
  const first = page?.blocks.find((b) => b.tag === "h1");
  return first?.text ?? page?.title ?? route;
}
