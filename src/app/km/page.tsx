import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = {
  ...pageMeta("/km/", "Smean AI — ភាសាខ្មែរ"),
  alternates: { canonical: "/km/" },
};

export default function KmHomePage() {
  return <ContentPage route="/km/" locale="km" />;
}
