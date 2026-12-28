#!/usr/bin/env python3
"""Generate sitemap.xml from the canonical HTML pages of the handbook."""
import argparse
from pathlib import Path
import sys
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://huskynarr.is-a.dev/HaloCosplay/"
PAGES = ("web/", "web/configurator/", "web/budget/", "web/products/", "web/cortana/", "web/anleitungen/",
         "web/skalierung/", "web/werkstatt/", "web/modelle/")


def guides(root=ROOT):
    directory = root / "web/anleitungen"
    return sorted(page.parent.relative_to(root).as_posix() + "/" for page in directory.glob("*/index.html"))


def render(root=ROOT):
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for page in (*PAGES, *guides(root)):
        html = (root / page / "index.html").read_text(encoding="utf-8")
        url = BASE + page
        if f'rel="canonical" href="{url}"' not in html:
            raise ValueError(f"Missing or different canonical URL for {page}")
        lines.append(f"  <url><loc>{escape(url)}</loc></url>")
    return "\n".join(lines + ["</urlset>", ""])


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Fail if sitemap.xml is out of date")
    args = parser.parse_args(argv)
    target = ROOT / "sitemap.xml"
    try:
        content = render()
        if args.check:
            if not target.is_file() or target.read_text(encoding="utf-8") != content:
                raise ValueError("sitemap.xml missing/out of date; run python3 tools/suit_sitemap.py")
        else:
            target.write_text(content, encoding="utf-8")
    except (OSError, ValueError) as exc:
        print(f"Sitemap error: {exc}", file=sys.stderr)
        return 2
    print(f"{len(PAGES)} pages, {len(guides())} guides")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
