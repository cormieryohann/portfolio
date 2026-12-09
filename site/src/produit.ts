// « Main gauche, main droite » : produit et technique en alternance, et les deux cas concrets.
import { STRANDS } from './data';
import { esc, f, hold, seeded, type Point } from './svg';
import { goTo } from './ui';

const list = (items: readonly (readonly [string, string])[]) =>
  items.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('');

export function renderProduit(): void {
  const prod = document.getElementById('sProd');
  const tech = document.getElementById('sTech');
  if (prod) prod.innerHTML = list(STRANDS.prod);
  if (tech) tech.innerHTML = list(STRANDS.tech);

  // Une ligne de prises : main gauche (produit) et main droite (technique) en alternance,
  // reliées par le mouvement, de bas en haut.
  const host = document.getElementById('strand');
  if (host) {
    const H = 600, W = 60, n = 9, r = seeded(17);
    const pts: Point[] = [];
    for (let i = 0; i < n; i++) pts.push([i % 2 ? 44 : 16, H - 30 - (i * (H - 60)) / (n - 1)]);
    let g = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    g += `<path class="draw" d="M${pts.map(([x, y]) => `${x} ${f(y)}`).join(' L')}" pathLength="100" style="fill:none;stroke:var(--ink);stroke-opacity:.3;stroke-width:2"/>`;
    pts.forEach(([x, y], i) => (g += hold(x, y, 11, r, i % 2 ? 'var(--sky)' : 'var(--rope)', 1)));
    g += `</svg>`;
    host.innerHTML = g;
    host.classList.add('reveal');
  }

  document.querySelectorAll<HTMLAnchorElement>('[data-go]').forEach(a =>
    a.addEventListener('click', e => { e.preventDefault(); goTo(a.dataset.go!); }));
}
