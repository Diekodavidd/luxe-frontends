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

// page headline: each word is burned in by a travelling laser point
function engraveH1(h) {
  if (!h || h.dataset.m || h.closest('.hero .eng') || h.classList.contains('eng')) return;
  const t = (h.innerText || h.textContent || '').replace(/\s+/g, ' ').trim(); if (!t) return;
  h.dataset.m = '1'; h.setAttribute('aria-label', t);
  const ws = t.split(' '), step = ws.length <= 3 ? 0.95 : 0.55; // short headlines burn in one word at a time
  h.innerHTML = ws.map((w, i) => `<span class="ew" aria-hidden="true" data-t="${esc(w)}" style="--d:${(0.3 + i * step).toFixed(2)}s"><b>${esc(w)}</b></span>`).join(' ');
}
// section headings: a laser burns the heading in one word after another as it scrolls into view
function wrapWords(root) {
  const out = [], tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (tw.nextNode()) nodes.push(tw.currentNode);
  nodes.forEach((n) => {
    if (!n.nodeValue.trim()) return;
    const f = document.createDocumentFragment();
    n.nodeValue.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) { f.appendChild(document.createTextNode(part)); return; }
      const w = document.createElement('span'); w.className = 'lw lz'; w.textContent = part; w.style.setProperty('--p', '0%'); w.style.setProperty('--b', '0');
      f.appendChild(w); out.push(w);
    });
    n.parentNode.replaceChild(f, n);
  });
  return out;
}
function laserH2(h) {
  if (!h || h.dataset.m || h.closest('.hero') || h.closest('header') || h.querySelector('.ew')) return;
  const t = (h.textContent || '').replace(/\s+/g, ' ').trim(); if (!t) return;
  h.dataset.m = '1'; h.setAttribute('aria-label', t);
  const words = wrapWords(h); if (!words.length) return;
  inView(h, () => {
    words.forEach((w, i) => animate(0, 100, {
      duration: 0.62, delay: i * 0.26, ease: [0.55, 0.05, 0.25, 1],
      onUpdate: (v) => { w.style.setProperty('--p', v + '%'); w.style.setProperty('--b', v > 0.5 && v < 99 ? '1' : '0'); },
      onComplete: () => { w.classList.remove('lz'); w.style.removeProperty('--p'); w.style.removeProperty('--b'); },
    }));
  }, { margin: '0px 0px -12% 0px' });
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
      if (ENGRAVE_ROUTES.includes(pathname)) engraveH1(document.querySelector('main h1, h1'));
      document.querySelectorAll('section h2, section h1, h1.pgh-h').forEach((h) => { if (!h.closest('.hero')) laserH2(h); });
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
