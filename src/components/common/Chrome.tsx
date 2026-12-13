"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import type { Locale } from "@/types";

export function Chrome({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const locale: Locale = pathname === "/km" || pathname.startsWith("/km/") ? "km" : "en";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
