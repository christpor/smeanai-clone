export const partners = [
  "TSC",
  "ECV",
  "DCX",
  "ADIC",
  "ATC",
  "Google Cloud",
  "AUPP",
  "Kiripost",
  "PPAP",
  "Quick News",
  "Startup Cambodia",
];

export interface Product {
  index: string;
  key: string;
  name: string;
  title: string;
  desc: string;
  bullets: string[];
  audience: string;
  href: string;
}

export const products: Product[] = [
  {
    index: "0.1",
    key: "scribe",
    name: "Smean Scribe",
    title: "Every meeting, written down",
    desc: "Record or upload, then get the transcript, summary and action items in Khmer",
    bullets: [
      "Speaker labels and timestamps on every line",
      "Summaries and action items in Khmer or English",
      "Ask questions about any meeting",
      "Export to Word, PDF or PowerPoint",
    ],
    audience: "Ministries, NGOs and teams who meet in Khmer",
    href: "/products/scribe/",
  },
  {
    index: "0.2",
    key: "halo",
    name: "Smean Halo",
    title: "Captions while people talk",
    desc: "Live Khmer and English captions over any meeting, with a name on every line",
    bullets: [
      "Live captions in Khmer and English",
      "Speaker names as people talk",
      "A rolling summary while the meeting runs",
      "Online calls and in the room",
    ],
    audience: "Teams with Khmer and English speakers in one room",
    href: "/products/halo/",
  },
  {
    index: "0.3",
    key: "speak",
    name: "Smean Speak",
    title: "A natural Khmer voice",
    desc: "Type a script, pick a voice and hear it read the way a person would",
    bullets: [
      "28 Khmer voices, from newsreader to casual",
      "Several speakers in one script",
      "Khmer and English text",
      "Playback starts while it generates",
    ],
    audience: "Media teams, teachers and anyone making audio",
    href: "/products/speak/",
  },
  {
    index: "0.4",
    key: "studio",
    name: "Smean Studio",
    title: "Subtitles that write themselves",
    desc: "Upload a video and get word-timed Khmer subtitles, ready to export",
    bullets: [
      "Timing on every word",
      "SRT and VTT export",
      "1 to 5 words per caption",
      "Burn subtitles into the video",
    ],
    audience: "Creators, newsrooms and video teams",
    href: "/products/studio/",
  },
  {
    index: "0.5",
    key: "business",
    name: "For call centres and customer service",
    title: "Every call, on the record",
    desc: "Phone calls transcribed by speaker, accurate on phone-line audio and searchable by keyword",
    bullets: [
      "3.26% character error on phone-line audio",
      "Each speaker labelled",
      "Search every call by keyword",
      "Answer in a natural Khmer voice",
    ],
    audience: "Call centres, banks, telcos and service teams",
    href: "/business/",
  },
  {
    index: "0.6",
    key: "api",
    name: "Smean API",
    title: "Khmer speech in your product",
    desc: "Send audio from your code and get Khmer text back, with speakers and timings",
    bullets: [
      "Speaker labels and word-level timings",
      "Results stream back as the audio is processed",
      "Khmer text-to-speech from the same account",
      "Start in the playground today",
    ],
    audience: "Developers building on Khmer speech",
    href: "/playground/get_started/",
  },
];

export interface Solution {
  key: string;
  label: string;
  desc: string;
  href: string;
}

export const solutions: Solution[] = [
  {
    key: "government",
    label: "Government",
    desc: "Meetings, records and public hearings, written down in Khmer",
    href: "/solutions/government/",
  },
  {
    key: "ngo",
    label: "NGOs",
    desc: "Interviews and field research, turned into reports",
    href: "/solutions/ngo/",
  },
  {
    key: "education",
    label: "Education",
    desc: "Lectures captioned and turned into study notes",
    href: "/solutions/education/",
  },
  {
    key: "media",
    label: "Media",
    desc: "Subtitles, transcripts and Khmer voice-over",
    href: "/solutions/media/",
  },
  {
    key: "business",
    label: "Business",
    desc: "Call centres, customer service and Khmer speech in your product",
    href: "/business/",
  },
];

export interface Testimonial {
  quote: string;
  role: string;
  org: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Smean turns voice into structured knowledge — and knowledge into action. Beyond transcription, I see its potential in capturing context and preserving institutional memory",
    role: "Deputy Director General",
    org: "Ministry of Interior",
  },
  {
    quote:
      "The first Khmer AI assistant I have used — it saves us over 80% of the resources we spent on note-taking and daily data analysis",
    role: "Data Scientist & CEO",
    org: "DCx Co., Ltd.",
  },
  {
    quote:
      "What once took days or even weeks — turning interviews and group discussions into organized field notes — now takes seconds",
    role: "Executive Director",
    org: "ADIC",
  },
  {
    quote:
      "I used to write down only the key points and lose the rest. Now the full conversation comes back as text, exactly as it was said",
    role: "Head of Research",
    org: "ADIC",
  },
];

export interface Plan {
  name: string;
  tagline: string;
  price: string;
  period: string;
  overview: string[];
  highlights: string[];
  recommended?: boolean;
}

export const plans: Plan[] = [
  {
    name: "Premium",
    tagline: "Start turning Khmer speech into notes you can search",
    price: "$5",
    period: "All features for 30 days",
    overview: ["5 hr of transcription", "30,000 credits", "1 workspace"],
    highlights: [
      "Khmer + English transcription",
      "Speaker labels & entity tags",
      "PDF, Word, & TXT export",
      "Credits never expire",
    ],
  },
  {
    name: "Max",
    tagline: "For heavy users who want the best rate per hour",
    price: "$20",
    period: "All features for 90 days",
    overview: ["25 hr of transcription", "150,000 credits", "1 workspace"],
    highlights: [
      "Everything in Pro+",
      "Priority processing - skip the queue",
      "Workspace + AI chat & search for 90 days",
    ],
    recommended: true,
  },
  {
    name: "Team",
    tagline: "A shared workspace for a small team",
    price: "$45",
    period: "All features for 90 days",
    overview: [
      "58 hr 20 min of transcription",
      "350,000 credits",
      "5 workspaces · 5 members",
    ],
    highlights: [
      "Everything in Max",
      "Up to 5 workspaces",
      "Up to 5 members per workspace",
      "Team workspace + collaborators",
      "Usage tracking per member",
    ],
  },
  {
    name: "Enterprise",
    tagline: "Custom seats, terms and invoicing",
    price: "$180",
    period: "All features for 90 days",
    overview: [
      "250 hr of transcription",
      "1,500,000 credits",
      "Custom workspaces & members",
    ],
    highlights: [
      "Everything in Business",
      "Custom workspaces (contact sales)",
      "Custom member limits (contact sales)",
      "Dedicated account manager",
    ],
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: "How accurate is Smean for Khmer transcription?",
    a: "Smean achieves 98% accuracy for clear Khmer audio recordings. Our AI model is specifically trained on diverse Khmer dialects, accents, and speaking styles to ensure the best possible results for native speakers",
  },
  {
    q: "What audio formats does Smean support?",
    a: "We support all major audio formats including MP3, WAV, M4A, FLAC, OGG, and WebM. You can also record directly in the app. Maximum file size is 500MB for Pro users and 100MB for free users",
  },
  {
    q: "How long does it take to transcribe audio?",
    a: "Transcription speed depends on audio length and quality. Typically, a 1-hour recording is processed in under 5 minutes. Real-time transcription is available for live recordings with minimal delay",
  },
  {
    q: "Is my data secure and private?",
    a: "Absolutely. All audio files are encrypted during transfer and storage using AES-256 encryption. We never share your data with third parties, and you can delete your files at any time",
  },
  {
    q: "Can I edit the transcription after it is generated?",
    a: "Yes! Our built-in editor allows you to make corrections, add timestamps, and format your transcription. Changes are saved automatically and you can export in multiple formats including Word, PDF, and plain text",
  },
  {
    q: "Can I use Smean as an AI note taking app for Khmer?",
    a: "Yes. Smean is built as an AI note taking app for Khmer: record or upload a meeting, class, or interview, and it turns the audio into notes - a full Khmer transcript, an AI summary, and searchable notes you can edit and export",
  },
];

export const featuredTutorials = [
  { id: "9kTm7_NuB2U", part: "Part 1", title: "Turn speech into text with Smean AI" },
  { id: "VWNfMms9pvs", part: "Part 2", title: "Use the Smean AI chatbot on Telegram" },
  {
    id: "m2v05EPKQPo",
    part: "Part 3",
    title: "Transcript, summary, themes and mind map from your audio",
  },
];
