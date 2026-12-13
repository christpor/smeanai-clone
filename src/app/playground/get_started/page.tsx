import type { Metadata } from "next";
import { PlaygroundShell } from "@/features/shell/MockShell";

export const metadata: Metadata = {
  title: "Playground — Smean AI",
  robots: { index: false },
};

export default function PlaygroundPage() {
  return <PlaygroundShell />;
}
