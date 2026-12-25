<a id="readme-top"></a>

# FROOT Lab · Design D3 · Lab and campus

**[Open the live branch preview](https://samfisheryu.github.io/frootlab.cs.umd.edu/design-d/index.html)** · [News](https://samfisheryu.github.io/frootlab.cs.umd.edu/design-d/news.html) · [Research](https://samfisheryu.github.io/frootlab.cs.umd.edu/design-d/projects.html) · [Publications](https://samfisheryu.github.io/frootlab.cs.umd.edu/design-d/publications.html) · [People](https://samfisheryu.github.io/frootlab.cs.umd.edu/design-d/team.html) · [Join us](https://samfisheryu.github.io/frootlab.cs.umd.edu/design-d/join.html)

[![FROOT Lab homepage](.github/readme/home.webp)](https://samfisheryu.github.io/frootlab.cs.umd.edu/design-d/index.html)

| Page | Desktop | Mobile |
| --- | --- | --- |
| Home | [Desktop](.github/readme/home.webp) | [Mobile](.github/readme/home-mobile.webp) |
| News | [Desktop](.github/readme/news.webp) | [Mobile](.github/readme/news-mobile.webp) |
| Research | [Desktop](.github/readme/projects.webp) | [Mobile](.github/readme/projects-mobile.webp) |
| Publications | [Desktop](.github/readme/publications.webp) | [Mobile](.github/readme/publications-mobile.webp) |
| People | [Desktop](.github/readme/people.webp) | [Mobile](.github/readme/people-mobile.webp) |
| Join us | [Desktop](.github/readme/join.webp) | [Mobile](.github/readme/join-mobile.webp) |

[Full homepage](.github/readme/full.webp) · [LinkedIn posts](.github/readme/linkedin.webp) · [Alumni](.github/readme/alumni.webp)

This branch is a design proposal for Prof. Alan Zaoxing Liu's group at the University of Maryland. [Compare both proposals](https://samfisheryu.github.io/frootlab.cs.umd.edu/). GitHub Pages serves a review snapshot of this branch. The [lab website](https://frootlab.cs.umd.edu/) is separate.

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

This static site replaces the lab's previous WordPress install. The site serves plain HTML, CSS and JavaScript with no build step.

- **Publications from one BibTeX file.** The Publications page renders `publications.bib` with search, category, type and year filters, clickable topic tags, thumbnails and shareable filtered URLs.
- **Research directory.** Four areas on the homepage open corresponding reading lists on the research page. Recent papers shows the four newest works with Prof. Liu as the last or second-to-last author, ordered by year and then bibliography order. Selecting an area shows the three newest matches using the first category. The full archive retains all authorship positions. The site uses a light palette throughout.
- **Accessible by default.** The site has a skip link, an ordered heading outline and visible keyboard focus, and it turns off hover motion for people who prefer reduced motion.

## Quick start

```sh
git clone --branch design-d https://github.com/Samfisheryu/frootlab.cs.umd.edu.git
cd frootlab.cs.umd.edu
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The Publications page fetches its `.bib` file, so it must be served over HTTP. It does not work when the HTML file is opened directly.

## Project structure

| Path | What it is |
|---|---|
| `index.html` | Home page with news, LinkedIn and research |
| `news.html` | Full news history, plus pinned LinkedIn posts |
| `projects.html` | Open-source projects and research thrusts |
| `publications.html` | Publications page shell; the list itself is rendered from the `.bib` file |
| `team.html` | Team roster, alumni and collaborators |
| `join.html` | PhD, internship and postdoctoral information |
| `assets/css/style.css` | Interior pages and responsive navigation |
| `assets/css/home.css` | Homepage layout and responsive navigation |
| `assets/js/photos.js` | Open the lab and campus photos at full size |
| `assets/js/publications.js` | BibTeX reader and renderer for `publications.html`, with search and filters |
| `assets/data/publications.bib` | Every publication, one BibTeX entry each. Edit this file, not the HTML |
| `assets/js/research.js` | Research areas and reading lists |
| `assets/js/linkedin.js` | Home and News post navigation |
| `assets/img/logo/` | Logo system; [its README](assets/img/logo/README.md) covers variants and usage |
| `assets/img/publications/` | Publication thumbnails; see [its README](assets/img/publications/README.md) |
| `assets/img/research/` | Original area diagrams and R2CC and DMXLab illustrations. ProjectASAP uses the [AsapDB mark](https://projectasap.github.io/assets/img/brand/asapdb-mark.svg). Faultline uses its [site icon](https://faultline-project.github.io/website/icon.svg) with a tighter viewBox. |
| `assets/img/team/`, `assets/img/sponsors/` | Team photos and sponsor logos |
| `assets/files/` | Recruiting PDFs linked from the Join us page |
| `.github/readme/` | Screenshots used in this README only (not part of the site) |

<p align="right"><a href="#readme-top">Back to top</a></p>

## How it works

All five pages are static HTML. Keep navigation in sync across them. Use the shared publications file to update papers and their category tags. The archive supports shareable filters such as `publications.html?cat=network-telemetry`.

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
| `eprint` | Add the arXiv ID and `archivePrefix = {arXiv}` alongside a separate publication URL. A sole arXiv URL can go directly in `url`. |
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
<li><span class="news-date">July 2026</span> <span class="news-text"><a href="publications.html#r2cc">R2CC</a> to appear in NSDI '27. Congrats to the team!</span></li>
```

Keep the four featured entries in the `#updates` section of `index.html` in sync with the archive. Link each entry to its paper or an anchor in the news archive.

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

Both the homepage and News read the ordered list of public post IDs in `assets/data/linkedin.json`. To pin a post, use LinkedIn’s **Embed this post** command and copy the URN from its URL into this list. Update the corresponding `.linkedin-slot` in both HTML files with the official iframe, a descriptive frame title. The embedded posts still work if the feed is unavailable. The two additional posts are Prof. Liu’s [NSF CAREER announcement](https://www.linkedin.com/posts/zaoxing_thrilled-to-receive-a-national-science-foundation-activity-7466154199525855232-xn_Y) and [NAIC workshop announcement](https://www.linkedin.com/posts/zaoxing_sigcomm-networking-ai-activity-7447449029082415104-EYtD).

#### Optional refresh for both pages

Automatic discovery is off by default. It requires an approved application with [LinkedIn Posts API access](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api) and Prof. Liu's authorization for `r_member_social`.

Run `python3 scripts/sync_linkedin.py` on a trusted host with `LINKEDIN_ACCESS_TOKEN` and `LINKEDIN_PERSON_URN` supplied in the process environment. Use the authorized member’s URN, not the public profile URL. Set `LINKEDIN_VERSION` to a supported API version if needed. Keep credentials outside Git and the web root.

The script selects up to six eligible public posts and writes only their IDs to `assets/data/linkedin.json`. Errors leave the file intact. To refresh regularly, schedule the command on that host and publish the resulting JSON with the site. Renew authorization when required. No job or credentials are included in this branch.

### After changing CSS or JavaScript

Bump the version query on changed assets and their references to prevent stale cached files.

## Browser support

Test wide and narrow screens, keyboard focus and reduced motion. The archive uses modern browser features including `replaceChildren()` and `toSorted()`.

## Contributing

Corrections, new papers and new faces are all welcome. You don't need any tooling beyond a text editor and Python for the local preview.

1. Create a branch, or fork the repo if you aren't a member of [Froot-NetSys](https://github.com/Froot-NetSys).
2. Make your change by following the patterns in [Common tasks](#common-tasks).
3. Preview it locally ([Quick start](#quick-start)) at desktop and mobile widths.
4. If you changed CSS or JavaScript, [bump the version query](#after-changing-css-or-javascript).
5. Open a pull request with a short description and, for visual changes, a screenshot.

## Deploying

Upload the contents of this directory to the web root (`public_html`) of the hosting account. There is nothing to build; copy the files as they are. `.git/` and `.github/` don't need to be uploaded.

## License

Site code is licensed under the [Apache License 2.0](LICENSE). New portraits come from the personal websites of [Wei Wang](https://wweione.github.io/) and [Yibo Zhao](https://zhaoyboo.github.io/).

[Iribe Center UMD College Park MD](https://commons.wikimedia.org/wiki/File:Iribe_Center_UMD_College_Park_MD.jpg) by Blacktupelo is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The cropped renditions in the homepage and screenshots carry the same license.

<p align="right"><a href="#readme-top">Back to top</a></p>
