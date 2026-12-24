import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { A } from '../dc/runtime.jsx';
import { createScene, webglOK } from './scene3d.js';
import Moments from './Moments.jsx';
import HeroVideo from './HeroVideo.jsx';

/* The homepage story: a fixed WebGL stage that flies through six moments while the copy scrolls over it. */
const CHAPTERS = [
  { id: 'hero', win: [0, 0, 0.09, 0.13], label: 'Welcome' },
  { id: 'engrave', win: [0.15, 0.19, 0.4, 0.44], label: 'Live engraving' },
  { id: 'cart', win: [0.45, 0.48, 0.58, 0.62], label: 'Champagne cart' },
  { id: 'shop', win: [0.63, 0.66, 0.74, 0.77], label: 'The shop' },
];
const OFFER = [['01', 'Live Laser Engraving'], ['02', 'The Champagne Cart'], ['03', 'The Shop']];
const STEPS = [['01', 'Inquire', 'Tell us the date, the number of guests and what you have in mind.'], ['02', 'We set up', 'We arrive with the laser cart and set up at your event.'], ['03', 'Guests engrave', 'Each guest chooses a piece, watches it engraved and takes it home.']];

/* the page is taller than the story's own timeline: the extra scroll is spent in the events gallery so each clip gets a pause */
const PB = 0.76;
const END = 0.74; /* the story now ends on the shop chapter */
const CUT = 120; /* vh of the old timeline that the opening film replaces */
const mapP = (r, q) => { const rb = PB * q; return r <= rb ? r / q : PB + ((r - rb) / (1 - rb)) * (1 - PB); };

function Chapter({ c, p, children, center }) {
  const o = useTransform(p, c.win, [0, 1, 1, 0]);
  const y = useTransform(p, c.win, [40, 0, 0, -40]);
  const pe = useTransform(o, (v) => (v > 0.4 ? 'auto' : 'none'));
  const ref = useRef(null);
  // the last words of the heading are engraved in letter by letter each time the chapter comes into view
  useMotionValueEvent(o, 'change', (v) => {
    const el = ref.current; if (!el) return;
    if (v > 0.55) el.querySelectorAll('.aw:not(.lit)').forEach((a) => a.classList.add('lit'));
    else if (v < 0.03) el.querySelectorAll('.aw.lit').forEach((a) => a.classList.remove('lit'));
  });
  return <motion.div ref={ref} className={'s3-ch' + (center ? ' ctr' : '') + (c.id === 'engrave' ? ' blk' : '')} style={{ opacity: o, y, pointerEvents: pe }}>{children}</motion.div>;
}

function ChapterVideo({ c, p, name, label }) {
  const o = useTransform(p, c.win, [0, 1, 1, 0]);
  const y = useTransform(p, c.win, [40, 0, 0, -40]);
  const ref = useRef(null);
  useMotionValueEvent(o, 'change', (v) => { const el = ref.current; if (!el) return; if (v > 0.25) { const pr = el.play(); if (pr && pr.catch) pr.catch(() => {}); } else el.pause(); });
  return (
    <motion.figure className="s3-vid" style={{ opacity: o, y }}>
      <video ref={ref} src={`/assets/video/${name}.mp4`} poster={`/assets/video/${name}.jpg`} muted loop playsInline preload="metadata" aria-label={label} />
      <figcaption>From a real event</figcaption>
    </motion.figure>
  );
}

function AllBtn({ p, onClick }) {
  const [on, setOn] = useState(false);
  useMotionValueEvent(p, 'change', (v) => { const n = v > 0.82 && v < 0.995; setOn((o) => (o === n ? o : n)); });
  return <button type="button" className={'s3-all' + (on ? ' on' : '')} tabIndex={on ? 0 : -1} onClick={onClick}>View all moments</button>;
}

function WhatWeDo({ p, idx }) {
  const o = useTransform(p, [0.12, 0.15, 0.77, 0.8], [0, 1, 1, 0]);
  return (
    <motion.div className="s3-wwd" style={{ opacity: o }} aria-label="What we offer">
      <span className="s3-wwd-t">What we offer</span>
      <ol>{OFFER.map((s, i) => <li key={s[0]} className={i === idx ? 'on' : ''}><b>{s[0]}</b>{s[1]}</li>)}</ol>
    </motion.div>
  );
}

export function StoryWithHero() {
  return (<><HeroVideo /><Story3D /></>);
}

export default function Story3D() {
  const ref = useRef(null), cv = useRef(null), sc = useRef(null);
  const [gl, setGl] = useState(true);
  const [idx, setIdx] = useState(0);
  const [moments, setMoments] = useState(false);
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const q = typeof window !== 'undefined' && window.innerWidth < 900 ? 900 / 1200 : 950 / 1280;
  const H0 = typeof window !== 'undefined' && window.innerWidth < 900 ? 1200 : 1280;
  const p = useTransform(raw, (r) => (CUT / (H0 - 100) + r * (END * q - CUT / (H0 - 100))) / q);
  useEffect(() => {
    if (!webglOK()) { setGl(false); return undefined; }
    let s;
    try { s = createScene(cv.current, { small: window.innerWidth < 800 }); } catch (e) { console.error("scene3d:", e && e.stack); setGl(false); return undefined; }
    sc.current = s; s.setProgress(p.get());
    const io = new IntersectionObserver(([e]) => s.pause(!e.isIntersecting), { threshold: 0 }); io.observe(ref.current);
    return () => { io.disconnect(); s.dispose(); sc.current = null; };
  }, []); // eslint-disable-line
  useMotionValueEvent(p, 'change', (v) => { if (sc.current) sc.current.setProgress(v); const i = v < 0.445 ? 0 : v < 0.625 ? 1 : 2; setIdx((o) => (o === i ? o : i)); });
  return (
    <section id="story" className="s3" ref={ref}>
      <div className="s3-st">
        <canvas ref={cv} className="s3-cv" aria-hidden="true" />
        {!gl && <div className="s3-fb" aria-hidden="true" />}
        <div className="s3-vig" aria-hidden="true" />

        <WhatWeDo p={p} idx={idx} />

        <Chapter c={CHAPTERS[1]} p={p}>
          <p className="s3-k">Live Laser Engraving</p>
          <h2 className="s3-h">Engraved in the moment, <em>made just for you</em></h2>
          <p className="s3-p">You curate the pieces, your guests make them their own, and we engrave them on the spot. They take home a keepsake that brings them back to your celebration each time they wear it.</p>
          <A href="LiveEngraving.dc.html" className="s3-l">Explore Live Engraving <FiArrowRight /></A>
        </Chapter>

        <ChapterVideo c={CHAPTERS[1]} p={p} name="laser" label="The laser engraving a piece live at one of our events" />

        <Chapter c={CHAPTERS[2]} p={p}>
          <p className="s3-k">The Champagne Cart</p>
          <h2 className="s3-h">A statement <em>from the first sip</em></h2>
          <p className="s3-p">Our white champagne cart gives your drink station a little personality from the moment guests arrive. We deliver and set it up for everything from welcome drinks to a self-serve mimosa bar.</p>
          <A href="Champagne.dc.html" className="s3-l">Explore the Champagne Cart <FiArrowRight /></A>
        </Chapter>

        <Chapter c={CHAPTERS[3]} p={p}>
          <p className="s3-k">The Shop</p>
          <h2 className="s3-h">Something personal <em>to keep or give</em></h2>
          <p className="s3-p">Shop jewelry, leather goods, and accessories you can personalize with a name, a meaningful date, or a detail that{'\u2019'}s special to you. Your piece arrives ready to enjoy or give.</p>
          <A href="Shop.dc.html" className="s3-l">Shop the Collection <FiArrowRight /></A>
        </Chapter>

        <span className="s3-cue" aria-hidden="true"><i />Scroll</span>
      </div>
    </section>
  );
}
