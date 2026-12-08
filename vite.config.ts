import { defineConfig } from 'vite';

// Les sources vivent dans site/. Le build est écrit à la racine du dépôt (index.html + assets/),
// car GitHub Pages publie la branche main telle quelle : https://cormieryohann.github.io/portfolio/
export default defineConfig({
  root: 'site',
  base: '/portfolio/',
  build: { outDir: '..', emptyOutDir: false, target: 'es2022' },
});
