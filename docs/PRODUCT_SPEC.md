# FileSure Company Search --- Product Requirements Specification

**Version:** 1.1\
**Assignment deadline shown in source:** Sunday, 27 December 2026, 11:59
PM India time\
**Status:** Implemented; automated checks pass. Candidate submission requirements remain.

## Implementation status (verified 24 December 2026)

The product below has been implemented as a static Next.js site and is publicly deployed at https://filesure-company-search-beta.vercel.app. Source: https://github.com/Adhd-prone146588USER/filesure-company-search.

Automated verification on the current quality-gates PR:
- TypeScript typecheck passed.
- Unit tests: 64 passed across 3 test files.
- Playwright browser suite: 61 passed, 1 skipped, 62 total, against a production build in Chromium at laptop and phone viewport sizes.
- Public deployment smoke tests passed for page load, duplicate-name clue, former-name lookup, and company-details lookup by company number.
- npm reported 0 vulnerabilities during dependency installation.

These checks do not establish testing on a physical phone, Safari, Firefox, or with a real screen-reader user. They do not replace the candidate's personal review or required video and unedited AI-chat export.

### Important implementation decisions and scope clarifications

- Search is deterministic; it does not use an LLM or claim semantic search.
- The company number is the definitive record identity. State and incorporation year can help distinguish duplicate names but are not proof of identity.
- Duplicate-name groups are described as separable by state/year only when the displayed group supports that claim. When state and year are identical, the UI says only the company number separates the records.
- Status is deliberately not used as an identity clue because it can change over time.
- The implementation supports available CSV fields only. It does not invent directors, filings, shareholders or financial statements.
- The actual match ranking is defined in `src/lib/search/match.ts` (`RANKING`); it is authoritative over the initial candidate ranking later in this document.
- Personal submission requirements remain: candidate must export unedited AI conversations, personally verify a genuine AI mistake and record the required video.



## 1. Product vision

Build a polished, responsive search experience over FileSure's supplied
list of 600 made-up companies. Help users find the correct
record even when they enter a misspelled name, a former name or a
company number.

**Product principle:** Find the right company. Verify its identity.
Explore its available records.

The product should feel credible enough for FileSure to ship, not like a
generic generated dashboard.

## 2. Assignment requirements (source-derived)

The assignment asks for a search page over approximately 600 made-up
companies. It must: - Find companies by name, old name or company
number, including spelling mistakes. - Show enough information to tell
similar companies apart. - Filter by state and status. - Make it clear
when nothing matches and what to try next.

The assignment evaluates: - First-use clarity and pleasantness without
instructions. - Layout, typography, spacing and colour. - Phone and
laptop experience. - Empty, incorrect and very long inputs.

Required submission: 1. Public live page that opens without sign-in. 2.
Public GitHub repository with all code pushed. 3. Full, unedited AI
conversations used for the task. The assignment says the project is not
reviewed without these. 4. Video of 10 minutes or less, with screen,
face and voice. Demonstrate the page, explain one design decision and
show at least one place AI got something wrong and how it was caught.

The assignment describes a possible next round: a 30-minute video call
where the candidate shares their screen and changes something in the
page live using AI tools while explaining the work. Evaluation includes
functionality, design, prompting and whether the candidate understands
what they built.

## 3. Dataset audit

The supplied `companies.csv` was inspected directly.

  Attribute                                    Verified value
  ------------------------------------------ ----------------
  Rows                                                    600
  Columns                                                   7
  Unique company numbers                                  600
  Distinct current names                                  424
  Records with a former name                               90
  Distinct non-empty former names                          86
  Distinct states                                          10
  Distinct statuses                                         4
  Distinct incorporation dates                            584
  Distinct paid-up capital values                         346
  Missing company numbers                                   0
  Missing current names                                     0
  Missing former names                                    510
  Former names also used as a current name                 29

Status distribution: - Active: 339 - Amalgamated: 91 - Strike Off: 85 -
Under Liquidation: 85

Incorporation date range: 5 January 1985 to 17 December 2024.

CSV columns: - `company_number` - `name` - `old_name` - `state` -
`incorporated` - `status` - `paid_up_capital_inr`

**Corrected 24 Dec 2026:** 30 records have a former name that is also a
current name; those are 29 distinct names. Reading "Pvt Ltd" as "Private
Limited" raises this to 53 records and 49 names. `tests/data.test.ts`
reproduces all four figures.

## 4. Primary users and jobs-to-be-done

Likely users include chartered accountants, lawyers and business owners,
as stated in the assignment.

Their primary job: \> "I have partial or imperfect information about a
company. Help me find the correct record and distinguish it from
similarly named entities."

Do not assume users know the registered spelling or current name.

## 5. Core user journeys

### A. Search by company number

1.  User enters a company number.
2.  System detects an identifier-like query.
3.  Exact company-number match is prioritized. A mistyped number still
    finds close numbers, always labelled as similar.
4.  User can inspect the record.

### B. Search by current name with a typo

1.  User enters an imperfect name.
2.  System normalizes the query.
3.  Current-name matching and typo tolerance identify candidates.
4.  Results are ranked and match reasons are explained.

### C. Search by former name

1.  User enters a historical name.
2.  System searches the `old_name` field.
3.  Current registered name is prominent.
4.  The matched historical name is explicitly labelled as former.

### D. Disambiguate duplicate names

1.  User searches a name shared by multiple records.
2.  All relevant records remain separate.
3.  Company number, state, status and incorporation year distinguish
    them.
4.  User can select the intended entity.

### E. Filter results

1.  User searches.
2.  User applies state and/or status filters.
3.  Results update.
4.  Active filters remain visible and can be cleared individually or
    together.

## 6. Functional requirements

### Search

-   Search current name, former name and company number.
-   Case-insensitive matching.
-   Trim and normalize whitespace.
-   Handle punctuation and common separators safely.
-   Support partial and typo-tolerant name search.
-   Preserve original values for display.
-   Never merge distinct company records.

### Ranking and explanations

Initial candidate ranking: 1. Exact company-number match. 2. Exact
current-name match. 3. Exact former-name match. 4. Strong current-name
match. 5. Strong former-name match. 6. Typo-tolerant current-name match.
7. Typo-tolerant former-name match. 8. Other relevant approximate
matches.

This is a starting hypothesis, not a fixed implementation mandate. Test
it against real examples. A clear exact former-name match should not be
buried under irrelevant fuzzy current-name matches.

Each result may show a truthful explanation such as: - Exact company
number. - Exact registered name. - Former-name match. - Partial name
match. - Approximate spelling match.

Only show an explanation that corresponds to the actual matching path.
Do not imply AI or semantic understanding if the implementation is
deterministic fuzzy search.

### Filters

-   State.
-   Status.
-   Combined filtering.
-   Visible active-filter indicators.
-   Clear individual filter and clear all.

### Result identity

Show enough information to distinguish records: - Current registered
name. - Company number. - State. - Status. -
Incorporation year (8 pairs match on name, state and status). - Former
name when relevant. - Match explanation.

### Empty, invalid and long inputs

Provide clear, actionable behavior for: - Empty query. - Whitespace-only
query. - No results. - Very long input. - Punctuation-only or otherwise
unusable query. - Filter combination yielding no results.

The assignment explicitly calls out empty, wrong and very long inputs.
Validate input length safely without arbitrary unexplained restrictions.

## 7. Product direction and signature features

Agreed direction: **Stripe × Linear × premium registry**.

All of these are selected product priorities: 1. Identity-first,
explainable search. 2. Historical-name discovery. 3. Adaptive search
experience. 4. Exceptional mobile experience. 5. Light and dark themes
with a proper switcher.

The experience should adapt to query intent: - Identifier-like query:
prioritize exact company-number lookup. - Former-name match: explain the
historical relationship. - Misspelled name: show approximate
candidates. - Broad query: show relevant ranked results. - Duplicate
names: emphasize distinguishing attributes.

Do not add unsupported company information. The dataset does not contain
directors, filings, financial statements or shareholders.

## 8. Information architecture

### Search landing state

-   FileSure branding.
-   Clear headline and short explanation.
-   Prominent search input.
-   Helpful search examples or suggestions.
-   Accurate dataset context, if useful.
-   No clutter or invented metrics.

### Results state

-   Search input remains accessible.
-   Result count.
-   State and status filters.
-   Active filter indicators.
-   Relevance ordering.
-   Result cards or desktop table.
-   Match explanation.
-   Clear empty state.

### Company details

Use an expandable row, drawer or detail panel. Display only available
fields: - Current registered name. - Company number. - Former name, if
present. - State. - Incorporation date. - Status. - Paid-up capital.

### Responsive behavior

Desktop: - Efficient table or well-structured result list. - Visible
filters where space allows.

Tablet: - Adaptive result layout and accessible filters.

Mobile: - Purpose-designed identity cards rather than a squeezed desktop
table. - Touch-friendly filters in a drawer/sheet. - Readable
identifiers. - No horizontal overflow. - Accessible detail view.

## 9. Visual design system

### Aesthetic

Premium, restrained, trustworthy and contemporary.

### Typography

Use Inter or Geist, subject to availability and rendering quality.

### Colour

-   FileSure-inspired purple accent.
-   Deep charcoal/navy text.
-   Muted neutral secondary text.
-   Warm, light surfaces.
-   Sophisticated dark surfaces.

Use the actual FileSure brand assets and website as references where
available. Do not invent official brand tokens.

### Components

-   Consistent spacing scale.
-   Restrained borders and shadows.
-   Deliberate radii.
-   Clear typography hierarchy.
-   Accessible focus states.
-   Functional, subtle motion only.

### Themes

-   Light.
-   Dark.
-   Manual theme switcher.
-   Respect system preference initially.
-   Persist the user's selection.
-   Verify contrast and states in both themes.

## 10. Suggested technical approach

Preferred options, to be evaluated against the actual environment: -
Next.js / React. - TypeScript. - Tailwind CSS. - shadcn/ui where
useful. - Lucide icons. - Fuse.js or a small custom hybrid matcher. -
GitHub. - Vercel or another free static-capable host.

The dataset is small enough that a client-side search implementation is
likely sufficient. Confirm bundle size, loading behavior and hosting
constraints before choosing.

Separate: - CSV parsing and data validation. - Data normalization. -
Query classification. - Matching. - Ranking. - Match explanation. -
Filtering. - UI components.

Do not introduce a database, authentication or backend unless a
demonstrated requirement justifies it.

## 11. Testing and acceptance criteria

At minimum, test: 1. Exact company number. 2. Exact current name. 3.
Exact former name. 4. One-character typo. 5. Multi-character or
multi-token typo. 6. Duplicate current names. 7. Former name that is
also another record's current name. 8. State filter. 9. Status filter.
10. Combined filters. 11. Empty input. 12. Whitespace-only input. 13.
Random nonsense. 14. Very long input. 15. Punctuation and suffix
variations. 16. Keyboard navigation. 17. Theme switching. 18. Mobile
layout and overflow.

Use real dataset records as fixtures. Record expected behavior for each
test.

Acceptance: - All 600 records are loaded and searchable. - Exact
company-number searches work. - Current and former names are
searchable. - Typo tolerance works and is tested. - Similar and
duplicate names are distinguishable. - State and status filters work
independently and together. - Empty, incorrect and long inputs have
considered states. - The page is clear on first use. - Phone and laptop
experiences are usable. - Light and dark themes work. - No fabricated
company data appears. - Public deployment opens without sign-in. -
Public repository contains the source. - Required AI chat history and
video are ready for submission.

## 12. Scope control

P0 --- mandatory: - Search all records. - Current name, former name and
company-number search. - Typo tolerance. - Disambiguation. - State and
status filters. - Empty, incorrect and long input states. - Responsive
page. - Public deployment and repository.

P1 --- selected product direction: - Explainable identity-first
results. - Adaptive search. - Light/dark switcher. - Excellent mobile experience. - Shareable URLs.

P2 --- only after P0/P1 are solid: - Keyboard shortcuts. - Recent
searches. - Copy company number. - Comparison or
advanced diagnostics.

Do not let optional polish delay the required submission.
