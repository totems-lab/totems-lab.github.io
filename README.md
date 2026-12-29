# Totems Lab

Community website about telling real from fake: face anti-spoofing, deepfake detection and document forgery.

- Text and settings: `site.mjs` (research and totems), `datasets.mjs` (datasets) and `build.mjs` (home, philosophy and community pages)
- Drawings: `art.mjs`. Design and drawing animations: `static/style.css`. Spinning top: `static/top.js`. Pause button: `static/motion.js`
- Colours: the CINETONE poster for *Inception*. The five stripes on the landing page are the links to the main pages.
- **Add a dataset:** copy the example at the top of `datasets.mjs` into its topic, fill it in, and build. Its card, page, filters and counts are made for you, and the build stops with a message if something is missing.
- **Add a blog post:** add a file to `posts/`, following `WRITING.md`. The code that reads posts is in `blog.mjs`.
- `npm run preview`, then open http://127.0.0.1:4174
- `npm run build` writes the site to `docs/`. That folder is not kept in the repository.

Hosting: https://totems-lab.github.io, GitHub Pages, repository `totems-lab/totems-lab.github.io`, built and published from branch `main` by `.github/workflows/site.yml` after every change. The address comes from `account` in `site.mjs`.

Search engines: the build also writes `sitemap.xml`, `robots.txt` and a description of each page and dataset for search engines. Keep `static/google*.html`, which proves site ownership to Google Search Console. `static/preview.png` is the picture shown when a link is shared.
