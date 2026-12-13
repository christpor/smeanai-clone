import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/common/ContentPage";
import { TUTORIAL_IDS } from "@/data/pages";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return TUTORIAL_IDS.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return pageMeta(`/tutorials/${id}/`, "Tutorial — Smean AI");
}

export default async function TutorialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!TUTORIAL_IDS.includes(id as (typeof TUTORIAL_IDS)[number])) notFound();
  return <ContentPage route={`/tutorials/${id}/`} locale="en" />;
}
