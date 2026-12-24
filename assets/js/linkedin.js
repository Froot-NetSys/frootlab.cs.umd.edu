// Keep the two HTML embeds available if the optional feed cannot be read.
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
  const counter = controls.querySelector('span');
  const list = section.querySelector('.post-list');
  let current = 0;
  function select(i) {
    const index = (i + ids.length) % ids.length;
    const distance = grid.children[index].getBoundingClientRect().left - grid.getBoundingClientRect().left;
    grid.scrollBy({ left: distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  function update() {
    const step = grid.children[1].offsetLeft - grid.children[0].offsetLeft;
    const i = Math.max(0, Math.min(ids.length - 1, Math.round(grid.scrollLeft / step)));
    if (i === current && counter.textContent) return;
    current = i;
    counter.textContent = (i + 1) + ' / ' + ids.length;
    [...list.children].forEach((button, j) => {
      if (i === j) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
  }
  ids.forEach((id, i) => {
    let slot = pinned.get(id);
    if (!slot) {
      slot = document.createElement('div');
      slot.className = 'linkedin-slot';
      slot.dataset.title = 'LinkedIn post ' + (i + 1);
      const frame = document.createElement('iframe');
      frame.loading = 'lazy';
      frame.src = prefix + id + '?collapsed=1';
      frame.title = slot.dataset.title;
      frame.height = 570;
      frame.allowFullscreen = true;
      slot.append(frame);
    }
    if (grid.children[i] !== slot) grid.insertBefore(slot, grid.children[i] || null);
    const original = document.createElement('a');
    original.className = 'post-touch-link';
    original.href = 'https://www.linkedin.com/feed/update/' + id + '/';
    original.setAttribute('aria-label', 'Open on LinkedIn: ' + slot.dataset.title);
    slot.append(original);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = slot.dataset.title;
    button.addEventListener('click', () => select(i));
    list.append(button);
  });
  while (grid.children.length > ids.length) grid.lastElementChild.remove();
  if (ids.length < 2) return;
  controls.hidden = false;
  previous.addEventListener('click', () => select(current - 1));
  next.addEventListener('click', () => select(current + 1));
  grid.addEventListener('scroll', update, { passive: true });
  grid.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    select(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  update();
})();
