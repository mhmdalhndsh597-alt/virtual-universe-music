#!/usr/bin/env python3
"""Validate the static public site and its approved audio catalog."""
from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.ids: set[str] = set()
        self.duplicates: set[str] = set()
        self.references: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        element_id = values.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicates.add(element_id)
            self.ids.add(element_id)
        for attribute in ("href", "src"):
            value = values.get(attribute)
            if value:
                self.references.append((attribute, value))


def main() -> int:
    errors: list[str] = []
    pages: dict[Path, PageParser] = {}
    for path in DOCS.rglob("*.html"):
        parser = PageParser()
        try:
            parser.feed(path.read_text(encoding="utf-8"))
        except (OSError, UnicodeError) as exc:
            errors.append(f"{path.relative_to(ROOT)}: cannot read HTML: {exc}")
            continue
        if parser.duplicates:
            errors.append(f"{path.relative_to(ROOT)}: duplicate ids: {sorted(parser.duplicates)}")
        pages[path.resolve()] = parser

    for source, parser in pages.items():
        for attribute, reference in parser.references:
            if reference.startswith(("#", "http://", "https://", "mailto:", "tel:", "data:", "javascript:")):
                if reference.startswith("#") and reference[1:] and reference[1:] not in parser.ids:
                    errors.append(f"{source.relative_to(ROOT)}: missing fragment {reference}")
                if reference.startswith("javascript:"):
                    errors.append(f"{source.relative_to(ROOT)}: javascript URL is not allowed")
                continue
            parsed = urlparse(reference)
            if parsed.scheme or parsed.netloc:
                continue
            target = (source.parent / parsed.path).resolve()
            if parsed.path and not target.is_file():
                errors.append(f"{source.relative_to(ROOT)}: missing local {attribute} {reference}")
            if parsed.fragment and target in pages and parsed.fragment not in pages[target].ids:
                errors.append(f"{source.relative_to(ROOT)}: missing target fragment {reference}")

    catalog_path = DOCS / "catalog.json"
    try:
        catalog = json.loads(catalog_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        errors.append(f"docs/catalog.json: invalid or missing JSON: {exc}")
        catalog = {}

    categories = catalog.get("categories", []) if isinstance(catalog, dict) else []
    tracks = catalog.get("tracks", []) if isinstance(catalog, dict) else []
    lyrics = catalog.get("lyrics", []) if isinstance(catalog, dict) else []
    if not all(isinstance(value, list) for value in (categories, tracks, lyrics)):
        errors.append("catalog categories, tracks, and lyrics must be arrays")
        categories, tracks, lyrics = [], [], []
    category_ids = [item.get("id") for item in categories if isinstance(item, dict)]
    if len(category_ids) != len(categories) or len(category_ids) != len(set(category_ids)):
        errors.append("catalog categories need unique id values")
    known_categories = set(category_ids)
    seen_tracks: set[str] = set()
    for index, track in enumerate(tracks):
        label = f"catalog track {index + 1}"
        if not isinstance(track, dict):
            errors.append(f"{label} must be an object")
            continue
        track_id = track.get("id")
        if not isinstance(track_id, str) or not track_id:
            errors.append(f"{label} needs a non-empty id")
        elif track_id in seen_tracks:
            errors.append(f"duplicate catalog track id: {track_id}")
        else:
            seen_tracks.add(track_id)
        if track.get("genre") not in known_categories:
            errors.append(f"{label} has an unknown genre")
        if track.get("approved") is not True:
            errors.append(f"{label} is not explicitly approved for publication")
        preview = track.get("previewUrl")
        if not isinstance(preview, str) or not preview:
            errors.append(f"{label} needs a previewUrl")
        elif re.search(r"master_wav|\.wav(?:$|[?#])", preview, re.IGNORECASE):
            errors.append(f"{label} must not expose a master WAV")
        else:
            parsed = urlparse(preview)
            if parsed.scheme:
                if parsed.scheme != "https":
                    errors.append(f"{label} preview must use HTTPS")
            else:
                target = (DOCS / parsed.path).resolve()
                if DOCS.resolve() not in target.parents or not target.is_file():
                    errors.append(f"{label} preview file is missing or outside docs/")
        purchase = track.get("purchaseUrl", "")
        if purchase:
            parsed = urlparse(purchase)
            if parsed.scheme != "https":
                errors.append(f"{label} purchaseUrl must use HTTPS")

    for index, item in enumerate(lyrics):
        if not isinstance(item, dict):
            errors.append(f"catalog lyric {index + 1} must be an object")
        elif item.get("approved") is not True:
            errors.append(f"catalog lyric {index + 1} is not explicitly approved for publication")

    if errors:
        print("Public site checks failed:")
        print("\n".join(f"- {error}" for error in errors))
        return 1
    print(f"Public site checks passed ({len(pages)} HTML pages; {len(categories)} genres; {len(tracks)} approved audio previews; {len(lyrics)} approved lyric items).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
