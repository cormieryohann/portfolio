// « Le dénivelé » : courbe des commits cumulés, explorable à la souris, au doigt ou au clavier.
import { PROFILE_MARKS, TIMELINE, type Month } from './data';
import { esc, f, smooth, type Point } from './svg';

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const START_YEAR = 2023, START_MONTH = 9;

/** Index du mois depuis septembre 2023. */
const idx = (s: Month): number => { const [y, m] = s.split('-').map(Number); return (y - START_YEAR) * 12 + m - START_MONTH; };
const label = (i: number): string => { const t = START_MONTH - 1 + i; return `${MONTHS[t % 12]} ${START_YEAR + Math.floor(t / 12)}`; };

export function drawProfile(): void {
  const svg = document.getElementById('prof') as SVGSVGElement | null;
  const tip = document.getElementById('ptip');
  if (!svg || !tip) return;

  // Commits répartis uniformément sur la durée de chaque projet, puis cumulés.
  const N = idx('2026-12') + 1;
  const per = new Array<number>(N).fill(0);
  for (const p of TIMELINE) {
    const a = idx(p.start), b = idx(p.end), n = b - a + 1;
    for (let i = a; i <= b; i++) per[i] += p.commits / n;
  }
  const cum: number[] = [];
  per.reduce((s, v, i) => (cum[i] = s + v), 0);
  const tot = cum[N - 1];

  const X0 = 40, X1 = 960, Y0 = 40, Y1 = 270;
  const x = (i: number) => X0 + (i / (N - 1)) * (X1 - X0);
  const y = (v: number) => Y1 - (v / tot) * (Y1 - Y0);
  const d = smooth(cum.map((v, i): Point => [x(i), y(v)]));

  let g = `<defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a1f" stop-opacity=".45"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></linearGradient></defs>`;
  for (let k = 1; k <= 4; k++) g += `<line x1="${X0}" x2="${X1}" y1="${f(y((tot * k) / 4))}" y2="${f(y((tot * k) / 4))}" stroke="#2d3a38"/>`;
  g += `<path d="${d}L${X1} ${Y1}L${X0} ${Y1}Z" fill="url(#gr)"/><path class="line draw" d="${d}" pathLength="100" fill="none" stroke="#ff5a1f" stroke-width="3.5"/>`;
  g += `<line x1="${X0}" x2="${X1}" y1="${Y1}" y2="${Y1}" stroke="#eef0ea" stroke-width="2"/>`;
  for (const yr of [2024, 2025, 2026]) {
    const xx = f(x(idx(`${yr}-01` as Month)));
    g += `<line x1="${xx}" x2="${xx}" y1="${Y1}" y2="${Y1 + 8}" stroke="#eef0ea" stroke-width="2"/><text class="ax" x="${xx}" y="${Y1 + 28}" text-anchor="middle">${yr}</text>`;
  }
  g += `<text class="ax" x="${X0}" y="${Y1 + 28}">sept. 2023</text><text class="ax" x="${X1}" y="${Y1 + 28}" text-anchor="end">déc. 2026</text>`;
  PROFILE_MARKS.forEach(([s, a, b], k) => {
    const i = idx(s), xx = x(i), yy = y(cum[i]), up = yy - 26 - (k % 2) * 34, end = k === 3;
    const tx = f(xx + (end ? -6 : 6)), anchor = end ? 'end' : 'start';
    g += `<line x1="${f(xx)}" x2="${f(xx)}" y1="${f(up + 6)}" y2="${f(yy)}" stroke="#eef0ea" stroke-opacity=".5" stroke-dasharray="3 4"/>` +
      `<circle cx="${f(xx)}" cy="${f(yy)}" r="6" fill="#eef0ea" stroke="#16201f" stroke-width="2"/>` +
      `<text class="mk" x="${tx}" y="${f(up - 12)}" text-anchor="${anchor}">${esc(a)}</text><text class="ml" x="${tx}" y="${f(up + 4)}" text-anchor="${anchor}">${esc(b)}</text>`;
  });
  g += `<circle cx="${X1}" cy="${f(y(tot))}" r="8" fill="#ff5a1f"/><text class="mk" x="${X1 - 10}" y="${Y1 - 14}" text-anchor="end" style="fill:#f2c230">${Math.round(tot).toLocaleString('fr-FR')} commits</text>`;
  // Curseur d'exploration
  g += `<g class="cursor" visibility="hidden"><line class="cl" y1="${Y0 - 10}" y2="${Y1}" stroke="#f2c230" stroke-width="1.5" stroke-dasharray="4 4"/><circle class="cd" r="7" fill="#f2c230" stroke="#16201f" stroke-width="3"/></g>`;
  g += `<rect class="hitbox" x="${X0 - 20}" y="0" width="${X1 - X0 + 40}" height="${Y1 + 10}" fill="transparent"/>`;
  svg.innerHTML = g;
  svg.setAttribute('tabindex', '0');

  const cursor = svg.querySelector<SVGGElement>('.cursor')!;
  const cl = svg.querySelector<SVGLineElement>('.cl')!;
  const cd = svg.querySelector<SVGCircleElement>('.cd')!;
  let cur = N - 1;

  const show = (i: number) => {
    cur = Math.max(0, Math.min(N - 1, i));
    const xx = x(cur), yy = y(cum[cur]);
    cl.setAttribute('x1', f(xx)); cl.setAttribute('x2', f(xx));
    cd.setAttribute('cx', f(xx)); cd.setAttribute('cy', f(yy));
    cursor.setAttribute('visibility', 'visible');
    const live = TIMELINE.filter(p => idx(p.start) <= cur && cur <= idx(p.end)).sort((a, b) => b.commits - a.commits);
    tip.innerHTML = `<b>${label(cur)}</b><span class="big">≈ ${Math.round(cum[cur]).toLocaleString('fr-FR')} commits cumulés</span>` +
      `<span>${live.length} projet${live.length > 1 ? 's' : ''} en cours :</span><ul>${live.slice(0, 6).map(p => `<li>${esc(p.name)}</li>`).join('')}${live.length > 6 ? `<li>et ${live.length - 6} autre${live.length > 7 ? 's' : ''}</li>` : ''}</ul>`;
    const px = (xx / 1000) * 100;
    tip.style.left = `${f(px)}%`;
    tip.classList.toggle('flip', px > 60);
    tip.classList.add('show');
  };
  const hide = () => { cursor.setAttribute('visibility', 'hidden'); tip.classList.remove('show'); };

  const fromPointer = (e: PointerEvent) => {
    const r = svg.getBoundingClientRect();
    const vx = ((e.clientX - r.left) / r.width) * 1000;
    show(Math.round(((vx - X0) / (X1 - X0)) * (N - 1)));
  };
  svg.addEventListener('pointermove', fromPointer);
  svg.addEventListener('pointerdown', fromPointer);
  svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hide(); });
  svg.addEventListener('focus', () => show(cur));
  svg.addEventListener('blur', hide);
  svg.addEventListener('keydown', e => {
    const step: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, PageDown: -12, PageUp: 12 };
    if (e.key in step) { e.preventDefault(); show(cur + step[e.key]); }
    else if (e.key === 'Home') { e.preventDefault(); show(0); }
    else if (e.key === 'End') { e.preventDefault(); show(N - 1); }
    else if (e.key === 'Escape') hide();
  });
}
