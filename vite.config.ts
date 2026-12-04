import { defineConfig } from 'vite'

// Project site on GitHub Pages: https://agomez49.github.io/alejandro-gomez-cv/
export default defineConfig({
  base: '/alejandro-gomez-cv/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    cssMinify: true,
  },
})
