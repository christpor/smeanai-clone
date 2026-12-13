import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/cookie-policy/", "Cookie Policy — Smean AI");

export default function CookiePage() {
  return <ContentPage route="/cookie-policy/" locale="en" />;
}
