
import React from 'react';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { A } from '../dc/runtime.jsx';
import SwipeGallery from './SwipeGallery.jsx';

const HERO_IMAGE =
  'https://res.cloudinary.com/zy7u4nqi/image/upload/v1797575769/Copy_of_CBA1BD7B-74DB-47BE-AB22-FA61051FEDBD_dmyejt.png';

const SEC = [
  [
    '01 / LIVE LASER ENGRAVING',
    'Engraved in the moment, ',
    'made just for you',
    'You curate the pieces, your guests make them their own, and we engrave them on the spot. They take home a keepsake that brings them back to your celebration each time they wear it.',
    'LiveEngraving.dc.html',
    'Explore Live Engraving',
    'laser-jose-bracelet',
    'A bracelet, engraved while she waited'
  ],
  [
    '02 / THE CHAMPAGNE CART',
    'A statement ',
    'from the first sip',
    'Our white champagne cart gives your drink station a little personality from the moment guests arrive. We deliver and set it up for everything from welcome drinks to a self-serve mimosa bar.',
    'Champagne.dc.html',
    'Explore the Champagne Cart',
    'cart-baby-pink',
    'The champagne cart, styled in pink'
  ],
  [
    '03 / THE SHOP',
    'Something personal ',
    'to keep or give',
    'Shop jewelry, leather goods, and accessories you can personalize with a name, a meaningful date, or a detail that’s special to you. Your piece arrives ready to enjoy or give.',
    'Shop.dc.html',
    'Shop the Collection',
    'hero-bracelets',
    'Engraved bracelets'
  ],
];

const GAL = [
  ['i', 'cart-group', 'Good Company'],
  ['i', 'cart-baby-pink', 'Styled in Pink'],
  ['i', 'cart-signage', 'Custom Signage'],
  ['i', 'laser-jose-bracelet', 'Made in Minutes'],
  ['i', 'gift-bag', 'Gift Wrapped'],
];

export default function MobileStory() {
  return (
    <section id="top" className="mh">
      <style>{`
        .mh {
          --mh-ink: #352b29;
          --mh-muted: #786963;
          --mh-gold: #aa8647;
          --mh-ivory: #faf7f1;
          --mh-cream: #f1e9de;
          background: var(--mh-ivory);
          color: var(--mh-ink);
          font-family: Jost, sans-serif;
          overflow: hidden;
        }

        .mh-hero {
          padding: 42px 6% 0;
        }

        .mh-eyebrow {
          display: flex;
          align-items: center;
          gap: 11px;
          margin: 0 0 19px;
          color: var(--mh-gold);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: .25em;
          text-transform: uppercase;
        }

        .mh-eyebrow::before {
          content: "";
          width: 27px;
          height: 1px;
          background: var(--mh-gold);
        }

        .mh-hero h1 {
          max-width: 520px;
          margin: 0;
          font-family: "Cormorant Garamond", Georgia, serif;
          font-size: clamp(49px, 13vw, 68px);
          font-weight: 500;
          line-height: .91;
          letter-spacing: -.045em;
        }

        .mh-hero h1 em {
          display: block;
          margin-top: 5px;
          color: var(--mh-gold);
          font-weight: 400;
        }

        .mh-rule {
          display: block;
          width: 46px;
          height: 1px;
          margin: 23px 0 18px;
          background: var(--mh-gold);
        }

        .mh-sub {
          max-width: 340px;
          margin: 0;
          color: var(--mh-muted);
          font-size: 15px;
          line-height: 1.7;
          letter-spacing: .015em;
        }

        .mh-b {
          display: flex;
          flex-direction: column;
          gap: 11px;
          margin-top: 26px;
        }

        .mh-b a {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 53px;
          box-sizing: border-box;
          text-align: center;
          font-size: 10px;
          letter-spacing: .22em;
          text-transform: uppercase;
          text-decoration: none;
        }

        .mh-hero-image {
          position: relative;
          margin: 31px 4% 0;
          overflow: hidden;
          background: #eee5da;
          border: 1px solid rgba(170, 134, 71, .3);
        }

        .mh-hero-image img {
          display: block;
          width: 100%;
          aspect-ratio: 5 / 6;
          object-fit: cover;
          object-position: center 52%;
        }

        .mh-image-caption {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 14px;
          background: #f5efe6;
          color:transparent;
          font-size: 9px;
          letter-spacing: .17em;
          text-transform: uppercase;
        }

        .mh-image-caption span:last-child {
          color: transparent;
        }

        .mh-sec {
          padding: 57px 6% 43px;
        }

        .mh-sec:nth-child(even) {
          background: var(--mh-cream);
        }

        .mh-k {
          margin: 0 0 17px;
          color: var(--mh-gold);
          font-size: 10px;
          letter-spacing: .2em;
          line-height: 1.5;
        }

        .mh-sec h2,
        .mh-end h2 {
          max-width: 480px;
          margin: 0 0 17px;
          font-family: "Cormorant Garamond", Georgia, serif;
          font-size: clamp(39px, 10vw, 49px);
          font-weight: 500;
          line-height: .98;
          letter-spacing: -.025em;
        }

        .mh-sec h2 em,
        .mh-end h2 em {
          color: var(--mh-gold);
          font-weight: 400;
        }

        .mh-p {
          margin: 0 0 21px;
          color: var(--mh-muted);
          font-size: 15px;
          line-height: 1.75;
        }

        .mh-l {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 25px;
          padding-bottom: 7px;
          border-bottom: 1px solid var(--mh-gold);
          color: var(--mh-ink);
          font-size: 10px;
          letter-spacing: .17em;
          text-decoration: none;
          text-transform: uppercase;
        }

        .mh-l svg {
          color: var(--mh-gold);
          font-size: 15px;
        }

        .mh-sec .mh-ph {
          display: block;
          width: calc(100% + 13.64%);
          max-width: none;
          margin: 0 -6.82%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          background: #eee5da;
        }

        .mh-end {
          padding: 62px 6% 55px;
          background: #3b302d;
          color: #faf6ef;
        }

        .mh-end .mh-k {
          color: #d0b47c;
        }

        .mh-end h2 {
          max-width: 350px;
          font-size: 47px;
        }

        .mh-end h2 em {
          color: #d0b47c;
        }

        .mh-end .mh-p {
          color: rgba(250, 246, 239, .72);
        }

        .mh-end .mh-b {
          margin-top: 30px;
        }

        .mh-end .lx-btn-main {
          border-color: #c8a96c;
        }

        @media (min-width: 600px) {
          .mh-hero {
            padding: 65px 8% 0;
          }

          .mh-hero-image {
            margin-right: 8%;
            margin-left: 8%;
          }

          .mh-hero h1 {
            font-size: 76px;
          }

          .mh-b {
            flex-direction: row;
          }

          .mh-b a {
            flex: 1;
          }

          .mh-sec {
            padding: 75px 8% 55px;
          }

          .mh-end {
            padding: 75px 8%;
          }
        }
      `}</style>

      {/* HERO */}
      <div className="mh-hero">
        {/* <p className="mh-eyebrow">Thoughtfully made. Beautifully remembered.</p> */}
 <div className="mh-hero-image">
        <img
          src={HERO_IMAGE}
          alt="The Luxe Gatherings live engraving setup, featuring the personalised counter, jewellery display and event tent"
          fetchPriority="high"
        />
        <div className="mh-image-caption">
          <span>The Luxe Gatherings experience</span>
          <span>01 — 03</span>
        </div>
      </div>
        <h1>
          Luxe Gatherings
          {/* <em>Made personal.</em> */}
        </h1>

        <span className="mh-rule" aria-hidden="true" />

        <p className="mh-sub">
          Houston’s live laser engraving experience and champagne cart.
          Thoughtful details, personal touches, and moments worth keeping.
        </p>

        <div className="mh-b">
          <A href="Contact.dc.html#enquire" className="lx-btn lx-btn-main">
            Inquire About Your Event
          </A>
          <A href="Shop.dc.html" className="lx-btn lx-btn-line">
            Shop the Collection
          </A>
        </div>
      </div>

     

      {/* SERVICES */}
      {SEC.map(([k, a, b, p, href, cta, img, alt]) => (
        <div className="mh-sec" key={k}>
          <p className="mh-k">{k}</p>

          <h2>
            {a}<em>{b}</em>
          </h2>

          <p className="mh-p">{p}</p>

          <A href={href} className="mh-l">
            {cta} <FiArrowRight />
          </A>

          <img
            className="mh-ph"
            src={`/assets/photos/${img}.jpg`}
            alt={alt}
            loading="lazy"
          />
        </div>
      ))}

      {/* GALLERY */}
      <div className="mh-end">
        <p className="mh-k">A LOOK INSIDE OUR WORLD</p>

        <h2>
          Make It a <em>Luxe Gathering.</em>
        </h2>

        <p className="mh-p">
          A glimpse into our recent celebrations, from champagne carts
          dressed for the occasion to personalised keepsakes made for
          guests in minutes.
        </p>

        <SwipeGallery items={GAL} />

        <div className="mh-b">
          <A href="Gallery.dc.html" className="lx-btn lx-btn-main">
            View Event Gallery <FiArrowUpRight />
          </A>
        </div>
      </div>
    </section>
  );
}