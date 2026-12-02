# Session: acceptance
- Lane: Read-only
- Branch: s/acceptance
- Allowed scope: docs/acceptance/m1.md, handoffs/acceptance.md
- IDs: M1 acceptance (US-1, US-2, US-3, US-4, R1, R2, UI-1)
- Status: waiting
<!-- Status values: in progress | waiting | done | blocked. "waiting" = questions below, reply comes via the plan branch. -->

## Waiting for
1. PR #6 ready: https://github.com/gggilalevi-web/community-board-demo/pull/6. Merge? Recommendation: yes. M1 passes on every PRD ID; the PR adds only docs/acceptance/m1.md and this handoff.

## Log
- claimed
- live URL checked in headless Chromium at 1366 px and 375 px; live files identical to main ea73523
- docs/acceptance/m1.md written; merged origin/main (already up to date)
- PR #6 opened, merge approval asked

## What changed
- New `docs/acceptance/m1.md`: pass/fail/evidence per PRD ID and per "Done when" item. **M1 accepted: every ID passes, 0 console errors.** Nothing was fixed (read-only).

## What to test
- Optional, by eye on a real phone: the page looks and scrolls right. Headless Chromium with touch emulation can't judge real-device rendering or iOS Safari.

## Open items
1. Observation, not a failure: at 375 px the calendar event chips show only "0…", so you must tap a day's chip to see which event it is. Recommendation: leave it for M1 and, if wanted, add a later Feature session for `assets/js/events.js` (a dot or a list of the month's events on mobile).
2. Tooling note: the server lacks the system libraries Chromium needs. I did not install anything system-wide: the .debs were downloaded and unpacked into the session scratchpad and loaded with `LD_LIBRARY_PATH`. Future acceptance sessions will need the same workaround, or the owner can install them (`sudo npx playwright install-deps chromium`, which is a server change: take a Contabo snapshot first).

## Needs from others
- none
