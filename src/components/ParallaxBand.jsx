import { Parallax } from 'react-parallax';
import { motion } from 'framer-motion';

/** Full-width parallax divider (react-parallax) with a line of italic text (framer-motion). */
export default function ParallaxBand({ image, children, height = 360 }) {
  return (
    <Parallax bgImage={image} strength={220} bgImageStyle={{ objectFit: 'cover' }}>
      <div style={{ height }} className="relative flex items-center justify-center px-6 text-center">
        <div className="absolute inset-0 bg-ink/55" />
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl font-display text-3xl font-semibold italic text-ivory md:text-5xl"
        >
          {children}
        </motion.p>
      </div>
    </Parallax>
  );
}
