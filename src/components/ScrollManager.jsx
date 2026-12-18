import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scroll to the #hash target (or the top) after every navigation.
 *  Pages are code-split, so the target may not exist yet: keep looking for up to ~3s. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return undefined; }
    const id = hash.slice(1);
    let tries = 0, timer;
    const go = () => {
      const el = document.getElementById(id);
      if (el) {
        const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      } else if (tries++ < 30) timer = setTimeout(go, 100);
    };
    timer = setTimeout(go, 120);
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}
