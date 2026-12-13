import type { Metadata } from "next";
import { getPage } from "@/data/pages";

export function pageMeta(route: string, fallback: string): Metadata {
  const page = getPage(route);
  const title = page?.title?.trim();
  return {
    title: title ? `${title} — Smean AI` : fallback,
    description:
      "An unofficial, non-commercial educational clone of the Smean AI marketing site. Khmer speech to notes, captions, voice and subtitles.",
  };
}
