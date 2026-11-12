#!/usr/bin/env python3
"""Project quality checks for the Virtual Universe Music / FOX repository."""
from __future__ import annotations
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = [
    "README.md", "docs/index.html", "docs/404.html", "docs/styles.css", "docs/app.js",
    "docs/catalog.json", "docs/CATALOG_SETUP.md", ".github/FUNDING.yml",
    "community_submissions/CONTRIBUTING.md", "metadata/rights-ledger.csv",
    "scripts/validate_release_metadata.py", "scripts/check_public_site.py",
]
FORBIDDEN = re.compile(r"(?:ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9]{20,}|BEGIN (?:RSA|OPENSSH|EC|PRIVATE) KEY)")


def main() -> int:
    errors: list[str] = []
    for relative in REQUIRED:
        if not (ROOT / relative).is_file():
            errors.append(f"missing required file: {relative}")
    text_files = [p for p in ROOT.rglob("*") if p.is_file() and ".git" not in p.parts and p.suffix.lower() in {".md", ".html", ".css", ".js", ".py", ".yml", ".yaml", ".csv", ".json"}]
    for path in text_files:
        text = path.read_text(encoding="utf-8")
        if FORBIDDEN.search(text):
            errors.append(f"possible secret pattern: {path.relative_to(ROOT)}")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    if "شركة FOX للإنتاج والتوزيع" not in readme:
        errors.append("README must use the canonical FOX company name")
    if "شركة فوكس" in readme:
        errors.append("README contains the old Arabic transliteration of FOX")
    html = (ROOT / "docs/index.html").read_text(encoding="utf-8")
    for marker in ('lang="ar"', 'data-lang="en"', "FOX MUSIC", "id=\"catalog\"", "id=\"commercial\"", "id=\"rights\""):
        if marker not in html:
            errors.append(f"portal missing marker: {marker}")
    for path in (ROOT / "metadata/releases").glob("release-*.json"):
        if path.name == "release-template.json":
            continue
        try:
            json.loads(path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"invalid release JSON {path.name}: {exc}")
    if errors:
        print("Project checks failed:")
        print("\n".join(f"- {error}" for error in errors))
        return 1
    print(f"Project checks passed ({len(text_files)} text files scanned).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
