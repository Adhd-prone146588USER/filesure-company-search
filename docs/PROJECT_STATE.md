# Project state

**Updated:** 24 December 2026. **Assignment deadline:** Sunday 27 December 2026, 11:59 pm IST.

## Current release

- **Public app:** https://filesure-company-search-beta.vercel.app
- **Public repository:** https://github.com/Adhd-prone146588USER/filesure-company-search
- The app is a static Next.js export; no application server or database is used.
- Automated quality workflow PR: [#1](https://github.com/Adhd-prone146588USER/filesure-company-search/pull/1). Latest run [#51580799000](https://github.com/Adhd-prone146588USER/filesure-company-search/actions/runs/51580799000) passed all three jobs on 24 December 2026.
- Demo/interview guide PR: [#2](https://github.com/Adhd-prone146588USER/filesure-company-search/pull/2). Both PRs are still open; neither has been merged.

## Architecture

- `src/lib/search`: the engine. `load` -> `normalize` -> `classify` -> `match` (rules and ranking) -> `clues` (places, years, statuses) -> `identity` (what tells twins apart) -> `explain` -> `index` (search, filters, sorting). No React.
- `src/components/CompanySearch.tsx`: the page. It passes results to `Results`, `Filters`, `Details`, `NoResults` and `StartPage`.
- `src/components/useSearchState.ts`: keeps the search, filters and open company in the URL.
- Next.js builds a static site into `out/`. There is no application server.

## Verified automated tests

Latest successful workflow run: [#51580799000](https://github.com/Adhd-prone146588USER/filesure-company-search/actions/runs/51580799000).

- **TypeScript:** `npm run typecheck` passed.
- **Unit tests:** 64 passed across 3 test files.
- **Browser tests:** 62 total; 61 passed and 1 skipped. These ran against a production build using Playwright Chromium, at laptop and phone viewport sizes.
- **Live smoke tests:** the public deployment checks passed, including initial page load, duplicate-name clue, former-name lookup, and opening company details by company number.
- Dependency installation reported 0 npm vulnerabilities in this run.

The browser suite is automated Chromium coverage, not proof of testing on physical phones or every browser.

## Not tested / not independently validated

- A physical phone.
- Safari or Firefox.
- A real person using a screen reader.
- Moderated usability with actual accountants, lawyers or business owners.
- Candidate's personal review of the live app and a genuine AI mistake they personally noticed.

## Brand

Sampled from a screenshot of filesure.in, so approximate and not official: purple `#aa5fbc`, ink `#0f1c25`.

## Remaining submission requirements

- [x] Public live page
- [x] Public repository
- [x] Automated typecheck, unit, browser and live smoke checks pass
- [x] Demo/interview walkthrough prepared in `docs/DEMO_AND_INTERVIEW_PREP.md`
- [ ] Candidate personally tests the app and completes the AI-mistake worksheet with a real, reproducible observation
- [ ] Export every AI conversation used for the assignment, complete and unedited
- [ ] Record a video of 10 minutes or less with screen, face and voice
- [ ] Review the final video and confirm it meets the assignment requirements

## Final handoff

The automated code checks are green. Remaining items require the candidate's own account export, observation and recording; they must not be fabricated or represented as complete by an agent.
