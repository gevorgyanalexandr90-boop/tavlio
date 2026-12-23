import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build`        → normal multi-file build in dist/
// `npm run build:single` → one self-contained HTML file in dist-single/
// photos/embedded.json maps photo ids to data URIs. Only the single build uses it.
const embeddedPhotos = (enabled) => ({
  name: 'embedded-photos',
  resolveId: (id) => (id === 'virtual:embedded-photos' ? `\0${id}` : null),
  load(id) {
    if (id !== '\0virtual:embedded-photos') return null;
    const file = 'photos/embedded.json';
    return `export default ${enabled && existsSync(file) ? readFileSync(file, 'utf8') : '{}'}`;
  },
});

// `npm run build:folder` → dist-folder/ with index.html, css/, js/ and images/.
// Plain script tags let index.html open with a double click.
const FOLDER = {
  outDir: 'dist-folder',
  assetsInlineLimit: 200000,
  modulePreload: false,
  cssCodeSplit: false,
  rollupOptions: { output: { format: 'iife', entryFileNames: 'js/app.js', assetFileNames: 'css/style[extname]' } },
};
const plainScripts = {
  name: 'plain-scripts',
  enforce: 'post',
  transformIndexHtml: (html) => html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/<link rel="stylesheet" crossorigin/g, '<link rel="stylesheet"'),
};

export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  const folder = mode === 'folder';
  return {
    base: './',
    plugins: [react(), embeddedPhotos(single), single && viteSingleFile(), folder && plainScripts],
    build: folder ? FOLDER : { outDir: single ? 'dist-single' : 'dist' },
  };
});
