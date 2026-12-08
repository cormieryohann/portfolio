// Interactions générales : thème, navigation active, apparitions au défilement,
// compteurs animés, copie de l'e-mail, impression, notifications.
import { EMAIL } from './data';

export const reducedMotion = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fait défiler jusqu'à un élément et le met en évidence un instant. */
export function goTo(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'center' });
  el.classList.remove('flash');
  void el.offsetWidth; // relance l'animation
  el.classList.add('flash');
}

let toastTimer = 0;
export function toast(msg: string): void {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => t.classList.remove('show'), 2600);
}

/* Thème clair / sombre, mémorisé quand le navigateur le permet. */
type Theme = 'light' | 'dark';
const THEME_KEY = 'yc-theme';
const store = {
  get(): Theme | null { try { const v = localStorage.getItem(THEME_KEY); return v === 'light' || v === 'dark' ? v : null; } catch { return null; } },
  set(v: Theme): void { try { localStorage.setItem(THEME_KEY, v); } catch { /* stockage indisponible : tant pis */ } },
};
export function initTheme(): void {
  const root = document.documentElement;
  const saved = store.get();
  if (saved) root.dataset.theme = saved;
  const current = (): Theme => (root.dataset.theme as Theme | undefined) ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const btn = document.getElementById('theme');
  const label = () => btn?.setAttribute('aria-pressed', String(current() === 'dark'));
  label();
  btn?.addEventListener('click', () => {
    const next: Theme = current() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set(next);
    label();
    toast(next === 'dark' ? 'Thème sombre' : 'Thème clair');
  });
}

/** Souligne dans la barre de navigation la section en cours de lecture. */
export function initActiveNav(): void {
  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>('nav.top .links a').forEach(a => links.set(a.hash.slice(1), a));
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach(a => a.classList.remove('active'));
      links.get(e.target.id)?.classList.add('active');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  const top = document.getElementById('haut');
  if (top) io.observe(top); // en haut de page : aucun lien souligné
}

/** Fait apparaître en douceur les blocs marqués .reveal. */
export function initReveal(): void {
  const els = document.querySelectorAll<HTMLElement>('.reveal');
  if (reducedMotion() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
}

/** Les chiffres du dossard défilent jusqu'à leur valeur. */
export function initCounters(): void {
  const nums = [...document.querySelectorAll<HTMLElement>('[data-count]')];
  if (reducedMotion()) return;
  const fmt = (n: number) => n.toLocaleString('fr-FR');
  const run = (el: HTMLElement) => {
    const to = Number(el.dataset.count), pre = el.dataset.prefix ?? '', suf = el.dataset.suffix ?? '';
    const t0 = performance.now(), dur = 1400;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(Math.round(to * e)) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { run(e.target as HTMLElement); io.unobserve(e.target); }
  }, { threshold: 0.6 });
  nums.forEach(n => io.observe(n));
}

export function initContact(): void {
  document.getElementById('print')?.addEventListener('click', () => print());
  document.getElementById('copy')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); toast('Adresse e-mail copiée'); }
    catch { toast(EMAIL); }
  });
}
