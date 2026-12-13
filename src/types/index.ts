export type Locale = "en" | "km";

export interface Block {
  tag: string;
  text: string;
}

export interface AssetRef {
  role?: string;
  tag?: string;
  value: string;
  alt?: string;
  heading?: string;
}

export interface LocaleLink {
  lang: string;
  url: string;
}

export interface PageData {
  route: string;
  lang: string;
  title: string;
  blocks: Block[];
  assets: AssetRef[];
  locales: LocaleLink[];
}
