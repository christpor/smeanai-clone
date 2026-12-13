import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/eula/", "EULA — Smean AI");

export default function EulaPage() {
  return <ContentPage route="/eula/" locale="en" />;
}
