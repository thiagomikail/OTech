/**
 * Home page: the Plant | Home bar marks the division you are reading.
 * No other script; the page works fully without it.
 */
const segs = document.querySelectorAll<HTMLAnchorElement>('.split-seg');
const sections = [...segs].map((a) => document.querySelector<HTMLElement>(a.hash)).filter(Boolean) as HTMLElement[];

if ('IntersectionObserver' in window && sections.length) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        segs.forEach((a) => a.toggleAttribute('aria-current', a.hash === `#${e.target.id}`));
      }
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}
