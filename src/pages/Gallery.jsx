import React from 'react';
import Shell, { Eng } from '../components/Shell.jsx';
import { A } from '../dc/runtime.jsx';
import SwipeGallery, { useIsPhone } from '../components/SwipeGallery.jsx';

/* Event Gallery: recent celebrations. Click any tile to view it larger; clips play with sound controls. */
const GROUPS = [
  ['Champagne Cart', [
    ['v', 'cart-action', 'The Cart in Action'],
    ['i', 'cart-group', 'Good Company'],
    ['i', 'cart-baby-pink', 'Styled in Pink'],
    ['i', 'cart-group-wide', 'Cheers from the Cart'],
    ['i', 'cart-bb-front', 'Boxing & Bubbles'],
    ['i', 'cart-bb-angle', 'Boxing & Bubbles'],
    ['i', 'cart-bb-wide', 'Boxing & Bubbles'],
    ['i', 'cart-signage', 'Custom Signage'],
    ['i', 'cart-pink', 'The Champagne Cart'],
  ]],
  ['Live Engraving', [
    ['v', 'laser', 'The Laser at Work'],
    ['i', 'laser-jose-bracelet', 'A Bracelet, Personalized in Minutes'],
    ['v', 'guests', 'Guests at the Bar'],
    ['v', 'customers', 'Guest Mid-Design'],
    ['v', 'dog-tag', 'Cooper\u2019s New Dog Tag'],
    ['i', 'gift-bag', 'Gift Wrapped'],
    ['i', 'cross-card', 'Carded and Ready'],
    ['v', 'booth-details', 'The Little Details'],
    ['i', 'table-display', 'The Display'],
    ['i', 'event-mora-bracelet', 'Made While She Waited'],
  ]],
];

export default function Gallery() {
  const [open, setOpen] = React.useState(null);
  const phone = useIsPhone();
  React.useEffect(() => {
    if (!open) return undefined;
    const k = (e) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open]);
  return (
    <Shell>
      <style>{`.gl{background:#faf6ef;color:#3b2a22;font-family:Jost,sans-serif;padding:80px 5% 40px}
.gl-in{max-width:1240px;margin:0 auto}
.gl h1{margin:0 0 12px;font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;font-size:clamp(44px,6vw,80px);line-height:1.05}
.gl-rule{display:block;width:88px;height:2px;background:#b8924a;margin:22px 0 22px}
.gl-lead{margin:0 0 60px;max-width:620px;font-size:19px;color:#6b5649}
.gl h2{margin:0 0 22px;font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:34px}
.gl-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin-bottom:70px}
.gl-t{margin:0;position:relative;background:#efe3cf}
.gl-t button{display:block;width:100%;padding:0;border:0;background:none;cursor:zoom-in;aspect-ratio:3/4;overflow:hidden}
.gl-t img,.gl-t video{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s ease}
.gl-t:hover img,.gl-t:hover video{transform:scale(1.03)}
.gl-t figcaption{padding:10px 2px 0;font-size:14px;letter-spacing:.08em;color:#6b5649;background:#faf6ef}
.gl-lb{position:fixed;inset:0;z-index:100000;background:rgba(36,25,18,.88);display:flex;align-items:center;justify-content:center;padding:4vh 4vw}
.gl-lb figure{margin:0;max-width:min(92vw,980px);max-height:92vh;display:flex;flex-direction:column;align-items:center;gap:10px}
.gl-lb img,.gl-lb video{max-width:100%;max-height:82vh;display:block;background:#000}
.gl-lb figcaption{color:#faf6ef;font-size:15px;letter-spacing:.1em}
.gl-x{position:absolute;top:18px;right:22px;width:46px;height:46px;border:1px solid rgba(250,246,239,.6);background:transparent;color:#faf6ef;font-size:24px;cursor:pointer}
.gl-end{text-align:center;padding:30px 0 80px}`}</style>
      <main className="gl">
        <div className="gl-in">
          <h1><Eng text="Event Gallery" step={0.6} /></h1>
          <span className="gl-rule" aria-hidden="true"></span>
          <p className="gl-lead">A glimpse into our recent celebrations, from champagne carts dressed for the occasion to personalized keepsakes made for guests in minutes.</p>
          {GROUPS.map(([h, items]) => (
            <section key={h}>
              <h2>{h}</h2>
              {phone ? <SwipeGallery items={items} onOpen={setOpen} /> : (<div className="gl-g">
                {items.map(([k, f, l]) => (
                  <figure className="gl-t" key={f}>
                    <button type="button" aria-label={'View ' + l} onClick={() => setOpen([k, f, l])}>
                      {k === 'v'
                        ? <video data-lv src={`/assets/video/${f}.mp4`} poster={`/assets/video/${f}.jpg`} muted loop playsInline preload="none"></video>
                        : <img src={`/assets/photos/${f}.jpg`} alt={l} loading="lazy" />}
                    </button>
                    <figcaption>{l}</figcaption>
                  </figure>
                ))}
              </div>)}
            </section>
          ))}
          <div className="gl-end">
            <A href="Contact.dc.html#enquire" className="lx-btn lx-btn-main" style={{display:'inline-flex',alignItems:'center',justifyContent:'center',minHeight:52,padding:'0 34px',background:'#915F6D',color:'#faf6ef',fontSize:12,letterSpacing:'.22em',textTransform:'uppercase'}}>Inquire</A>
          </div>
        </div>
      </main>
      {open && (
        <div className="gl-lb" role="dialog" aria-modal="true" aria-label={open[2]} onClick={() => setOpen(null)}>
          <button type="button" className="gl-x" aria-label="Close" onClick={() => setOpen(null)}>{'\u00d7'}</button>
          <figure onClick={(e) => e.stopPropagation()}>
            {open[0] === 'v'
              ? <video src={`/assets/video/${open[1]}.mp4`} poster={`/assets/video/${open[1]}.jpg`} controls autoPlay playsInline loop></video>
              : <img src={`/assets/photos/${open[1]}.jpg`} alt={open[2]} />}
            <figcaption>{open[2]}</figcaption>
          </figure>
        </div>
      )}
    </Shell>
  );
}
