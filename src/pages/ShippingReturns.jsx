import React from 'react';
import SiteFooter from '../components/SiteFooter.jsx';
import NavToggle, { closeNav } from '../components/NavToggle.jsx';
import { A, css, useDC } from '../dc/runtime.jsx';
import Logic from './ShippingReturns.logic.js';
import baseStyles from './Home.css?raw';

const SECTIONS = [
  ['Processing Time', ['Please allow 3\u20137 business days for us to prepare your order before it ships. Personalized items are engraved to order. Processing may take longer during launches, holidays, or restocks.']],
  ['Shipping Rates and Delivery', ['U.S. orders ship for a flat rate of $10 per order. Delivery typically takes 3\u20137 business days after your order ships. Delivery times are estimates and may vary due to carrier delays.']],
  ['Local Pickup', ['Available for pickup at 2202 Bingle Road, Houston, TX 77055. Get in touch through the Contact page and we will confirm a pickup time with you.']],
  ['Tracking Your Order', ['Once your order ships, you\u2019ll receive a confirmation email with a tracking number so you can follow your package.']],
  ['Lost or Stolen Packages', ['If your tracking shows that your package was delivered but you haven\u2019t received it, please contact your local post office or shipping carrier to confirm the delivery details and ask about filing a claim. You can also reach out to Luxe Gatherings if you need help with your tracking information.']],
  ['Wrong Address Disclaimer', ['Please double-check your shipping address, including any apartment or unit number, before placing your order. If you notice an error, contact us as soon as possible. We\u2019ll do our best to correct it before your order ships. Once your order has shipped, we\u2019re unable to change the address.']],
  ['Personalized Items', ['Personalized items are final sale and are ineligible for returns or exchanges. If your order arrives damaged or you receive the wrong item, please email us with your order number so we can help.']],
];

/* Luxe Gatherings Shipping Policy (copy supplied by the client). */
export default function ShippingReturns(props) {
  const v = useDC(Logic, props);
  return (
    <>
      <style>{baseStyles}</style>
      <style>{`.sp{background:#faf6ef;color:#3b2a22;font-family:Jost,sans-serif;font-size:17px;line-height:1.7;overflow-x:clip}
.sp-in{max-width:820px;margin:0 auto;padding:90px 5% 110px}
.sp h1{margin:0 0 10px;font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:clamp(44px,6vw,76px);line-height:1.05}
.sp-rule{display:block;width:88px;height:2px;background:#b8924a;margin:22px 0 44px}
.sp h2{margin:44px 0 10px;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:30px;line-height:1.15}
.sp p{margin:0;color:#6b5649;font-size:18px}
.sp-n{margin-top:50px;padding-top:26px;border-top:1px solid rgba(184,146,74,.45)}`}</style>
      <div className="sp">
        <header style={css("position:sticky;top:0;z-index:30;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;padding:14px 5%;background:rgba(250,246,239,.88);backdrop-filter:blur(10px)")}><A href="Main.dc.html" className="lgo" aria-label="Luxe Gatherings home"></A><NavToggle /><nav className="mnav" onClick={closeNav} style={css("display:flex;gap:30px;flex-wrap:wrap;font-size:15px")}><A href="LiveEngraving.dc.html">{"Live Engraving"}</A><A href="Champagne.dc.html">{"Champagne Cart"}</A><A href="Shop.dc.html">{"Shop"}</A><A href="Gallery.dc.html">{"Gallery"}</A><A href="Contact.dc.html">{"Contact Us"}</A></nav><div className="hdr-actions" style={css("display:flex;gap:10px;flex-wrap:wrap")}><A href={v.acctHref} className="pill tip" data-tip="Sign in or view your account" aria-label="Sign in or view your account" style={css("border:1px solid #915F6D;min-height:44px")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none"}}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg><span>{v.acctLabel}</span></A><A href="Shop.dc.html" className="pill tip hdr-cta" data-tip="Shop pieces" aria-label="Shop pieces" style={css("background:#915F6D;color:#faf6ef;min-height:44px")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none"}}><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg><span>{"Shop"}</span></A></div></header>
        <main className="sp-in">
          <h1>Shipping <em>Policy</em></h1>
          <span className="sp-rule" aria-hidden="true"></span>
          <p>Luxe Gatherings Shipping Policy</p>
          {SECTIONS.map(([h, ps]) => (
            <section key={h}><h2>{h}</h2>{ps.map((t) => <p key={t}>{t}</p>)}</section>
          ))}
          <p className="sp-n">Questions? <A href="mailto:hello@luxegatherings.co" style={{textDecoration:'underline'}}>Email us</A> and include your order number.</p>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
