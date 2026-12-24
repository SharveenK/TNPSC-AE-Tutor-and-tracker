#!/usr/bin/env python3
"""Make the five PDFs for one evaluated test, ready to save in Google Drive.

    python3 scripts/build_test_pack.py 06_Weekly_Tests/Sunday/2026-12-20_Cumulative_Test.md OUT_DIR

Input is the test page after evaluation. Its question table needs these columns:
#, Sec, Label, Question and options, Key, Mine, Result (Working and Clue are optional).
Needs pandoc and Chrome, like build_pdfs.py. The PDFs are not committed.
"""
import html
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from build_pdfs import find_chrome

CSS = """@page{size:A4;margin:16mm 15mm}
body{font:11.5pt/1.5 'Noto Sans','Noto Sans Tamil','DejaVu Sans',Arial,sans-serif;color:#161b24;margin:0}
h1{font-size:20pt;line-height:1.2;margin:0 0 4pt}h2{font-size:14pt;color:#1a4fb4;border-bottom:1.5pt solid #1a4fb4;padding-bottom:3pt;margin:18pt 0 8pt}
.meta{color:#505a69;margin:0 0 10pt}table{border-collapse:collapse;width:100%;font-size:10pt}
th,td{text-align:left;vertical-align:top;padding:4pt 8pt 4pt 0;border-bottom:.6pt solid #d5dbe4}th{color:#505a69}thead{display:table-header-group}tr{break-inside:avoid}
.q{break-inside:avoid;padding:9pt 0;border-bottom:.6pt solid #d5dbe4}.q p{margin:0 0 5pt}.stem{font-weight:600}
.o{padding:3pt 8pt;margin:2pt 0;border:.6pt solid #d5dbe4;border-radius:3pt;display:flex;justify-content:space-between;gap:10pt}
.plain .o{border:0;padding:1pt 8pt}.g{background:#e6f5ea;border-color:#17693a;color:#17693a;font-weight:600}.r{background:#fdebe9;border-color:#b3261e;color:#b3261e;font-weight:600}
.why{margin-top:5pt}.gt{color:#17693a}.rt{color:#b3261e}*{-webkit-print-color-adjust:exact}"""


def cells(line):
    return [c.strip() for c in re.split(r"(?<!\\)\|", line.strip())[1:-1]]


def tables(md):
    """Yield (header, rows) for every pipe table."""
    lines = md.split("\n")
    i = 0
    while i < len(lines):
        if lines[i].startswith("|") and i + 1 < len(lines) and re.match(r"\|[-:| ]+\|$", lines[i + 1].strip()):
            head, rows, i = cells(lines[i]), [], i + 2
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(cells(lines[i]))
                i += 1
            yield head, rows
        else:
            i += 1


def inline(s):
    s = html.escape(s.replace("\\|", "|").replace("\\_", "_"), quote=False)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    return re.sub(r"\*(.+?)\*", r"<i>\1</i>", s)


def letter(s):
    m = re.match(r"[A-D]\b", s)
    return m.group() if m else ""


def read_questions(md):
    why = {}
    for head, rows in tables(md):
        col = next((h for h in head if h in ("What happened", "What to remember")), None)
        if col:
            for r in rows:
                if r[0].isdigit():
                    reason = r[head.index("Mistake reason")] if "Mistake reason" in head else ""
                    why.setdefault(r[0], (r[head.index(col)], reason))
    for head, rows in tables(md):
        if "Question and options" not in head:
            continue
        get = lambda r, name: next((r[i] for i, h in enumerate(head) if h.startswith(name)), "")
        out = []
        for r in rows:
            if len(r) != len(head):
                sys.exit(f"Question {r[0]}: {len(r)} cells, expected {len(head)}")
            stem, _, opts = get(r, "Question and options").partition("<br>")
            opts = re.split(r"\s+·\s+(?=[B-D]\.\s)", opts.replace("<br>", " "))
            key = letter(get(r, "Key"))
            if len(opts) != 4 or not key:
                sys.exit(f"Question {r[0]}: needs four options and a key")
            mine = get(r, "Mine")
            out.append(dict(n=r[0], stem=stem, opts=opts, key=key, mine=letter(mine), clue="clue" in mine.lower(),
                            ok="✅" in get(r, "Result"), working=get(r, "Working"), rule=get(r, "Clue"),
                            why=why.get(r[0], ("", ""))))
        missing = [q["n"] for q in out if not q["ok"] and not q["why"][0]]
        if missing:
            sys.exit(f"Add what happened for wrong questions {missing} in the Mistakes table")
        return out
    sys.exit("No table with a 'Question and options' column")


def option(q, letter_):
    return inline(next(o for o in q["opts"] if o.startswith(letter_ + "."))) if letter_ else "Not answered"


def question(q, marked):
    out = [f'<div class="q{"" if marked else " plain"}"><p class="stem">{q["n"]}. {inline(q["stem"])}</p>']
    for o in q["opts"]:
        cls = tag = ""
        if marked and o[0] == q["key"]:
            cls, tag = " g", "✓ Your answer, correct" if q["ok"] else "✓ Correct answer"
        elif marked and o[0] == q["mine"]:
            cls, tag = " r", "✗ Your answer"
        out.append(f'<div class="o{cls}"><span>{inline(o)}</span><span>{tag}</span></div>')
    if marked:
        notes = []
        if not q["ok"]:
            if not q["mine"]:
                notes.append("You did not answer this question.")
            notes.append(f'<b class="rt">Why you missed it, and why {q["key"]} is right:</b> {inline(q["why"][0])}')
            if q["why"][1]:
                notes.append(f'<b>Mistake type:</b> {inline(q["why"][1])}')
        if q["working"]:
            notes.append(f'<b class="gt">Working:</b> {inline(q["working"])}')
        if q["rule"] and (not q["ok"] or q["clue"]):
            notes.append(f'<b>Rule:</b> {inline(q["rule"])}')
        if q["clue"]:
            notes.append("You used a clue here.")
        out += [f'<p class="why">{n}</p>' for n in notes]
    return "".join(out) + "</div>"


def grid(head, rows):
    return ("<table><thead><tr>" + "".join(f"<th>{h}</th>" for h in head) + "</tr></thead><tbody>"
            + "".join("<tr>" + "".join(f"<td>{c}</td>" for c in r) + "</tr>" for r in rows) + "</tbody></table>")


def summary(md):
    """Every section of the test page except the question table, as HTML."""
    parts = re.split(r"(?m)^(?=## )", md)
    body = "".join(p for p in parts[1:] if "Question and options" not in p and "Change record" not in p[:30])
    body = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", body)
    page = subprocess.run(["pandoc", "-f", "markdown-smart+pipe_tables", "-t", "html5"], input=body,
                          text=True, capture_output=True, check=True).stdout
    return re.sub(r"(?s)<colgroup>.*?</colgroup>", "", page)


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    md = src.read_text(encoding="utf-8")
    title = re.search(r"^# (.+)$", md, re.M).group(1).replace(" – ", ", ")
    qs = read_questions(md)
    right = sum(q["ok"] for q in qs)
    for q in qs:
        if q["ok"] != (q["mine"] == q["key"]):
            sys.exit(f"Question {q['n']}: result does not match key and answer")
    score = f"{right} of {len(qs)} correct"
    docs = {
        "1_Question_Paper": ("Question paper", f"{len(qs)} questions", "".join(question(q, False) for q in qs)),
        "2_Answer_Key": ("Answer key", f"{len(qs)} questions",
                         grid(["No.", "Correct answer"], [[q["n"], option(q, q["key"])] for q in qs])),
        "3_My_Answers": ("My submitted answers", "As submitted, before marking",
                         grid(["No.", "My answer"], [[q["n"], option(q, q["mine"]) + (" (clue used)" if q["clue"] else "")]
                                                     for q in qs])),
        "4_Evaluated_Paper": ("Evaluated paper", f"{score}. Red is my wrong answer, green is the correct answer.",
                              "".join(question(q, True) for q in qs)),
        "5_Score_and_Performance": ("Score and performance", score, summary(md)),
    }
    out.mkdir(parents=True, exist_ok=True)
    date = re.search(r"\d{4}-\d\d-\d\d", src.name).group()
    chrome = find_chrome()
    with tempfile.TemporaryDirectory() as td:
        for name, (kind, note, body) in docs.items():
            page, pdf = Path(td) / f"{name}.html", out / f"{date}_{name}.pdf"
            page.write_text(f'<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>{kind}, {title}</title>'
                            f"<style>{CSS}</style><h1>{kind}</h1><p class=\"meta\">{title}. {note}</p>{body}", encoding="utf-8")
            subprocess.run([chrome, "--headless=new", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                            f"--print-to-pdf={pdf.resolve()}", page.as_uri()], check=True,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            if not pdf.exists() or pdf.stat().st_size < 1000:
                sys.exit(f"PDF render failed for {pdf.name}")
            print(pdf)


if __name__ == "__main__":
    main()
