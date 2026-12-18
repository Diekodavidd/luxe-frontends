/**
 * Browser-side cart + checkout state (localStorage) and the price catalogue.
 * The server recomputes every price at checkout, so this is for display only.
 */
import { api } from './api.js';

const CART = 'lg_cart';
const CHECKOUT = 'lg_checkout';
const CATALOG = 'lg_catalog3';
const LAST = 'lg_last_order';

const ph = (n) => `/assets/photos/${n}.jpg`;
export const DEFAULT_CATALOG = {
  products: [
    { slug: 'bar-necklace', name: 'Bar Necklace', price: 44, group: 'jewelry', category: 'necklaces', glyph: 'bar', finishes: ['Silver', 'Gold', 'Rose Gold', 'Rainbow', 'Black'], specs: [{ label: 'Material', value: 'Stainless steel' }, { label: 'Bar size', value: '32 × 5 mm (1.26 × 0.20 in)' }, { label: 'Engravable area', value: '28 × 5 mm' }, { label: 'Chain', value: '18 in' }, { label: 'Thickness', value: '2.2 mm' }, { label: 'Weight', value: 'About 6 g' }], images: [{ url: ph('necklace-bar-silver'), finish: 'Silver' }, { url: ph('necklace-bar-gold'), finish: 'Gold' }, { url: ph('necklace-bar-rosegold'), finish: 'Rose Gold' }, { url: ph('necklace-bar-rainbow'), finish: 'Rainbow' }, { url: ph('necklace-bar-black'), finish: 'Black' }] },
    { slug: 'classic-cross-necklace', name: 'Classic Cross Necklace', price: 52, group: 'jewelry', category: 'necklaces', glyph: 'cross', finishes: ['Silver', 'Gold'], specs: [{ label: 'Sizes sold', value: '30 mm (plate 30 × 18 mm), plus one piece only in 40 mm (plate 40 × 23 mm)' }, { label: 'Thickness', value: '2 mm' }, { label: 'Chain', value: '3 mm rounded box chain, 24 in' }, { label: 'Weight', value: '12.8 to 16.1 g depending on size' }], images: [{ url: ph('classic-cross-silver'), finish: 'Silver' }, { url: ph('classic-cross-gold'), finish: 'Gold' }] },
    { slug: 'cross-pendant-necklace', name: 'Vertical Cross Pendant Necklace', price: 48, group: 'jewelry', category: 'necklaces', glyph: 'cross', finishes: ['Silver', 'Gold', 'Rose Gold', 'Rainbow', 'Black'], specs: [{ label: 'Size sold', value: '25 mm (plate 25 × 15 mm)' }, { label: 'Chain', value: '1.5 mm, 46 cm (18 in)' }, { label: 'Weight', value: '3.2 to 4.5 g' }], images: [{ url: ph('pendant-cross-silver'), finish: 'Silver' }, { url: ph('pendant-cross-gold'), finish: 'Gold' }, { url: ph('pendant-cross-rosegold'), finish: 'Rose Gold' }, { url: ph('pendant-cross-rainbow'), finish: 'Rainbow' }, { url: ph('pendant-cross-black'), finish: 'Black' }] },
    { slug: 'sideways-cross-necklace', name: 'Horizontal Cross Necklace', price: 46, group: 'jewelry', category: 'necklaces', glyph: 'sidecross', finishes: ['Silver', 'Gold', 'Rose Gold', 'Rainbow', 'Black'], specs: [{ label: 'Size sold', value: '32 mm (plate 32 × 18 mm)' }, { label: 'Chain', value: '1.5 mm, 46 cm (18 in)' }, { label: 'Weight', value: '3.5 to 4.8 g' }], images: [{ url: ph('necklace-cross-silver'), finish: 'Silver' }, { url: ph('necklace-cross-gold'), finish: 'Gold' }, { url: ph('necklace-cross-rosegold'), finish: 'Rose Gold' }, { url: ph('necklace-cross-rainbow'), finish: 'Rainbow' }, { url: ph('necklace-cross-black'), finish: 'Black' }] },
    { slug: 'disc-necklace', name: 'Circle Necklace', price: 46, group: 'jewelry', category: 'necklaces', glyph: 'necklace', finishes: ['Silver', 'Gold', 'Rose Gold', 'Rainbow', 'Black'], specs: [{ label: 'Disc', value: '18 mm round, 1 mm thick' }, { label: 'Chain', value: '1.5 mm, 18 in, lobster clasp' }, { label: 'Weight', value: 'About 5 g' }], images: [{ url: ph('necklace-disc-silver'), finish: 'Silver' }, { url: ph('necklace-disc-gold'), finish: 'Gold' }, { url: ph('necklace-disc-rosegold'), finish: 'Rose Gold' }, { url: ph('necklace-disc-rainbow'), finish: 'Rainbow' }, { url: ph('necklace-disc-black'), finish: 'Black' }] },
    { slug: 'dog-tag', name: 'Dog Tag', price: 42, group: 'jewelry', category: 'dog-tags', glyph: 'bone', finishes: ['Gold', 'Silver'], specs: [{ label: 'Size sold', value: 'Large, 28 × 50 mm (14.77 g). The small size, 21.5 × 39 mm (9.68 g), is available to pre-order' }, { label: 'Bail', value: '6 mm' }, { label: 'Largest jump ring', value: '3 mm' }], images: [{ url: ph('dogtag-bone-gold'), finish: 'Gold' }, { url: ph('dogtag-bone-silver'), finish: 'Silver' }] },
    { slug: 'twist-ring', name: 'Adjustable Ring', price: 34, group: 'jewelry', category: 'rings', glyph: 'ring', finishes: ['Gold', 'Silver'], specs: [{ label: 'Fit', value: 'Adjustable, sizes 7 to 9' }, { label: 'Engravable area', value: '9 × 9 mm' }, { label: 'Weight', value: 'About 3 g' }], images: [{ url: ph('ring-twist-gold'), finish: 'Gold' }, { url: ph('ring-twist-silver'), finish: 'Silver' }] },
    { slug: 'curb-bar-bracelet', name: 'Slim Bar Bracelet', price: 40, group: 'jewelry', category: 'bracelets', glyph: 'bracelet', finishes: ['Gold', 'Silver'], specs: [{ label: 'Bar size', value: '42 × 5 mm (1.65 × 0.2 in)' }, { label: 'Chain', value: '4 mm, 165 mm' }, { label: 'Overall', value: '0.25 in wide × 6.5 in long' }, { label: 'Weight', value: 'About 7.2 g' }], images: [{ url: ph('bracelet-curb-gold'), finish: 'Gold' }, { url: ph('bracelet-curb-silver'), finish: 'Silver' }] },
    { slug: 'kids-bar-bracelet', name: 'Mini Bar Bracelet (Kids)', price: 34, group: 'jewelry', category: 'bracelets', glyph: 'bracelet', finishes: ['Gold', 'Silver', 'Rose Gold'], specs: [{ label: 'Bar size', value: '32 × 5 mm' }, { label: 'Chain', value: '3 mm, 4 in plus 2 in extension' }, { label: 'Weight', value: 'About 4.8 g' }], images: [{ url: ph('bracelet-extender-gold'), finish: 'Gold' }, { url: ph('bracelet-extender-silver'), finish: 'Silver' }, { url: ph('bracelet-extender-rosegold'), finish: 'Rose Gold' }] },
    { slug: 'bar-bracelet', name: 'Adjustable Bar Bracelet', price: 38, group: 'jewelry', category: 'bracelets', glyph: 'bracelet', finishes: ['Gold', 'Silver', 'Rose Gold'], specs: [{ label: 'Bar size', value: '38 × 6 mm (1.5 × 0.24 in)' }, { label: 'Chain', value: '1.5 mm, 203 mm (8 in)' }, { label: 'Thickness', value: '1.3 mm' }, { label: 'Weight', value: 'About 7.6 g' }], images: [{ url: ph('bracelet-slider-gold'), finish: 'Gold' }, { url: ph('bracelet-slider-silver'), finish: 'Silver' }, { url: ph('bracelet-slider-rosegold'), finish: 'Rose Gold' }] },
    { slug: 'leather-luggage-tag', name: 'Leather Luggage Tag', price: 32, group: 'leather', category: 'luggage-tags', glyph: 'luggagetag', finishes: ['Brown', 'White'], images: [{ url: ph('luggage-tag-brown'), finish: 'Brown' }, { url: ph('luggage-tag-white'), finish: 'White' }] },
    { slug: 'keychain', name: 'Leather Keychain', price: 28, group: 'leather', category: 'keychains', glyph: 'keychain', finishes: ['White'], images: [{ url: ph('keychain-white'), finish: 'White' }] },
  ],
  pricing: { shippingFlat: 10, freeShippingOver: 0, giftWrap: 5, taxRate: 0.0825 },
};

/** The photo to show for a finish (falls back to the first photo; '' when the piece has none). */
export const imageFor = (p, finish) => {
  const imgs = (p && p.images) || [];
  const hit = finish && imgs.find((i) => i.finish === finish);
  return ((hit || imgs.find((i) => !i.finish) || imgs[0]) || {}).url || '';
};

export const CATEGORY_LABELS = { necklaces: 'Necklaces', bracelets: 'Bracelets', rings: 'Rings', 'luggage-tags': 'Luggage Tags', keychains: 'Keychains', 'dog-tags': 'Dog Tags', 'claw-clips': 'Claw Clips', 'compact-mirrors': 'Compact Mirrors' };
export const categoryLabel = (c) => CATEGORY_LABELS[c] || String(c || '').replace(/-/g, ' ').replace(/\b\w/g, (x) => x.toUpperCase());

const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };

export const slugOf = (name) => String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const money = (n) => '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

let memo = null;
export const getCatalog = () => memo || (memo = get(CATALOG, DEFAULT_CATALOG));
export async function refreshCatalog() {
  try {
    const data = await api('/products');
    if (data && Array.isArray(data.products) && data.products.length) {
      memo = { products: data.products.map((p) => ({ slug: p.slug, name: p.name, price: p.price, group: p.group || 'jewelry', category: p.category, glyph: p.glyph, finishes: p.finishes || [], specs: p.specs || [], description: p.description || '', images: (p.images || []).map((i) => ({ url: i.url, finish: i.finish || '' })) })), pricing: data.pricing || DEFAULT_CATALOG.pricing };
      set(CATALOG, memo);
    }
  } catch { /* offline: keep defaults */ }
  return getCatalog();
}
export const unitPrice = (slug) => (getCatalog().products.find((p) => p.slug === slug) || { price: 0 }).price;

/* ---------- cart ---------- */
export const getCart = () => get(CART, []);
export const saveCart = (items) => set(CART, items);
export function addToCart(item) {
  const cart = getCart();
  const same = cart.find((i) => i.slug === item.slug && i.text === item.text && i.date === item.date && i.icon === item.icon && i.font === item.font && (i.finish || '') === (item.finish || ''));
  if (same) same.qty += 1; else cart.push({ id: Date.now() + Math.floor(Math.random() * 1000), qty: 1, ...item });
  saveCart(cart);
}
export const changeQty = (id, delta) => saveCart(getCart().map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
export const removeFromCart = (id) => saveCart(getCart().filter((i) => i.id !== id));
export const clearCart = () => { try { localStorage.removeItem(CART); localStorage.removeItem(CHECKOUT); } catch { /* ignore */ } };
export const cartCount = () => getCart().reduce((a, i) => a + i.qty, 0);

/* ---------- checkout choices (delivery, gift wrap, contact + address) ---------- */
export const getCheckout = () => get(CHECKOUT, {});
export const saveCheckout = (patch) => set(CHECKOUT, { ...getCheckout(), ...patch });

export function totals({ ship = true, wrap = false } = {}) {
  const { pricing } = getCatalog();
  const cart = getCart();
  const subtotal = cart.reduce((a, i) => a + unitPrice(i.slug) * i.qty, 0);
  const wrapFee = wrap ? pricing.giftWrap : 0;
  const shipping = !ship || subtotal === 0 || (pricing.freeShippingOver > 0 && subtotal >= pricing.freeShippingOver) ? 0 : pricing.shippingFlat;
  const tax = Math.round((subtotal + wrapFee) * pricing.taxRate * 100) / 100;
  const total = Math.round((subtotal + wrapFee + shipping + tax) * 100) / 100;
  return { subtotal, wrap: wrapFee, shipping, tax, total, count: cartCount() };
}

/* ---------- last placed order (for the confirmation page) ---------- */
export const saveLastOrder = (o) => set(LAST, o);
export const getLastOrder = () => get(LAST, null);

import { FONTS, ICON_MAP } from './icons.js';
export const FONT_LABELS = Object.fromEntries(Object.entries(FONTS).map(([k, v]) => [k, v.label]));
export const ICON_LABELS = new Proxy({}, { get: (_, k) => (ICON_MAP[k] ? ICON_MAP[k].label : undefined) });
