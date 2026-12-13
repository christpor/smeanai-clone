import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/terms-of-service/", "Terms of Service — Smean AI");

export default function TermsPage() {
  return <ContentPage route="/terms-of-service/" locale="en" />;
}
