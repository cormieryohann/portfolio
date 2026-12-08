// L'en-tête : le mur d'escalade où chaque dégaine est une étape de ma carrière,
// les courbes de niveau en fond et les deux illustrations des passions.
import { MILESTONES } from './data';
import { contours, esc, f, hold, HOLD_COLORS, quickdraw, seeded, smooth, type Point, type Summit } from './svg';
import { goTo, reducedMotion } from './ui';

const TOPO: Record<string, Summit[]> = {
  1: [[1150, 180, 520, 14], [120, 640, 300, 8]],
  2: [[100, 120, 420, 11], [1250, 700, 480, 12]],
  3: [[1100, 300, 520, 13]],
  4: [[200, 320, 380, 10], [1150, 40, 300, 8]],
};

export function drawTopo(): void {
  document.querySelectorAll<SVGSVGElement>('svg[data-topo]').forEach(svg => {
    const k = svg.dataset.topo ?? '1';
    svg.setAttribute('viewBox', '0 0 1300 760');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    svg.innerHTML = contours(7 + Number(k) * 13, TOPO[k] ?? TOPO[1]);
  });
}

const W = 420, H = 600;

export function drawWall(): void {
  const host = document.getElementById('wall');
  if (!host) return;
  const r = seeded(42);
  let g = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="false" role="group" aria-label="Ma carrière dessinée comme une voie d'escalade. Chaque dégaine est une étape : survolez-la ou sélectionnez-la pour le détail.">`;
  g += `<path d="M30 600 L20 360 L48 150 L36 18 L384 6 L404 220 L388 420 L400 600Z" style="fill:var(--card);stroke:var(--line);stroke-width:2"/>`;
  for (let i = 0; i < 34; i++) g += hold(55 + r() * 310, 40 + r() * 530, 7 + r() * 12, r, HOLD_COLORS[i % 4], 0.35);

  const P: Point[] = [[210, 592], [160, 486], [262, 382], [150, 278], [268, 176], [215, 58]];
  P.slice(1).forEach(([x, y]) => {
    for (let k = 0; k < 3; k++) g += hold(x + (r() - 0.5) * 70, y + 20 + (r() - 0.5) * 60, 8 + r() * 6, r, 'var(--rope)', 0.8);
  });
  const rope = smooth(P.map(([x, y], i): Point => [x, y + (i && i < P.length - 1 ? 14 : 0)]));
  g += `<path class="rope" d="${rope}" pathLength="1000" style="--len:1000"/>`;

  P.slice(1, -1).forEach(([x, y], i) => {
    const m = MILESTONES[i];
    const left = x < 210, tx = left ? x - 26 : x + 26, anchor = left ? 'end' : 'start';
    g += `<g class="qd" tabindex="0" role="button" data-i="${i}" style="animation-delay:${0.6 + i * 0.5}s" aria-label="${esc(`${m.year}, ${m.label} : ${m.detail}`)}">` +
      `<circle class="hit" cx="${x}" cy="${y + 4}" r="34"/>${quickdraw(x, y)}` +
      `<text class="yr" x="${tx}" y="${y + 2}" text-anchor="${anchor}">${m.year}</text>` +
      `<text class="lbl" x="${tx}" y="${y + 21}" text-anchor="${anchor}">${esc(m.label)}</text></g>`;
  });
  const [ax, ay] = P[P.length - 1];
  g += `<g class="qd" style="animation-delay:2.7s"><circle cx="${ax}" cy="${ay}" r="11" style="fill:var(--rope)"/><circle cx="${ax}" cy="${ay}" r="4.5" style="fill:var(--card)"/><text class="yr" x="${ax + 22}" y="${ay + 7}">Aujourd'hui</text></g>`;
  g += `<text class="lbl" x="${P[0][0] + 16}" y="${P[0][1] - 4}" style="fill:var(--mut)">Départ</text></svg>`;
  g += `<div class="tip wtip" hidden></div>`;
  host.innerHTML = g;

  const tip = host.querySelector<HTMLDivElement>('.wtip')!;
  const show = (el: SVGGElement) => {
    const i = Number(el.dataset.i);
    const m = MILESTONES[i];
    const [x, y] = P[i + 1];
    tip.innerHTML = `<b>${m.year} · ${esc(m.label)}</b>${esc(m.detail)}<em>Cliquer pour y aller →</em>`;
    tip.style.left = `${f((x / W) * 100)}%`;
    tip.style.top = `${f((y / H) * 100)}%`;
    tip.classList.toggle('flip', x > 210);
    tip.hidden = false;
    host.querySelectorAll('.qd.on').forEach(n => n.classList.remove('on'));
    el.classList.add('on');
  };
  const hide = () => { tip.hidden = true; host.querySelectorAll('.qd.on').forEach(n => n.classList.remove('on')); };

  host.querySelectorAll<SVGGElement>('.qd[data-i]').forEach(el => {
    const go = () => goTo(MILESTONES[Number(el.dataset.i)].target);
    el.addEventListener('pointerenter', () => show(el));
    el.addEventListener('pointerleave', hide);
    el.addEventListener('focus', () => show(el));
    el.addEventListener('blur', hide);
    el.addEventListener('click', go);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}

export function drawPassions(): void {
  const climb = document.getElementById('pClimb');
  if (climb) {
    const r = seeded(5);
    let g = `<rect width="300" height="200" fill="#1f2c2b"/>`;
    for (let i = 0; i < 26; i++) g += hold(15 + r() * 270, 15 + r() * 170, 6 + r() * 10, r, ['#7aa5f5', '#f2c230', '#6fbf95', '#ff5a1f'][i % 4], 0.85);
    g += `<path class="route" d="M150 200 C130 160 175 140 150 100 S130 40 160 0" style="fill:none;stroke:#eef0ea;stroke-width:3;stroke-dasharray:2 7;stroke-linecap:round"/>`;
    climb.innerHTML = g;
  }
  const run = document.getElementById('pRun');
  if (run) {
    const r = seeded(9);
    const pts: Point[] = [];
    for (let i = 0; i <= 30; i++) pts.push([i * 10, 150 - Math.sin((i / 30) * Math.PI * 1.3) * 70 - Math.sin(i * 0.9) * 8 - r() * 10]);
    const d = smooth(pts);
    let g = `<rect width="300" height="200" fill="#1f2c2b"/>`;
    for (let k = 0; k < 6; k++) g += `<line x1="0" x2="300" y1="${40 + k * 28}" y2="${40 + k * 28}" stroke="#2d3a38"/>`;
    g += `<path d="${d}L300 200L0 200Z" fill="#ff5a1f" fill-opacity=".22"/><path class="trace" d="${d}" pathLength="100" style="fill:none;stroke:#ff5a1f;stroke-width:3.5"/>`;
    for (const [x, k] of [[60, '5'], [150, '10'], [240, '15']] as const) {
      const y = pts[x / 10][1];
      g += `<line x1="${x}" x2="${x}" y1="${f(y)}" y2="200" stroke="#eef0ea" stroke-opacity=".35" stroke-dasharray="3 4"/><circle cx="${x}" cy="${f(y)}" r="5" fill="#eef0ea"/><text x="${x + 8}" y="190" font-family="Manrope,sans-serif" font-weight="800" font-size="12" fill="#a3ada8">km ${k}</text>`;
    }
    if (!reducedMotion()) g += `<circle class="runner" r="6" fill="#f2c230"><animateMotion dur="7s" repeatCount="indefinite" path="${d}"/></circle>`;
    run.innerHTML = g;
  }
}
