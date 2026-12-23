// The two official embeds in the markup work without a feed or JavaScript.
(async () => {
  const grid = document.querySelector('.linkedin-grid[data-feed]');
  if (!grid) return;
  try {
    const response = await fetch(grid.dataset.feed, { cache: 'no-cache' });
    if (!response.ok) return;
    const posts = await response.json();
    if (!Array.isArray(posts) || !posts.length ||
        !posts.every(id => typeof id === 'string' && /^urn:li:(share|ugcPost):\d+$/.test(id))) return;
    const prefix = 'https://www.linkedin.com/embed/feed/update/';
    const slots = [...grid.querySelectorAll('.linkedin-slot')];
    slots.forEach((slot, i) => {
      if (!posts[i]) {
        slot.remove();
        return;
      }
      const frame = slot.querySelector('iframe');
      const src = prefix + posts[i];
      if (frame.src.split('?')[0] === src) return;
      frame.title = 'LinkedIn post by Prof. Alan Zaoxing Liu (' + (i + 1) + ')';
      frame.height = 570;
      frame.src = src + '?collapsed=1';
    });
  } catch {
    // Keep the selected posts if the optional feed cannot be read.
  }
})();
