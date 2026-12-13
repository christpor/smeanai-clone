import type { Metadata } from "next";
import { LoginShell } from "@/features/shell/MockShell";

export const metadata: Metadata = {
  title: "Log in — Smean AI",
  robots: { index: false },
};

export default function LoginPage() {
  return <LoginShell />;
}
