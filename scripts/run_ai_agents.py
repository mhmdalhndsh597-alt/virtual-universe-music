#!/usr/bin/env python3
"""Run FOX Music safety-first agents locally or in GitHub Actions."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from ai_agents.core import community_triage, run_all, catalog_curator, release_auditor, rights_reviewer  # noqa: E402


def main() -> int:
    parser = argparse.ArgumentParser(description="Run FOX Music AI-agent recommendations")
    parser.add_argument("--agent", choices=["all", "catalog", "rights", "release", "community"], default="all")
    parser.add_argument("--input", type=Path, help="JSON submission payload for community triage")
    parser.add_argument("--output", type=Path, help="Write the report JSON to this path")
    args = parser.parse_args()

    if args.agent == "all":
        reports = run_all()
    elif args.agent == "catalog":
        reports = [catalog_curator()]
    elif args.agent == "rights":
        reports = [rights_reviewer()]
    elif args.agent == "release":
        reports = [release_auditor()]
    else:
        if not args.input:
            parser.error("--input is required for --agent community")
        reports = [community_triage(json.loads(args.input.read_text(encoding="utf-8")))]

    result = {"schema_version": "1.0", "project": "FOX Virtual Universe Music", "reports": [report.to_dict() for report in reports]}
    encoded = json.dumps(result, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(encoded, encoding="utf-8")
    print(encoded, end="")
    return 0 if not any(report.status == "attention" for report in reports) else 1


if __name__ == "__main__":
    raise SystemExit(main())
