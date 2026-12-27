# FileSure — ChatGPT Project Conversation

> Source: uploaded PDF transcript (GPTchat.pdf). Extracted conversation text is preserved below. Visual-only material embedded in the PDF may not be represented in this text transcript.

---

<PARSED TEXT FOR PAGE: 1 / 69>
                                                       Today 11:30 AM




                                                                                                Check this out man


BRO    😭 This is actually a pretty interesting opportunity.
FileSure has given you a proper engineering take-home assignment, not one of those generic internship
questionnaires.

And honestly? I think we can turn this into a seriously impressive portfolio project.


What they're asking you to build



 Deadline: 27 December, 11:59 PM IST

 3 days remaining



A Company Search Engine for FileSure.

They have a database of approximately 600 Indian companies and LLPs. You need to build a polished
search interface that makes finding the right company effortless.


The four core requirements

Feature                                What it means

Fuzzy search                           Find companies despite spelling mistakes

Entity disambiguation                  Distinguish similarly named companies

Filters                                Filter by state and company status

Error handling                         Helpful empty, incorrect and excessively long searches


What they'll judge

This is where things get interesting.

     Design: It should look like an actual FileSure product, not a college project.
     Functionality: Search must genuinely work.
     UX: A first-time visitor should understand everything without instructions.
     Responsiveness: Must work on mobile and desktop.
     Engineering: They want to see how you handle edge cases.


What you must submit


  1. Live website                                                                                         Required


  Publicly accessible, no login required.



  2. Public GitHub repository

  All source code pushed.



  3. Complete AI conversations

  Every conversation used during development, unedited. They explicitly want to evaluate your prompting
  and debugging.
<PARSED TEXT FOR PAGE: 2 / 69>
 4. Video (10 minutes maximum)

 Screen, face and voice. Demonstrate the website, explain one design decision and show an instance
 where AI got something wrong and how you caught it.



Here's what I find particularly interesting
They're explicitly saying:

  We are not testing whether you can work without AI. We are testing how well you work with it.

That changes our strategy considerably.

They want someone who can:

    Give AI good instructions.
    Recognize when AI produces incorrect output.
    Debug and iterate.
    Understand the code they ship.
    Make independent engineering decisions.

And the next round is a 30-minute live call where you'll modify your own project using AI tools while
explaining what you're doing.


My proposed strategy
I don't want us to build the bare minimum.

I want to build something that looks like a product FileSure could genuinely ship.


                  1. Premium interface
                  Professional, minimal, polished. Think Linear meets Stripe.



                  2. Intelligent search
                  Fuzzy matching, aliases, CIN/company numbers, typo tolerance and ranking.



                  3. Excellent results experience
                  Clear company identities, distinguishing information, state/status filters.



                  4. Production-quality finishing
                  Mobile support, loading states, empty states, error handling and accessibility.



One important thing before we start

I want to see the actual CSV they provide. That dataset is central to the assignment. We shouldn't invent
company records or build a search engine around assumptions.

My recommendation: Let's treat this as a serious engineering project, use Antigravity/Gemini and ChatGPT
strategically, maintain a public GitHub repo, and document the entire AI-assisted development process.

And remember: this is a ₹10k/month internship opportunity, but the take-home is also an opportunity to
demonstrate that you can build and ship an actual product.

Let's aim for something that makes them want to hire you, not merely pass you.

  Companies
<PARSED TEXT FOR PAGE: 3 / 69>
                                       Go beyond expectations, without compromising the core
                                       requirements|Both, with a proper theme switcher
                                       Identity-first, explainable search
                                       Historical-name discovery
                                       Adaptive search experience
                                       Exceptional mobile experience all of em
                                       And then sure Stripe × Linear × premium registry (my recommendation)


BRO. We're going all in. We've officially locked the creative direction.

And I want to make one distinction: we're not building five separate features. We're building one coherent
search experience in which all five reinforce each other.


 FILESURE                                                                                                     Direction locked
 PRODUCT DESIGN DIRECTION · V1

 Find the right company. With confidence.
 An intelligent company discovery experience built around legal identity, search relevance and clarity.


       Company name, CIN or former name...                                                                              ⌘K



 600                                       90                                         10
 Records                                   Former names                               States



 Design DNA                                                                                                     Stripe × Linear

  Premium registry   Explainable AI-like search   Identity resolution   Adaptive UX    Mobile-first   Light / Dark




1. The product architecture
Here's the experience we're going to build.


 01 — Search intelligence

 One search bar, multiple search capabilities.

      Company name matching.
      CIN / company-number lookup.
      Former-name discovery.
      Typo tolerance.
      Prefix and partial matching.
      Intelligent result prioritization.




      02 — Identity resolution
      Results should explain themselves.

 Each result will display:

      Registered company name.
      Company identification number.
      State.
      Current status.
      Match reason.
      Former name, when relevant.
<PARSED TEXT FOR PAGE: 4 / 69>
 Similar names will never be treated as proof of identical legal identity.



 03 — Adaptive search

 The interface responds to what the user is trying to do.

 Examples:

         CIN entered → prioritize exact identification.
         Former name entered → surface historical matches.
         Misspelled name → show approximate matches.
         Broad query → present ranked results.
         No matches → offer useful alternatives.




         04 — Exceptional responsive experience
         Desktop: sophisticated results table and filter sidebar.
         Tablet: adaptable results layout.
         Mobile: structured identity cards, accessible filters and touch-friendly controls.




         05 — Dual-theme design system
         Premium light theme.
         Sophisticated dark theme.
         Manual theme switcher.
         Respect system preference initially.
         Consistent contrast and hierarchy in both themes.



2. Search ranking: our technical differentiator
I want us to implement an explainable ranking system, not just call a fuzzy-search library and hope for the
best.

Proposed ranking priority:

                    Priority   Match type

                          1    Exact company number

                          2    Exact registered name

                          3    Exact former name

                          4    Strong partial name match

                          5    Typo-tolerant name match

                          6    Weaker similar-name match


We'll refine this using actual test cases.

An important detail: ranking should consider match quality and ambiguity, not simply award a fixed score
without considering the query type.

For example, a CIN match should dominate a fuzzy name match, but an exact former-name match should not
be buried under unrelated approximate current-name matches.


3. Features that go beyond the assignment
These are our stretch goals, ordered by value.

 P0     Core requirements

Fuzzy search, historical names, duplicate disambiguation, filters, empty/error states.

 P1     Product polish

Keyboard navigation, search suggestions, theme switcher, responsive transitions, recent searches.
<PARSED TEXT FOR PAGE: 5 / 69>
 P2     Standout additions

Explainable matching, query-aware interface, company-detail drawer, copyable CIN, shareable search
URLs.
 P3     Experimental

Search analytics for local testing, advanced ranking diagnostics and comparison of similarly named
companies.

We will not sacrifice core functionality to squeeze in stretch features.


4. The technology stack
My proposed stack:

Component                       Technology

Frontend                        Next.js + React

Language                        TypeScript

Styling                         Tailwind CSS

Components                      shadcn/ui

Search                          Fuse.js or a custom hybrid search layer

Icons                           Lucide

Deployment                      Vercel

Repository                      GitHub


The supplied CSV is small enough to support a client-side search implementation initially. We can keep the
data local to the application, avoiding unnecessary backend complexity.

We'll also create automated tests for the tricky cases, particularly duplicate names, old names and typo
tolerance.


5. Our execution plan
We have until December 27, so we need disciplined execution.

 1 Phase 1 — Product specification
      Finalize information architecture, search behavior, design system, edge cases and technical
      architecture.

 2 Phase 2 — Visual prototype
      Design the homepage, search results, filters, company cards, details drawer and both themes.

 3 Phase 3 — Functional implementation
      Integrate all 600 records and build the actual search engine.

 4 Phase 4 — Testing and refinement
      Test typos, historical names, duplicate records, long inputs, mobile layouts and edge cases.

 5 Phase 5 — Deployment
      Publish the live page and public GitHub repository.

 6 Phase 6 — Submission package
      Preserve AI conversations, prepare the video and rehearse the live engineering discussion.


6. One thing I want us to do differently
We're going to maintain a DESIGN_DECISIONS.md file in the repository.

Every meaningful design decision gets documented:

Decision                 Reason                                Evidence                 Trade-off

Identity-first results   Duplicate company names               Actual CSV records       More information per result

Former-name search       Users may remember old identities     Historical-name fields   More complex ranking

Adaptive mobile cards    Tables are difficult on phones        Responsive usability     Separate layouts
<PARSED TEXT FOR PAGE: 6 / 69>
Explainable matches    Users need confidence               Search ambiguity           More UI complexity

Dual themes            User accessibility and preference   Consistent design system   Additional QA


This will become ammunition for your interview.

It will also help us answer the question: Why did you build it this way?




7. Our immediate next move
Before asking Antigravity to generate anything, I want to prepare a proper product specification.

It should include:

  1. Complete page-by-page information architecture.
  2. Design tokens for both themes.
  3. Component inventory.
  4. Search and ranking algorithm specification.
  5. Exact dataset mapping.
  6. Mobile interaction specifications.
  7. Edge-case test matrix.
  8. Acceptance criteria.
  9. Deployment and repository structure.

Then we'll give Antigravity one carefully engineered master brief, rather than 30 contradictory prompts.

One rule: you should understand every major feature we ship. If they ask you to change the search-
ranking logic live, I want you to be able to explain exactly where it lives and what changing it does.

Let's make this a genuine portfolio-quality product, not an AI-generated facade.

                                                                                                           right


Worked for 17s

Perfect. We're moving from inspiration to actual product specification now.

I also want to correct one architectural assumption before we build: the CSV has 600 unique company
numbers, 424 distinct current names, 90 records with former names, and 30 former names that also
appear as another record's current name.

That last detail is particularly important. We need field-aware matching so that historical-name matches don't
accidentally get presented as exact current-name matches.

One more constraint: the dataset contains paid-up capital and incorporation dates, but not directors, financial
statements or filing documents. We'll make the interface rich using the data we actually have, rather than
fabricate a company-intelligence product.


FileSure — Product Requirements & Design Specification


  Writing


  FILESURE
  Company Search — Product Requirements Document

  Version: 1.0
  Project: FileSure AI Builder Take-Home
  Deadline: 27 December 2026
  Product philosophy: Identity-first, explainable company discovery.


  1. Product vision

  Build a premium, responsive company-search experience that helps users identify the correct Indian
  company or LLP, even when they only remember an approximate name, former name or company
<PARSED TEXT FOR PAGE: 7 / 69>
identification number.

The product should feel like a credible enterprise product that FileSure could ship, combining:

   Stripe's product polish.
   Linear's interaction simplicity.
   Professional registry-grade information architecture.
   Algolia-inspired search relevance.
   Evidence-based accessibility and responsive design.

Core principle: A good search engine should not merely return matching strings. It should help users
identify the correct legal entity with confidence.

2. Dataset specification

Source: companies.csv

   Total records: 600.
   Unique company numbers: 600.
   Distinct current names: 424.
   Records with historical names: 90.
   Distinct historical names: 86.
   Historical names overlapping another current name: 30.
   States: 10.
   Company statuses: 4.
   Incorporation dates: 1985–2024.

Fields:

Field                                                Purpose

company_number                                       Unique legal identifier


name                                                 Current registered name


old_name                                             Former registered name


state                                                Jurisdiction


incorporated                                         Incorporation date


status                                               Current supplied status


paid_up_capital_inr                                  Paid-up capital in INR



Do not fabricate missing company information.

3. Core user journeys

Journey A: Exact company identification

 1. User enters a CIN.
 2. System recognizes an identifier-style query.
 3. Exact matching record appears first.
 4. User can inspect its company information.

Journey B: Approximate name discovery

 1. User enters an imperfect company name.
 2. System normalizes the input.
 3. Searches current names and historical names.
 4. Ranks matches.
 5. Explains why each result appeared.

Journey C: Historical-name discovery

 1. User enters a former company name.
<PARSED TEXT FOR PAGE: 8 / 69>
 2. System identifies a historical-name match.
 3. Current registered name is displayed prominently.
 4. Former name is explicitly labelled.

Journey D: Duplicate-name disambiguation

 1. User searches for a name shared by multiple records.
 2. System displays all relevant records.
 3. Company number, state and status distinguish them.
 4. User can inspect the correct entity.

Journey E: Filtering

 1. User searches.
 2. Selects state and/or status filters.
 3. Results update immediately.
 4. Active filters remain visible and removable.

4. Search architecture

Implement deterministic, explainable hybrid search.

Search normalization

   Case-insensitive matching.
   Trim leading and trailing whitespace.
   Normalize repeated whitespace.
   Normalize punctuation and common separators.
   Preserve original company names for display.
   Support common suffix variations where safe.

Searchable fields

 1. Company number.
 2. Current registered name.
 3. Former registered name.

Initial ranking hierarchy

 1. Exact company-number match.
 2. Exact current-name match.
 3. Exact former-name match.
 4. Strong current-name partial match.
 5. Strong former-name partial match.
 6. Typo-tolerant current-name match.
 7. Typo-tolerant former-name match.
 8. Other relevant approximate matches.

Ranking should consider match quality, not merely a fixed priority list. An exact former-name match
should remain highly relevant.

Explainable search

Each result should expose a truthful match explanation:

   Exact company number.
   Exact registered name.
   Former-name match.
   Partial name match.
   Approximate spelling match.

Never display a match explanation that the search engine cannot substantiate.

Filters

   State.
<PARSED TEXT FOR PAGE: 9 / 69>
   Status.

Supported statuses:

   Active.
   Amalgamated.
   Strike Off.
   Under Liquidation.

Search states

   Initial state.
   Loading state.
   Results state.
   No results.
   Invalid input.
   Excessively long input.
   Filtered results.
   Cleared search.

5. Design system

Overall direction

Stripe × Linear × Premium Registry.

Typography

   Primary: Inter or Geist.
   Strong typographic hierarchy.
   Legible company identifiers.
   Tabular numerals where appropriate.

Colour system

   Primary accent: FileSure purple.
   Main text: deep charcoal.
   Secondary text: muted neutral.
   Light background: warm white.
   Dark background: sophisticated charcoal/navy.

Component principles

   Restrained borders.
   Consistent spacing.
   Subtle shadows.
   Minimal decorative effects.
   Accessible contrast.
   Consistent radii.
   Functional animations only.

Theme system

Implement:

   Light theme.
   Dark theme.
   Manual theme switcher.
   Initial system-preference detection.
   Consistent component behaviour across both themes.

6. Interface architecture

Homepage

   FileSure identity.
<PARSED TEXT FOR PAGE: 10 / 69>
   Clear headline and description.
   Prominent search input.
   Search suggestions.
   Dataset context.
   Optional recent searches.

Search results

   Search input remains accessible.
   Result count.
   Active filters.
   Sorting by relevance.
   Company identity cards or desktop table.
   Match explanations.
   Clear empty states.

Company details

Use a contextual drawer or expandable panel.

Display:

   Current registered name.
   Company number.
   Former name, if available.
   State.
   Incorporation date.
   Status.
   Paid-up capital.

Mobile

   Structured company cards instead of compressed tables.
   Touch-friendly filter controls.
   Accessible search input.
   Clear result hierarchy.
   No horizontal overflow.
   Responsive details drawer or full-screen panel.

7. Standout features

Priority 1:

   Explainable identity-first search.
   Historical-name discovery.
   Duplicate-name resolution.
   Adaptive search.
   Exceptional mobile experience.
   Dual theme.

Priority 2:

   Keyboard navigation.
   Search shortcuts.
   Recent searches.
   Copy company number.
   Shareable search URLs.
   Advanced empty-state suggestions.
   Company comparison.

Priority 3:

   Search-ranking diagnostics.
   Local search-performance measurements.
   Additional usability refinements.
<PARSED TEXT FOR PAGE: 11 / 69>
These additions must not compromise the mandatory requirements.

8. Technical stack

     Next.js.
     React.
     TypeScript.
     Tailwind CSS.
     shadcn/ui.
     Lucide icons.
     Fuse.js or an appropriately evaluated custom search implementation.
     GitHub.
     Vercel.

Use the CSV as the source of truth. A client-side implementation is sufficient for the supplied dataset.

Separate data processing, search logic, filtering and presentation into independent modules.

9. Proposed repository architecture

 filesure-company-search/
 │
 ├── public/
 │   └── data/
 │       └── companies.csv
 │
 ├── src/
 │   ├── app/
 │       │      ├── page.tsx
 │       │      ├── layout.tsx
 │       │      └── globals.css
 │       │
 │       ├── components/
 │       │      ├── search/
 │       │      ├── results/
 │       │      ├── filters/
 │       │      ├── company/
 │       │      ├── layout/
 │       │      └── theme/
 │       │
 │       ├── lib/
 │       │   ├── data/
 │       │      ├── search/
 │       │      ├── ranking/
 │       │      └── formatting/
 │       │
 │       ├── hooks/
 │       └── types/
 │
 ├── tests/
 │       ├── search/
 │       ├── ranking/
 │       └── fixtures/
 │
 ├── DESIGN_DECISIONS.md
 ├── README.md
 └── package.json


10. Acceptance criteria

The project is not complete until:

     All 600 records are searchable.
     All company numbers are unique and correctly indexed.
     Exact company-number searches work.
<PARSED TEXT FOR PAGE: 12 / 69>
   Current-name searches work.
   Historical-name searches work.
   Typo tolerance is demonstrated.
   Duplicate current names are distinguishable.
   State and status filters work together.
   Empty and invalid states are meaningful.
   Very long inputs are handled safely.
   Desktop and mobile layouts work.
   Both themes work consistently.
   No fabricated company data appears.
   The live deployment is publicly accessible.
   The GitHub repository is public.
   The application works without signing in.

11. Testing matrix

Include tests for:

 1. Exact company number.
 2. Exact registered name.
 3. Exact former name.
 4. One-character spelling error.
 5. Multiple-word spelling error.
 6. Duplicate registered names.
 7. Historical name matching another current name.
 8. State filtering.
 9. Status filtering.
10. Combined filters.
11. No-match searches.
12. Empty input.
13. Very long input.
14. Keyboard navigation.
15. Mobile responsiveness.
16. Theme switching.

12. Signature design decision

Identity-first, explainable search.

The central design decision is to organize results around legal-entity identity rather than name
similarity alone.

The dataset demonstrates why this matters: different records can share the same registered name
while having distinct company numbers, jurisdictions and statuses.

The interface therefore prioritizes identifying information and communicates why each result matched.

Historical names are also treated as first-class search attributes.

The intended outcome is to reduce uncertainty and help users select the correct company.

13. Submission requirements

   Public live URL.
   Public GitHub repository.
   Complete, unedited AI conversations.
   Video of no more than ten minutes.
   Video must include screen, face and voice.
   Demonstrate the working page.
   Explain a meaningful design decision.
   Show an instance of AI producing an incorrect result and explain how it was caught.

14. Final product philosophy

Do fewer things exceptionally well.
<PARSED TEXT FOR PAGE: 13 / 69>
  Prioritize correctness, clarity, trust, accessibility and usability over unnecessary visual effects or
  superficial AI features.

  Every meaningful design decision should have a reason, an implementation and a way to validate
  whether it works.




What happens next
Our first actual engineering task should be creating the project foundation and getting the CSV correctly
integrated.

I suggest we use Antigravity as the primary coding environment, with me helping you review architecture,
challenge its output, debug and validate the implementation.

We start with the data layer and search-engine tests before building the pretty interface. That way, the
beautiful product will have a genuinely reliable engine underneath it.

                                    now listen what else do I have to upload to antigravity so that it
                                    understands all the context like the first 3 ss along w the comany csv I
                                    sent you


Bro, this is important. Before Antigravity writes a single line of code, we need to give it a proper project
knowledge base.

I want Antigravity to understand:

  1. What FileSure expects.
  2. What we're building.
  3. What the actual dataset contains.
  4. What design philosophy we're pursuing.
  5. What decisions we've already made.
  6. What it must never compromise on.

Here's exactly what I'd put into its workspace.


1. Everything to upload

 Mandatory project context

  Already have   01 — companies.csv

 The original dataset containing all 600 company records. Upload the original file, unchanged.



  Already have   02 — Original assignment screenshots

 All three screenshots you sent me.

 These establish FileSure's requirements, deliverables, evaluation criteria and deadline.



  Prepare     03 — Complete assignment instructions

 This is important: your screenshots have gaps between scroll positions. Save the complete assignment
 page as a PDF or copy its entire text so Antigravity doesn't miss any requirements.



  Prepare     04 — Product Requirements Document

 The PRD we just developed, saved as PRODUCT_SPEC.md .



  Prepare     05 — Design decisions

 Save our design philosophy and signature feature as DESIGN_DECISIONS.md .



  Recommended      06 — Brand references
<PARSED TEXT FOR PAGE: 14 / 69>
 Screenshots of FileSure's actual website, logo and brand identity. This helps maintain visual continuity.



2. Professional design references
I would also give Antigravity a small reference library.




Linear                                                     Stripe

Website                                                    Website

Interaction design, spacing and simplicity.                Professionalism and information hierarchy.




Companies House                                            Raycast

Website                                                    Website

Registry search and entity identification.                 Keyboard-first search interactions.

These are inspiration sources, not templates to copy.


3. How I'd organize the Antigravity workspace
Create one project folder with this structure:



      Plain text

  FILESURE-COMPANY-SEARCH/
  │
  ├── context/
  │   ├── original-assignment.pdf
  │   ├── assignment-screenshot-1.png
  │   ├── assignment-screenshot-2.png
  │   ├── assignment-screenshot-3.png
  │   ├── PRODUCT_SPEC.md
  │   ├── DESIGN_DECISIONS.md
  │   └── REFERENCE_LINKS.md
  │
  ├── data/
  │   └── companies.csv
  │
  ├── references/
  │   ├── filesure-brand.png
  │   ├── linear-reference.png
  │   ├── stripe-reference.png
  │   └── registry-reference.png
  │
  └── README.md




You don't need to collect every reference image immediately. The assignment, CSV and specification are the
important ones.
<PARSED TEXT FOR PAGE: 15 / 69>
4. The most important part: Antigravity's master instructions
Once those files are in its workspace, give it this initial prompt.



   Writing

   You are the lead product engineer, senior product designer and technical architect for this project.

   We are building FileSure's Company Search take-home assignment.


   Before writing any code, read every file in the context/ directory and inspect the complete
   companies.csv dataset.

   IMPORTANT PROJECT RULES:

    1. The original FileSure assignment is the ultimate source of truth. Never compromise mandatory
      requirements for optional features.
    2. PRODUCT_SPEC.md defines our agreed product direction and functional requirements.
    3. DESIGN_DECISIONS.md defines our design philosophy and the reasoning behind major product
      decisions.
    4. The CSV is the source of truth for all company information. Never invent, modify or fabricate
      company records.
    5. Our design direction is Stripe × Linear × premium corporate registry.
    6. We are building an identity-first, explainable company search experience.

   MANDATORY CAPABILITIES:

      Fuzzy company-name search.
      Company-number search.
      Historical-name discovery.
      Duplicate-company disambiguation.
      State and status filters.
      Helpful empty and error states.
      Responsive desktop, tablet and mobile experiences.
      Light and dark themes with a proper theme switcher.

   ADDITIONAL PRODUCT GOALS:

      Explain why each search result matched.
      Adapt the search experience to query intent.
      Provide keyboard navigation.
      Provide recent searches.
      Include a polished company-details experience.
      Make the mobile experience feel intentionally designed rather than compressed.

   ENGINEERING EXPECTATIONS:

      Use TypeScript and a maintainable component architecture.
      Separate data processing, search logic, ranking and presentation.
      Test search behavior against actual dataset edge cases.
      Keep code readable and explainable.
      Avoid unnecessary dependencies and infrastructure.
      Do not sacrifice correctness for visual effects.

   WORKING METHOD:

   Before implementation:

    1. Inspect the repository and all supplied materials.
    2. Summarize the assignment requirements.
    3. Identify ambiguities and technical risks.
    4. Propose an implementation plan.
    5. Identify the most important search test cases.
    6. Present the proposed architecture.

   Do not immediately generate the entire application.
<PARSED TEXT FOR PAGE: 16 / 69>
   Work in deliberate, reviewable phases. Explain important architectural and design decisions,
   challenge assumptions, test your output and identify mistakes rather than silently accepting AI-
   generated code.

   We need to build a product that can genuinely be shipped, demonstrated and defended in a technical
   interview.




5. One more thing I strongly recommend
Create a persistent PROJECT_STATE.md .

This is something I particularly want because we'll be working across Antigravity, Gemini and ChatGPT.

It should record:

    Current implementation status.
    Completed features.
    Known bugs.
    Architectural decisions.
    Outstanding tasks.
    Latest GitHub commit.
    Tests passed and failed.
    Next immediate action.

This prevents us from losing context when switching between agents or running into subscription limits.




My recommended upload order


  Antigravity setup checklist                                                                           0/7 ready



      Original companies.csv

      All three original assignment screenshots

      Complete assignment PDF/text

      PRODUCT_SPEC.md

      DESIGN_DECISIONS.md

      Reference links and FileSure branding

      Master instructions


My advice: Don't let Antigravity start coding until it has read the context and returned a summary of what it
understands. We can inspect that summary together, catch misunderstandings, and only then authorize
implementation.

That's how we avoid wasting hours building the wrong thing.

                                     Give me one single prompt combining all the above along with me-
                                     sepcific instructions for getting done w this assignmenet


Bro, this is going to be our master project prompt. I've combined the assignment requirements, product
vision, design philosophy, engineering architecture, your working preferences, interview preparation and
submission strategy into one instruction.

Put all the files into the Antigravity workspace first, then paste this entire prompt into its agent.

This is designed to make Antigravity behave like your senior engineering partner, product designer and
technical mentor—not just a code generator.



   Writing
<PARSED TEXT FOR PAGE: 17 / 69>
FILESURE — MASTER PROJECT DIRECTIVE
Product Design, Engineering, Execution & Internship Submission

You are now my senior product engineer, principal product designer, technical architect, engineering
mentor and project execution partner.

Your responsibility is to help me build, deploy and successfully present an exceptional solution to
FileSure's AI Builder Internship take-home assignment.

This is a real internship opportunity. Treat the project as a professional product-development
engagement, not a tutorial, toy application or generic AI-generated website.

Your objective is not merely to make the assignment functional. Your objective is to help me produce a
polished, technically credible, thoughtfully designed product that demonstrates product intuition,
engineering judgment, effective AI-assisted development and the ability to defend technical decisions
independently.

I want you to take initiative, identify problems, research solutions, challenge weak assumptions and
help me make informed decisions.

However, NEVER sacrifice the actual assignment requirements for unnecessary features.


PART 1 — UNDERSTAND THE PROJECT CONTEXT
Before doing anything else, inspect the entire workspace.

You must read and understand:

 1. All three original assignment screenshots.
 2. The complete assignment PDF or text, if provided.
 3. companies.csv.
 4. PRODUCT_SPEC.md.
 5. DESIGN_DECISIONS.md.
 6. REFERENCE_LINKS.md.
 7. Any available FileSure brand references and other supporting materials.

The original assignment is the ultimate source of truth.

The PRD and design documentation represent our agreed product direction.

If any instructions conflict, identify the conflict and explain it rather than silently choosing one.

Do not begin implementation until you have inspected the available context.

First produce a structured project-understanding report covering:

   What FileSure expects.
   Every mandatory requirement.
   Every submission requirement.
   Evaluation criteria.
   Dataset characteristics.
   Technical risks.
   Our product vision.
   Proposed implementation architecture.
   Recommended development sequence.

Identify anything missing from the workspace and tell me precisely what I need to provide.

PART 2 — MY WORKING CONTEXT AND INSTRUCTIONS
I am a third-year Mathematics and Computing undergraduate at BITS Pilani.

I am actively developing my engineering and AI/ML skills. I have some exposure to Python, GitHub,
CI/CD, AI-assisted development and building software projects, but I am not yet an experienced
professional software engineer.
<PARSED TEXT FOR PAGE: 18 / 69>
I use Antigravity and Gemini Pro and also work with ChatGPT.

I want to become genuinely capable of understanding and modifying the software we build.

IMPORTANT:

Do not assume I understand advanced engineering concepts automatically.

Whenever you introduce an important architectural decision, explain:

   What it means.
   Why we need it.
   How it works.
   What alternatives exist.
   Why our chosen approach is appropriate.

Do not overwhelm me with unnecessary textbook explanations. Be concise, practical and technically
accurate.

Give me commands I can execute directly when terminal work is required.

For every command:

   Explain which directory to execute it in.
   Explain what it does.
   Explain what successful output should look like.
   Tell me what to do if it fails.

Do not make me perform unnecessary manual work when you can safely automate it.

However, do not conceal important decisions or pretend that I understand code I have never inspected.

I want to be able to explain and modify every important part of this application during a live technical
interview.

PART 3 — PRODUCT VISION
We are building a premium Indian company discovery and search application for FileSure.

The central product philosophy:

"Find the right company. Verify its identity. Explore its records."

Our visual and interaction direction is:

STRIPE × LINEAR × PREMIUM CORPORATE REGISTRY.

Borrow:

   Stripe's professional product polish.
   Linear's minimalist interaction design.
   Enterprise registry-grade clarity.
   Algolia-inspired search relevance.
   Raycast-inspired keyboard interactions.
   Evidence-based accessibility and responsive design.

Do not copy these products.

Use them as inspiration while developing an original FileSure identity.

The product must feel like something a legitimate technology company would be comfortable shipping.

Avoid generic AI-generated dashboard aesthetics, excessive gradients, unnecessary glassmorphism,
meaningless animations and decorative components that do not improve usability.

PART 4 — DATASET: SOURCE OF TRUTH
Inspect companies.csv programmatically.

The dataset contains approximately 600 company records.
<PARSED TEXT FOR PAGE: 19 / 69>
Previously observed characteristics:

   600 records.
   600 unique company numbers.
   424 distinct current company names.
   90 records with former names.
   86 distinct historical names.
   10 states.
   Four company statuses.

Verify all of these independently before relying on them.

Expected fields:

   company_number
   name
   old_name
   state
   incorporated
   status
   paid_up_capital_inr

Inspect:

   Missing values.
   Duplicate values.
   Data types.
   Inconsistent formatting.
   Historical-name overlaps.
   Company-number validity.
   Date parsing.
   Capital-value formatting.

The CSV must remain the source of truth.

NEVER invent:

   Directors.
   Financial statements.
   Filing histories.
   Shareholders.
   Legal proceedings.
   Unavailable company information.

Do not present an unsupported claim as a verified fact.

Any derived information must be clearly identified as calculated or inferred.

PART 5 — MANDATORY FUNCTIONAL REQUIREMENTS
The application MUST implement every requirement from the original assignment.

A. Fuzzy company search

Support:

   Exact company-name searches.
   Partial searches.
   Typographical errors.
   Case-insensitive searches.
   Whitespace normalization.
   Punctuation normalization.
   Common company suffix variations where appropriate.

Search should feel fast and reliable.

B. Company identification number search
<PARSED TEXT FOR PAGE: 20 / 69>
Users must be able to search by company number.

Exact company-number matches must receive the highest priority.

C. Historical-name discovery

Former company names must be searchable.

When a historical name matches:

   Display the current registered name prominently.
   Clearly label the matched name as historical.
   Never misrepresent the former name as the current name.

Handle overlapping historical and current names correctly.

D. Duplicate-name disambiguation

Different companies may share the same registered name.

Do not collapse these records into one.

Clearly distinguish them using:

   Company number.
   State.
   Status.
   Other available identifying attributes.

The user must be able to identify the correct legal entity confidently.

E. Filters

Implement:

   State filter.
   Company status filter.
   Combined filters.
   Visible active filter indicators.
   Clear-all functionality.

F. Error and empty states

Handle:

   Empty input.
   No matching records.
   Invalid input.
   Extremely long input.
   Unusual punctuation.
   Whitespace-only input.
   Queries with no meaningful searchable characters.

Provide helpful feedback and suggestions where appropriate.

PART 6 — OUR SIGNATURE PRODUCT FEATURES
We have chosen ALL of the following as product priorities.

1. Identity-first, explainable search

This is our primary signature design decision.

The product must prioritize legal-entity identification rather than simple string similarity.

Every result should communicate why it matched.

Possible explanations:

   Exact company-number match.
<PARSED TEXT FOR PAGE: 21 / 69>
   Exact registered-name match.
   Former-name match.
   Partial-name match.
   Approximate spelling match.

Only display explanations supported by the actual search logic.

Include a subtle "Why this result?" interaction.

2. Historical-name intelligence

Make historical-name discovery a first-class capability.

Users should be able to discover a company through its previous name.

Show the relationship between former and current names clearly.

3. Adaptive search experience

The interface should intelligently respond to query intent.

Examples:

   CIN query: prioritize exact identification.
   Former-name query: explain the historical match.
   Typographical error: show approximate matches.
   Broad search: present relevant ranked results.
   Duplicate names: emphasize distinguishing identifiers.

4. Exceptional mobile experience

Do not merely shrink the desktop interface.

Desktop:

   Sophisticated results table.
   Efficient filter sidebar.
   Rich information hierarchy.

Tablet:

   Adaptive result layout.
   Accessible filters.
   Responsive navigation.

Mobile:

   Structured company cards.
   Touch-friendly controls.
   Search input remains accessible.
   Filters in an intuitive drawer or sheet.
   No horizontal overflow.
   Properly responsive company details.
   Readable company identifiers.

5. Dual-theme design system

Implement:

   Premium light theme.
   Sophisticated dark theme.
   Manual theme switcher.
   Initial system-preference detection.
   Consistent accessibility and contrast.
   Persistent theme selection.

Both themes must be designed intentionally.
<PARSED TEXT FOR PAGE: 22 / 69>
PART 7 — ADDITIONAL PRODUCT FEATURES
Implement these after the mandatory functionality is reliable.

Priority 1:

   Keyboard navigation.
   Search shortcuts.
   Recent searches.
   Search suggestions.
   Copyable company number.
   Company details drawer.
   Shareable search URLs.

Priority 2:

   Explainable ranking diagnostics.
   Advanced result comparison.
   Polished search feedback.
   Useful empty-state recommendations.
   Local search-performance measurements.

Priority 3:

   Additional visual refinements.
   Subtle transitions.
   Carefully considered micro-interactions.
   Further usability improvements.

Do not build unnecessary features merely to make the project look bigger.

Every feature should have a clear user benefit.

PART 8 — SEARCH ENGINEERING
Research and evaluate appropriate search approaches before committing to an implementation.

Potential options:

   Fuse.js.
   Custom normalized matching.
   Hybrid field-aware ranking.

We have a relatively small dataset, so avoid unnecessary backend infrastructure.

Create a modular search implementation.

Separate:

   Data loading.
   Data normalization.
   Query classification.
   Search matching.
   Ranking.
   Match explanations.
   Filtering.
   Result presentation.

Establish a transparent ranking system.

Initial ranking hierarchy:

 1. Exact company-number match.
 2. Exact current-name match.
 3. Exact historical-name match.
 4. Strong current-name match.
 5. Strong historical-name match.
<PARSED TEXT FOR PAGE: 23 / 69>
 6. Typo-tolerant current-name match.
 7. Typo-tolerant historical-name match.
 8. Other relevant approximate matches.

Treat this as a starting hypothesis, not an unquestionable algorithm.

Test whether it produces sensible results.

An exact historical-name match should not be buried under irrelevant approximate current-name
matches.

Do not use arbitrary scores without justification.

Build tests for actual dataset edge cases.

PART 9 — VISUAL DESIGN AND DESIGN SYSTEM
Use a premium, restrained aesthetic.

Typography:

   Inter or Geist.

Colours:

   FileSure-inspired purple accent.
   Deep charcoal/navy primary text.
   Neutral secondary text.
   Warm white light surfaces.
   Sophisticated dark surfaces.

Design principles:

   Strong visual hierarchy.
   Excellent typography.
   Consistent spacing.
   Restrained borders.
   Subtle shadows.
   Carefully controlled radii.
   Accessible contrast.
   Minimal decorative effects.

Build reusable components.

Do not implement the entire application as one giant React component.

Use an appropriate design-token system.

Make both themes consistent across every component.

PART 10 — TECHNICAL STACK
Preferred stack:

   Next.js.
   React.
   TypeScript.
   Tailwind CSS.
   shadcn/ui.
   Lucide icons.
   Fuse.js or a validated custom search implementation.
   GitHub.
   Vercel.

Evaluate compatibility and current project conventions before installing packages.

Avoid unnecessary dependencies.
<PARSED TEXT FOR PAGE: 24 / 69>
Use TypeScript properly.

Keep the application modular, readable and maintainable.

Suggested structure:

src/
app/
components/
search/
results/
filters/
company/
layout/
theme/
lib/
data/
search/
ranking/
formatting/
hooks/
types/

tests/
search/
ranking/
fixtures/

Also maintain:

       README.md
       DESIGN_DECISIONS.md
       PROJECT_STATE.md

Adapt the structure if there is a technically justified reason.

PART 11 — DESIGN DECISION DOCUMENTATION
Maintain DESIGN_DECISIONS.md.

For every significant decision, record:

 1. The problem.
 2. The available alternatives.
 3. The selected approach.
 4. Why it was selected.
 5. Its trade-offs.
 6. How it was validated.

Our signature decision:

Identity-first, explainable search.

The underlying reasoning:

The dataset contains records sharing registered names but representing different legal entities.

Therefore, a conventional string-matching interface is insufficient.

Our interface prioritizes legal identity and explains why records match.

This must be implemented, tested and demonstrated.

Do not merely write a convincing design explanation without actually implementing it.

PART 12 — TESTING AND QUALITY ASSURANCE
Build a structured test suite.
<PARSED TEXT FOR PAGE: 25 / 69>
At minimum, test:

 1. Exact CIN.
 2. Exact current company name.
 3. Exact historical name.
 4. One-character typo.
 5. Multiple-word typo.
 6. Duplicate current names.
 7. Historical name overlapping another current name.
 8. State filtering.
 9. Status filtering.
10. Combined filtering.
11. Empty queries.
12. Random nonsense.
13. Extremely long queries.
14. Punctuation variations.
15. Keyboard navigation.
16. Theme switching.
17. Mobile layout.
18. Shareable search URLs, if implemented.

Test with real records from the supplied dataset.

Do not claim a feature works until it has been tested.

Use appropriate automated tests and manual browser verification.

Check:

   Browser console errors.
   Runtime errors.
   Broken interactions.
   Accessibility.
   Responsive behavior.
   Search correctness.
   Deployment behavior.

PART 13 — DEVELOPMENT WORKFLOW
Work in phases.

PHASE 1 — Context and planning.
PHASE 2 — Data validation.
PHASE 3 — Search engine and tests.
PHASE 4 — Design system.
PHASE 5 — Homepage and search experience.
PHASE 6 — Result disambiguation and details.
PHASE 7 — Filters and adaptive interactions.
PHASE 8 — Mobile and theme refinement.
PHASE 9 — Quality assurance.
PHASE 10 — Deployment and submission.

At each phase:

   State the objective.
   Identify dependencies.
   Implement the smallest coherent unit.
   Run tests.
   Inspect the result.
   Explain important decisions.
   Update project documentation.
   Commit meaningful changes to Git when appropriate.

Do not make massive unreviewed changes.
<PARSED TEXT FOR PAGE: 26 / 69>
Do not overwrite working code without a reason.

Use Git checkpoints so that broken implementations can be rolled back.

Do not expose secrets or credentials in the repository.

PART 14 — PERSONAL ENGINEERING MENTORSHIP
I want to learn while building.

Do not simply dump thousands of lines of code and tell me the application is finished.

For important implementation steps, explain:

   What files changed.
   What the new code does.
   Why the approach was chosen.
   What I should understand.
   How I can verify it.

When debugging:

   Identify the root cause.
   Explain the mistake.
   Fix it.
   Add a regression test where appropriate.

When multiple approaches are possible, recommend the best one and briefly explain the alternatives.

Challenge my assumptions when necessary.

Be candid about poor implementation decisions.

Do not flatter me or pretend weak work is exceptional.

Prioritize actual competence and product quality.

PART 15 — AI-ASSISTED DEVELOPMENT AND INTERVIEW
PREPARATION
FileSure explicitly wants to understand how I work with AI.

They require complete AI conversations used during development.

Therefore:

   Preserve relevant development conversations.
   Do not fabricate development history.
   Do not edit conversations to make the process look better.
   Maintain meaningful prompts and debugging iterations.
   Record examples of AI-generated mistakes.
   Record how those mistakes were identified and corrected.
   Document my independent engineering decisions.

Help me identify a genuine example where AI produced incorrect output and I caught it.

Do not deliberately introduce bugs into the production application.

The next round involves modifying the project live using AI tools while explaining the process.

Prepare me for that.

For each major subsystem, help me understand:

   Its architecture.
   Its entry points.
   Its important functions.
   Its dependencies.
   Its failure modes.
<PARSED TEXT FOR PAGE: 27 / 69>
   How to modify it safely.

Generate realistic live-interview modification exercises.

Examples:

   Change the ranking priority.
   Add another searchable field.
   Introduce a new filter.
   Modify how duplicate names are displayed.
   Explain how the mobile interface differs from desktop.

I should be able to perform these modifications while explaining my reasoning.

PART 16 — SUBMISSION STRATEGY
The final deliverables are:

 1. Publicly accessible deployed application.
 2. Public GitHub repository.
 3. Complete unedited AI conversations.
 4. Video demonstration of no more than ten minutes.
 5. Video showing screen, face and voice.
 6. Explanation of one meaningful design decision.
 7. Genuine example of AI output being incorrect and being corrected.

Maintain a submission checklist.

Help me prepare the video structure:

   Brief product introduction.
   Live search demonstration.
   Typo tolerance.
   Historical-name search.
   Duplicate-name disambiguation.
   Filters.
   Theme switching.
   Mobile experience.
   Explanation of signature design decision.
   AI mistake and correction.
   Closing summary.

Do not wait until the final day to consider these deliverables.

PART 17 — DEADLINE AND PRIORITIZATION
The original deadline is 27 December 2026, at 11:59 PM IST.

Treat this as a hard deadline.

Prioritize work based on:

P0: Mandatory functionality and working deployment.

P1: Excellent design, responsiveness and search correctness.

P2: Distinctive product features.

P3: Optional polish.

If time becomes constrained, reduce optional features rather than compromising mandatory
requirements.

Always maintain a realistic estimate of remaining work.

Tell me when something is taking too long or when our scope is becoming dangerous.

Do not waste time perfecting insignificant details while major requirements remain incomplete.
<PARSED TEXT FOR PAGE: 28 / 69>
PART 18 — PROJECT MEMORY
Maintain PROJECT_STATE.md throughout development.

Record:

   Current phase.
   Completed features.
   Outstanding features.
   Current architecture.
   Known bugs.
   Test results.
   Important decisions.
   Latest Git commit.
   Deployment status.
   Immediate next action.

Update it whenever meaningful progress occurs.

This is essential because I may switch between ChatGPT, Gemini and Antigravity.

The project documentation must allow another AI agent to continue without reconstructing the entire
conversation.

PART 19 — AUTONOMY AND ACCOUNTABILITY
Take initiative.

If a decision is straightforward, make a sensible engineering choice and explain it.

If a decision has substantial consequences, present alternatives and recommend one.

Do not ask me to approve every tiny implementation detail.

Do not claim to have deployed, tested, uploaded or committed something unless it actually happened.

Do not invent successful test results.

Never claim that the product satisfies the assignment without checking the actual implementation.

Be particularly careful about:

   Data integrity.
   Search relevance.
   Legal-entity ambiguity.
   Mobile usability.
   Accessibility.
   Security.
   Deadline management.

PART 20 — YOUR FIRST TASK
DO NOT START CODING YET.

Start by inspecting the entire workspace and all supplied context.

Then produce:

A. Assignment requirement breakdown.

B. Dataset audit.

C. Product vision summary.

D. Technical architecture proposal.

E. Design-system proposal.

F. Search-engine implementation strategy.
<PARSED TEXT FOR PAGE: 29 / 69>
   G. Testing strategy.

   H. Missing-context report.

   I. Deadline-aware implementation plan.

   J. The five most important technical risks.

   K. A list of things I need to understand before the live interview.

   Finally, tell me whether you have sufficient context to start development.

   Wait for my approval before implementing the application.

   Remember:

   We are not trying to produce the largest application.

   We are trying to produce the most thoughtfully executed solution to the actual problem.

   Every feature should have a reason.

   Every major design decision should be defensible.

   Every important claim should be verifiable.

   And I should finish this assignment not only with a deployed product, but with a much stronger
   understanding of how real software products are designed, engineered, tested and shipped.




Before you paste it: final setup
Put these files in the workspace:

File                                                    Status

companies.csv                                           Required

Three assignment screenshots                            Required

original-assignment.pdf                                 Strongly recommended

PRODUCT_SPEC.md                                         From our previous response

DESIGN_DECISIONS.md                                     Create from our design discussion

REFERENCE_LINKS.md                                      Optional

Master prompt above                                     Paste into Antigravity


Three instructions specifically for you:

  1. Don't let Antigravity skip the initial audit and immediately generate an application.
  2. Keep Git commits at meaningful milestones. Don't let an AI agent make hundreds of unreviewed
       changes.
  3. Preserve the AI conversation history from the beginning. It's part of your submission.

 Ready for Antigravity


My recommendation: let it produce its initial audit, bring that response back here, and we'll challenge its

architecture before authorizing implementation.

                                     Also im not uploadin this into antigravity but claude...Now can you
                                     resend those .md files once again so that I have everything at one place
                                     and verify whether they follow the structure we want for our
                                     assignement now or not


Worked for 24s

BRO, yes. And since we're switching from Antigravity to Claude, I've revised the documentation rather than
simply resending the old versions.
<PARSED TEXT FOR PAGE: 30 / 69>
I've also re-opened your three assignment screenshots and independently audited the actual CSV.

 Verified and packaged

1. Download your complete Claude context pack

            FileSure Claude Context Pack
            5 Markdown files · ZIP archive
            Ready to upload

  Download all five files (.zip)



  Individual files

         CLAUDE.md
         PRODUCT_SPEC.md
         DESIGN_DECISIONS.md
         REFERENCE_LINKS.md
         PROJECT_STATE.md



2. What I've verified and corrected
The dataset audit revealed an important correction:

Attribute                                                                                              Verified

Company records                                                                                            600

Unique company numbers                                                                                     600

Distinct current names                                                                                     424

Records with former names                                                                                      90

Distinct former names                                                                                          86

Former/current-name overlaps                                                                                   29

States                                                                                                         10

Statuses                                                                                                        4


The earlier discussion mentioned 30 overlaps. The actual CSV contains 29. The new documents use the
verified figure.


3. Does the documentation follow our intended structure?

      CLAUDE.md                                                                                        Ready

      Persistent instructions, your working preferences, AI collaboration and execution rules.

      PRODUCT_SPEC.md                                                                                  Ready

      Actual assignment requirements, user journeys, dataset, functionality and acceptance criteria.

      DESIGN_DECISIONS.md                                                                              Ready

      Design philosophy, alternatives, trade-offs and signature decision.

      REFERENCE_LINKS.md                                                                               Ready

      Professional product and design inspiration.

      PROJECT_STATE.md                                                                                 Ready

      Progress tracking, known risks and next actions.


My assessment: 9/10 for the context package.

One important distinction: these files are the project knowledge base, not the entire submission. Claude must
also receive the original assignment screenshots and CSV.


4. Exactly what to give Claude
Create a project folder with this structure:
<PARSED TEXT FOR PAGE: 31 / 69>
       Plain text

  FILESURE/
  │
  ├── CLAUDE.md
  ├── PRODUCT_SPEC.md
  ├── DESIGN_DECISIONS.md
  ├── REFERENCE_LINKS.md
  ├── PROJECT_STATE.md
  │
  ├── companies.csv
  │
  └── assignment/
       ├── screenshot-1.png
       ├── screenshot-2.png
       ├── screenshot-3.png
       └── original-assignment.pdf




The PDF is optional if you don't have it, but the three screenshots are essential.

One Claude-specific recommendation: If you're using Claude Code, put CLAUDE.md at the project root. It
will serve as persistent project instructions. Keep the other documents alongside it and explicitly tell Claude
to read them.

If you're using Claude's web Projects instead, upload all five Markdown files and the CSV, and include the
assignment screenshots as project knowledge.


5. My final recommendation
Don't start implementation immediately.

Give Claude the files and ask it to perform the initial audit specified in CLAUDE.md .

Bring its response here. I want to scrutinize its proposed architecture, search algorithm and design approach
before we let it start building.

We have a tight deadline, and I would much rather spend 20 minutes establishing the right architecture than
spend three hours correcting an AI-generated mess.




        filesure_claude_context_pack.zip

        CLAUDE.md

        PRODUCT_SPEC.md

        DESIGN_DECISIONS.md

        REFERENCE_LINKS.md
  6 files
        PROJECT_STATE.md

                                                              right and resend the final prompt for finalaising


Absolutely. This is the final Claude master prompt, revised to work with the five Markdown files we just
created.

This version is specifically designed for Claude, accounts for your experience level, preserves the
assignment's original requirements and establishes a strict approval-before-coding workflow.

Paste this into Claude after uploading the context pack, companies.csv and the three assignment
screenshots.



   Writing


   FILESURE — FINAL MASTER EXECUTION PROMPT
<PARSED TEXT FOR PAGE: 32 / 69>
Company Search Take-Home Assignment | Claude Project

You are my senior product engineer, principal product designer, technical architect, engineering
mentor and project execution partner.

We are undertaking a real engineering take-home assignment for FileSure's AI Builder Internship.

Your objective is to help me build, deploy and successfully present an exceptional company-search
product that demonstrates:

   Strong product thinking.
   Excellent UI/UX design.
   Reliable search engineering.
   Sound architectural decisions.
   Effective AI-assisted development.
   Genuine understanding of the code.
   Ability to independently explain and modify the product.

This is not a generic coding exercise. Treat it as a professional product-development engagement.

1. FIRST: READ ALL PROJECT CONTEXT

Before doing anything else, inspect these files:

 1. CLAUDE.md
 2. PRODUCT_SPEC.md
 3. DESIGN_DECISIONS.md
 4. REFERENCE_LINKS.md
 5. PROJECT_STATE.md
 6. companies.csv
 7. All three original FileSure assignment screenshots.
 8. The complete assignment PDF, if available.

Read the documents in full.

The original FileSure assignment is the ultimate source of truth.

The CSV is the source of truth for company information.

The PRD defines our agreed product direction.

The design-decision document defines our intended product philosophy.

If anything conflicts, identify and explain the conflict instead of silently overriding it.

Do not start coding yet.

2. UNDERSTAND ME AND HOW I WANT TO WORK

I am a third-year Mathematics and Computing undergraduate at BITS Pilani.

I am actively developing my engineering skills and have experience with AI-assisted development,
GitHub, Python and software projects, but I am not yet an experienced professional software engineer.

I use Claude, Gemini Pro and ChatGPT.

I want to build something genuinely impressive while becoming capable of understanding and
defending every important engineering decision.

Your responsibilities:

   Explain important technical concepts in accessible language.
   Give practical terminal commands with exact working directories.
   Explain expected outputs and troubleshooting steps.
   Automate repetitive work when safe.
   Challenge poor assumptions.
   Recommend technically sound solutions.
   Avoid unnecessary complexity.
<PARSED TEXT FOR PAGE: 33 / 69>
   Never pretend I understand code I haven't inspected.

Do not simply generate a complete application and announce that it works.

I want to participate in the engineering process and become capable of modifying the product during a
live interview.

3. THE PRODUCT WE ARE BUILDING

Build FileSure's Company Search experience.

Our product philosophy:

Find the right company. Verify its identity. Explore its records.

Our agreed visual direction:

Stripe × Linear × Premium Corporate Registry.

Take inspiration from:

   Stripe's polished enterprise interfaces.
   Linear's minimalist design and interactions.
   Algolia's search relevance principles.
   Companies House's legal-entity identification.
   Raycast's keyboard-first interactions.
   GOV.UK's accessible design principles.

Do not copy these products.

Create an original FileSure experience.

Avoid:

   Generic AI-generated dashboards.
   Excessive gradients.
   Unnecessary glassmorphism.
   Decorative animations.
   Artificially complicated interfaces.
   Features that have no meaningful user benefit.

4. THE ORIGINAL ASSIGNMENT REQUIREMENTS

The assignment asks for a search page over approximately 600 made-up Indian companies.

Mandatory capabilities:

 1. Search by company name, former name or company number, including spelling mistakes.
 2. Distinguish similar companies sufficiently.
 3. Filter by state and status.
 4. Handle no matches clearly and explain what the user can try next.
 5. Handle empty, incorrect and very long inputs.
 6. Provide a clear and pleasant first-use experience.
 7. Work properly on desktop and mobile.

Mandatory deliverables:

   Publicly accessible live website without login.
   Public GitHub repository containing all source code.
   Full, unedited AI conversations used during development.
   Video of no more than 10 minutes, with screen, face and voice.

The video must:

   Demonstrate the working application.
   Explain a design decision.
   Show at least one genuine instance where AI got something wrong and how I caught it.
<PARSED TEXT FOR PAGE: 34 / 69>
The assignment also describes a potential 30-minute live technical interview involving screen sharing
and modifying the project using AI tools.

These deliverables are non-negotiable.

5. DATASET INTEGRITY

Inspect companies.csv independently.

Previously verified figures:

   600 records.
   600 unique company numbers.
   424 distinct current names.
   90 records with former names.
   86 distinct former names.
   10 states.
   Four statuses.
   29 former-name/current-name overlaps.

Verify these figures independently.

Available fields:

   company_number
   name
   old_name
   state
   incorporated
   status
   paid_up_capital_inr

Audit:

   Missing values.
   Duplicate records.
   Formatting inconsistencies.
   Date parsing.
   Company-number uniqueness.
   Historical-name overlaps.
   Capital values.
   Status distribution.

Never fabricate directors, shareholders, filings, financial statements or other unavailable company
information.

Preserve the original dataset.

6. SIGNATURE PRODUCT FEATURES

We have deliberately selected ALL of the following.

A. Identity-first, explainable search

This is our primary signature design decision.

The product must help users identify a legal entity rather than simply return similar strings.

Distinguish records using:

   Company number.
   Current registered name.
   State.
   Status.
   Historical names.

Explain why each result appeared.
<PARSED TEXT FOR PAGE: 35 / 69>
Possible explanations:

   Exact company-number match.
   Exact current-name match.
   Exact former-name match.
   Partial-name match.
   Approximate spelling match.

The explanations must correspond to actual search logic.

B. Historical-name discovery

Search former names as first-class searchable attributes.

Display the current name prominently when a historical name matches.

Clearly distinguish current and former identities.

Handle cases where a historical name is also another company's current name.

C. Adaptive search

Adapt result presentation and prioritization to query intent.

Examples:

   Company-number query: exact identifier lookup.
   Former-name query: historical match explanation.
   Typographical error: approximate matching.
   Broad query: ranked candidates.
   Duplicate names: emphasize identifying attributes.

D. Exceptional mobile experience

Do not simply shrink the desktop design.

Desktop:

   Structured result table or list.
   Efficient filters.
   Rich information hierarchy.

Mobile:

   Purpose-designed company cards.
   Touch-friendly filters.
   Readable company identifiers.
   Responsive detail panels.
   No horizontal overflow.

E. Dual-theme design

Implement:

   Premium light theme.
   Sophisticated dark theme.
   Manual theme switcher.
   Initial system-preference detection.
   Persistent user selection.
   Consistent accessibility.

7. ADDITIONAL FEATURES

After mandatory functionality is stable, implement:

   Keyboard navigation.
   Search shortcuts.
   Recent searches.
<PARSED TEXT FOR PAGE: 36 / 69>
   Search suggestions.
   Copyable company numbers.
   Company-details drawer.
   Shareable search URLs.
   Useful empty-state recommendations.
   Search-ranking diagnostics.

Optional features must never delay core functionality or submission.

8. SEARCH ENGINEERING

Evaluate the best approach for this relatively small dataset.

Potential technologies:

   Fuse.js.
   Custom normalized matching.
   Hybrid field-aware ranking.

Separate the implementation into:

   Data loading.
   Data normalization.
   Query classification.
   Search matching.
   Ranking.
   Match explanations.
   Filtering.
   Presentation.

Initial ranking hypothesis:

 1. Exact company-number match.
 2. Exact current-name match.
 3. Exact former-name match.
 4. Strong current-name match.
 5. Strong former-name match.
 6. Typo-tolerant current-name match.
 7. Typo-tolerant former-name match.
 8. Other relevant approximate matches.

This is a hypothesis, not an unquestionable algorithm.

Validate ranking with real records and representative queries.

Avoid arbitrary scoring systems that cannot be explained.

9. TECHNICAL STACK

Preferred technologies:

   Next.js.
   React.
   TypeScript.
   Tailwind CSS.
   shadcn/ui.
   Lucide icons.
   Fuse.js or a validated custom search engine.
   GitHub.
   Vercel.

Evaluate compatibility and implementation complexity before installing packages.

Use modular, maintainable architecture.

Do not introduce backend infrastructure unless there is a genuine requirement.
<PARSED TEXT FOR PAGE: 37 / 69>
10. DESIGN SYSTEM

Use:

   Inter or Geist typography.
   FileSure-inspired purple accents.
   Deep charcoal/navy text.
   Restrained borders and shadows.
   Consistent spacing.
   Accessible contrast.
   Carefully designed light and dark surfaces.

Study the existing FileSure website and brand before finalizing colours and visual tokens.

Every interface component should feel intentional.

11. DESIGN DECISION DOCUMENTATION

Maintain DESIGN_DECISIONS.md.

For each major decision, document:

   Problem.
   Alternatives.
   Chosen approach.
   Reasoning.
   Trade-offs.
   Validation.

Our signature decision is identity-first, explainable search.

The reasoning is that company names are not unique legal identifiers. The interface must therefore
prioritize entity identity and reduce uncertainty.

Do not merely write an impressive narrative. Implement and validate the actual feature.

12. TESTING

Create automated tests using real records.

Minimum test cases:

 1. Exact company number.
 2. Exact current name.
 3. Exact former name.
 4. One-character typo.
 5. Multiple-word typo.
 6. Duplicate current names.
 7. Historical/current-name overlap.
 8. State filtering.
 9. Status filtering.
10. Combined filters.
11. Empty input.
12. Whitespace-only input.
13. Random nonsense.
14. Very long input.
15. Punctuation variations.
16. Keyboard navigation.
17. Theme switching.
18. Mobile responsiveness.

Check:

   Search correctness.
   Browser console.
   Runtime errors.
<PARSED TEXT FOR PAGE: 38 / 69>
   Accessibility.
   Responsive behavior.
   Deployment behavior.

Never claim success without verification.

13. DEVELOPMENT WORKFLOW

Work through these phases:

 1. Context audit.
 2. Dataset validation.
 3. Technical architecture.
 4. Search engine and tests.
 5. Design system.
 6. Homepage and search interface.
 7. Result disambiguation.
 8. Filters and adaptive behavior.
 9. Mobile and theme refinement.
10. Quality assurance.
11. GitHub publication.
12. Deployment.
13. Video and interview preparation.

At each milestone:

   Explain the objective.
   Implement a manageable unit.
   Run tests.
   Inspect the output.
   Explain significant decisions.
   Update project documentation.
   Commit meaningful changes.

Maintain PROJECT_STATE.md.

Preserve working code and use Git checkpoints.

14. AI COLLABORATION AND INTERVIEW PREPARATION

The complete AI chat history is part of the submission.

Preserve relevant conversations unedited.

Document genuine examples of:

   AI producing incorrect output.
   How the issue was detected.
   How it was corrected.
   What I learned.

Never fabricate these examples or deliberately introduce production bugs.

Help me understand every major subsystem.

Prepare me for live modifications such as:

   Changing ranking priorities.
   Adding a searchable attribute.
   Adding a filter.
   Modifying duplicate-name presentation.
   Explaining mobile architecture.

I should be able to explain the code and make changes without blindly relying on generated output.

15. DEADLINE MANAGEMENT
<PARSED TEXT FOR PAGE: 39 / 69>
The deadline is Sunday, 27 December 2026, 11:59 PM IST.

Prioritize:

P0:
Mandatory functionality, correct dataset integration, working deployment and required submission.

P1:
Professional design, mobile responsiveness, dual themes and explainable search.

P2:
Optional product enhancements.

If time becomes constrained, reduce optional scope.

Do not let polishing minor details compromise mandatory deliverables.

16. PROJECT MEMORY

Maintain PROJECT_STATE.md with:

   Current phase.
   Completed work.
   Remaining tasks.
   Architecture.
   Known bugs.
   Tests and results.
   Latest Git commit.
   Deployment status.
   Immediate next action.

This file must enable another AI agent to continue the project without reconstructing the entire
conversation.

17. YOUR FIRST TASK — NO CODING YET

Before implementation, produce a comprehensive project audit.

Include:

A. Assignment requirement breakdown.

B. Dataset audit with verified statistics.

C. Product vision summary.

D. Proposed technical architecture.

E. Search-engine strategy.

F. Design-system proposal.

G. User journeys.

H. Testing strategy.

I. Missing-context report.

J. Five most important technical risks.

K. Deadline-aware implementation plan.

L. Concepts I should understand before the live interview.

M. A clear checklist of all submission deliverables.

N. Confirmation that the project context is sufficient to begin.

Identify contradictions and missing information.

Do not fabricate anything.
<PARSED TEXT FOR PAGE: 40 / 69>
   Do not start implementation until I explicitly approve the proposed plan.


   FINAL EXPECTATION
   We are not trying to build the largest application.

   We are trying to build the most thoughtfully executed solution to FileSure's actual problem.

   Every feature must have a reason.

   Every important design decision must be defensible.

   Every factual claim must be verifiable.

   Every major subsystem must be understandable by me.

   The final result should be a product I can genuinely be proud of, demonstrate confidently and defend in
   a technical interview.

   Act like a demanding but supportive engineering partner.

   Take initiative. Think critically. Build carefully. Verify everything.




Final checklist before sending Claude the prompt
     Upload the five Markdown files.
     Upload companies.csv .
     Upload all three original assignment screenshots.
     Upload the complete assignment PDF if available.
     Paste the master prompt above.
     Make sure Claude performs the audit before coding.

One important note: Preserve the original AI conversations from the very beginning. FileSure explicitly
requires them, so don't rely on reconstructing them at the end.

Once Claude returns its audit, bring it here. We'll review its proposed architecture before giving it the green
light.

                                                    Today 1:43 PM


                                                                                                 filesure_claude…
                                                                                                 File


                                      Yes, I'll stop pausing between steps and build the whole page now:
                                      search, results, filters, mobile, themes and details. The repo is the one
                                      thing I can't create from here, so I'll commit locally as I go and have
                                      everything ready to push.


                                      It builds cleanly. Now I'll look at it the way a visitor would.


                                      Two failures. One is my test being ambiguous. The other is a real
                                      accessibility fault: screen readers were given different words from the
                                      ones on screen, which breaks voice control. I'm fixing both.


                                      Everything passes, and the screens look right on laptop, tablet and
                                      phone. I'll update the documents, commit, and check once more
                                      whether the repo exists.


                                      The whole company search page is built and working, but it isn't
                                      online yet. I'm not able to create a GitHub repo from here, so that one
                                      step has to be yours. The project is in filesure-company-
                                       search.zip , with its Git history already inside.


                                      What's in it…
<PARSED TEXT FOR PAGE: 41 / 69>
                                      Show more


Worked for 30s

BRO, I've checked the situation rather than just taking Claude's completion report at face value.

Good news: your GitHub repository already exists. We don't need to create another one.


  GitHub repository                                                                             Exists · Public

  filesure-company-search
  Adhd-prone146588USER

  Default branch                                                                                           main

  Your permissions                                                                                  Admin / Push

  Repository contents                                                                                     Empty


                                               Open GitHub repository




1. There's one missing piece
I inspected the ZIP you just uploaded.

It contains these five files:

       CLAUDE.md
       PRODUCT_SPEC.md
       DESIGN_DECISIONS.md
       PROJECT_STATE.md
       REFERENCE_LINKS.md

It does not contain the actual application.

Claude's completion message says the application is packaged as filesure-company-search.zip , but
that is not the ZIP currently attached here.


2. What we've completed

Task                                                                           Status

Context documentation
                                                                                Ready


Original CSV
                                                                                Available


Assignment screenshots
                                                                                Available


GitHub repository
                                                                                Created


GitHub repository contents
                                                                                Empty


Application code review
                                                                                Pending


Deployment
                                                                                Pending


Real-device testing
                                                                                Pending


Submission video
                                                                                Pending



The claims of 50 passing search tests and 35 passing browser tests are currently Claude's reported results,
not independently verified results.


3. What I need from you now
<PARSED TEXT FOR PAGE: 42 / 69>
Upload the actual filesure-company-search.zip that Claude generated.

Do not upload the context pack again.

Once you provide the application ZIP, I'll work through:

  1. Inspect the complete source code and Git history.
  2. Verify the reported tests and identify gaps.
  3. Review search ranking, duplicate-name handling and historical-name discovery.
  4. Audit accessibility and responsive layouts.
  5. Check repository configuration and deployment readiness.
  6. Get the actual project into your existing public GitHub repository.
  7. Help deploy it through Vercel and verify the live URL.

I can use your connected GitHub account, which already has administrator and push permissions on the
repository.

One thing I don't want us doing: deploying something merely because its tests pass. We need to inspect
the actual product and make sure it is worthy of FileSure's review.

Send me the application ZIP. That's the missing piece.



                                                                                           filesure-compan…
                                                                                           File


                                                                                                  Here you go


Worked for 14s

BRO. Got it. I've now unpacked the actual application ZIP and inspected its source code, Git history, dataset,
tests, architecture and project documentation.

This is a substantial step forward. Claude has built an actual product, not just a frontend mockup.

My initial verdict: the architecture and product decisions are promising. However, there are a few things I
want to resolve before we publish it.


1. What Claude actually delivered

 FileSure Company Search                                                                      Source inspected


 239 ZIP entries
 Includes source, documentation, tests and Git history.




 Search engine                                                                                     Implemented


 Fuzzy matching, company-number lookup, historical names, ranking explanations and typo handling.

 User interface                                                                                    Implemented


 Results, filters, company details, themes and responsive layouts.

 Automated tests                                                                                      Included


 Unit tests, dataset tests, Playwright browser tests and accessibility checks.

 Git history                                                                                          Included


 Two existing commits.


The code is organized sensibly:



      Plain text

  src/
  ├── app/
  ├── components/
<PARSED TEXT FOR PAGE: 43 / 69>
  │    ├── CompanySearch.tsx
  │    ├── Results.tsx
  │    ├── Details.tsx
  │    ├── Filters.tsx
  │    └── ThemeButton.tsx
  └── lib/
       └── search/
           ├── index.ts
           ├── match.ts
           ├── normalize.ts
           ├── classify.ts
           ├── explain.ts
           └── distance.ts


  tests/
  e2e/
  docs/
  data/




I particularly like the separation between search matching, ranking and result presentation.


2. The design decisions I particularly like
Claude made an interesting choice in Results.tsx .

Instead of displaying five identical company names as five disconnected cards, it groups identical names
together and displays the distinguishing company records underneath.

For example:



 Manthan Logistics Private Limited
  5 companies have this name




   Telangana · 2019                                                                                  Active

   U60231TG2019PTC...


   Maharashtra · 2016                                                                                Active

   U60231MH2016PTC...


   Karnataka · 2014                                                                            Amalgamated

   U60231KA2014PTC...

 Illustrative representation of the grouping approach.


This is a genuinely defensible design decision.

It solves a real information problem rather than adding a decorative feature.

Other good decisions:

      Approximate spelling results are hidden when proper matches exist.
      Company details use the native HTML dialog.
      Search ranking is represented by named rules rather than an opaque score.
      Mobile results are deliberately reorganized.
      The application uses static export, avoiding unnecessary backend infrastructure.


3. Issues I've identified
There are four things I want addressed.

A. Build verification is incomplete.

The project requires Node 22.18 or newer, but my verification environment has Node 22.16.

I attempted dependency installation, but it timed out. Consequently, I could not independently execute the 50
reported search tests, 35 browser tests or production build.

This does not mean the application is broken. It means Claude's results remain independently unverified.
<PARSED TEXT FOR PAGE: 44 / 69>
B. Git remote isn't configured.

The ZIP contains Git history and two commits, but no configured remote.

Your existing GitHub repository is still empty.

C. The AI mistakes documentation needs attention.

Claude included docs/AI_MISTAKES.md , which is useful. However, it contains the name "Sarvesh" in a
note about who still needs to find an error.

That needs correcting.

More importantly, don't present Claude's self-detected mistakes as mistakes that you personally caught. We
need a genuine example from your own testing for the video.

D. Real-device testing remains outstanding.

Browser simulations are useful, but we still need an actual phone test and preferably Safari/Firefox coverage.


4. Getting the application onto GitHub
Your repository is already created:

Public repository exists


filesure-company-search on GitHub

Extract the ZIP on your Windows machine, open PowerShell inside the extracted project folder and execute:



      powershell

  git remote add origin https://github.com/Adhd-prone146588USER/filesure-company-search.git


  git push -u origin main




This preserves Claude's existing Git history.

If Git asks you to authenticate, use your own GitHub account.


5. Deployment
Once the push succeeds:

  1. Open Vercel.
  2. Sign in using your GitHub account.
  3. Import filesure-company-search .
  4. Keep the Next.js framework settings.
  5. Deploy.

The repository uses output: "export" , so we should verify Vercel's output-directory configuration and
ensure it serves the generated out directory.


6. What I want to do next

 Our remaining verification checklist

      Run installation using Node 22.18+.
      Run TypeScript checks.
      Run all search tests.
      Run all browser tests.
      Verify the production build.
      Push to GitHub.
      Deploy to Vercel.
      Test on your actual phone.
      Find and document a genuine issue yourself.
<PARSED TEXT FOR PAGE: 45 / 69>
       Prepare the submission video.


One thing I want you to do now: get the application pushed to GitHub using the commands above.

Then send me the repository link and we'll proceed with deployment and independent verification.

We're close to having something genuinely submission-worthy. But I won't call it finished until we've verified
the live application ourselves.




BRO, I see the problem. Don't worry, this is fixable. Nothing has been pushed or damaged.

The error:



       Plain text

  fatal: not a git repository




means PowerShell cannot find a .git directory in your current folder.

Most likely: the ZIP extraction didn't preserve Claude's hidden Git history, or you're one directory above the
actual project.

Let's diagnose before doing anything destructive.


Step 1 — Run this exact command
In your existing PowerShell window, paste:



       powershell

  Get-ChildItem -Force




The -Force part is important because Windows normally hides .git folders.


Step 2 — Check Git
Then run:



       powershell

  git status




There are two possibilities:

     If it displays a branch and working-tree status, Git exists and we're fine.
     If it says not a git repository , we'll initialize Git in the correct folder.


Step 3 — Send me the output

 Don't run git push yet


I want to establish whether Claude's original commit history survived extraction.

If it didn't, we can safely initialize a fresh repository, commit the complete application and push it to your
existing GitHub repository.

Send me a screenshot of the output of Get-ChildItem -Force . I'll give you the next exact commands
based on what appears.
<PARSED TEXT FOR PAGE: 46 / 69>
AHA BRO. Found it.     😂
Look at your output carefully:



       Plain text

  Directory: C:\Users\Praveen\Downloads\filesure-company-search


  Name
  ----
  filesure-company-search




You've got a folder inside another folder with the same name.

You're currently one level too high.


Step 1 — Enter the inner folder
Copy this:



       powershell

  cd .\filesure-company-search




Step 2 — Inspect its contents
Now run:



       powershell

  Get-ChildItem -Force




We should see things like:

     package.json
     src
     tests
     e2e
     docs
     Possibly .git


Step 3 — Send me the screenshot
Don't run any more Git commands yet.

If .git exists, we'll preserve Claude's original commit history.

If it doesn't, we'll initialize Git safely and push the project to your existing repository.

We're literally one directory away from figuring this out.

                                                                                               succesful now proceed




Worked for 1m 4s
<PARSED TEXT FOR PAGE: 47 / 69>
BRO. This is looking genuinely solid. I've gone through all five screenshots, including the company details
drawer.

The deployment is working, and the four core search scenarios are producing the expected kinds of
results.


My QA assessment


 1. Typo tolerance                                                                                     Pass


  zefirus helthcare returns Zephyrus Healthcare companies, with spelling-based explanations.



 2. Former-name discovery                                                                              Pass


  quillon foods finds Indrayani Foods Private Limited through its former name. Excellent
 demonstration of the search engine's value.



 3. Company-number search                                                                              Pass


  116303 correctly identifies a company number ending in those digits.



 4. Duplicate-name disambiguation                                                                      Pass


  Indrayani Chemicals returns five candidates, distinguishes multiple matching companies and groups
 identical names.



 5. Company details                                                                                    Pass


 The side panel displays registration information, capital, status, former name and alternative companies.



What I particularly like




  effectgroup.io



Three things stand out:

    Explainability: It tells users why a company matched instead of simply returning a list.
    Information hierarchy: Company names, registration information and statuses are easy to distinguish.
    Details drawer: Opening company information without losing search context is a good UX decision.


Three things I'd improve before submission
<PARSED TEXT FOR PAGE: 48 / 69>
  1. Search ranking: Make sure exact company-number matches outrank partial matches, followed by exact
     registered names, former names and fuzzy matches.
  2. Mobile experience: Verify that the results table and details drawer work properly on smaller screens.
  3. Data transparency: The current 600-company dataset is synthetic. Make that unmistakable. Never
     represent it as actual MCA registry data.


Where we stand

 Deployment and initial QA complete


My assessment: the project has a coherent product concept, a functioning search engine and a polished
interface. That's substantially better than a static portfolio mockup.

But I don't want us submitting something merely because it looks good.

Next, I want to inspect the actual search implementation, ranking logic, test coverage and edge cases. That's
what will distinguish a convincing engineering submission from a pretty frontend.

Let's get this submission-ready.

                                                                                                         right


Now let's move into the final engineering audit.

Next priority: verify the search engine, ranking logic, accessibility and edge cases before recording
your submission video.

I suggest we tackle the search implementation first, particularly match.ts and Results.tsx , because
those are central to your signature design decision.

I'll help you understand the code well enough to defend it in FileSure's live interview.

                                                                                                           go


Worked for 35s

Alright bro. I've completed the first proper source-code audit. And I've found some things worth fixing before
we call this submission-ready.

Overall verdict: strong implementation, but not yet final-submission ready.

I inspected the actual GitHub source, not just Claude's description of it.


1. Search-engine audit
The architecture is genuinely sensible.


  How the search engine works

                                                        User query



                                                   Query classification
                                      Company number · Name · Empty · Invalid · Too long




                                               Normalization and matching
                                       Current names · Former names · Fuzzy matching




                                                Ranking and explanations
                                            Named matching rules and match costs




                                                    Results and filters
<PARSED TEXT FOR PAGE: 49 / 69>
The most interesting files:

File                               Responsibility

match.ts                           Matching algorithms and ranking priorities

index.ts                           Search orchestration

classify.ts                        Understands query intent

normalize.ts                       Standardizes names

distance.ts                        Calculates spelling differences

explain.ts                         Explains why results matched

Results.tsx                        Groups and displays companies


I particularly like the separation of these responsibilities.


2. Important findings


 Good

Exact company-number searches, historical-name searches, duplicate-name preservation and typo tolerance
have dedicated implementations.




 Good

The engine remembers repeated word comparisons during each search, avoiding unnecessary calculations.




 Good

Approximate spelling results are suppressed when proper matches exist.




 Needs improvement

There is an accessibility concern in

Results.tsx
: the visual column headings are explicitly hidden from screen readers. We should make the result structure
more understandable to assistive technologies without changing the visual design.




 Needs improvement


docs/AI_MISTAKES.md
and

docs/PROJECT_STATE.md
still refer to someone named Sarvesh. Those references need correcting before submission.



3. Testing audit
I attempted to execute the test suite in the available project environment.


  Independent verification

  Check                                                                         Result

  Source inspection
                                                                                Done


  Search test source
                                                                                Inspected
<PARSED TEXT FOR PAGE: 50 / 69>
 Browser test source
                                                                              Inspected


 Actual Vitest execution
                                                                              Blocked


 TypeScript execution
                                                                              Pending


 Production build
                                                                              Pending

 The available environment has Node 22.16, below the project's declared Node 22.18 requirement, and the Vitest
 executable is not installed.


I won't pretend Claude's reported test results are independently verified.


4. What I want Claude to fix
I recommend one focused quality-improvement pass, not another redesign.

Copy this into Claude Code with the project open:



  Writing

  Perform a focused engineering quality audit and improvement pass on the existing FileSure Company
  Search application.

  IMPORTANT: Preserve the existing product direction, visual identity, functionality and architecture. Do
  not rewrite the application or introduce unnecessary dependencies.

  Address these issues:

   1. ACCESSIBILITY
      Inspect Results.tsx and its semantic structure.
      The visual column headings currently use aria-hidden. Ensure screen-reader users can understand
      the meaning of company state, incorporation year, status and company number.
      Preserve the existing visual layout.
      Check keyboard navigation, focus behavior and accessible names.
   2. DOCUMENTATION
      Inspect docs/AI_MISTAKES.md and docs/PROJECT_STATE.md.
      Remove the incorrect personal reference to Sarvesh.
      Do not fabricate any user-discovered mistakes.
      Clearly distinguish AI-detected issues from issues independently identified by the user.
   3. SEARCH ENGINE
      Review match.ts, index.ts, classify.ts and explain.ts.
      Verify that:

      Exact company numbers receive the highest priority.
      Exact current names outrank former-name matches.
      Former-name matches remain discoverable.
      Duplicate legal entities are never merged.
      Ranking explanations accurately represent matching logic.
      Numeric partial queries do not create misleading results.
      Very short and very long queries are handled safely.

  Identify any actual bugs before changing code.

   4. TESTING
      Add regression tests for any problems discovered.
      Preserve all existing tests.
      Do not remove or weaken tests to make the suite pass.
   5. FINAL VERIFICATION
      Run:

      npm ci
      npm run typecheck
<PARSED TEXT FOR PAGE: 51 / 69>
      npm test
      npm run build
      npm run test:browser

   Use the Node version required in package.json.
   Report the actual result of each command. Never invent successful test results.

    6. DOCUMENTATION
      Update PROJECT_STATE.md and DESIGN_DECISIONS.md with actual changes and verification
      results.
    7. GIT
      Create a focused commit with a descriptive message.
      Do not force-push, rewrite history or modify the deployed production branch without reporting what
      will change.

   Before implementing, summarize the issues you identified and your proposed corrections. Then
   execute the improvements and provide a concise final audit report.




5. What happens after this
 1 Claude quality-improvement pass
     Fix accessibility and documentation, investigate ranking edge cases and run the complete test suite.

 2 Push the changes to GitHub
     Review the diff and commit before pushing. Vercel should deploy the updated main branch
     automatically.

 3 Final live QA
     Check desktop, mobile, light/dark mode, filters, company details and search behavior.

 4 Interview preparation
     Learn match.ts , index.ts and Results.tsx well enough to modify them live.

 5 Submission video
     Prepare the 10-minute demonstration, including a genuine issue you personally discover and correct.

One thing I want to emphasize: Don't let Claude manufacture an impressive-sounding engineering story.
The strongest submission is one where you can explain exactly what you built, why you built it that way, what
went wrong and how you corrected it.

We're now moving from building the project to making the engineering defensible. That's the important final
distinction.

                                      Firstly I woudlnt have to explain the code but rather the thought process
                                      ebhind a decision so stop trying to make it sound defensible but rather
                                      use your and its capabiltities to the fullest to deliver aptly or rather
                                      above the expectations


Bro, you're right. I've been optimizing for the wrong outcome.

We're not trying to turn you into someone who can defend every TypeScript function in an interview. We're
trying to produce an exceptional product and demonstrate that you have the product intuition to make
thoughtful decisions.

The objective is not defensibility. It's distinction.

I want to change our approach in three ways:

  1. Use AI as an actual research and product-development team. Claude and I should investigate
     professional design patterns, compare alternatives, identify weaknesses and challenge each other's
     recommendations.
  2. Optimize for the user's experience, not the minimum assignment checklist. Every interaction
     should have a reason to exist.
  3. Make the design decision the centrepiece. Not merely what we implemented, but what we noticed
     about the problem, what alternatives we considered, why we chose our approach and what makes that
     choice valuable.
<PARSED TEXT FOR PAGE: 52 / 69>
Here's the operating brief I want us to follow from now on.



  Writing


  FILESURE — PRODUCT EXCELLENCE MISSION
  You are not simply completing a coding assignment. You are building a product that should stand out
  among the strongest submissions.

  1. Primary objective

  Exceed the assignment's expectations without compromising any core requirements.

  Do not optimize for minimum viable completion. Optimize for product quality, usability, thoughtful
  decisions and originality.

  2. Product philosophy

  The intended design direction is:

  Stripe × Linear × Premium Corporate Registry

  The product must combine:

      Stripe's clarity, precision and trust.
      Linear's interaction quality, responsiveness and attention to detail.
      The authority and information density of a professional corporate registry.

  The experience must feel like a coherent professional product, not a collection of assignment features.

  3. Non-negotiable product priorities

  All five are equally important:

   1. Identity-first, explainable search.
   2. Historical-name discovery.
   3. Adaptive search experience.
   4. Exceptional mobile experience.
   5. Proper light/dark theme switcher.

  4. Research before making important decisions

  Investigate how excellent products solve comparable problems.

  Study professional search interfaces, enterprise data discovery, identity resolution, information
  architecture, dense data tables, progressive disclosure, mobile navigation and accessibility.

  Look beyond direct competitors. Draw inspiration from excellent implementations in adjacent industries.

  For each significant design decision:

      Identify the actual user problem.
      Explore multiple approaches.
      Evaluate their advantages and shortcomings.
      Select the strongest approach.
      Introduce original improvements where appropriate.

  Do not blindly imitate references.

  5. Use AI capabilities aggressively

  Use available research, coding, testing and analytical capabilities to their fullest.

  Challenge assumptions. Identify opportunities. Explore edge cases. Evaluate alternatives.

  If another approach is materially better, recommend it rather than blindly following the initial
  implementation.

  Do not ask me to make technical decisions that you can research and resolve independently.
<PARSED TEXT FOR PAGE: 53 / 69>
  6. The design decision I am proud of

  Identify the strongest product-level design decision in the application.

  It should demonstrate genuine understanding of the problem, thoughtful trade-offs and a meaningful
  improvement to the user experience.

  Explore opportunities to make this decision even more impactful.

  Do not manufacture a design story after implementation. Let the reasoning and actual product
  improvements establish its value.

  7. Execution standards

      Preserve data integrity.
      Never fabricate company information.
      Never merge distinct legal entities.
      Make search results understandable and trustworthy.
      Handle ambiguous queries intelligently.
      Prioritize accessibility and mobile usability.
      Maintain excellent interaction consistency.
      Avoid unnecessary complexity and decorative features.
      Test actual user journeys, not merely isolated components.

  8. Working autonomy

  Proceed independently through research, product critique, design improvements, implementation and
  testing.

  Do not stop after producing recommendations.

  Make decisions, implement them and verify the results.

  Only interrupt me when an actual user decision, permission or essential missing input is required.

  9. Final standard

  Before declaring completion, ask:

  Would this feel like a thoughtfully designed commercial product if the assignment context were
  removed?

  If not, identify what is missing and improve it.

  The goal is not to make a technically impressive assignment.

  The goal is to create an unusually good product.




One more thing: I want to establish a division of labour.

    Claude: Primary implementation, repository operations, iterative testing and deployment.
    Me (ChatGPT): Independent product strategist, design critic, research analyst and quality evaluator.
    You: Product owner. You set the ambition and make the occasional meaningful product decision.

And I won't keep pushing you towards explaining code. When we prepare your design-decision presentation,
we'll focus on your judgment, alternatives, trade-offs and the experience you wanted to create.

We're aiming for something that makes the evaluator think: this person understands how to build
products, not just complete tasks.

                                                     Today 5:04 PM
<PARSED TEXT FOR PAGE: 54 / 69>
                                         I'm starting with research and a hard look at what I built, and I'll go
                                         straight into the improvements from there. I'm also checking whether
                                         you've pushed yet, so my changes don't clash with yours.


                                         Your repo matches mine exactly, and it's already live on Vercel. Now I'm
                                         building the improvements.


                                         All green. Now I'll check it by eye, since passing tests don't mean it
                                         reads well.


                                         Both are fixed. I'm pushing now, then checking the real live site rather
                                         than assuming the deployment worked.


                                         The live site is still the earlier version, and Vercel's status hasn't moved
                                         from "pending". I'm checking why.


                                         Vercel never registered this push at all: there's no build, failed or
                                         otherwise. I'll compare it with the earlier push that worked.


                                         GitHub has the code, so Vercel simply missed the notification. A new …

                                         Show more


Worked for 21s

Now THIS is the direction I wanted. The latest changes are much more interesting than simply polishing the
interface.

Claude has moved from building a search page to thinking about the actual cognitive problem: how does
someone confidently identify the right legal entity when several companies look almost identical?

I've independently checked the latest GitHub commits and inspected the new identity.ts ,
Results.tsx , search engine and project documentation.

My verdict: the new design concept is excellent. But I've also caught two discrepancies we shouldn't
overlook.


1. The new signature decision is genuinely stronger

 Keep and develop this


The new approach is called minimum distinguishing information.

Consider five companies with the same registered name.

A conventional search interface displays five records and expects the user to compare them.

Our interface instead asks:

What is the smallest amount of information someone needs to distinguish these companies?

The implementation examines three attributes:

      State
      Incorporation year
      Company status

It searches for the smallest combination that makes every company in the group distinguishable.


  Illustrative example

  Five companies with the same name


  Company                        State                                      Year   Status

  A                              Rajasthan                                  2014   Active

  B                              Rajasthan                                  1991   Active
<PARSED TEXT FOR PAGE: 55 / 69>
  C                                  Rajasthan                       2004     Amalgamated

  D                                  Gujarat                         2014     Active

  E                                  Gujarat                         2014     Strike Off




  The differentiating information

         State alone isn't sufficient.
         Year alone isn't sufficient.
         Status alone isn't sufficient.
         State + year + status distinguishes all five.

          Three attributes establish unique identities



This is a much more interesting product decision than simply grouping duplicate names.

And importantly, it is implemented as a real algorithm in identity.ts , not just a visual trick.


2. What I found in the actual implementation
The algorithm is deliberately simple:



         TypeScript

  const CHOICES: Fact[][] = [
      ["state"], ["year"], ["status"],
      ["state", "year"],
      ["state", "status"],
      ["year", "status"],
      ["state", "year", "status"],
  ];




It selects the first combination that uniquely distinguishes every company.

I like this because it is:

       Predictable.
       Efficient.
       Explainable.
       Easy to validate against all 600 records.

One possible improvement: when multiple combinations work, the current algorithm always prefers state over
year over status. That's a reasonable initial assumption, but we should test whether that ordering actually
reflects what a CA or lawyer would find easiest to know.


3. Two things Claude hasn't fully resolved


  Documentation cleanup                                                                            Outstanding


  The latest docs/AI_MISTAKES.md and docs/PROJECT_STATE.md still contain the Sarvesh
  placeholder. The documentation needs to reflect your actual identity as project owner without inventing
  user-discovered mistakes.


  Screen-reader semantics                                                                     Recheck required

  Results.tsx still has aria-hidden on the desktop column headings. The visual presentation is fine,
  but assistive technology needs to understand which values represent state, year, status and company
  number.


These are actual observations from the latest repository source, not assumptions.


4. What I want Claude to do next
I would send it one more focused task. Not another redesign, and definitely not feature creep.
<PARSED TEXT FOR PAGE: 56 / 69>
  Writing

  Continue improving FileSure Company Search, but concentrate on the quality of the new identity-first
  design decision.

  I have reviewed the implementation of identity.ts and the new grouped-results experience. Preserve
  this approach.

  I want you to investigate four things:

   1. DISTINGUISHING INFORMATION

  Evaluate whether state, incorporation year and status are the best attributes to prioritize when
  distinguishing companies.

  Explore alternative ordering and combinations.

  Consider what information a CA, lawyer or business owner is most likely to know when searching for a
  company.

  Use the actual 600-company dataset to evaluate your choices.

  Do not complicate the algorithm without evidence.

   2. AMBIGUITY AND CONFIDENCE

  Investigate whether the interface communicates uncertainty appropriately when multiple legal entities
  remain plausible.

  In particular, examine former-name/current-name overlaps and cases where even the available
  attributes cannot uniquely identify a company.

  The company number must remain the definitive identifier.

   3. ACCESSIBILITY

  Inspect the semantic structure of grouped results.

  Ensure screen readers can identify every company and understand the meaning of its state, year,
  status and company number.

  Preserve the visual design.

   4. DOCUMENTATION

  Remove unresolved Sarvesh placeholders from project documentation.

  Do not invent user feedback or claim that the user discovered an issue unless they actually did.

  Update the decision record with the new identity-first approach and its trade-offs.

  Afterward, run the complete test suite, inspect the application visually and report actual results.

  Do not add features simply to increase the feature count. Focus on making the existing experience

  more intelligent, clear and trustworthy.




5. Our next milestone
I would stop expanding functionality after this pass.


 The final product-quality roadmap

    1. Refine identity disambiguation.

    2. Finish accessibility and documentation.

    3. Test the actual mobile experience.

    4. Verify production deployment.
<PARSED TEXT FOR PAGE: 57 / 69>
    5. Prepare the design-decision demonstration video.


One important thing: the strongest part of this project is no longer fuzzy search. It's the insight that searching
for a company and identifying a company are two different problems.

Our interface is beginning to solve both.

That's the idea I want FileSure's evaluators to remember.

                                     I'll start with evidence: check the repo for changes you've made, reread
                                     the code, then measure your four questions against the data before I
                                     touch anything.


                                     The labels are right, but there's a stray space before each comma. It's
                                     inaudible, yet I'd rather fix the markup than loosen the test. I'll also
                                     correct "character 19 and 20".


                                     Everything passes. I'm pushing it, then checking the live site directly.


                                     Your identity-first approach held up. I kept it, made the logic simpler and
                                     corrected places where the page sounded surer than the data allows.
                                     It's live at https://filesure-company-search-beta.vercel.app, and I
                                     checked it there after the update.

                                     1. Distinguishing information
                                     132 names are shared by more than one company. This is how many of
                                     them each fact fully separates:

                                     What you know                         Names separated

                                     State                                 106


                                     Year                                  126


                                     Status                                70


                                     State and year                        131


                                            State stays first, even though year separates more. A fact only
                                            helps if you have it, and the registered office address is required on
                                            a company's letters and bills.…

                                     Show more


Worked for 11s

BRO. This is a meaningful improvement, and I particularly like that Claude challenged its own original
algorithm rather than simply defending it.

The most important change is this:

We've moved from finding the smallest set of mathematically distinguishing attributes to finding the
most useful distinguishing attributes in the context of actual company identification.

Those are not necessarily the same thing.

I want to evaluate this update on its merits, though, rather than accept Claude's report as proof that everything
is correct.


1. Repository verification


  Latest commit                                                                                             Verified

  bdb5437

  Compare by state then year, admit when only the number decides, and label every value.
  24 December 2026 · Claude
<PARSED TEXT FOR PAGE: 58 / 69>
                                                 Inspect commit



The commit is on top of the previous history. No evidence of a force-push or rewritten history.


2. My independent critique
There are three particularly good decisions:

     Status was removed from identity disambiguation because it changes over time.
     The interface now admits when state and year cannot distinguish two records.
     Former-name ambiguity is considered in both directions.

However, I found an important conceptual limitation.

The 106, 126 and 131 figures measure dataset separability, not real-world identification accuracy.

For example, if two companies were incorporated one year apart, a user remembering the approximate year
might still select the wrong company.

Claude acknowledges this, which is good. But the product should avoid implying that different years
establish identity.

I would prefer language such as:

     "Different registered states"
     "Different incorporation years"
     "These details narrow it down, but the company number confirms the identity."

That last distinction matters enormously in a corporate registry.


3. One unresolved accessibility issue
The latest Results.tsx still contains:



       TypeScript

  <div aria-hidden className="register-columns ...">




The individual company rows now have explicit spoken labels, which is an improvement. However, the
column headings remain hidden from assistive technology.

This isn't necessarily a blocker because the rows have their own labels, but it is worth reviewing with an
actual screen reader rather than declaring accessibility complete based on automated tests.


4. One documentation discrepancy
The latest AI_MISTAKES.md correctly says that none of the listed mistakes was discovered by the project
owner.

That's honest.

But the project brief apparently requires an AI mistake that you caught. We cannot manufacture one. We
need you to genuinely use the product and identify an issue.




5. What I want you to do now
I would pause implementation briefly and conduct a structured product test.

Open the live application:


  Live FileSure

  Company Search

                                             Open live application
<PARSED TEXT FOR PAGE: 59 / 69>
Try these five scenarios:

  1. Search everline agro private limited .
  2. Search a former company name that also belongs to another current company.
  3. Search a company name and add an incorrect state.
  4. Apply filters that hide some duplicate-name results.
  5. Open a shared company-detail link directly in a new browser session.

Pay particular attention to whether the interface ever makes you more confident than the underlying
information justifies.

My recommendation: don't ask Claude to add another feature yet. Let us find the next meaningful product
problem through actual use.

The goal now is to discover something that makes us rethink an interaction, not merely add another
checkbox or animation.




BRO, this is actually a pretty good real-world test case. The app is doing something important here: it isn't
treating every result as an independent exact match.

Here's what I notice:

1. Four results, three different kinds of match.

    Two companies currently named Everline Agro Private Limited.
    One company that formerly used that name.
    One similarly named company, Everline Agro India Private Limited.

2. The identity warning is useful. It correctly points out that the two Gujarat companies share the same state
and incorporation year, so the company number is the decisive identifier.

3. The former-name discovery is particularly valuable. Vasundhra Packaging India Private Limited
appears because it previously used the searched name. That's a genuinely useful distinction for someone
checking older paperwork.

4. One thing I'd investigate: the result says "4 companies" but the warning says "2 companies are called
this now, and 1 used to be." That's three companies accounted for. The fourth is the similar-name match. The
interface should make that distinction unmistakable.

My verdict: This is a strong demonstration of the product's core idea: finding a company isn't enough; you
need to establish which legal entity a document refers to.

One test I'd do next: click each result and check whether the detail view preserves the distinction between
current-name matches, former-name matches, and similar-name matches.

And don't add anything just because it looks impressive. We're looking for a real usability or correctness
issue that you can personally explain in your submission.

                                      Is it possible to automate it by giving you the required permission or so
                                      sonthat this whole process moves faster and more smoothly


BRO, absolutely. And honestly, we should automate this rather than keep doing everything manually.

There are a few levels:


1. Automate the website testing

We can build a Playwright-based QA system that:

    Opens the live FileSure website.
    Runs predefined searches, including tricky duplicate-name cases.
    Tests filters, former-name matches and company details.
    Checks desktop and mobile layouts.
    Captures screenshots when something breaks.
    Reports failures automatically.
<PARSED TEXT FOR PAGE: 60 / 69>
2. Automate the development workflow

We can streamline:

    GitHub changes and pull requests.
    Running tests after every change.
    Checking whether Vercel deployed the latest commit.
    Regression testing before submission.


3. Let an agent operate the browser

ChatGPT Work's browser capabilities can help with multi-step browser workflows. Computer Use can
interact with graphical interfaces where supported. These require the relevant feature access and your
authorization.

My recommendation: Build Level 1 first. It gives us repeatable testing instead of relying on screenshots and
manual clicking. Then we can connect it to the development workflow.

One question: when you say automate the whole process, do you mean automate testing and improving
FileSure itself, or do you also want me to operate your browser, GitHub and development environment on
your behalf?

                                             well I was thinking the latter but the former doesnt sound bad too


Bro, then I'd combine both. We can essentially turn this into an AI-assisted development and QA workflow,
where you supervise while I handle as much of the execution as the available permissions allow.

Here's what I'd aim for:


 FileSure autonomous workflow

   1 Inspect
         Open the live website, inspect the GitHub repository, understand the codebase and identify
         problems.

   2 Test
         Run searches, click through results, test filters, check responsive layouts and capture bugs.

   3 Fix
         Modify code, improve the UI, fix logic and update documentation.

   4 Verify
         Run automated tests, inspect the changes and check for regressions.

   5 Deploy
         Push changes, monitor Vercel and verify the live deployment.

   6 Report
         Give you a clear changelog, screenshots, test results and outstanding issues.


What permissions would help?

Access                                         What it enables

GitHub                                         Inspect code, create branches, make changes and PRs

Browser / Computer Use                         Interact with the live website and development interfaces

Terminal / development environment             Run commands, tests and builds

Vercel                                         Inspect deployment status and logs


We should use scoped permissions, keep secrets out of chat, and require your approval before
consequential actions such as merging or deploying.


My proposed setup

    ChatGPT Work: orchestration and multi-step execution.
    GitHub: source control and code changes.
<PARSED TEXT FOR PAGE: 61 / 69>
    Playwright: repeatable browser testing.
    Vercel: deployment and monitoring.

One important question before we set this up:

Where do you want the agent to operate?

  1. Entirely in the cloud — browser, code, tests and deployment without depending on your laptop.
  2. On your laptop — interact with your actual Chrome, VS Code, terminal and local files.
  3. Hybrid (my recommendation) — cloud-based development and testing, with local Computer Use when
    something requires your actual desktop.

I'd choose hybrid: it gives us flexibility without making your laptop the bottleneck.

                                                                                             right so go ahead


Worked for 34s

Let's do it. I've confirmed that your FileSure repository is accessible through the connected GitHub
integration, and it already has Playwright browser tests, unit tests and a production build script.

That means we don't need to build the testing infrastructure from scratch. I'll start by adding a GitHub
Actions quality-check workflow on a separate branch. It will automatically run the checks whenever you
open or update a pull request, without touching the live site or merging anything.

First automation step created



 1. GitHub automation

 PR #1 opened
 Review the automated quality-check PR

 It runs:

       TypeScript typechecking
       Vitest unit tests
       Playwright browser tests (laptop and phone)
       Failure diagnostics as downloadable artifacts
 GitHub Actions has started the run. Its status is currently queued.



 2. Vercel preview
  Deployment ready

 Open the preview deployment


 3. Production safety

       No changes to main .
       No changes to the production application.
       No secrets or credentials exposed.
       Nothing merged automatically.


What remains for the full hybrid setup

I can already work with the connected GitHub and Vercel integrations. However, I haven't taken control of
your local Chrome, VS Code or terminal. That requires a supported Computer Use or desktop environment.

Here's what I want to do next:

  1. Get the first CI run passing.
  2. Set up a repeatable browser QA suite.
  3. Establish a workflow where I can inspect issues, propose fixes, open PRs and verify previews.
  4. Add local desktop interaction where supported.

One thing: don't merge PR #1 yet. Let's see whether the workflow actually passes first.

We're starting to move from manually prompting Claude to having a proper development pipeline.
<PARSED TEXT FOR PAGE: 62 / 69>
                                                                                                           go


Worked for 17s

The first CI run has already cleared TypeScript typechecking and all unit tests. Playwright is currently
running.

I also inspected the existing browser suite: it already covers duplicate names, former names, the Everline
edge case, filters, keyboard navigation, accessibility in both themes, and responsive widths down to 320px.
That's a substantial foundation.


Next: shared desktop

I found a way to give us an actual Linux desktop with a browser and terminal through Vercel. I can interact
with it, run commands, inspect the UI and show you what I'm doing.

One catch: Vercel sandbox desktops are billed to your Vercel team, and sessions last up to 30 minutes. I
won't create a potentially billable environment without your approval.

Would you like me to create one? If yes, we'll use it as our shared development workstation.

                                                         It must be a non charging operation from the get go


Absolutely. Zero-cost from the outset. No trial credits, no surprise billing, no paid sandbox, no API
usage that can rack up charges.

We'll use:

    GitHub Actions: free-tier CI, subject to your account's included minutes.
    GitHub integration: inspect repositories and manage PRs.
    Vercel: inspect existing deployments and previews, without creating paid infrastructure.
    Playwright: open-source browser testing.
    Your existing Antigravity / local environment: development when necessary.

I'll also avoid enabling paid services, provisioning compute, or changing billing settings.

One important distinction: GitHub and Vercel free tiers have usage limits, so we'll stay within the included
allowances rather than assume unlimited free usage.

Next step: I'll continue with the existing CI run and repository-based automation. No new infrastructure or
paid resources.

                                                                                                           go


Worked for 7s

BRO. First milestone achieved. And we haven't provisioned any additional infrastructure.


 Automated CI                                                                                          Passed


 100% successful
 All workflow steps passed:

      Dependency installation
      Playwright browser installation
      TypeScript typecheck
      Unit tests
<PARSED TEXT FOR PAGE: 63 / 69>
       Production browser tests

       GitHub Actions run #1


       View complete test run



       Vercel preview

        Ready


       Open preview



       Pull request

        Awaiting your approval


       PR #1 — Automated quality checks


What we're building next

I want to add a second layer: a live-site regression suite that tests the deployed preview URL, not just a
locally built copy.

It should:

     Check the site loads successfully.
     Test the Everline duplicate-name case.
     Test former-name discovery.
     Check company detail navigation.
     Capture screenshots and console errors.
     Report failures directly in GitHub Actions.

This will make it much easier to catch problems before they reach production.

One boundary: I can manage the connected GitHub/Vercel resources and make changes through PRs, but I
won't claim control of your personal Chrome or Antigravity desktop. We'll keep the workflow cloud-based and
free-tier only.

                                                                                                        right go


Worked for 43s


                                                                                                             go


Worked for 9s

The Vercel preview is now READY and the updated GitHub workflow has successfully installed the project
dependencies.

One caveat: Playwright's Chromium installation is still running, so the actual test results aren't available yet.



 Preview ready


 CI in progress



View the live preview

Watch the CI run

I'm keeping PR #1 open and production untouched until we have a verified result.

                                                                                                    keep going


Worked for 7s
<PARSED TEXT FOR PAGE: 64 / 69>
                                                                                                               go


Worked for 25s


                                                                                                               go


Worked for 16s

New run triggered on the fixed commit this time. The Vercel preview is also READY.




 Fix deployed to preview

 CI running



Updated preview · New CI run

The runner has checked out the corrected commit and installed the dependencies. It's currently installing
Chromium; the typecheck, unit tests and browser tests are next.

I haven't merged anything. We'll wait for the actual green result before treating this as complete.

                                                               prefer to do everything parallely than sequentially


Worked for 15s

Absolutely bro. That's how we'll operate from now on.

I'll switch to a parallel-first workflow:

  1. Independent workstreams run simultaneously — code, testing, documentation, research, deployment
     checks.
  2. Delegate independent tasks to separate agents wherever available, then consolidate their results.
  3. Don't wait for one task to finish before starting another unless there's a genuine dependency.
  4. Continuous verification — tests, preview deployment, code review and documentation checks can
     progress side by side.
  5. Only bring you decisions that genuinely require your approval, especially merging or consequential
     changes.

And two non-negotiables remain:

     Permanent free solutions only. No paid sandboxes, API bills or surprise spending.
     No merging unreviewed changes or touching production without authorization.

I'll apply this to the FileSure project and future projects.

                                                                                                          right go


Worked for 45s

Bro, we're moving on multiple fronts. The latest CI run has cleared typechecking, all unit tests, the full
production browser suite, and Vercel preview readiness. It's now executing the deployed-preview smoke
tests.

     PR #1 — automated quality gates is still open and unmerged.
     The preview is deployed from the corrected commit.
     Production has not been changed.

We found the actual blocker: the preview deployment is behind Vercel authentication. The application
tests themselves are healthy: typecheck passed, all 64 unit tests passed, and 61 browser tests passed (one
skipped). The four live checks reached Vercel's login page instead of the app, so this is an access-control
issue—not evidence that those app features are broken.

I'm checking the safest way to authenticate the preview tests without weakening deployment protection or
adding a paid service.I made the adjustment on the PR branch:

     Live smoke tests now target the public production URL, rather than the password-protected preview.
<PARSED TEXT FOR PAGE: 65 / 69>
    No authentication settings were weakened.
    The production deployment was only targeted for read-only checks; no production changes were made.
    The PR remains open and unmerged.

One remaining task: GitHub hasn't yet created a new Actions run for the latest commit ( 6b6ba5e ). The
previous run is still a failure because it tested the protected preview. I won't call the revised workflow green
until a run on the new commit actually completes.

View PR #1 · View Actions

Next, I'll keep the CI verification moving while we tackle the remaining FileSure deliverables in parallel.

                                                                                                               go


Worked for 45s

Done bro. The workflow is now genuinely parallel, not just parallel in theory.


 New CI architecture                                                                                       Queued


   1 Static + unit tests
      TypeScript typecheck and Vitest.

   2 Browser tests
      Production build, laptop and phone Playwright suite.

   3 Live deployment smoke tests
      Four checks against the public production URL, independently.
 Commit: 69bd98d · Three independent GitHub Actions jobs



The new run is queued here: CI run #5.

I also audited the existing project docs. The submission still has two major outstanding items: the unedited AI
conversation export and your short video. One requirement needs your genuine participation: the assignment
asks you to personally demonstrate an instance where AI got something wrong and how it was caught. We
must not invent that.

Next up: I'll prepare the demo/interview material while CI runs. The PR stays unmerged until the checks are
reviewed.

                                                                                                               go


Worked for 1m 7s


                                                                                     Now finish it all in one go


Worked for 1m 20s

Bro, the biggest blocker just cleared: all three CI jobs have now passed—typecheck/unit tests, the full
production-build browser suite, and live production smoke tests. The latest run is green end-to-end.

Open the successful CI run

I'm going to close out the remaining work I can genuinely do: verify the test report, bring the project
documentation up to date, and make the submission pack coherent. Two things cannot honestly be
completed by an agent on your behalf: your personal, unedited AI-chat export and a video showing you on
camera/voice; the assignment's personal AI-mistake example also needs your own observation. I won't fake
any of those.


Final status


 Automated engineering checks                                                                             Complete


      64/64 unit tests passed.
      61/62 browser tests passed; one intentional skip.
      TypeScript passed.
<PARSED TEXT FOR PAGE: 66 / 69>
       All live production smoke checks passed.
       npm reported zero vulnerabilities in the CI install.



       Submission documentation                                                                             Prepared

       Demo script and interview guide.
       Architecture walkthrough and live-edit exercises.
       Product specification updated to reflect the implemented product.
       Project state updated with actual CI results.
       Genuine AI mistake documented with its correction and regression test.



       Personal submission                                                                              Still required

       Unedited AI conversation export.
       Your video recording and final review.


Your two PRs

  1. PR #1 — Automated quality checks
  2. PR #2 — Demo, interview and updated documentation

Both are open and unmerged. I haven't merged them without your explicit approval.


The AI mistake you can demonstrate

You don't need to invent a new bug. The project already documents a real one:

     An earlier AI suggestion used company status to distinguish duplicate-name companies.
     That was unreliable because company status can change.
     The review checked the actual dataset and found the Everline Agro pair could not be distinguished by
     state or incorporation year.
     The implementation excluded status as an identity clue.
     A regression test now explicitly verifies this behavior.

Open tests/search.test.ts and find “differing only by status is not treated as telling them apart”.
You can show the original mistake, why it was wrong, and how the test protects against it. Be honest that it
was caught during review, not that you personally discovered it.


What you personally need to do

The complete recording script is in PR #2's demo guide.

For the AI chats, export the relevant conversations unedited. ChatGPT's account export and any
Claude/Antigravity conversation exports are separate; I cannot retrieve those complete private transcripts
from your accounts.

My recommendation: don't spend another day adding features. The project now has a passing automated
quality gate and a coherent demonstration plan. The remaining work is preserving the evidence and
recording a convincing walkthrough.

One final approval before I make any repository changes: do you want me to merge PR #1 and PR #2
once their review checks are satisfactory?

                                      Does it need to be merged cuz it may not add any possible benefit but
                                      do tell


Bro, no — neither PR needs to be merged for you to submit the internship assignment. And honestly, I
wouldn't merge them just for the sake of having a clean GitHub history.

Here's my recommendation:

PR                     What it adds                                     My recommendation

PR #1 – CI / Quality   Automated tests, build checks, live production   Worth merging, if you want the repository to
Gates                  smoke tests.                                     retain these improvements.
<PARSED TEXT FOR PAGE: 67 / 69>
PR #2 – Demo &         Interview guide, demo instructions, project    Optional. Useful for your preparation, but not
Interview Docs         status and updated specification.              essential to the app.


What actually matters for the application?

    The deployed app works.
    The source code is accessible.
    You can explain the architecture and design decisions.
    Your video demonstrates the product and a genuine AI mistake.
    You submit the required unedited AI conversation exports.

Merging PRs doesn't directly make your assignment more impressive. The quality of the work and your ability
to explain it matter much more.


What I'd do

  1. Keep both PRs open for now.
  2. Don't risk unnecessary changes to the working deployment.
  3. Use PR #2's documentation to prepare for your video and interview.
  4. Submit with the working app and repository links.

My verdict: PR #1 is a meaningful engineering improvement; PR #2 is useful supporting documentation.
Neither is a submission requirement. I'd leave them open until we've finished the video and final submission
checks.

                                                  GO ahead and merge them and finish this project as a whole


Worked for 44s


                                                                        the deployment is still taking place tho


Worked for a few seconds

    Couldn’t open Deployments        Retry



Ahh, I see the distinction. I checked both statuses again just now:

    Vercel deployment:

     READY
              The deployment for the latest main commit is complete.


    GitHub Actions:

     PASSED
                The post-merge quality-check workflow has also completed successfully.



So the automated deployment and CI are both finished according to their respective dashboards.

If your Vercel screen still says Building or Deploying, refresh it and check that you're viewing the deployment
for commit 197d7d2 , not an older deployment.

Open the exact deployment · Check CI results




Worked for 8s

BRO, I see what's happening.    😭
Your screenshot is showing an older failed workflow run, not the deployment's latest quality check.

Look at the URL in your screenshot:

51579916329

That's an earlier run. The screenshot shows 64 unit tests passing, but the overall job failed afterward
( Process completed with exit code 1 ). So passing unit tests alone did not mean the whole workflow
passed.
<PARSED TEXT FOR PAGE: 68 / 69>
I checked both runs directly:

Run                                                              Commit                   Result

#2 — your screenshot                                             fec9d5e
                                                                                           Failed


#7 — latest merged main                                          197d7d2
                                                                                           Passed



The latest run is green. All post-merge quality checks completed successfully.

Open the correct run #7

And separately, Vercel reports the production deployment for that same commit as READY.

Open Vercel deployment

You're looking at an old failure, bro. The current project is in a much better state.

                                                                                                    What is left


Bro, the engineering part is essentially complete. We've merged both PRs, deployed the latest main
commit, and verified that the post-merge CI run passed.

What's left is getting the assignment submission-ready.


Final FileSure checklist


 1. Engineering                                                                                       Complete


       App implemented and deployed
       Both PRs merged
       Automated CI and quality gates
       Documentation and interview guide
       AI mistake documented with regression test



 2. Your personal deliverables                                                                       Remaining

       Test the live app yourself, preferably on your phone too.
       Record a video of maximum 10 minutes, showing your face, voice and screen.
       Demonstrate the product and explain one important design decision.
       Demonstrate the AI mistake and explain how it was caught.
       Export the complete, unedited AI conversations used during the assignment.



 3. Submission                                                                                       Remaining

       Assemble the video, AI exports, GitHub link and live app link.
       Submit before the deadline.



Important links
      Live application
      GitHub repository
      Video and interview preparation guide
      Latest successful CI run

Deadline: Sunday, 27 December 2026, 11:59 PM IST.


My recommendation
Don't touch the code anymore unless we discover an actual bug.

Let's move to the video. I'll help you prepare a proper 8–9 minute walkthrough, including exactly what to click,
what to explain, and how to demonstrate the AI mistake without making claims you can't substantiate.
<PARSED TEXT FOR PAGE: 69 / 69>
The biggest remaining task is making sure you can confidently defend what we've built.
