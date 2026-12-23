// Keep the area in the URL so a homepage link can open the same reading list.
(() => {
  const buttons = [...document.querySelectorAll('.area-list button')];
  const links = document.querySelectorAll('.archive-links a');
  const index = document.querySelector('#paper-index');
  const url = new URL(location.href);
  let papers;

  function showArea(active) {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
    const categories = active.dataset.cats.split(' ');
    for (const link of links) {
      link.hidden = !categories.includes(new URL(link.href).searchParams.get('cat'));
    }
    if (!papers) return;

    // Primary tags keep multi-topic papers from leading several reading lists.
    const recent = papers.filter(paper => categories.includes(paper.categories[0])).slice(0, 3);
    const rows = recent.map(paper => {
      const row = document.createElement('a');
      row.href = 'publications.html#' + encodeURIComponent(paper.key);
      const venue = document.createElement('span');
      venue.textContent = paper.venue;
      row.append(venue, paper.title);
      return row;
    });
    index.replaceChildren(...rows);
  }

  const initial = buttons.find(button => button.value === url.searchParams.get('area')) || buttons[0];
  showArea(initial);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      showArea(button);
      url.searchParams.set('area', button.value);
      history.replaceState(null, '', url);
    });
  }

  index.addEventListener('papers-ready', event => {
    papers = event.detail.sort((a, b) => b.year - a.year);
    showArea(buttons.find(button => button.getAttribute('aria-pressed') === 'true'));
  }, { once: true });
})();
