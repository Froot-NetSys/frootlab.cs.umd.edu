// Keep the HTML embeds available if the optional feed cannot be read.
(async () => {
  const section = document.querySelector('.linkedin');
  if (!section) return;
  const grid = section.querySelector('.linkedin-grid');
  const prefix = 'https://www.linkedin.com/embed/feed/update/';
  const pinned = new Map([...grid.children].map(slot => [
    slot.querySelector('iframe').src.split('?')[0].slice(prefix.length), slot
  ]));
  let ids = [...pinned.keys()];
  try {
    const response = await fetch(grid.dataset.feed, { cache: 'no-cache' });
    const posts = response.ok && await response.json();
    if (Array.isArray(posts) && posts.length &&
        posts.every(id => typeof id === 'string' && /^urn:li:(share|ugcPost):\d+$/.test(id))) {
      ids = [...new Set(posts)];
    }
  } catch { /* Use the pinned posts. */ }

  const controls = section.querySelector('.post-controls');
  const [previous, next] = controls.querySelectorAll('button');

  ids.forEach((id, i) => {
    let slot = pinned.get(id);
    if (!slot) {
      slot = document.createElement('div');
      slot.className = 'linkedin-slot';
      const frame = document.createElement('iframe');
      frame.loading = 'lazy';
      frame.src = prefix + id + '?collapsed=1';
      frame.title = 'LinkedIn post by Prof. Liu (' + (i + 1) + ')';
      frame.allowFullscreen = true;
      slot.append(frame);
    }
    if (grid.children[i] !== slot) grid.insertBefore(slot, grid.children[i] || null);
    const original = document.createElement('a');
    original.className = 'post-touch-link';
    original.href = 'https://www.linkedin.com/feed/update/' + id + '/';
    original.setAttribute('aria-label', slot.querySelector('iframe').title);
    slot.append(original);
  });
  while (grid.children.length > ids.length) grid.lastElementChild.remove();
  function update() {
    const limit = grid.scrollWidth - grid.clientWidth;
    controls.hidden = limit <= 1;
    previous.disabled = grid.scrollLeft <= 1;
    next.disabled = grid.scrollLeft >= limit - 1;
  }

  function move(direction) {
    // Fractional widths accumulate rounding error with offsetLeft on phones.
    const step = grid.children[1].getBoundingClientRect().left - grid.children[0].getBoundingClientRect().left;
    // The last snap point may be a partial step when multiple posts fit.
    const index = direction > 0
      ? Math.floor((grid.scrollLeft + 1) / step) + 1
      : Math.ceil((grid.scrollLeft - 1) / step) - 1;
    grid.scrollTo({
      left: index * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    });
  }

  if (ids.length < 2) return;
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  grid.addEventListener('scroll', update, { passive: true });
  grid.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
  new ResizeObserver(update).observe(grid);
  update();
})();
