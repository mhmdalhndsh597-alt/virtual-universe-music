const translations = {
  ar: {
    brandSubtitle: "FOX — موسيقى الكون الافتراضي", skipLink: "تجاوز إلى المحتوى", navReleases: "الإصدارات", navStudio: "FOX AI Studio", navCommunity: "المجتمع", navRights: "الحقوق",
    eyebrow: "إنتاج موسيقي • مجتمع مبدعين • حقوق واضحة", heroTitle: "نحوّل الأفكار الصوتية إلى إصدارات تستحق أن تُسمع.",
    heroText: "بوابة ثنائية اللغة للإنتاج الموسيقي، معاينات الاستماع، ومساهمات المبدعين مع مسار واضح لمراجعة الحقوق.",
    submitCta: "قدّم مساهمتك", studioCta: "افتح FOX AI Studio", repoCta: "استكشف المستودع", statOne: "إنتاج منظم", statTwo: "مساهمات قابلة للمراجعة", statThree: "حقوق قبل التوزيع",
    releasesEyebrow: "الاستوديو", releasesTitle: "من الفكرة إلى الإصدار", cardAudioTitle: "مسارات صوتية", cardAudioText: "ملفات master أصلية ومعاينات MP3 منظمة لكل إصدار.",
    cardMetadataTitle: "بيانات إصدار دقيقة", cardMetadataText: "سجلات JSON للعنوان والفنان والكتّاب والتاريخ وحالة التوزيع.", cardArtworkTitle: "هوية بصرية", cardArtworkText: "أغلفة ومواد فنية مرتبطة بالإصدار مع مسارات واضحة.", browseLink: "تصفح المسارات ←",
    communityEyebrow: "المجتمع", communityTitle: "صوتك جزء من الكون", communityText: "أرسل لحنًا خامًا أو كلمات أو إيقاعًا. نراجع الإذن والترخيص أولًا، ثم نحدد المسار المناسب للتطوير.",
    stepOneTitle: "أرسل الفكرة", stepOneText: "استخدم نموذج المساهمة وأضف وصفًا واضحًا ومصدر المادة.", stepTwoTitle: "مراجعة الحقوق", stepTwoText: "لا نستخدم مادة تجارية قبل وجود إذن أو ترخيص واضح.", stepThreeTitle: "تطوير وإصدار", stepThreeText: "عند الموافقة، تُحفظ الاعتمادات ويُحدد مسار الإنتاج.",
    rightsEyebrow: "الثقة أولًا", rightsTitle: "إبداع مفتوح، وحقوق محفوظة.", rightsText: "هذا المشروع لا ينشئ أرقام ISRC أو UPC، ولا يعتبر نجاح الفحص إثباتًا قانونيًا للملكية. كل إصدار يمر بمراجعة بشرية قبل التوزيع.", guidelinesLink: "اقرأ إرشادات المساهمة ←",
    rightOne: "لا أسرار أو مفاتيح API داخل Git", rightTwo: "لا بيانات شخصية غير لازمة", rightThree: "اعتمادات وموافقات قابلة للتتبع", footerText: "إنتاج موسيقي وتسويق ومساهمات مجتمع المبدعين"
  },
  en: {
    brandSubtitle: "FOX — Virtual Universe Music", skipLink: "Skip to content", navReleases: "Releases", navStudio: "FOX AI Studio", navCommunity: "Community", navRights: "Rights",
    eyebrow: "Music production • Creator community • Clear rights", heroTitle: "Turning sound ideas into releases worth hearing.",
    heroText: "A bilingual home for music production, listening previews, and creator submissions with a clear rights-review path.",
    submitCta: "Submit your work", studioCta: "Open FOX AI Studio", repoCta: "Explore repository", statOne: "Organized production", statTwo: "Reviewable submissions", statThree: "Rights before release",
    releasesEyebrow: "The studio", releasesTitle: "From idea to release", cardAudioTitle: "Audio tracks", cardAudioText: "Organized master files and MP3 previews for every release.",
    cardMetadataTitle: "Release metadata", cardMetadataText: "JSON records for titles, artists, writers, dates, and distribution status.", cardArtworkTitle: "Visual identity", cardArtworkText: "Release artwork and creative assets with clear paths.", browseLink: "Browse tracks →",
    communityEyebrow: "The community", communityTitle: "Your sound belongs in the universe", communityText: "Send a raw melody, lyrics, or a beat. We review permission and licensing first, then choose the right development path.",
    stepOneTitle: "Share the idea", stepOneText: "Use the submission form and include a clear description and source.", stepTwoTitle: "Review rights", stepTwoText: "We do not use commercial material without clear permission or licensing.", stepThreeTitle: "Develop and release", stepThreeText: "Once approved, credits are preserved and a production path is defined.",
    rightsEyebrow: "Trust first", rightsTitle: "Open creativity, protected rights.", rightsText: "This project does not issue ISRC or UPC codes, and passing validation is not legal proof of ownership. Every release receives human review before distribution.", guidelinesLink: "Read contribution guidelines →",
    rightOne: "No secrets or API keys in Git", rightTwo: "No unnecessary personal data", rightThree: "Traceable credits and approvals", footerText: "Music production, marketing, and creator community contributions"
  }
};

const setLanguage = (lang) => {
  const selected = translations[lang] ? lang : "ar";
  document.documentElement.lang = selected;
  document.documentElement.dir = selected === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[selected][key]) node.textContent = translations[selected][key];
  });
  document.querySelectorAll(".lang-button").forEach((button) => button.classList.toggle("active", button.dataset.lang === selected));
  localStorage.setItem("vum-language", selected);
};

document.querySelectorAll(".lang-button").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
setLanguage(localStorage.getItem("vum-language") || "ar");
