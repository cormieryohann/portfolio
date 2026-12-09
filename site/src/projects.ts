// « Les blocs ouverts » : cartes des projets, mini-topos de bloc et filtres.
import { FEATURED, FILTERS, MORE, OTHERS, type FilterKey, type Project } from './data';
import { crashPad, esc, hold, HOLD_COLORS, seeded, smooth, tape, type Point } from './svg';
import { MOTION, reducedMotion } from './ui';

/** Mini-topo d'un projet : un bloc rocheux, la ligne du problème, départ et sortie, son numéro. */
function topo(n: number, color: string, seed: number): string {
  const r = seeded(seed);
  const cx = 150 + r() * 120, w = 150 + r() * 50, top = 22 + r() * 18;
  // contour du bloc : une demi-ellipse irrégulière posée au sol
  const rock: Point[] = [];
  for (let i = 0; i <= 12; i++) {
    const t = Math.PI - (i / 12) * Math.PI;
    const q = 1 + (r() - 0.5) * 0.16;
    rock.push([cx + Math.cos(t) * w * q, 150 - Math.sin(t) * (150 - top) * q]);
  }
  let g = `<svg viewBox="0 0 400 170" aria-hidden="true"><rect width="400" height="170" style="fill:var(--soft)"/>`;
  g += `<path d="${smooth(rock)}Z" style="fill:var(--card);stroke:var(--line);stroke-width:2"/>`;
  g += crashPad(cx - 70, 150, 140, 18);
  for (let k = 0; k < 10; k++) g += hold(cx + (r() - 0.5) * w * 1.3, 50 + r() * 90, 4 + r() * 5, r, HOLD_COLORS[k % 4], 0.28);
  const P: Point[] = [[cx + (r() - 0.5) * 40, 132]];
  for (let k = 1; k <= 3; k++) P.push([cx + (r() - 0.5) * w * 0.9, 132 - k * ((132 - top - 8) / 3)]);
  g += `<path class="route draw" d="${smooth(P)}" pathLength="100" style="fill:none;stroke:${color};stroke-width:4;stroke-linecap:round"/>`;
  P.slice(1, -1).forEach(([x, y]) => (g += hold(x, y, 7, r, color, 1)));
  const [sx, sy] = P[0], [ax, ay] = P[P.length - 1];
  g += hold(sx, sy, 8, r, color, 1) + tape(sx, sy + 13, 'D', -6) + hold(ax, ay, 8, r, color, 1);
  g += `<circle cx="34" cy="136" r="20" style="fill:${color}"/><text x="34" y="144" text-anchor="middle" font-family="Big Shoulders Display,sans-serif" font-weight="900" font-size="24" fill="#fff">${n}</text></svg>`;
  return g;
}

const tags = (l: string[]) => `<div class="tags">${l.map(s => `<span>${esc(s)}</span>`).join('')}</div>`;
const meta = (p: Project) => `<div class="meta"><b>${esc(p.role)}</b><span>Ouverture : ${esc(p.period)}</span><span>Essais : ${p.commits} commits</span></div>`;

function card(p: Project, n: number, seed: number, full: boolean): string {
  return `<article class="card" id="p-${p.id}" data-keys="${p.keys.join(' ')}">${topo(n, p.color, seed)}<div class="body">` +
    (p.alias ? `<div class="alias">${esc(p.alias)}</div>` : '') +
    `<h3>${esc(p.name)}</h3>${meta(p)}<p>${esc(p.desc)}</p>` +
    (p.product ? `<p class="prodnote"><b>Côté produit</b>${esc(p.product)}</p>` : '') +
    (full && p.bullets ? `<ul>${p.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>` : '') +
    `${tags(p.stack)}</div></article>`;
}

let active: FilterKey | null = null;

export function renderProjects(): void {
  document.getElementById('feat')!.innerHTML = FEATURED.map((p, i) => card(p, i + 1, 11 + i * 7, true)).join('');
  document.getElementById('more')!.innerHTML = MORE.map((p, i) => card(p, i + 5, 53 + i * 5, false)).join('');
  document.getElementById('ot')!.innerHTML = OTHERS
    .map(o => `<div id="o-${o.id}" data-keys="${o.keys.join(' ')}"><b>${esc(o.name)}</b><span>${esc(o.desc)}</span></div>`).join('');

  const bar = document.getElementById('filters')!;
  bar.innerHTML = `<button type="button" data-k="" aria-pressed="true">Tous les blocs</button>` +
    (Object.keys(FILTERS) as FilterKey[]).map(k => `<button type="button" data-k="${k}" aria-pressed="false">${FILTERS[k]}</button>`).join('');
  bar.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-k]');
    if (b) applyFilter((b.dataset.k || null) as FilterKey | null);
  });
}

/** Filtre les projets ; appelé par les boutons et par les technologies de « Le matériel ». */
export function applyFilter(key: FilterKey | null, scroll = false): void {
  active = key;
  document.querySelectorAll<HTMLButtonElement>('#filters button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.k || null) === active)));
  const items = document.querySelectorAll<HTMLElement>('#voies [data-keys]');
  let shown = 0;
  items.forEach(el => {
    const ok = !active || el.dataset.keys!.split(' ').includes(active);
    el.classList.toggle('off', !ok);
    el.classList.remove('pop');
    if (!ok) return;
    // les éléments restants réapparaissent en cascade, comme au défilement
    el.style.setProperty('--d', `${Math.min(shown, 6) * MOTION.stagger}ms`);
    void el.offsetWidth;
    el.classList.add('pop');
    shown++;
  });
  const anyOther = [...document.querySelectorAll<HTMLElement>('#ot [data-keys]')].some(el => !el.classList.contains('off'));
  document.getElementById('ot-title')!.classList.toggle('off', !anyOther);
  const status = document.getElementById('fcount')!;
  status.textContent = active ? `${shown} bloc${shown > 1 ? 's' : ''} sur ${items.length} avec ${FILTERS[active]}` : '';
  if (scroll) document.getElementById('filters')!.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
}
