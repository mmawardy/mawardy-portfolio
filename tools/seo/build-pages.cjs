// Builds one static, search-friendly page per service (docs/<slug>/index.html)
// from the portfolio data in docs/content.js, plus docs/sitemap.xml.
// Run after adding work or editing copy:  node tools/seo/build-pages.cjs
const fs = require("fs");
const path = require("path");
const DOCS = path.resolve(__dirname, "../../docs");
global.window = {};
require(path.join(DOCS, "content.js"));
const SITE = window.SITE;
const ORIGIN = "https://mawardy.space";
const PHONE = "201065295984";
const today = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const group = (ar) => SITE.videoGroups.find((g) => g.title.ar === ar);
const vids = (names, per = 2) => names.flatMap((n) => (group(n) ? group(n).items.slice(0, per).map((it) => ({ ...it, group: n })) : []));

const STEPS = [
  ["رسالة واتساب", "تحكيلي عن البيزنس والهدف: مبيعات، حجوزات، ولا إن الناس تعرفك."],
  ["الفكرة", "نتفق على الفكرة والشكل قبل ما نبدأ التنفيذ."],
  ["التنفيذ والمراجعة", "بنفذ وبتشوف وبنعدّل لحد ما يطلع زي ما انت عايز."],
  ["التسليم", "تستلم الشغل جاهز تنشره على طول."],
];

const PAGES = [
  {
    slug: "video-editing",
    name: "مونتاج فيديو وريلز",
    title: "مونتاج فيديو وريلز احترافي في مصر | محمد المواردي",
    desc: "مونتاج ريلز وفيديوهات إعلانية لأصحاب البيزنس في مصر: عيادات، عقارات، مطاعم، جيم، براندات. هوك يوقف السكرول، كابشن، صوت ومؤثرات. +90 عميل و+8 سنين خبرة.",
    h1: "مونتاج فيديو وريلز لأصحاب البيزنس",
    lead: "ريلز وفيديوهات إعلانية معمولة عشان تبيع: هوك من أول ثانية يوقف السكرول، مونتاج سريع من غير سكتات، كابشن وصوت ومؤثرات، ودعوة واضحة للتواصل. أكتر من 200 فيديو في البورتفوليو لعيادات وعقارات ومطاعم وجيمات وبراندات.",
    gets: ["هوك في أول ثانيتين يخلّي الناس تكمّل", "مونتاج ريتم سريع من غير سكتات", "كابشن على الشاشة كلمة بكلمة", "صوت ومؤثرات وموسيقى مناسبة للبراند", "ألوان وجودة صورة أحسن من التصوير الأصلي", "دعوة واضحة للتواصل في آخر الفيديو"],
    examples: { type: "video", items: vids(["ريلز مواردي", "عوادة سنتر", "فيميل جيم", "ميكب ارتست", "العقارات", "القطاع الطبي"], 1) },
    faq: [
      ["أبعتلك الفيديو إزاي؟", "تصوّر بالموبايل عادي وتبعتهولي، وأنا أظبط الإضاءة والصوت والإيقاع. مشروع الميكب ارتست في البورتفوليو مثال: فيديو سيلفي بالموبايل اتحوّل للقطة حملة."],
      ["بتشتغل مع أي مجال؟", "اشتغلت مع عيادات ودكاترة، عقارات في مصر ودبي، مطاعم وأغذية، جيمات وكوتشات، مجوهرات، أجهزة كهربائية، تعليم، وسفر."],
      ["السعر كام؟", "السعر بيختلف حسب عدد الفيديوهات وطولها. ابعتلي على الواتساب وأبعتلك الأسعار والباقات."],
    ],
  },
  {
    slug: "motion-graphics",
    name: "موشن جرافيك",
    title: "موشن جرافيك وفيديوهات أنيميشن في مصر | محمد المواردي",
    desc: "تصميم موشن جرافيك وريلز أنيميشن للشركات والبراندات في مصر: شرح خدمات، إطلاق هوية، إعلانات منتجات، أنيميشن لوجو. بصوت وهوية البراند.",
    h1: "موشن جرافيك وأنيميشن للبراندات",
    lead: "لما مفيش تصوير، أو الفكرة محتاجة تتشرح ببساطة: موشن جرافيك بهوية البراند وألوانه، كتابة متحركة، أيقونات، أنيميشن لوجو، وقصص أنيميشن مرسومة. شغل لوكالات تسويق واستوديوهات تصميم ومعارض وبراندات.",
    gets: ["سكريبت وفكرة بتشرح الخدمة في ثواني", "تصميم بهوية البراند وألوانه وخطوطه", "كتابة متحركة (Kinetic typography)", "أنيميشن لوجو للإطلاق والفيديوهات", "صوت ومؤثرات صوتية", "مقاسات الريلز والبوست"],
    examples: { type: "video", items: vids(["أوبليسك", "ناشي للتصميم الداخلي", "أنيميشن", "عقارات دبي", "حملة مواردي"], 2).slice(0, 8) },
    faq: [
      ["إيه الفرق بين الموشن جرافيك والمونتاج؟", "المونتاج بيشتغل على فيديو متصوّر. الموشن جرافيك بيتعمل من تصميم وحركة، فمش محتاج تصوير، ومناسب لشرح الخدمات والأرقام والإطلاقات."],
      ["ممكن تعمل أنيميشن للوجو بتاعي؟", "أيوه، أنيميشن لوجو يتحط في أول أو آخر فيديوهاتك. فيه أمثلة في مشاريع الهوية البصرية."],
      ["السعر كام؟", "حسب الطول والتفاصيل. ابعتلي على الواتساب وأبعتلك الأسعار."],
    ],
  },
  {
    slug: "logo-branding",
    name: "تصميم لوجو وهوية بصرية",
    title: "تصميم لوجو وهوية بصرية ودليل براند في مصر | محمد المواردي",
    desc: "تصميم لوجو بفكرة، وهوية بصرية كاملة ودليل استخدام (Brand Guidelines): ألوان، خطوط، مطبوعات، تغليف، سوشيال ميديا، وأنيميشن لوجو. أمثلة FreeHand وHMTC وناشي.",
    h1: "تصميم لوجو وهوية بصرية كاملة",
    lead: "لوجو وراه فكرة تتحكي، وهوية بصرية كاملة بدليل استخدام يخلّي البراند شكله واحد في كل حتة: المطبوعات، التغليف، المحل، العربيات، السوشيال ميديا والفيديو.",
    gets: ["لوجو بفكرة مرتبطة بالنشاط", "ألوان وخطوط البراند", "دليل استخدام (Brand Guidelines)", "مطبوعات وأدوات مكتبية", "تطبيقات على التغليف والمحل والسوشيال", "أنيميشن للوجو"],
    examples: { type: "image", items: (SITE.designs || []).map((d) => ({ title: d.name.ar, sub: d.kind.ar, img: d.cover, url: d.url })) },
    faq: [
      ["بتسلّم إيه مع اللوجو؟", "حسب الباقة: من اللوجو وملفاته لحد دليل هوية كامل. دليل FreeHand مثلًا 62 صفحة، ودليل HMTC 48 صفحة."],
      ["ممكن أشوف أمثلة كاملة؟", "أيوه، كل مشروع في الصفحة دي ليه لينك على بيهانس بكل صفحاته."],
      ["السعر كام؟", "ابعتلي على الواتساب وأبعتلك الأسعار والباقات."],
    ],
  },
  {
    slug: "social-media-design",
    name: "تصميم بوستات سوشيال ميديا",
    title: "تصميم بوستات وكاروسيل سوشيال ميديا وإنستجرام | محمد المواردي",
    desc: "تصميم بوستات كاروسيل لإنستجرام وفيسبوك بمحتوى مكتوب يشد: هوك على الغلاف، معلومة في كل شريحة، ودعوة للرسايل. بهوية البراند، لكوتشات وعيادات واستوديوهات تصميم.",
    h1: "تصميم بوستات وكاروسيل سوشيال ميديا",
    lead: "بوستات كاروسيل محتواها مكتوب عشان الناس تسحب لآخر شريحة وتبعتلك: هوك على الغلاف، معلومة واحدة في كل شريحة، وفي الآخر دعوة للرسايل. والتصميم كله بهوية البراند.",
    gets: ["فكرة وكتابة المحتوى", "هوك قوي على الغلاف", "تصميم بهوية البراند", "صور العميل متظبطة ومنوّرة", "دعوة للرسايل في آخر شريحة", "مقاسات إنستجرام وفيسبوك"],
    examples: { type: "image", items: SITE.posts.map((p) => ({ title: p.client.ar, sub: p.kind.ar, img: p.cover, url: p.url })) },
    faq: [
      ["مين بيكتب الكلام اللي في البوستات؟", "أنا، بعد ما نتكلم عن جمهورك وخدماتك. وانت بتراجع وتوافق قبل التصميم."],
      ["عملت بوستات لمجالات إيه؟", "فيتنس للبنات، تصميم داخلي وتشطيبات، وميكب ارتست. الأمثلة كلها في الصفحة دي."],
      ["السعر كام؟", "حسب عدد البوستات في الشهر. ابعتلي على الواتساب وأبعتلك الباقات."],
    ],
  },
  {
    slug: "web-design",
    name: "تصميم وبرمجة مواقع",
    title: "تصميم وبرمجة مواقع للعيادات والشركات والمصممين في مصر | محمد المواردي",
    desc: "تصميم وبرمجة مواقع سريعة ومتجاوبة مع الموبايل: موقع عيادة بحجز، موقع وكالة بباقات وحاسبة أسعار، بورتفوليو، ومنصة بيع وشراء. مواقع منشورة لعملاء حقيقيين.",
    h1: "تصميم وبرمجة مواقع لأصحاب البيزنس",
    lead: "موقع بيشرح خدمتك ويخلّي العميل يكلمك أو يحجز: سريع، شكله مظبوط على الموبايل، وبهوية البراند. مواقع منشورة لعيادة جلدية، ووكالة تسويق، ومصممين، ومنصة بيع وشراء.",
    gets: ["تصميم بهوية البراند", "متجاوب مع الموبايل", "حجز أو تواصل واتساب من الموقع", "صفحات خدمات وأسعار وبورتفوليو", "سرعة وتهيئة لمحركات البحث", "ربط الدومين والنشر"],
    examples: { type: "image", items: SITE.sites.map((s) => ({ title: s.name.ar, sub: s.kind.ar, img: s.image, url: s.url })) },
    faq: [
      ["ممكن أشوف مواقع شغّالة؟", "أيوه، كل موقع في الصفحة دي منشور ومتاح، اضغط عليه وجرّبه."],
      ["الموقع هيبقى مظبوط على الموبايل؟", "أيوه، كل المواقع بتتصمم للموبايل والكمبيوتر."],
      ["السعر كام؟", "حسب عدد الصفحات والمميزات. ابعتلي على الواتساب وأبعتلك الأسعار."],
    ],
  },
  {
    slug: "app-development",
    name: "تطبيقات وألعاب موبايل",
    title: "برمجة تطبيقات وألعاب أندرويد | محمد المواردي",
    desc: "برمجة تطبيقات وألعاب موبايل منشورة على Google Play: لعبة تخمين لاعبي كرة القدم تجاوزت 100 ألف تنزيل، لعبة Match-3، ومنصة بيع وشراء للعقارات والسيارات والدهب.",
    h1: "برمجة تطبيقات وألعاب موبايل",
    lead: "تطبيقات وألعاب منشورة على Google Play باسم MAWARDY Studio، منها لعبة تجاوزت 100 ألف تنزيل، ومنصة بيع وشراء للعقارات والسيارات والدهب في مصر فيها بحث ومحادثة مع البائعين.",
    gets: ["فكرة وتصميم الشاشات", "برمجة أندرويد", "النشر على Google Play", "صفحة المتجر والصور", "إعلانات داخل التطبيق", "تحديثات بعد الإطلاق"],
    examples: { type: "image", items: SITE.apps.map((a) => ({ title: a.name, sub: a.kind.ar, img: a.shots[0], url: a.url, tall: true })) },
    faq: [
      ["فيه تطبيقات منشورة فعلًا؟", "أيوه، 3 تطبيقات وألعاب على Google Play، ولينك كل واحد في الصفحة دي."],
      ["لعبة خمن اللاعب نزلت كام مرة؟", "أكتر من 100 ألف تنزيل على Google Play."],
      ["السعر كام؟", "حسب الفكرة والمميزات. ابعتلي على الواتساب ونتكلم."],
    ],
  },
];

const card = (it, type) => {
  if (type === "video") {
    return `<figure class="ex ex-video"><video controls preload="none" playsinline poster="/${esc(it.poster)}" src="${esc(it.video)}"></video>
      <figcaption><b>${esc(it.title.ar)}</b><span>${esc(it.group)}</span></figcaption></figure>`;
  }
  return `<a class="ex${it.tall ? " ex-tall" : ""}" href="${esc(it.url)}" target="_blank" rel="noopener"><img loading="lazy" src="/${esc(it.img)}" alt="${esc(it.title + " - " + it.sub)}">
      <span class="ex-cap"><b>${esc(it.title)}</b><span>${esc(it.sub)}</span></span></a>`;
};

const page = (p) => {
  const url = `${ORIGIN}/${p.slug}/`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: p.name, serviceType: p.name, description: p.desc, url, areaServed: { "@type": "Country", name: "Egypt" },
        provider: { "@type": "ProfessionalService", "@id": `${ORIGIN}/#business`, name: "Mawardy | مواردي", url: `${ORIGIN}/`, telephone: "+201065295984" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "مواردي", item: `${ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: p.name, item: url }] },
      { "@type": "FAQPage", mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  const others = PAGES.filter((o) => o !== p).map((o) => `<a href="/${o.slug}/">${esc(o.name)}</a>`).join("\n      ");
  const waText = `أهلًا، عايز أعرف أسعار ${p.name}`;
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#3D0713">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Mawardy">
<meta property="og:locale" content="ar_EG">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="${ORIGIN}/assets/img/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;700;800&family=Anton&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/pages.css?v=1">
<script type="application/ld+json">
${JSON.stringify(schema, null, 1)}
</script>
</head>
<body>
<header class="bar">
  <a href="/" class="bar-logo" aria-label="مواردي، الصفحة الرئيسية"><img src="/assets/img/logo-sand.png" alt="Mawardy مواردي" width="120" height="40"></a>
  <a class="btn btn-solid" href="${wa(waText)}" target="_blank" rel="noopener">كلمني واتساب</a>
</header>
<main>
  <nav class="crumbs" aria-label="مسار الصفحة"><a href="/">مواردي</a> <span>/</span> <span>${esc(p.name)}</span></nav>
  <section class="hero">
    <p class="kicker">خدمات مواردي</p>
    <h1>${esc(p.h1)}</h1>
    <p class="lead">${esc(p.lead)}</p>
    <div class="actions">
      <a class="btn btn-solid" href="${wa(waText)}" target="_blank" rel="noopener">ابعتلي وأبعتلك الأسعار</a>
      <a class="btn btn-line" href="#work">شوف الشغل</a>
    </div>
    <ul class="facts"><li><b>+90</b> عميل</li><li><b>+8</b> سنين خبرة</li><li><b>+200</b> فيديو في البورتفوليو</li></ul>
  </section>

  <section class="block">
    <h2>هتاخد إيه في ${esc(p.name)}؟</h2>
    <ul class="gets">
      ${p.gets.map((g) => `<li>${esc(g)}</li>`).join("\n      ")}
    </ul>
  </section>

  <section class="block" id="work">
    <h2>من شغلي في ${esc(p.name)}</h2>
    <div class="examples ${p.examples.type === "video" ? "is-video" : ""}">
      ${p.examples.items.map((it) => card(it, p.examples.type)).join("\n      ")}
    </div>
    <p class="more"><a href="/">شوف البورتفوليو كله</a> · <a href="https://www.behance.net/mohamedalmawar" target="_blank" rel="noopener">بيهانس</a></p>
  </section>

  <section class="block">
    <h2>إزاي بنشتغل</h2>
    <ol class="steps">
      ${STEPS.map(([t, d], i) => `<li><span>0${i + 1}</span><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join("\n      ")}
    </ol>
  </section>

  <section class="block">
    <h2>أسئلة بتتسأل كتير</h2>
    <div class="faq">
      ${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n      ")}
    </div>
  </section>

  <section class="cta">
    <h2>عايز ${esc(p.name)} لمشروعك؟</h2>
    <p>ابعتلي على الواتساب وقولي عن البيزنس بتاعك، وأبعتلك الأسعار.</p>
    <a class="btn btn-solid" href="${wa(waText)}" target="_blank" rel="noopener">واتساب: 01065295984</a>
  </section>

  <section class="block others">
    <h2>خدمات تانية</h2>
    <nav class="other-links">
      ${others}
    </nav>
  </section>
</main>
<footer class="foot">
  <a href="/"><img src="/assets/img/logo-sand.png" alt="Mawardy" width="96" height="32"></a>
  <p>© ${new Date().getFullYear()} محمد المواردي · <a href="https://www.instagram.com/justmo222" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/mawardy11" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.behance.net/mohamedalmawar" target="_blank" rel="noopener">Behance</a></p>
</footer>
</body>
</html>
`;
};

for (const p of PAGES) {
  const dir = path.join(DOCS, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(p));
  console.log(`${p.slug}: ${p.examples.items.length} examples`);
}

const urls = [`${ORIGIN}/`, ...PAGES.map((p) => `${ORIGIN}/${p.slug}/`)];
fs.writeFileSync(path.join(DOCS, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`sitemap: ${urls.length} urls`);
