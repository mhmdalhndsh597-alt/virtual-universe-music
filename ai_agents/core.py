#!/usr/bin/env python3
"""Safe, deterministic agent foundation for FOX Music.

These agents produce recommendations and reports only. They do not call a
network service, access secrets, merge pull requests, publish releases, or make
rights decisions on behalf of a human.
"""
from __future__ import annotations

import csv
import json
from dataclasses import asdict, dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]


@dataclass
class Finding:
    code: str
    severity: str
    message_ar: str
    message_en: str
    path: str | None = None
    recommendation_ar: str | None = None
    recommendation_en: str | None = None

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass
class AgentReport:
    agent_id: str
    status: str
    summary_ar: str
    summary_en: str
    findings: list[Finding] = field(default_factory=list)
    requires_human_review: bool = False
    generated_at: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    def to_dict(self) -> dict[str, Any]:
        result = asdict(self)
        result["findings"] = [finding.to_dict() for finding in self.findings]
        return result


def _relative(path: Path) -> str:
    return str(path.relative_to(ROOT))


def _report(agent_id: str, findings: list[Finding], ar: str, en: str, human: bool = False) -> AgentReport:
    blocking = any(item.severity in {"error", "high"} for item in findings)
    status = "review_required" if human and findings else ("attention" if blocking else "passed")
    return AgentReport(agent_id, status, ar, en, findings, human)


def catalog_curator() -> AgentReport:
    path = ROOT / "docs/catalog.json"
    findings: list[Finding] = []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (FileNotFoundError, json.JSONDecodeError) as exc:
        findings.append(Finding("CATALOG_INVALID", "error", "تعذر قراءة الكتالوج.", "Catalog could not be read.", _relative(path), "أصلح JSON قبل المراجعة.", "Fix the JSON before review."))
        return _report("catalog-curator", findings, "الكتالوج يحتاج إصلاحًا.", "Catalog needs repair.")

    categories = data.get("categories", [])
    tracks = data.get("tracks", [])
    lyrics = data.get("lyrics", [])
    if not categories:
        findings.append(Finding("CATALOG_NO_CATEGORIES", "warning", "لا توجد فئات في الكتالوج.", "The catalog has no categories.", _relative(path)))
    if not tracks:
        findings.append(Finding("CATALOG_EMPTY", "warning", "الكتالوج لا يحتوي مقاطع بعد؛ هذا مقبول في مرحلة التأسيس.", "The catalog has no tracks yet; this is acceptable during bootstrap.", _relative(path)))
    for index, track in enumerate(tracks):
        if not isinstance(track, dict) or not track.get("id") or not track.get("title"):
            findings.append(Finding("TRACK_METADATA_INCOMPLETE", "error", f"بيانات المقطع رقم {index + 1} ناقصة.", f"Track {index + 1} has incomplete metadata.", _relative(path)))
    return _report("catalog-curator", findings, f"تم فحص {len(tracks)} مقطع و{len(categories)} فئة.", f"Inspected {len(tracks)} tracks and {len(categories)} categories.")


def rights_reviewer() -> AgentReport:
    path = ROOT / "metadata/rights-ledger.csv"
    findings: list[Finding] = []
    try:
        with path.open(newline="", encoding="utf-8") as handle:
            rows = list(csv.DictReader(handle))
    except (FileNotFoundError, OSError):
        findings.append(Finding("RIGHTS_LEDGER_MISSING", "error", "سجل الحقوق غير موجود.", "Rights ledger is missing.", _relative(path)))
        return _report("rights-reviewer", findings, "سجل الحقوق يحتاج مراجعة.", "Rights ledger needs review.", True)

    required = {"work_title", "asset_path", "contributor", "role", "permission_or_contract_reference", "territory", "term_start"}
    for index, row in enumerate(rows, start=2):
        missing = sorted(field for field in required if not (row.get(field) or "").strip())
        if missing:
            findings.append(Finding("RIGHTS_FIELDS_MISSING", "high", f"صف الحقوق {index} ينقصه: {', '.join(missing)}.", f"Rights row {index} is missing: {', '.join(missing)}.", _relative(path), "لا تعتمد الأصل قبل استكمال الإثبات البشري.", "Do not approve the asset until human rights evidence is complete."))
        share = (row.get("share_percent") or "").strip()
        if share:
            try:
                value = float(share)
                if value < 0 or value > 100:
                    raise ValueError
            except ValueError:
                findings.append(Finding("RIGHTS_SHARE_INVALID", "high", f"نسبة المشاركة في الصف {index} غير صالحة.", f"Share percentage in row {index} is invalid.", _relative(path)))
    return _report("rights-reviewer", findings, f"تم فحص {len(rows)} صف حقوق؛ القرار النهائي بشري.", f"Inspected {len(rows)} rights rows; final decision remains human.", True)


def release_auditor() -> AgentReport:
    release_dir = ROOT / "metadata/releases"
    findings: list[Finding] = []
    files = [path for path in sorted(release_dir.glob("release-*.json")) if path.name != "release-template.json"]
    required = {"title", "version", "primary_artist", "writers", "composers", "release_date", "explicit_content", "rights_confirmed", "distribution_status"}
    allowed_status = {"draft", "ready_for_review", "submitted", "distributed"}
    for path in files:
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            findings.append(Finding("RELEASE_INVALID_JSON", "error", f"ملف الإصدار غير صالح: {exc}.", f"Release JSON is invalid: {exc}.", _relative(path)))
            continue
        for key in sorted(required):
            if key not in data:
                findings.append(Finding("RELEASE_FIELD_MISSING", "error", f"الحقل {key} مفقود.", f"Missing field: {key}.", _relative(path)))
        if data.get("distribution_status") not in allowed_status:
            findings.append(Finding("RELEASE_STATUS_INVALID", "error", "حالة التوزيع غير مدعومة.", "Distribution status is unsupported.", _relative(path)))
        if data.get("rights_confirmed") is not True and data.get("distribution_status") in {"submitted", "distributed"}:
            findings.append(Finding("RELEASE_RIGHTS_NOT_CONFIRMED", "high", "لا يمكن اعتبار الإصدار جاهزًا مع حقوق غير مؤكدة.", "A release cannot be treated as ready while rights are unconfirmed.", _relative(path)))
    return _report("release-auditor", findings, f"تم تدقيق {len(files)} ملف إصدار.", f"Audited {len(files)} release manifest(s).")


def community_triage(payload: dict[str, Any]) -> AgentReport:
    findings: list[Finding] = []
    required = ("contributor", "contribution_type", "source_path", "rights", "commercial_use", "confirmation")
    for key in required:
        value = payload.get(key)
        if value is None or value == "" or value == []:
            findings.append(Finding("SUBMISSION_FIELD_MISSING", "high", f"حقل المساهمة {key} ناقص.", f"Submission field {key} is missing.", recommendation_ar="أعد الطلب إلى صاحبه لاستكمال البيانات.", recommendation_en="Return the submission for completion."))
    confirmation = payload.get("confirmation")
    if isinstance(confirmation, list) and len(confirmation) < 2:
        findings.append(Finding("SUBMISSION_CONFIRMATION_INCOMPLETE", "high", "تأكيدات الحقوق غير مكتملة.", "Rights confirmations are incomplete."))
    if payload.get("commercial_use", "").startswith("لا"):
        findings.append(Finding("NON_COMMERCIAL_FLAG", "warning", "المساهمة مقيّدة بغير التجاري وتحتاج قرار ترخيص واضح.", "Submission is non-commercial and needs an explicit licensing decision."))
    return _report("community-triage", findings, "تم فرز المساهمة كتوصية فقط؛ لا يوجد دمج تلقائي.", "Submission triaged as a recommendation only; no automatic merge.", True)


def run_all() -> list[AgentReport]:
    return [catalog_curator(), rights_reviewer(), release_auditor()]
