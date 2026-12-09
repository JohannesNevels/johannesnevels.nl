// Arrow buttons for the horizontal screenshot strips (shown only with a mouse or trackpad).
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  for (const nav of document.querySelectorAll('.strip-nav')) {
    const strip = nav.nextElementSibling;
    const [prev, next] = nav.querySelectorAll('button');
    const step = () => (strip.querySelector('li')?.offsetWidth || 240) * 2;
    const go = (dir) => strip.scrollBy({ left: dir * step(), behavior: calm.matches ? 'auto' : 'smooth' });
    const update = () => {
      const max = strip.scrollWidth - strip.clientWidth - 2;
      nav.hidden = max <= 0;
      prev.disabled = strip.scrollLeft <= 2;
      next.disabled = strip.scrollLeft >= max;
    };
    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    strip.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(strip);
  }
}
