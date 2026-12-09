// « La double corde » : les deux brins du profil, produit et technique, et les deux cas concrets.
import { STRANDS } from './data';
import { esc, f, smooth, type Point } from './svg';
import { goTo } from './ui';

const list = (items: readonly (readonly [string, string])[]) =>
  items.map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join('');

export function renderProduit(): void {
  const prod = document.getElementById('sProd');
  const tech = document.getElementById('sTech');
  if (prod) prod.innerHTML = list(STRANDS.prod);
  if (tech) tech.innerHTML = list(STRANDS.tech);

  // Deux brins qui s'enroulent l'un autour de l'autre, de haut en bas.
  const host = document.getElementById('strand');
  if (host) {
    const H = 600, W = 60, turns = 3.5;
    const brin = (phase: number): string => {
      const pts: Point[] = [];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        pts.push([W / 2 + Math.sin(t * turns * Math.PI * 2 + phase) * 18, t * H]);
      }
      return smooth(pts);
    };
    let g = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">`;
    g += `<path class="draw" d="${brin(0)}" pathLength="100" style="fill:none;stroke:var(--rope);stroke-width:5;stroke-linecap:round;vector-effect:non-scaling-stroke"/>`;
    g += `<path class="draw" d="${brin(Math.PI)}" pathLength="100" style="fill:none;stroke:var(--sky);stroke-width:5;stroke-linecap:round;vector-effect:non-scaling-stroke;--d:120ms"/>`;
    g += `<circle cx="${f(W / 2)}" cy="${H - 4}" r="0"/></svg>`;
    host.innerHTML = g;
    host.classList.add('reveal');
  }

  document.querySelectorAll<HTMLAnchorElement>('[data-go]').forEach(a =>
    a.addEventListener('click', e => { e.preventDefault(); goTo(a.dataset.go!); }));
}
