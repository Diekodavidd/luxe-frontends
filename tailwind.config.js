/** Tailwind is used for new shared UI (toasts, 404, scroll helpers). Preflight is off so the
 *  hand-tuned page CSS from the design is never reset. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: { ivory: '#faf6ef', ink: '#3d2937', mauve: { 300: '#d6bdca', 400: '#b48fa3', 600: '#7a5468' }, champagne: '#f7e7ce', gold: { 300: '#f1d58d', 400: '#d9b972', 600: '#9a7326' }, blush: '#dcbecd' },
      fontFamily: { display: ['"Playfair Display"', 'serif'], body: ['Jost', 'sans-serif'], script: ['"Dancing Script"', 'cursive'] },
    },
  },
  plugins: [],
};
