import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/common/ContentPage";
import { PRODUCT_SLUGS } from "@/data/pages";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return pageMeta(`/products/${slug}/`, "Smean AI");
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!PRODUCT_SLUGS.includes(slug as (typeof PRODUCT_SLUGS)[number])) notFound();
  return <ContentPage route={`/products/${slug}/`} locale="en" />;
}
