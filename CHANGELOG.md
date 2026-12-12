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
