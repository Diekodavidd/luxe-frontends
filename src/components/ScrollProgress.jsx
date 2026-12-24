import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin champagne-gold reading progress bar pinned to the top of the viewport. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0 50%', background: '#915F6D' }}
      className="fixed left-0 right-0 top-0 z-[80] h-[2px]" style={{ background: "#915F6D" }}
    />
  );
}
