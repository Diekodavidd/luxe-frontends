import React, { useEffect, useRef, useState } from 'react';

/* Phone gallery: one tall photo at a time with the next one peeking in. Swipe sideways; a counter and progress line sit underneath. */
export function useIsPhone(max = 760) {
  const q = `(max-width:${max}px)`;
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q); const f = () => setM(mq.matches); f();
    mq.addEventListener ? mq.addEventListener('change', f) : mq.addListener(f);
    return () => { mq.removeEventListener ? mq.removeEventListener('change', f) : mq.removeListener(f); };
  }, [q]);
  return m;
}

export default function SwipeGallery({ items, onOpen }) {
  const tr = useRef(null);
  const [i, setI] = useState(0);
  const [pg, setPg] = useState(0);
  const n = items.length;
  const onScroll = () => {
    const el = tr.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const p = max > 0 ? el.scrollLeft / max : 0;
    setPg(p); setI(Math.min(n - 1, Math.round(p * (n - 1))));
  };
  return (
    <div className="sg">
      <style>{`.sg{margin:0 -5%}
.sg-tr{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 5%;scroll-padding:0 5%;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.sg-tr::-webkit-scrollbar{display:none}
.sg-s{flex:0 0 82%;scroll-snap-align:start;margin:0;position:relative}
.sg-s button{display:block;width:100%;padding:0;border:0;background:#efe3cf;aspect-ratio:3/4;overflow:hidden}
.sg-s img,.sg-s video{width:100%;height:100%;object-fit:cover;display:block}
.sg-s figcaption{padding:10px 2px 0;font-size:14px;letter-spacing:.08em;color:#6b5649}
.sg-ft{display:flex;align-items:center;gap:14px;padding:16px 5% 0;font-size:13px;letter-spacing:.08em;color:#6b5649}
.sg-bar{flex:1;height:1px;background:rgba(59,42,34,.2);position:relative}
.sg-bar i{position:absolute;left:0;top:-.5px;height:2px;width:30%;background:#b8924a;transition:transform .15s linear}`}</style>
      <div className="sg-tr" ref={tr} onScroll={onScroll} tabIndex={0} aria-label="Photo carousel, swipe sideways">
        {items.map(([k, f, l]) => (
          <figure className="sg-s" key={f}>
            <button type="button" aria-label={'View ' + l} onClick={() => onOpen && onOpen([k, f, l])}>
              {k === 'v'
                ? <video data-lv src={`/assets/video/${f}.mp4`} poster={`/assets/video/${f}.jpg`} muted loop playsInline preload="none"></video>
                : <img src={`/assets/photos/${f}.jpg`} alt={l} loading="lazy" />}
            </button>
            <figcaption>{l}</figcaption>
          </figure>
        ))}
      </div>
      <div className="sg-ft"><span>{i + 1} / {n}</span><span className="sg-bar"><i style={{ transform: `translateX(${pg * 233}%)` }} /></span><span>Swipe</span></div>
    </div>
  );
}
