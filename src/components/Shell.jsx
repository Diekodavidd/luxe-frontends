import React from 'react';
import SiteFooter from './SiteFooter.jsx';
import NavToggle, { closeNav } from './NavToggle.jsx';
import { A, css, useDC } from '../dc/runtime.jsx';
import Logic from '../pages/ShippingReturns.logic.js';
import styles from '../pages/ShippingReturns.css?raw';

/* Engraved headline: each word is burned in by a travelling laser point (see theme.css .ew). */
export function Eng({ text, step = 0.17, accent }) {
  const words = text.split(' ');
  /* the last word (or last two, on longer titles) is engraved in the gold script, like a signature */
  const n = accent === undefined ? (words.length >= 4 ? 2 : words.length >= 2 ? 1 : 0) : accent;
  return words.map((w, i) => (
    <React.Fragment key={i}>
      {i > 0 && ' '}
      <span className={'ew' + (i >= words.length - n ? ' acc' : '')} aria-hidden="true" data-t={w} style={{ '--d': (0.25 + i * step).toFixed(2) + 's' }}><b>{w}</b></span>
    </React.Fragment>
  ));
}

/* Shared page frame for the small pages: header, content, footer. */
export default function Shell({ children }) {
  const v = useDC(Logic, {});
  return (
    <>
      <style>{styles}</style>
      <svg width="0" height="0" style={css("position:absolute")} aria-hidden="true"><defs><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f7e3a6"></stop><stop offset=".35" stopColor="#d4ad57"></stop><stop offset=".6" stopColor="#f1d58d"></stop><stop offset="1" stopColor="#8f6a22"></stop></linearGradient><linearGradient id="sn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0"></stop><stop offset=".5" stopColor="#fff" stopOpacity=".5"></stop><stop offset="1" stopColor="#fff" stopOpacity="0"></stop><animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0" dur="7s" repeatCount="indefinite"></animateTransform></linearGradient><filter id="mt" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.002 0.9" numOctaves="3" seed="4" result="n"></feTurbulence><feColorMatrix in="n" type="matrix" values="0 0 0 0 .25 0 0 0 0 .17 0 0 0 0 .05 0 0 0 .7 -.22" result="l"></feColorMatrix><feComposite in="l" in2="SourceGraphic" operator="in" result="l2"></feComposite><feMerge><feMergeNode in="SourceGraphic"></feMergeNode><feMergeNode in="l2"></feMergeNode></feMerge></filter><filter id="et" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="t"></feTurbulence><feDisplacementMap in="SourceGraphic" in2="t" scale="1.6"></feDisplacementMap><feGaussianBlur stdDeviation=".3"></feGaussianBlur></filter></defs></svg>

<div style={css("background:#faf6ef;color:#3d2937;font-family:Jost,sans-serif;font-size:17px;line-height:1.6;overflow-x:clip")}><header style={css("position:sticky;top:0;z-index:30;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;padding:14px 5%;background:rgba(250,246,239,.88);backdrop-filter:blur(10px)")}><A href="Main.dc.html" className="lgo" aria-label="Luxe Gatherings home"></A><NavToggle /><nav className="mnav" onClick={closeNav} style={css("display:flex;gap:30px;flex-wrap:wrap;font-size:15px")}><A href="LiveEngraving.dc.html">{"Live Engraving"}</A><A href="Champagne.dc.html">{"Champagne Cart"}</A><A href="Shop.dc.html">{"Shop"}</A><A href="Gallery.dc.html">{"Gallery"}</A><A href="Contact.dc.html">{"Contact Us"}</A></nav><div className="hdr-actions" style={css("display:flex;gap:10px;flex-wrap:wrap")}><A href={v.acctHref} className="pill tip" data-tip="Sign in or view your account" aria-label="Sign in or view your account" style={css("border:1px solid #915F6D;min-height:44px")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none"}}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg><span>{v.acctLabel}</span></A><A href="Shop.dc.html" className="pill tip hdr-cta" data-tip="Shop pieces" aria-label="Shop pieces" style={css("background:#915F6D;color:#faf6ef;min-height:44px")}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex:"none"}}><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg><span>{"Shop"}</span></A></div></header>
      {children}
      <SiteFooter />
      </div>
    </>
  );
}
