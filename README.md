# johannesnevels.nl

Plain static site, no build step: `index.html` (English) and `nl/index.html` (Dutch, same structure), one `styles.css`, a small `site.js` (arrow buttons on the screenshot rows), `404.html`, `robots.txt`, `sitemap.xml` and `img/`. No external fonts or trackers. Paths start with `/`, so preview it from the site root.

When you change text, change it in both languages. Update `lastmod` in `sitemap.xml` when content changes.

## Preview locally

```bash
cd ~/dev/johannesnevels.nl
python3 -m http.server 8123   # open http://localhost:8123
```

## Hosting

GitHub Pages from `main` (root), custom domain in `CNAME`. Every push to `main` goes live within a minute.
DNS at TransIP: four `A` records for `@` (185.199.108.153, .109, .110, .111) and `www` as a `CNAME` to `johannesnevels.github.io.`. Mail (Proton) is separate: leave the MX and TXT records alone.

## carrd-backup/

Everything from the old Carrd site, taken 8 Dec 2026. Kept out of git (see `.gitignore`): the raw `index.html`, all original images and `content.md` with the original copy.
