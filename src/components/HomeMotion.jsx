import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring, useVelocity } from 'framer-motion';
import { A } from '../dc/runtime.jsx';

/* Scroll-driven pieces for the homepage (framer-motion). Each is scoped to its own section. */

const OCC = ['Live engraving', 'Champagne cart', 'Weddings', 'Bridal showers', 'Baby showers', 'Birthdays', 'Corporate events', 'Brand activations'];

// occasions strip: drifts on its own and leans with the speed you scroll
export function Marquee() {
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const skew = useSpring(useTransform(vel, [-3000, 3000], [7, -7]), { stiffness: 120, damping: 22 });
  return (
    <div className="mq" aria-label="Occasions we serve">
      <motion.div style={{ skewX: skew }}>
        <div className="mq-t">
          <div className="mq-g">{OCC.map((t) => <span key={t}>{t}</span>)}</div>
          <div className="mq-g" aria-hidden="true">{OCC.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </motion.div>
    </div>
  );
}

const WWD = [
  { n: '01', t: 'Live Engraving', d: 'We bring the laser to your event. Guests choose a piece and watch it engraved on the spot.', cta: 'See how it works', href: 'LiveEngraving.dc.html', kind: 'v', src: 'event-reel', alt: 'Live engraving at an event' },
  { n: '02', t: 'Champagne Cart', d: 'A styled cart for toasts, mimosas and bubbles, served at your gathering.', cta: 'See the cart', href: 'Champagne.dc.html', kind: 'p', src: 'cart-group-wide', alt: 'Guests at the champagne cart' },
  { n: '03', t: 'The Shop', d: 'Engraved jewelry and leather, personalised and shipped to you.', cta: 'Shop the collection', href: 'Shop.dc.html', kind: 'v', src: 'rings', alt: 'Personalised adjustable rings' },
];

function Layer({ i, p, it, active }) {
  const vref = useRef(null);
  // the picture wipes up over the previous one around each third of the scroll
  const clip = useTransform(p, [i / 3 - 0.06, i / 3 + 0.015], ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const scale = useTransform(p, [i / 3 - 0.08, (i + 1) / 3], [1.1, 1]);
  useEffect(() => {
    const v = vref.current; if (!v) return;
    if (active) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); } else v.pause();
  }, [active]);
  return (
    <motion.div className="wwd-layer" style={{ clipPath: i === 0 ? 'inset(0% 0% 0% 0%)' : clip, zIndex: i + 1 }}>
      {it.kind === 'v' && <div className="wwd-bgb" style={{ backgroundImage: `url(/assets/video/${it.src}.jpg)` }} aria-hidden="true"></div>}
      <motion.div className={'wwd-med ' + (it.kind === 'v' ? 'is-v' : 'is-p')} style={{ scale }}>
        {it.kind === 'v'
          ? <video ref={vref} src={`/assets/video/${it.src}.mp4`} poster={`/assets/video/${it.src}.jpg`} muted loop playsInline preload={i === 0 ? 'auto' : 'metadata'} aria-label={it.alt}></video>
          : <img src={`/assets/photos/${it.src}.jpg`} alt={it.alt} loading="lazy" />}
      </motion.div>
    </motion.div>
  );
}

// "What we do": the section pins while you scroll; the picture wipes from one service to the next
export function WhatWeDo() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [a, setA] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setA(Math.max(0, Math.min(2, Math.floor((v + 0.0225) * 3)))));
  const dotTop = useTransform(p, [0, 1], ['0%', '100%']);
  return (
    <section className="wwd" ref={ref}>
      <div className="wwd-st">
        <div className="wwd-l">
          <p className="lab">What we do</p>
          <h2 className="hd">Three ways to make it <em>personal</em></h2>
          <div className="wwd-body">
            <div className="wwd-rail" aria-hidden="true"><motion.span className="fill" style={{ scaleY: p }} /><motion.i className="dot" style={{ top: dotTop }} /></div>
            <ol className="wwd-list">
              {WWD.map((it, i) => (
                <li key={it.n} className={i === a ? 'on' : ''}>
                  <A href={it.href}>
                    <b>{it.n}</b><span className="t">{it.t}</span>
                    <span className="d">{it.d}</span>
                    <span className="lnk">{it.cta}</span>
                  </A>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="wwd-r">
          {WWD.map((it, i) => <Layer key={it.n} i={i} p={p} it={it} active={i === a} />)}
          <span className="wwd-ct" aria-hidden="true">{WWD[a].n + ' / 03'}</span>
        </div>
      </div>
    </section>
  );
}

const STEPS = [
  ['01', 'Inquire', 'Tell us the date, the number of guests and what you have in mind.'],
  ['02', 'We set up', 'We arrive with the laser cart and set up at your event.'],
  ['03', 'Guests engrave', 'Each guest chooses a piece, watches it engraved and takes it home.'],
];
function Step({ i, p, s }) {
  const t = (i + 0.35) / 3;
  const o = useTransform(p, [t - 0.2, t], [0.32, 1]);
  const y = useTransform(p, [t - 0.2, t], [18, 0]);
  return (
    <motion.div className="stp" style={{ opacity: o, y }}>
      <b>{s[0]}</b><h3>{s[1]}</h3><p>{s[2]}</p>
    </motion.div>
  );
}
// "How it works": a laser line draws along the steps as you scroll past them
export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'end 55%'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  return (
    <section className="sec proc">
      <div className="proc-in">
        <div>
          <p className="lab">How it works</p>
          <h2 className="hd">Simple for you, <em>memorable</em> for guests</h2>
          <p className="body">Three steps from first message to a keepsake in every guest's hands.</p>
          <A href="LiveEngraving.dc.html" className="lnk">See the full process</A>
        </div>
        <div className="steps" ref={ref}>
          <motion.span className="sline sx" style={{ scaleX: p }} aria-hidden="true" />
          <motion.span className="sline sy" style={{ scaleY: p }} aria-hidden="true" />
          {STEPS.map((s, i) => <Step key={s[0]} i={i} p={p} s={s} />)}
        </div>
      </div>
    </section>
  );
}

// the gold plate drifts and tilts a little as the section passes
export function Plate({ children }) {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(p, [0, 1], [70, -70]);
  const r = useTransform(p, [0, 1], [-2.2, 2.2]);
  return <motion.div ref={ref} className="gplate" role="img" aria-label="A gold plate engraved with an event name" style={{ y, rotate: r }}>{children}</motion.div>;
}


/* ---- shared: scroll mode is on for wide screens without reduced motion ---- */
function useLive() {
  const [live, setLive] = useState(false);
  useLayoutEffect(() => {
    const mq = window.matchMedia('(min-width:901px)'), rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const f = () => setLive(mq.matches && !rm.matches);
    f(); mq.addEventListener('change', f); rm.addEventListener('change', f);
    return () => { mq.removeEventListener('change', f); rm.removeEventListener('change', f); };
  }, []);
  return live;
}

/* ---- For brands: the gold plate is engraved by the scroll ---- */
export function Brands() {
  const ref = useRef(null), live = useLive();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [on, setOn] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setOn(v < 0.34 ? 0 : v < 0.68 ? 1 : 2));
  const rng = (a, b) => [useTransform(p, [a, b], ['0%', '100%']), useTransform(p, [a, a + 0.01, b - 0.01, b], [0, 1, 1, 0])];
  const [p1, b1] = rng(0.05, 0.28), [p2, b2] = rng(0.3, 0.7), [p3, b3] = rng(0.72, 0.92);
  const rot = useTransform(p, [0, 1], [-3.5, 0]), sc = useTransform(p, [0, 0.4], [0.93, 1]);
  const ln = (cls, pv, bv, children) => (live
    ? <motion.p className={cls + ' lz'} style={{ '--p': pv, '--b': bv }}>{children}</motion.p>
    : <p className={cls}>{children}</p>);
  const uses = ['Product launches', 'Client events', 'Team celebrations'];
  return (
    <section ref={ref} className={'sec dark splitpl bpin' + (live ? ' live' : '')}>
      <div className="bpin-st">
        <div className="spl-tx">
          <div className="spl-b"><p className="lab lab-lt">{'For brands'}</p><h2 className="hd">{'Launches, '}<em>{'activations'}</em></h2><p className="body lt">{'Engrave gifts and favors live at a product launch, client event or team celebration, so every guest takes something home.'}</p>
            <ul className="bp-uses">{uses.map((u, i) => <li key={u} className={!live || on >= i ? 'on' : ''}>{u}</li>)}</ul>
            <A href="Contact.dc.html#enquire-le" className="lnk lt" style={{ marginTop: 28, display: 'inline-block' }}>{'Plan a brand event →'}</A></div>
        </div>
        <motion.div className="gplate" role="img" aria-label="A gold plate engraved with an event name" style={live ? { rotate: rot, scale: sc } : undefined}>
          <i className="sc a"></i><i className="sc b"></i><i className="sc c"></i><i className="sc d"></i>
          {ln('gp-k', p1, b1, 'LIVE ENGRAVING')}
          {ln('gp-n', p2, b2, 'Not Your Average Saturday')}
          {ln('gp-s', p3, b3, 'A Luxe Gatherings event')}
        </motion.div>
      </div>
    </section>
  );
}

/* ---- Why: each principle is read out word by word as it scrolls past ---- */
const WHY = [
  ['01', 'Made on the spot', 'Guests watch their piece engraved at your event, so the memory comes with the gift.'],
  ['02', 'Made for one person', 'Names, dates and initials, personal to every guest who stops by.'],
  ['03', 'Made to keep', 'Jewelry and leather pieces meant to be worn and used long after the party.'],
];
function Word({ w, i, n, p }) {
  const o = useTransform(p, [i / (n + 2), (i + 3) / (n + 2)], [0.2, 1]);
  return <><motion.span className="ww" style={{ opacity: o }}>{w}</motion.span>{' '}</>;
}
function Principle({ item, live }) {
  const ref = useRef(null), [num, t, body] = item;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.42'] });
  const f = useTransform(p, [0, 1], [0, 1]);
  const words = body.split(' ');
  return (
    <div ref={ref} className="wy" style={live ? { '--f': f } : undefined}>
      <b>{num}</b><h3>{t}</h3>
      <p>{live ? words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={p} />) : body}</p>
    </div>
  );
}
export function Why() {
  const live = useLive();
  return (
    <section className={'sec why3 why4' + (live ? ' live' : '')}>
      <div className="why-st">
        <div className="why-h"><p className="lab lab-lt">Why Luxe Gatherings</p><h2 className="hd">Guests leave with a keepsake <em>made just for them</em></h2></div>
        <div className="why-list">{WHY.map((it) => <Principle key={it[0]} item={it} live={live} />)}</div>
      </div>
    </section>
  );
}

/* ---- Occasions: a horizontal rail pinned to the scroll ---- */
const OCCS = [['01', 'Birthday Parties', '/assets/photos/cart-pink.jpg', 'Guests with a champagne cart'], ['02', 'Corporate Events', '/assets/photos/booth.jpg', 'The Luxe Gatherings engraving booth'], ['03', 'Baby Showers', '/assets/photos/gift-bag.jpg', 'A gift bag handed to a guest'], ['04', 'Bridal Showers', '/assets/photos/host-wave.jpg', 'A host welcoming guests']];
function Occ({ o, x, vw, i }) {
  const ref = useRef(null), [box, setBox] = useState([0, 0]);
  useLayoutEffect(() => { if (ref.current) setBox([ref.current.offsetLeft, ref.current.offsetWidth]); }, [vw]);
  const f = useTransform(x, (v) => { const c = box[0] + box[1] * 0.5 + v; const d = Math.abs(c - vw * 0.5) / (vw * 0.34); return Math.max(0, Math.min(1, 1.15 - d)); });
  return (
    <article ref={ref} className="oc">
      <figure className="arch"><img src={o[2]} alt={o[3]} loading="lazy" /></figure>
      <div className="oc-t"><b>{o[0]}</b><motion.span className="ow" style={{ '--o': f }}><span className="ot">{o[1]}</span><span className="of" aria-hidden="true">{o[1]}</span></motion.span></div>
    </article>
  );
}
export function Occasions() {
  const ref = useRef(null), tr = useRef(null), live = useLive();
  const [dist, setDist] = useState(0), [vw, setVw] = useState(1440), [vh, setVh] = useState(900);
  useLayoutEffect(() => {
    const m = () => { setVw(window.innerWidth); setVh(window.innerHeight); if (tr.current) setDist(Math.max(0, tr.current.scrollWidth - window.innerWidth + window.innerWidth * 0.06)); };
    m(); window.addEventListener('resize', m); const t = setTimeout(m, 800);
    return () => { window.removeEventListener('resize', m); clearTimeout(t); };
  }, [live]);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const f = useTransform(p, [0, 1], [0, 1]);
  return (
    <section ref={ref} className={'occh' + (live ? ' live' : '')} style={live ? { height: dist + vh } : undefined}>
      <div className="occh-st">
        <motion.div ref={tr} className="occh-tr" style={live ? { x } : undefined}>
          <div className="occh-in"><p className="lab">{'Occasions'}</p><h2 className="hd">{'Made for Your '}<em>{'Gatherings'}</em></h2><A href="Contact.dc.html#enquire" className="lnk occ-l">{'Plan your occasion'}</A></div>
          {OCCS.map((o, i) => <Occ key={o[0]} o={o} x={x} vw={vw} i={i} />)}
        </motion.div>
        <div className="occh-bar" aria-hidden="true"><motion.i style={{ '--f': f }} /><motion.u style={{ '--f': f }} /></div>
      </div>
    </section>
  );
}
