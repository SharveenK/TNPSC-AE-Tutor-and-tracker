# Change Record

## 2026-12-11
- Initial setup: folder structure, syllabus tracker from official TNPSC Code 398 syllabus (10 units, 198 topics, all Not Started), empty indexes, revision and progress tracker skeletons.

## 2026-12-11 (website)
- Online class details recorded as "Not Provided" in Class_Links.md.
- GitHub Pages site files added: `_config.yml` (Cayman theme, mobile friendly), `search.md` + `assets/search.json` (site search). No class PDFs published.

## 2026-12-11 (diagnostic)
- Diagnostic baseline test prepared, then skipped by my choice. Recorded as not attempted (no score, not counted as a test or a missed day).

## 2026-12-12
- Daily log started (`05_Daily_Study_Log/2026-12.md`): class attended, Estimating Class 1, 1 hour done, no doubts.
- Class link added to Class_Links.md. Class 1 PDF listed as pending upload.
- Topics 10.11 and 10.12 set to Currently Learning; Day 1 recall due 2026-12-13.
- Provisional revision points added for Estimating Class 1 (from a chat outside the project; to be checked against the PDF).

## 2026-12-12 (Class 1 PDF)
- Class 1 PDF read in full (47 slides). Provisional Estimating Class 1 points replaced with full Tanglish notes.
- Added Unit 10 formula file (F10.1, F10.2), Unit 10 important values, Unit 10 PYQ file (11 class-slide PYQs, year unverified).
- PDF Index updated (PDF private, not committed). 10.15 Building valuation: definition taught, status kept Not Started.

## 2026-12-12 (PDFs)
- Added auto-built study PDFs from my own Markdown notes (never class PDFs): unit notes, unit formula sheets, Total Civil Notes, Total Civil Formula Sheet (`pdfs/`).
- `scripts/build_pdfs.py` includes only topics that are started/completed in the syllabus tracker; a GitHub Action rebuilds PDFs on every push to main and updates their last-updated dates only when content changes.
- Added PDF tracker + download page (`13_PDF_Downloads/README.md`) and download buttons on every unit page.
- `.gitignore` now blocks committing any PDF outside `pdfs/`, so private class PDFs stay out of the public repo.

## 2026-12-12 (Saturday weekly test)
- Saturday test (30 MCQs, Unit 10 Class 1 only, 27/30 = 90%) saved with key, answers and mistakes. Weak-point note added. Topic status unchanged (Currently Learning): one test is not mastery; Day 1 recall still due 2026-12-13.

## 2026-12-13 (Estimating Classes 2–4)
- Read in full: ESTIMATION CLASS 2 (33 slides), CLASS 3 (26), CLASS 4 (45) and ESTIMATE JDO QUESTIONS (32 pages). PDFs stay private (not committed).
- New notes: `02_Estimating_Class_02.md`, `03_Estimating_Class_03.md`, `04_Estimating_Class_04.md` (Unit 10). Class 1 notes unchanged except a "Next" link.
- Formula sheet: added F10.3–F10.11 (rate analysis, lead statement, centre line, long wall–short wall, deductions, plastering area, slab with projection, labour from out-turn, accuracy/units). Master Formula Index updated.
- Important values: 21 new Unit 10 rows. Deduction rules checked against IS 1200 Parts 3 and 12; slide typo "500 sq.m" corrected to 500 sq.cm.
- PYQ collection: 34 more class-slide/practice questions (#12–45) and 50 JDO 2023–2025 questions (labelled "per coaching compilation, not verified"). Flagged: JDO 2025 Q161 key (26.4 m³) vs my working 13.2 m³; Q154 vs Q156 sand keys disagree; RSJ unit kg vs quintal; electrical fittings points vs Nos.
- Daily log 2026-12-13, Class Links (3 links), PDF Index, syllabus tracker (10.11 last activity), unit README class table, revision tracker (3 new rows, Day 1 due 2026-12-14), progress tracker class coverage, home page "Latest update".
- Topic status unchanged: 10.11 Currently Learning (no recall check yet).

## 2026-12-13 (Sunday cumulative test)
- Sunday cumulative test saved: 50 MCQs on Unit 10 Estimating Classes 1–4, all questions with options, key, my answers, labels. Score 43/50 (86%, Strong); Class 3 section 79% (Moderate).
- New weak-topic note for Classes 2–4 (7 mistakes, decimal slip repeated from Saturday). Class 1 weak-point log updated (2 of 3 Saturday slips fixed).
- Sunday test index, progress tracker (score history, repeated mistakes), revision tracker bands, daily log updated.

## 2026-12-14 (Estimating Class 5)
- Read in full: ESTIMATION CLASS 5 (17 slides). PDF stays private (not committed).
- New notes: `05_Estimating_Class_05.md` (Unit 10): steel thumb rule, steel weight D²/162 with derivation, density table, cement bag volume, unit conversions, modular/traditional brick sizes, frog, wall thickness, bricks per m³. Class 4 notes unchanged except a "Next" link.
- Formula sheet: added F10.12–F10.15. Master Formula Index updated.
- Important values: 11 new Unit 10 rows. Checked against IS 456 cl. 19.2.1 (PCC 24, RCC 25 kN/m³) and IS 1077 (brick sizes, frog). Flagged: coarse aggregate 2300 and cement mortar 2320 kg/m³ (class values differ from common bulk-density references); frog depth 1–2 cm (class) vs 10 mm (IS 1077); 4⅜" = 11.1 cm vs textbook 11.2 cm.
- PYQ collection: class-slide questions #46–48 (unverified). JDO Q24 and Q125 (bricks per m³) re-marked Taught.
- Daily log 2026-12-14, Class Links, PDF Index, syllabus tracker, unit README class table, revision tracker (C5 row, Day 1 due 2026-12-15), progress tracker class coverage, home page "Latest update".
- Topic status unchanged: 10.11 Currently Learning.

## 2026-12-15 (Estimating Classes 6 and 7)
- Read in full: ESTIMATION CLASS 6 (48 slides) and CLASS 7 (36 slides). PDFs stay private (not committed).
- New notes: `06_Estimating_Class_06.md` (PYQ revision: units, accuracy, quick numericals; mortar for 1 m³ brickwork 0.23 wet → 0.3 dry) and `07_Estimating_Class_07.md` (mortar by ratio, dry volume of concrete 1.52/1.57/1.54, plaster/flooring table, thumb rule, lime/surki mortar, EMD). Class 5 notes unchanged except a "Next" link.
- Formula sheet: added F10.16–F10.20. Master Formula Index updated.
- Important values: 11 new Unit 10 rows. Flags: RCC 1:2:4 20 m³ sand class answer 8.8 matches factor 1.54 not 1.57 (8.97); Q156 1.54 × 1.5/5.5 = 0.42 not 0.45; flooring rows labelled "per 1 Cu.m" but work per 100 m²; JDO 2023 Q26 key (lime 0.5 for 1:1½) conflicts with class method (0.667); tiles unit Nos (Class 4) vs Sq.m (Class 6 keys); EMD 2% is a textbook value.
- PYQ collection: class-slide questions #49–68 (8 marked "JDO 2026" by the teacher, unverified). JDO Q25, Q26, Q154, Q156, Q175, Q176, Q177, Q178 re-marked Taught/discussed.
- Daily log 2026-12-15, Class Links, PDF Index, syllabus tracker, unit README, revision tracker (C6, C7 rows; C5 Day 1 recall still pending), progress tracker class coverage, home page "Latest update".
- Topic status unchanged: 10.11 Currently Learning.

## 2026-12-16 (Estimating Class 8)
- Read in full: ESTIMATION CLASS 8 (14 pages). PDF stays private (not committed).
- New notes: `08_Estimating_Class_08.md`: types of estimate list, approximate estimate, plinth area method (definition, inclusions/exclusions, plinth = floor + wall, centre-line problem), carpet area method (% of plinth area, RERA note), circulation area. Class 7 notes unchanged except a "Next" link.
- Formula sheet: added F10.21–F10.24. Master Formula Index updated.
- Important values: 5 new Unit 10 rows. Flags: 2 m² shaft limit kept as class value (IS 3861 checked only in general); carpet and circulation percentages are textbook values.
- PYQ collection: class question #69 (unverified). JDO Q179 re-marked Taught; Q121 note updated; Q22 (balcony 50%) still not taught.
- Daily log 2026-12-16, Class Links, PDF Index, syllabus tracker, unit README, revision tracker (C8 row, Day 1 due 2026-12-17), progress tracker class coverage, home page "Latest update". PDFs rebuild automatically after merge.
- Topic status unchanged: 10.11 Currently Learning.

## 2026-12-18 (Estimation Unit Test 1 – class test)
- Class test taken 2026-12-17 on a private tap-to-answer page (50 MCQs from the coaching's Unit Test-1; key from the class discussion PDF). Class PDFs stay private (not committed); the repo keeps only short topic labels, key, my answers and analysis.
- New: `06_Weekly_Tests/Class_Tests/` (README + `2026-12-17_Estimation_Unit_Test_1.md`). Result 39/50 (78%, Moderate); 41/50 if Q15/Q49 (class-taught values) are accepted.
- New weak-topic note `Unit_10_Estimation_Unit_Test_1_Weak_Points.md`: units of measurement (repeated), out-turn (repeated), bar sizes, approximation, reading speed. Weak-topic index updated.
- Progress tracker: score history row, Unit 10 latest accuracy, repeated-mistakes table (decimal slip improving; units, out-turn, misreading open). Revision tracker: Class 4 moved to Moderate.
- Important values: source-conflict table added (arches 0.55 vs 0.44; RB work m³ vs m²; 10 m³ BW 1:6 cement 3/7 vs 3/5; 20 mm dry factor 1.57 vs 1.54). No existing value changed.
- Home page: Class tests link and "Latest update".

## 2026-12-18 (Estimation Unit Test 1 – attempt 2)
- Attempt dates corrected: attempt 1 was taken 2026-12-18 (submitted 08:20 IST; 17 Dec missed due to illness), not 17 Dec night. Paper/file date kept as 17 Dec.
- Attempt 2 (re-test of the same paper after feedback, 2026-12-18, 33 min) added to the test page: 43/50 (86%). Attempt 1 kept as the official score.
- Class tests index, progress tracker (score row, repeated-mistakes status, new dry-volume row) and weak-topic note (improvement row) updated.

## 2026-12-18 (daily log)
- Daily log: 2026-12-17 rest day (unwell, not a missed day); 2026-12-18 study day (self-revision of completed topics + Unit Test 1 attempts; 1 hour not stated; no class reported). Revision tracker note added; no steps ticked.


## 2026-12-19 (Unit Test 1 key – teacher's corrections)
- Rechecked all 50 questions of the class discussion PDF (54 pages, teacher's handwritten marks). The teacher crossed out the printed answer and circled another on 7 questions: Q4 (A → B broken glass coping), Q15 (D → C 3/7 m³), Q16 (A → B 0.94 m³), Q29 (B → C weight and number), Q43 (B → C 0.55 m³), Q49 (B → C 1.57 m³), Q50 (D → C points). The other 43 printed answers stand.
- Teacher's answers now used as the key. Rescored from my real submitted answers: attempt 1 39/50 → **41/50 (82%, Strong)**; attempt 2 43/50 → **46/50 (92%, Strong)**. Test page rebuilt (new corrections table, per-attempt topic stats and mistakes); the original analysis is kept unchanged in a collapsed "Original record" section.
- The 4 source conflicts flagged on 2026-12-18 (Q4, Q15, Q43, Q49) are settled in favour of the class notes. Updated: weak-topic note (✏️ marks, old text kept struck through), important values (conflict table + hold fasts row), Class 4 notes (hold fasts, electrical fittings), PYQ #41 note, progress tracker, class-test index, weak-topic index, daily log, revision tracker note, home page.

## 2026-12-19 (Estimating Classes 9, 10, 11)
- Class 9, 10 and 11 PDFs read in full (21 + 47 + 18 pages; PDFs private, not committed). New Tanglish notes: `09_Estimating_Class_09.md`, `10_Estimating_Class_10.md`, `11_Estimating_Class_11.md` in Unit 10.
- Formula book: F10.25–F10.30 (service unit, cubical content, typical bay, cost index, percentage provisions, FSI) and F10.31–F10.34 (valuation: net income, year's purchase, capitalized value, capital cost); master index rows added.
- Important values: 20 new Unit 10 rows (approximate methods, revised estimate 5% / 10%, S&R 95%, provisions 8/8/4, contingencies 3–5%, WCE 1.5–2%, T&P 1–1.5%, centage 10–15%, FSI, valuation basics). The two older JDO rows (contingencies, revised estimate) now point to the class values.
- PYQ collection: new section "Classes 9 to 11" (#69–#82); JDO Q122, Q128, Q147, Q170, Q173 marked Taught with notes.
- Flags: Class 9 PYQ 189 stem says ₹150/m² but the class answer needs ₹1,500/m²; Class 9 slide typo (labour → material); Class 10 Q4 has no depreciation data; "sub-estimate" label on the 20% services split differs from the Class 2 definition; revised estimate and contingency values differ from JDO keys.
- 10.15 Building valuation: Not Started → Currently Learning. Syllabus tracker, unit page, progress tracker, revision tracker (3 new rows, Day 1 recall due 2026-12-20), class links, PDF index, daily log (2026-12-19) and home page updated.

## 2026-12-19 (daily log update)
- 19 Dec log: 1 hour independent study completed, no doubts (reported just after midnight IST). Understanding still to be checked by recall.

## 2026-12-20 (Saturday weekly test – 19 Dec)
- New: `06_Weekly_Tests/Saturday/2026-12-19_Weekly_Test.md`: 50 fresh MCQs on Estimating Classes 2–11 (this week's classes), all questions with options, key, my answers and labels (AI / classroom value / IS check; no verified PYQs). Score **45/50 (90%, Strong)**; numericals 18/22. Q5 (skirting) flagged as a flawed stem (my wording), not counted as a weak point.
- New weak-topic note `Unit_10_Saturday_Test_2026-12-19_Weak_Points.md` (arches out-turn repeated, decimal slip repeated, cement vs sand share, material/labour % split). Updated: Saturday index, weak-topic index, progress tracker (score history, repeated mistakes, Unit 10 accuracy), revision tracker note (no step ticked: MCQs are not Day 1 recall), daily log (19 Dec), home page.

## 2026-12-20 (test-writing rule)
- Added my rule to the Saturday, Sunday and Recovery test indexes: no method hints in question stems (no "thumb rule", "class value", formula or method names). The 19 Dec test had such hints in several questions (e.g. Q2, Q3, Q10, Q19, Q36, Q43, Q44, Q47).
- Rule extended: hints move behind a **Clue** button on the test page (shown only on tap); clue-used questions are marked in the copied answers and reported separately.

## 2026-12-20 (Estimating Class 12)
- Class 12 PDF read in full (27 pages; PDF private, not committed). New Tanglish notes `12_Estimating_Class_12.md` in Unit 10 (valuation part 2: value terms).
- Formula book: F10.35–F10.40 (gross income, rent from capital cost, book value, salvage/scrap 10%, annual depreciation (C − S)/n, sinking fund amount); master index rows added.
- Important values: 12 new Unit 10 rows (land not depreciated, cost/price/value, salvage vs scrap, sinking fund, obsolescence, rent 6–10% + 2%, net income 60–75%, repairs bases, outgoing exclusions, book vs market value).
- PYQ collection: new section "Class 12" (#83–#91, AI model questions and class examples, labelled); JDO Q157 re-marked Taught, Q149 partly taught.
- Flags: "capital value = land + construction" (teacher) vs "capital cost" (Class 11); repairs 1–1.5% vs 5–10% of gross rent, unclear "2% of G.R" note; slide 18 salvage definition conflicts with the VGO definition (VGO used); slides 13 and 19 missing from the PDF.
- Unit page, syllabus tracker, progress tracker, revision tracker (new C12 row, Day 1 recall due 2026-12-21), class links, PDF index, daily log (2026-12-20) and home page updated.

## 2026-12-20 (Sunday cumulative test)
- New: `06_Weekly_Tests/Sunday/2026-12-20_Cumulative_Test.md`: 60 fresh MCQs on all completed topics (Estimating Classes 1–12), with options, key, my answers, working, clue text and labels (AI / classroom value / IS 1200; no verified PYQs). First test with the Clue button. Score **57/60 (95%, Strong)**; 5 clues used, all correct; numericals 35/36.
- New weak-topic note `Unit_10_Sunday_Test_2026-12-20_Weak_Points.md` (lead 8 km vs 30 m repeated, material/labour split repeated, outgoings). Updated: Sunday index, weak-topic index, Saturday 19 Dec weak note (improvement row), progress tracker (score history, Unit 10 accuracy, repeated mistakes), revision tracker note (no step ticked), daily log (20 Dec), home page.

## 2026-12-21 (Estimation Unit Test 2 – class test)
- Class test paper (50 MCQs) turned into a private tap-to-answer page; class question paper and discussion PDF stay private (not committed).
- New: `06_Weekly_Tests/Class_Tests/2026-12-21_Estimation_Unit_Test_2.md`: short topic labels, class key, my answers, topic-wise accuracy, mistakes and teacher's notes. Key checked against the teacher's ink on all 50 pages: no printed answer was changed; in Q8 and Q25 the teacher ticked both the one-face and both-face plaster answers. Score **45/50 (90%, Strong)** by the printed key (46/50 if Q8 one face is accepted).
- New weak-topic note `Unit_10_Estimation_Unit_Test_2_Weak_Points.md` (capitalized vs rental value, FAR → approximate cost, plaster one side with a door, abstract vs specification, plaster faces convention). Updated: class tests index, weak-topic index, progress tracker (score history, Unit 10 accuracy), daily log (21 Dec), home page.

## 2026-12-22
- Daily log 2026-12-21: class attended (revision of a finished Estimation topic, name pending, plus Unit Test 2), 1 hour done, no doubts, no PDF.

## 2026-12-22 (Estimating Classes 13 and 14)
- Class 13 (30 pages) and Class 14 (80 pages) PDFs read in full (private, not committed). New Tanglish notes `13_Estimating_Class_13.md` and `14_Estimating_Class_14.md` in Unit 10.
- Formula book: F10.41–F10.49 (annual instalment, straight line after t years, constant %, sinking fund method, sum of digits, perpetual annuity, cost method, mortgage loan, gross rent from net); F10.38–F10.40 cross-references updated.
- Important values: 12 new rows. The unclear "2%" repairs note of Classes 11–12 is cleared: 1–1.5%, not more than 2% (old text kept, clarification added).
- PYQ collection: #92–#118 (23 paper questions + 4 board questions, unverified); JDO 2025 Q149, Q150, Q155 re-marked Taught.
- Flags: "sale of materials − dismantling cost" is salvage on slide Problem 9 but scrap in the 2026 JDO question (scrap used for TNPSC); board calls the constant % rate "total depreciation"; development method key for land + building combined; revised estimate 5% vs 10%.
- Class links, PDF index, daily log (22 Dec), syllabus, progress and revision trackers (C13, C14 rows), unit page and home page updated.

## 2026-12-23 (Estimating Class 15)
- Class 15 PDF read in full (78 pages, private, not committed). New Tanglish notes `15_Estimating_Class_15.md`; topics 10.13, 10.14 and 10.16 moved from Not Started to Currently Learning (10.17 Arbitration stays Not Started: one line only).
- Formula book F10.50–F10.54; 7 important values; 16 class practice questions (not PYQs) and 4 AI model numericals.
- EMD check left open in Class 7 is closed: class value 2% kept, TN Transparency in Tenders Rules 2000 limit (1%; security deposit 5%) noted beside it.
- Flags: theory slides 21–27 and 34–36 and MCQs 29, 32, 33, 40, 44, 49 are missing from the PDF.
- Class links, PDF index, daily log (23 Dec), syllabus, progress and revision trackers, unit page and home page updated.

## 2026-12-24 (Google Drive links)
- Original PDFs (Estimating Classes 1–15, Unit Tests 1 and 2, JDO questions, syllabus) stored in my private Google Drive; links added to each class note, test page, PYQ collection, syllabus tracker, Unit 10 README and PDF_Index.md. No PDF published in this repo.
- Standing rule: every new class PDF goes to Drive and its link goes into the notes.

## 2026-12-24 (Website redesign and test saving)
- New website design (approved prototype): `_layouts/default.html`, `assets/css/portal.css`, `assets/js/portal.js`. The Markdown files stay the only source; the script turns them into formula cards, marked papers and phone-friendly tables.
- Home page now reads due revision, open mistakes and recent scores live from the trackers. The old "Latest update" list moved unchanged to `UPDATES.md`.
- New `14_Short_Notes/` section with Unit 10 short notes (Classes 1–15). Drawings only where dimensions are verified: modular brick and tile (IS 1077), a sample room plan, brick and mortar share.
- Formula book F10.1–F10.54: symbols, use, "watch out", exam focus and practice examples added; two compare tables. Nothing removed.
- Tests: wrong answers red, correct answers green, with explanations. Full questions and options added to the 12 Dec test from the original message.
- Fixed tables that did not display (13 Dec test, three weak-topic notes) and one line in the Class 8 notes.
- Correction: IS 1077 frog depth is 10–20 mm (notes earlier said 10 mm only). Class 5 notes and important values updated.
- New `scripts/build_test_pack.py` and `06_Weekly_Tests/Test_Saving_Steps.md`: five PDFs per test, saved in private Google Drive under Tests/Saturday and Tests/Sunday. Done for 12, 13, 19 and 20 Dec.

## 2026-12-24 (Concrete Technology started)
- New class subject recorded: Concrete Technology (Unit 1). 1.10 moved from Not Started to Currently Learning; the other Unit 1 topics are unchanged. No notes or formulas added, because the topics taught and the class PDF are not shared yet.
- Unit 1 page (class table), syllabus, progress and revision trackers, daily log (24 Dec), class links, short notes page and home page updated.
- `scripts/build_pdfs.py`: the "no PDF yet" text now says the PDF comes with the first notes, since a unit can be started before its notes exist.

## 2026-12-24 (Concrete Technology Classes 1–3)
- Read in full: CONCRETE TECHNOLOGY CLASS 1 (26 pages), CLASS 2 (29), CLASS 3 (60). Originals saved in my private Google Drive (new Unit 1 folder); not committed here.
- New: three class notes, Unit 1 formula sheet (F1.1–F1.7), Unit 1 important values, Unit 1 short notes, Unit 1 question collection, `01_Subjects/README.md` (list of units).
- 1.06 moved from Not Started to Currently Learning; 1.10 stays Currently Learning; 1.05 and 1.12 stay Not Started (introduction slides only).
- IS 269:2015 values on the slides checked with the BIS compendium of cement standards: all match.
- Flags: key C₃S for "14 to 28 days"; lime effect line on a Class 2 slide; IS 10262 printed for OPC grades; calcination vs clinkering temperature; gypsum 2–3% vs 2–5%.
- Menu: Full notes and Formulas open a unit list instead of Unit 10 only.
- Daily log (24 Dec), class links, PDF index, syllabus, progress and revision trackers updated.

## 2026-12-25 (24 Dec log completed)
- Daily log for 24 Dec completed: 1 hour of independent study done, no doubts. No revision step ticked, because no recall has been checked yet.

## 2026-12-25 (Saturday test)
- Added the evaluated Saturday weekly test for 26 Dec (taken early on 25 Dec, 28/50) and its weak points note. Updated the test indexes, daily log, progress and revision trackers.

## 2026-12-29 (Concrete Technology Classes 4 and 5)
- Read in full: CONCRETE TECHNOLOGY CLASS 4 (50 pages), CLASS 5 (39). Originals saved in parts in my private Google Drive; not committed here.
- New: two class notes, formulas F1.8–F1.15, 26 important values, short notes for types and tests, 33 class questions (the numbers missing from Class 3 are now filled) and 10 AI model questions.
- Checked with the BIS compendium of cement standards, IS 12600:1989, IS 4031 Parts 1, 3 and 4, IS 650:1991.
- Flags: soundness 5 mm on one slide (limit is 10 mm), 20 °C bath, 100 g sieve sample, "P + 3%", split cylinder shown for cement, 850/600 μ sand, "C₃A 35%" in high alumina cement, hydrophobic agents list, "76 mm" cube, low heat initial setting (60 min kept).
- Daily log (29 Dec, and the planned absence 26–28 Dec), class links, PDF index, syllabus, progress and revision trackers updated.

## 2026-12-29 (Mind maps and tables on the Formula page)
- Unit 1 formula page: mind map, tables and setting time bars for types of cement; mind map and tables for tests on cement. Values are the same as in the Class 4 and 5 notes.
- `portal.css` and `pdf_style.css`: styles for maps and bars. The new tables have three short columns, so they stay as tables on a phone.

## 2026-12-30 (Concrete Technology Classes 6 and 7)
- Read in full: CONCRETE TECHNOLOGY CLASS 6 (52 pages), CLASS 7 (28). Originals saved in parts in my private Google Drive; not committed here.
- New: two class notes, formulas F1.16–F1.22, two mind maps, 16 important values, short notes, 35 class questions and 10 AI model questions. 1.05 Aggregates is now Currently Learning.
- Checked with IS 2386 Parts 1 and 3 (1963).
- Flags: bulking maximum 2–5% on one slide and 4–6% on others, bulking gone "above 8–10%", silt shown as fine aggregate, density gap 2600–3000 kg/m³, 10–15% flaky limit (class).
- Daily log, class links, PDF index, syllabus, progress and revision trackers updated.

## 2026-12-30 (Estimation and Concrete Test 1, paper ready)
- Class combined test, 150 MCQs: question paper and discussion PDF saved in the private Drive folder and added to the PDF Index. Listed in Class Tests as not taken yet. No questions or answers are published here.

## 2026-12-30 (Estimation and Concrete Test 1 evaluated, 141/150)
- Test page, weak points note, class test index, daily log, progress and revision trackers updated. Five test PDFs saved in the private Drive folder Tests/Class Tests/2026-12-30.
- Facts missing from my notes added: F10.55 hook length, F10.56 bent-up bar, belting method, clinker size. Source: the class discussion PDF.

## 2026-12-31 (Concrete Technology Classes 8, 9 and 10)
- Read in full: CONCRETE TECHNOLOGY CLASS 8 (49 pages), CLASS 9 (70), CLASS 10 (78). Originals saved in parts in my private Google Drive; not committed here.
- New: three class notes, formulas F1.23–F1.34, three mind maps, 27 important values, short notes, 72 class questions and 10 AI model questions. 1.12 Admixtures is now Currently Learning.
- Two of my own split tensile images added to the Class 10 note, with a correction: the large picture shows a horizontal split, the real one is vertical. The animated GIF was left out because it shows the cylinder breaking across its length. A line diagram and the 2/π proof were added.
- Checked with IS 516:1959, IS 1199:1959, IS 5816:1999, IS 13311 (Part 1):1992 and copies of IS 456:2000.
- Flags: free fall 1 m in an exam key, slump layers 3 or 4, compaction factor tables, "CF > 1", grade grouping, sugar dose.
- `scripts/build_pdfs.py`: pictures in notes now print in the PDFs.
- Daily log, class links, PDF index, syllabus, progress and revision trackers updated.

## 2027-01-01 (code book sheet)
- `15_Code_Book/README.md` added: codes for Units 1 and 10 with 🔥 / ⭐ marks, where each was asked, old and new numbers, traps. Update steps are in a comment at the top of that file.
- Website: "Codes" in the menu, highlighted rows and a filter on that page. `scripts/build_pdfs.py` and the PDF workflow now also build `pdfs/Total_Civil_Code_Book_Sheet.pdf`.
- PYQ collection Unit 1, question 194: note on the printed "IS 565" checked and corrected.

## 2027-01-02 (Concrete Technology revision)
- New month file `05_Daily_Study_Log/2027-01.md`: 2027-01-01 logged as a study day (self-revision of Concrete Technology Classes 1–10; class and 1 hour not stated). Notes added to the revision and progress trackers. No recall step ticked, no topic status changed.

## 2027-01-02 (code book sheet shortened, at my request)
- `15_Code_Book/README.md`: only codes named in the class PDFs, checked page by page. Removed IS 3466, IS 460, IS 16714, IS 1077, IS 3861, IS 1786, SP 27, the Acts and tender rules, and the sections on old and new numbers, traps, memory test and sources (they stay in Git history). Added IS 6909, IS 800 and IS 875, which the class PDFs name.
- Update rules at the top of that file rewritten.

## 2027-01-02 (original papers)
- Added `11_PYQ_Collection/AE_Civil_Original_Papers.md`: analysis of three official Code 398 papers and the concrete questions of six older papers (coaching compilation, key not official). The PDFs stay private.
- Paper year added to ten class-slide questions in the Unit 1 collection. IS 8041 marked as asked in the Code Book Sheet. Test pattern rule added for Saturday tests.
