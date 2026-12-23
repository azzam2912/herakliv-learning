import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every asset path relative, so the same build works at the site
// root (main) and under /staging/ (dev). Routing is hash based for the same reason.
export default defineConfig({
  base: './',
  plugins: [react()],
});
