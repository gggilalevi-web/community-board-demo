# Stack

- **Static page, no build step.** Plain HTML, CSS and vanilla JavaScript (ES modules are fine, no bundler, no npm dependencies, no frameworks, no CDN scripts).
- **Hosting:** GitHub Pages, deployed from `main` (root). What is on `main` is live within ~1 min.
- **Review address:** https://gilaleviautostrada.com/community-board-demo/index.html. Gila's domain fronts the same GitHub Pages site; it is not a separate server. Use relative paths only (`assets/...`) so the page works under the `/community-board-demo/` prefix.
- **Files:**
  - `index.html` – shell and section containers (Shared)
  - `assets/css/styles.css` – tokens and base styles (Shared)
  - `assets/data.js` – all data, see `docs/erd.md` (Shared)
  - `assets/js/events.js`, `assets/js/tip.js` – calendar, tip, countdown (Feature)
  - `assets/js/members.js` – member directory (Feature)
- **Design tokens:** `--charcoal #1A1D23`, `--lime #C3EF00`, `--green #5F7D00` (text on light backgrounds), light background. RTL (`<html lang="he" dir="rtl">`), system Hebrew font stack.
- **Time:** all dates in Asia/Jerusalem. The countdown target uses an explicit offset (`+02:00`).
- **Checks:** open the page through a local static server (`python3 -m http.server`) in a headless browser at desktop and mobile widths, with no console errors. After merge, check the live URL.
- **Public repo:** everything committed is public. Fake data only.
