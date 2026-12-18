import React, { useEffect, useRef, useState } from 'react';

/* The brand laser-writing clip, fixed to the viewport for the whole homepage so it never scrolls with the sections.
   The clip is gold-on-black; each frame is turned into real transparency on a canvas.
   Served from Cloudinary (see CDN below), with the local copy in /assets/video as a fallback.
   The page loader stays up until the whole file has been downloaded. */
const LOCAL = '/assets/video/brand-write';
/* Cloudinary copies of the clip. Override with VITE_BRAND_VIDEO_MP4 / VITE_BRAND_VIDEO_WEBM if they ever change. */
const CDN = {
  webm: import.meta.env.VITE_BRAND_VIDEO_WEBM || 'https://res.cloudinary.com/zy7u4nqi/video/upload/v1797418495/brand-write_z7z4kq.webm',
  mp4: import.meta.env.VITE_BRAND_VIDEO_MP4 || 'https://res.cloudinary.com/zy7u4nqi/video/upload/v1797418450/brand-write_g9viie.mp4',
};
let cache = null;

function fetchBlob(url, ms) {
  const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), ms);
  return fetch(url, { signal: ctl.signal }).then((r) => { if (!r.ok) throw new Error(r.status); return r.blob(); }).then((b) => { clearTimeout(to); return URL.createObjectURL(b); });
}
function loadBrand() {
  if (cache) return cache;
  const probe = document.createElement('video');
  const ext = probe.canPlayType && probe.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
  cache = fetchBlob(CDN[ext], 25000).catch(() => fetchBlob(`${LOCAL}.${ext}`, 25000)).catch(() => null);
  return cache;
}

export default function BrandBackdrop({ opacity = 0.13 }) {
  const cv = useRef(null);
  const [ready, setReady] = useState(false);
  const [src, setSrc] = useState(null);

  useEffect(() => { let live = true; loadBrand().then((u) => { if (live) { setSrc(u); setReady(true); } }); return () => { live = false; }; }, []);

  useEffect(() => {
    const c = cv.current;
    if (!c || !src) return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const W = 640, H = 360; c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true });
    const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('muted', ''); v.src = src;
    let raf = 0, last = 0, alive = true;
    const paint = (now) => {
      if (!alive) return; raf = requestAnimationFrame(paint);
      if (document.hidden || now - last < 40 || v.readyState < 2) return; last = now;
      x.drawImage(v, 0, 0, W, H); const im = x.getImageData(0, 0, W, H), d = im.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2], a = r > g ? (r > b ? r : b) : (g > b ? g : b);
        if (a < 5 || g < r * 0.73) { d[i + 3] = 0; } else { const k = 255 / a; d[i] = 150; d[i + 1] = 112; d[i + 2] = 50; d[i + 3] = a; }
      }
      x.putImageData(im, 0, 0);
    };
    v.play().catch(() => {}); raf = requestAnimationFrame(paint);
    return () => { alive = false; cancelAnimationFrame(raf); v.pause(); v.removeAttribute('src'); v.load(); };
  }, [src]);

  return (
    <>
      <canvas ref={cv} className="brand-fixed" style={{ opacity }} aria-hidden="true" />
    </>
  );
}
