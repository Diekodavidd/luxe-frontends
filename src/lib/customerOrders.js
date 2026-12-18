import { api } from './api.js';

export const STATUS_LABEL = { new: 'ORDER PLACED', eng: 'ENGRAVING', packed: 'PACKED', shipped: 'SHIPPED', done: 'DELIVERED' };
export const STATUS_PCT = { new: '20%', eng: '45%', packed: '60%', shipped: '80%', done: '100%' };
export const groupOf = (status) => (status === 'done' ? 'delivered' : status === 'shipped' ? 'shipped' : 'progress');

export const fmtDate = (iso) => {
  const d = new Date((iso || '').slice(0, 10) + 'T12:00:00');
  return isNaN(d) ? '' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

/** The signed-in customer's orders (newest first). Resolves to [] if signed out or the API is unreachable. */
export const loadMine = () => api('/orders/mine').then((r) => r.orders || []).catch(() => []);

const GLYPH_ALIAS = { bar: 'bracelet', cross: 'necklace', sidecross: 'necklace', bone: 'dogtag', ring: 'mirror' };
export const glyphKey = (g) => { const k = GLYPH_ALIAS[g] || g; return ['necklace', 'bracelet', 'dogtag', 'mirror', 'keychain', 'luggagetag', 'clip'].includes(k) ? k : 'bracelet'; };
