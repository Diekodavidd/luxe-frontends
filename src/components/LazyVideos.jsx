import { useEffect } from 'react';

// Plays muted looping clips only while they are on screen, and never auto-plays
// for people who prefer reduced motion or have Data Saver on.
export default function LazyVideos() {
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saver = navigator.connection && navigator.connection.saveData;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) {
          if (v.preload === 'none') v.preload = 'metadata';
          const p = v.play(); if (p && p.catch) p.catch(() => {});
        } else v.pause();
      });
    }, { threshold: 0.35 });
    const seen = new WeakSet();
    const scan = () => document.querySelectorAll('video[data-lv]').forEach((v) => {
      if (seen.has(v)) return; seen.add(v);
      if (reduce || saver) { v.controls = true; return; }
      io.observe(v);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
