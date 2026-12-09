// Petits outils de dessin SVG : hasard reproductible, prises d'escalade, courbes lissées, courbes de niveau.

export type Point = [x: number, y: number];
export type Rand = () => number;

/** Générateur pseudo-aléatoire déterministe (Park-Miller) : mêmes dessins à chaque visite. */
export const seeded = (seed: number): Rand => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

export const f = (n: number): string => n.toFixed(1);

/** Une prise d'escalade : un polygone irrégulier aux angles arrondis. */
export function hold(cx: number, cy: number, radius: number, r: Rand, color: string, opacity: number): string {
  const n = 7;
  const pts: Point[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2 + r();
    const q = radius * (0.65 + r() * 0.5);
    pts.push([cx + Math.cos(t) * q, cy + Math.sin(t) * q * 0.85]);
  }
  const mid = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(pts[n - 1], pts[0]);
  let d = `M${f(start[0])} ${f(start[1])}`;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const m = mid(a, pts[(i + 1) % n]);
    d += `Q${f(a[0])} ${f(a[1])} ${f(m[0])} ${f(m[1])}`;
  }
  return `<path d="${d}Z" style="fill:${color};opacity:${opacity}"/>`;
}

/** Courbe de Catmull-Rom passant par tous les points, convertie en Béziers cubiques. */
export function smooth(P: Point[]): string {
  let d = `M${f(P[0][0])} ${f(P[0][1])}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[i - 1] ?? P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] ?? p2;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** Courbes de niveau : anneaux concentriques déformés par quelques harmoniques. */
export type Summit = [cx: number, cy: number, radius: number, levels: number];
export function contours(seed: number, summits: Summit[]): string {
  const r = seeded(seed);
  let out = '';
  for (const [cx, cy, R, lv] of summits) {
    const ph = [r() * 6, r() * 6, r() * 6];
    const am = [0.12 + r() * 0.1, 0.06 + r() * 0.06, 0.03 + r() * 0.04];
    for (let k = 1; k <= lv; k++) {
      const rad = (R * k) / lv;
      let d = '';
      for (let i = 0; i <= 72; i++) {
        const t = (i / 72) * Math.PI * 2;
        const q = 1 + am[0] * Math.sin(2 * t + ph[0] + k * 0.15) + am[1] * Math.sin(3 * t + ph[1]) + am[2] * Math.sin(5 * t + ph[2] - k * 0.1);
        d += `${i ? 'L' : 'M'}${f(cx + Math.cos(t) * rad * q * 1.25)} ${f(cy + Math.sin(t) * rad * q)}`;
      }
      out += `<path d="${d}Z"/>`;
    }
  }
  return out;
}

export const HOLD_COLORS = ['var(--sky)', 'var(--sun)', 'var(--moss)', 'var(--mut)'];

/** Le ruban adhésif qui, en salle, marque les prises d'un bloc ; « text » y est écrit. */
export const tape = (x: number, y: number, text = '', angle = -12): string =>
  `<g transform="translate(${f(x)} ${f(y)}) rotate(${angle})"><rect x="-13" y="-6" width="26" height="12" rx="1.5" style="fill:var(--sun)"/>` +
  (text ? `<text y="4" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="9" fill="#16201f">${text}</text>` : '') + `</g>`;

/** Un crash pad vu de face : le tapis posé au pied du bloc. */
export const crashPad = (x: number, y: number, w: number, h: number): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" style="fill:var(--slate)"/>` +
  `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="5" style="fill:none;stroke:var(--rope);stroke-width:2;stroke-dasharray:6 5"/>` +
  `<line x1="${x + w / 2}" x2="${x + w / 2}" y1="${y + 2}" y2="${y + h - 2}" style="stroke:#2d3a38;stroke-width:3"/>`;

/** Échappe le texte inséré dans du HTML. */
export const esc = (s: string): string =>
  s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
