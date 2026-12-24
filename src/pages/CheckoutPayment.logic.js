import { DCLogic } from '../dc/runtime.jsx';
import { getCart, getCheckout, money, refreshCatalog, saveLastOrder, totals } from '../lib/cart.js';
import { api } from '../lib/api.js';

/* Payment step. Payment happens in Stripe's own fields (cards, Apple Pay, Google Pay). The order is only created when
   the customer taps Pay, and it only counts as paid once the server has asked Stripe and Stripe says so. */
const RESUME = 'lg_resume';
const readResume = () => { try { return JSON.parse(localStorage.getItem(RESUME) || 'null'); } catch (e) { return null; } };
const saveResume = (r) => { try { r ? localStorage.setItem(RESUME, JSON.stringify(r)) : localStorage.removeItem(RESUME); } catch (e) { /* ignore */ } };

export default class Component extends DCLogic {
  constructor(p) {
    super(p);
    let g = false;
    try { g = localStorage.getItem('lg_guest') === '1' && localStorage.getItem('lg_auth') !== '1'; if (!g) localStorage.setItem('lg_auth', '1'); } catch (e) { /* ignore */ }
    this._g = g;
    this._submit = null;
    this.state = { cat: false, cfg: null, cfgErr: '', busy: false, payErr: '', policy: false };
    refreshCatalog().then(() => this.setState({ cat: true }));
    api('/orders/config').then((cfg) => this.setState({ cfg })).catch(() => this.setState({ cfgErr: 'We could not reach our payment service. Please check your connection and refresh the page.' }));
    // Missing details? Send the customer back a step instead of letting them pay for nothing.
    const co = getCheckout(), d = co.details || {};
    if (getCart().length && (!d.email || (co.ship !== false ? !d.addr : !d.venue))) window.location.replace('/checkout/details');
  }

  renderVals() { return { ...this.gv(), ...this.rv0() }; }
  gv() { const g = !!this._g; return { guest: g, member: !g, homeHref: g ? 'Main.dc.html' : 'Welcome.dc.html' }; }

  rv0() {
    const s = this.state;
    const co = getCheckout(), dt = co.details || {}, ship = co.ship !== false;
    const tt = totals({ ship, wrap: !!co.wrap });
    const cart = getCart();
    const email = dt.email || '';
    const name = dt.name || dt.onsite || email.split('@')[0] || '';
    const on = (b) => (b ? '#3d2937' : 'transparent'), off = (b) => (b ? '#faf6ef' : '#3d2937');
    const cfg = s.cfg;
    const canPay = !!(cfg && cfg.enabled) && cart.length > 0;
    const blocked = (cfg && !cfg.enabled) ? 'Online payments are not switched on yet. Please contact us to place your order.' : s.cfgErr;
    const need = ship && !s.policy; // shipping orders must agree to the Shipping Policy before paying

    return {
      subtotal: money(tt.subtotal), shippingTxt: tt.shipping ? money(tt.shipping) + ' flat rate' : ship ? 'Free' : 'Included with event delivery',
      taxTxt: money(tt.tax), total: money(tt.total), itemsLabel: 'Items (' + tt.count + ')',
      contactEmail: email,
      addrText: ship ? [dt.addr, dt.city, [dt.region, dt.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ') : 'Delivery to your event \u00b7 ' + (dt.venue || ''),
      deliveryLabel: ship ? 'Ship to me' : 'Event delivery',
      isShip: ship, emptyCart: cart.length === 0,
      showStripe: canPay && s.cat, pk: cfg ? cfg.publishableKey : '', cents: Math.round(tt.total * 100), email, nm: name,
      blocked, hasBlocked: !!blocked,
      payErr: s.payErr, busy: s.busy,
      payLabel: s.busy ? 'Processing payment...' : 'Pay ' + money(tt.total),
      payDisabled: s.busy || !canPay || !s.cat,
      policy: s.policy, policyBg: on(s.policy), policyFg: off(s.policy),
      policyLabel: s.policy ? 'Agreed to the Shipping Policy' : 'I have checked my shipping address and agree to the Shipping Policy',
      togglePolicy: () => this.setState({ policy: !s.policy, payErr: '' }),
      shippingFlat: cfg ? money(cfg.shippingFlat) : '$10.00',

      createIntent: () => {
        const dd = getCheckout().details || {};
        const shipNow = getCheckout().ship !== false;
        return api('/orders', {
          method: 'POST',
          body: {
            items: getCart().map((i) => ({ slug: i.slug, finish: i.finish, text: i.text, date: i.date, icon: i.icon, font: i.font, qty: i.qty })),
            contact: { name: dd.name || dd.onsite || (dd.email || '').split('@')[0], email: dd.email, phone: dd.phone },
            delivery: { method: shipNow ? 'ship' : 'event', address: { street: dd.addr, city: dd.city, region: dd.region, zip: dd.zip, country: dd.country }, event: { date: dd.evdate, venue: dd.venue, onsite: dd.onsite } },
            giftWrap: !!getCheckout().wrap, note: getCheckout().note || '',
            policyAccepted: shipNow ? this.state.policy === true : undefined,
            resume: readResume() || undefined,
          },
        }).then((r) => { if (r.resume) saveResume(r.resume); return r; });
      },
      onPaid: ({ order, paymentIntentId, status }) => {
        saveLastOrder(order);
        // The confirmed page asks the server (and Stripe) to verify the payment and only then clears the cart.
        window.location.assign('/checkout/confirmed?order=' + encodeURIComponent(order.number) + '&pi=' + encodeURIComponent(paymentIntentId) + '&s=' + encodeURIComponent(status || ''));
      },
      canStart: () => (getCheckout().ship !== false && !this.state.policy ? 'Please confirm your shipping address and agree to the Shipping Policy to continue.' : ''),
      onError: (m) => this.setState({ payErr: m || '' }),
      setBusy: (b) => this.setState({ busy: !!b }),
      register: (fn) => { this._submit = fn; },
      payNow: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (s.busy) return;
        if (!getCart().length) { this.setState({ payErr: 'Your cart is empty.' }); return; }
        if (need) { this.setState({ payErr: 'Please confirm your shipping address and agree to the Shipping Policy to continue.' }); return; }
        if (!this._submit) { this.setState({ payErr: 'The payment form is still loading. Please try again in a moment.' }); return; }
        this._submit();
      },
    };
  }
}
