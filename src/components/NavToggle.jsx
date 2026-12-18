import React from 'react';

// Hamburger button shown on small screens. Toggles the "nav-open" class on its parent <header>,
// which responsive.css uses to reveal the nav links. No React state needed.
export default function NavToggle() {
  const toggle = (e) => {
    const header = e.currentTarget.closest('header');
    if (!header) return;
    const open = header.classList.toggle('nav-open');
    e.currentTarget.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  return (
    <button type="button" className="nav-toggle" aria-label="Toggle menu" aria-expanded="false" onClick={toggle}>
      <i></i><i></i><i></i>
    </button>
  );
}

export const closeNav = (e) => {
  if (e.target.closest && e.target.closest('a')) {
    const header = e.currentTarget.closest('header');
    if (header) {
      header.classList.remove('nav-open');
      const b = header.querySelector('.nav-toggle');
      if (b) b.setAttribute('aria-expanded', 'false');
    }
  }
};
