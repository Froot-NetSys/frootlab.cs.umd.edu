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
    original.className = 'post-link';
    original.draggable = false;
    original.target = '_blank';
    original.rel = 'noopener';
    original.href = 'https://www.linkedin.com/feed/update/' + id + '/';
    const frame = slot.querySelector('iframe');
    frame.tabIndex = -1;
    original.setAttribute('aria-label', frame.title);
    slot.append(original);
  });
  while (grid.children.length > ids.length) grid.lastElementChild.remove();

  if (ids.length < 2) return;

  // Touch and trackpads use native scrolling. A mouse drag goes to the
  // same snap points, without following the post link when released.
  let drag;
  grid.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !event.target.closest('.post-link')) return;
    drag = { id: event.pointerId, x: event.clientX, left: grid.scrollLeft };
    event.target.setPointerCapture(event.pointerId);
  });
  grid.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const delta = drag.x - event.clientX;
    if (Math.abs(delta) < 5 && !drag.moved) return;
    drag.moved = true;
    grid.classList.add('is-dragging');
    grid.scrollLeft = drag.left + delta;
  });
  grid.addEventListener('lostpointercapture', event => {
    if (drag?.id !== event.pointerId) return;
    grid.classList.remove('is-dragging');
    if (drag.moved) {
      const cancel = click => click.preventDefault();
      grid.addEventListener('click', cancel, { once: true });
      setTimeout(() => grid.removeEventListener('click', cancel), 0);
    }
    drag = null;
  });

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

  grid.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  });
})();
