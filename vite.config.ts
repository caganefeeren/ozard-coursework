import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative, so the same build runs on any web host,
// inside a Capacitor iOS/Android shell, or from a sub-path such as GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
});
