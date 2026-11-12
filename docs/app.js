const catalogRoot = document.querySelector("#catalog");
const filterRoot = document.querySelector("#genre-filters");
const trackRoot = document.querySelector("#track-list");
const catalogStatus = document.querySelector("#catalog-status");
const lyricsRoot = document.querySelector("#lyrics-list");
const socialRoot = document.querySelector("#social-profiles");

const translations = {
  ar: {
    skipLink:"تجاوز إلى المحتوى", brandSubtitle:"موسيقى الكون الافتراضي", navCatalog:"الأعمال", navLyrics:"الكلمات والألحان", navCreators:"المبدعون", navRights:"الحقوق والتوزيع", navOrder:"طلب / شراء",
    eyebrow:"FOX · مساحة للموسيقى والتعاون", heroTitle:"صوتٌ يبدأ من فكرة، ويصل إلى العالم.", heroText:"استمع إلى معاينات الأعمال، استكشف ألوانًا موسيقية مختلفة، وتواصل مع المبدعين ضمن مسار يضع الحقوق والاعتمادات أولًا.", listenCta:"استكشف الأعمال", creatorCta:"قدّم فكرة أو تعاونًا", heroNote:"المعاينات العامة فقط — ملفات الماستر والمواد غير المعتمدة لا تُنشر هنا.", artTagOne:"صوتك", artTagTwo:"فكرتك", artTagThree:"فريقك",
    trustOne:"استماع سريع للمعاينات المنشورة", trustTwo:"تعاون ومساهمات للمبدعين", trustThree:"مراجعة الحقوق قبل الاستخدام", catalogEyebrow:"استوديو FOX", catalogTitle:"اختر مزاجك، ثم اضغط تشغيل.", catalogIntro:"الأعمال التي تظهر هنا تُضاف بعد اعتماد بياناتها وحقوقها وملف المعاينة.",
    lyricsEyebrow:"كلمات وألحان", lyricsTitle:"الفكرة تكبر حين يلتقي أصحابها.", lyricsIntro:"مساحة للتعريف بكلمات أو لحن أصلي، وطلب تعاون من كاتب أو ملحن أو موزع. لا تُعرض الأعمال قبل موافقة أصحابها.", lyricsNote:"لا ترفع كلمات كاملة أو ملفات خاصة في مساحة عامة إلا إذا كنت تملك حق نشرها. استخدم نموذج المساهمة لمشاركة نبذة غير حساسة وبيانات الاعتماد.", submitLyrics:"قدّم فكرة للمراجعة ←", creatorEyebrow:"للمبدعين والملحنين", creatorTitle:"من أول سطر إلى تعاون واضح.", creatorIntro:"قدّم كلمات، لحنًا خامًا، إيقاعًا، أو فكرة تعاون. كل مساهمة تمر بمراجعة بشرية للحقوق والاعتمادات قبل الانتقال إلى أي استخدام تجاري.", submitWork:"افتح نموذج مساهمة المبدعين", stepOneTitle:"عرّف بالفكرة", stepOneText:"حدّد نوع العمل ودورك ومصدر المادة.", stepTwoTitle:"وثّق الحقوق", stepTwoText:"أرفق الإذن أو الترخيص والاعتمادات المطلوبة.", stepThreeTitle:"راجع التعاون", stepThreeText:"تُناقش الشروط كتابةً قبل التسجيل أو الاستخدام التجاري.",
    commercialEyebrow:"الطلبات والتعاون التجاري", commercialTitle:"اطلب عملًا أو توزيعًا بشروط واضحة.", commercialIntro:"جهّزنا مكان هذه الخدمات، لكن لم تُضف بعد جهة شراء أو وسيلة دفع أو رابط تواصل تجاري معتمد؛ لذلك لن نوجّه الزوار إلى قناة غير موثقة.", purchaseTitle:"شراء أو ترخيص", purchaseText:"تُفعّل بعد إضافة الأعمال المتاحة والأسعار وشروط الترخيص ورابط الدفع المعتمد.", purchaseDisabled:"غير متاح بعد", distributionTitle:"طلب توزيع", distributionText:"تُفعّل بعد تحديد قناة الطلب الرسمية ونطاق الخدمة والمواد المطلوبة.", distributionDisabled:"بانتظار قناة الطلب", sponsorTitle:"رعاية ودعم", sponsorText:"أُضيف إعداد GitHub Funding إلى المستودع. صفحة الرعاية لا تُظهر حاليًا وسيلة دفع مفعّلة، لذلك الزر غير نشط حتى تفعيل الحساب.", sponsorDisabled:"بانتظار تفعيل الرعاية", commerceHold:"حالة صريحة: لا يوجد شراء أو تحويل مالي مفعّل على الموقع الآن.",
    rightsEyebrow:"الحقوق أولًا", rightsTitle:"الإبداع مفتوح. الحقوق محفوظة لأصحابها.", rightsText:"النشر أو المشاركة لا ينقلان الملكية. لا يثبت المستودع وحده الملكية القانونية ولا يصدر أرقام ISRC أو UPC؛ تُوثّق الحقوق والاعتمادات ويُراجع كل إصدار قبل إرساله إلى موزع مخوّل.", rightsCta:"اقرأ سياسة الحقوق والترخيص", rightOne:"لا تُنشر ملفات الماستر الخاصة.", rightTwo:"تُحفظ أسماء المبدعين وأدوارهم واعتماداتهم.", rightThree:"لا استخدام تجاري قبل وجود إذن أو ترخيص مناسب.", rightFour:"التوزيع العالمي يتم عبر موزع/جهة مخوّلة وبعد التحقق.", footerText:"منصة موسيقى ومجتمع مبدعين — مع مراجعة واضحة للحقوق.", communityLink:"مجتمع المبدعين",
    allGenres:"كل الأنواع", noTracks:"لا توجد معاينات منشورة لهذا النوع بعد. ستظهر الأعمال هنا بعد اعتمادها وإضافة ملف المعاينة.", noLyrics:"لا توجد كلمات أو ألحان عامة منشورة حاليًا.", playLabel:"استمع إلى المعاينة", credits:"الاعتمادات", notReady:"غير متاح حاليًا", officialProfiles:"الحسابات الرسمية", openProfile:"فتح الحساب الرسمي"
  },
  en: {
    skipLink:"Skip to content", brandSubtitle:"Virtual Universe Music", navCatalog:"Releases", navLyrics:"Lyrics & melodies", navCreators:"Creators", navRights:"Rights & distribution", navOrder:"Order / buy",
    eyebrow:"FOX · Music and collaboration", heroTitle:"A sound starts as an idea and travels further.", heroText:"Listen to published previews, explore different musical moods, and connect with creators through a process that puts rights and credits first.", listenCta:"Explore releases", creatorCta:"Pitch an idea or collaboration", heroNote:"Public previews only — private masters and unapproved material stay out of this site.", artTagOne:"Your voice", artTagTwo:"Your idea", artTagThree:"Your team",
    trustOne:"Fast listening for published previews", trustTwo:"Creator submissions and collaboration", trustThree:"Rights review before use", catalogEyebrow:"FOX studio", catalogTitle:"Choose a mood, then press play.", catalogIntro:"Releases appear after their metadata, rights, and preview are approved.",
    lyricsEyebrow:"Lyrics & melodies", lyricsTitle:"Ideas grow when creators meet.", lyricsIntro:"Introduce original lyrics or a melody and find a writer, composer, or producer to collaborate with. Work is not displayed without the creator's consent.", lyricsNote:"Do not upload complete lyrics or private files publicly unless you have the right to share them. Use the submission form for a non-sensitive overview and credits.", submitLyrics:"Submit an idea for review →", creatorEyebrow:"For creators and composers", creatorTitle:"From the first line to a clear collaboration.", creatorIntro:"Share lyrics, a raw melody, a beat, or a collaboration idea. Every contribution receives human rights and credit review before any commercial use.", submitWork:"Open creator submission form", stepOneTitle:"Describe the idea", stepOneText:"Choose a work type and identify your role and source.", stepTwoTitle:"Document the rights", stepTwoText:"Include permission or license details and required credits.", stepThreeTitle:"Review the collaboration", stepThreeText:"Agree terms in writing before recording or commercial use.",
    commercialEyebrow:"Orders and commercial collaboration", commercialTitle:"Request a release or distribution with clear terms.", commercialIntro:"We prepared the service areas, but no approved sales channel, payment method, or business contact has been supplied. Visitors will not be sent to an unverified destination.", purchaseTitle:"Purchase or license", purchaseText:"Activates after available releases, prices, license terms, and an approved payment link are added.", purchaseDisabled:"Not available yet", distributionTitle:"Distribution request", distributionText:"Activates after the official request channel, scope, and required materials are confirmed.", distributionDisabled:"Waiting for request channel", sponsorTitle:"Sponsorship and support", sponsorText:"GitHub Funding configuration is in the repository. No active payment option is currently shown on the sponsorship page, so this button remains inactive until enrollment is enabled.", sponsorDisabled:"Waiting for sponsorship activation", commerceHold:"Status: online purchases and money transfers are not active on this site.",
    rightsEyebrow:"Rights first", rightsTitle:"Creativity is open. Rights stay with their owners.", rightsText:"Publication or sharing does not transfer ownership. The repository alone is not legal proof of ownership and does not issue ISRC or UPC codes. Rights and credits are documented, and each release is reviewed before submission to an authorized distributor.", rightsCta:"Read rights and licensing policy", rightOne:"Private master files are not published.", rightTwo:"Creator names, roles, and credits are preserved.", rightThree:"No commercial use without appropriate permission or license.", rightFour:"Global distribution requires verification and an authorized distributor.", footerText:"A music platform and creator community with a clear rights-review process.", communityLink:"Creator community",
    allGenres:"All genres", noTracks:"There are no published previews in this category yet. Approved releases will appear here after a preview file is added.", noLyrics:"No public lyrics or melodies are published yet.", playLabel:"Listen to preview", credits:"Credits", notReady:"Not currently available", officialProfiles:"Official profiles", openProfile:"Open official profile"
  }
};

let catalog = { categories: [], tracks: [], lyrics: [] };
let activeGenre = "all";
let currentLanguage = "ar";
let socialProfiles = [];

function safeText(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function safeWebUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value, document.baseURI);
    if (url.protocol !== "https:" && url.origin !== window.location.origin) return "";
    if (url.protocol !== "https:" && url.protocol !== window.location.protocol) return "";
    return url.href;
  } catch {
    return "";
  }
}

function applyLanguage(language) {
  currentLanguage = translations[language] ? language : "ar";
  const text = translations[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(text, key)) node.textContent = text[key];
  });
  document.querySelectorAll(".lang-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === currentLanguage);
    button.setAttribute("aria-pressed", String(button.dataset.lang === currentLanguage));
  });
  try { localStorage.setItem("vum-language", currentLanguage); } catch { /* Storage may be disabled. */ }
  renderCatalog();
  renderSocialProfiles();
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderFilters() {
  if (!filterRoot) return;
  filterRoot.replaceChildren();
  const all = makeElement("button", "filter-chip", translations[currentLanguage].allGenres);
  all.type = "button";
  all.dataset.genre = "all";
  all.setAttribute("aria-pressed", String(activeGenre === "all"));
  all.addEventListener("click", () => { activeGenre = "all"; renderFilters(); renderCatalog(); });
  filterRoot.append(all);
  catalog.categories.forEach((category) => {
    const label = currentLanguage === "ar" ? category.ar : category.en;
    const button = makeElement("button", "filter-chip", safeText(label));
    button.type = "button";
    button.dataset.genre = category.id;
    button.setAttribute("aria-pressed", String(activeGenre === category.id));
    button.addEventListener("click", () => { activeGenre = category.id; renderFilters(); renderCatalog(); });
    filterRoot.append(button);
  });
}

function renderTrack(track) {
  const card = makeElement("article", "track-card");
  const cover = makeElement("div", "track-cover", "♫");
  cover.setAttribute("aria-hidden", "true");
  const body = makeElement("div", "track-body");
  const category = catalog.categories.find((item) => item.id === track.genre);
  const categoryLabel = category ? (currentLanguage === "ar" ? category.ar : category.en) : safeText(track.genre);
  body.append(makeElement("span", "track-category", safeText(categoryLabel)));
  body.append(makeElement("h3", "track-title", safeText(currentLanguage === "ar" ? track.titleAr : track.titleEn, safeText(track.titleAr || track.titleEn, "FOX release"))));
  const artist = safeText(track.artistAr || track.artistEn || track.artist);
  if (artist) body.append(makeElement("p", "track-artist", artist));
  const previewUrl = safeWebUrl(track.previewUrl);
  if (previewUrl && !/master_wav|\.wav(?:$|[?#])/i.test(previewUrl)) {
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.src = previewUrl;
    audio.setAttribute("aria-label", `${translations[currentLanguage].playLabel}: ${safeText(track.titleAr || track.titleEn)}`);
    audio.addEventListener("play", () => {
      document.querySelectorAll("audio").forEach((other) => { if (other !== audio) other.pause(); });
    });
    body.append(audio);
  } else {
    body.append(makeElement("p", "track-unavailable", translations[currentLanguage].notReady));
  }
  if (Array.isArray(track.credits) && track.credits.length) {
    const credits = makeElement("p", "track-credits", `${translations[currentLanguage].credits}: ${track.credits.map((entry) => safeText(entry)).join("، ")}`);
    body.append(credits);
  }
  const purchaseUrl = safeWebUrl(track.purchaseUrl);
  if (purchaseUrl) {
    const order = makeElement("a", "button button-small button-outline", currentLanguage === "ar" ? "شراء / ترخيص" : "Buy / license");
    order.href = purchaseUrl;
    order.target = "_blank";
    order.rel = "noopener noreferrer";
    body.append(order);
  }
  card.append(cover, body);
  return card;
}

function renderCatalog() {
  if (!trackRoot || !catalogStatus) return;
  const tracks = catalog.tracks.filter((track) => activeGenre === "all" || track.genre === activeGenre);
  trackRoot.replaceChildren();
  catalogStatus.hidden = true;
  if (!tracks.length) {
    const empty = makeElement("div", "empty-state");
    empty.append(makeElement("span", "", "♫"));
    empty.append(makeElement("p", "empty-title", translations[currentLanguage].noTracks));
    trackRoot.append(empty);
    return;
  }
  tracks.forEach((track) => trackRoot.append(renderTrack(track)));
}

function renderSocialProfiles() {
  if (!socialRoot) return;
  socialRoot.replaceChildren();
  socialProfiles.filter((profile) => profile && profile.enabled === true).forEach((profile) => {
    const url = safeWebUrl(profile.url);
    if (!url) return;
    const label = currentLanguage === "ar" ? safeText(profile.nameAr, profile.platform) : safeText(profile.nameEn, profile.platform);
    const link = makeElement("a", "social-profile-link", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `${translations[currentLanguage].openProfile}: ${label}`);
    socialRoot.append(link);
  });
}

async function loadSocialProfiles() {
  if (!socialRoot) return;
  try {
    const response = await fetch("./config/social-profiles.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`social profiles HTTP ${response.status}`);
    const data = await response.json();
    socialProfiles = Array.isArray(data.profiles) ? data.profiles : [];
    renderSocialProfiles();
  } catch (error) {
    console.error("FOX official profiles could not be loaded.", error);
  }
}

function renderLyrics() {
  if (!lyricsRoot) return;
  lyricsRoot.replaceChildren();
  if (!catalog.lyrics.length) {
    lyricsRoot.append(makeElement("article", "lyric-empty", translations[currentLanguage].noLyrics));
    return;
  }
  catalog.lyrics.forEach((item) => {
    const card = makeElement("article", "lyric-card");
    card.append(makeElement("span", "track-category", safeText(item.typeAr || item.typeEn)));
    card.append(makeElement("h3", "", safeText(currentLanguage === "ar" ? item.titleAr : item.titleEn, safeText(item.titleAr || item.titleEn))));
    if (item.previewText) card.append(makeElement("p", "", safeText(item.previewText)));
    if (item.creator) card.append(makeElement("p", "track-artist", safeText(item.creator)));
    lyricsRoot.append(card);
  });
}

async function loadCatalog() {
  if (!catalogRoot) return;
  try {
    const response = await fetch("./catalog.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`catalog HTTP ${response.status}`);
    const data = await response.json();
    catalog = {
      categories: Array.isArray(data.categories) ? data.categories : [],
      tracks: Array.isArray(data.tracks) ? data.tracks.filter((track) => track && track.approved === true && safeWebUrl(track.previewUrl) && !/master_wav|\.wav(?:$|[?#])/i.test(track.previewUrl)) : [],
      lyrics: Array.isArray(data.lyrics) ? data.lyrics.filter((item) => item && item.approved === true) : []
    };
    renderFilters();
    renderCatalog();
    renderLyrics();
  } catch (error) {
    console.error("FOX public catalog could not be loaded.", error);
    if (catalogStatus) {
      catalogStatus.hidden = false;
      catalogStatus.textContent = currentLanguage === "ar" ? "تعذّر تحميل الكتالوج الآن. حاول تحديث الصفحة لاحقًا." : "The catalog could not be loaded. Please refresh later.";
    }
  } finally {
    if (trackRoot) trackRoot.setAttribute("aria-busy", "false");
  }
}

document.querySelectorAll(".lang-button").forEach((button) => button.addEventListener("click", () => applyLanguage(button.dataset.lang)));
let savedLanguage = "ar";
try { savedLanguage = localStorage.getItem("vum-language") || "ar"; } catch { /* Storage may be disabled. */ }
applyLanguage(savedLanguage);
loadCatalog();
loadSocialProfiles();
