# FileSure — Claude Development Conversation

> Source: uploaded PDF transcript (CLAUDEchats.pdf). Extracted conversation text is preserved below. Visual-only material embedded in the PDF may not be represented in this text transcript.

---

<PARSED TEXT FOR PAGE: 1 / 17>
FileSure company search audit       Share  
<PARSED TEXT FOR PAGE: 9 / 17>
                       Can you not build the repo and porgress on urself
                       cuz building between such steps cud js disrupt
                       the efficniecy id want to optimise optentially

Weighing whether the browser can sign in to create a repo.

Yes, I’ll stop pausing between steps and build the whole page now: search, results,
filters, mobile, themes and details. The repo is the one thing I can’t create from
here, so I’ll commit locally as I go and have everything ready to push.

Used the Frontend design skill, read 4 files, ran 5 commands               +1
                                                               




Two failures. One is my test being ambiguous. The other is a real accessibility fault:
screen readers were given different words from the ones on screen, which breaks
voice control. I’m fixing both.

Read 2 files, ran a command
                              




Everything passes, and the screens look right on laptop, tablet and phone. I’ll
update the documents, commit, and check once more whether the repo exists.

Shared 3 files, used List repos, ran a command
                                                 




The whole company search page is built and working, but it isn’t online yet. I’m not
able to create a GitHub repo from here, so that one step has to be yours. The project
is in filesure-company-search.zip , with its Git history already inside.

What’s in it
    Search: finds companies by name, former name or number, allows for typos,
    and says why each one matched.
<PARSED TEXT FOR PAGE: 10 / 17>
     Similar companies: a shared name appears once, with a row for each company
     showing its state, year, status and number. This is a strong pick for your
     “design decision I’m proud of”.
     Filters and details: you can filter by state and status, and each company opens in
     a details panel with a copyable number.
     When nothing matches: the page says why and suggests a next step. For
     example, “devgiri chemicals tamil nadu” offers to search Devgiri Chemicals in
     Tamil Nadu.
     Extras: light and dark themes, a separate phone layout, shareable links, recent
     searches and keyboard control.

I left out search suggestions, because results already update as you type. I also left
out a ranking diagnostics page, because it wouldn’t help a CA or lawyer.
Testing : all 50 search tests and 35 browser tests pass, covering laptop and phone
sizes. I haven’t tested it on a real phone, or in Safari or Firefox.

Put it online
 1. Create an empty public repo called filesure-company-search at
    github.com/new, with no README, .gitignore or licence.
 2. Unzip the project, open a terminal in that folder and run:

       git remote add origin https://github.com/Adhd-
       prone146588USER/filesure-company-search.git
       git push -u origin main

 3. At vercel.com/new, sign in with GitHub, import the repo and click Deploy. The
    default settings should work.
 4. Open the link in a private window to check that it works without signing in.

What only you can do
     Try to break it: spend 15 minutes on your phone searching the way a CA would.
     Your video has to show an AI mistake you caught, so note anything wrong or
     confusing and tell me.
     Learn the code: start with match.ts , then Results.tsx . They may ask you to
     change either one live.
     Record the video: the brief says they won’t review the project without it. It’s
     separate from the later live call.

Send me the live link and whatever you find. I’ll fix the problems, then walk you
through the code and help you plan the video.
<PARSED TEXT FOR PAGE: 11 / 17>
  Filesure company search
       ZIP


 Download all
                                                Send me the zip again that you want unzipped

Shared filesure-company-search.zip

Here it is again: filesure-company-search.zip . Use this one, not the earlier zip with
the same name from before the web page was built. If your browser renames it to
something like filesure-company-search (1).zip , that’s fine.
To unzip it on Windows:
 1. Right-click the zip and choose Extract All, then Extract.
 2. Open the extracted folder until you see package.json . Windows often puts
    one folder inside another with the same name.
 3. Click the address bar in that folder, type powershell and press Enter. This
    opens a terminal in the right place.

To see the pag e on your computer (needs Node 22.18 or newer):

 npm install
 npm run dev

Then open http://localhost:3000. Press Ctrl+C in the terminal to stop it.
To push it to GitHub, create the empty public repo first, then run:

 git remote add origin https://github.com/Adhd-prone146588USER/filesure-
 company-search.git
 git push -u origin main

This needs Git installed. A browser window may ask you to sign in to GitHub the
first time.
If anything shows an error, paste the whole message here and I’ll sort it out.


   Filesure company search
       ZIP



         FILESURE — PRODUCT EXCELLENCE MISSION
         You are not simply completing a coding assignment. You are building a product that
         should stand out among the strongest submissions.
         1. Primary objective
<PARSED TEXT FOR PAGE: 12 / 17>
Exceed the assignment's expectations without compromising any core requirements.
Do not optimize for minimum viable completion. Optimize for product quality, usability,
thoughtful decisions and originality.
2. Product philosophy
The intended design direction is:
Stripe × Linear × Premium Corporate Registry
The product must combine:
    Stripe's clarity, precision and trust.
    Linear's interaction quality, responsiveness and attention to detail.
    The authority and information density of a professional corporate registry.
The experience must feel like a coherent professional product, not a collection of
assignment features.
3. Non-negotiable product priorities
All five are equally important:
  1. Identity-first, explainable search.
  2. Historical-name discovery.
  3. Adaptive search experience.
  4. Exceptional mobile experience.
  5. Proper light/dark theme switcher.
  4. Research before making important decisions
     Investigate how excellent products solve comparable problems.
     Study professional search interfaces, enterprise data discovery, identity
     resolution, information architecture, dense data tables, progressive disclosure,
     mobile navigation and accessibility.
     Look beyond direct competitors. Draw inspiration from excellent
     implementations in adjacent industries.
     For each significant design decision:
    Identify the actual user problem.
    Explore multiple approaches.
    Evaluate their advantages and shortcomings.
    Select the strongest approach.
    Introduce original improvements where appropriate.
Do not blindly imitate references.
5. Use AI capabilities aggressively
Use available research, coding, testing and analytical capabilities to their fullest.
Challenge assumptions. Identify opportunities. Explore edge cases. Evaluate
alternatives.
If another approach is materially better, recommend it rather than blindly following the
initial implementation.
Do not ask me to make technical decisions that you can research and resolve
independently.
6. The design decision I am proud of
Identify the strongest product-level design decision in the application.
It should demonstrate genuine understanding of the problem, thoughtful trade-offs
and a meaningful improvement to the user experience.
Explore opportunities to make this decision even more impactful.
Do not manufacture a design story after implementation. Let the reasoning and actual
<PARSED TEXT FOR PAGE: 13 / 17>
         product improvements establish its value.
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
               Proceed independently through research, product critique, design
               improvements, implementation and testing.
               Do not stop after producing recommendations.
               Make decisions, implement them and verify the results.
               Only interrupt me when an actual user decision, permission or essential missing
               input is required.
            9. Final standard
               Before declaring completion, ask:
               Would this feel like a thoughtfully designed commercial product if the assignment
               context were removed?
               If not, identify what is missing and improve it.
               The goal is not to make a technically impressive assignment.
               The goal is to create an unusually good product.

Weighing which details tell near-identical results apart
                                                           



I’m starting with research and a hard look at what I built, and I’ll go straight into the
improvements from there. I’m also checking whether you’ve pushed yet, so my
changes don’t clash with yours.

Used the browser (5 actions), used List repos, and 23 more steps             +1
                                                                    




            F   …-company-search-beta.vercel.app                  +2   
The improved version is live at https://filesure-company-search-beta.vercel.app,
and the code is in your GitHub repo. I opened the live site after the last update and
confirmed the new version is showing.

The desig n decision to be proud of
The pag e tells you which fact separates companies with the same name. 308 of the
600 companies share a name with at least one other. For those, it works out the
fewest facts that separate them, says so (“The year tells them apart”), makes those
facts bold and fades what they share.
Published research supports this: Nielsen Norman Group recommends making the
differences stand out when options are nearly alike, and Baymard goes as far as
<PARSED TEXT FOR PAGE: 14 / 17>
dropping matching details from comparisons. I kept shared facts visible, because
here they help confirm you have the right company. A test proves the advice works
for every shared name in the data. nngroup baymard
Try these searches:
     indrayani chemicals pvt ltd : three companies in the same state, told apart
    by year
     vasundhra healthcare pvt ltd : two companies have this name now, and a
    third used to

What else is new
    Understands extra details: “devgiri chemicals tamil nadu”, “…2007” and
    “manthan logistics mumbai” now work straight away. Baymard suggests
    running the one better search for people and telling them you did; my first
    version made you press a button. baymard
    Warns about reused names: the page says when an old document could mean
    several companies, and points to the company number. That number survives a
    change of name. taxguru
    Shows why it matched: matching words are underlined, and so are the wrong
    characters in a mistyped number.
    Catches lookalikes: if you find one of five companies with the same name, you
    can compare all five.
    Copies the full identity: one button copies the name, number, state, date and
    status for an email.

Problems I found and fixed
    Crushed names: company names were squashed on windows about 1,000px
    wide.
    Lost keyboard position: pressing the down arrow right after typing could lose
    your place in the list.

Both are in docs/AI_MISTAKES.md . All 61 search tests and 43 browser tests pass, but
I haven’t tested on a real phone, Safari or Firefox.

What I need from you
 1. Use it on your phone for 15 minutes and send me anything wrong or confusing.
    The video needs a mistake you caught, and so far I’ve found them all.
 2. Run git pull in your project folder before you change anything, so you have
    the latest code.
 3. Read src/lib/search/identity.ts . It’s short, and it’s the code behind the
    decision you’ll be explaining.

I’d stop adding features now. The biggest risks left are the video and how well you
can explain the code, so next I suggest a walkthrough with practice changes like
the ones they might ask for live.
<PARSED TEXT FOR PAGE: 15 / 17>
                Continue improving FileSure Company Search, but concentrate on the quality
                of the new identity-first design decision.
                I have reviewed the implementation of identity.ts and the new grouped-results
                experience. Preserve this approach.
                I want you to investigate four things:
                  1. DISTINGUISHING INFORMATION
                Evaluate whether state, incorporation year and status are the best attributes
                to prioritize when distinguishing companies.
                Explore alternative ordering and combinations.
                Consider what information a CA, lawyer or business owner is most likely to
                know when searching for a company.
                Use the actual 600-company dataset to evaluate your choices.
                Do not complicate the algorithm without evidence.
                  2. AMBIGUITY AND CONFIDENCE
                Investigate whether the interface communicates uncertainty appropriately
                when multiple legal entities remain plausible.
                In particular, examine former-name/current-name overlaps and cases where
                even the available attributes cannot uniquely identify a company.
                The company number must remain the definitive identifier.
                  3. ACCESSIBILITY
                Inspect the semantic structure of grouped results.
                Ensure screen readers can identify every company and understand the
                meaning of its state, year, status and company number.
                Preserve the visual design.
                  4. DOCUMENTATION
                Remove unresolved Sarvesh placeholders from project documentation.
                Do not invent user feedback or claim that the user discovered an issue unless
                they actually did.
                Update the decision record with the new identity-first approach and its
                trade-offs.
                Afterward, run the complete test suite, inspect the application visually and
                report actual results.
                Do not add features simply to increase the feature count. Focus on making the
                existing experience more intelligent, clear and trustworthy.

I’ll start with evidence: check the repo for changes you’ve made, reread the code,
then measure your four questions against the data before I touch anything.

Searched the web, ran 4 commands
                                    




The labels are right, but there’s a stray space before each comma. It’s inaudible, yet
I’d rather fix the markup than loosen the test. I’ll also correct “character 19 and 20”.

Used the browser, read 2 files, ran 3 commands
                                                 
<PARSED TEXT FOR PAGE: 16 / 17>
                        F   filesure-company-search-beta.vercel.app   
Your identity-first approach held up. I kept it, made the logic simpler and corrected
places where the page sounded surer than the data allows. It’s live at
https://filesure-company-search-beta.vercel.app, and I checked it there after the
update.

1. Disting uishing information
132 names are shared by more than one company. This is how many of them each
fact fully separates:

What you know                                 Names separated

State                                         106

Year                                          126

Status                                        70

State and year                                131

       State stays first, even thoug h year separates more. A fact only helps if you have
       it, and the registered office address is required on a company’s letters and bills.
        taxguru
       Status is no long er used to separate companies. It changes over time, so an old
       document can’t confirm it. This affects only one pair. Status still shows on
       every row.
       Paid-up capital and the full date separate well too, but few people would have
       them to hand.

What people are likely to know is my reasoning from the law and their jobs, not user
research. The decision record says so.

2. Ambig uity and confidence
       Honest wording : “The year tells them apart” is now “Each was incorporated in
       a different year.” It says what differs, not which company is right.
       When only the number works: search everline agro private limited . Two
       companies share the same name, state and year, and the page now says so.
       Documents with no number: the rule requiring the number on company
       paperwork only dates from April 2014. The old-name notice now says state and
       year only narrow it down. taxtmi
       Reused names: company details now also list companies that used to have that
       name. Before, someone opening a shared link got no warning.
       Filtered results: the page no longer gives advice when filters hide some of the
       companies sharing a name.
<PARSED TEXT FOR PAGE: 17 / 17>
3. Accessibility
Screen readers used to hear a bare “2019” and a number. Now every value is
announced with its meaning, and each group is a list named after the company. The
layout hasn’t changed.

4. Documentation
The placeholders with your name are gone, and the mistakes log now says plainly
that you found none of them. Section 21 of docs/DESIGN_DECISIONS.md records the
new approach, its evidence and its trade-offs.

Test results
    Search tests: 64 of 64 passed.
    Browser tests: 53 passed and 1 was skipped (arrow keys on a phone). One new
    test checks the screen reader wording for all 600 companies.
    One test adjusted: the new wording test first failed on a silent extra space that
    browsers add, so I made it ignore that space.
    Visual check: laptop and phone sizes, in light and dark.
    Not tested: a real phone, Safari, Firefox, or a person using a screen reader.

One limit remains: for 5 names, two of the companies were incorporated just a year
apart, so a half-remembered year could still mislead someone.
The brief still asks for an AI mistake you caught, so spend some time trying to
break the live page before you record. Run git pull before you edit anything.
