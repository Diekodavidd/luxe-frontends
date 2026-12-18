
import React from 'react';
import { A } from '../dc/runtime.jsx';

export default function SiteFooter() {
  return (
    <footer className="lg-ft">
      <style>{`
        html body #root footer.lg-ft {
          --ft-bg: #f1e7d6;
          --ft-ink: #3b2a22;
          --ft-mid: #786356;
          --ft-gold: #b8924a;
          position: relative;
          overflow: hidden;
          background: var(--ft-bg);
          color: var(--ft-ink);
          padding: 88px 6% 28px;
          border-top: 1px solid rgba(184,146,74,.45);
          font-family: Jost, sans-serif;
        }

        html body #root footer.lg-ft .lg-ft-in {
          max-width: 1280px;
          margin: 0 auto;
        }

        /* Main footer layout */
        html body #root footer.lg-ft .lg-ft-cols {
          display: grid;
          grid-template-columns: 1.7fr 1fr 1fr 1.1fr;
          gap: 55px;
          align-items: start;
        }

        /* Brand */
        html body #root footer.lg-ft .lg-ft-brand {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 20px;
        }

        html body #root footer.lg-ft .lgo {
          display: block;
          width: 215px;
          height: 88px;
          background: url('/assets/logo-ink.png') left center / contain no-repeat;
          border: 0;
          text-decoration: none;
          box-shadow: none;
          transition: opacity .25s ease;
        }

        html body #root footer.lg-ft .lgo:hover {
          opacity: .72;
        }

        html body #root footer.lg-ft .lg-ft-brand p {
          margin: 0;
          max-width: 285px;
          font-family: "Cormorant Garamond", Georgia, serif;
          font-size: 23px;
          line-height: 1.35;
          color: var(--ft-ink);
        }

        html body #root footer.lg-ft .lg-ft-brand small {
          display: block;
          margin-top: 2px;
          color: var(--ft-mid);
          font-size: 11px;
          letter-spacing: .19em;
          text-transform: uppercase;
        }

        /* Navigation columns */
        html body #root footer.lg-ft .lg-ft-col h4 {
          margin: 5px 0 25px;
          font-size: 11px;
          letter-spacing: .24em;
          text-transform: uppercase;
          font-weight: 600;
          color: var(--ft-ink);
        }

        html body #root footer.lg-ft .lg-ft-col h4::after {
          content: "";
          display: block;
          width: 32px;
          height: 1px;
          margin-top: 15px;
          background: var(--ft-gold);
        }

        html body #root footer.lg-ft .lg-ft-col a {
          display: block;
          width: fit-content;
          padding: 7px 0;
          font-size: 15px;
          color: var(--ft-mid);
          text-decoration: none;
          border: 0;
          transition: color .25s ease, transform .25s ease;
        }

        html body #root footer.lg-ft .lg-ft-col a:hover {
          color: var(--ft-gold);
          transform: translateX(4px);
        }

        /* Lower footer */
        html body #root footer.lg-ft .lg-ft-base {
          margin: 75px auto 0;
          padding-top: 23px;
          border-top: 1px solid rgba(59,42,34,.17);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px 24px;
          flex-wrap: wrap;
          font-size: 12px;
          letter-spacing: .06em;
          color: var(--ft-mid);
        }

        html body #root footer.lg-ft .lg-ft-base p {
          margin: 0;
        }

        html body #root footer.lg-ft .lg-ft-base a {
          color: inherit;
          text-decoration: none;
          transition: color .2s ease;
        }

        html body #root footer.lg-ft .lg-ft-base a:hover {
          color: var(--ft-gold);
        }

        /* Tablet */
        @media (max-width: 1000px) {
          html body #root footer.lg-ft {
            padding: 68px 6% 25px;
          }

          html body #root footer.lg-ft .lg-ft-cols {
            grid-template-columns: 1.3fr 1fr 1fr;
            gap: 42px 30px;
          }

          html body #root footer.lg-ft .lg-ft-brand {
            grid-column: 1 / -1;
            padding-bottom: 12px;
          }

          html body #root footer.lg-ft .lg-ft-base {
            margin-top: 55px;
          }
        }

       /* Mobile */
@media (max-width: 600px) {
  html body #root footer.lg-ft {
    padding: 48px 5% 22px;
  }

  html body #root footer.lg-ft .lg-ft-cols {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px 12px;
  }

  /* Brand stays above all three columns */
  html body #root footer.lg-ft .lg-ft-brand {
    grid-column: 1 / -1;
    gap: 12px;
    padding-bottom: 22px;
    border-bottom: 1px solid rgba(184,146,74,.35);
  }

  html body #root footer.lg-ft .lgo {
    width: 170px;
    height: 68px;
  }

  html body #root footer.lg-ft .lg-ft-brand p {
    max-width: 280px;
    font-size: 20px;
  }

  html body #root footer.lg-ft .lg-ft-brand small {
    font-size: 9px;
  }

  /* Three navigation columns side by side */
  html body #root footer.lg-ft .lg-ft-col {
    min-width: 0;
  }

  html body #root footer.lg-ft .lg-ft-col h4 {
    font-size: 9px;
    letter-spacing: .09em;
    line-height: 1.5;
    margin: 0 0 14px;
  }

  html body #root footer.lg-ft .lg-ft-col h4::after {
    margin-top: 9px;
    width: 22px;
  }

  html body #root footer.lg-ft .lg-ft-col a {
    font-size: 11px;
    line-height: 1.5;
    padding: 6px 0;
    overflow-wrap: anywhere;
  }

  html body #root footer.lg-ft .lg-ft-base {
    margin-top: 35px;
    padding-top: 18px;
    flex-direction: column;
    align-items: flex-start;
    gap: 9px;
    font-size: 10px;
  }
}

/* Very small phones */
@media (max-width: 360px) {
  html body #root footer.lg-ft .lg-ft-cols {
    column-gap: 8px;
  }

  html body #root footer.lg-ft .lg-ft-col h4 {
    font-size: 8px;
    letter-spacing: .06em;
  }

  html body #root footer.lg-ft .lg-ft-col a {
    font-size: 10px;
  }
}
      `}</style>

      <div className="lg-ft-in">
        <div className="lg-ft-cols">

          <div className="lg-ft-brand">
            <A href="Main.dc.html" className="lgo"
              aria-label="Luxe Gatherings home" />

            <p>
              Thoughtful details, personal touches,
              and moments worth keeping.
            </p>

            <small>Houston, Texas · Est. Luxe Gatherings</small>
          </div>

          <div className="lg-ft-col">
            <h4>Explore</h4>
            <A href="LiveEngraving.dc.html">Live Engraving</A>
            <A href="Champagne.dc.html">Champagne Cart</A>
            <A href="Shop.dc.html">The Shop</A>
            <A href="Gallery.dc.html">Event Gallery</A>
          </div>

          <div className="lg-ft-col">
            <h4>Reach Us</h4>
            <A href="mailto:hello@luxegatherings.co">Email Us</A>
            <A href="https://instagram.com/_luxegatherings">Instagram</A>
          </div>

          <div className="lg-ft-col">
            <h4>Help & Policies</h4>
            <A href="Faq.dc.html">FAQs</A>
            <A href="Shipping.dc.html">Shipping Policy</A>
            <A href="Terms.dc.html">Terms</A>
            <A href="Privacy.dc.html">Privacy Policy</A>
          </div>

        </div>

        <div className="lg-ft-base">
          <p>© {new Date().getFullYear()} Luxe Gatherings. All rights reserved.</p>
          <p>
            <A href="https://instagram.com/_luxegatherings">
              @_luxegatherings
            </A>
          </p>
        </div>
      </div>
    </footer>
  );
}