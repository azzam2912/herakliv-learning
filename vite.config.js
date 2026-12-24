import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every asset path relative, so the build works under the
// /<repo>/ subpath of GitHub Pages. Routing is hash based for the same reason.
export default defineConfig({
  base: './',
  plugins: [react()],
});
