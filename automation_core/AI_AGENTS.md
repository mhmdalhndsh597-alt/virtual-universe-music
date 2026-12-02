# FOX Music AI Agents / وكلاء الذكاء الاصطناعي

## الهدف / Goal

The `ai_agents/` layer provides safe, deterministic recommendations for FOX Music operations. It is an agent foundation that can later connect to an approved model provider, but it does not require a provider key today.

تقدم طبقة `ai_agents/` توصيات آمنة وحتمية لعمليات FOX Music. وهي أساس قابل للتوسعة يمكن ربطه لاحقًا بمزود نموذج معتمد، لكنها لا تحتاج مفتاح مزود حاليًا.

## الوكلاء / Agents

| Agent | الوظيفة | القرار النهائي |
|---|---|---|
| `catalog-curator` | فحص الكتالوج والمسارات والبيانات الناقصة | تقرير فقط |
| `rights-reviewer` | فحص سجل الحقوق ونسب المشاركة | إنسان مختص |
| `release-auditor` | تدقيق ملفات الإصدارات قبل المراجعة | تقرير فقط |
| `community-triage` | فرز مساهمة منظمة وتحديد النواقص | إنسان مختص |

## التشغيل / Usage

```bash
python scripts/run_ai_agents.py --agent all
python scripts/run_ai_agents.py --agent catalog
python scripts/run_ai_agents.py --agent rights --output /tmp/fox-rights-report.json
python scripts/run_ai_agents.py --agent community --input submission.json
```

## الضوابط / Guardrails

- No network access by default.
- No access to environment secrets or payment systems.
- No automatic merge, publish, distribution, or contributor contact.
- Rights and commercial-use decisions always require human approval.
- Reports are JSON and can be uploaded as CI artifacts without changing the repository.
- The canonical brand remains `FOX`; Arabic text is supporting UI copy.

لا تتخذ الوكلاء قرارات ملكية أو نشر أو توزيع نيابة عن الإنسان. نجاح الوكيل يعني أن الفحص الشكلي اكتمل فقط، ولا يعني إثبات الملكية القانونية.
