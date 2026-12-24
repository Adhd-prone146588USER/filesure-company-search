# Project state

**Updated:** 24 December 2026. **Deadline:** Sunday 27 December 2026, 11:59 pm IST.

## Now
Live at https://filesure-company-search-beta.vercel.app. Vercel redeploys on every push to `main`. It missed one push on 24 December, so check the live site after pushing; if it is old, use Redeploy in Vercel.

## Architecture
- `src/lib/search`: the engine. `load` -> `normalize` -> `classify` -> `match` (rules and ranking) -> `clues` (places, years, statuses) -> `identity` (what tells twins apart) -> `explain` -> `index` (search, filters, sorting). No React.
- `src/components/CompanySearch.tsx`: the page. It passes results to `Results`, `Filters`, `Details`, `NoResults` and `StartPage`.
- `src/components/useSearchState.ts`: keeps the search, filters and open company in the URL.
- Next.js builds a static site into `out/`. There is no server.

## Tests
- `npm test`: 61 engine tests, including misspellings of all 600 companies.
- `npm run test:browser`: 43 browser tests on laptop and phone sizes (1 skipped: arrow keys on a phone). They cover accessibility in both themes and seven screen widths.

## Not tested
Real phones, Safari, Firefox, and a person using a screen reader.

## Brand
Sampled from a screenshot of filesure.in, so approximate and not official: purple `#aa5fbc`, ink `#0f1c25`.

## Next
1. Sarvesh tries it on his phone and reports what feels wrong.
2. Code walkthrough and live-change practice.

## Submission
- [x] Live page
- [x] Public repository with all code
- [ ] Every AI chat, unedited
- [ ] Recorded video, 10 minutes or less (separate from the later live call)
