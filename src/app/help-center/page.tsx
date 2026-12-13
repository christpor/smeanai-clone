import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/help-center/", "Help Center — Smean AI");

export default function HelpCenterPage() {
  return <ContentPage route="/help-center/" locale="en" />;
}
