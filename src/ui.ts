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

/** Rythme commun à toutes les animations (ms). Les variables CSS en sont dérivées. */
export const MOTION = { fast: 200, med: 600, draw: 1400, stagger: 80 } as const;
/** Même courbe que --ease en CSS : cubic-bezier(.33, 1, .68, 1). */
export const ease = (p: number): number => 1 - Math.pow(1 - p, 3);

export function initMotion(): void {
  const r = document.documentElement.style;
  const k = reducedMotion() ? 0 : 1; // mouvement réduit : tout devient instantané
  r.setProperty('--t-fast', `${MOTION.fast * k}ms`);
  r.setProperty('--t-med', `${MOTION.med * k}ms`);
  r.setProperty('--t-draw', `${MOTION.draw * k}ms`);
  r.setProperty('--stagger', `${MOTION.stagger * k}ms`);
}

/** Apparitions au défilement : les éléments d'un groupe [data-stagger] qui entrent ensemble
 *  apparaissent en cascade, chacun décalé de MOTION.stagger. */
export function initReveal(): void {
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach(g =>
    [...g.children].forEach(c => c.classList.add('reveal')));
  const els = document.querySelectorAll<HTMLElement>('.reveal');
  const reveal = (el: HTMLElement, k: number) => {
    const delay = reducedMotion() ? 0 : Math.min(k, 6) * MOTION.stagger;
    el.style.setProperty('--d', `${delay}ms`);
    el.classList.add('in');
    el.querySelectorAll<HTMLElement>('[data-count]').forEach(n => count(n, delay));
    if (el.matches('[data-count]')) count(el, delay);
  };
  if (reducedMotion() || !('IntersectionObserver' in window)) { els.forEach(e => reveal(e, 0)); return; }
  const io = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, k) => { reveal(e.target as HTMLElement, k); io.unobserve(e.target); });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
}

/** Un chiffre défile jusqu'à sa valeur, sur la même durée et la même courbe que les tracés. */
function count(el: HTMLElement, delay: number): void {
  if (reducedMotion()) return;
  const to = Number(el.dataset.count), pre = el.dataset.prefix ?? '', suf = el.dataset.suffix ?? '';
  const put = (v: number) => (el.textContent = pre + Math.round(v).toLocaleString('fr-FR') + suf);
  put(0);
  const t0 = performance.now() + delay + MOTION.fast;
  const step = (t: number) => {
    const p = Math.max(0, Math.min(1, (t - t0) / MOTION.draw));
    put(to * ease(p));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function initContact(): void {
  document.getElementById('print')?.addEventListener('click', () => print());
  document.getElementById('copy')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); toast('Adresse e-mail copiée'); }
    catch { toast(EMAIL); }
  });
}
