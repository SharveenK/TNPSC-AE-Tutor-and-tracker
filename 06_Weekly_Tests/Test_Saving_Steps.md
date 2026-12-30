# Steps after every Saturday and Sunday test

For the study assistant. This page is not shown on the website.

1. Save the evaluated test page in `Saturday/` or `Sunday/` with this question table:
   `# | Sec | Label | Question and options | Key | Mine | Result | Working | Clue`.
   Put all four options after a `<br>`, separated by ` · `. Leave a blank line before and after every table.
2. Fill the `Mistakes` table (`# | Topic | My answer → correct | Mistake reason | What happened`) for every wrong answer.
   `What happened` must say why the correct answer is right and why my answer is wrong.
   The website then shows wrong answers in red and correct answers in green.
3. Run `python3 scripts/build_test_pack.py <test page> <output folder>` with an output folder under `/home/user` but outside this repository (Drive uploads cannot read `/tmp`). It makes five PDFs: question paper, answer key, my answers, evaluated paper, and score and performance.
4. In the private Drive folder "TNPSC AE Civil - Original Class PDFs", open `Tests/Saturday` or `Tests/Sunday`, create a folder named with the test date (`YYYY-MM-DD`) and upload the five PDFs. Turn off conversion to Google Docs (`disableConversionToGoogleType`), so they stay PDFs. Do not share the folder.
5. Add the Drive folder link to the test page, then update the index page and the trackers.
6. Say the files are saved only after the upload is confirmed.

## Class tests

Use the same five PDFs, saved in `Tests/Class Tests/<date>` in Drive. The class questions are copyrighted, so keep the full question table in a private file outside this repository and run the script on that. The page here has only short topic labels.
