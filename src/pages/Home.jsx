import React from 'react';
import NavToggle, { closeNav } from '../components/NavToggle.jsx';
import { A, css, useDC } from '../dc/runtime.jsx';
import Logic from './Home.logic.js';
import Story3D from '../components/Story3D.jsx';
import MobileStory from '../components/MobileStory.jsx';
import { useIsPhone } from '../components/SwipeGallery.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import { Eng } from '../components/Shell.jsx';
import baseStyles from './Home.css?raw';
import styles from './Home2.css?raw';

const OCC = [
  ['Birthday Parties', 'Guests can grab your signature birthday drink from the champagne cart, then head to the engraving bar to personalize a party favor.'],
  ['Corporate Events', 'Guests can choose a luggage tag to have engraved with their name, then mingle over drinks from the champagne cart while it\u2019s being made.'],
  ['Baby Showers', 'Guests can pick a keepsake at the engraving bar, then grab a mocktail from the champagne cart while we personalize it.'],
  ['Bridal Showers', 'Guests can choose a bracelet, tell us what to engrave, and catch up over mimosas from the champagne cart while they wait.'],
  ['Weddings', 'Guests can pick up a glass of bubbly from the champagne cart and wander over to the engraving bar to make a wedding favor their own.'],
];

function Occasions() {
  const [sel, setSel] = React.useState(0);
  const [hov, setHov] = React.useState(null);
  const shown = hov !== null ? hov : sel;
  return (
    <div className="occ2">
      <div className="occ2-row" role="tablist" aria-label="Occasions" onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHov(null); }}>
        {OCC.map(([n], i) => (
          <button key={n} type="button" role="tab" aria-selected={sel === i} className={'occ2-b' + (shown === i ? ' on' : '')}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHov(i); }}
            onFocus={() => setHov(null)}
            onClick={() => { setSel(i); setHov(null); }}>{n}</button>
        ))}
      </div>
      <p className="occ2-d" aria-live="polite" key={shown}>{OCC[shown][1]}</p>
    </div>
  );
}

function Mirror() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Engraved compact mirror" className="cmirror">
      <defs>
        <linearGradient id="cmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3dca0" /><stop offset=".45" stopColor="#c9a24f" /><stop offset=".75" stopColor="#e9cf8e" /><stop offset="1" stopColor="#a8822f" /></linearGradient>
        <radialGradient id="cmi" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#fbf3dc" /><stop offset="1" stopColor="#d9bf80" /></radialGradient>
      </defs>
      <ellipse cx="100" cy="176" rx="62" ry="7" fill="rgba(59,42,34,.12)" />
      <circle cx="100" cy="94" r="78" fill="url(#cmg)" />
      <circle cx="100" cy="94" r="70" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.4" />
      <circle cx="100" cy="94" r="62" fill="url(#cmi)" />
      <text x="100" y="106" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontStyle="italic" fontSize="38" fill="#6b4a22" opacity=".85">A &amp; J</text>
      <rect x="92" y="164" width="16" height="9" rx="3" fill="#b38f3d" />
    </svg>
  );
}

export default function Home(props) {
  const v = useDC(Logic, props);
  const phone = useIsPhone();
  return (
    <>
      <style>{baseStyles}</style>
      <style>{styles}</style>
      <div className="hm lx">
        <header style={css("position:sticky;top:0;z-index:30;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;padding:14px 5%;background:rgba(250,246,239,.88);backdrop-filter:blur(10px)")}><A href="#top" className="lgo" aria-label="Luxe Gatherings home"></A><NavToggle /><nav className="mnav" onClick={closeNav} style={css("display:flex;gap:34px;flex-wrap:wrap;font-size:15px")}><A href="LiveEngraving.dc.html">{"Live Engraving"}</A><A href="Champagne.dc.html">{"Champagne Cart"}</A><A href="Shop.dc.html">{"Shop"}</A></nav><div className="hdr-actions" style={css("display:flex;gap:10px;flex-wrap:wrap")}><A href={v.acctHref} className="pill tip" data-tip="Sign in or view your account" aria-label="Sign in or view your account" style={css("border:1px solid #915F6D;min-height:44px")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none"}}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg><span>{v.acctLabel}</span></A><A href="Contact.dc.html#enquire-le" className="pill tip hdr-cta" data-tip="Inquire" aria-label="Inquire" style={css("background:#915F6D;color:#faf6ef;min-height:44px")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none"}}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><span>{"Inquire"}</span></A></div></header>
        {phone ? <MobileStory /> : <Story3D />}

        <section className="lx-sec lx-alt" id="why">
          <div className="lx-wrap lx-why">
            <div>
              <p className="lx-k">Why Luxe Gatherings?</p>
              <h2 className="lx-h2">Planned with you, down to the details</h2>
              <p className="lx-p">From the pieces at the engraving bar to how the champagne cart is styled, we{'\u2019'}ll help you choose details that feel right for the occasion and the people you{'\u2019'}re bringing together.</p>
            </div>
            <div className="lx-why-i"><img src="/assets/photos/cart-engraved.jpg" alt="The champagne cart, engraved with the Luxe Gatherings logo" loading="lazy" /></div>
          </div>
        </section>

        <section className="lx-sec" id="occasions">
          <div className="lx-wrap lx-center">
            <p className="lx-k">Made for Your Gatherings</p>
            <h2 className="lx-h2">What are we celebrating?</h2>
            <Occasions />
          </div>
        </section>

        <section className="lx-sec lx-alt" id="shop">
          <div className="lx-wrap">
            <h2 className="lx-h2 lx-center">The Shop</h2>
            <div className="lx-four">
              <A href="Shop.dc.html" className="lx-p4"><span className="lx-pi"><img src="/assets/photos/necklace-bar-gold.jpg" alt="Bar necklace" loading="lazy" /></span><b>Necklaces</b></A>
              <A href="Shop.dc.html" className="lx-p4"><span className="lx-pi"><img src="/assets/photos/bracelet-curb-gold.jpg" alt="Curb bracelet" loading="lazy" /></span><b>Bracelets</b></A>
              <A href="Shop.dc.html" className="lx-p4"><span className="lx-pi"><img src="/assets/photos/luggage-tag-brown.jpg" alt="Leather luggage tag" loading="lazy" /></span><b>Luggage Tags</b></A>
              <A href="Shop.dc.html" className="lx-p4"><span className="lx-pi"><Mirror /></span><b>Compact Mirrors</b></A>
            </div>
            <div className="lx-btns lx-btns-c"><A href="Shop.dc.html" className="lx-btn lx-btn-main">Shop the Collection</A></div>
          </div>
        </section>

        <section id="book" className="lx-sec lx-close">
          <div className="lx-wrap lx-center">
            <h2 className="lx-h2">Bring Luxe Gatherings to Your Event</h2>
            <p className="lx-p">Tell us your date and what you have in mind. We{'\u2019'}ll help you bring it together.</p>
            <div className="lx-btns lx-btns-c"><A href="Contact.dc.html#enquire" className="lx-btn lx-btn-main">Inquire</A></div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
