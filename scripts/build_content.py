#!/usr/bin/env python3
"""Normalize clone-use evidence into src/data/pages.json (verbatim copy only)."""
import glob
import json
from pathlib import Path
from urllib.parse import urlparse

CHROME = {
    "Try free", "Menu", "Log in", "Sign up", "Watch the demo", "Watch demo",
    "Take a tour", "Book a demo", "Contact sales", "Get started", "Start free",
    "Products", "Pricing", "Business", "Solutions", "Company", "Legal", "Product",
    "Tutorials", "Contact", "About", "Blog", "Coming soon", "App Store",
    "Get it on Google Play", "Cookie preferences", "English", "ភាសាខ្មែរ",
    "Speak. We'll write.",
}
FOOTER_MARK = "Speak. We'll write."


def norm_route(path: str) -> str:
    if not path:
        return "/"
    if not path.startswith("/"):
        path = "/" + path
    if not path.endswith("/"):
        path += "/"
    return path


def main() -> None:
    pages = {}
    for p in sorted(glob.glob(".clone-use/evidence/*/page_content.json")):
        try:
            d = json.loads(Path(p).read_text(encoding="utf-8"))
        except Exception:
            continue
        u = urlparse(d.get("url", ""))
        if u.netloc not in ("www.smean.ai", "smean.ai"):
            continue
        route = norm_route(u.path)
        blocks = []
        for c in d.get("copy", []):
            t = (c.get("text") or "").strip()
            if not t or t in CHROME:
                continue
            if blocks and blocks[-1]["text"] == t:
                continue
            blocks.append({"tag": c.get("tag", "p"), "text": t})
        # trim trailing footer chrome at marker
        for i, b in enumerate(blocks):
            if b["text"] == FOOTER_MARK:
                blocks = blocks[:i]
                break
        entry = {
            "route": route,
            "lang": d.get("lang", "en"),
            "title": d.get("title", ""),
            "blocks": blocks,
            "assets": [a for a in d.get("assets", []) if a.get("value")],
            "locales": d.get("locales", []),
        }
        cur = pages.get(route)
        # keep English variant when both exist for same route; km lives at /km/*
        if cur is None or (cur["lang"] != "en" and entry["lang"] == "en"):
            pages[route] = entry

    out = Path("src/data/pages.json")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(pages, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"wrote {out} with {len(pages)} routes")
    for r in sorted(pages):
        print(f"  {r:38s} lang={pages[r]['lang']:2s} blocks={len(pages[r]['blocks'])}")


if __name__ == "__main__":
    main()
