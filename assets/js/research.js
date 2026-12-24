// Keep the area in the URL so a homepage link can open the same reading list.
(() => {
  // Keep the full descriptions readable without JS and open linked awards on arrival.
  for (const heading of document.querySelectorAll('.research-detail h3')) {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    heading.before(details);
    details.append(summary);
    summary.append(heading);
    while (details.nextElementSibling?.matches('p')) details.append(details.nextElementSibling);
  }

  function openLinkedProject() {
    const project = document.getElementById(location.hash.slice(1));
    const details = project?.closest('.research-detail details');
    if (details) {
      details.open = true;
      details.scrollIntoView();
    }
  }
  openLinkedProject();
  window.addEventListener('hashchange', openLinkedProject);

  const buttons = [...document.querySelectorAll('.area-list button')];
  const archive = document.querySelector('.archive-links');
  const links = archive.querySelectorAll('a');
  const index = document.querySelector('#paper-index');
  const reset = document.querySelector('.reset-areas');
  const areaFromURL = () => buttons.find(b => b.value === new URL(location.href).searchParams.get('area'));
  let papers = [];

  function showArea(active) {
    const categories = active?.dataset.cats.split(' ');
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
    reset.hidden = !active;
    archive.hidden = !active;
    for (const link of links) {
      link.hidden = !categories?.includes(new URL(link.href).searchParams.get('cat'));
    }

    // An unfiltered index shows the latest work across the lab. Each area
    // uses its primary tags and reserves the fourth row for the archive.
    const recent = active
      ? papers.filter(paper => categories.includes(paper.categories[0])).slice(0, 3)
      : papers.slice(0, 4);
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

  for (const button of [...buttons, reset]) {
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      if (button === reset) url.searchParams.delete('area');
      else url.searchParams.set('area', button.value);
      history.replaceState(null, '', url);
      showArea(areaFromURL());
      if (button === reset) buttons[0].focus({ preventScroll: true });
    });
  }

  showArea(areaFromURL());
  index.addEventListener('papers-ready', event => {
    papers = event.detail.filter(paper => paper.authors.slice(-2).some(
      author => /^(?:Alan )?Zaoxing (?:Alan )?Liu[*†‡]*$/i.test(author)
    )).sort((a, b) => b.year - a.year);
    showArea(areaFromURL());
  }, { once: true });
})();
