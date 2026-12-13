# Smean AI — Unofficial Frontend Reconstruction

An educational, non-commercial rebuild of the public marketing site at
[smean.ai](https://www.smean.ai/). It studies layout, typography, and motion in
Next.js. It is **not affiliated with Smean AI**. See [NOTICE.md](./NOTICE.md).

**Live demo:** https://smeanai-clone-por.vercel.app

The goal was fidelity on two axes: the actual route inventory (including the
Khmer `/km` mirror) and the scroll/motion feel (Lenis smooth scroll, viewport
reveals, marquee rails, a scroll-synced product showcase). Auth and app screens
are static shells — no backend, no uploads, no accounts.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15.5 (App Router, static export) |
| UI | React 19, Tailwind CSS 4, lucide-react |
| Motion | Framer Motion 15, Lenis 1.3 |
| Language | TypeScript 5.9 (strict) |
| Fonts | Plus Jakarta Sans (Latin), Kantumruy Pro (Khmer), self-hosted |

## Quick start

<details>
<summary>Install and run locally</summary>

```bash
bun install
bun run dev        # http://localhost:3000
bun run build      # static export to ./out
```

Serve the export:

```bash
python3 -m http.server 4178 --directory out
```

</details>

## What is implemented

| Area | Routes |
|---|---|
| Marketing | `/`, `/products/`, 5 product pages, `/pricing/`, `/business/`, `/contact/`, `/help-center/`, `/documentation/` |
| Solutions | `/solutions/{government,ngo,education,media}/` |
| Tutorials | `/tutorials/` plus 10 lesson pages |
| Legal | `/privacy-policy/`, `/terms-of-service/`, `/cookie-policy/`, `/eula/` |
| Khmer mirror | `/km/*` for every marketing route; translated where captured, English fallback otherwise |
| App shells | `/login/`, `/signup/`, `/home/`, `/playground/get_started/` |

`bun run build` prerenders **69 static pages**.

## Motion system

- **Lenis** (`src/components/common/SmoothScroll.tsx`) — `lerp 0.1`, `duration 1.1`, anchor handling; drawers opt out with `data-lenis-prevent`.
- **Reveal / Stagger** (`src/components/ui/Reveal.tsx`) — `whileInView` with a soft spring, used across sections.
- **Hero** — `useScroll` + `useTransform` parallax and fade on the media column.
- **Product showcase** — six tabs, auto-advance while in view, pause on hover, `AnimatePresence` panel swap.
- **Rails** — CSS marquees (partners, CTA photo strip) and snap-scroll testimonials; `prefers-reduced-motion` respected globally.

## Structure

```
src/
  app/                 routes (static export, trailingSlash)
  components/common/    Navbar, Footer, Chrome, ContentPage, SmoothScroll
  components/ui/        Reveal, Button
  data/                 home copy, page blocks (pages.json), locales, slugs
  features/             home sections, tutorial grid, app shells
  lib/                  metadata helper
  styles/               font faces, design tokens
public/assets/          fonts, brand art, section imagery, thumbnails
scripts/                content pipeline (evidence -> pages.json)
```

Content is rendered from verbatim captured blocks (`src/data/pages.json`) by a
single `ContentPage` renderer; the hand-built home page lives in
`src/features/home/`.

## Sanitization and licensing

- Real testimonial names, portrait photos, and partner logos are **not**
  redistributed. Testimonials keep role/organization only.
- Source code is MIT licensed (`LICENSE`). That license does **not** cover
  Smean's brand, copy, or media — those remain with their owners (`NOTICE.md`).

## Verify

```bash
bun run typecheck
bun run build
```

Both should exit 0. The build is the real gate: it type-checks, prerenders every
route, and exports to `out/`.

## Credits

Original design and content: [Smean AI](https://www.smean.ai/). Built as a
learning exercise; remove it on request from the rights-holder.
