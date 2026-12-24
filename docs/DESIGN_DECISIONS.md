# FileSure --- Design Decisions

This document records the product rationale, alternatives, trade-offs
and validation plan. Update it when implementation decisions are made.
Do not record an idea as implemented until it is actually shipped.

## 1. Overall design direction

**Selected direction:** Stripe × Linear × premium corporate registry.

Borrow principles, not visual copies: - Stripe: trust, clarity, polished
information presentation. - Linear: restrained UI, spacing,
keyboard-friendly interactions. - Corporate registries: clear
identifiers, status and entity distinctions. - Search products such as
Algolia: relevance, typo tolerance and match diagnostics. - Raycast:
optional keyboard-first efficiency.

Avoid generic AI-dashboard patterns, excessive gradients, decorative
motion and dense terminal-like layouts.

## 2. Signature decision: identity-first, explainable search

### Problem

A name string is not a unique legal identity. The supplied CSV contains
600 distinct company numbers but only 424 distinct current names. Some
current names occur multiple times, and 29 distinct former-name strings
overlap with current names in the dataset.

### Decision

Design results around the legal entity, not just the matching text. Keep
records separate and expose the company number, state and status
prominently. Explain whether a result matched through its current name,
former name, company number or approximate spelling.

Where companies share a name, also say which fact differs between them.
Sections 15, 18, 20 and 21 record how this developed; 21 is current.

### Alternatives considered

-   Simple list of matching names.
-   Group duplicate names into one result.
-   Identity-first results with explicit match explanations.

### Why selected

The assignment explicitly requires users to distinguish similar
companies. Unique company numbers and contextual attributes provide
concrete disambiguation. Match explanations make ranking more
transparent.

### Trade-offs

-   Results may contain more information than a minimal search list.
-   Explanations add implementation and testing work.
-   Poorly implemented explanations could reduce trust.

### Validation

Use repeated-name records and historical/current-name overlaps from the
real CSV. Verify that each record remains distinct and each explanation
accurately describes the matching path.

## 3. Historical-name discovery

### Problem

Users may remember a company's former name rather than its current
registered name.

### Decision

Search the `old_name` field as a first-class search attribute. When it
matches, display the current name prominently and label the historical
name clearly.

### Trade-offs

A former name may also appear as another record's current name. The
search engine must preserve both candidate records and explain which
field matched.

### Validation

Test exact and fuzzy historical-name queries, including the 29
former/current-name overlaps found in the dataset.

## 4. Adaptive search

### Decision

Classify query intent where practical: - Company-number-like query. -
Current-name match. - Former-name match. - Approximate name query. -
Broad or ambiguous query.

Use classification to improve ranking and explanations, not to hide
plausible results.

### Trade-off

Over-classification can incorrectly assume intent. Keep the behavior
explainable and provide sensible fallback matching.

### Validation

Test identifiers, short names, broad names, typos, former names and
mixed queries.

## 5. Responsive result transformation

### Decision

Use a desktop table or structured list where it improves scanning. On
mobile, transform records into purpose-designed cards rather than
compressing the desktop table.

### Why

The assignment explicitly evaluates phone and laptop usability. Mobile
should preserve the task and information hierarchy, not merely shrink
the layout.

### Validation

Test at narrow phone widths, tablet widths and desktop widths. Check tap
targets, text wrapping, filters, detail views and horizontal overflow.

## 6. Light and dark themes

### Decision

Provide both themes with a visible manual switcher. Respect system
preference initially and persist a manual choice.

### Trade-off

Every component, status colour, border, focus state and empty state
needs QA in both themes.

### Validation

Check contrast, focus visibility, selected/hover/disabled states and
consistency across themes.

## 7. Search ranking

### Initial hypothesis

Exact company number \> exact current name \> exact former name \>
strong partial match \> typo-tolerant match.

This hierarchy is provisional. Actual ranking must account for query
intent, match quality and ambiguity. Do not use a rigid ordering if
tests show it produces poor results.

### Validation

Build a labelled test set from actual CSV records and manually inspect
top results for representative queries. Record ranking changes and why
they were made.

## 8. Information density

### Decision

Show the minimum information needed to distinguish records in the result
list: current name, company number, state, status and relevant match
context. Put additional available fields in a detail view.

### Trade-off

Progressive disclosure reduces clutter but can hide information users
need. Test with realistic tasks and keep key disambiguating attributes
visible.

## 9. Data integrity

### Decision

The CSV is the sole source of company facts. Display only supplied
fields or clearly labelled calculations. Do not fabricate directors,
filings, financial statements, shareholders or other unavailable
records.

### Validation

Check rendered company details against source rows and test null
former-name handling.

## 10. Decision log template

For each new major decision, append:

### \[Decision title\]

-   **Date:**
-   **Problem:**
-   **Options considered:**
-   **Decision:**
-   **Rationale:**
-   **Trade-offs:**
-   **Implementation status:** Proposed / In progress / Implemented /
    Validated
-   **Evidence or tests:**

## 11. Incorporation year on every result

-   **Date:** 24 December 2026
-   **Problem:** 8 pairs of companies share a name, state and status.
-   **Options considered:** rely on the company number; show the year; show capital.
-   **Decision:** show the incorporation year. This supersedes section 8.
-   **Rationale:** it separates all 8 pairs and is easier to compare than a 21-character number.
-   **Trade-offs:** one more item on each result.
-   **Implementation status:** Implemented and tested.
-   **Evidence or tests:** `tests/data.test.ts`.

## 12. Ranking by named rules, not a similarity score

-   **Date:** 24 December 2026
-   **Problem:** every result must say truthfully why it appeared.
-   **Options considered:** Fuse.js; a weighted score; an ordered list of rules.
-   **Decision:** an ordered list, `RANKING` in `src/lib/search/match.ts`.
-   **Rationale:** the label comes from the rule that matched, so the two cannot disagree. Moving a line changes the ranking.
-   **Trade-offs:** we maintain the matching code ourselves instead of using a library.
-   **Implementation status:** Implemented and tested.
-   **Evidence or tests:** `tests/search.test.ts`, `tests/every-company.test.ts`.

## 13. Spelling guesses only when nothing matches as typed

-   **Date:** 24 December 2026
-   **Problem:** approximate matches beside real ones look equally valid.
-   **Decision:** hide approximate matches when any proper match exists.
-   **Trade-offs:** if a typo happens to be part of another real name, the intended company is not offered.
-   **Implementation status:** Implemented and tested.

## 14. Identical names stay together

-   **Date:** 24 December 2026
-   **Decision:** within one rule and closeness, sort by name, then active companies, then newest.
-   **Rationale:** putting all active companies first in a broad search scatters near-twins, which makes them harder to compare.
-   **Implementation status:** Implemented and tested.

## 15. The register: one name, one row per company

-   **Date:** 24 December 2026
-   **Problem:** 308 of 600 companies share a name, so ordinary results repeat it and hide what differs.
-   **Options considered:** a card per company; merging duplicates; writing the name once with a row per company.
-   **Decision:** write the name once. State, year, status and number line up beside it, and each row opens its own company.
-   **Rationale:** people choosing between twins compare facts, not names.
-   **Trade-offs:** grouping applies only to neighbours with the same name and match reason, so a name can appear under two reasons.
-   **Implementation status:** Implemented and tested (`src/components/Results.tsx`).

## 16. The browser's own dialog instead of shadcn/ui

-   **Date:** 24 December 2026
-   **Decision:** use `<dialog>` for company details and phone filters.
-   **Rationale:** it handles focus, Escape and the background already, with no extra packages to explain.
-   **Trade-offs:** we style it ourselves.
-   **Implementation status:** Implemented and tested.

## 17. Left out on purpose

-   **Date:** 24 December 2026
-   **Search suggestions:** results already update on every key, so a second list would compete with them.
-   **Ranking diagnostics page:** useful to us, not to a CA or lawyer. `npm run try` covers it.

## 18. Say what tells twins apart (extends 15, our signature decision)

-   **Date:** 24 December 2026
-   **Problem:** lining facts up still leaves the comparing to the reader. In 8 pairs even name, state and status are identical.
-   **Options considered:** highlight every difference; hide shared facts, as shopping comparison tools do; find the fewest facts that separate the group and say so.
-   **Decision:** find the fewest facts, name them ("The year tells them apart"), make them bold and quieten facts the group shares. If only one of several twins is showing, offer to compare them all.
-   **Rationale:** Nielsen Norman Group and Baymard both advise stressing differences between similar options. We keep shared facts visible, because here they confirm identity.
-   **Trade-offs:** a group is judged on the companies shown, so filters can change the advice.
-   **Evidence or tests:** `tests/search.test.ts` proves the named facts separate every group of twins in the data.
-   **Implementation status:** Refined by section 21: status is no longer used, the wording states only what differs, and advice appears only when the whole group is showing.

## 19. Read places, years and statuses typed with a name

-   **Date:** 24 December 2026
-   **Problem:** "devgiri chemicals tamil nadu" found nothing, then asked for a click.
-   **Options considered:** keep the button; always look for clues; look only when the words do not fit a name.
-   **Decision:** the last one, applied straight away with a sentence saying how it was read.
-   **Rationale:** Baymard advises applying a single better search automatically and saying so.
-   **Trade-offs:** the list of cities is short and hand-written. A city is our reading, not data, so the page says so.
-   **Evidence or tests:** a test proves clues never change a search that matches a registered name.
-   **Implementation status:** Implemented and tested.

## 20. Warn when a name has had more than one owner

-   **Date:** 24 December 2026
-   **Problem:** an old document may name a company that is now called something else, while another company uses that name today.
-   **Decision:** say how many companies have the name now and how many used to, and point to the number, which survives a name change.
-   **Trade-offs:** the data has no name-change dates, so we cannot say which company a dated document means. We do not guess.
-   **Implementation status:** Implemented and tested. Wording refined by section 21.

## 21. Identity first: which facts to compare, and how sure to sound

-   **Date:** 24 December 2026
-   **Problem:** which facts best separate companies with one name, and does the page ever sound surer than the data allows?
-   **Evidence:** 132 names are shared, by 308 companies. `tests/search.test.ts` reproduces these counts.

| Facts known | Shared names fully separated, of 132 |
|---|---|
| State | 106 |
| Year | 126 |
| Status | 70 |
| State and year | 131 |
| Capital | 131 |
| Full incorporation date | 132 |

-   **Options considered:** year first, because it separates most; capital or full date, because they separate nearly all; state first; keeping status.
-   **Decision:** state if it is enough, then year, then both, otherwise only the company number. Status is still shown but no longer used to separate. This gives state for 106 names, year for 25 and number only for 1.
-   **Rationale:** a fact helps only if the person has it. The registered address, which gives the state, must appear on company letters and bills. Capital and an exact date are rarely to hand. Status changes over time, so an old document cannot confirm it, and dropping it affects one pair: two Everline Agro companies, both Gujarat 1987.
-   **How sure to sound:** the page says what differs ("Each is in a different state"), not which company is right. It gives no advice when filters hide part of a group. The name notice says that without a number, state and year only narrow it down, because companies have had to print the number only since April 2014.
-   **Both directions:** company details now also list companies that used to have this name, for people who arrive by link or number.
-   **Trade-offs:** what people know is reasoned from the law and from how each role works, not from user research. In 5 of the 25 names separated by year, two of the years are only one apart, so a half-remembered year could mislead. A move to another state or a change of company type can change a company number, although a name change alone does not.
-   **Accessibility:** every value is announced with its meaning, and each group of rows is a list named after the company. The visible design is unchanged.
-   **Implementation status:** Implemented and tested.
