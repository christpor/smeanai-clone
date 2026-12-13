import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { AllTutorials } from "@/features/tutorials/AllTutorials";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/tutorials/", "Tutorials — Smean AI");

export default function TutorialsPage() {
  return (
    <ContentPage route="/tutorials/" locale="en">
      <AllTutorials />
    </ContentPage>
  );
}
