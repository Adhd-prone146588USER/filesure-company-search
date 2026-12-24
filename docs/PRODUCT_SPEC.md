# FileSure Company Search --- Product Requirements Specification

**Version:** 1.2  
**Assignment deadline shown in source:** Sunday, 27 December 2026, 11:59 PM India time  
**Status:** Implemented; automated checks pass. Candidate submission requirements remain.

## Implementation status (verified 24 December 2026)

The product described below has been implemented as a static Next.js site and is publicly deployed at https://filesure-company-search-beta.vercel.app. The source is in https://github.com/Adhd-prone146588USER/filesure-company-search.

Automated verification on the current quality-gates PR:
- TypeScript typecheck passed.
- Unit tests: 64 passed across 3 test files.
- Playwright browser suite: 61 passed, 1 skipped, 62 total, against a production build in Chromium at laptop and phone viewport sizes.
- Public deployment smoke tests passed for page load, duplicate-name clue, former-name lookup, and company-details lookup by company number.
- npm reported 0 vulnerabilities during dependency installation.

These checks do not establish testing on a physical phone, Safari, Firefox, or with a real screen-reader user. They also do not replace the candidate's personal review or the required video and unedited AI-chat export.

### Important implementation decisions and scope clarifications

- The search engine is deterministic; it does not use an LLM or claim semantic search.
- The company number is the definitive record identity. State and incorporation year can help distinguish duplicate names but are not proof of identity.
- Duplicate-name groups are only described as separable by state/year when the relevant displayed group supports that claim. When state and year are identical, the UI says only the company number separates the records.
- Status is deliberately not used as an identity clue because it can change over time.
- The current implementation supports the available CSV fields only. It does not invent directors, filings, shareholders or financial statements.
- The actual match ranking is defined in `src/lib/search/match.ts` (`RANKING`); the implemented order should be treated as authoritative over the initial candidate ranking later in this document.
- The assignment's remaining personal submission requirements are not complete until the candidate exports the unedited AI conversations, personally verifies a genuine AI mistake and records the required video.

---

