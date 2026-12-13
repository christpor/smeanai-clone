import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { PricingCards } from "@/features/home/PricingCards";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/pricing/", "Pricing — Smean AI");

export default function PricingPage() {
  return (
    <ContentPage route="/pricing/" locale="en">
      <div className="mt-12 -mx-5 sm:-mx-8">
        <PricingCards heading={false} />
      </div>
    </ContentPage>
  );
}
