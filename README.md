<a id="readme-top"></a>

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/img/logo/frootlab-reversed.svg">
  <img src="assets/img/logo/frootlab-primary.svg" alt="FROOT Lab" width="300">
</picture>

**Website of the FROOT Lab: Prof. Alan Zaoxing Liu's research group in the Department of Computer Science, University of Maryland.**

[Website](https://frootlab.cs.umd.edu/) · [Publications](https://frootlab.cs.umd.edu/publications.html) · [Projects](https://frootlab.cs.umd.edu/projects.html) · [Team](https://frootlab.cs.umd.edu/team.html) · [News](https://frootlab.cs.umd.edu/news.html) · [Join the Lab](https://frootlab.cs.umd.edu/#join)

[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) ![Build step: none](https://img.shields.io/badge/build%20step-none-brightgreen.svg) [![Baseline: Widely available](https://img.shields.io/badge/Baseline-widely%20available-1a73e8.svg)](#browser-support)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/home-dark.webp">
  <img src=".github/readme/home-light.webp" alt="The FROOT Lab home page: the headline &quot;Scalable Systems, Verifiable Intelligence&quot; beside the Lab Highlights panel." width="100%">
</picture>

<p align="center"><sub>The home page follows the reader's light or dark setting, and so does this screenshot.</sub></p>

## Contents

- [About](#about)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Common tasks](#common-tasks)
  - [Add a publication](#add-a-publication)
  - [Add a news item](#add-a-news-item)
  - [Add a team member](#add-a-team-member)
  - [Pin a LinkedIn post](#pin-a-linkedin-post)
  - [After changing CSS or JavaScript](#after-changing-css-or-javascript)
- [Browser support](#browser-support)
- [Contributing](#contributing)
- [Deploying](#deploying)
- [License](#license)

## About

This static site replaces the lab's previous WordPress install. There is no build step and no server-side code, just plain HTML, CSS and JavaScript, so anyone can edit a page and open a pull request.

- **Publications from one BibTeX file.** The Publications page renders `publications.bib` with search, category, type and year filters, clickable topic tags, thumbnails and shareable filtered URLs.
- **Light and dark themes.** The site follows the operating system's setting. A header toggle overrides it, and switching back to the system's scheme returns to following the OS.
- **Fast page changes.** Chromium browsers prefetch a page while you hover its link. Where cross-document view transitions are supported, the content cross-fades and the header stays in place.
- **Accessible by default.** The site has a skip link, an ordered heading outline and visible keyboard focus, and it turns off hover motion for people who prefer reduced motion.

## Quick start

```sh
git clone https://github.com/Froot-NetSys/frootlab.cs.umd.edu.git
cd frootlab.cs.umd.edu
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The Publications page fetches its `.bib` file, so it must be served over HTTP. It does not work when the HTML file is opened directly.

## Project structure

| Path | What it is |
|---|---|
| `index.html` | Home page: hero, about, news, projects, publications, join and sponsors |
| `news.html` | Full news history, plus pinned LinkedIn posts |
| `projects.html` | Open-source projects and research thrusts |
| `publications.html` | Publications page shell; the list itself is rendered from the `.bib` file |
| `team.html` | Team roster, alumni and collaborators |
| `assets/css/style.css` | All site styles, including the light/dark theme tokens |
| `assets/js/theme.js` | Mobile menu toggle and the dark mode toggle |
| `assets/js/publications.js` | BibTeX reader and renderer for `publications.html`, with search and filters |
| `assets/data/publications.bib` | Every publication, one BibTeX entry each. Edit this file, not the HTML |
| `assets/img/logo/` | Logo system; [its README](assets/img/logo/README.md) covers variants and usage |
| `assets/img/publications/` | Publication thumbnails; see [its README](assets/img/publications/README.md) |
| `assets/img/team/`, `assets/img/sponsors/` | Team photos and sponsor logos |
| `assets/files/` | Recruiting PDFs linked from the Join the Lab section |
| `.github/readme/` | Screenshots used in this README only (not part of the site) |

<p align="right"><a href="#readme-top">Back to top</a></p>

## How it works

```mermaid
flowchart LR
  bib["assets/data/publications.bib"] -- fetched by --> pubjs["assets/js/publications.js"]
  pubjs -- renders list, search and filters --> pubs["publications.html"]
  theme["assets/js/theme.js"] -- menu and theme toggle --> pages["All five pages"]
  css["assets/css/style.css"] -- styles and light/dark tokens --> pages
```

- **Pages.** Each page is standalone HTML that shares the header, footer, stylesheet and `theme.js`. A change to the header or footer has to be repeated in all five files.
- **Theme.** Colours are `light-dark()` tokens at the top of `style.css`, so they follow the CSS `color-scheme`. The toggle pins a scheme by setting `<meta name="color-scheme">` to `light` or `dark`, and stores that choice in `localStorage` under `froot-theme`. A small inline script in each page's `<head>` applies the stored choice before first paint. Without JavaScript, the site simply follows the OS.
- **Publications.** `publications.js` parses the `.bib` file in the browser. It groups entries by year (newest first, file order within a year) and mirrors the filters in the query string (`?q=&cat=&type=&year=`).

## Common tasks

Each page is plain HTML: open the file, find the block you want, and copy, edit or add blocks next to it. Comments in `projects.html`, `news.html` and `team.html` show the pattern to repeat.

### Add a publication

Append an entry to `assets/data/publications.bib`:

```bibtex
@inproceedings{r2cc,
  title     = {R2CC: Reliable and Resilient Collective Communication for Distributed Learning},
  author    = {Wei Wang and Nengneng Yu and Sixian Xiong and Zaoxing Liu},
  booktitle = {USENIX Symposium on Networked Systems Design and Implementation},
  venue     = {USENIX NSDI},
  year      = {2027},
  category  = {Systems for AI},
  image     = {assets/img/publications/r2cc.jpg},
  url       = {https://arxiv.org/pdf/2512.25059},
  code      = {https://github.com/r2cc-project/R-2CCL},
  note      = {To appear}
}
```

The citation key becomes the entry's anchor, e.g. `publications.html#r2cc`. A filtered view can be linked as well, e.g. `publications.html?cat=network-telemetry&year=2024`.

<details>
<summary><b>Field reference</b></summary>

| Field | Use |
|---|---|
| `title`, `author`, `year` | Standard BibTeX. Separate authors with ` and `. |
| `booktitle` / `journal` | Venue for `@inproceedings` / `@article`. |
| `url` | Link shown as **Paper**. |
| `venue` | Short display name, e.g. `{USENIX NSDI}`. Conference venues get a `'YY` suffix. |
| `code`, `blog` | Links shown as **Code** and **Blog**. |
| `note` | Status text after the venue, e.g. `{To appear}`. |
| `award` | Shown on its own line, e.g. `{Best Paper Award}`. |
| `category` | Comma-separated research topics, primary first, e.g. `{Network Telemetry, Security \& Privacy}`. These feed the Category filter and the clickable tags. Reuse the existing labels exactly. |
| `image` | Thumbnail path. Save the image as `assets/img/publications/<citation key>.jpg` (16:10, about 640×400). Without one, the entry shows a placeholder with the venue and year. |

</details>

### Add a news item

In `news.html`, add a line at the top of the current year's list (newest first):

```html
<li><span class="news-date">July 2026</span> <span class="news-text">&mdash; <a href="publications.html#r2cc">R2CC</a> to appear in NSDI '27. Congrats to the team!</span></li>
```

The home page's **Lab News** section keeps only the three most recent items. To add one there, replace the oldest card in `index.html`:

```html
<article class="card">
  <span class="news-date">July 2026</span>
  <h3><a class="card-link" href="news.html">R2CC accepted to NSDI '27</a></h3>
  <p>Congrats to Wei, Nengneng, Sixian, and the team!</p>
</article>
```

The `card-link` class makes the whole card clickable through its heading link. Use it on exactly one link per card.

### Add a team member

Copy a card in `team.html`. The `id` lets other pages link to the person, e.g. `team.html#lesley-zhou`.

```html
<article class="team-card" id="first-last">
  <img class="avatar" src="assets/img/team/first-last.jpg" alt="First Last" loading="lazy">
  <h3>First Last</h3>
  <span class="role">(2026&ndash;), UMD</span>
  <p class="team-links">
    <a href="https://example.github.io/" target="_blank" rel="noopener">Website</a>
  </p>
</article>
```

Use a square photo of about 400×400. Until a photo exists, replace the `<img>` with initials:

```html
<span class="avatar-placeholder" aria-hidden="true">FL</span>
```

### Pin a LinkedIn post

On LinkedIn, open the post's **…** menu, choose **Embed this post** and copy the `<iframe>`. Add it to `news.html` as a new `.linkedin-slot`. Set the iframe's `title` to the post's topic, e.g. `title="LinkedIn post: introducing DMI, Deep Model Inspection"`, so screen-reader users can tell the embeds apart. Pinned posts don't update on their own; add new ones by hand.

### After changing CSS or JavaScript

Every page loads the shared files with a version query, e.g. `style.css?v=20261120`. When you change `style.css`, `theme.js` or `publications.js`, update that query to the current date in all five pages. Otherwise returning visitors keep the cached old file.

<p align="right"><a href="#readme-top">Back to top</a></p>

## Browser support

The site targets **[Baseline](https://web.dev/baseline) Widely available**: features that have worked in all major browsers for at least 30 months. Newer features are only used as progressive enhancements, so browsers without them still get a working page.

| Feature | Used for | Without support |
|---|---|---|
| `light-dark()`, `color-scheme`, `:has()` | Theme colours and the theme toggle | Widely available |
| `<search>`, `replaceChildren()`, `toSorted()` | Publications page | Widely available |
| `text-wrap: balance` / `pretty` | Even headings, no one-word last lines | Normal line wrapping |
| [Speculation rules](https://developer.chrome.com/docs/web-platform/prerender-pages) | Prefetching a page while its link is hovered | Normal navigation |
| [Cross-document view transitions](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document) | Cross-fade between pages (skipped with reduced motion) | Instant navigation |

The code follows Chrome's [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance). To check for legacy patterns before opening a pull request, run:

```sh
npx modern-web-guidance@latest legacy-scan . --json
```

<p align="right"><a href="#readme-top">Back to top</a></p>

## Contributing

Corrections, new papers and new faces are all welcome. You don't need any tooling beyond a text editor and Python for the local preview.

1. Create a branch, or fork the repo if you aren't a member of [Froot-NetSys](https://github.com/Froot-NetSys).
2. Make your change by following the patterns in [Common tasks](#common-tasks).
3. Preview it locally ([Quick start](#quick-start)) in both light and dark mode, and at a narrow window width.
4. If you changed CSS or JavaScript, [bump the version query](#after-changing-css-or-javascript).
5. Open a pull request with a short description and, for visual changes, a screenshot.

## Deploying

Upload the contents of this directory to the web root (`public_html`) of the hosting account. There is nothing to build; copy the files as they are. `.git/` and `.github/` don't need to be uploaded.

## License

Licensed under the [Apache License 2.0](LICENSE).

<p align="right"><a href="#readme-top">Back to top</a></p>
