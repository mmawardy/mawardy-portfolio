// Builds every static, search-friendly page of mawardy.space from docs/content.js and tools/seo/copy.cjs:
//   /<service>/ and /en/<service>/   service pages (Arabic + English)
//   /for/<industry>/                  industry pages
//   /work/ and /work/<reel>/          one page per video, with VideoObject data
//   /blog/ and /blog/<post>/          articles
//   sitemap.xml, sitemap-video.xml, robots.txt, and the footer links on the home page.
// Run after adding work or editing copy:  node tools/seo/build-site.cjs
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const ROOT = path.resolve(__dirname, "../..");
const DOCS = path.join(ROOT, "docs");
global.window = {};
require(path.join(DOCS, "content.js"));
const SITE = window.SITE;
const { STEPS, SERVICES, INDUSTRIES, BLOG } = require("./copy.cjs");
const ORIGIN = "https://mawardy.space";
const PHONE = "201065295984";
const TODAY = new Date().toISOString().slice(0, 10);
const YEAR = new Date().getFullYear();

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const li = (name) => (name.startsWith("ال") ? `لل${name.slice(2)}` : `لـ${name}`);
const wa = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const abs = (p) => (/^https?:/.test(p) ? p : `${ORIGIN}/${p.replace(/^\//, "")}`);
const write = (rel, html) => { const f = path.join(DOCS, rel, "index.html"); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

// ---------- videos ----------
const addedDates = (() => {
  const out = {};
  try {
    const log = execSync("git log --diff-filter=A --format=@%aI --name-only -- docs/assets/posters", { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 });
    let date = null;
    for (const line of log.split("\n")) {
      if (line.startsWith("@")) date = line.slice(1);
      else if (line.trim() && date && !out[line.trim()]) out[line.trim()] = date;
    }
  } catch { /* not a git checkout */ }
  return out;
})();
const VIDEOS = [];
const seen = new Set();
for (const g of SITE.videoGroups) {
  for (const it of g.items) {
    const slug = path.basename(it.video).replace(/\.mp4$/i, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    if (seen.has(slug)) continue;
    seen.add(slug);
    VIDEOS.push({ ...it, slug, group: g, date: addedDates[`docs/${it.poster}`] || `${TODAY}T00:00:00+02:00` });
  }
}
const byGroup = (name) => VIDEOS.filter((v) => v.group.title.ar === name);
const MOTION_GROUPS = ["أوبليسك", "ناشي للتصميم الداخلي", "أنيميشن", "عقارات دبي", "حملة مواردي"];
const industryOf = (v) => INDUSTRIES.find((i) => i.groups.includes(v.group.title.ar) || (v.group.title.ar === "ريلز مواردي" && i.topics.includes(v.topic)));
const industryVideos = (ind, max = 12) => {
  const list = [...ind.groups, ...(ind.extraGroups || [])].flatMap(byGroup);
  const topical = VIDEOS.filter((v) => v.group.title.ar === "ريلز مواردي" && ind.topics.includes(v.topic));
  const out = [];
  for (const v of [...topical.slice(0, 4), ...list, ...topical.slice(4)]) if (!out.includes(v) && out.length < max) out.push(v);
  return out;
};
const serviceVideos = (s) => s.videos.groups.flatMap((g) => byGroup(g).slice(0, s.videos.per)).slice(0, s.videos.max || 99);

// ---------- image lists ----------
const IMAGES = {
  designs: (l) => (SITE.designs || []).map((d) => ({ title: d.name[l], sub: d.kind[l], img: d.cover, url: d.url })),
  posts: (l) => SITE.posts.map((p) => ({ title: p.client[l], sub: p.kind[l], img: p.cover, url: p.url })),
  sites: (l) => SITE.sites.map((s) => ({ title: s.name[l], sub: s.kind[l], img: s.image, url: s.url })),
  apps: (l) => SITE.apps.map((a) => ({ title: a.name, sub: a.kind[l], img: a.shots[0], url: a.url, tall: true })),
};

// ---------- shared UI ----------
const T = {
  ar: { home: "مواردي", wa: "كلمني واتساب", ask: "ابعتلي وأبعتلك الأسعار", see: "شوف الشغل", services: "الخدمات", others: "خدمات تانية", steps: "إزاي بنشتغل", faq: "أسئلة بتتسأل كتير",
    clients: "عميل", years: "سنين خبرة", vids: "فيديو في البورتفوليو", kicker: "خدمات مواردي", all: "شوف البورتفوليو كله", industries: "مجالات", blog: "مقالات", work: "كل الفيديوهات",
    ctaP: "ابعتلي على الواتساب وقولي عن البيزنس بتاعك، وأبعتلك الأسعار.", watch: "شوف الفيديو" },
  en: { home: "Mawardy", wa: "WhatsApp me", ask: "Message me for prices", see: "See the work", services: "Services", others: "Other services", steps: "How we work", faq: "FAQ",
    clients: "clients", years: "years of experience", vids: "videos in the portfolio", kicker: "Mawardy services", all: "See the full portfolio", industries: "Industries", blog: "Articles", work: "All videos",
    ctaP: "Message me on WhatsApp about your business and I'll send you the prices.", watch: "Watch" },
};

const shell = ({ lang = "ar", title, desc, url, alternates, schema, body, image }) => {
  const t = T[lang];
  const alt = alternates ? Object.entries(alternates).map(([hl, href]) => `<link rel="alternate" hreflang="${hl}" href="${href}">`).join("\n") : "";
  const homeHref = lang === "en" ? "/" : "/";
  return `<!doctype html>
<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${alt}
<meta name="theme-color" content="#3D0713">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Mawardy">
<meta property="og:locale" content="${lang === "ar" ? "ar_EG" : "en_US"}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${image ? abs(image) : `${ORIGIN}/assets/img/og-image.jpg`}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@500;700;800&family=Anton&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/pages.css?v=3">
<script type="application/ld+json">
${JSON.stringify(schema)}
</script>
</head>
<body>
<header class="bar">
  <a href="${homeHref}" class="bar-logo" aria-label="Mawardy"><img src="/assets/img/logo-sand.png" alt="Mawardy مواردي" width="120" height="40"></a>
  <a class="btn btn-solid" href="${wa(lang === "ar" ? "أهلًا، عايز أعرف الأسعار" : "Hi, I'd like to know your prices")}" target="_blank" rel="noopener">${t.wa}</a>
</header>
<main>
${body}
</main>
${footer(lang)}
</body>
</html>
`;
};

const footer = (lang) => {
  const t = T[lang];
  const svc = SERVICES.map((s) => `<a href="${lang === "en" ? "/en" : ""}/${s.slug}/">${esc(s[lang].name)}</a>`).join("\n    ");
  const ind = lang === "ar" ? INDUSTRIES.map((i) => `<a href="/for/${i.slug}/">${esc(i.name)}</a>`).join("\n    ") : "";
  return `<footer class="foot">
  <nav class="foot-cols">
    <div><b>${t.services}</b>
    ${svc}</div>
    ${ind ? `<div><b>${t.industries}</b>\n    ${ind}</div>` : ""}
    <div><b>${t.home}</b>
    <a href="/">${lang === "ar" ? "الصفحة الرئيسية" : "Home"}</a>
    <a href="/work/">${t.work}</a>
    <a href="/blog/">${t.blog}</a>
    <a href="${lang === "ar" ? "/en/video-editing/" : "/video-editing/"}">${lang === "ar" ? "English" : "العربي"}</a></div>
  </nav>
  <p>© ${YEAR} ${lang === "ar" ? "محمد المواردي" : "Mohamed Almawardy"} · <a href="https://www.instagram.com/justmo222" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/mawardy11" target="_blank" rel="noopener">Facebook</a> · <a href="https://www.behance.net/mohamedalmawar" target="_blank" rel="noopener">Behance</a> · WhatsApp 01065295984</p>
</footer>`;
};

const provider = { "@type": "ProfessionalService", "@id": `${ORIGIN}/#business`, name: "Mawardy | مواردي", url: `${ORIGIN}/`, telephone: "+201065295984" };
const crumbs = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
const crumbNav = (lang, items) => `<nav class="crumbs" aria-label="breadcrumb">${items.map(([n, href], i) => (i < items.length - 1 ? `<a href="${href}">${esc(n)}</a> <span>/</span> ` : `<span>${esc(n)}</span>`)).join("")}</nav>`;
const facts = (lang) => `<ul class="facts"><li><b>+90</b> ${T[lang].clients}</li><li><b>+8</b> ${T[lang].years}</li><li><b>+${Math.floor(VIDEOS.length / 10) * 10}</b> ${T[lang].vids}</li></ul>`;
const videoCard = (v, lang = "ar") => `<a class="ex ex-reel" href="/work/${v.slug}/"><img loading="lazy" src="/${esc(v.poster)}" alt="${esc(v.title[lang] || v.title.ar)}">
      <span class="ex-cap"><b>${esc(v.title[lang] || v.title.ar)}</b><span>${esc(v.group.title[lang] || v.group.title.ar)}</span></span><i class="play" aria-hidden="true"></i></a>`;
const imageCard = (it) => `<a class="ex${it.tall ? " ex-tall" : ""}" href="${esc(it.url)}" target="_blank" rel="noopener"><img loading="lazy" src="/${esc(it.img)}" alt="${esc(`${it.title} - ${it.sub}`)}">
      <span class="ex-cap"><b>${esc(it.title)}</b><span>${esc(it.sub)}</span></span></a>`;
const stepsBlock = (lang) => `<section class="block"><h2>${T[lang].steps}</h2><ol class="steps">
      ${STEPS[lang].map(([a, b], i) => `<li><span>0${i + 1}</span><b>${esc(a)}</b><p>${esc(b)}</p></li>`).join("\n      ")}
    </ol></section>`;
const faqBlock = (lang, faq) => `<section class="block"><h2>${T[lang].faq}</h2><div class="faq">
      ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("\n      ")}
    </div></section>`;
const faqSchema = (faq) => ({ "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
const ctaBlock = (lang, heading, waText) => `<section class="cta"><h2>${esc(heading)}</h2><p>${T[lang].ctaP}</p>
    <a class="btn btn-solid" href="${wa(waText)}" target="_blank" rel="noopener">WhatsApp: 01065295984</a></section>`;

// ---------- service pages ----------
const urls = [];
for (const s of SERVICES) {
  for (const lang of ["ar", "en"]) {
    const c = s[lang];
    const base = lang === "en" ? "/en" : "";
    const url = `${ORIGIN}${base}/${s.slug}/`;
    const alternates = { ar: `${ORIGIN}/${s.slug}/`, en: `${ORIGIN}/en/${s.slug}/`, "x-default": `${ORIGIN}/${s.slug}/` };
    const waText = lang === "ar" ? `أهلًا، عايز أعرف أسعار ${c.name}` : `Hi, I'd like prices for ${c.name}`;
    const examples = s.videos ? serviceVideos(s).map((v) => videoCard(v, lang)) : IMAGES[s.images](lang).map(imageCard);
    const others = SERVICES.filter((o) => o !== s).map((o) => `<a href="${base}/${o.slug}/">${esc(o[lang].name)}</a>`).join("\n      ");
    const inds = lang === "ar" ? INDUSTRIES.filter((i) => i.services.includes(s.slug)) : [];
    const body = `  ${crumbNav(lang, [[T[lang].home, lang === "en" ? "/" : "/"], [c.name]])}
  <section class="hero">
    <p class="kicker">${T[lang].kicker}</p>
    <h1>${esc(c.h1)}</h1>
    <p class="lead">${esc(c.lead)}</p>
    <div class="actions"><a class="btn btn-solid" href="${wa(waText)}" target="_blank" rel="noopener">${T[lang].ask}</a><a class="btn btn-line" href="#work">${T[lang].see}</a></div>
    ${facts(lang)}
  </section>
  <section class="block"><h2>${lang === "ar" ? `هتاخد إيه في ${esc(c.name)}؟` : "What you get"}</h2><ul class="gets">
      ${c.gets.map((g) => `<li>${esc(g)}</li>`).join("\n      ")}
    </ul></section>
  <section class="block" id="work"><h2>${lang === "ar" ? `من شغلي في ${esc(c.name)}` : `Selected work: ${esc(c.name)}`}</h2>
    <div class="examples${s.videos ? " is-video" : ""}">
      ${examples.join("\n      ")}
    </div>
    <p class="more"><a href="/">${T[lang].all}</a> · <a href="/work/">${T[lang].work}</a> · <a href="https://www.behance.net/mohamedalmawar" target="_blank" rel="noopener">Behance</a></p>
  </section>
  ${inds.length ? `<section class="block"><h2>${esc(c.name)} حسب مجالك</h2><nav class="other-links">${inds.map((i) => `<a href="/for/${i.slug}/">${esc(i.name)}</a>`).join("")}</nav></section>` : ""}
  ${stepsBlock(lang)}
  ${faqBlock(lang, c.faq)}
  ${ctaBlock(lang, lang === "ar" ? `عايز ${c.name} لمشروعك؟` : `Need ${c.name.toLowerCase()} for your business?`, waText)}
  <section class="block others"><h2>${T[lang].others}</h2><nav class="other-links">
      ${others}
    </nav></section>`;
    const schema = { "@context": "https://schema.org", "@graph": [
      { "@type": "Service", name: c.name, serviceType: c.name, description: c.desc, url, inLanguage: lang, areaServed: { "@type": "Country", name: "Egypt" }, provider },
      crumbs([[T[lang].home, `${ORIGIN}/`], [c.name, url]]), faqSchema(c.faq)] };
    write(`${base.slice(1)}${base ? "/" : ""}${s.slug}`, shell({ lang, title: c.title, desc: c.desc, url, alternates, schema, body }));
    urls.push({ loc: url, alternates });
  }
}

// ---------- industry pages ----------
for (const ind of INDUSTRIES) {
  const url = `${ORIGIN}/for/${ind.slug}/`;
  const vids = industryVideos(ind);
  const extras = (ind.extras || []).flatMap((e) => IMAGES[e.list]("ar").filter((x) => x.url.toLowerCase().includes(e.match) || x.img.toLowerCase().includes(e.match)));
  const waText = `أهلًا، عايز فيديوهات ${li(ind.name)}`;
  const body = `  ${crumbNav("ar", [["مواردي", "/"], ["مجالات"], [ind.name]].filter((x, i) => i !== 1))}
  <section class="hero">
    <p class="kicker">مواردي ${esc(li(ind.name))}</p>
    <h1>${esc(ind.h1)}</h1>
    <p class="lead">${esc(ind.lead)}</p>
    <div class="actions"><a class="btn btn-solid" href="${wa(waText)}" target="_blank" rel="noopener">${T.ar.ask}</a><a class="btn btn-line" href="#work">${T.ar.see}</a></div>
    ${facts("ar")}
  </section>
  <section class="block"><h2>هعملك إيه؟</h2><ul class="gets">
      ${ind.points.map((g) => `<li>${esc(g)}</li>`).join("\n      ")}
    </ul></section>
  <section class="block" id="work"><h2>من شغلي ${esc(li(ind.name))}</h2>
    <div class="examples is-video">
      ${vids.map((v) => videoCard(v)).join("\n      ")}
    </div>
    ${extras.length ? `<div class="examples" style="margin-top:16px">${extras.map(imageCard).join("")}</div>` : ""}
  </section>
  <section class="block"><h2>الخدمات المناسبة ${esc(li(ind.name))}</h2><nav class="other-links">
      ${ind.services.map((sl) => SERVICES.find((s) => s.slug === sl)).map((s) => `<a href="/${s.slug}/">${esc(s.ar.name)}</a>`).join("\n      ")}
    </nav></section>
  ${BLOG.filter((b) => b.industry === ind.slug).map((b) => `<section class="block"><h2>اقرا كمان</h2><nav class="other-links"><a href="/blog/${b.slug}/">${esc(b.title)}</a></nav></section>`).join("")}
  ${stepsBlock("ar")}
  ${ctaBlock("ar", `عايز فيديوهات ${li(ind.name)}؟`, waText)}
  <section class="block others"><h2>مجالات تانية</h2><nav class="other-links">
      ${INDUSTRIES.filter((o) => o !== ind).map((o) => `<a href="/for/${o.slug}/">${esc(o.name)}</a>`).join("\n      ")}
    </nav></section>`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Service", name: ind.h1, serviceType: "Video production", description: ind.desc, url, areaServed: { "@type": "Country", name: "Egypt" }, audience: { "@type": "BusinessAudience", name: ind.name }, provider },
    crumbs([["مواردي", `${ORIGIN}/`], [ind.name, url]])] };
  write(`for/${ind.slug}`, shell({ title: ind.title, desc: ind.desc, url, schema, body }));
  urls.push({ loc: url });
}

// ---------- one page per video ----------
const videoObj = (v, url) => ({ "@type": "VideoObject", name: v.title.ar, alternateName: v.title.en, description: `${v.title.ar}. ${v.group.desc.ar}`,
  thumbnailUrl: abs(v.poster), contentUrl: v.video, uploadDate: v.date, inLanguage: "ar", url, creator: { "@id": `${ORIGIN}/#person` } });
for (const v of VIDEOS) {
  const url = `${ORIGIN}/work/${v.slug}/`;
  const ind = industryOf(v);
  const svc = SERVICES.find((s) => s.slug === (MOTION_GROUPS.includes(v.group.title.ar) ? "motion-graphics" : "video-editing"));
  const related = VIDEOS.filter((o) => o !== v && o.group === v.group).slice(0, 8);
  const more = related.length < 4 && ind ? industryVideos(ind, 8).filter((o) => o !== v && !related.includes(o)).slice(0, 8 - related.length) : [];
  const body = `  ${crumbNav("ar", [["مواردي", "/"], ["كل الفيديوهات", "/work/"], [v.title.ar]])}
  <article class="reel">
    <div class="reel-player"><video controls playsinline preload="none" poster="/${esc(v.poster)}" src="${esc(v.video)}"></video></div>
    <div class="reel-info">
      <p class="kicker">${esc(v.group.title.ar)}${v.topic ? ` · ${esc(v.topic)}` : ""}</p>
      <h1>${esc(v.title.ar)}</h1>
      ${v.title.en ? `<p class="reel-en" lang="en" dir="ltr">${esc(v.title.en)}</p>` : ""}
      <p class="lead">${esc(v.group.desc.ar)}</p>
      <div class="actions"><a class="btn btn-solid" href="${wa(`أهلًا، شفت فيديو «${v.title.ar}» وعايز زيه`)}" target="_blank" rel="noopener">عايز فيديو زي ده</a></div>
      <nav class="other-links tight">
        <a href="/${svc.slug}/">${esc(svc.ar.name)}</a>
        ${ind ? `<a href="/for/${ind.slug}/">فيديوهات ${esc(li(ind.name))}</a>` : ""}
      </nav>
    </div>
  </article>
  ${related.length + more.length ? `<section class="block"><h2>فيديوهات تانية</h2><div class="examples is-video">
      ${[...related, ...more].map((o) => videoCard(o)).join("\n      ")}
    </div></section>` : ""}
  ${ctaBlock("ar", "عايز فيديو زي ده لبيزنسك؟", `أهلًا، شفت فيديو «${v.title.ar}» وعايز زيه`)}`;
  const schema = { "@context": "https://schema.org", "@graph": [videoObj(v, url), crumbs([["مواردي", `${ORIGIN}/`], ["كل الفيديوهات", `${ORIGIN}/work/`], [v.title.ar, url]])] };
  write(`work/${v.slug}`, shell({ title: `${v.title.ar} | ${v.group.title.ar} | مونتاج مواردي`, desc: `${v.title.ar}: ${v.group.desc.ar}`.slice(0, 300), url, schema, body, image: v.poster }));
  urls.push({ loc: url });
}
{
  const url = `${ORIGIN}/work/`;
  const body = `  ${crumbNav("ar", [["مواردي", "/"], ["كل الفيديوهات"]])}
  <section class="hero"><p class="kicker">البورتفوليو</p><h1>كل الفيديوهات: ريلز وإعلانات وموشن جرافيك</h1>
    <p class="lead">${VIDEOS.length} فيديو في ${SITE.videoGroups.length} مجموعة لعيادات وعقارات ومطاعم وجيمات وبراندات ووكالات. اضغط على أي فيديو تتفرج عليه.</p></section>
  ${SITE.videoGroups.map((g) => { const list = byGroup(g.title.ar); return list.length ? `<section class="block"><h2>${esc(g.title.ar)} <small>${list.length}</small></h2><p class="more" style="margin:-12px 0 18px">${esc(g.desc.ar)}</p><div class="examples is-video">
      ${list.map((v) => videoCard(v)).join("\n      ")}
    </div></section>` : ""; }).join("\n  ")}
  ${ctaBlock("ar", "عايز فيديو لبيزنسك؟", "أهلًا، عايز أعرف أسعار الفيديوهات")}`;
  const schema = { "@context": "https://schema.org", "@graph": [{ "@type": "CollectionPage", name: "كل الفيديوهات", url, mainEntity: { "@type": "ItemList", numberOfItems: VIDEOS.length, itemListElement: VIDEOS.slice(0, 50).map((v, i) => ({ "@type": "ListItem", position: i + 1, name: v.title.ar, url: `${ORIGIN}/work/${v.slug}/` })) } }, crumbs([["مواردي", `${ORIGIN}/`], ["كل الفيديوهات", url]])] };
  write("work", shell({ title: "كل الفيديوهات: ريلز وإعلانات وموشن جرافيك | محمد المواردي", desc: `${VIDEOS.length} فيديو من شغل محمد المواردي: ريلز وإعلانات وموشن جرافيك لعيادات وعقارات ومطاعم وجيمات وبراندات.`, url, schema, body }));
  urls.push({ loc: url });
}

// ---------- blog ----------
const person = { "@type": "Person", "@id": `${ORIGIN}/#person`, name: "Mohamed Almawardy", alternateName: "محمد المواردي", url: `${ORIGIN}/` };
for (const b of BLOG) {
  const url = `${ORIGIN}/blog/${b.slug}/`;
  const ind = INDUSTRIES.find((i) => i.slug === b.industry);
  const vids = ind ? industryVideos(ind, 4) : [];
  b.date = b.date || TODAY;
  const body = `  ${crumbNav("ar", [["مواردي", "/"], ["مقالات", "/blog/"], [b.title]])}
  <article class="post">
    <p class="kicker">مقالات مواردي · ${b.date}</p>
    <h1>${esc(b.title)}</h1>
    <p class="lead">${esc(b.desc)}</p>
    ${b.body.map(([tag, text]) => (Array.isArray(text) ? `<${tag}>${text.map((t) => `<li>${esc(t)}</li>`).join("")}</${tag}>` : `<${tag}>${esc(text)}</${tag}>`)).join("\n    ")}
    <p class="byline">كتبها <a href="/">محمد المواردي</a>، مونتير ومصمم موشن جرافيك، +90 عميل و+8 سنين خبرة.</p>
  </article>
  ${vids.length ? `<section class="block"><h2>أمثلة من شغلي</h2><div class="examples is-video">${vids.map((v) => videoCard(v)).join("")}</div>${ind ? `<p class="more"><a href="/for/${ind.slug}/">كل فيديوهات ${esc(ind.name)}</a></p>` : ""}</section>` : ""}
  ${ind ? `<section class="block"><h2>خدمات مرتبطة</h2><nav class="other-links">${ind.services.map((sl) => SERVICES.find((x) => x.slug === sl)).map((x) => `<a href="/${x.slug}/">${esc(x.ar.name)}</a>`).join("")}<a href="/for/${ind.slug}/">فيديوهات ${esc(li(ind.name))}</a></nav></section>` : ""}
  ${ctaBlock("ar", "عايز حد يعملهولك؟", `أهلًا، قريت مقالة «${b.title}» وعايز أعرف الأسعار`)}
  <section class="block others"><h2>مقالات تانية</h2><nav class="other-links">${BLOG.filter((o) => o !== b).map((o) => `<a href="/blog/${o.slug}/">${esc(o.title)}</a>`).join("")}</nav></section>`;
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", headline: b.title, description: b.desc, url, datePublished: b.date, dateModified: b.date, inLanguage: "ar", author: person, publisher: person, image: `${ORIGIN}/assets/img/og-image.jpg`, mainEntityOfPage: url },
    crumbs([["مواردي", `${ORIGIN}/`], ["مقالات", `${ORIGIN}/blog/`], [b.title, url]])] };
  write(`blog/${b.slug}`, shell({ title: `${b.title} | مواردي`, desc: b.desc, url, schema, body }));
  urls.push({ loc: url });
}
{
  const url = `${ORIGIN}/blog/`;
  const body = `  ${crumbNav("ar", [["مواردي", "/"], ["مقالات"]])}
  <section class="hero"><p class="kicker">مقالات</p><h1>مقالات عن الفيديو والتسويق لأصحاب البيزنس</h1>
    <p class="lead">نصايح عملية عن الريلز والمونتاج والموشن جرافيك والهوية البصرية، مكتوبة لأصحاب البيزنس.</p></section>
  <section class="block"><div class="posts-list">
    ${[...BLOG].reverse().map((b) => `<a class="post-card" href="/blog/${b.slug}/"><b>${esc(b.title)}</b><span>${esc(b.desc)}</span></a>`).join("\n    ")}
  </div></section>`;
  const schema = { "@context": "https://schema.org", "@graph": [{ "@type": "Blog", name: "مقالات مواردي", url, author: person }, crumbs([["مواردي", `${ORIGIN}/`], ["مقالات", url]])] };
  write("blog", shell({ title: "مقالات عن الفيديو والريلز والتسويق | مواردي", desc: "نصايح عملية لأصحاب البيزنس عن الريلز والمونتاج والموشن جرافيك والهوية البصرية.", url, schema, body }));
  urls.push({ loc: url });
}

// ---------- sitemaps + robots ----------
const altXml = (a) => (a ? Object.entries(a).map(([hl, href]) => `\n    <xhtml:link rel="alternate" hreflang="${hl}" href="${href}"/>`).join("") : "");
fs.writeFileSync(path.join(DOCS, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${ORIGIN}/</loc><lastmod>${TODAY}</lastmod></url>
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${TODAY}</lastmod>${altXml(u.alternates)}</url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(DOCS, "sitemap-video.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${VIDEOS.map((v) => `  <url><loc>${ORIGIN}/work/${v.slug}/</loc>
    <video:video>
      <video:thumbnail_loc>${esc(abs(v.poster))}</video:thumbnail_loc>
      <video:title>${esc(v.title.ar)}</video:title>
      <video:description>${esc(`${v.title.ar}. ${v.group.desc.ar}`.slice(0, 2000))}</video:description>
      <video:content_loc>${esc(v.video)}</video:content_loc>
      <video:publication_date>${v.date}</video:publication_date>
    </video:video>
  </url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(DOCS, "robots.txt"), `User-agent: *
Allow: /

Sitemap: ${ORIGIN}/sitemap.xml
Sitemap: ${ORIGIN}/sitemap-video.xml
`);

// ---------- llms.txt (a plain summary for AI search engines) ----------
fs.writeFileSync(path.join(DOCS, "llms.txt"), `# Mawardy | مواردي — Mohamed Almawardy (محمد المواردي)

> Video editor, motion designer, graphic designer and web developer based in Egypt, working with clients in Egypt and the Gulf. 90+ clients, 8+ years, ${VIDEOS.length} videos in the portfolio. Prices are sent on request via WhatsApp +201065295984.

## Services
${SERVICES.map((s) => `- [${s.en.name} / ${s.ar.name}](${ORIGIN}/${s.slug}/): ${s.en.desc}`).join("\n")}

## Industries (Arabic)
${INDUSTRIES.map((i) => `- [${i.name}](${ORIGIN}/for/${i.slug}/): ${i.desc}`).join("\n")}

## Articles (Arabic)
${BLOG.map((b) => `- [${b.title}](${ORIGIN}/blog/${b.slug}/): ${b.desc}`).join("\n")}

## Portfolio
- [All videos](${ORIGIN}/work/)
- [Behance](https://www.behance.net/mohamedalmawar)
- [Instagram](https://www.instagram.com/justmo222)
`);

// ---------- footer links on the home page ----------
const home = path.join(DOCS, "index.html");
let html = fs.readFileSync(home, "utf8");
const block = `<nav class="foot-services" aria-label="الخدمات">
${SERVICES.map((s) => `    <a href="${s.slug}/">${esc(s.ar.name)}</a>`).join("\n")}
${INDUSTRIES.map((i) => `    <a href="for/${i.slug}/">فيديوهات ${esc(li(i.name))}</a>`).join("\n")}
    <a href="work/">كل الفيديوهات</a>
    <a href="blog/">مقالات</a>
    <a href="en/video-editing/">English</a>
  </nav>`;
html = html.replace(/<nav class="foot-services"[\s\S]*?<\/nav>/, block);
fs.writeFileSync(home, html);

console.log(`services ${SERVICES.length * 2}, industries ${INDUSTRIES.length}, videos ${VIDEOS.length}, blog ${BLOG.length}, sitemap ${urls.length + 1} urls`);
