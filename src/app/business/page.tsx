import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/business/", "Business — Smean AI");

export default function BusinessPage() {
  return <ContentPage route="/business/" locale="en" />;
}
