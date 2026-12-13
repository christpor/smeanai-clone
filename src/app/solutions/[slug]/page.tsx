import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/common/ContentPage";
import { SOLUTION_SLUGS } from "@/data/pages";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return pageMeta(`/solutions/${slug}/`, "Solutions — Smean AI");
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!SOLUTION_SLUGS.includes(slug as (typeof SOLUTION_SLUGS)[number])) notFound();
  return <ContentPage route={`/solutions/${slug}/`} locale="en" />;
}
