// « Le matériel » : les compétences. Les technologies reliées à un filtre sont des boutons
// qui affichent les projets correspondants.
import { FILTERS, SKILLS } from './data';
import { applyFilter } from './projects';
import { esc } from './svg';

export function renderSkills(): void {
  const host = document.getElementById('gear')!;
  host.innerHTML = SKILLS.map(g =>
    `<div><b><i style="background:${g.color}"></i>${esc(g.name)}</b><div class="chips">` +
    g.chips.map(c => typeof c === 'string'
      ? `<span>${esc(c)}</span>`
      : `<button type="button" class="link" data-k="${c[1]}" title="Voir les projets ${esc(FILTERS[c[1]])}">${esc(c[0])}</button>`).join('') +
    `</div></div>`).join('');

  host.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-k]');
    if (b) applyFilter(b.dataset.k as keyof typeof FILTERS, true);
  });
}
