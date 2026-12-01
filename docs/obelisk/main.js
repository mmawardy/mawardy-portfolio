// ============================================================
//  OBELISK — animation + logic (Arabic & English)
// ============================================================
(() => {
  const D = window.OB;
  const WORKS = window.OB_WORKS || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = !!window.gsap;
  const EN = document.documentElement.lang === "en";
  const RTL = !EN;
  const L = (v) => (v && typeof v === "object" && ("ar" in v || "en" in v) ? (EN ? v.en : v.ar) : v);
  const num = (n) => Math.round(n).toLocaleString(EN ? "en-US" : "ar-EG");
  const egp = (n) => (EN ? `EGP ${num(n)}` : `${num(n)} جنيه`);
  const pct = (p) => (EN ? `${p}%` : `${num(p)}٪`);
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  const arrow = '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const playIcon = '<span class="play"><svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z"/></svg></span>';
  const wa = (text, n = D.whatsapp) => `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
  const page = (ar, en) => (EN ? en : ar);
  // Arabic counted noun: قطعة واحدة / قطعتين / ٣–١٠ قطع / ١١+ قطعة
  const qt = (n) => (n === 1 ? "قطعة واحدة" : n === 2 ? "قطعتين" : n >= 3 && n <= 10 ? `${num(n)} قطع` : `${num(n)} قطعة`);

  const T = EN ? {
    from: "from ", piece: (n) => `${num(n)} ${n === 1 ? "piece" : "pieces"}`, perPiece: (a, b) => `That's EGP ${num(a)} a piece instead of ${num(b)}`,
    perVideo: (a, b) => `That's EGP ${num(a)} per video + thumbnail instead of ${num(b)}`, hot: "Most popular", choose: (n) => `Choose ${n}`,
    pkgMsg: (n, t, p, l) => `Hi Obelisk 👋\nI'd like the ${n} package (${t}) for ${p}.\n${l}`, add: "Add to my package +",
    singleTitle: "Services & prices", singleSub: "Every service priced on its own, from identity to content. Tap “Add” to build your package.",
    empty: "Nothing picked yet. Start with the + next to any service.", lessAria: "Less", moreAria: "More", addAria: (n) => `Add ${n}`, countAria: (n) => `Number of ${n}`,
    added: (n) => `“${n}” added to your package`, pickFirst: "Pick at least one service first", nothing: "You haven't picked anything yet",
    copied: "Order copied ✓", copyFail: "Couldn't copy. Try WhatsApp instead.",
    meterStart: (m, p) => `Pick ${m} pieces to unlock ${p} off`, meterNext: (n, p) => `Add ${n} more to unlock ${p} off`,
    meterHalf: (n) => `${n} more and the price drops by half`, meterDone: "Price cut in half on your package ✓",
    unlocked: (p) => `Unlocked: ${p} off`, halfToast: "The price just dropped by half!", excluded: "Website and app aren't counted toward discounts.",
    disc: (p) => `${p} discount`, total: "Total", totalFrom: "Total (starting from)",
    order: (lines, c) => `Hi Obelisk 👋\nI'd like a custom package:\n${lines}\nPieces: ${num(c.count)}\nSubtotal: ${egp(c.sub)}` + (c.disc ? `\n${pct(c.tier.percent)} discount: - ${egp(c.disc)}\nTotal: ${c.from ? "from " : ""}${egp(c.total)}` : ""),
    fromTag: " (from)", contact: "Hi Obelisk 👋 I'd like to talk about a project.", more: "Show more work", view: "VIEW", play: "PLAY",
    catName: { reels: "Reel", motion: "Motion", identity: "Identity", social: "Social" }, endTitle: "That's just a slice.<br>The full portfolio is below.", endBtn: "Keep browsing",
    profile: "Profile", skills: "Tools & skills", owners: "owners",
  } : {
    from: "يبدأ من ", piece: (n) => qt(n), perPiece: (a, b) => `يعني ${num(a)} جنيه للقطعة بدل ${num(b)}`,
    perVideo: (a, b) => `يعني ${num(a)} جنيه للفيديو بالثمبنيل بدل ${num(b)}`, hot: "الأكثر طلبًا", choose: (n) => `اختار ${n}`,
    pkgMsg: (n, t, p, l) => `أهلاً أوبليسك 👋\nعايز أشترك في باقة ${n} (${t}) بـ ${p}.\n${l}`, add: "ضيفها لباقتي +",
    singleTitle: "الخدمات والأسعار", singleSub: "كل خدمة بسعرها لوحدها، من الهوية لحد المحتوى. دوس «ضيفها» وابني باقتك.",
    empty: "لسه ما اخترتش حاجة. ابدأ بعلامة + جنب أي خدمة.", lessAria: "أقل", moreAria: "أكتر", addAria: (n) => `إضافة ${n}`, countAria: (n) => `عدد ${n}`,
    added: (n) => `اتضافت «${n}» لباقتك`, pickFirst: "اختار خدمة واحدة على الأقل الأول", nothing: "لسه ما اخترتش حاجة",
    copied: "اتنسخ الطلب ✓", copyFail: "ما قدرتش أنسخ، جرّب واتساب",
    meterStart: (m, p) => `اختار ${qt(m)} وافتح خصم ${p}`, meterNext: (n, p) => `ضيف ${qt(n)} كمان وافتح خصم ${p}`,
    meterHalf: (n) => `ضيف ${qt(n)} كمان والسعر ينزل للنص`, meterDone: "السعر نزل للنص على باقتك ✓",
    unlocked: (p) => `اتفتحلك خصم ${p}`, halfToast: "مبروك! السعر نزل للنص", excluded: "الموقع والأبلكيشن مش داخلين في عدد القطع ولا في الخصم.",
    disc: (p) => `خصم ${p}`, total: "الإجمالي", totalFrom: "الإجمالي (يبدأ من)",
    order: (lines, c) => `أهلاً أوبليسك 👋\nعايز أطلب باقة مخصصة:\n${lines}\nعدد القطع: ${num(c.count)}\nالإجمالي: ${egp(c.sub)}` + (c.disc ? `\nخصم ${pct(c.tier.percent)}: - ${egp(c.disc)}\nالإجمالي بعد الخصم: ${c.from ? "يبدأ من " : ""}${egp(c.total)}` : ""),
    fromTag: " (يبدأ من)", contact: "أهلاً أوبليسك 👋 عايز أتكلم عن مشروع.", more: "اعرض شغل أكتر", view: "VIEW", play: "PLAY",
    catName: { reels: "ريلز", motion: "موشن", identity: "هوية", social: "سوشيال" }, endTitle: "ده جزء صغير.<br>الباقي في البورتفوليو تحت.", endBtn: "كمّل تفرّج",
    profile: "البروفايل", skills: "الأدوات والمهارات", owners: "أصحاب",
  };

  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  let toastT;
  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 2800);
  }
  // uniform card: blurred copy fills the frame, the full image sits on top uncropped
  const fig = (w) => `<img class="bg" src="${w.img}" alt="" aria-hidden="true" loading="lazy" decoding="async"><img class="fg" src="${w.img}" alt="${L({ ar: w.t, en: w.te })}" width="${w.w}" height="${w.h}" loading="lazy" decoding="async">`;
  const title = (w) => (EN ? w.te : w.t);
  const sub = (w) => (EN ? w.se : w.s);

  // ================= RENDER =================
  const svcGrid = $("#svcGrid");
  if (svcGrid) {
    svcGrid.innerHTML = D.services.map((g, i) => `
      <article class="svc" data-tilt>
        <div class="svc-num"><span>0${i + 1}</span><span>${g.tag}</span></div>
        <div class="svc-icon"><img src="assets/motifs/${g.motif}.svg" alt=""></div>
        <h3>${L(g.group)}</h3>
        <ul>${g.items.map((it) => `<li><span>${L(it.name)}<small>${L(it.note)}</small></span><b>${it.from ? T.from : ""}${egp(it.price)}</b></li>`).join("")}</ul>
      </article>`).join("");
  }

  // featured horizontal
  const featured = D.featured.map((f) => WORKS.find((w) => w.img.endsWith("/" + f))).filter(Boolean);
  const htrack = $("#htrack");
  if (htrack) {
    htrack.innerHTML = featured.map((w, i) => `
      <article class="hcard" data-view data-idx="${i}" data-src="featured">
        <span class="tag">${T.catName[w.cat]}</span>
        ${w.video ? playIcon : ""}
        ${fig(w)}
        <div class="hcard-info"><b>${title(w)}</b><span>${sub(w)}</span></div>
      </article>`).join("") + `
      <div class="hscroll-end"><h3 class="h-m">${T.endTitle}</h3><a class="btn magnetic" href="#wall">${T.endBtn} ${arrow}</a></div>`;
  }

  // wall with filters + pagination
  const wall = $("#wall");
  const PAGE = 24;
  let wallFilter = "all", wallShown = PAGE, wallList = WORKS;
  function renderWall(animateFrom = 0) {
    if (!wall) return;
    wallList = wallFilter === "all" ? WORKS : WORKS.filter((w) => w.cat === wallFilter);
    const slice = wallList.slice(0, wallShown);
    wall.innerHTML = slice.map((w, i) => `
      <article class="wcard" data-view data-idx="${i}" data-src="wall">
        ${w.video ? playIcon : ""}
        ${fig(w)}
        <div class="cap"><small>${T.catName[w.cat]} · ${sub(w)}</small>${title(w)}</div>
      </article>`).join("");
    const more = $("#wallMore");
    if (more) { more.style.display = wallShown < wallList.length ? "" : "none"; $("span", more).textContent = `${T.more} (${num(wallList.length - wallShown)})`; }
    bindHoverPlay();
    if (hasGSAP && !reduce) {
      const cards = $$(".wcard", wall).slice(animateFrom);
      gsap.fromTo(cards, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: .035, ease: "expo.out", clearProps: "transform" });
    }
    if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60);
  }
  renderWall();
  const moreBtn = $("#wallMore");
  if (moreBtn) moreBtn.addEventListener("click", () => { const from = wallShown; wallShown += PAGE; renderWall(from); });
  const filters = $("#filters");
  if (filters) filters.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", filters).forEach((x) => x.classList.toggle("is-on", x === b));
    wallFilter = b.dataset.f; wallShown = PAGE; renderWall();
  });

  function bindHoverPlay() {
    if (!fine) return;
    $$(".wcard", wall).forEach((card) => {
      const item = wallList[+card.dataset.idx];
      if (!item || !item.video) return;
      let v, timer;
      card.addEventListener("mouseenter", () => {
        timer = setTimeout(() => {
          if (!v) { v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.src = item.video; card.appendChild(v); v.addEventListener("playing", () => card.classList.add("is-playing")); }
          v.play().catch(() => {});
        }, 220);
      });
      card.addEventListener("mouseleave", () => { clearTimeout(timer); if (v) { v.pause(); card.classList.remove("is-playing"); } });
    });
  }
  const source = (src) => (src === "featured" ? featured : wallList);

  // clients
  const ct = $("#clientsTrack");
  if (ct) {
    const row = D.clients.map((c) => `<img src="assets/clients/${c}.png" alt="${c.replace(/^\d+-/, "").replace(/-/g, " ")}" loading="lazy">`).join("");
    ct.innerHTML = row + row;
  }

  // owners (home)
  const about = page("about.html", "about-en.html");
  const duo = $("#duo");
  if (duo) {
    duo.innerHTML = D.team.map((p) => `
      <article class="person" data-reveal>
        <div class="sun"></div>
        <img class="ph" src="${p.photo}" alt="${L(p.name)}" loading="lazy">
        <div class="meta">
          <span class="badge">${L(p.role)}</span>
          <h3>${L(p.name)}</h3>
          <span class="craft en">${p.craft}</span>
          <a class="btn cream" href="${about}#${p.id}" data-transition>${T.profile} ${arrow}</a>
        </div>
      </article>`).join("");
  }

  // profiles (about page)
  const profiles = $("#profiles");
  if (profiles) {
    profiles.innerHTML = D.team.map((p, i) => `
      <section class="sec" id="${p.id}" style="${i ? "padding-top:0" : ""}">
        <div class="wrap profile ${i % 2 ? "rev" : ""}">
          <div class="p-visual" data-reveal>
            <div class="sun"></div>
            <img src="${p.photo}" alt="${L(p.name)}">
            <span class="p-name">${p.name.en.toUpperCase()}</span>
          </div>
          <div class="p-body">
            <div class="p-head">
              <span class="badge dark">${L(p.role)}</span>
              <h2 class="h-l" data-split="lines">${L(p.name)}</h2>
              <span class="role en">${p.craft}</span>
            </div>
            <p class="lead" data-fade>${L(p.bio)}</p>
            <div class="p-stats">${p.stats.map((s) => `<div data-fade><b><span data-count="${s.v}">0</span>${s.s === "K+" && !EN ? '<small class="unit">ألف</small>+' : s.s}</b><span>${L(s.l)}</span></div>`).join("")}</div>
            <div data-fade><h4 class="p-sub">${T.skills}</h4><div class="chips">${p.skills.map((s) => `<span>${L(s)}</span>`).join("")}</div></div>
            <div class="tl" data-fade>${p.timeline.map((t) => `<div class="tl-item"><span class="y">${L(t.y)}</span><div><h5>${L(t.t)}</h5><p>${L(t.d)}</p></div></div>`).join("")}</div>
            <div class="p-links" data-fade>${p.links.map((l) => `<a href="${l.u}" target="_blank" rel="noopener">${L(l.n)} ↗</a>`).join("")}</div>
          </div>
        </div>
      </section>`).join("");
  }

  // ================= PACKAGES =================
  const panels = $("#pkgPanels");
  if (panels) {
    const P = D.packages;
    const pkgCard = (k, p) => `
      <article class="pkg ${p.tone}" data-tilt>
        ${p.hot ? `<span class="hot">${T.hot}</span>` : ""}
        <span class="name en">${p.name}</span>
        <div class="price"><b>${num(p.price)}</b><span>${EN ? "EGP" : "جنيه"}</span></div>
        <span class="per">${p.pieces ? T.perPiece(p.price / p.pieces, 1000) : T.perVideo(p.price / p.videos, 4000)}</span>
        <ul>${L(p.lines).map((l) => `<li>${l}</li>`).join("")}</ul>
        <a class="btn ${p.tone === "orange" ? "dark-btn" : ""} full magnetic" target="_blank" rel="noopener"
           href="${wa(T.pkgMsg(p.name, L(P[k].title), egp(p.price), L(p.lines).join(" · ")))}">${T.choose(p.name)} ${arrow}</a>
      </article>`;
    const pkgPanel = (k, on) => `
      <div class="pkg-panel ${on ? "is-on" : ""}" data-panel="${k}">
        <div class="pkg-banner"><span class="eyebrow">${P[k].tag}</span><h3>${L(P[k].title)}</h3><p>${L(P[k].sub)}</p></div>
        <div class="pkg-grid">${P[k].list.map((p) => pkgCard(k, p)).join("")}</div>
        <div class="pkg-note"><b>${L(P[k].noteTitle)}</b><span>${L(P[k].note)}</span></div>
      </div>`;
    const single = `
      <div class="pkg-panel" data-panel="single">
        <div class="pkg-banner"><span class="eyebrow">INDIVIDUAL SERVICES</span><h3>${T.singleTitle}</h3><p>${T.singleSub}</p></div>
        <div class="single-grid">${D.services.flatMap((g) => g.items.map((it) => `
          <div class="single">
            <small>${g.tag}</small><h4>${L(it.name)}</h4><span class="note">${L(it.note)}</span>
            <div class="p">${it.from ? `<em class="from">${T.from}</em>` : ""}${num(it.price)}<em>${EN ? "EGP" : "جنيه"}</em></div>
            <button class="btn dark-btn" data-add="${it.id}">${T.add}</button>
          </div>`)).join("")}</div>
      </div>`;
    panels.innerHTML = pkgPanel("content", true) + pkgPanel("youtube") + single;

    const tabs = $("#tabs"), pill = $(".pill", tabs);
    const movePill = (b) => { pill.style.width = b.offsetWidth + "px"; pill.style.left = b.offsetLeft + "px"; pill.style.top = b.offsetTop + "px"; pill.style.height = b.offsetHeight + "px"; };
    $$("button", tabs).forEach((b) => b.addEventListener("click", () => {
      $$("button", tabs).forEach((x) => x.classList.toggle("is-on", x === b));
      movePill(b);
      $$(".pkg-panel").forEach((p) => p.classList.toggle("is-on", p.dataset.panel === b.dataset.tab));
      const on = $(`.pkg-panel[data-panel="${b.dataset.tab}"]`);
      if (hasGSAP && !reduce) gsap.from($$(".pkg, .single, .pkg-banner, .pkg-note", on), { y: 40, opacity: 0, duration: .8, stagger: .06, ease: "expo.out" });
      bindTilt(on); bindMagnetic(on);
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }));
    requestAnimationFrame(() => movePill($("button.is-on", tabs)));
    addEventListener("resize", () => movePill($("button.is-on", tabs)));
    document.fonts && document.fonts.ready.then(() => movePill($("button.is-on", tabs)));
  }

  // ================= BUILDER =================
  const bList = $("#bList");
  const qty = {};
  const allItems = D.services.flatMap((g) => g.items);
  const byId = Object.fromEntries(allItems.map((i) => [i.id, i]));
  const tiers = [...D.tiers].sort((a, b) => a.min - b.min);
  let lastTier = 0, dockVisible = false;
  const shown = {};

  if (bList) {
    const t0 = tiers[0], tN = tiers[tiers.length - 1];
    const rule = $("#discRule");
    if (rule) rule.innerHTML = EN
      ? `Reach <b>${t0.min} pieces</b> and get <b>${t0.percent}% off</b>. Reach <b>${tN.min}</b> and the price <b>drops by half</b>. Website and app aren't included in the count or the discount.`
      : `لما توصل <b>${qt(t0.min)}</b> بتاخد <b>خصم ${pct(t0.percent)}</b>، ولما توصل <b>${qt(tN.min)}</b> <b>السعر بينزل للنص</b>. الموقع والأبلكيشن مش داخلين في العد ولا في الخصم.`;
    const marks = $("#meterMarks");
    if (marks) marks.innerHTML = tiers.map((t) => `<span style="inset-inline-start:${(t.min / tN.min) * 100}%"><i></i>${num(t.min)}</span>`).join("");

    bList.innerHTML = D.services.map((g) => `
      <div class="b-group" data-fade>
        <h4><span class="en">${g.tag}</span> ${L(g.group)}</h4>
        <div class="b-items">${g.items.map((it) => `
          <div class="b-item" data-id="${it.id}">
            <div class="b-txt"><b>${L(it.name)}</b><small>${L(it.note)} · <span class="pr">${it.from ? T.from : ""}${egp(it.price)}</span>${it.noDiscount ? `<em class="nodisc">${EN ? "not counted in discounts" : "خارج الخصم"}</em>` : ""}</small></div>
            ${it.from
              ? `<button class="toggle" aria-pressed="false" aria-label="${T.addAria(L(it.name))}" data-toggle="${it.id}"><i></i></button>`
              : `<div class="stepper"><button class="minus" data-step="-1" data-id="${it.id}" aria-label="${T.lessAria}">−</button><input type="number" min="0" max="999" value="0" inputmode="numeric" data-input="${it.id}" aria-label="${T.countAria(L(it.name))}"><button class="plus" data-step="1" data-id="${it.id}" aria-label="${T.moreAria}">+</button></div>`}
          </div>`).join("")}</div>
      </div>`).join("");

    bList.addEventListener("click", (e) => {
      const s = e.target.closest("[data-step]");
      if (s) { setQty(s.dataset.id, (qty[s.dataset.id] || 0) + +s.dataset.step); pop(s); }
      const t = e.target.closest("[data-toggle]");
      if (t) setQty(t.dataset.toggle, qty[t.dataset.toggle] ? 0 : 1);
    });
    bList.addEventListener("input", (e) => {
      const i = e.target.closest("[data-input]");
      if (i) setQty(i.dataset.input, parseInt(i.value || "0", 10), true);
    });
    document.addEventListener("click", (e) => {
      const a = e.target.closest("[data-add]");
      if (!a) return;
      const it = byId[a.dataset.add];
      setQty(it.id, it.from ? 1 : (qty[it.id] || 0) + 1);
      toast(T.added(L(it.name)));
      scrollToEl("#builder");
    });
    $("#resetBtn").addEventListener("click", () => { Object.keys(qty).forEach((k) => (qty[k] = 0)); syncInputs(); update(); });
    $("#orderBtn").addEventListener("click", () => {
      const c = calc();
      if (!c.lines.length) { toast(T.pickFirst); return; }
      window.open(wa(orderText(c)), "_blank", "noopener");
    });
    $("#copyBtn").addEventListener("click", async () => {
      const c = calc();
      if (!c.lines.length) { toast(T.nothing); return; }
      try { await navigator.clipboard.writeText(orderText(c)); toast(T.copied); } catch (e) { toast(T.copyFail); }
    });
    update();
  }

  function pop(el) { if (hasGSAP && !reduce) gsap.fromTo(el, { scale: .8 }, { scale: 1, duration: .5, ease: "elastic.out(1,.4)" }); }
  function setQty(id, v, fromInput) {
    const it = byId[id];
    v = Math.max(0, Math.min(it.from ? 1 : 999, isNaN(v) ? 0 : v));
    qty[id] = v;
    if (!fromInput) syncInputs();
    update();
  }
  function syncInputs() {
    $$("[data-input]").forEach((i) => (i.value = qty[i.dataset.input] || 0));
    $$("[data-toggle]").forEach((t) => t.setAttribute("aria-pressed", qty[t.dataset.toggle] ? "true" : "false"));
  }

  function calc() {
    const lines = allItems.filter((i) => qty[i.id] > 0).map((i) => ({ ...i, q: qty[i.id], sum: qty[i.id] * i.price }));
    const eligible = lines.filter((l) => !l.noDiscount);
    const count = eligible.reduce((a, l) => a + l.q, 0);
    const eligibleSub = eligible.reduce((a, l) => a + l.sum, 0);
    const sub = lines.reduce((a, l) => a + l.sum, 0);
    const tier = [...tiers].reverse().find((t) => count >= t.min) || null;
    const disc = tier ? eligibleSub * tier.percent / 100 : 0;
    return { lines, count, sub, disc, total: sub - disc, tier, from: lines.some((l) => l.from) };
  }

  function orderText(c) {
    const lines = c.lines.map((l) => `• ${l.from ? "" : num(l.q) + " × "}${L(l.name)}${l.from ? T.fromTag : ""} = ${egp(l.sum)}`).join("\n");
    return T.order(lines + "\n", c);
  }

  function update() {
    if (!bList) return;
    const c = calc(), tN = tiers[tiers.length - 1];
    $$(".b-item").forEach((el) => el.classList.toggle("is-on", (qty[el.dataset.id] || 0) > 0));
    $("#sLines").innerHTML = c.lines.length
      ? c.lines.map((l) => `<div class="ln"><span>${l.from ? "" : num(l.q) + " × "}${L(l.name)}</span><span>${l.from ? T.from : ""}${egp(l.sum)}</span></div>`).join("")
      : `<div class="s-empty">${T.empty}</div>`;
    $("#sCount").textContent = num(c.count);
    $("#meterCount").textContent = `${num(Math.min(c.count, tN.min))}/${num(tN.min)}`;
    $("#meterBar").style.width = Math.min(100, (c.count / tN.min) * 100) + "%";
    const meter = $("#meter");
    meter.classList.toggle("is-unlocked", !!c.tier);
    meter.classList.toggle("is-max", c.tier === tN);
    const next = tiers.find((t) => c.count < t.min);
    $("#meterTxt").textContent = !c.count ? T.meterStart(tiers[0].min, pct(tiers[0].percent))
      : !next ? T.meterDone
      : next === tN && next.percent >= 50 ? T.meterHalf(next.min - c.count)
      : T.meterNext(next.min - c.count, pct(next.percent));
    $("#sDiscRow").style.display = c.tier ? "flex" : "none";
    if (c.tier) $("#sDiscLbl").textContent = T.disc(pct(c.tier.percent));
    $("#sDisc").textContent = "- " + egp(c.disc);
    $("#sTotalLbl").textContent = c.from ? T.totalFrom : T.total;
    tweenNum("sub", c.sub, (v) => ($("#sSub").innerHTML = c.tier ? `<span class="old">${egp(v)}</span>` : egp(v)));
    tweenNum("total", c.total, (v) => { $("#sTotal").textContent = egp(v); $("#dockTotal").textContent = egp(v); });
    $("#dockCount").textContent = T.piece(c.count) + (c.tier ? ` · ${T.disc(pct(c.tier.percent))}` : "");
    $("#bDock").classList.toggle("is-on", c.lines.length > 0 && dockVisible);
    const hint = $("#sHint"), hasExcluded = c.lines.some((l) => l.noDiscount);
    hint.classList.toggle("is-on", hasExcluded); hint.textContent = hasExcluded ? T.excluded : "";

    const level = c.tier ? tiers.indexOf(c.tier) + 1 : 0;
    if (level > lastTier) { burst(meter); toast(c.tier === tN && c.tier.percent >= 50 ? T.halfToast : T.unlocked(pct(c.tier.percent))); }
    lastTier = level;
  }

  function tweenNum(key, to, render) {
    const o = shown[key] || (shown[key] = { v: 0 });
    if (!hasGSAP || reduce) { o.v = to; render(to); return; }
    gsap.to(o, { v: to, duration: .6, ease: "power3.out", onUpdate: () => render(o.v), overwrite: true });
  }

  function burst(el) {
    if (!hasGSAP || reduce) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const colors = ["#F28A4B", "#DFA6B6", "#F6EADD", "#964A38"];
    for (let i = 0; i < 40; i++) {
      const d = document.createElement("i");
      d.className = "burst";
      d.style.cssText = `left:${cx}px;top:${cy}px;background:${colors[i % 4]};transform:rotate(45deg)`;
      document.body.appendChild(d);
      const a = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 200;
      gsap.to(d, { x: Math.cos(a) * dist, y: Math.sin(a) * dist - 60, rotation: 360 + Math.random() * 360, opacity: 0, scale: .4 + Math.random(), duration: 1.1 + Math.random() * .6, ease: "expo.out", onComplete: () => d.remove() });
    }
  }

  if ($("#builder")) addEventListener("scroll", () => {
    const b = $("#builder").getBoundingClientRect(), s = $("#summary").getBoundingClientRect();
    dockVisible = b.top < innerHeight * .5 && b.bottom > innerHeight * .5 && (s.bottom < 0 || s.top > innerHeight);
    $("#bDock").classList.toggle("is-on", dockVisible && calc().lines.length > 0);
  }, { passive: true });

  // ================= LIGHTBOX =================
  const lb = $("#lb"), lbBox = $("#lbBox");
  function openLB(item) {
    if (!lb || !item) return;
    lbBox.innerHTML = item.video
      ? `<video src="${item.video}" poster="${item.img}" controls autoplay playsinline></video>`
      : `<img src="${item.img}" alt="${title(item)}">`;
    lbBox.insertAdjacentHTML("beforeend", `<div class="lb-cap">${title(item)} · <span>${sub(item)}</span></div>`);
    lb.classList.add("is-open");
    if (window.__lenis) window.__lenis.stop();
  }
  function closeLB() {
    if (!lb || !lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open");
    const v = $("video", lbBox); if (v) v.pause();
    setTimeout(() => (lbBox.innerHTML = ""), 400);
    if (window.__lenis) window.__lenis.start();
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-view]");
    if (c && c.dataset.src) { openLB(source(c.dataset.src)[+c.dataset.idx]); return; }
    if (e.target === lb || e.target.closest("#lbClose")) closeLB();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLB(); });

  // ================= MISC =================
  $$(".js-wa").forEach((a) => (a.href = wa(T.contact)));
  const raysG = $("#raysG");
  if (raysG) for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    raysG.insertAdjacentHTML("beforeend", `<line x1="${50 + Math.cos(a) * 8}" y1="${50 + Math.sin(a) * 8}" x2="${50 + Math.cos(a) * 50}" y2="${50 + Math.sin(a) * 50}"/>`);
  }
  // keep the language switch on the same section
  $$(".lang").forEach((a) => a.addEventListener("click", () => { if (location.hash) a.href = a.getAttribute("href").split("#")[0] + location.hash; }));

  // ================= NAV =================
  const nav = $("#nav");
  let lastY = 0;
  function onScrollNav(y) {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", y > 40);
    nav.classList.toggle("is-hidden", y > lastY && y > 400 && !document.body.classList.contains("menu-open"));
    lastY = y;
  }
  const burger = $("#burger");
  if (burger) burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
  });
  $$("#mobileMenu a").forEach((a) => a.addEventListener("click", () => { document.body.classList.remove("menu-open"); if (window.__lenis) window.__lenis.start(); }));

  // ================= SMOOTH SCROLL =================
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    window.__lenis = lenis;
    lenis.on("scroll", ({ scroll }) => { onScrollNav(scroll); if (window.ScrollTrigger) ScrollTrigger.update(); });
    if (hasGSAP) { gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
  } else addEventListener("scroll", () => onScrollNav(scrollY), { passive: true });

  function scrollToEl(sel) {
    const el = typeof sel === "string" ? $(sel) : sel;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute("href").length < 2) return;
    const t = $(a.getAttribute("href"));
    if (t) { e.preventDefault(); scrollToEl(t); }
  });

  // ================= CURSOR + MAGNETIC + TILT =================
  if (fine && hasGSAP) {
    const cur = $("#cursor"), dot = $("#cursorDot");
    if (cur) {
      const xTo = gsap.quickTo(cur, "x", { duration: .45, ease: "power3" }), yTo = gsap.quickTo(cur, "y", { duration: .45, ease: "power3" });
      const dx = gsap.quickTo(dot, "x", { duration: .08 }), dy = gsap.quickTo(dot, "y", { duration: .08 });
      addEventListener("pointermove", (e) => { xTo(e.clientX); yTo(e.clientY); dx(e.clientX); dy(e.clientY); });
      document.addEventListener("pointerover", (e) => {
        const v = e.target.closest("[data-view]"), l = e.target.closest("a, button, input");
        cur.classList.toggle("is-view", !!v);
        cur.classList.toggle("is-link", !v && !!l);
        const it = v && source(v.dataset.src)[+v.dataset.idx];
        $("span", cur).textContent = v ? (it && it.video ? T.play : T.view) : "";
      });
    }
  }
  function bindMagnetic(root = document) {
    if (!fine || !hasGSAP || reduce) return;
    $$(".magnetic", root).forEach((el) => {
      if (el.__mag) return; el.__mag = 1;
      const x = gsap.quickTo(el, "x", { duration: .6, ease: "elastic.out(1,.4)" }), y = gsap.quickTo(el, "y", { duration: .6, ease: "elastic.out(1,.4)" });
      el.addEventListener("pointermove", (e) => { const r = el.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .3); y((e.clientY - r.top - r.height / 2) * .35); });
      el.addEventListener("pointerleave", () => { x(0); y(0); });
    });
  }
  function bindTilt(root = document) {
    if (!fine || !hasGSAP || reduce) return;
    $$("[data-tilt]", root).forEach((el) => {
      if (el.__tilt) return; el.__tilt = 1;
      const rx = gsap.quickTo(el, "rotationX", { duration: .6, ease: "power3" }), ry = gsap.quickTo(el, "rotationY", { duration: .6, ease: "power3" });
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        rx((.5 - py) * 10); ry((px - .5) * 12);
        el.style.setProperty("--mx", px * 100 + "%"); el.style.setProperty("--my", py * 100 + "%");
      });
      el.addEventListener("pointerleave", () => { rx(0); ry(0); });
    });
  }
  bindMagnetic(); bindTilt();

  // ================= SPLIT TEXT =================
  function splitLines(el) {
    if (el.__split) return; el.__split = 1;
    el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map((p) => `<span class="line"><span>${p}</span></span>`).join("");
  }
  function splitWords(el) {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w));
            else { const s = document.createElement("span"); s.className = "word"; s.textContent = w; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  }

  // ================= PAGE TRANSITIONS =================
  const curtain = $("#curtain");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-transition], a.lang");
    if (!a || e.metaKey || e.ctrlKey || !hasGSAP || reduce || !curtain) return;
    e.preventDefault();
    ss.set("ob-trans", "1");
    gsap.to($$("i", curtain), { scaleY: 1, transformOrigin: "bottom", duration: .55, stagger: .06, ease: "expo.inOut", onComplete: () => (location.href = a.href) });
  });

  // ================= INTRO =================
  const loader = $("#loader");
  const fromTransition = ss.get("ob-trans") === "1";
  ss.set("ob-trans", "0");

  function heroIn() {
    document.body.classList.remove("is-loading");
    if (window.OB3D) window.OB3D.intro();
    if (!hasGSAP || reduce) return;
    const h1 = $(".hero h1, .about-hero h1");
    const tl = gsap.timeline();
    if (h1) { splitLines(h1); tl.from($$(".line > span", h1), { yPercent: 115, rotate: RTL ? -3 : 3, duration: 1.3, stagger: .12, ease: "expo.out" }, 0); }
    tl.from($$("[data-hero]"), { y: 30, opacity: 0, duration: 1, stagger: .1, ease: "expo.out" }, .35);
    tl.from(".nav .wrap > *", { y: -30, opacity: 0, duration: .9, stagger: .08, ease: "expo.out" }, .2);
    tl.from(".scroll-hint", { opacity: 0, duration: .8 }, 1);
    startRotator();
  }

  function startRotator() {
    const items = $$("#rotator b");
    if (!items.length) return;
    let i = 0;
    gsap.set(items, { y: 0, yPercent: 110 });
    gsap.set(items[0], { yPercent: 0 });
    setInterval(() => {
      const cur = items[i]; i = (i + 1) % items.length; const nxt = items[i];
      gsap.to(cur, { yPercent: -110, duration: .7, ease: "expo.inOut" });
      gsap.fromTo(nxt, { yPercent: 110 }, { yPercent: 0, duration: .7, ease: "expo.inOut" });
    }, 2300);
  }

  if (loader && hasGSAP && !reduce && !fromTransition && ss.get("ob-seen") !== "1") {
    ss.set("ob-seen", "1");
    const mark = $(".loader-mark");
    const paths = $$(".body, .ray", mark);
    paths.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
    const cnt = { v: 0 };
    const tl = gsap.timeline({ onComplete: heroIn });
    tl.to(".loader-word span", { y: 0, duration: .9, stagger: .06, ease: "expo.out" }, .1)
      .to($$(".body", mark), { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: .15 }, 0)
      .to($$(".ray", mark), { strokeDashoffset: 0, duration: .5, stagger: .05, ease: "power2.out" }, .9)
      .to(".loader-mark .fill", { opacity: 1, duration: .4 }, 1.4)
      .to(cnt, { v: 100, duration: 2, ease: "power2.inOut", onUpdate: () => ($("#count").textContent = String(Math.round(cnt.v)).padStart(3, "0")) }, 0)
      .to(".loader-inner", { scale: .9, opacity: 0, duration: .6, ease: "expo.in" }, 2.1)
      .to(".loader-panels i", { scaleY: 1, duration: .5, stagger: .05, ease: "expo.inOut" }, 2.1)
      .to(loader, { yPercent: -100, duration: 1, ease: "expo.inOut" }, 2.55)
      .set(loader, { display: "none" });
  } else {
    if (loader) loader.style.display = "none";
    if (curtain && fromTransition && hasGSAP && !reduce) {
      gsap.set($$("i", curtain), { scaleY: 1 });
      gsap.to($$("i", curtain), { scaleY: 0, transformOrigin: "top", duration: .7, stagger: .06, ease: "expo.inOut", delay: .1 });
      setTimeout(heroIn, 250);
    } else heroIn();
  }

  // ================= SCROLL ANIMATIONS =================
  const setCount = (c, v) => (c.textContent = num(v));
  if (!hasGSAP || !window.ScrollTrigger || reduce) {
    $$("[data-count]").forEach((c) => setCount(c, +c.dataset.count));
    if (location.hash) setTimeout(() => scrollToEl(location.hash), 100);
    return;
  }
  const mm = gsap.matchMedia();

  $$("[data-split='lines']").forEach((el) => {
    if (el.closest(".hero, .about-hero")) return;
    splitLines(el);
    gsap.from($$(".line > span", el), { yPercent: 110, duration: 1.2, stagger: .1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
  });
  $$("[data-fade]").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
  $$(".eyebrow").forEach((el) => gsap.from(el, { opacity: 0, y: 14, duration: .9, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } }));

  if ($(".hero")) {
    ScrollTrigger.create({ trigger: ".hero", start: "top top", end: "bottom top", scrub: true, onUpdate: (s) => window.OB3D && window.OB3D.setScroll(s.progress) });
    gsap.to(".hero .wrap", { yPercent: 25, opacity: .2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-pattern", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  // marquees (direction-aware)
  $$("[data-marquee]").forEach((track) => {
    const item = track.firstElementChild;
    for (let i = 0; i < 3; i++) track.appendChild(item.cloneNode(true));
    const dir = +(track.dataset.dir || 1), sign = RTL ? 1 : -1;
    let x = 0, speed = 1;
    gsap.ticker.add(() => {
      x += 1.1 * speed * dir;
      const W = item.offsetWidth;
      if (x > W) x -= W; if (x < 0) x += W;
      gsap.set(track, { x: x * sign });
      speed += (1 - speed) * .05;
    });
    ScrollTrigger.create({ trigger: track, start: "top bottom", end: "bottom top", onUpdate: (s) => { speed = 1 + Math.min(Math.abs(s.getVelocity()) / 250, 8); } });
  });

  // manifesto word fill
  const mf = $("[data-manifesto]");
  if (mf) {
    splitWords(mf);
    const words = $$(".word", mf);
    ScrollTrigger.create({
      trigger: mf, start: "top 75%", end: "bottom 45%", scrub: true,
      onUpdate: (s) => {
        const n = Math.round(s.progress * words.length);
        words.forEach((w, i) => { w.classList.toggle("on", i < n - 1); w.classList.toggle("hl", i === n - 1); });
      },
    });
  }

  if ($("#svcGrid")) gsap.from(".svc", { y: 80, opacity: 0, rotateX: -12, duration: 1.2, stagger: .1, ease: "expo.out", scrollTrigger: { trigger: "#svcGrid", start: "top 80%" } });

  // featured horizontal pin
  const hpin = $("#hpin");
  if (hpin && htrack) {
    mm.add("(min-width: 761px)", () => {
      const dist = () => Math.max(0, htrack.scrollWidth - innerWidth) * (RTL ? 1 : -1);
      const tween = gsap.to(htrack, { x: dist, ease: "none", scrollTrigger: { trigger: hpin, start: "center center", end: () => "+=" + Math.abs(dist()), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
      $$(".hcard img.fg", htrack).forEach((img) => gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: RTL ? "right left" : "left right", end: RTL ? "left right" : "right left", scrub: true } }));
      return () => gsap.set(htrack, { x: 0 });
    });
    mm.add("(max-width: 760px)", () => { hpin.style.overflowX = "auto"; return () => (hpin.style.overflowX = ""); });
    gsap.from(".hcard", { y: 100, opacity: 0, duration: 1.2, stagger: .08, ease: "expo.out", scrollTrigger: { trigger: hpin, start: "top 85%" } });
  }

  // counters
  $$("[data-count]").forEach((c) => {
    const to = +c.dataset.count, o = { v: 0 };
    ScrollTrigger.create({ trigger: c, start: "top 92%", once: true, onEnter: () => gsap.to(o, { v: to, duration: 2.2, ease: "power3.out", onUpdate: () => setCount(c, o.v) }) });
  });

  if ($("#pkgPanels")) gsap.from(".pkg-panel.is-on .pkg", { y: 90, opacity: 0, duration: 1.2, stagger: .12, ease: "expo.out", scrollTrigger: { trigger: "#pkgPanels", start: "top 75%" } });
  if (bList) gsap.from(".b-item", { y: 30, opacity: 0, duration: .8, stagger: .04, ease: "expo.out", scrollTrigger: { trigger: bList, start: "top 80%" } });

  const proc = $("#process");
  if (proc) {
    mm.add("(min-width: 861px)", () => gsap.to(".process .fillline", { scaleX: 1, ease: "none", scrollTrigger: { trigger: proc, start: "top 75%", end: "bottom 55%", scrub: true } }));
    mm.add("(max-width: 860px)", () => gsap.to(".process .fillline", { scaleY: 1, ease: "none", scrollTrigger: { trigger: proc, start: "top 75%", end: "bottom 55%", scrub: true } }));
    gsap.from(".step", { y: 50, opacity: 0, duration: 1, stagger: .15, ease: "expo.out", scrollTrigger: { trigger: proc, start: "top 80%" } });
    gsap.from(".step-dot", { scale: 0, duration: .9, stagger: .15, ease: "back.out(2)", scrollTrigger: { trigger: proc, start: "top 80%" } });
  }

  $$("[data-reveal]").forEach((el) => {
    gsap.from(el, { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
    const ph = $(".ph, img", el);
    if (ph) gsap.from(ph, { yPercent: 12, opacity: 0, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    const sun = $(".sun", el);
    if (sun) gsap.from(sun, { scale: .2, opacity: 0, duration: 2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%" } });
  });

  if (raysG) gsap.to(".cta-rays", { rotate: 90, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom bottom", scrub: true } });
  if ($(".footer-big span")) gsap.from(".footer-big span", { yPercent: 100, ease: "none", scrollTrigger: { trigger: ".footer-big", start: "top bottom", end: "bottom bottom", scrub: true } });
  if (ct) gsap.from(ct, { opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ct, start: "top 90%" } });
  if ($(".about-hero .bg-word")) gsap.to(".about-hero .bg-word", { xPercent: -15, ease: "none", scrollTrigger: { trigger: ".about-hero", start: "top top", end: "bottom top", scrub: true } });
  if ($(".values")) gsap.from(".value", { y: 60, opacity: 0, duration: 1, stagger: .12, ease: "expo.out", scrollTrigger: { trigger: ".values", start: "top 80%" } });
  if ($(".mockups")) $$(".mockups img").forEach((img) => gsap.from(img, { clipPath: "inset(0 0 100% 0 round 20px)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: img, start: "top 88%" } }));

  addEventListener("load", () => {
    ScrollTrigger.refresh();
    if (location.hash) setTimeout(() => scrollToEl(location.hash), 400);
  });
})();
