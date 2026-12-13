import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/contact/", "Contact — Smean AI");

export default function ContactPage() {
  return <ContentPage route="/contact/" locale="en" />;
}
