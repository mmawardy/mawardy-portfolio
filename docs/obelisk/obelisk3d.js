// OBELISK 3D — مسلّة بتلف في الهيرو، بنقوش مرسومة بالكود وأشعة شمس
(function () {
  const canvas = document.getElementById("obelisk3d");
  if (!canvas || !window.THREE) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.6, 11);

  const C = { burgundy: 0x4b1528, cream: 0xf6eadd, orange: 0xf28a4b, pink: 0xdfa6b6, copper: 0x964a38 };

  // ---------- engraved limestone texture ----------
  function glyphTexture() {
    const W = 1024, H = 2048, c = document.createElement("canvas");
    c.width = W; c.height = H;
    const g = c.getContext("2d");
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, "#f8eee3"); grd.addColorStop(1, "#e7d3bf");
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    // grain
    for (let i = 0; i < 26000; i++) {
      g.fillStyle = `rgba(${120 + Math.random() * 60},${70 + Math.random() * 40},${60},${Math.random() * 0.06})`;
      g.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }
    g.lineCap = "round"; g.lineJoin = "round";
    const glyphs = [
      (x, y, s) => { g.beginPath(); g.arc(x, y, s * .32, Math.PI, 0); g.moveTo(x - s * .5, y + s * .12); g.lineTo(x + s * .5, y + s * .12); g.moveTo(x - s * .36, y + s * .3); g.lineTo(x + s * .36, y + s * .3); g.stroke(); dot(x, y - s * .05, s * .09); },
      (x, y, s) => { g.beginPath(); g.moveTo(x - s * .5, y); g.quadraticCurveTo(x, y - s * .42, x + s * .5, y); g.quadraticCurveTo(x, y + s * .36, x - s * .5, y); g.moveTo(x + s * .2, y + s * .18); g.lineTo(x + s * .36, y + s * .42); g.lineTo(x + s * .52, y + s * .42); g.stroke(); dot(x, y, s * .11); },
      (x, y, s) => { g.beginPath(); g.ellipse(x, y - s * .28, s * .16, s * .2, 0, 0, Math.PI * 2); g.moveTo(x, y - s * .08); g.lineTo(x, y + s * .52); g.moveTo(x - s * .34, y + s * .06); g.lineTo(x + s * .34, y + s * .06); g.stroke(); },
      (x, y, s) => { g.beginPath(); g.moveTo(x, y + s * .3); g.quadraticCurveTo(x - s * .1, y - s * .1, x, y - s * .4); g.quadraticCurveTo(x + s * .1, y - s * .1, x, y + s * .3); g.moveTo(x, y + s * .3); g.quadraticCurveTo(x - s * .5, y + s * .05, x - s * .5, y - s * .25); g.moveTo(x, y + s * .3); g.quadraticCurveTo(x + s * .5, y + s * .05, x + s * .5, y - s * .25); g.moveTo(x - s * .4, y + s * .4); g.lineTo(x + s * .4, y + s * .4); g.stroke(); },
      (x, y, s) => { for (let k = 0; k < 3; k++) { g.beginPath(); for (let i = 0; i <= 6; i++) { const xx = x - s * .45 + i * s * .15, yy = y - s * .2 + k * s * .2 + (i % 2 ? -s * .07 : 0); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } },
      (x, y, s) => { g.beginPath(); g.moveTo(x - s * .5, y + s * .1); g.lineTo(x - s * .1, y - s * .15); g.lineTo(x + s * .25, y - s * .3); g.lineTo(x + s * .45, y - s * .2); g.lineTo(x + s * .2, y - s * .05); g.lineTo(x + s * .3, y + s * .3); g.moveTo(x - s * .05, y + s * .02); g.lineTo(x - s * .15, y + s * .35); g.stroke(); },
    ];
    function dot(x, y, r) { g.save(); g.fillStyle = "#964A38"; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.restore(); }
    const faces = 4, fw = W / faces;
    for (let f = 0; f < faces; f++) {
      const cx = fw * f + fw / 2;
      g.strokeStyle = "rgba(75,21,40,.55)"; g.lineWidth = 3;
      g.strokeRect(fw * f + fw * .18, 120, fw * .64, H - 260);
      let y = 230, i = f;
      g.lineWidth = 6.5; g.strokeStyle = "#4B1528";
      while (y < H - 220) {
        glyphs[i % glyphs.length](cx, y, fw * .42);
        y += fw * .62; i += 2;
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }

  // ---------- obelisk ----------
  const root = new THREE.Group();
  const ob = new THREE.Group();
  root.add(ob);
  scene.add(root);

  const stone = new THREE.MeshStandardMaterial({ map: glyphTexture(), roughness: .82, metalness: .05, flatShading: true });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.42, .6, 4, 4, 1, false), stone);
  shaft.geometry.rotateY(Math.PI / 4);
  ob.add(shaft);

  const gold = new THREE.MeshStandardMaterial({ color: C.orange, emissive: 0xf28a4b, emissiveIntensity: .55, metalness: .7, roughness: .28, flatShading: true });
  const tip = new THREE.Mesh(new THREE.ConeGeometry(.42, .62, 4), gold);
  tip.geometry.rotateY(Math.PI / 4);
  tip.position.y = 2 + .31;
  ob.add(tip);

  const baseMat = new THREE.MeshStandardMaterial({ color: C.burgundy, roughness: .6, metalness: .15, flatShading: true });
  const base1 = new THREE.Mesh(new THREE.BoxGeometry(1.7, .26, 1.7), baseMat);
  base1.position.y = -2.13;
  const base2 = new THREE.Mesh(new THREE.BoxGeometry(2.3, .22, 2.3), new THREE.MeshStandardMaterial({ color: C.copper, roughness: .7, flatShading: true }));
  base2.position.y = -2.37;
  ob.add(base1, base2);

  // ---------- sun disc glow ----------
  function glowTex() {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const g = c.getContext("2d"), r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    r.addColorStop(0, "rgba(242,138,75,.9)"); r.addColorStop(.35, "rgba(242,138,75,.35)"); r.addColorStop(1, "rgba(242,138,75,0)");
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glow.position.set(0, 1.9, -1.6);
  root.add(glow);

  // ---------- solar rays (fan like the logo) ----------
  const rays = new THREE.Group();
  const rayMat = new THREE.MeshBasicMaterial({ color: C.orange, transparent: true, opacity: .95 });
  for (let i = 0; i < 9; i++) {
    const a = (-80 + i * 20) * Math.PI / 180;
    const len = i === 4 ? 1.25 : (i % 2 ? .95 : 1.1);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.055, len), rayMat);
    m.geometry.translate(0, len / 2 + .55, 0);
    m.rotation.z = -a;
    m.userData.base = len;
    rays.add(m);
  }
  rays.position.y = 2.25;
  root.add(rays);

  // ---------- sand particles ----------
  const N = innerWidth < 700 ? 260 : 650;
  const pos = new Float32Array(N * 3), spd = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - .5) * 12;
    pos[i * 3 + 1] = (Math.random() - .5) * 9;
    pos[i * 3 + 2] = (Math.random() - .5) * 6;
    spd[i] = .002 + Math.random() * .006;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dots = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: C.orange, size: .035, transparent: true, opacity: .75, depthWrite: false }));
  scene.add(dots);

  // ---------- floating hieroglyph rings ----------
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.1, .006, 6, 140), new THREE.MeshBasicMaterial({ color: C.pink, transparent: true, opacity: .35 }));
  ring.rotation.x = Math.PI / 2.2;
  ring.position.y = -1.2;
  root.add(ring);
  const ring2 = ring.clone();
  ring2.scale.setScalar(1.35); ring2.position.y = -.4; ring2.material = ring.material.clone(); ring2.material.opacity = .18;
  root.add(ring2);

  // ---------- lights ----------
  scene.add(new THREE.AmbientLight(0xffe6d2, .42));
  const key = new THREE.DirectionalLight(0xffc49a, 1.45); key.position.set(-4, 3, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(C.pink, 1.1); rim.position.set(5, 2, -4); scene.add(rim);
  const tipLight = new THREE.PointLight(C.orange, 2.2, 6); tipLight.position.set(0, 2.6, .8); root.add(tipLight);

  // ---------- layout ----------
  function layout() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const mobile = w < 960;
    // centre the obelisk in the left half of the hero
    const side = document.documentElement.dir === "rtl" ? -1 : 1; // obelisk sits opposite the headline
    root.position.x = mobile ? 0 : side * Math.min(3.4, 1.5 * camera.aspect);
    root.scale.setScalar(mobile ? .7 : .74);
    root.userData.baseY = mobile ? -.1 : -.35;
  }
  addEventListener("resize", layout);
  layout();

  // ---------- interaction ----------
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener("pointermove", (e) => { mouse.tx = (e.clientX / innerWidth - .5) * 2; mouse.ty = (e.clientY / innerHeight - .5) * 2; });

  const state = { rise: reduce ? 1 : 0, scroll: 0, visible: true };
  window.OB3D = {
    intro() { if (window.gsap) gsap.to(state, { rise: 1, duration: 2.2, ease: "expo.out" }); else state.rise = 1; },
    setScroll(p) { state.scroll = p; },
  };
  new IntersectionObserver(([e]) => { state.visible = e.isIntersecting; }, { threshold: 0 }).observe(canvas);

  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!state.visible) return;
    const t = clock.getElapsedTime();
    mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05;

    const spin = reduce ? 0 : t * .22;
    ob.rotation.y = spin + mouse.x * .5 + state.scroll * 3.2;
    root.rotation.x = mouse.y * .08 + state.scroll * .25;
    root.rotation.z = -mouse.x * .04;
    root.position.y = root.userData.baseY + (1 - state.rise) * -7 + Math.sin(t * .9) * .06 + state.scroll * 1.2;

    rays.children.forEach((r, i) => {
      const s = .55 + .45 * Math.sin(t * 2 + i * .7);
      r.scale.y = state.rise * (.7 + s * .5);
    });
    rays.rotation.z = Math.sin(t * .5) * .05;
    rayMat.opacity = .95 * state.rise * (1 - state.scroll);
    glow.material.opacity = state.rise * (.85 + Math.sin(t * 1.4) * .15);
    gold.emissiveIntensity = .45 + Math.sin(t * 2) * .2;
    ring.rotation.z = t * .15; ring2.rotation.z = -t * .1;
    ring.material.opacity = .35 * state.rise;

    const p = pGeo.attributes.position.array;
    for (let i = 0; i < N; i++) {
      p[i * 3 + 1] += spd[i];
      p[i * 3] += Math.sin(t + i) * .0015;
      if (p[i * 3 + 1] > 4.5) p[i * 3 + 1] = -4.5;
    }
    pGeo.attributes.position.needsUpdate = true;
    dots.rotation.y = mouse.x * .1;

    renderer.render(scene, camera);
  }
  tick();
})();
