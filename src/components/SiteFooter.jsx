import React from 'react';
import { A } from '../dc/runtime.jsx';

/* One footer for every page: Explore / Reach Us / Help & Policies. */
export default function SiteFooter() {
  return (
    <footer className="lg-ft">
      <style>{`html body #root footer.lg-ft{background:#f1e7d6;color:#3b2a22;padding:84px 5% 30px;border-top:1px solid rgba(184,146,74,.45);font-family:Jost,sans-serif}
html body #root footer.lg-ft .lg-ft-in{max-width:1200px;margin:0 auto}
html body #root footer.lg-ft .lg-ft-cols{display:grid;grid-template-columns:1.35fr 1fr 1fr 1fr;gap:56px;align-items:start}
html body #root footer.lg-ft .lg-ft-brand{display:flex;flex-direction:column;gap:18px}
html body #root footer.lg-ft .lg-ft-brand p{margin:0;max-width:260px;font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;line-height:1.3;color:#3b2a22}
html body #root footer.lg-ft .lgo{display:block;width:200px;height:82px;background:url(/assets/logo-ink.png) left center/contain no-repeat;border:0;text-decoration:none;box-shadow:none}
html body #root footer.lg-ft h4{margin:0 0 22px;font-size:12px;letter-spacing:.28em;text-transform:uppercase;font-weight:500;color:#3b2a22}
html body #root footer.lg-ft h4::after{content:"";display:block;width:30px;height:1px;margin-top:14px;background:#b8924a}
html body #root footer.lg-ft .lg-ft-cols a:not(.lgo){display:block;width:fit-content;padding:7px 0;font-size:16px;color:#3b2a22;text-decoration:none;border:0;transition:color .2s}
html body #root footer.lg-ft .lg-ft-cols a:not(.lgo):hover{color:#b8924a}
html body #root footer.lg-ft .lg-ft-base{max-width:1200px;margin:64px auto 0;padding-top:22px;border-top:1px solid rgba(59,42,34,.16);display:flex;flex-direction:column;gap:2px;font-size:13px;letter-spacing:.04em;color:#6b5649}
html body #root footer.lg-ft .lg-ft-base p{margin:0}
@media (max-width:900px){html body #root footer.lg-ft{padding:60px 6% 26px}html body #root footer.lg-ft .lg-ft-cols{grid-template-columns:1fr 1fr;gap:38px 24px}html body #root footer.lg-ft .lg-ft-brand{grid-column:1/-1}html body #root footer.lg-ft .lg-ft-base{margin-top:44px}}`}</style>
      <div className="lg-ft-in">
        <div className="lg-ft-cols">
          <div className="lg-ft-brand"><A href="Main.dc.html" className="lgo" aria-label="Luxe Gatherings home"></A></div>
          <div><h4>Explore</h4><A href="LiveEngraving.dc.html">Live Engraving</A><A href="Champagne.dc.html">Champagne Cart</A><A href="Shop.dc.html">Shop</A><A href="Gallery.dc.html">Event Gallery</A></div>
          <div><h4>Reach Us</h4><A href="Contact.dc.html">Contact Us</A><A href="mailto:hello@luxegatherings.co">Email</A><A href="https://instagram.com/_luxegatherings">Instagram</A></div>
          <div><h4>Help &amp; Policies</h4><A href="Faq.dc.html">FAQs</A><A href="Shipping.dc.html">Shipping Policy</A><A href="Terms.dc.html">Terms</A><A href="Privacy.dc.html">Privacy Policy</A></div>
        </div>
        <div className="lg-ft-base"><p>{'\u00a9'} Luxe Gatherings</p><p>Houston, Texas</p></div>
      </div>
    </footer>
  );
}
