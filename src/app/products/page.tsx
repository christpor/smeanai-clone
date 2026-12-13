import type { Metadata } from "next";
import { ContentPage } from "@/components/common/ContentPage";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta("/products/", "Products — Smean AI");

export default function ProductsPage() {
  return <ContentPage route="/products/" locale="en" />;
}
