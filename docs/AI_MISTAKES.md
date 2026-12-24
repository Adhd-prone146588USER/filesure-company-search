# Where the AI got it wrong

Real cases only. Each says who or what caught it.

| # | Mistake | How it was caught | Fix |
|---|---|---|---|
| 1 | The project spec called an overlap count of 30 wrong and replaced it with 29. Both were right: 30 records, 29 names. Neither treated "Pvt Ltd" as "Private Limited", which gives 53 and 49. | Claude recounted from the CSV during the audit | Names are normalized first; all four figures are tests |
| 2 | Claude allowed no typos in words under four letters, so "ago" never found "Agro". Its hand-picked examples all passed. | A test that misspells all 600 company names | Three-letter words may have one typo |
| 3 | Claude's first engine took about 18 ms a search because it kept comparing the same word pairs. | The same test timed out | Answers are remembered within a search: about 2.5 ms |
| 4 | The label "different ending" appeared when the person had typed no ending. | Claude reading real output | Reworded to "Matches registered name" |
| 5 | On phones, the company number ran off the edge of the details panel. | Claude looking at a screenshot | The number gets its own line on phones; a test checks seven widths |
| 6 | Screen readers were given different words from those on screen, which breaks voice control. | Automated accessibility test | The visible text is now what gets read |
| 7 | Claude's first page found nothing for "devgiri chemicals tamil nadu", then asked the person to press a button to run the search it already knew was right. | Comparing the page with published search research | Places, years and statuses are read automatically |
| 8 | The old-name notice was squeezed into half the width on phones. All tests passed. | Claude looking at a screenshot | Moved below the count, at full width |

Still needed: a mistake that Sarvesh finds himself while trying the page.
