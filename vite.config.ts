import { defineConfig } from 'vite';

// Le site est servi sur https://cormieryohann.github.io/portfolio/
export default defineConfig({
  base: '/portfolio/',
  build: { outDir: 'dist', target: 'es2022' },
});
