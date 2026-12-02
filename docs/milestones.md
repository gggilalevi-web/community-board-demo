# Milestones

Single milestone **M1 – live demo board**, time box 25 minutes from 2.12.2026 21:12. No session history yet, so estimates are rough.

| # | Session | Lane | Scope | PRD | After | Est. |
|---|---|---|---|---|---|---|
| 1 | `board-shell` | Shared | `index.html` (replaces the "under construction" page), `assets/css/styles.css`, `assets/data.js` with all seed data, empty section containers | UI-1, R1, R2 | docs merged | S |
| 2 | `events-tip` | Feature | `assets/js/events.js`, `assets/js/tip.js` | US-1, US-3, US-4 | 1 | S |
| 3 | `members` | Feature | `assets/js/members.js` | US-2 | 1 | S |
| 4 | `acceptance` | Read-only | checks the live URL against the PRD, writes `docs/acceptance/m1.md` | all | 2, 3 | S |

Sessions 2 and 3 run in parallel; their files do not overlap.

**Fallback if time runs out:** ship 1 + 2 (calendar, tip, countdown with the real items). The directory follows in a later session.

**Done when:** the live URL shows all four parts, R1 appears on 2.12, the countdown counts to 7.12 21:00, search and the field filter work on mobile, and the console has no errors.
