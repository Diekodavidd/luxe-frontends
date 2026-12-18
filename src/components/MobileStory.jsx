import React, { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { A } from '../dc/runtime.jsx';
import SwipeGallery from './SwipeGallery.jsx';

/* Phone homepage. Same look as the laptop (ivory, gold, Cormorant serif, square gold-framed photos) but a calm scroll:
   one-time fade-ups only, no scroll-linked motion, no 3D. */
const HERO_IMAGE = 'https://res.cloudinary.com/zy7u4nqi/image/upload/v1797594750/Copy_of_IMG_1128_dkdbeb.jpg';
const HERO_FALLBACK = '/assets/photos/cart-hero.jpg';

const SEC = [
  ['01', 'Live Laser Engraving', 'Engraved in the moment, ', 'made just for you',
    'You curate the pieces, your guests make them their own, and we engrave them on the spot. They take home a keepsake that brings them back to your celebration each time they wear it.',
    'LiveEngraving.dc.html', 'Explore Live Engraving', 'laser-jose-bracelet', 'A bracelet, engraved while she waited', 'Engraved while you wait'],
  ['02', 'The Champagne Cart', 'A statement ', 'from the first sip',
    'Our white champagne cart gives your drink station a little personality from the moment guests arrive. We deliver and set it up for everything from welcome drinks to a self-serve mimosa bar.',
    'Champagne.dc.html', 'Explore the Champagne Cart', 'cart-baby-pink', 'The champagne cart, styled in pink', 'Delivered & styled'],
  ['03', 'The Shop', 'Something personal ', 'to keep or give',
    'Shop jewelry, leather goods, and accessories you can personalize with a name, a meaningful date, or a detail that\u2019s special to you. Your piece arrives ready to enjoy or give.',
    'Shop.dc.html', 'Shop the Collection', 'hero-bracelets', 'Engraved bracelets', 'Made to be personal'],
];

const GAL = [
  ['i', 'cart-group', 'Good Company'],
  ['i', 'cart-baby-pink', 'Styled in Pink'],
  ['i', 'cart-signage', 'Custom Signage'],
  ['i', 'laser-jose-bracelet', 'Made in Minutes'],
  ['i', 'gift-bag', 'Gift Wrapped'],
];

const EASE = [0.22, 1, 0.36, 1];
const fadeUp = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } };
const reveal = { hidden: { opacity: 0, scale: 1.04 }, visible: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: EASE } } };
const rise = { hidden: { y: '105%' }, visible: { y: 0, transition: { duration: 0.95, ease: EASE } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.14 } } };
const still = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

const CSS = `
.mh{--ink:#352b29;--mut:#786963;--gold:#aa8647;--ivory:#faf7f1;--cream:#f1e9de;background:var(--ivory);color:var(--ink);font-family:Jost,sans-serif;overflow:hidden;position:relative}
.mh *{box-sizing:border-box}
/* hero: full-bleed photo, ivory type over it */
.mh-hero{position:relative;min-height:calc(100svh - 78px);min-height:calc(100vh - 78px);display:flex;flex-direction:column;justify-content:flex-end;padding:0 6% 34px;color:#faf6ef;overflow:hidden;background:#2b2220}
@supports(height:100svh){.mh-hero{min-height:calc(100svh - 78px)}}
.mh-hero-bg{position:absolute;inset:0;overflow:hidden}
.mh-hero-bg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 40%;will-change:transform}
.mh-hero-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(35,24,20,.38) 0%,rgba(35,24,20,.05) 30%,rgba(35,24,20,.5) 62%,rgba(30,20,17,.92) 100%)}
.mh-hero>*:not(.mh-hero-bg){position:relative;z-index:2}
.mh-eyebrow{position:absolute!important;left:6%;top:22px;display:flex;align-items:center;gap:12px;margin:0;color:#f1dfb4;font-size:10px;font-weight:500;letter-spacing:.28em;text-transform:uppercase}
.mh-eyebrow::before{content:"";width:26px;height:1px;background:#e0c27e}
.mh-badge{position:absolute!important;right:5%;top:14px;width:92px;height:92px;opacity:.95}
.mh-badge svg{width:100%;height:100%;animation:mh-spin 22s linear infinite}
.mh-badge text{fill:#f1dfb4;font-size:8.6px;text-transform:uppercase;font-family:Jost,sans-serif}
.mh-badge b{position:absolute;inset:0;display:grid;place-items:center;color:#f1dfb4;font-size:22px;font-weight:400}
@keyframes mh-spin{to{transform:rotate(360deg)}}
.mh-sp{position:absolute!important;z-index:1;width:10px;height:10px;opacity:0;background:#f6e3b0;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);animation:mh-tw 3.8s ease-in-out infinite}
@keyframes mh-tw{0%,100%{opacity:0;transform:scale(.3) rotate(0)}45%{opacity:1;transform:scale(1.15) rotate(45deg)}70%{opacity:.2;transform:scale(.6) rotate(90deg)}}
.mh-hero h1{margin:0;font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(58px,17vw,88px);font-weight:500;line-height:.88;letter-spacing:-.035em;text-shadow:0 2px 30px rgba(20,12,10,.35)}
.mh-w{display:block;overflow:hidden;padding:.06em 0 .02em}
.mh-w span{display:inline-block}
.mh-hero h1 em{display:block;margin-top:14px;color:#ecd199;font-weight:400;font-style:italic;font-size:.34em;letter-spacing:.005em;line-height:1.15}
.mh-rule{display:flex;align-items:center;gap:10px;margin:22px 0 15px;color:#e0c27e}
.mh-rule::before,.mh-rule::after{content:"";width:40px;height:1px;background:#e0c27e;opacity:.8}
.mh-rule i{width:6px;height:6px;background:#e0c27e;transform:rotate(45deg)}
.mh-sub{max-width:320px;margin:0;color:rgba(250,246,239,.88);font-size:15px;line-height:1.7}
.mh-b{display:flex;flex-direction:column;gap:11px;margin-top:24px}
.mh-b a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;text-decoration:none}
.mh-hero .lx-btn-line{color:#faf6ef!important;border-color:rgba(250,246,239,.75)!important;background:rgba(255,255,255,.06)!important;backdrop-filter:blur(3px)}
.brand-fixed{display:none!important}
.mh-cue{display:flex;align-items:center;gap:10px;margin-top:20px;color:rgba(250,246,239,.7);font-size:9px;letter-spacing:.3em;text-transform:uppercase}
.mh-cue i{display:block;width:1px;height:26px;background:linear-gradient(#e0c27e,transparent);animation:mh-cue 1.8s ease-in-out infinite;transform-origin:top}
@keyframes mh-cue{0%{transform:scaleY(0)}50%{transform:scaleY(1)}100%{transform:scaleY(1);opacity:0}}
/* keyword band */
.mh-band{overflow:hidden;background:#3b302d;border-top:1px solid rgba(200,169,108,.5);border-bottom:1px solid rgba(200,169,108,.5);padding:15px 0}
.mh-band div{display:flex;width:max-content;animation:mh-mq 26s linear infinite}
.mh-band span{color:#ecd199;font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:21px;white-space:nowrap;padding-right:26px}
.mh-band span::after{content:"\\2726";font-style:normal;font-size:11px;margin-left:26px;color:#c8a96c}
@keyframes mh-mq{to{transform:translateX(-50%)}}
/* quick links */
/* sections */
.mh-sec{padding:58px 6% 52px;position:relative}
.mh-sec.alt{background:var(--cream)}
.mh-num{position:absolute;right:6%;top:22px;font-family:"Cormorant Garamond",Georgia,serif;font-size:64px;line-height:1;font-weight:300;color:rgba(170,134,71,.2);pointer-events:none}
.mh-k{margin:0 0 15px;color:var(--gold);font-size:10px;letter-spacing:.22em;text-transform:uppercase;display:flex;align-items:center;gap:11px}
.mh-k::before{content:"";width:24px;height:1px;background:var(--gold)}
.mh-sec h2,.mh-end h2{max-width:480px;margin:0 0 16px;font-family:"Cormorant Garamond",Georgia,serif;font-size:clamp(40px,10.5vw,52px);font-weight:500;line-height:.98;letter-spacing:-.025em}
.mh-sec h2 em,.mh-end h2 em{color:var(--gold);font-weight:400;font-style:italic}
.mh-p{margin:0 0 20px;color:var(--mut);font-size:15px;line-height:1.75}
.mh-l{display:inline-flex;align-items:center;gap:12px;margin-bottom:30px;padding-bottom:7px;border-bottom:1px solid var(--gold);color:var(--ink);font-size:10.5px;letter-spacing:.18em;text-decoration:none;text-transform:uppercase}
.mh-l svg{color:var(--gold);font-size:15px}
.mh-fig{position:relative;margin:0 4% 0 0}
.mh-fig.r{margin:0 0 0 4%}
.mh-fig::before{content:"";position:absolute;inset:14px -12px -12px 14px;border:1px solid rgba(170,134,71,.5);z-index:0}
.mh-fig.r::before{inset:14px 14px -12px -12px}
.mh-fig .ph{position:relative;z-index:1;display:block;width:100%;aspect-ratio:4/5;object-fit:cover;background:#eee5da}
.mh-fig figcaption{position:absolute;z-index:2;left:0;bottom:0;padding:10px 15px;background:rgba(250,247,241,.94);color:var(--ink);font-size:9px;letter-spacing:.2em;text-transform:uppercase}
.mh-cur{overflow:hidden;position:relative;z-index:1;aspect-ratio:4/5}
.mh-cur .ph{aspect-ratio:auto!important;height:118%;width:100%;object-fit:cover;will-change:transform}
/* closing */
.mh-end{padding:62px 6% 58px;background:#3b302d;color:#faf6ef}
.mh-end .mh-k{color:#d0b47c}.mh-end .mh-k::before{background:#d0b47c}
.mh-end h2 em{color:#d0b47c}
.mh-end .mh-p{color:rgba(250,246,239,.74)}
.mh-end .mh-b{margin-top:30px}
.mh-end .sg-s figcaption,.mh-end .sg-ft{color:rgba(250,246,239,.85)}
.mh-end .sg-bar{background:rgba(250,246,239,.25)}
.mh-end .lx-btn-main{border-color:#c8a96c}
/* floating inquire pill */
.mh-pill{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:40;display:flex;align-items:center;gap:8px;padding:14px 26px;background:var(--ink);color:#faf6ef;font-size:10px;letter-spacing:.22em;text-transform:uppercase;text-decoration:none;border:1px solid rgba(200,169,108,.7);box-shadow:0 12px 28px -10px rgba(40,25,20,.6)}
@media(prefers-reduced-motion:reduce){.mh-badge svg,.mh-sp,.mh-cue i,.mh-band div{animation:none!important}}
@media(min-width:600px){.mh-hero{padding:40px 8% 8px}.mh-b{flex-direction:row}.mh-b a{flex:1}.mh-sec{padding:76px 8% 64px}.mh-end{padding:76px 8%}.mh-fig{max-width:520px}.mh-fig.r{margin-left:auto}}
`;

/* The one scroll-linked moment: the champagne-cart photo opens like a curtain and drifts as you pass it. */
function CurtainPhoto({ src, alt, cap }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'end 25%'] });
  const clip = useTransform(scrollYProgress, [0, 0.45], ['inset(22% 14% 22% 14%)', 'inset(0% 0% 0% 0%)']);
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);
  const sc = useTransform(scrollYProgress, [0, 0.5], [1.18, 1.04]);
  return (
    <figure className="mh-fig r" ref={ref} style={{ marginTop: 0, marginBottom: 0 }}>
      <motion.div className="mh-cur" style={{ clipPath: clip, WebkitClipPath: clip }}>
        <motion.img className="ph" src={src} alt={alt} loading="lazy" style={{ y, scale: sc }} />
      </motion.div>
      <figcaption>{cap}</figcaption>
    </figure>
  );
}

export default function MobileStory() {
  const calm = useReducedMotion();
  const [pill, setPill] = useState(false);
  useEffect(() => {
    const on = () => setPill(window.scrollY > window.innerHeight * 0.8);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const F = calm ? still : fadeUp, R = calm ? still : reveal;
  const vp = { once: true, amount: 0.18 };
  return (
    <section id="top" className="mh">
      <style>{CSS}</style>

      <div className="mh-hero">
        <div className="mh-hero-bg">
          <motion.img
            src={HERO_IMAGE}
            alt="The Luxe Gatherings live engraving setup with personalised counter, jewellery display and event tent"
            fetchPriority="high"
            initial={calm ? false : { scale: 1.16 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.6, ease: EASE }}
            onError={(e) => { if (!e.currentTarget.dataset.fb) { e.currentTarget.dataset.fb = '1'; e.currentTarget.src = HERO_FALLBACK; } }}
          />
        </div>
        {[[14, 30, 0], [78, 22, 1.2], [60, 48, 2.1], [26, 55, .6], [88, 62, 2.9], [42, 18, 1.8]].map(([x, y, d], i) => (
          <span key={i} className="mh-sp" aria-hidden="true" style={{ left: x + '%', top: y + '%', animationDelay: d + 's' }} />
        ))}
        <p className="mh-eyebrow">Houston, Texas</p>
        <div className="mh-badge" aria-hidden="true">
          <svg viewBox="0 0 100 100"><defs><path id="mhc" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
            <text><textPath href="#mhc" textLength="234" lengthAdjust="spacing">Live engraving • Champagne cart • </textPath></text></svg>
          <b>{'\u2726'}</b>
        </div>
        <motion.div variants={calm ? still : stagger} initial="hidden" animate="visible">
          <h1>
            <span className="mh-w"><motion.span variants={calm ? still : rise} style={{ display: 'inline-block' }}>Luxe</motion.span></span>
            <span className="mh-w"><motion.span variants={calm ? still : rise} style={{ display: 'inline-block' }}>Gatherings</motion.span></span>
            <motion.em variants={F}>live engraving &amp; champagne cart</motion.em>
          </h1>
          <motion.span className="mh-rule" aria-hidden="true" variants={F}><i /></motion.span>
          <motion.p className="mh-sub" variants={F}>Houston{'\u2019'}s live laser engraving bar and champagne cart, made for celebrations worth keeping.</motion.p>
          <motion.div className="mh-b" variants={F}>
            <A href="Contact.dc.html#enquire" className="lx-btn lx-btn-main">Inquire</A>
            <A href="Shop.dc.html" className="lx-btn lx-btn-line">Shop the Collection</A>
          </motion.div>
          <motion.div className="mh-cue" variants={F} aria-hidden="true"><i />Scroll</motion.div>
        </motion.div>
      </div>

      <div className="mh-band" aria-hidden="true">
        <div>{[0, 1].map((k) => ['Live engraving', 'Champagne cart', 'Personalised keepsakes', 'Houston, Texas'].map((t) => <span key={k + t}>{t}</span>))}</div>
      </div>

      {SEC.map(([n, k, a, b, p, href, cta, img, alt, cap], i) => (
        <motion.div id={`mh-s${i + 1}`} className={`mh-sec${i % 2 ? ' alt' : ''}`} key={n}
          initial="hidden" whileInView="visible" viewport={vp} variants={calm ? still : stagger}>
          <span className="mh-num" aria-hidden="true">{n}</span>
          <motion.p className="mh-k" variants={F}>{k}</motion.p>
          <motion.h2 variants={F}>{a}<em>{b}</em></motion.h2>
          <motion.p className="mh-p" variants={F}>{p}</motion.p>
          <motion.div variants={F}><A href={href} className="mh-l">{cta} <FiArrowRight /></A></motion.div>
          {i === 1 && !calm ? (
            <CurtainPhoto src={`/assets/photos/${img}.jpg`} alt={alt} cap={cap} />
          ) : (
            <motion.figure variants={R} className={`mh-fig${i % 2 ? ' r' : ''}`} style={{ marginTop: 0, marginBottom: 0 }}>
              <img className="ph" src={`/assets/photos/${img}.jpg`} alt={alt} loading="lazy" />
              <figcaption>{cap}</figcaption>
            </motion.figure>
          )}
        </motion.div>
      ))}

      <motion.div className="mh-end" initial="hidden" whileInView="visible" viewport={vp} variants={calm ? still : stagger}>
        <motion.p className="mh-k" variants={F}>A look inside our world</motion.p>
        <motion.h2 variants={F}>Make It a <em>Luxe Gathering.</em></motion.h2>
        <motion.p className="mh-p" variants={F}>A glimpse into our recent celebrations, from champagne carts dressed for the occasion to personalised keepsakes made for guests in minutes.</motion.p>
        <motion.div variants={F}><SwipeGallery items={GAL} /></motion.div>
        <motion.div className="mh-b" variants={F}>
          <A href="Gallery.dc.html" className="lx-btn lx-btn-main">View Event Gallery <FiArrowUpRight /></A>
        </motion.div>
      </motion.div>

      <A href="Contact.dc.html#enquire" className="mh-pill" style={{ opacity: pill ? 1 : 0, pointerEvents: pill ? "auto" : "none", transition: "opacity .35s", transform: "translateX(-50%)" }}>Inquire <FiArrowUpRight /></A>
    </section>
  );
}
