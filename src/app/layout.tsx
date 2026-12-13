import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/common/SmoothScroll";
import { Chrome } from "@/components/common/Chrome";

export const metadata: Metadata = {
  title: "Smean AI - AI Note Taking & Transcription for Khmer (Unofficial Clone)",
  description:
    "Unofficial, educational frontend reconstruction of Smean AI. Not affiliated with Smean.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream text-ink antialiased">
        <SmoothScroll>
          <Chrome>{children}</Chrome>
        </SmoothScroll>
      </body>
    </html>
  );
}
