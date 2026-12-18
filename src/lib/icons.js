/* The studio's 16 engraving icons, drawn as simple black line/fill art in a 24 x 24 box centred on 0,0.
   These are our own redraws of the symbols on the studio's icon sheet (not traced files): swap in the real Cricut SVGs when available.
   fill:true = solid shape, fill:false = line art. */
const pt = (n, r, r2, rot = -90) => { const o = []; for (let i = 0; i < n * 2; i++) { const a = (rot + i * 180 / n) * Math.PI / 180, q = i % 2 ? r2 : r; o.push((q * Math.cos(a)).toFixed(2) + ' ' + (q * Math.sin(a)).toFixed(2)); } return 'M' + o.join('L') + 'Z'; };
const petals = (() => { let d = ''; for (let i = 0; i < 5; i++) { const a = (-90 + i * 72) * Math.PI / 180, x = 5.6 * Math.cos(a), y = 5.6 * Math.sin(a); d += `M${(x - 3.6).toFixed(2)} ${y.toFixed(2)}a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0-7.2 0Z`; } return d + 'M-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0Z'; })();
export const ICONS = [
  { k: 'cross', label: 'Cross', fill: true, d: 'M-2-11h4v7h7v4h-7v10h-4v-10h-7v-4h7z' },
  { k: 'butterfly', label: 'Butterfly', fill: true, d: 'M0 0C-2-7-10-10-11-5C-12-1-7 1 0 0ZM0 0C-2 7-8 11-9 7C-10 4-6 1 0 0ZM0 0C2-7 10-10 11-5C12-1 7 1 0 0ZM0 0C2 7 8 11 9 7C10 4 6 1 0 0ZM-.8-3h1.6v8h-1.6z' },
  { k: 'moon', label: 'Moon', fill: true, d: 'M3-11A11 11 0 1 0 11 6A9 9 0 0 1 3-11Z' },
  { k: 'wave', label: 'Wave', fill: false, d: 'M-11-4q2.75-4 5.5 0t5.5 0t5.5 0t5.5 0M-11 3q2.75-4 5.5 0t5.5 0t5.5 0t5.5 0M-11 10q2.75-4 5.5 0t5.5 0t5.5 0t5.5 0' },
  { k: 'beachball', label: 'Beach ball', fill: false, d: 'M-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0ZM0-10C-6-4-6 4 0 10M0-10C6-4 6 4 0 10M-10 0H10' },
  { k: 'sunrise', label: 'Sunrise', fill: false, d: 'M-6 5a6 6 0 0 1 12 0M-12 5H12M-9 9H9M0-6v-4M-8-3l-2.5-2.5M8-3l2.5-2.5M-11 0h-2M11 0h2' },
  { k: 'sun', label: 'Sun', fill: false, d: 'M-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0ZM0-11v4M0 7v4M-11 0h4M7 0h4M-7.8-7.8l2.8 2.8M5 5l2.8 2.8M7.8-7.8L5-5M-5 5l-2.8 2.8' },
  { k: 'sparkles', label: 'Sparkles', fill: true, d: 'M-2-8Q-2 1 7 1Q-2 1-2 10Q-2 1-11 1Q-2 1-2-8ZM8-12Q8-8 12-8Q8-8 8-4Q8-8 4-8Q8-8 8-12ZM8 5Q8 8 11 8Q8 8 8 11Q8 8 5 8Q8 8 8 5Z' },
  { k: 'shell', label: 'Seashell', fill: false, d: 'M0 10C-9 10-12 2-10-3C-8-8-4-10 0-10C4-10 8-8 10-3C12 2 9 10 0 10ZM0 10V-10M0 10L-6-9M0 10L6-9M0 10L-9.5-4M0 10L9.5-4M-4 12h8' },
  { k: 'palm', label: 'Palm tree', fill: false, d: 'M1 11C1 4 0 0-1-3M-1-3C-5-9-10-6-11-3M-1-3C-3-10 3-11 5-9M-1-3C4-9 10-5 11 0M-1-3C-6-4-9 0-10 3M-1-3C3-4 8-1 9 3M-6 11H9' },
  { k: 'smallcross', label: 'Small cross', fill: false, d: 'M-1.5-9h3v6h5v3h-5v10h-3v-10h-5v-3h5z' },
  { k: 'flower', label: 'Flower', fill: false, d: petals },
  { k: 'heart', label: 'Heart', fill: true, d: 'M0 10C-14-1-9-11 0-5C9-11 14-1 0 10Z' },
  { k: 'halo', label: 'Halo', fill: false, d: 'M-11 0a11 4.5 0 1 0 22 0a11 4.5 0 1 0-22 0ZM-8.5 0a8.5 2.4 0 1 0 17 0a8.5 2.4 0 1 0-17 0Z' },
  { k: 'staroutline', label: 'Star (outline)', fill: false, d: pt(5, 11, 4.6) },
  { k: 'star', label: 'Star', fill: true, d: pt(5, 11, 4.6) },
];
export const ICON_MAP = Object.fromEntries(ICONS.map((i) => [i.k, i]));
/* Old saved designs used heart / cross / star / none: those keys still exist above. */

/* The studio's four engraving lettering styles. Snell Roundhand and Savoye LET are Apple system fonts: on an iPhone or Mac they show as the real thing,
   elsewhere the web fallback is used. Oooh Baby and Noto Serif HK load from Google Fonts. */
export const FONTS = {
  handwritten: { label: 'Handwritten', fam: "'Oooh Baby','Dancing Script',cursive", k: .42 },
  elegant: { label: 'Elegant', fam: "'Snell Roundhand','Great Vibes','Apple Chancery',cursive", k: .42 },
  elegant2: { label: 'Elegant 2', fam: "'Savoye LET','Sacramento','Great Vibes',cursive", k: .4 },
  classic: { label: 'Classic', fam: "'Noto Serif HK','Playfair Display',serif", k: .6 },
};
export const fontOf = (k) => FONTS[k] || FONTS.handwritten;
