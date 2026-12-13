import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/privacy-policy/", "Privacy Policy — Smean AI");

export default function PrivacyPage() {
  return <ContentPage route="/privacy-policy/" locale="en" />;
}
