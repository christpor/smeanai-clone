import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/common/ContentPage";
import {
  EN_ROUTES,
  PRODUCT_SLUGS,
  SOLUTION_SLUGS,
  TUTORIAL_IDS,
  getPage,
} from "@/data/pages";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

function segments(route: string): string[] {
  return route.split("/").filter(Boolean);
}

const MIRROR_ROUTES = Array.from(
  new Set<string>([
    ...EN_ROUTES.filter((r) => r !== "/"),
    ...PRODUCT_SLUGS.map((s) => `/products/${s}/`),
    ...SOLUTION_SLUGS.map((s) => `/solutions/${s}/`),
    ...TUTORIAL_IDS.map((id) => `/tutorials/${id}/`),
  ]),
);

export function generateStaticParams() {
  return MIRROR_ROUTES.map((r) => ({ slug: segments(r) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const kmRoute = `/km/${slug.join("/")}/`;
  const enRoute = `/${slug.join("/")}/`;
  const route = getPage(kmRoute) ? kmRoute : enRoute;
  return pageMeta(route, "Smean AI — ភាសាខ្មែរ");
}

export default async function KmPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const kmRoute = `/km/${slug.join("/")}/`;
  const enRoute = `/${slug.join("/")}/`;
  if (!getPage(enRoute) && !getPage(kmRoute)) notFound();
  const route = getPage(kmRoute) ? kmRoute : enRoute;
  return <ContentPage route={route} locale="km" />;
}
