import React from 'react';

/* Sideways-scrolling row of real event photos and clips: the very same strip (.reel / .rt) as the Live Engraving page. */
const ITEMS = [
  ['p', 'cart-group-wide', 'Guests at the cart'], ['v', 'customers', 'Guests with their pieces'], ['p', 'cart-pink', 'The champagne cart'], ['p', 'booth-setup', 'Setting up the laser'],
  ['v', 'laser', 'The laser at work'], ['p', 'laser-tent', 'The laser tent'], ['p', 'host-wave', 'Hello from the cart'], ['v', 'guests', 'Guests at the bar'],
  ['p', 'gift-bag', 'Gift bags'], ['p', 'event-mora-bracelet', 'Engraved bracelet'], ['p', 'cart-logo', 'The cart, up close'], ['v', 'dog-tag', 'A new dog tag'],
  ['p', 'cross-card', 'Cross pendant card'], ['p', 'booth', 'The booth'],
];

export default function MomentRail() {
  return (
    <div className="reel" tabIndex={0} aria-label="Photos and clips from our events, scroll sideways" style={{ marginTop: 28 }}>
      {ITEMS.map(([k, f, l]) => (
        <figure className="rt" key={f}>
          {k === 'v'
            ? <video src={`/assets/video/${f}.mp4`} poster={`/assets/video/${f}.jpg`} data-lv muted loop playsInline preload="none" />
            : <img src={`/assets/photos/${f}.jpg`} alt={l} loading="lazy" />}
          <figcaption>{l}</figcaption>
        </figure>
      ))}
    </div>
  );
}
