import React from 'react';
import { A, css } from '../dc/runtime.jsx';
import Shell, { Eng } from './Shell.jsx';

export default function NotFound() {
  return (
    <Shell>
      <section style={css("position:relative;overflow:hidden;background:linear-gradient(rgba(63,36,50,.72),rgba(63,36,50,.86)),url(/assets/photos/cart-group-wide.jpg) center/cover;color:#faf6ef;text-align:center;padding:110px 5% 120px")}>
        <div style={css("max-width:760px;margin:0 auto")}>
          <p style={css("margin:0 0 6px;font-size:13px;letter-spacing:.32em;color:#d9b877")}>{"ERROR 404"}</p>
          <h1 className="eng" aria-label="404" style={css("margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:clamp(120px,24vw,300px);line-height:.95;letter-spacing:.02em")}><Eng text="404" accent={0} /></h1>
          <div style={css("width:1px;height:56px;margin:14px auto 24px;background:linear-gradient(transparent,#d9b877)")}></div>
          <h2 style={css("margin:0 0 14px;font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:clamp(30px,4vw,48px)")}>{"This Page "}<em>{"Slipped Away"}</em></h2>
          <p style={css("margin:0 auto 34px;max-width:460px;color:#eadfce;font-size:18px")}>{"The page you are looking for does not exist, but the celebration does."}</p>
          <div style={css("display:flex;gap:14px;justify-content:center;flex-wrap:wrap")}>
            <A href="Main.dc.html" className="pill" style={css("background:#915F6D;color:#faf6ef")}>{"Back to Home"}</A>
            <A href="Shop.dc.html" className="pill" style={css("border:1px solid rgba(255,255,255,.55);color:#faf6ef;background:rgba(255,255,255,.08)")}>{"Shop the Collection"}</A>
          </div>
        </div>
      </section>
    </Shell>
  );
}
