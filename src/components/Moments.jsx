import React, { useEffect, useRef, useState } from 'react';
import { FiX } from 'react-icons/fi';

/* Every clip and photo from the events scene, in one place, so nothing is missed in the fly-through. */
export const MOMENTS = [
  ['v', 'hero-engrave', 'Engraving a bracelet'], ['p', 'cart-group-wide', 'Guests at the cart'], ['v', 'customers', 'Guests with their pieces'], ['p', 'cart-pink', 'The champagne cart'],
  ['v', 'rings', 'Adjustable rings'], ['p', 'booth-setup', 'Setting up the laser'], ['v', 'guests', 'Guests'], ['p', 'laser-tent', 'The laser tent'],
  ['v', 'engraving-table', 'The engraving table'], ['p', 'table-display', 'Table display'], ['v', 'laser', 'The laser at work'], ['p', 'host-wave', 'Hello from the cart'],
  ['v', 'event-reel', 'Event reel'], ['p', 'gift-bag', 'Gift bags'], ['v', 'booth-host', 'At the booth'], ['p', 'cart-group', 'Cart and guests'],
  ['v', 'dog-tag', 'Dog tag'], ['p', 'laser-inside', 'Inside the laser'], ['v', 'gift-bag', 'Gift bag'], ['p', 'event-mora-bracelet', 'Engraved bracelet'],
  ['v', 'booth-details', 'Booth details'], ['p', 'cart-logo', 'The cart, up close'], ['v', 'bone-tag', 'Bone tag'], ['p', 'dog-tag-pup', 'Dog tag'],
  ['v', 'gift-wrap', 'Gift wrapping'], ['p', 'cross-card', 'Cross pendant card'], ['v', 'price-table', 'Price table'], ['p', 'booth', 'The booth'], ['v', 'saturdays', 'Saturdays'], ['v', 'reel', 'The reel'],
];

function Tile({ m, onOpen }) {
  const ref = useRef(null);
  const v = m[0] === 'v';
  useEffect(() => {
    const el = ref.current; if (!el || !v) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.4 });
    io.observe(el); return () => io.disconnect();
  }, [v]);
  return (
    <button type="button" className="mo-t" onClick={() => onOpen(m)} aria-label={m[2]}>
      {v ? <video ref={ref} src={'/assets/video/' + m[1] + '.mp4'} poster={'/assets/video/' + m[1] + '.jpg'} muted loop playsInline preload="none" /> : <img src={'/assets/photos/' + m[1] + '.jpg'} alt={m[2]} loading="lazy" />}
      <span>{m[2]}</span>
    </button>
  );
}

export default function Moments({ onClose }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') { if (open) setOpen(null); else onClose(); } };
    document.addEventListener('keydown', k); const o = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = o; };
  }, [open, onClose]);
  return (
    <div className="mo" role="dialog" aria-modal="true" aria-label="All moments">
      <div className="mo-h"><h3>All moments</h3><button type="button" onClick={onClose} aria-label="Close"><FiX /></button></div>
      <div className="mo-g">{MOMENTS.map((m) => <Tile key={m[0] + m[1]} m={m} onOpen={setOpen} />)}</div>
      {open && (
        <div className="mo-lb" onClick={() => setOpen(null)}>
          {open[0] === 'v' ? <video src={'/assets/video/' + open[1] + '.mp4'} poster={'/assets/video/' + open[1] + '.jpg'} controls autoPlay loop playsInline onClick={(e) => e.stopPropagation()} /> : <img src={'/assets/photos/' + open[1] + '.jpg'} alt={open[2]} onClick={(e) => e.stopPropagation()} />}
          <button type="button" aria-label="Close" onClick={() => setOpen(null)}><FiX /></button>
        </div>
      )}
    </div>
  );
}
