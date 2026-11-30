#!/usr/bin/env python3
"""Compile all markdown files into one STUDY_GUIDE.html (Mermaid embedded, offline).
Requires: pandoc on PATH. Usage: python build_guide.py
"""
import re, subprocess, html, pathlib

ROOT = pathlib.Path(__file__).parent
SECTIONS = [
    ("1. Analysis", [("00_analysis.md", "Analysis: syllabus, pattern, predictions")]),
    ("2. Study plan", [("03_study_plan.md", "Study plan")]),
    ("3. Notes by unit", [
        ("notes/unit_02_architecture.md", "Unit 2 notes"),
        ("notes/unit_03_virtualization.md", "Unit 3 notes"),
        ("notes/unit_04_programming_models.md", "Unit 4 notes"),
        ("notes/unit_06_platforms_applications.md", "Unit 6 notes"),
        ("notes/unit_05_cloud_security.md", "Unit 5 notes"),
        ("notes/unit_01_intro_cloud.md", "Unit 1 notes"),
    ]),
    ("4. Model answers", [
        ("answers/answers_unit_02_architecture.md", "Answers Unit 2"),
        ("answers/answers_unit_03_virtualization.md", "Answers Unit 3"),
        ("answers/answers_unit_04_programming_models.md", "Answers Unit 4"),
        ("answers/answers_unit_06_platforms_applications.md", "Answers Unit 6"),
        ("answers/answers_unit_05_cloud_security.md", "Answers Unit 5"),
        ("answers/answers_unit_01_intro_cloud.md", "Answers Unit 1"),
    ]),
    ("5. Scoring tips", [("01_how_to_score_more.md", "How to score more")]),
    ("6. Cheat sheet", [("02_cheat_sheet.md", "Cheat sheet")]),
    ("7. Flashcards", [("quiz/flashcards.md", "Flashcards")]),
    ("8. Short questions", [("quiz/short_questions.md", "Rapid-fire questions")]),
]

body, toc = [], []
n = 0
for group, files in SECTIONS:
    toc.append(f'<div class="tg">{html.escape(group)}</div>')
    for path, label in files:
        n += 1
        src = (ROOT / path).read_text(encoding="utf-8")
        # GFM tables cannot interrupt a paragraph: ensure a blank line before a table
        lines, fixed, fence = src.splitlines(), [], False
        for ln in lines:
            if ln.lstrip().startswith("```"): fence = not fence
            if (not fence and ln.startswith("|") and fixed and fixed[-1].strip()
                    and not fixed[-1].startswith("|")):
                fixed.append("")
            fixed.append(ln)
        src = chr(10).join(fixed)
        out = subprocess.run(
            ["pandoc", "-f", "gfm", "-t", "html5", f"--id-prefix=s{n}-", "--no-highlight"],
            input=src, capture_output=True, text=True, encoding="utf-8", check=True).stdout
        # mermaid blocks
        out = re.sub(r'<pre class="mermaid"><code>(.*?)</code></pre>',
                     r'<pre class="mermaid">\1</pre>', out, flags=re.S)
        # toc entries: h1 + h2 of this file
        first = True
        for m in re.finditer(r'<h([12])\s+id="([^"]+)">(.*?)</h\1>', out, flags=re.S):
            lvl, hid, txt = m.groups()
            txt = re.sub(r'<[^>]+>', '', txt)
            if lvl == "1":
                toc.append(f'<a class="t1" href="#{hid}">{txt}</a>')
            else:
                toc.append(f'<a class="t2" href="#{hid}">{txt}</a>')
        body.append(f'<section class="doc">\n{out}\n</section>')

mermaid_js = (ROOT / "assets" / "mermaid.min.js").read_text(encoding="utf-8")

CSS = """
:root{--ink:#1b1f2a;--mut:#667;--pri:#2d5bff;--bd:#dde1ea;--bg:#fff}
*{box-sizing:border-box}
body{margin:0;font:16px/1.6 'Segoe UI',system-ui,Roboto,sans-serif;color:var(--ink);background:#f6f7fb}
nav{position:fixed;top:0;left:0;bottom:0;width:310px;overflow:auto;background:#fff;border-right:1px solid var(--bd);padding:14px 12px 40px;font-size:.86rem}
nav h2{margin:0 0 6px;font-size:1.05rem}
nav a{display:block;color:#223;text-decoration:none;padding:2px 6px;border-radius:5px}
nav a:hover{background:#eef2ff}
nav .tg{margin:12px 0 2px;font-weight:700;color:var(--pri);text-transform:uppercase;font-size:.72rem;letter-spacing:.06em}
nav .t1{font-weight:600;margin-top:4px}
nav .t2{padding-left:16px;color:#445}
main{margin-left:310px;padding:24px 36px 80px;max-width:1100px}
.doc{background:#fff;border:1px solid var(--bd);border-radius:12px;padding:22px 30px;margin:0 0 26px}
h1{font-size:1.9rem;border-bottom:3px solid var(--pri);padding-bottom:6px;margin-top:0}
h2{font-size:1.4rem;margin-top:1.8em;border-bottom:1px solid var(--bd);padding-bottom:3px}
h3{font-size:1.15rem;margin-top:1.4em;color:#1d3fcf}
table{border-collapse:collapse;margin:12px 0;width:100%;font-size:.93rem}
th,td{border:1px solid var(--bd);padding:6px 9px;vertical-align:top;text-align:left}
th{background:#eef2ff}
tr:nth-child(even) td{background:#fafbff}
code{font-family:Consolas,Menlo,monospace;background:#f1f3f9;padding:1px 5px;border-radius:4px;font-size:.9em}
pre{background:#f1f3f9;border:1px solid var(--bd);border-radius:8px;padding:10px 12px;overflow:auto}
pre code{background:none;padding:0}
pre.mermaid{background:#fff;text-align:center;border:1px dashed #cbd3e6}
blockquote{margin:12px 0;padding:8px 14px;border-left:5px solid #f0a020;background:#fff8e8;border-radius:6px}
blockquote p{margin:4px 0}
details{margin:6px 0}
hr{border:0;border-top:1px solid var(--bd);margin:22px 0}
@media (max-width:900px){nav{position:static;width:auto;border:0}main{margin:0;padding:12px}}
@media print{
  nav{display:none} body{background:#fff;font-size:11pt}
  main{margin:0;padding:0;max-width:none}
  .doc{border:0;padding:0;margin:0;page-break-before:always}
  .doc:first-of-type{page-break-before:auto}
  pre.mermaid,table,pre{page-break-inside:avoid}
  h1,h2,h3{page-break-after:avoid}
  @page{size:A4;margin:14mm}
}
"""

page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Introduction to Cloud Computing — Complete Study Guide</title>
<style>{CSS}</style></head>
<body>
<nav><h2>☁️ Cloud Computing</h2><div style="color:#667;margin-bottom:6px">Study guide · click to jump</div>
{''.join(toc)}
<div class="tg">Site</div><a href="index.html">Back to study site</a><a href="quiz/quiz.html">MCQ quiz</a>
</nav>
<main>
{''.join(body)}
</main>
<script>{mermaid_js}</script>
<script>
mermaid.initialize({{startOnLoad:false, securityLevel:'loose', theme:'neutral', flowchart:{{htmlLabels:true, useMaxWidth:true}}}});
(async()=>{{
  const els=[...document.querySelectorAll('pre.mermaid')]; let ok=0, bad=[];
  for(let i=0;i<els.length;i++){{
    const el=els[i], src=el.textContent;
    try{{ const r=await mermaid.render('mmd'+i, src); el.innerHTML=r.svg; ok++; }}
    catch(e){{ el.classList.add('mfail'); el.setAttribute('data-err', String(e.message||e).slice(0,160)); bad.push(i); }}
  }}
  document.body.setAttribute('data-mm', ok+'/'+els.length+' bad:'+bad.join(','));
}})();
</script>
</body></html>"""
(ROOT / "STUDY_GUIDE.html").write_text(page, encoding="utf-8")
print("written STUDY_GUIDE.html", len(page)//1024, "KB")
