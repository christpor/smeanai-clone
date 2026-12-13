import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "dark";

const styles: Record<Variant, string> = {
  primary:
    "bg-teal text-white hover:bg-teal/90 border border-transparent",
  outline:
    "border border-ink/15 bg-white/60 text-ink hover:bg-white",
  ghost: "border border-transparent text-ink hover:bg-ink/5",
  dark: "bg-ink text-cream hover:bg-ink-2 border border-transparent",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal/40";
  const cls = `${base} ${styles[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
