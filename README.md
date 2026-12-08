# johannesnevels.nl

Plain static site: `index.html`, `styles.css`, `img/`, favicons. No build step, no JavaScript, no external fonts or trackers.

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
