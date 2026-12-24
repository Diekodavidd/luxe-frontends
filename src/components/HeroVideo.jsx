import React, { useEffect, useRef } from 'react';
import { A } from '../dc/runtime.jsx';

/* Desktop homepage opening: a compact mirror being laser-engraved with the brand name. Plays once and holds on the finished piece. */
export default function HeroVideo() {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const still = () => { try { v.currentTime = Math.max(0, v.duration - 0.05); v.pause(); } catch (e) { /* ignore */ } };
    if (calm) {
      if (v.readyState >= 1) still(); else v.addEventListener('loadedmetadata', still, { once: true });
    } else {
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    }
    const sec = v.closest('section');
    const io = new IntersectionObserver(([e]) => document.body.classList.toggle('on-hv', e.isIntersecting), { threshold: 0.35 });
    if (sec) io.observe(sec);
    return () => { io.disconnect(); document.body.classList.remove('on-hv'); };
  }, []);
  return (
    <section id="top" className="hv" aria-label="Luxe Gatherings">
      <div className="hv-copy">
        <h1 className="hv-h">Houston{'\u2019'}s live laser engraving bar &amp; champagne <em>cart</em></h1>
        <span className="hv-rule" aria-hidden="true" />
        <p className="hv-p">Personalized keepsakes engraved on the spot, made for celebrations worth keeping.</p>
        <div className="hv-b"><A href="Contact.dc.html#enquire" className="lx-btn hv-main">Inquire</A><A href="Shop.dc.html" className="lx-btn hv-line">Shop the Collection</A></div>
      </div>
      <div className="hv-media">
        <video ref={ref} className="hv-vid" muted loop playsInline autoPlay preload="auto" poster="/assets/video/hero-mirror-poster.jpg" aria-label="A gold compact mirror being laser-engraved with the words Luxe Gatherings">
          <source src="/assets/video/hero-mirror.webm" type="video/webm" />
          <source src="/assets/video/hero-mirror.mp4" type="video/mp4" />
        </video>
      </div>
    </section>
  );
}
