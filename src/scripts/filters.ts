// Filtres de la page /projets.
// Dans un groupe (discipline ou type), les choix s'additionnent (OU) ;
// entre les groupes, ils se combinent (ET). Sans JavaScript, tout reste affiché.

const root = document.querySelector<HTMLElement>('[data-filters]');
if (root) {
  root.hidden = false;
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-disciplines]'));
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('button[data-filter]'));
  const reset = root.querySelector<HTMLButtonElement>('[data-filter-reset]');
  const count = document.querySelector<HTMLElement>('[data-filter-count]');
  const format = (n: number) =>
    n === 0 ? count?.dataset.none ?? '' : n === 1 ? count?.dataset.one ?? '' : (count?.dataset.many ?? '').replace('{n}', String(n));

  const selected = (group: string) =>
    buttons.filter((b) => b.dataset.filter === group && b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.value!);

  const apply = () => {
    const disciplines = selected('discipline');
    const types = selected('type');
    let shown = 0;
    for (const card of cards) {
      const own = card.dataset.disciplines!.split('|');
      const okD = disciplines.length === 0 || disciplines.some((d) => own.includes(d));
      const ownTypes = card.dataset.types!.split('|');
      const okT = types.length === 0 || types.some((ty) => ownTypes.includes(ty));
      card.hidden = !(okD && okT);
      if (!card.hidden) shown++;
    }
    if (count) count.textContent = format(shown);
    if (reset) reset.hidden = disciplines.length + types.length === 0;
  };

  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      apply();
    }),
  );
  reset?.addEventListener('click', () => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    apply();
    buttons[0]?.focus();
  });
}
