import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { A } from '../dc/runtime.jsx';

/* A slim bar that slides up once the visitor scrolls past the first screen. */
const SHOW = { '/': 'enquire', '/live-engraving': 'enquire-le', '/champagne-cart': 'enquire-cc' };
export default function EnquireBar() {
  const { pathname } = useLocation();
  const [on, setOn] = useState(false);
  const tag = SHOW[pathname];
  useEffect(() => {
    if (!tag) return undefined;
    const f = () => setOn(window.scrollY > 520);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, [tag]);
  if (!tag) return null;
  return (
    <div className={on ? 'eqbar on' : 'eqbar'} role="region" aria-label="Enquire">
      <span>{pathname === '/champagne-cart' ? 'Book the champagne cart' : pathname === '/' ? 'Live engraving and champagne cart' : 'Live engraving for your event'}</span>
      <A href={'Contact.dc.html#' + tag} className="eqb">Inquire</A>
    </div>
  );
}
