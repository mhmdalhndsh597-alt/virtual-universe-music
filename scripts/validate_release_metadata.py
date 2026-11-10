#!/usr/bin/env python3
"""Validate release JSON manifests; standard library only, no network access."""
import json, pathlib, sys, datetime
ROOT = pathlib.Path(__file__).resolve().parents[1]
FILES = sorted((ROOT / "metadata/releases").glob("release-*.json"))
# The template is intentionally incomplete and is not a release manifest.
FILES = [path for path in FILES if path.name != "release-template.json"]
REQUIRED = {"title": str, "version": str, "primary_artist": str, "writers": list,
            "composers": list, "release_date": str, "explicit_content": bool,
            "rights_confirmed": bool, "distribution_status": str}
errors=[]
if not FILES:
    print("No release-*.json manifests found; nothing to validate.")
    sys.exit(0)
for path in FILES:
    try: data=json.loads(path.read_text(encoding="utf-8"))
    except Exception as e:
        errors.append(f"{path.relative_to(ROOT)}: invalid JSON: {e}"); continue
    for key, typ in REQUIRED.items():
        if key not in data: errors.append(f"{path.name}: missing {key}")
        elif not isinstance(data[key], typ): errors.append(f"{path.name}: {key} must be {typ.__name__}")
    for key in ("title", "version", "primary_artist"):
        if isinstance(data.get(key), str) and not data[key].strip(): errors.append(f"{path.name}: {key} cannot be blank")
    try: datetime.date.fromisoformat(data.get("release_date", ""))
    except (ValueError, TypeError):
        if data.get("release_date") != "YYYY-MM-DD": errors.append(f"{path.name}: release_date must be YYYY-MM-DD")
    for listkey in ("writers", "composers"):
        people=data.get(listkey)
        if isinstance(people,list):
            for i, person in enumerate(people):
                if not isinstance(person,dict) or not person.get("name"):
                    errors.append(f"{path.name}: {listkey}[{i}] requires a name")
                elif person.get("share_percent") is not None and not 0 <= person["share_percent"] <= 100:
                    errors.append(f"{path.name}: {listkey}[{i}].share_percent must be 0..100 or null")
    if data.get("distribution_status") not in {"draft","ready_for_review","submitted","distributed"}:
        errors.append(f"{path.name}: unsupported distribution_status")
    for key in ("isrc","upc"):
        if data.get(key) in {"TBD","TODO","000000000000"}:
            errors.append(f"{path.name}: {key} must not contain a fabricated placeholder code; use null")
if errors:
    print("Metadata validation failed:"); print("\n".join(f"- {e}" for e in errors)); sys.exit(1)
print(f"Validated {len(FILES)} release manifest(s).")
