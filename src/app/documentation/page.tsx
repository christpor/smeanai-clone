import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/documentation/", "Documentation — Smean AI");

export default function DocumentationPage() {
  return <ContentPage route="/documentation/" locale="en" />;
}
