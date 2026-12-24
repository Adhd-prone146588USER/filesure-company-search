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
| 9 | At about 1,000px wide, the company name was crushed to one word a line. Tests passed, because they only looked for sideways scrolling. | Claude opening the live site in another browser size | Columns start at 1,280px; a test now checks names at seven widths |
| 10 | Pressing the down arrow right after typing could lose your place, because the list was rebuilt on each letter. | A keyboard test that passed twice, then failed. Repeating it 15 times confirmed a timing bug | The list is kept and only updated |
| 11 | The page said "The status tells them apart" for two Everline Agro companies. Status changes over time, so it cannot confirm which company a document means. | Claude measuring each fact against the data, in a review the project owner asked for | Status is no longer used; the page says only the number separates them |
| 12 | The old-name notice said to check the company number, without saying what to do if a document has none. Companies have had to print it only since April 2014. | Claude checking the law during the same review | The notice says state and year only narrow it down |
| 13 | Company details warned about a reused name in one direction only. | Claude checking the same case from both sides | Details also list companies that used to have the name |
| 14 | Screen readers read out a year and a number without saying what they were. The automated accessibility check had passed. | Claude reading what is announced for each row | Every value is labelled; a test checks all 600 companies |

None of these was found by the project owner. Add an entry only when that really happens.
