import React, { useReducer, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/**
 * Tiny bridge between the page logic classes (state + renderVals) and React.
 * Every page keeps its interaction logic in `<Page>.logic.js` (a class with
 * `state`, `setState` and `renderVals`) and its markup in `<Page>.jsx`.
 */
export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
  }
}

export function useDC(Logic, props) {
  const [, force] = useReducer((x) => x + 1, 0);
  const ref = useRef(null);
  if (!ref.current) {
    const inst = new Logic(props);
    inst.setState = (patch) => {
      const next = typeof patch === 'function' ? patch(inst.state) : patch;
      inst.state = { ...inst.state, ...next };
      force();
    };
    ref.current = inst;
  }
  ref.current.props = props || {};
  return ref.current.renderVals();
}

/* ---------- inline style string -> React style object ---------- */
function splitDecls(str) {
  const out = [];
  let depth = 0, quote = null, cur = '';
  for (const ch of str) {
    if (quote) { cur += ch; if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { out.push(cur); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out;
}
const cache = new Map();
export function css(str) {
  if (!str) return undefined;
  if (cache.has(str)) return cache.get(str);
  const o = {};
  for (const d of splitDecls(str)) {
    const i = d.indexOf(':');
    if (i < 0) continue;
    let k = d.slice(0, i).trim();
    const v = d.slice(i + 1).trim();
    if (!k) continue;
    if (!k.startsWith('--')) {
      k = k.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      if (/^(webkit|moz|ms)[A-Z]/.test(k)) k = k[0].toUpperCase() + k.slice(1);
    }
    o[k] = v;
  }
  if (cache.size < 500) cache.set(str, o);
  return o;
}

/* ---------- links: prototype file names -> router paths ---------- */
export const ROUTES = {
  'Main.dc.html': '/',
  'Shop.dc.html': '/shop',
  'Champagne.dc.html': '/champagne-cart',
  'LiveEngraving.dc.html': '/live-engraving',
  'Contact.dc.html': '/contact',
  'Shipping.dc.html': '/shipping-policy',
  'Gallery.dc.html': '/gallery',
  'Faq.dc.html': '/faq',
  'Terms.dc.html': '/terms',
  'Privacy.dc.html': '/privacy',
  'ForgotPassword.dc.html': '/forgot-password',
  'Auth.dc.html': '/sign-in',
  'Welcome.dc.html': '/account',
  'Orders.dc.html': '/account/orders',
  'OrderDetail.dc.html': '/account/orders/detail',
  'Settings.dc.html': '/account/settings',
  'Cart.dc.html': '/cart',
  'Details.dc.html': '/checkout/details',
  'Payment.dc.html': '/checkout/payment',
  'Confirmed.dc.html': '/checkout/confirmed',
  'AdminLogin.dc.html': '/admin/login',
  'AdminDash.dc.html': '/admin',
  'AdminOrders.dc.html': '/admin/orders',
  'AdminEngraving.dc.html': '/admin/live-engraving',
  'AdminChampagne.dc.html': '/admin/champagne-cart',
  'AdminEnquiries.dc.html': '/admin/enquiries',
  'AdminProducts.dc.html': '/admin/products',
};
export function toPath(href) {
  if (!href) return href;
  const m = /^([A-Za-z]+\.dc\.html)(#.*)?$/.exec(href);
  if (!m) return href;
  return (ROUTES[m[1]] || '/') + (m[2] || '');
}

export function A({ href, children, onClick, ...rest }) {
  const nav = useNavigate();
  const to = toPath(href);
  if (!to || /^(https?:|mailto:|tel:)/.test(to)) {
    return <a href={to} onClick={onClick} {...rest}>{children}</a>;
  }
  if (to.startsWith('#')) {
    return (
      <a
        href={to}
        {...rest}
        onClick={(e) => {
          if (onClick) onClick(e);
          const el = document.getElementById(to.slice(1));
          if (el) { e.preventDefault(); el.scrollIntoView({ behavior: 'smooth' }); }
        }}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      to={to}
      {...rest}
      onClick={(e) => {
        if (onClick) onClick(e);
      }}
    >
      {children}
    </Link>
  );
}
