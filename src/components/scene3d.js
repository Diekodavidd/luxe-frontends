import * as THREE from 'three';

/*
  Luxe Gatherings, scroll story.
  Everything on this stage is a real camera photograph of a real piece (cut out of its photo and set in depth),
  not computer-built geometry. Chapter text is HTML; this file only handles the photographic stage.
*/
export const CH = [0.05, 0.3, 0.53, 0.69, 0.88];
export const TL = { engrave: 0.3, cart: 0.53, shop: 0.69 };

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a || 1))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

/* warm cream, shifting through lighter and deeper shades of itself (client colour direction) */
const BGS = [[0, '#f7eee0'], [0.2, '#f3e9d8'], [0.4, '#efe3cf'], [0.48, '#f8f0e3'], [0.6, '#f3e9d8'], [0.66, '#efe3cf'], [0.78, '#f1e7d6'], [1, '#faf6ef']];
function bgAt(p, out) {
  for (let i = 0; i < BGS.length - 1; i++) {
    const a = BGS[i], b = BGS[i + 1];
    if (p <= b[0]) { out.set(a[1]); return out.lerp(new THREE.Color(b[1]), smooth(0, 1, (p - a[0]) / (b[0] - a[0] || 1))); }
  }
  return out.set(BGS[BGS.length - 1][1]);
}

export function webglOK() {
  try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; }
}

const SERIF = '"Cormorant Garamond", "Playfair Display", Georgia, serif';
const SANS = 'Jost, "Helvetica Neue", Arial, sans-serif';

export function createScene(canvas, opts = {}) {
  const small = !!opts.small;
  const VB = opts.vbase || '/assets/video/', PB = opts.pbase || '/assets/photos/', CB = opts.cbase || '/assets/cut/';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const bg = new THREE.Color(BGS[0][1]); scene.background = bg;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100); camera.position.set(0, 0, 10);
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const disposables = [];
  const loader = new THREE.TextureLoader();

  const tex = (url, cb) => loader.load(url, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; disposables.push(t); cb && cb(t); });

  /* every group carries a list of materials so a chapter can fade it as one */
  const mkGroup = () => { const g = new THREE.Group(); g.userData.mats = []; scene.add(g); return g; };
  const setFade = (g, a) => { g.visible = a > 0.01; g.userData.mats.forEach((m) => { m.opacity = a * (m.userData.base == null ? 1 : m.userData.base); }); };
  const addMat = (g, m, base) => { m.userData.base = base == null ? 1 : base; g.userData.mats.push(m); disposables.push(m); return m; };

  /* a soft shadow made from the piece's own silhouette, blurred */
  const shadowFrom = (img, blur) => {
    const w = Math.min(512, img.width), h = Math.round(w * img.height / img.width), pad = blur * 3;
    const c = document.createElement('canvas'); c.width = w + pad * 2; c.height = h + pad * 2; const x = c.getContext('2d');
    x.filter = 'blur(' + blur + 'px)'; x.drawImage(img, pad, pad, w, h); x.filter = 'none';
    x.globalCompositeOperation = 'source-in'; x.fillStyle = '#1c0d14'; x.fillRect(0, 0, c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; disposables.push(t);
    return { t, ex: (w + pad * 2) / w, ey: (h + pad * 2) / h };
  };

  /* a cut-out photo as a plane of height H. */
  const piece = (group, url, H, o = {}) => {
    const pv = new THREE.Group(); group.add(pv);
    const holder = new THREE.Group(); pv.add(holder);
    const rec = { pv, holder, H, w: H, overlays: [] };
    tex(url, (t) => {
      const asp = t.image.width / t.image.height; const W = H * asp; rec.w = W;
      const m = addMat(group, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false, color: o.tint || 0xffffff }));
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, H), m); mesh.renderOrder = o.order || 0; holder.add(mesh); disposables.push(mesh.geometry);
      if (o.shadow !== false) {
        const sh = shadowFrom(t.image, 10);
        const sm = addMat(group, new THREE.MeshBasicMaterial({ map: sh.t, transparent: true, depthWrite: false, toneMapped: false }), o.shadowOpacity == null ? 0.42 : o.shadowOpacity);
        const smesh = new THREE.Mesh(new THREE.PlaneGeometry(W * sh.ex, H * sh.ey), sm); smesh.position.set(0.1 * H * 0.35, -0.12 * H * 0.35, -0.03); smesh.renderOrder = (o.order || 0) - 1; holder.add(smesh); disposables.push(smesh.geometry);
      }
      rec.overlays.forEach((f) => f());
      rec.ready = true;
    });
    return rec;
  };

  /* laser-etched text on a region of a piece. Dark etch plus a hairline highlight, as real engraving reads on polished metal. */
  const engr = [];
  const engrave = (group, rec, region, draw, px = 1100) => {
    const state = { reveal: 1, tex: null, canvas: null, ctx: null, mesh: null };
    rec.overlays.push(() => {
      const w = rec.w * region.w, h = rec.H * region.h;
      const c = document.createElement('canvas'); c.width = px; c.height = Math.max(8, Math.round(px * h / w)); state.canvas = c; state.ctx = c.getContext('2d');
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso; state.tex = t; disposables.push(t);
      const m = addMat(group, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }));
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); mesh.renderOrder = 5;
      mesh.position.set((region.x + region.w / 2 - 0.5) * rec.w, (0.5 - region.y - region.h / 2) * rec.H, 0.01); rec.holder.add(mesh); state.mesh = mesh; disposables.push(mesh.geometry);
      state.paint();
    });
    state.paint = () => {
      if (!state.ctx) return; const c = state.canvas, x = state.ctx; x.clearRect(0, 0, c.width, c.height);
      x.save(); x.beginPath(); x.rect(0, 0, c.width * state.reveal, c.height); x.clip();
      draw(x, c.width, c.height);
      x.restore(); state.tex.needsUpdate = true;
    };
    engr.push(state); return state;
  };
  const etch = (x, fn) => {
    x.fillStyle = 'rgba(255,244,214,.38)'; x.strokeStyle = 'rgba(255,244,214,.38)'; x.save(); x.translate(1.4, 1.6); fn(); x.restore();
    x.fillStyle = 'rgba(62,38,12,.88)'; x.strokeStyle = 'rgba(62,38,12,.88)'; fn();
  };
  const textDraw = (str, font, spacing = '0px') => (x, W, H) => { x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font.replace('{h}', Math.round(H * 0.62)); x.letterSpacing = spacing; etch(x, () => x.fillText(str, W / 2, H * 0.54)); };

  const fontsReady = (document.fonts && document.fonts.load) ? Promise.all([document.fonts.load('italic 500 80px "Cormorant Garamond"'), document.fonts.load('500 40px Jost')]).catch(() => {}) : Promise.resolve();

  /* ------------------------------------------------ hero and live engraving: the gold curb ID bracelet */
  const heroG = mkGroup();
  const brace = piece(heroG, CB + 'bracelet-curb-gold.webp', 4.2, { order: 3 });
  const silver = piece(heroG, CB + 'bracelet-id-silver.webp', 3.0, { order: 1, tint: 0xd9cdd2, shadowOpacity: 0.3 });
  const NAMES = [['A & J', ''], ['06.14.26', ''], ['M · L', '']];
  const bEng = engrave(heroG, brace, { x: 0.205, y: 0.905, w: 0.595, h: 0.075 }, (x, W, H) => {
    const n = NAMES[bEng.i || 0]; x.textAlign = 'center'; x.textBaseline = 'middle'; x.globalAlpha = bEng.alpha == null ? 1 : bEng.alpha;
    x.font = 'italic 500 ' + Math.round(H * 0.95) + 'px ' + SERIF; x.letterSpacing = '0px';
    bEng.tw = Math.min(0.95, x.measureText(n[0] + n[1]).width / W + 0.02);
    etch(x, () => x.fillText(n[0] + n[1], W / 2, H * 0.52));
    if (false) { /* freshly burned metal glows at the writing edge */
      const ex = W * bEng.reveal; x.save(); x.globalCompositeOperation = 'source-atop'; const g = x.createLinearGradient(ex - W * 0.06, 0, ex, 0); g.addColorStop(0, 'rgba(255,120,60,0)'); g.addColorStop(1, 'rgba(255,150,80,.8)'); x.fillStyle = g; x.fillRect(ex - W * 0.06, 0, W * 0.06, H); x.restore();
    }
    x.globalAlpha = 1;
  }, 1400);
  bEng.i = 0; bEng.reveal = 0;
  const laser = new THREE.Group(); heroG.add(laser);
  const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,225,215,1)'); g.addColorStop(0.1, 'rgba(255,50,45,1)'); g.addColorStop(0.4, 'rgba(235,10,30,.5)'); g.addColorStop(1, 'rgba(255,0,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); disposables.push(t); return t; })();
  const laserMat = addMat(heroG, new THREE.SpriteMaterial({ map: dotTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }), 1);
  const laserSp = new THREE.Sprite(laserMat); laserSp.scale.set(0.2, 0.2, 1); laserSp.renderOrder = 9; laser.add(laserSp);
  /* the beam: a thin red line coming in from above */
  const beamTex = (() => { const c = document.createElement('canvas'); c.width = 8; c.height = 128; const x = c.getContext('2d'); const g = x.createLinearGradient(0, 128, 0, 0); g.addColorStop(0, 'rgba(238,18,34,.95)'); g.addColorStop(0.55, 'rgba(238,18,34,.55)'); g.addColorStop(1, 'rgba(238,18,34,0)'); x.fillStyle = g; x.fillRect(2, 0, 4, 128); const t = new THREE.CanvasTexture(c); disposables.push(t); return t; })();
  const beamMat = addMat(heroG, new THREE.MeshBasicMaterial({ map: beamTex, blending: THREE.NormalBlending, transparent: true, depthWrite: false, toneMapped: false }), 0.9);
  const beamG = new THREE.PlaneGeometry(0.035, 3.2); beamG.translate(0, 1.6, 0); disposables.push(beamG);
  const beam = new THREE.Mesh(beamG, beamMat); beam.renderOrder = 8; beam.rotation.z = -0.22; laser.add(beam);
  /* a few hot sparks lifting off the metal */
  const sparks = [];
  for (let i = 0; i < 14; i++) { const sm = addMat(heroG, new THREE.SpriteMaterial({ map: dotTex, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }), 0); const sp = new THREE.Sprite(sm); sp.renderOrder = 9; sp.visible = false; heroG.add(sp); sparks.push({ sp, sm, life: 0, vx: 0, vy: 0 }); }
  laser.visible = false;

  /* the real photographs of the process, set behind it like contact prints */
  const printMat = (g) => addMat(g, new THREE.MeshBasicMaterial({ color: 0xf6efe5, transparent: true, depthWrite: false, toneMapped: false }));
  const prints = [];
  const framedPhoto = (group, url, H, o = {}) => {
    const g = new THREE.Group(); group.add(g);
    const rec = { g, w: H * (o.aspect || 0.7), H, border: o.border == null ? 0.045 : o.border };
    tex(url, (t) => {
      const asp = t.image.width / t.image.height; const W = H * asp; rec.w = W; const b = rec.border;
      const sh = shadowFrom(t.image, 12); const sm = addMat(group, new THREE.MeshBasicMaterial({ map: sh.t, transparent: true, depthWrite: false, toneMapped: false }), 0.5);
      const smesh = new THREE.Mesh(new THREE.PlaneGeometry((W + b * 2) * sh.ex, (H + b * 2) * sh.ey), sm); smesh.position.set(0.06, -0.09, -0.03); g.add(smesh); disposables.push(smesh.geometry);
      const fm = printMat(group); const fr = new THREE.Mesh(new THREE.PlaneGeometry(W + b * 2, H + b * 2), fm); g.add(fr); disposables.push(fr.geometry);
      const pm = addMat(group, new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }));
      const ph = new THREE.Mesh(new THREE.PlaneGeometry(W, H), pm); ph.position.z = 0.005; g.add(ph); disposables.push(ph.geometry);
      [fr, ph, smesh].forEach((m, i) => { m.renderOrder = 2 + i; });
      rec.ready = true;
    });
    return rec;
  };
  const printJose = framedPhoto(heroG, PB + 'laser-jose-bracelet.jpg', 3.0);
  const printLaser = framedPhoto(heroG, PB + 'laser-inside.jpg', 2.2);

  /* ------------------------------------------------ champagne cart: the real cart, glasses and flowers */
  const cartG = mkGroup();
  const cartPiece = framedPhoto(cartG, PB + 'cart-hero.jpg', 5.0, { border: 0.02 });
  const printCart = framedPhoto(cartG, PB + 'cart-guests.jpg', 2.9, { border: 0.02 });
  const printGroup = framedPhoto(cartG, PB + 'cart-wide.jpg', 1.5, { border: 0.02 });
  const printLogo = framedPhoto(cartG, PB + 'cart-engraved.jpg', 2.0, { border: 0.02 });
  const printHost = framedPhoto(cartG, PB + 'host-wave.jpg', 1.7);

  /* ------------------------------------------------ the shop: real engraved-to-order pieces */
  const shopG = mkGroup();
  const shopItems = [];
  // piece() above registers materials on the group it is given; give it shopG so one fade covers all
  const mkHang = (url, H, x, y, o, text) => {
    const pivot = new THREE.Group(); shopG.add(pivot); pivot.position.set(x, y, o.z || 0);
    const rec = piece(shopG, url, H, { order: o.order || 2 });
    pivot.add(rec.pv); rec.holder.position.y = o.anchorTop === false ? 0 : -H / 2;
    rec.pivot = pivot; rec.sway = { ph: Math.random() * 6, amp: o.amp == null ? 0.018 : o.amp }; rec.x = x; rec.y = y; rec.baseRot = o.rot || 0; rec.noSway = !!o.noSway;
    if (text) text(rec);
    shopItems.push(rec); return rec;
  };
  const DISC = mkHang(CB + 'necklace-disc-gold.webp', 3.1, 0.55, 2.55, { z: 0, order: 3 }, (r) => engrave(shopG, r, { x: 0.18, y: 0.66, w: 0.64, h: 0.3 }, (x, W, H) => {
    x.textAlign = 'center'; x.textBaseline = 'middle'; etch(x, () => { x.font = 'italic 500 ' + Math.round(H * 0.58) + 'px ' + SERIF; x.fillText('M', W / 2, H * 0.4); x.font = '500 ' + Math.round(H * 0.1) + 'px ' + SANS; x.letterSpacing = '4px'; x.fillText('12 \u00b7 06 \u00b7 26', W / 2, H * 0.82); x.lineWidth = Math.max(1.5, H * 0.012); x.beginPath(); x.arc(W / 2, H * 0.5, Math.min(W, H) * 0.47, 0, Math.PI * 2); x.stroke(); });
  }, 900));
  const CROSS = mkHang(CB + 'necklace-cross-gold.webp', 2.5, 1.95, 2.55, { z: 0.15, order: 4 }, (r) => engrave(shopG, r, { x: 0.405, y: 0.783, w: 0.46, h: 0.058 }, (x, W, H) => {
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '500 ' + Math.round(H * 0.74) + 'px ' + SANS; x.letterSpacing = Math.round(H * 0.07) + 'px';
    etch(x, () => x.fillText('11.02.25', W / 2, H * 0.53));
  }, 1000));
  const BAR = mkHang(CB + 'necklace-bar-gold.webp', 2.6, 3.4, 2.55, { z: -0.2, order: 2 }, (r) => engrave(shopG, r, { x: 0.12, y: 0.885, w: 0.78, h: 0.1 }, textDraw('Grace', 'italic 500 {h}px ' + SERIF), 1000));
  const TAG = mkHang(CB + 'dogtag-bone-gold.webp', 1.2, 1.2, -1.2, { z: 0.35, order: 5, anchorTop: false, rot: 0.05, amp: 0.012, noSway: true }, (r) => engrave(shopG, r, { x: 0.22, y: 0.36, w: 0.56, h: 0.3 }, textDraw('ROCKY', '600 {h}px ' + SERIF, '4px'), 900));
  const RING = mkHang(CB + 'ring-twist-gold.webp', 1.0, 2.55, -1.35, { z: 0.4, order: 5, anchorTop: false, rot: -0.1, amp: 0.01, noSway: true }, null);

  /* ------------------------------------------------ real events: every clip and photo, flown through */
  const evG = mkGroup();
  const media = [
    ['v', 'hero-engrave'], ['p', 'cart-group-wide'], ['v', 'customers'], ['p', 'cart-pink'], ['v', 'rings'], ['p', 'booth-setup'], ['v', 'guests'], ['p', 'laser-tent'],
    ['v', 'engraving-table'], ['p', 'table-display'], ['v', 'laser'], ['p', 'host-wave'], ['v', 'event-reel'], ['p', 'gift-bag'], ['v', 'booth-host'], ['p', 'cart-group'],
    ['v', 'dog-tag'], ['p', 'laser-inside'], ['v', 'gift-bag'], ['p', 'event-mora-bracelet'], ['v', 'booth-details'], ['p', 'cart-logo'], ['v', 'bone-tag'], ['p', 'dog-tag-pup'],
    ['v', 'gift-wrap'], ['p', 'cross-card'], ['v', 'price-table'], ['p', 'booth'], ['v', 'saturdays'], ['v', 'reel'],
  ];
  const vids = []; const frames = [];
  media.forEach((m, i) => {
    const isV = m[0] === 'v'; const H0 = isV ? 3.0 : 2.6;
    const holder = new THREE.Group(); evG.add(holder);
    const rec = { holder, isV, name: m[1], v: null, vt: null, mat: null, mesh: null, fr: null, H0 };
    const fm = addMat(evG, new THREE.MeshBasicMaterial({ color: 0xf3ece2, transparent: true, depthWrite: false, toneMapped: false }), 0.95);
    const fr = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fm); fr.scale.set(1.7 * H0 / 3, H0 + 0.1, 1); holder.add(fr); rec.fr = fr; disposables.push(fr.geometry);
    const mat = addMat(evG, new THREE.MeshBasicMaterial({ color: 0xcfc4c0, transparent: true, depthWrite: false, toneMapped: false }));
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); mesh.scale.set(1.7 * H0 / 3 - 0.1, H0, 1); mesh.position.z = 0.01; holder.add(mesh); fr.visible = mesh.visible = false; rec.mat = mat; rec.mesh = mesh; disposables.push(mesh.geometry);
    rec.apply = (t, aspect) => { fr.visible = mesh.visible = true; t.colorSpace = THREE.SRGBColorSpace; mat.map = t; mat.color.set(0xffffff); mat.needsUpdate = true; if (aspect) { mesh.scale.set(H0 * aspect, H0, 1); fr.scale.set(H0 * aspect + 0.1, H0 + 0.1, 1); } };
    tex((isV ? VB : PB) + m[1] + '.jpg', (t) => { if (!rec.vt) rec.apply(t, t.image.width / t.image.height); });
    const k = Math.floor(i / 2); const side = i % 2 ? 1 : -1;
    holder.position.set(side * ((small ? 1.8 : 3.35) + (k % 3) * 0.45), ((k % 3) - 1) * 1.05 + side * 0.15, -k * 3.1);
    holder.rotation.y = -side * 0.28; holder.userData = { side, i }; frames.push(rec);
  });
  const startVideo = (r) => {
    if (!r.isV || r.v) return; const v = document.createElement('video'); v.src = VB + r.name + '.mp4'; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('muted', ''); v.crossOrigin = 'anonymous';
    v.addEventListener('loadeddata', () => { const vt = new THREE.VideoTexture(v); r.vt = vt; r.apply(vt, v.videoWidth / v.videoHeight); disposables.push(vt); }); r.v = v; vids.push(v);
  };
  evG.position.set(0, 0, -9);


  /* ------------------------------------------------ frame loop */
  const state = { p: 0, mx: 0, my: 0, w: 1, h: 1, raf: 0, run: true, t0: performance.now(), _rv: -1, cyc: 0 };
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect(); state.w = Math.max(1, r.width); state.h = Math.max(1, r.height);
    renderer.setSize(state.w, state.h, false); camera.aspect = state.w / state.h;
    camera.fov = state.w < state.h ? 44 : 30; camera.updateProjectionMatrix();
  }
  const onMove = (e) => { state.mx = (e.clientX / window.innerWidth - 0.5) * 2; state.my = (e.clientY / window.innerHeight - 0.5) * 2; };
  window.addEventListener('pointermove', onMove, { passive: true }); window.addEventListener('resize', resize); resize();

  const wOf = (c, span) => 1 - smooth(0, span, Math.abs(state.p - c));
  const wv = new THREE.Vector3();
  fontsReady.then(() => { engr.forEach((e) => e.paint()); });

  function frame(now) {
    state.raf = requestAnimationFrame(frame); if (!state.run) return;
    const t = window.__lgT != null ? window.__lgT : (now - state.t0) / 1000; const p = state.p; const portrait = state.w < state.h; const sx = portrait ? 0 : 1;
    bgAt(p, bg);

    /* hero / engraving */
    const wHero = 1 - smooth(0.43, 0.49, p);
    setFade(heroG, wHero);
    if (heroG.visible) {
      const close = smooth(0.15, 0.3, p);
      const bx = lerp(2.2 * sx, 1.55 * sx, close), by = lerp(0.0, 0.1, close) + (portrait ? 2.6 : 0);
      const sc = (portrait ? 0.56 : 1) * lerp(0.78, 0.86, close);
      brace.pv.position.set(bx + state.mx * 0.08, by - state.my * 0.05, lerp(0, 0.6, close) - (1 - wHero) * 6);
      brace.pv.scale.setScalar(sc);
      brace.pv.rotation.set(lerp(0.04, -0.03, close) + Math.sin(t * 0.5) * 0.01 - state.my * 0.025, lerp(-0.22, 0.12, close) + state.mx * 0.06 + Math.sin(t * 0.3) * 0.02, lerp(-0.06, 0.02, close));
      silver.pv.position.set(lerp(3.55 * sx, 4.9 * sx, close) + state.mx * 0.03, lerp(-1.1, 2.1, close) + (portrait ? 2.2 : 0), -1.4 - (1 - wHero) * 6);
      silver.pv.scale.setScalar(portrait ? 0.5 : lerp(0.8, 0.5, close)); silver.pv.rotation.set(0.05, 0.28, lerp(0.22, 0.45, close) + Math.sin(t * 0.4) * 0.01);
      const pr = smooth(0.17, 0.27, p) * (1 - smooth(0.4, 0.46, p));
      [printJose, printLaser].forEach((r, i) => { r.g.visible = pr > 0.01; });
      printJose.g.position.set(lerp(6.2, 4.15, pr), lerp(-0.6, 0.55, pr), -1.2); printJose.g.rotation.set(0, -0.3, -0.07); printJose.g.scale.setScalar(0.6);
      printLaser.g.position.set(lerp(6.2, 4.05, pr), lerp(-1.6, -1.55, pr), -0.8); printLaser.g.rotation.set(0, -0.22, 0.06); printLaser.g.scale.setScalar(0.52);
      if (portrait) { printJose.g.visible = false; printLaser.g.visible = false; }

      /* every so often the laser writes a name, the name stays a moment, then the plate rests */
      const CY = 13, tp = Math.max(0, t), tc = tp % CY, idx = Math.floor(tp / CY) % NAMES.length;
      const W0 = 1.0, W1 = 4.6, HOLD = 9.0, GONE = 9.8;
      let rv = 0, alpha = 1, writing = false;
      if (tc < W0) { rv = 0; alpha = 0; } else if (tc < W1) { rv = (tc - W0) / (W1 - W0); rv = rv * (2 - rv) * 0.35 + rv * 0.65; writing = true; } else if (tc < HOLD) rv = 1; else if (tc < GONE) { rv = 1; alpha = 1 - (tc - HOLD) / (GONE - HOLD); } else { rv = 0; alpha = 0; }
      if (bEng.i !== idx) bEng.i = idx;
      const tw = bEng.tw || 0.4, edge = rv >= 1 ? 1 : 0.5 - tw / 2 + tw * rv;
      if (brace.ready && bEng.ctx) {
        if (Math.abs((state._rv || 0) - edge) > 0.003 || Math.abs((state._al == null ? 1 : state._al) - alpha) > 0.01 || state._i !== idx) { bEng.reveal = rv <= 0 ? 0 : edge; bEng.alpha = alpha; bEng.paint(); state._rv = edge; state._al = alpha; state._i = idx; }
        const on = writing && wHero > 0.5;
        laser.visible = false; /* no red laser on the bracelet */
        if (on) {
          const reg = { x: 0.205, w: 0.595 };
          const ly0 = 0.5 - 0.942, scan = Math.sin(t * 38) * 0.022;
          const lx = (reg.x + reg.w * edge - 0.5) * brace.w;
          const v = new THREE.Vector3(lx, (ly0 + scan) * brace.H, 0.03); brace.holder.localToWorld(v); heroG.worldToLocal(v); laser.position.copy(v);
          laserSp.scale.setScalar((0.17 + Math.sin(t * 55) * 0.02) * (portrait ? 0.6 : 1)); beam.scale.setScalar(portrait ? 0.7 : 1);
          sparks.forEach((q) => { if (q.life <= 0 && Math.random() < 0.35) { q.life = 1; q.vx = (Math.random() - 0.7) * 0.9; q.vy = 0.5 + Math.random() * 0.9; q.sp.position.copy(v); q.sp.visible = true; } });
        }
        const dt = 1 / 60;
        sparks.forEach((q) => { if (q.life > 0) { q.life -= dt * 2.4; q.sp.position.x += q.vx * dt; q.sp.position.y += q.vy * dt; q.vy -= 1.4 * dt; q.sp.scale.setScalar(0.06 * Math.max(q.life, 0)); q.sm.userData.base = 0.9 * Math.max(q.life, 0); q.sm.opacity = q.sm.userData.base * wHero; if (q.life <= 0) q.sp.visible = false; } });
      }
    }

    /* champagne cart */
    const wc = wOf(TL.cart, 0.095); setFade(cartG, Math.min(1, wc * 2.6));
    if (cartG.visible) {
      const tt = (p - TL.cart) / 0.095;
      cartPiece.g.position.set(1.45 * sx + state.mx * 0.08, -0.05 + (portrait ? 2.2 : 0) - (1 - smooth(0, 1, wc)) * 1.3, tt * 1.2);
      cartPiece.g.scale.setScalar(portrait ? 0.5 : 0.84); cartPiece.g.rotation.set(-state.my * 0.015, -0.1 + state.mx * 0.05 + tt * 0.08, 0);
      [printCart, printGroup, printLogo, printHost].forEach((r) => { r.g.visible = !portrait; });
      printCart.g.position.set(4.75 + tt * 0.2, 0.55, -2.4); printCart.g.rotation.set(0, -0.34, 0); printCart.g.scale.setScalar(0.62);
      printLogo.g.position.set(4.55 + tt * 0.16, -2.05, -1.8); printLogo.g.rotation.set(0, -0.3, 0); printLogo.g.scale.setScalar(0.5);
      printGroup.g.position.set(4.35 + tt * 0.16, 2.6, -2.2); printGroup.g.rotation.set(0, -0.3, 0); printGroup.g.scale.setScalar(0.62);
      printHost.g.visible = false;
    }

    /* the shop */
    const ws = wOf(TL.shop, 0.1); setFade(shopG, Math.min(1, ws * 1.4));
    if (shopG.visible) {
      const tt = (p - TL.shop) / 0.1; shopG.position.set(portrait ? -2.1 : 0, (portrait ? 0.9 : 0) - (1 - smooth(0, 1, ws)) * 1.4, tt * 0.9);
      shopG.scale.setScalar(portrait ? 0.62 : 1);
      shopItems.forEach((r) => {
        if (!r.pivot) return; const sw = r.noSway ? 0 : Math.sin(t * 0.7 + r.sway.ph) * r.sway.amp;
        r.pivot.rotation.z = (r.baseRot || 0) + sw; r.pivot.rotation.y = Math.sin(t * 0.3 + r.sway.ph) * 0.12 + state.mx * 0.05;
      });
    }

    /* every clip and photo */
    const we = smooth(0.74, 0.8, p); setFade(evG, we);
    if (evG.visible) {
      /* the camera pauses at every pair so each clip gets its moment */
      const te = Math.min(1, Math.max(0, (p - 0.78) / 0.22)), u = te * 15.4, fi = Math.floor(u), fr = u - fi;
      const stp = fi + smooth(0.45, 0.95, fr), lead = smooth(0, 0.05, te);
      evG.position.set(0, 0, lerp(-12, -2.0, lead) + 3.1 * Math.min(stp, 15.4));
      frames.forEach((r, i) => {
        r.holder.rotation.y = -r.holder.userData.side * (0.28 + Math.sin(t * 0.3 + i) * 0.02);
        r.holder.getWorldPosition(wv); const z = wv.z;
        const fa = 1 - smooth(-1.6, 0.6, z); r.fr.material.userData.base = 0.95 * fa; r.mesh.material.userData.base = fa; r.fr.material.opacity = we * 0.95 * fa; r.mesh.material.opacity = we * fa;
        if (r.isV) {
          if (z > -26 && !r.v) startVideo(r);
          if (r.vt && r.v && !r.v.paused && r.v.readyState >= 2) r.vt.needsUpdate = true;
          if (r.v) { const want = z > -13 && z < 1; if (want && r.v.paused) r.v.play().catch(() => {}); else if (!want && !r.v.paused) r.v.pause(); }
        }
      });
    } else frames.forEach((r) => { if (r.v && !r.v.paused) r.v.pause(); });

    camera.position.x += (state.mx * 0.2 - camera.position.x) * 0.04; camera.position.y += (-state.my * 0.12 - camera.position.y) * 0.04; camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  state.raf = requestAnimationFrame(frame);

  return {
    setProgress(p) { state.p = p; },
    pause(v) { state.run = !v; },
    dispose() {
      cancelAnimationFrame(state.raf); window.removeEventListener('pointermove', onMove); window.removeEventListener('resize', resize);
      vids.forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
      disposables.forEach((d) => d && d.dispose && d.dispose()); renderer.dispose();
    },
  };
}
