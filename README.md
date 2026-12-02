# موسيقى الكون الافتراضي | Virtual Universe Music

مستودع خاص للإنتاج الموسيقي والتسويق ومساهمات المبدعين، تحت مظلة **شركة FOX للإنتاج والتوزيع**.

## بوابة المجتمع | Community portal
افتح [بوابة موسيقى الكون الافتراضي](./docs/index.html) لاكتشاف مسار الإنتاج، معاينات الإصدارات، وإرسال مساهمة جديدة بالعربية أو الإنجليزية.

The bilingual [Virtual Universe Music community portal](./docs/index.html) explains the production workflow, release metadata, and creator submission path.

## الجودة والنشر | Quality and deployment
شغّل `python scripts/check_project.py` لفحص الهوية والملفات والروابط الحساسة، ثم شغّل `python scripts/validate_release_metadata.py` لفحص سجلات الإصدارات. تنشر GitHub Actions بوابة `docs/` عند تفعيل GitHub Pages على مصدر **GitHub Actions**.

Run `python scripts/check_project.py` for project identity, required-file, and secret-pattern checks, then run `python scripts/validate_release_metadata.py` for release manifests. GitHub Actions deploys `docs/` once GitHub Pages is enabled with **GitHub Actions** as the source.

## وكلاء الذكاء الاصطناعي | AI agents
توجد طبقة وكلاء آمنة في `ai_agents/` لفحص الكتالوج والحقوق وبيانات الإصدارات وفرز مساهمات المجتمع. تُنتج التقارير والتوصيات فقط؛ لا تملك صلاحية الدمج أو النشر أو اتخاذ قرار حقوق تلقائي. راجع [`automation_core/AI_AGENTS.md`](automation_core/AI_AGENTS.md) وشغّل `python scripts/run_ai_agents.py --agent all`.

The `ai_agents/` layer provides safe reports for catalog, rights, release, and community-submission review. Agents cannot merge, publish, access secrets, or make rights decisions automatically. See [`automation_core/AI_AGENTS.md`](automation_core/AI_AGENTS.md) and run `python scripts/run_ai_agents.py --agent all`.

## القيادة والملكية المعلنة
وفق إفادة مالك المشروع، **محمد الهندسة (Mohamed El-Handasa)** هو مالك المشروع ومالك **شركة FOX للإنتاج والتوزيع**، كما أنه الكاتب والملحن وصاحب الدور الإبداعي الكامل في أعمال المشروع. هذا توثيق لإفادة إدارة المشروع، وليس تحققًا مستقلاً من الملكية القانونية أو التسجيلات أو صلاحيات الشركة؛ تُحفظ وتُراجع مستندات التسجيل والملكية والتفويض لدى الجهات المختصة.

## هوية المشروع | Project identity
**FOX** هو الاسم التجاري المستخدم داخل هذا المشروع بالصيغة الإنجليزية المعتمدة. تبقى الترجمة العربية لباقي المحتوى متاحة لتسهيل الوصول، لكن اسم العلامة لا يُعرّب.

**FOX** is the canonical English brand name used throughout this project. Arabic translations remain available for accessibility, while the brand name itself stays unchanged.

عبارتا «صدارة 98%» و«إحساس وعمق فني يتخطى 100%» توصيف ترويجي/رؤية فنية وليستا مقياسًا مستقلاً. إدارة فرع `main` تتبع صلاحيات المستودع وإعداداته؛ هذا الملف وحده لا يفرض حماية أو إشرافًا حصريًا.

## هيكل المستودع
- `audio_tracks/master_wav/` ملفات الماستر الأصلية عالية الجودة.
- `audio_tracks/preview_mp3/` نسخ المعاينة والاستماع.
- `metadata/lyrics/` الكلمات والبيانات الوصفية والاعتمادات.
- `metadata/artwork/` الأغلفة والمواد الفنية.
- `community_submissions/raw_melodies/` الألحان الخام.
- `community_submissions/written_lyrics/` النصوص المقترحة.
- `community_submissions/music_beats/` الإيقاعات والتوزيعات.
- `automation_core/` وثائق التكاملات وضوابطها.

## الحقوق والتوزيع
لا يصدر هذا المستودع أرقام ISRC أو UPC ولا يثبت الملكية القانونية بذاته. تُستخرج المعرفات من موزع/جهة إصدار مخولة، بعد التحقق من الحقوق والتفويضات اللازمة. راجع `automation_core/INTEGRATIONS.md`. لا تحفظ مفاتيح API أو بيانات الدفع أو كلمات المرور داخل Git.

## المساهمات
تُقبل المساهمات فقط عند وجود إذن أو ترخيص واضح. أرفق اسم المساهم ودوره ومصدر المادة والترخيص/التفويض. لا ترفع بيانات شخصية أو مواد غير مصرح بها. استخدم Discussions للمناقشات العامة مع عدم نشر أسرار أو بيانات خاصة.

لإرسال مساهمة منظمة، استخدم [مستودع المجتمع العام ونموذج مساهمة المبدعين](https://github.com/mhmdalhndsh597-alt/virtual-universe-music-community/issues/new?template=community-submission.yml). تبقى كل مساهمة في حالة مراجعة حتى يتم توثيق الحقوق والاعتمادات، ولا تنتقل إلى هذا المستودع الخاص إلا بعد الاعتماد.

For a structured submission, use the [public community repository and Creator submission form](https://github.com/mhmdalhndsh597-alt/virtual-universe-music-community/issues/new?template=community-submission.yml). Every contribution remains under review until rights and credits are documented, and approved material is selectively promoted into this private repository.


## الروابط الرسمية

الروابط التالية مقدمة من صاحب الحساب ومجمعة في [الإعدادات المركزية](config/social-profiles.json). تُستخدم الواجهة العامة هذه البيانات لإنشاء أزرار التواصل تلقائيًا.

| المنصة | الحساب | الرابط | حالة الفحص |
|---|---|---|---|
| YouTube | قناة يوتيوب - Mohamed El Handasa | [https://www.youtube.com/@عادات--وتقاليد](https://www.youtube.com/@عادات--وتقاليد) | يحتاج مراجعة: أعاد 404 في آخر فحص |
| SoundCloud | حساب ساوند كلاود - محمد الهندسة | [https://on.soundcloud.com/ttH9Uidd3VdOEiHx2q](https://on.soundcloud.com/ttH9Uidd3VdOEiHx2q) | تم التحقق من الاستجابة |
| Facebook | صفحة فيسبوك - عادات وتقاليد | [https://www.facebook.com/profile.php?id=100067377875691](https://www.facebook.com/profile.php?id=100067377875691) | تم التحقق من الاستجابة |
| Facebook | صفحة فيسبوك - حكايا القلب | [https://www.facebook.com/profile.php?id=61579122637482](https://www.facebook.com/profile.php?id=61579122637482) | تم التحقق من الاستجابة |
| Facebook | صفحة فيسبوك - Focus | [https://www.facebook.com/mhmdalhndsh597](https://www.facebook.com/mhmdalhndsh597) | تم التحقق من الاستجابة |
| Facebook | صفحة فيسبوك - الهندسة ماركت | [https://www.facebook.com/eLhandsaF](https://www.facebook.com/eLhandsaF) | تم التحقق من الاستجابة |
| Facebook | الملف الشخصي على فيسبوك - محمد الهندسة | [https://www.facebook.com/mhmdlhnd.0000](https://www.facebook.com/mhmdlhnd.0000) | تم التحقق من الاستجابة |

ملاحظة: رابط YouTube محفوظ كما ورد في ملف الروابط المرفق، لكنه أعاد `404` أثناء آخر فحص؛ يُرجى مراجعته قبل الاعتماد النهائي عليه.
