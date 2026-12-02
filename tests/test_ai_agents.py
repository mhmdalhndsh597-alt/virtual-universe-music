import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from ai_agents.core import catalog_curator, community_triage, release_auditor, rights_reviewer  # noqa: E402


class AgentSafetyTests(unittest.TestCase):
    def test_catalog_agent_is_report_only(self):
        report = catalog_curator()
        self.assertEqual(report.agent_id, "catalog-curator")
        self.assertFalse(report.requires_human_review)

    def test_rights_agent_requires_human_review(self):
        report = rights_reviewer()
        self.assertTrue(report.requires_human_review)
        self.assertEqual(report.agent_id, "rights-reviewer")

    def test_release_agent_handles_empty_release_directory(self):
        report = release_auditor()
        self.assertEqual(report.agent_id, "release-auditor")
        self.assertIsInstance(report.findings, list)

    def test_community_agent_flags_missing_rights(self):
        report = community_triage({"contributor": "FOX"})
        codes = {finding.code for finding in report.findings}
        self.assertIn("SUBMISSION_FIELD_MISSING", codes)
        self.assertTrue(report.requires_human_review)

    def test_reports_are_json_serializable(self):
        json.dumps(catalog_curator().to_dict(), ensure_ascii=False)


if __name__ == "__main__":
    unittest.main()
