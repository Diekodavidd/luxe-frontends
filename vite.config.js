import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

/**
 * Optional: when you have run `npm run upload:assets` in /server, the file
 * `src/assets-manifest.json` maps every /assets/<file> to a Cloudinary URL.
 * This plugin rewrites those references at build time so the site serves its
 * images from Cloudinary's CDN instead of from /public/assets.
 */
function cloudinaryAssets() {
  const manifestPath = path.resolve('src/assets-manifest.json');
  let manifest = {};
  try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch { /* no manifest yet */ }
  const keys = Object.keys(manifest);
  return {
    name: 'luxe-cloudinary-assets',
    enforce: 'post',
    apply: 'build',
    transform(code, id) {
      if (!keys.length || !/\.(jsx?|css)(\?|$)/.test(id)) return null;
      let out = code;
      for (const k of keys) out = out.split('/assets/' + k).join(manifest[k]);
      return out === code ? null : { code: out, map: null };
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), cloudinaryAssets()],
    server: {
      port: 5173,
      proxy: { '/api': env.VITE_API_PROXY || 'http://localhost:5000' },
    },
  };
});
