# Session: board-shell
- Lane: Shared
- Branch: s/board-shell
- Allowed scope: index.html, assets/css/styles.css, assets/data.js, handoffs/board-shell.md
- IDs: UI-1, R1, R2
- Status: in progress
<!-- Status values: in progress | waiting | done | blocked. "waiting" = questions below, reply comes via the plan branch. -->

## Waiting for
1. PR #3 ready: https://github.com/gggilalevi-web/community-board-demo/pull/3. Merge? Recommendation: yes, then check the live URL in a browser at desktop and 375px (the headless check could not run here). Open items 1–3 do not block merging.

## Log
- reply 001 received
- claimed
- PR #3 opened, waiting for merge approval
- shell, styles, data committed; static checks pass; headless browser not available on server

## What changed
- `index.html`: RTL Hebrew shell, header "נשים, אוטומציה וחדשנות", sections `#calendar`, `#tip`, `#countdown`, `#members`, each with an `h2` and an empty mount `#<id>-mount`. Loads `assets/data.js` as a module and an inline loader that `import()`s `assets/js/{events,tip,members}.js` with `.catch()`.
- `assets/css/styles.css`: tokens (`--charcoal`, `--lime`, `--green`, light bg), system Hebrew font stack, mobile-first grid (1 col → 2 cols at 720px → calendar + side column at 1024px), visible focus, classes for cards, buttons, inputs, month grid, dialog, tip, countdown, empty state. Class list is in the comment at the top of the file.
- `assets/data.js`: ES module exports `FIELDS` (5), `MEMBERS` (12, 7 cities), `EVENTS` (12, Nov 2026 – Jan 2027), `TIPS` (32, `{index, text}`), `MEETING`, plus a default export of all five. R1 = `e05` (2026-12-02 21:00, `is_real: true`, the only real event); R2 = `MEETING.starts_at` `2026-12-07T21:00:00+02:00`. Feature modules import it with `import { EVENTS } from '../data.js'`.

## Checks run
- Node: data.js imports; counts as above; one `is_real` event (R1); all `field_id`s valid; ids unique; MEETING parses to 2026-12-07 19:00Z.
- Section ids, mount ids, `lang="he" dir="rtl"` present.
- Contrast (computed): green on bg 4.57, muted text 7.4+, lime/charcoal 12.6, input border 3.25 (non-text). All AA.
- `python3 -m http.server`: index, css and data.js return 200 with correct types.

## What to test
- **Headless browser at 1280px and 375px, console clean**: not run. This server's Playwright Chromium is missing system libraries (`libatk-1.0.so.0`), and installing them is a server change I didn't make. Check by opening the page locally or the live URL after merge, with DevTools at desktop and 375px widths.
- Before events.js, tip.js and members.js exist, DevTools shows three "Failed to load resource: 404" network lines for them. They are network log entries, not script errors (the loader catches the failed imports), and they disappear once the feature sessions merge.

## Open items
1. Deviation: `docs/erd.md` says `window.BOARD_DATA = {...}`; following the prompt, data.js uses ES module exports only. Recommendation: update erd.md to say "ES module exports FIELDS, MEMBERS, EVENTS, TIPS, MEETING".
2. Deviation: seed sizes follow the prompt (12 members, 5 fields, 32 tips), not erd.md (~16 members, 5–6 fields, ~15 tips). Recommendation: update the "Seed size" line in erd.md.
3. R1 location ("אונליין") and description are my wording. The PRD gives only the date, time and title. Recommendation: confirm, or send the real location/description.

## Needs from others
- `docs/erd.md`: data format and seed sizes (open items 1–2). Planning chat / docs owner.
- Server: Playwright Chromium system libraries are missing, so sessions can't run the headless browser check. Owner (server change: take a Contabo snapshot first).
