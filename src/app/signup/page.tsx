import type { Metadata } from "next";
import { SignupShell } from "@/features/shell/MockShell";

export const metadata: Metadata = {
  title: "Create your account — Smean AI",
  robots: { index: false },
};

export default function SignupPage() {
  return <SignupShell />;
}
