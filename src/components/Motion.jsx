import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { animate, inView, stagger, scroll } from 'framer-motion';

/*
 * Calm, editorial motion for the whole site (framer-motion).
 * - hero: slow image settle, headline and buttons rise in one after another
 * - sections: labels, headings, copy, photos and cards fade up as they scroll into view
 * - groups (cards, lists, video tiles) stagger
 * Runs again on every route change, skips elements that carry their own transform, and is off for
 * visitors who prefer reduced motion.
 */
const EASE = [0.22, 1, 0.36, 1];
const SINGLES = [
  'section .lab', 'section .hd', 'section h1', 'section h2', 'section h3', 'section .body', 'section .lnk',
  'section .btns', 'section .center .pill', 'section .head p', 'section .tog', 'section .plate',
  'main section p', 'section .d', 'section .pill',
];
const ENGRAVE_ROUTES = ['/shop', '/champagne-cart', '/live-engraving', '/contact', '/shipping-policy', '/gallery', '/cart', '/faq', '/privacy', '/terms', '/forgot-password'];
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const GROUPS = ['.two', '.three', '.occ', '.mq-none'];

function reveal(el, delay = 0, y = 26) {
  if (!el || el.dataset.m || el.closest('header') || el.closest('.hero') || el.closest('.pv') || el.closest('.le-ph')) return;
  const r = el.getBoundingClientRect(); if (r.left > window.innerWidth - 20 || r.right < 0) return;
  const st = el.getAttribute('style') || '';
  if (/translate|rotate|scale\(/.test(st)) return;
  el.dataset.m = '1';
  el.style.opacity = '0';
  inView(el, () => {
    animate(el, { opacity: [0, 1], transform: [`translateY(${y}px)`, 'translateY(0px)'] }, { duration: 0.9, delay, ease: EASE })
      .then(() => { el.style.transform = ''; el.style.opacity = ''; });
  }, { margin: '0px 0px -8% 0px' });
}


/* The last word (or last two, on long headings) is set in the gold engraved script. Headings can mark their own with <em>. */
const PLAIN = /^\/(account|checkout|cart|admin|sign-in|forgot)/;
/* reading pages: plain headings, no engraving effect */
const NOFX = /^\/(faq|shipping|privacy|terms)/;
function accentWords(h, auto) {
  const mine = [...h.querySelectorAll('em,.acc')].map((e) => (e.textContent || '').trim()).filter(Boolean).join(' ');
  if (mine) return mine.split(/\s+/).length;
  if (!auto) return 0;
  const n = (h.textContent || '').trim().split(/\s+/).length;
  return n >= 4 ? 2 : n >= 2 ? 1 : 0;
}
function autoEm(h) {
  if (h.querySelector('em,.acc') || h.children.length) return;
  const ws = (h.textContent || '').trim().split(/\s+/); if (ws.length < 2) return;
  const n = ws.length >= 4 ? 2 : 1;
  h.innerHTML = esc(ws.slice(0, -n).join(' ')) + ' <em>' + esc(ws.slice(-n).join(' ')) + '</em>';
}
// page headline: each word is burned in by a travelling laser point
function engraveH1(h, auto) {
  if (!h || h.dataset.m || h.closest('.hero .eng') || h.classList.contains('eng')) return;
  const t = (h.innerText || h.textContent || '').replace(/\s+/g, ' ').trim(); if (!t) return;
  h.dataset.m = '1'; h.setAttribute('aria-label', t);
  const ws = t.split(' '), step = ws.length <= 3 ? 0.95 : 0.55; // short headlines burn in one word at a time
  const an = accentWords(h, auto);
  h.innerHTML = ws.map((w, i) => `<span class="ew${i >= ws.length - an ? ' acc' : ''}" aria-hidden="true" data-t="${esc(w)}" style="--d:${(0.3 + i * step).toFixed(2)}s"><b>${esc(w)}</b></span>`).join(' ');
}
// section headings: a laser burns the heading in one word after another as it scrolls into view
function wrapWords(root) {
  const out = [], acc = [], tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  let k = 0, li = 0;
  while (tw.nextNode()) nodes.push(tw.currentNode);
  // only the very last word of the accent phrase is engraved in the accent colour
  const accNodes = nodes.filter((n) => n.nodeValue.trim() && n.parentElement && n.parentElement.closest('em,.acc'));
  const txtNodes = nodes.filter((n) => n.nodeValue.trim());
  const lastAcc = accNodes.length ? accNodes[accNodes.length - 1] : txtNodes[txtNodes.length - 1];
  nodes.forEach((n) => {
    if (!n.nodeValue.trim()) return;
    const parts = n.nodeValue.split(/(\s+)/).filter((x) => x);
    let lastIdx = -1; parts.forEach((x, i) => { if (!/^\s+$/.test(x)) lastIdx = i; });
    const f = document.createDocumentFragment();
    parts.forEach((part, pi) => {
      if (/^\s+$/.test(part)) { f.appendChild(document.createTextNode(part)); return; }
      const isAcc = n === lastAcc && pi === lastIdx;
      if (isAcc) {
        const w = document.createElement('span'); w.className = 'aw'; w._k = k++;
        [...part].forEach((ch) => { const l = document.createElement('span'); l.className = 'lt'; l.textContent = ch; l.style.setProperty('--i', li++); w.appendChild(l); });
        f.appendChild(w); acc.push(w); return;
      }
      const w = document.createElement('span'); w.className = 'lw lz'; w.textContent = part; w.style.setProperty('--p', '0%'); w.style.setProperty('--b', '0'); w._k = k++;
      f.appendChild(w); out.push(w);
    });
    n.parentNode.replaceChild(f, n);
  });
  out.acc = acc;
  return out;
}
function laserH2(h, auto) {
  if (!h || h.dataset.m || h.closest('.hero') || h.closest('header') || h.querySelector('.ew')) return;
  if (auto) autoEm(h);
  const t = (h.textContent || '').replace(/\s+/g, ' ').trim(); if (!t) return;
  h.dataset.m = '1'; h.setAttribute('aria-label', t);
  const words = wrapWords(h); if (!words.length && !words.acc.length) return;
  const base = '0.1s';
  words.acc.forEach((w) => w.style.setProperty('--base', base));
  // plain words stay put; only the last word is engraved in (story headings are lit by their chapter, see Story3D)
  words.forEach((w) => { w.classList.remove('lz'); w.style.removeProperty('--p'); w.style.removeProperty('--b'); });
  if (h.classList.contains('s3-h')) return;
  inView(h, () => { words.acc.forEach((w) => w.classList.add('lit')); }, { margin: '0px 0px -12% 0px' });
}
// the hero heading: plain words stay, the accent is engraved letter by letter once the page has settled
function heroAccent(h) {
  if (!h || h.dataset.m) return;
  h.dataset.m = '1';
  const words = wrapWords(h);
  words.forEach((w) => { w.classList.remove('lz'); w.style.removeProperty('--p'); w.style.removeProperty('--b'); });
  words.acc.forEach((w) => w.style.setProperty('--base', '0.5s'));
  setTimeout(() => words.acc.forEach((w) => w.classList.add('lit')), 350);
}
// photos drift slightly against the scroll
function parallax(el) {
  if (!el || el.dataset.px || el.closest('.white') || el.closest('.pv')) return;
  el.dataset.px = '1'; const host = el.closest('.ph') || el.parentElement;
  el.style.transform = 'scale(1.14)';
  scroll(animate(el, { transform: ['translateY(-5%) scale(1.14)', 'translateY(5%) scale(1.14)'] }, { ease: 'linear' }), { target: host, offset: ['start end', 'end start'] });
}

export default function Motion() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const run = () => {
      if (NOFX.test(pathname)) document.querySelectorAll('h1, h2').forEach((h) => { h.dataset.m = 'plain'; });
      else {
        if (ENGRAVE_ROUTES.includes(pathname)) heroAccent(document.querySelector('main h1, h1'));
        document.querySelectorAll('.hv-h').forEach(heroAccent);
        document.querySelectorAll('section h2, section h1, h1.pgh-h').forEach((h) => { if (!h.closest('.hero')) laserH2(h, !PLAIN.test(pathname)); });
      }
      document.querySelectorAll('.ph img, .ph video').forEach(parallax);
      // hero
      const img = document.querySelector('.hero-img');
      if (img && !img.dataset.m) { img.dataset.m = '1'; animate(img, { transform: ['scale(1.12)', 'scale(1)'] }, { duration: 2.4, ease: EASE }); }
      const hc = document.querySelector('.hero-copy');
      if (hc && !hc.dataset.m) {
        hc.dataset.m = '1';
        const kids = [...hc.children]; kids.forEach((k) => { k.style.opacity = '0'; });
        animate(kids, { opacity: [0, 1], transform: ['translateY(34px)', 'translateY(0px)'] }, { duration: 1.1, delay: stagger(0.16, { startDelay: 0.25 }), ease: EASE })
          .then(() => kids.forEach((k) => { k.style.opacity = ''; k.style.transform = ''; }));
      }
      // groups first so their children are not animated twice
      GROUPS.forEach((g) => document.querySelectorAll('section ' + g).forEach((grp) => {
        if (grp.dataset.m) return; grp.dataset.m = '1';
        const kids = [...grp.children]; kids.forEach((k) => { k.dataset.m = '1'; k.style.opacity = '0'; });
        inView(grp, () => {
          animate(kids, { opacity: [0, 1], transform: ['translateY(30px)', 'translateY(0px)'] }, { duration: 0.9, delay: stagger(0.12), ease: EASE })
            .then(() => kids.forEach((k) => { k.style.opacity = ''; k.style.transform = ''; }));
        }, { margin: '0px 0px -8% 0px' });
      }));
      // split layouts: photo glides in from the side
      document.querySelectorAll('.split .ph').forEach((p) => {
        if (p.dataset.m) return; p.dataset.m = '1'; p.style.opacity = '0';
        inView(p, () => { animate(p, { opacity: [0, 1], transform: ['translateX(-28px)', 'translateX(0px)'] }, { duration: 1.1, ease: EASE }).then(() => { p.style.opacity = ''; p.style.transform = ''; }); }, { margin: '0px 0px -10% 0px' });
      });
      document.querySelectorAll('.split .tx > *').forEach((el, i) => reveal(el, i * 0.08, 22));
      SINGLES.forEach((sel) => document.querySelectorAll(sel).forEach((el) => reveal(el)));
      // other pages: cards, tiles, reel, form blocks
      document.querySelectorAll('section .card, section figure, section .reel > *, section form, section details, section img:not(.hero-img)')
        .forEach((el, i) => reveal(el, (i % 4) * 0.07, 22));
    };
    const t1 = setTimeout(run, 120); const t2 = setTimeout(run, 900); const t3 = setTimeout(run, 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [pathname]);
  return null;
}
