// ============================================================
//  OBELISK — animation + logic
// ============================================================
(() => {
  const D = window.OB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGSAP = !!window.gsap;
  const fmt = (n) => Math.round(n).toLocaleString("ar-EG");
  const egp = (n) => `${fmt(n)} جنيه`;
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  const arrow = '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const playIcon = '<span class="play"><svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z"/></svg></span>';
  const wa = (text, num = D.whatsapp) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;

  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // ---------------- toast ----------------
  let toastT;
  function toast(msg) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  // ================= RENDER =================
  // services
  const svcGrid = $("#svcGrid");
  if (svcGrid) {
    svcGrid.innerHTML = D.services.map((g, i) => `
      <article class="svc" data-tilt>
        <div class="svc-num"><span>0${i + 1}</span><span>${g.en}</span></div>
        <div class="svc-icon"><img src="assets/motifs/${g.motif}.svg" alt=""></div>
        <h3>${g.group}</h3>
        <ul>${g.items.map((it) => `<li><span>${it.name}<small>${it.note}</small></span><b>${it.from ? "يبدأ من " : ""}${egp(it.price)}</b></li>`).join("")}</ul>
      </article>`).join("");
  }

  // featured horizontal
  const htrack = $("#htrack");
  if (htrack) {
    htrack.innerHTML = D.featured.map((w, i) => `
      <article class="hcard ${w.tall ? "tall" : ""}" data-view data-idx="${i}" data-src="featured">
        <span class="tag">${w.by === "m" ? "Mawardy" : "Gohary"}</span>
        ${w.video ? playIcon : ""}
        <img src="${w.img}" alt="${w.t}" loading="lazy">
        <div class="hcard-info"><b>${w.t}</b><span>${w.s}</span></div>
      </article>`).join("") + `
      <div class="hscroll-end"><h3 class="h-m">ده جزء صغير.<br>الباقي في البورتفوليو تحت.</h3><a class="btn magnetic" href="#wall">كمّل تفرّج ${arrow}</a></div>`;
  }

  // wall
  const wall = $("#wall");
  if (wall) {
    const catName = { reels: "REELS", motion: "MOTION", identity: "IDENTITY", social: "SOCIAL" };
    wall.innerHTML = D.wall.map((w, i) => `
      <article class="wcard" data-cat="${w.cat}" data-view data-idx="${i}" data-src="wall">
        ${w.video ? playIcon : ""}
        <img src="${w.img}" alt="${w.t}" loading="lazy">
        <div class="cap"><small>${catName[w.cat]} · ${w.by === "m" ? "MAWARDY" : "GOHARY"}</small>${w.t}</div>
      </article>`).join("");
  }

  // clients
  const ct = $("#clientsTrack");
  if (ct) {
    const row = D.clients.map((c) => `<img src="assets/clients/${c}.png" alt="${c.replace(/^\d+-/, "").replace(/-/g, " ")}" loading="lazy">`).join("");
    ct.innerHTML = row + row;
  }

  // team duo (home)
  const duo = $("#duo");
  if (duo) {
    duo.innerHTML = D.team.map((p) => `
      <article class="person" data-reveal>
        <div class="sun"></div>
        <img class="ph" src="${p.photo}" alt="${p.name}" loading="lazy">
        <div class="meta">
          <span class="en">${p.roleEn}</span>
          <h3>${p.name}</h3>
          <p>${p.stats.slice(0, 2).map((s) => `${s.s === "+" ? "+" : ""}${s.v}${s.s === "K+" ? "K+" : ""} ${s.l}`).join(" · ")}</p>
          <a class="btn cream" href="about.html#${p.id}" data-transition>البروفايل ${arrow}</a>
        </div>
      </article>`).join("");
  }

  // profiles (about page)
  const profiles = $("#profiles");
  if (profiles) {
    profiles.innerHTML = D.team.map((p, i) => `
      <section class="sec ${i % 2 ? "" : ""}" id="${p.id}" style="${i ? "padding-top:0" : ""}">
        <div class="wrap profile ${i % 2 ? "rev" : ""}">
          <div class="p-visual" data-reveal>
            <div class="sun"></div>
            <img src="${p.photo}" alt="${p.name}">
            <span class="p-name">${p.en.toUpperCase()}</span>
          </div>
          <div class="p-body">
            <div style="display:grid;gap:12px">
              <span class="role">${p.roleEn}</span>
              <h2 class="h-l" data-split="lines">${p.name}</h2>
              <p style="margin:0;font-weight:600;color:var(--copper)">${p.role}</p>
            </div>
            <p class="lead" style="opacity:.9" data-fade>${p.bio}</p>
            <div class="p-stats">${p.stats.map((s) => `<div data-fade><b>${s.s === "+" || s.s === "K+" ? "" : ""}<span data-count="${s.v}">0</span>${s.s}</b><span>${s.l}</span></div>`).join("")}</div>
            <div data-fade><h4 style="margin:0 0 12px;font-size:15px;color:var(--copper)">الأدوات والمهارات</h4><div class="chips">${p.skills.map((s) => `<span>${s}</span>`).join("")}</div></div>
            <div class="tl" data-fade>${p.timeline.map((t) => `<div class="tl-item"><span class="y">${t.y}</span><div><h5>${t.t}</h5><p>${t.d}</p></div></div>`).join("")}</div>
            <div class="p-links" data-fade>${p.links.map((l) => `<a href="${l.u}" target="_blank" rel="noopener">${l.n} ↗</a>`).join("")}</div>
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
        ${p.hot ? '<span class="hot">الأكثر طلبًا</span>' : ""}
        <span class="name en">${p.name}</span>
        <div class="price"><b>${fmt(p.price)}</b><span>جنيه</span></div>
        ${p.pieces ? `<span class="per">يعني ${fmt(p.price / p.pieces)} جنيه للقطعة بدل ${fmt(1000)}</span>` : `<span class="per">يعني ${fmt(p.price / p.videos)} جنيه للفيديو بالثمبنيل بدل ${fmt(4000)}</span>`}
        <ul>${p.lines.map((l) => `<li>${l}</li>`).join("")}</ul>
        <a class="btn ${p.tone === "orange" ? "dark-btn" : ""} full magnetic" target="_blank" rel="noopener"
           href="${wa(`أهلاً أوبليسك 👋\nعايز أشترك في باقة ${p.name} (${P[k].title}) بـ ${egp(p.price)}.\n${p.lines.join(" · ")}`)}">اختار ${p.name} ${arrow}</a>
      </article>`;
    const pkgPanel = (k, on) => `
      <div class="pkg-panel ${on ? "is-on" : ""}" data-panel="${k}">
        <div class="pkg-banner"><span class="eyebrow">${P[k].en}</span><h3>${P[k].title}</h3><p>${P[k].sub}</p></div>
        <div class="pkg-grid">${P[k].list.map((p) => pkgCard(k, p)).join("")}</div>
        <div class="pkg-note"><b>${k === "content" ? "الكمية ثابتة، وجدول النشر مرن" : "كل فيديو مع الثمبنيل بتاعه"}</b><span>${P[k].note}</span></div>
      </div>`;
    const single = `
      <div class="pkg-panel" data-panel="single">
        <div class="pkg-banner"><span class="eyebrow">INDIVIDUAL SERVICES</span><h3>الخدمات والأسعار</h3><p>التسعير لكل خدمة على حدة، من تصميم الهوية لحد إنتاج المحتوى. دوس "ضيف" وابني باقتك.</p></div>
        <div class="single-grid">${D.services.flatMap((g) => g.items.map((it) => `
          <div class="single">
            <small>${g.en}</small><h4>${it.name}</h4><span class="note">${it.note}</span>
            <div class="p">${it.from ? '<em style="margin:0 0 0 6px">يبدأ من</em>' : ""}${fmt(it.price)}<em>جنيه</em></div>
            <button class="btn dark-btn" data-add="${it.id}" style="margin-top:10px;min-height:44px;justify-self:start">ضيف لباقتي +</button>
          </div>`)).join("")}</div>
      </div>`;
    panels.innerHTML = pkgPanel("content", true) + pkgPanel("youtube") + single;

    const tabs = $("#tabs"), pill = $(".pill", tabs);
    const movePill = (b) => { pill.style.width = b.offsetWidth + "px"; pill.style.right = (tabs.offsetWidth - b.offsetLeft - b.offsetWidth) + "px"; pill.style.top = b.offsetTop + "px"; pill.style.height = b.offsetHeight + "px"; };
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
  }

  // ================= BUILDER =================
  const bList = $("#bList");
  const qty = {};
  const allItems = D.services.flatMap((g) => g.items);
  const byId = Object.fromEntries(allItems.map((i) => [i.id, i]));
  let wasUnlocked = false;
  let dockVisible = false;
  const shown = {};

  if (bList) {
    $("#discMinTxt").textContent = `${fmt(D.discount.min)} قطعة`;
    $("#discPctTxt").textContent = `${fmt(D.discount.percent)}٪`;
    bList.innerHTML = D.services.map((g) => `
      <div class="b-group" data-fade>
        <h4><span class="en">${g.en}</span> ${g.group}</h4>
        <div class="b-items">${g.items.map((it) => `
          <div class="b-item" data-id="${it.id}">
            <div><b>${it.name}</b><small>${it.note}</small> · <span class="pr">${it.from ? "يبدأ من " : ""}${egp(it.price)}</span></div>
            ${it.from
              ? `<button class="toggle" aria-pressed="false" aria-label="إضافة ${it.name}" data-toggle="${it.id}"><i></i></button>`
              : `<div class="stepper"><button class="minus" data-step="-1" data-id="${it.id}" aria-label="أقل">−</button><input type="number" min="0" max="999" value="0" inputmode="numeric" data-input="${it.id}" aria-label="عدد ${it.name}"><button class="plus" data-step="1" data-id="${it.id}" aria-label="أكتر">+</button></div>`}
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
      toast(`اتضاف "${it.name}" لباقتك`);
      scrollToEl("#builder");
    });
    $("#resetBtn").addEventListener("click", () => { Object.keys(qty).forEach((k) => (qty[k] = 0)); syncInputs(); update(); });
    $("#orderBtn").addEventListener("click", () => {
      const c = calc();
      if (!c.count) { toast("اختار خدمة واحدة على الأقل الأول"); return; }
      window.open(wa(orderText(c)), "_blank", "noopener");
    });
    $("#copyBtn").addEventListener("click", async () => {
      const c = calc();
      if (!c.count) { toast("لسه ما اخترتش حاجة"); return; }
      try { await navigator.clipboard.writeText(orderText(c)); toast("اتنسخ الطلب ✓"); } catch (e) { toast("ما قدرتش أنسخ، جرّب واتساب"); }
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
    const count = lines.reduce((a, l) => a + l.q, 0);
    const sub = lines.reduce((a, l) => a + l.sum, 0);
    const unlocked = count >= D.discount.min;
    const disc = unlocked ? sub * D.discount.percent / 100 : 0;
    const from = lines.some((l) => l.from);
    return { lines, count, sub, disc, total: sub - disc, unlocked, from };
  }

  function orderText(c) {
    let t = "أهلاً أوبليسك 👋\nعايز أطلب باقة مخصصة:\n";
    c.lines.forEach((l) => (t += `• ${l.from ? "" : fmt(l.q) + " × "}${l.name}${l.from ? " (يبدأ من)" : ""} = ${egp(l.sum)}\n`));
    t += `\nعدد القطع: ${fmt(c.count)}\nالإجمالي: ${egp(c.sub)}`;
    if (c.unlocked) t += `\nخصم ${fmt(D.discount.percent)}٪: - ${egp(c.disc)}\nالإجمالي بعد الخصم: ${c.from ? "يبدأ من " : ""}${egp(c.total)}`;
    return t;
  }

  function update() {
    if (!bList) return;
    const c = calc(), min = D.discount.min;
    $$(".b-item").forEach((el) => el.classList.toggle("is-on", (qty[el.dataset.id] || 0) > 0));
    $("#sLines").innerHTML = c.lines.length
      ? c.lines.map((l) => `<div class="ln"><span>${l.from ? "" : fmt(l.q) + " × "}${l.name}</span><span>${l.from ? "يبدأ من " : ""}${egp(l.sum)}</span></div>`).join("")
      : '<div class="s-empty">لسه ما اخترتش حاجة. ابدأ بالـ + جنب أي خدمة.</div>';
    $("#sCount").textContent = c.count;
    $("#meterCount").textContent = `${Math.min(c.count, min)}/${min}`;
    $("#meterBar").style.width = Math.min(100, (c.count / min) * 100) + "%";
    const meter = $("#meter");
    meter.classList.toggle("is-unlocked", c.unlocked);
    $("#meterTxt").textContent = c.unlocked
      ? `اتفتح خصم ${fmt(D.discount.percent)}٪ على باقتك ✓`
      : c.count ? `ضيف ${fmt(min - c.count)} قطعة كمان وافتح خصم ${fmt(D.discount.percent)}٪` : `اختار ${fmt(min)} قطعة وافتح الخصم`;
    $("#sDiscRow").style.display = c.unlocked ? "flex" : "none";
    $("#sDiscLbl").textContent = `خصم ${fmt(D.discount.percent)}٪`;
    $("#sDisc").textContent = "- " + egp(c.disc);
    $("#sTotalLbl").textContent = c.from ? "الإجمالي (يبدأ من)" : "الإجمالي";
    tweenNum("sub", c.sub, (v) => ($("#sSub").innerHTML = c.unlocked ? `<span class="old">${egp(v)}</span>` : egp(v)));
    tweenNum("total", c.total, (v) => { $("#sTotal").textContent = egp(v); $("#dockTotal").textContent = egp(v); });
    $("#dockCount").textContent = `${fmt(c.count)} قطعة${c.unlocked ? ` · خصم ${fmt(D.discount.percent)}٪` : ""}`;
    $("#bDock").classList.toggle("is-on", c.count > 0 && dockVisible);

    // package hint
    const hint = $("#sHint"), h = packageHint();
    hint.classList.toggle("is-on", !!h); hint.innerHTML = h || "";

    if (c.unlocked && !wasUnlocked) { burst(meter); toast(`مبروك! اتفتحلك خصم ${fmt(D.discount.percent)}٪`); }
    wasUnlocked = c.unlocked;
  }

  function packageHint() {
    const P = D.packages, pct = 1 - (calc().unlocked ? D.discount.percent / 100 : 0);
    const pieces = (qty.reel || 0) + (qty.post || 0);
    if (pieces >= 20) {
      const pk = P.content.list.find((p) => p.pieces >= pieces) || P.content.list[P.content.list.length - 1];
      const cost = Math.min(pieces, pk.pieces) * 1000 * pct;
      if (pk.price < cost || pk.pieces > pieces) return `<b>نصيحة:</b> باقة <b class="en">${pk.name}</b> فيها ${fmt(pk.pieces)} قطعة محتوى بـ ${egp(pk.price)} بس (${fmt(pk.price / pk.pieces)} جنيه للقطعة). <a href="#packages" style="text-decoration:underline">شوف الباقات</a>`;
    }
    const v = Math.min(qty.yt || 0, qty.thumb || 0) || (qty.yt || 0);
    if (v >= 4) {
      const pk = P.youtube.list.find((p) => p.videos >= v) || P.youtube.list[P.youtube.list.length - 1];
      return `<b>نصيحة:</b> باقة <b class="en">${pk.name}</b> فيها ${fmt(pk.videos)} فيديو بالثمبنيل بـ ${egp(pk.price)}. <a href="#packages" style="text-decoration:underline">شوف باقات اليوتيوبرز</a>`;
    }
    return "";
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
    for (let i = 0; i < 36; i++) {
      const d = document.createElement("i");
      d.className = "burst";
      d.style.cssText = `left:${cx}px;top:${cy}px;background:${colors[i % 4]};transform:rotate(45deg)`;
      document.body.appendChild(d);
      const a = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 180;
      gsap.to(d, { x: Math.cos(a) * dist, y: Math.sin(a) * dist - 60, rotation: 360 + Math.random() * 360, opacity: 0, scale: .4 + Math.random(), duration: 1.1 + Math.random() * .6, ease: "expo.out", onComplete: () => d.remove() });
    }
  }

  if ($("#builder") && "IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => {
      const sumVisible = e.isIntersecting;
      dockVisible = !sumVisible && $("#builder").getBoundingClientRect().top < innerHeight && $("#builder").getBoundingClientRect().bottom > 0;
      $("#bDock").classList.toggle("is-on", dockVisible && calc().count > 0);
    }, { threshold: 0 }).observe($("#summary"));
    addEventListener("scroll", () => {
      const b = $("#builder").getBoundingClientRect(), s = $("#summary").getBoundingClientRect();
      dockVisible = b.top < innerHeight * .5 && b.bottom > innerHeight * .5 && (s.bottom < 0 || s.top > innerHeight);
      $("#bDock").classList.toggle("is-on", dockVisible && calc().count > 0);
    }, { passive: true });
  }

  // ================= WALL FILTER + HOVER PLAY =================
  const filters = $("#filters");
  if (filters) filters.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", filters).forEach((x) => x.classList.toggle("is-on", x === b));
    const f = b.dataset.f;
    const cards = $$(".wcard");
    const apply = () => {
      cards.forEach((c) => c.classList.toggle("is-hidden", f !== "all" && c.dataset.cat !== f));
      if (hasGSAP && !reduce) gsap.fromTo(cards.filter((c) => !c.classList.contains("is-hidden")), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .03, ease: "expo.out" });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };
    if (hasGSAP && !reduce) gsap.to(cards, { opacity: 0, y: 20, duration: .25, onComplete: apply }); else apply();
  });

  if (fine) $$(".wcard").forEach((card) => {
    const item = D.wall[+card.dataset.idx];
    if (!item.video) return;
    let v, timer;
    card.addEventListener("mouseenter", () => {
      timer = setTimeout(() => {
        if (!v) { v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.src = item.video; card.appendChild(v); v.addEventListener("playing", () => card.classList.add("is-playing")); }
        v.play().catch(() => {});
      }, 220);
    });
    card.addEventListener("mouseleave", () => { clearTimeout(timer); if (v) { v.pause(); card.classList.remove("is-playing"); } });
  });

  // ================= LIGHTBOX =================
  const lb = $("#lb"), lbBox = $("#lbBox");
  function openLB(item) {
    if (!lb) return;
    lbBox.innerHTML = item.video
      ? `<video src="${item.video}" poster="${item.img}" controls autoplay playsinline></video>`
      : `<img src="${item.img}" alt="${item.t}">`;
    lb.classList.add("is-open");
    if (window.__lenis) window.__lenis.stop();
  }
  function closeLB() {
    if (!lb) return;
    lb.classList.remove("is-open");
    const v = $("video", lbBox); if (v) v.pause();
    setTimeout(() => (lbBox.innerHTML = ""), 400);
    if (window.__lenis) window.__lenis.start();
  }
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-view]");
    if (c && c.dataset.src) { openLB(D[c.dataset.src][+c.dataset.idx]); return; }
    if (e.target === lb || e.target.closest("#lbClose")) closeLB();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLB(); });

  // ================= MISC LINKS =================
  const waMain = $("#waMain");
  if (waMain) waMain.href = wa("أهلاً أوبليسك 👋 عايز أتكلم عن مشروع.");

  // CTA rays
  const raysG = $("#raysG");
  if (raysG) for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    raysG.insertAdjacentHTML("beforeend", `<line x1="${50 + Math.cos(a) * 8}" y1="${50 + Math.sin(a) * 8}" x2="${50 + Math.cos(a) * 50}" y2="${50 + Math.sin(a) * 50}"/>`);
  }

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
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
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
        $("span", cur).textContent = v ? (D[v.dataset.src]?.[+v.dataset.idx]?.video ? "PLAY" : "VIEW") : "";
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
    const a = e.target.closest("a[data-transition]");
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
    if (h1) { splitLines(h1); tl.from($$(".line > span", h1), { yPercent: 115, rotate: 3, duration: 1.3, stagger: .12, ease: "expo.out" }, 0); }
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
  if (!hasGSAP || !window.ScrollTrigger || reduce) {
    $$("[data-count]").forEach((c) => (c.textContent = c.dataset.count));
    if (location.hash) setTimeout(() => scrollToEl(location.hash), 100);
    return;
  }
  const mm = gsap.matchMedia();

  // headings (except hero h1)
  $$("[data-split='lines']").forEach((el) => {
    if (el.closest(".hero, .about-hero")) return;
    splitLines(el);
    gsap.from($$(".line > span", el), { yPercent: 110, rotate: 2, duration: 1.2, stagger: .1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
  });
  $$("[data-fade]").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
  $$(".eyebrow").forEach((el) => gsap.from(el, { x: 30, opacity: 0, duration: .9, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } }));

  // hero scroll-out
  if ($(".hero")) {
    ScrollTrigger.create({ trigger: ".hero", start: "top top", end: "bottom top", scrub: true, onUpdate: (s) => window.OB3D && window.OB3D.setScroll(s.progress) });
    gsap.to(".hero .wrap", { yPercent: 25, opacity: .2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero-pattern", { yPercent: -12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  }

  // marquees with scroll velocity
  $$("[data-marquee]").forEach((track) => {
    const item = track.firstElementChild;
    for (let i = 0; i < 3; i++) track.appendChild(item.cloneNode(true));
    const dir = +(track.dataset.dir || 1);
    let x = 0, speed = 1;
    const w = () => item.offsetWidth;
    gsap.ticker.add(() => {
      x += 1.1 * speed * dir;
      const W = w();
      if (x > W) x -= W; if (x < 0) x += W;
      gsap.set(track, { x: x });
      speed += (1 - speed) * .05;
    });
    ScrollTrigger.create({ trigger: track, start: "top bottom", end: "bottom top", onUpdate: (s) => { speed = 1 + Math.min(Math.abs(s.getVelocity()) / 250, 8); } });
    gsap.fromTo(track, { skewX: 0 }, { skewX: 0 });
  });

  // manifesto word fill
  const mf = $("[data-manifesto]");
  if (mf) {
    splitWords(mf);
    const words = $$(".word", mf);
    const style = document.createElement("style");
    style.textContent = ".manifesto .word.on{color:var(--burgundy)}";
    document.head.appendChild(style);
    ScrollTrigger.create({
      trigger: mf, start: "top 75%", end: "bottom 45%", scrub: true,
      onUpdate: (s) => {
        const n = Math.round(s.progress * words.length);
        words.forEach((w, i) => { w.classList.toggle("on", i < n - 1); w.classList.toggle("hl", i === n - 1); });
      },
    });
  }

  // services cards
  if ($("#svcGrid")) gsap.from(".svc", { y: 80, opacity: 0, rotateX: -12, duration: 1.2, stagger: .1, ease: "expo.out", scrollTrigger: { trigger: "#svcGrid", start: "top 80%" } });

  // featured horizontal pin
  const hpin = $("#hpin");
  if (hpin && htrack) {
    mm.add("(min-width: 761px)", () => {
      const dist = () => Math.max(0, htrack.scrollWidth - innerWidth);
      const tween = gsap.to(htrack, { x: dist, ease: "none", scrollTrigger: { trigger: hpin, start: "center center", end: () => "+=" + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 } });
      $$(".hcard img", htrack).forEach((img) => gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true } }));
      return () => gsap.set(htrack, { x: 0 });
    });
    mm.add("(max-width: 760px)", () => { hpin.style.overflowX = "auto"; hpin.style.webkitOverflowScrolling = "touch"; return () => (hpin.style.overflowX = ""); });
    gsap.from(".hcard", { y: 100, opacity: 0, duration: 1.2, stagger: .08, ease: "expo.out", scrollTrigger: { trigger: hpin, start: "top 85%" } });
  }

  // wall batch reveal
  ScrollTrigger.batch(".wcard", {
    start: "top 92%",
    onEnter: (b) => gsap.fromTo(b, { y: 70, opacity: 0, clipPath: "inset(18% 0 0 0 round 16px)" }, { y: 0, opacity: 1, clipPath: "inset(0% 0 0 0 round 16px)", duration: 1.1, stagger: .07, ease: "expo.out", overwrite: true }),
  });

  // counters
  $$("[data-count]").forEach((c) => {
    const to = +c.dataset.count, o = { v: 0 };
    ScrollTrigger.create({ trigger: c, start: "top 90%", once: true, onEnter: () => gsap.to(o, { v: to, duration: 2.2, ease: "power3.out", onUpdate: () => (c.textContent = Math.round(o.v)) }) });
  });

  // packages
  if ($("#pkgPanels")) gsap.from(".pkg-panel.is-on .pkg", { y: 90, opacity: 0, rotateY: 10, duration: 1.2, stagger: .12, ease: "expo.out", scrollTrigger: { trigger: "#pkgPanels", start: "top 75%" } });

  // builder
  if (bList) gsap.from(".b-item", { x: 40, opacity: 0, duration: .8, stagger: .04, ease: "expo.out", scrollTrigger: { trigger: bList, start: "top 80%" } });

  // process line
  const proc = $("#process");
  if (proc) {
    mm.add("(min-width: 861px)", () => gsap.to(".process .fillline", { scaleX: 1, ease: "none", scrollTrigger: { trigger: proc, start: "top 75%", end: "bottom 55%", scrub: true } }));
    mm.add("(max-width: 860px)", () => gsap.to(".process .fillline", { scaleY: 1, ease: "none", scrollTrigger: { trigger: proc, start: "top 75%", end: "bottom 55%", scrub: true } }));
    gsap.from(".step", { y: 50, opacity: 0, duration: 1, stagger: .15, ease: "expo.out", scrollTrigger: { trigger: proc, start: "top 80%" } });
    gsap.from(".step-dot", { scale: 0, duration: .9, stagger: .15, ease: "back.out(2)", scrollTrigger: { trigger: proc, start: "top 80%" } });
  }

  // generic reveal blocks (people / visuals)
  $$("[data-reveal]").forEach((el) => {
    gsap.from(el, { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%" } });
    const ph = $(".ph, img", el);
    if (ph) gsap.from(ph, { y: 120, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    const sun = $(".sun", el);
    if (sun) gsap.from(sun, { scale: .2, opacity: 0, duration: 2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%" } });
  });

  // CTA
  if (raysG) gsap.to(".cta-rays", { rotate: 90, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom bottom", scrub: true } });
  if ($(".footer-big span")) gsap.from(".footer-big span", { yPercent: 100, ease: "none", scrollTrigger: { trigger: ".footer-big", start: "top bottom", end: "bottom bottom", scrub: true } });

  // clients fade
  if (ct) gsap.from(ct, { opacity: 0, x: -100, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ct, start: "top 90%" } });

  // about page extras
  if ($(".about-hero .bg-word")) gsap.to(".about-hero .bg-word", { xPercent: -15, ease: "none", scrollTrigger: { trigger: ".about-hero", start: "top top", end: "bottom top", scrub: true } });
  if ($(".values")) gsap.from(".value", { y: 60, opacity: 0, duration: 1, stagger: .12, ease: "expo.out", scrollTrigger: { trigger: ".values", start: "top 80%" } });
  if ($(".mockups")) $$(".mockups img").forEach((img) => gsap.from(img, { clipPath: "inset(0 0 100% 0 round 20px)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: img, start: "top 88%" } }));

  addEventListener("load", () => {
    ScrollTrigger.refresh();
    if (location.hash) setTimeout(() => scrollToEl(location.hash), 400);
  });
})();
