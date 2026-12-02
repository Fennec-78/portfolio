// Previews vidéo des vignettes.
// - data-preview="visible" : joue quand la vignette est à moitié à l'écran.
// - data-preview="hover"   : joue au survol ou au focus (ordinateur), à l'écran (tactile).
// Rien ne se charge si l'utilisateur préfère moins d'animations ou économise ses données.
// Un bouton [data-preview-toggle] permet de tout mettre en pause (WCAG 2.2.2).

const KEY = 'previews-paused';
const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('video[data-preview]'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (videos.length > 0 && !reduceMotion && !saveData) {
  let paused = localStorage.getItem(KEY) === '1';
  const visible = new Set<HTMLVideoElement>();

  const load = (v: HTMLVideoElement) => {
    if (v.dataset.loaded) return;
    v.querySelectorAll<HTMLSourceElement>('source[data-src]').forEach((s) => {
      s.src = s.dataset.src!;
    });
    v.load();
    v.dataset.loaded = '1';
  };

  const play = (v: HTMLVideoElement) => {
    if (paused) return;
    load(v);
    v.play().catch(() => {});
  };

  const playsWhenVisible = (v: HTMLVideoElement) => v.dataset.preview === 'visible' || !finePointer;

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          visible.add(v);
          if (playsWhenVisible(v)) play(v);
        } else {
          visible.delete(v);
          v.pause();
        }
      }
    },
    { threshold: 0.5 },
  );

  for (const v of videos) {
    io.observe(v);
    if (!playsWhenVisible(v)) {
      const host = v.closest<HTMLElement>('[data-preview-host]') ?? v;
      host.addEventListener('pointerenter', () => play(v));
      host.addEventListener('pointerleave', () => v.pause());
      host.addEventListener('focusin', () => play(v));
      host.addEventListener('focusout', () => v.pause());
    }
  }

  // Bouton pause / lecture
  const toggles = document.querySelectorAll<HTMLButtonElement>('[data-preview-toggle]');
  const render = () =>
    toggles.forEach((b) => {
      b.hidden = false;
      b.setAttribute('aria-pressed', String(paused));
      b.textContent = paused ? b.dataset.labelPlay! : b.dataset.labelPause!;
    });
  toggles.forEach((b) =>
    b.addEventListener('click', () => {
      paused = !paused;
      localStorage.setItem(KEY, paused ? '1' : '0');
      if (paused) videos.forEach((v) => v.pause());
      else visible.forEach((v) => playsWhenVisible(v) && play(v));
      render();
    }),
  );
  render();
}
