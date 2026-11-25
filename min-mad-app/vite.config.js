import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative paths so the build runs from any folder (Idea Cooker preview, GitHub Pages).
  base: './',
  build: {
    // Static build in the repo root's docs/ — the folder Idea Cooker opens as the prototype.
    outDir: '../docs',
    emptyOutDir: true,
  },
})
