import type { Metadata } from "next";
import { DashboardShell } from "@/features/shell/MockShell";

export const metadata: Metadata = {
  title: "Dashboard — Smean AI",
  robots: { index: false },
};

export default function DashboardPage() {
  return <DashboardShell />;
}
