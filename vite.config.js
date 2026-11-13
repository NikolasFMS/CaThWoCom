import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function copyStaticAssetsPlugin() {
  const staticFiles = [
    'manifest.webmanifest',
    'sw.js',
    '.nojekyll',
    'icon.svg',
    'apple-touch-icon.png',
    'pwa-192x192.png',
    'pwa-512x512.png',
    'pwa-maskable-512x512.png'
  ];

  return {
    name: 'copy-static-pwa-assets',
    closeBundle() {
      const rootDir = __dirname;
      const outDir = path.resolve(rootDir, 'dist');
      if (!fs.existsSync(outDir)) return;

      for (const file of staticFiles) {
        const src = path.join(rootDir, file);
        const dest = path.join(outDir, file);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest);
        }
      }
      copyDirRecursive(path.join(rootDir, 'assets'), path.join(outDir, 'assets'));
    }
  };
}

export default defineConfig(() => {
  return {
    base: './',
    publicDir: false,
    plugins: [copyStaticAssetsPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.')
      }
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {}
    }
  };
});
