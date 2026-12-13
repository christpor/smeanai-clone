import type { Locale } from "@/types";

export interface Dict {
  nav: {
    products: string;
    pricing: string;
    business: string;
    solutions: string;
    tutorials: string;
  };
  login: string;
  free: string;
  menu: string;
  close: string;
  language: string;
  tagline: string;
  unofficial: string;
  product: string;
  company: string;
  legal: string;
  rights: string;
  allProducts: string;
  talkToUs: string;
  learnMore: string;
  backHome: string;
  tutorials: string;
}

export const dict: Record<Locale, Dict> = {
  en: {
    nav: {
      products: "Products",
      pricing: "Pricing",
      business: "Business",
      solutions: "Solutions",
      tutorials: "Tutorials",
    },
    login: "Log in",
    free: "Try free",
    menu: "Menu",
    close: "Close",
    language: "ភាសាខ្មែរ",
    tagline: "Speak. We'll write.",
    unofficial: "Unofficial educational clone. Not affiliated with Smean.",
    product: "Product",
    company: "Company",
    legal: "Legal",
    rights: "© 2026 Smean — All rights reserved",
    allProducts: "All products",
    talkToUs: "Talk to us",
    learnMore: "Learn more",
    backHome: "Back to home",
    tutorials: "Tutorials",
  },
  km: {
    nav: {
      products: "ផលិតផល",
      pricing: "តម្លៃ",
      business: "អាជីវកម្ម",
      solutions: "ដំណោះស្រាយ",
      tutorials: "ការបង្រៀន",
    },
    login: "ចូលប្រើប្រាស់",
    free: "សាកល្បងឥតគិតថ្លៃ",
    menu: "ម៉ឺនុយ",
    close: "បិទ",
    language: "English",
    tagline: "និយាយ។ យើងនឹងសរសេរ។",
    unofficial: "ក្លូនដើម្បីការសិក្សា មិនពាក់ព័ន្ធនឹង Smean",
    product: "ផលិតផល",
    company: "ក្រុមហ៊ុន",
    legal: "ច្បាប់",
    rights: "© 2026 Smean — រក្សាសិទ្ធិគ្រប់យ៉ាង",
    allProducts: "ផលិតផលទាំងអស់",
    talkToUs: "ទាក់ទងយើង",
    learnMore: "ស្វែងយល់បន្ថែម",
    backHome: "ត្រឡប់ទៅទំព័រដើម",
    tutorials: "ការបង្រៀន",
  },
};

export const tutorialTitles: Record<string, string> = {
  "9kTm7_NuB2U": "Part 1 - Turn speech into text with Smean AI",
  VWNfMms9pvs: "Part 2 - Use the Smean AI chatbot on Telegram",
  "m2v05EPKQPo": "Part 3 - Transcript, summary, themes and mind map from your audio",
  "5FNWaboJCSA": "Part 4 - Record and transcribe a meeting",
  BPuppFBpCV0: "Part 5 - Edit a transcript",
  "FSgKYj-dRNQ": "Part 6 - Generate a summary and action items",
  JZj8giS5sko: "Part 7 - Export and share your notes",
  MMHzCx3EVY0: "Part 8 - Ask questions about a meeting",
  RavscMv9AwA: "Part 9 - Create Khmer subtitles",
  "UH5vjBc1_ks": "Part 10 - Bring Khmer speech into your product",
};
