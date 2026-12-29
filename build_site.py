#!/usr/bin/env python3
"""Build the study site from the markdown sources. Needs pandoc and node. Run: python build_site.py

Markdown conventions
  notes/*.md      ## Section title | must|imp|basic | years asked (optional)
  questions/*.md  ## Question | marks | 2082:7 2081:4   (or: predicted)
                  Keywords: term; term; term
  anywhere        ==highlight==   > [!KEY] / [!EXAMPLE] / [!EXAM] / [!TRAP] / [!REMEMBER]
  diagrams        ```mermaid   or   ```eer (see eer_svg)
"""
import re, subprocess, html, json, math, pathlib

ROOT = pathlib.Path(__file__).parent
(ROOT / "pages").mkdir(exist_ok=True)

UNITS = [  # no, file stem, short title, syllabus title, hours, what to focus on
 (1, "unit_01_intro_cloud", "Introduction", "Introduction to Cloud Computing", 6,
  "NIST definition, five characteristics, benefits and challenges, adoption"),
 (2, "unit_02_architecture", "Architecture", "Cloud Computing Architecture", 6,
  "IaaS, PaaS, SaaS, deployment models, SOA, trust and privacy"),
 (3, "unit_03_virtualization", "Virtualization", "Cloud Virtualization Technology", 10,
  "Hypervisor types, virtualization types and levels, load balancing"),
 (4, "unit_04_programming_models", "Programming Models", "Cloud Programming Models", 12,
  "MapReduce with word count, parallel efficiency, thread vs task"),
 (5, "unit_05_cloud_security", "Cloud Security", "Cloud Security", 6,
  "Risks, SaaS security, VM security, multi-tenancy, legal issues"),
 (6, "unit_06_platforms_applications", "Platforms & Applications", "Cloud Platforms and Applications", 12,
  "Web services, App Engine, Azure, Aneka, applications"),
]
EXTRA = [  # source, output name, title
 ("02_cheat_sheet.md", "02_cheat_sheet", "Last-day revision sheet"),
 ("quiz/short_questions.md", "short_questions", "Short questions"),
 ("00_analysis.md", "00_analysis", "Exam analysis"),
 ("03_study_plan.md", "03_study_plan", "Study plan"),
 ("01_how_to_score_more.md", "01_how_to_score_more", "How to score more"),
]

# ---------------- diagrams: tiny EER drawing language ----------------
def eer_svg(src):
    """canvas W H | rect|wrect id x y Label / attr line | circ id x y d | dia id x y Label
       line|dbl|sub a b [label] | area x y w h Label | text x y Label      (x,y = centre)"""
    W, H, nodes, edges, areas, texts = 600, 300, {}, [], [], []
    for ln in src.strip().splitlines():
        p = ln.split()
        if not p: continue
        k = p[0]
        if k == "canvas": W, H = int(p[1]), int(p[2])
        elif k in ("rect", "wrect", "circ", "dia"):
            nodes[p[1]] = (k, int(p[2]), int(p[3]), " ".join(p[4:]))
        elif k in ("line", "dbl", "sub"): edges.append((k, p[1], p[2], " ".join(p[3:])))
        elif k == "area": areas.append((int(p[1]), int(p[2]), int(p[3]), int(p[4]), " ".join(p[5:])))
        elif k == "text": texts.append((int(p[1]), int(p[2]), " ".join(p[3:])))
    def pt(n):
        if n in nodes: return nodes[n][1], nodes[n][2]
        x, y = n.split(",")          # raw coordinate, e.g. the edge of an area
        return int(x), int(y)
    e = html.escape
    def T(x, y, s, cls=""):
        return f'<text x="{x}" y="{y}" class="{cls}">{e(s)}</text>'
    out = [f'<svg class="eer" viewBox="0 0 {W} {H}" width="{W}" role="img" aria-label="EER diagram">']
    for x, y, w, h, lab in areas:
        out.append(f'<rect class="area" x="{x}" y="{y}" width="{w}" height="{h}" rx="8"/>' + T(x + w / 2, y + 15, lab, "sm"))
    for kind, a, b, lab in edges:
        (x1, y1), (x2, y2) = pt(a), pt(b)
        d = math.hypot(x2 - x1, y2 - y1) or 1
        ux, uy = (x2 - x1) / d, (y2 - y1) / d
        nx, ny = -uy, ux
        if kind == "dbl":
            for o in (-3, 3):
                out.append(f'<line x1="{x1+nx*o:.1f}" y1="{y1+ny*o:.1f}" x2="{x2+nx*o:.1f}" y2="{y2+ny*o:.1f}"/>')
        else:
            out.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        if kind == "sub":            # subset symbol, open side towards the superclass / circle
            def q(along, across): return f"{mx+ux*along+nx*across:.1f},{my+uy*along+ny*across:.1f}"
            out.append(f'<path class="subset" d="M{q(-8,-9)} L{q(0,-9)} C{q(12,-9)} {q(12,9)} {q(0,9)} L{q(-8,9)}"/>')
        if lab: out.append(T(mx + 12, my - 4, lab, "sm"))
    for kind, x, y, label in nodes.values():
        parts = [s.strip() for s in label.split("/")]
        w = max(90, max(len(s) for s in parts) * 7.6 + 22)
        h = 24 + 17 * len(parts)
        if kind in ("rect", "wrect"):
            out.append(f'<rect class="ent" x="{x-w/2:.0f}" y="{y-h/2:.0f}" width="{w:.0f}" height="{h}" rx="3"/>')
            if kind == "wrect":
                out.append(f'<rect class="ent" x="{x-w/2+4:.0f}" y="{y-h/2+4:.0f}" width="{w-8:.0f}" height="{h-8}"/>')
        elif kind == "circ":
            out.append(f'<circle class="op" cx="{x}" cy="{y}" r="15"/>')
        else:
            hw, hh = max(56, len(parts[0]) * 4.8 + 24), 26
            out.append(f'<path class="rel" d="M{x-hw},{y} L{x},{y-hh} L{x+hw},{y} L{x},{y+hh}Z"/>')
        top = y - (len(parts) - 1) * 8.5 + 4.5
        for i, s in enumerate(parts):
            out.append(T(x, top + i * 17, s, "b" if i == 0 else "sm"))
    for x, y, s in texts: out.append(T(x, y, s, "sm"))
    return "".join(out) + "</svg>"

# ---------------- markdown -> html ----------------
CALL = {"PLAIN": "In plain words", "WHY": "Understand it", "POINTS": "Points to write, explained", "KEY": "Exam definition", "EXAMPLE": "Example", "EXAM": "Exam tip", "TRAP": "Common mistake", "REMEMBER": "Remember"}

def preprocess(src):
    lines, out, i, fence = src.splitlines(), [], 0, False
    while i < len(lines):
        ln = lines[i]
        m = re.match(r"^> \[!(\w+)\]\s*(.*)$", ln)
        if m and not fence and m.group(1) in CALL:
            kind, body = m.group(1), [m.group(2)]
            i += 1
            while i < len(lines) and lines[i].startswith(">"):
                body.append(re.sub(r"^> ?", "", lines[i])); i += 1
            out += ["", f'<div class="callout {kind.lower()}"><span class="cl">{CALL[kind]}</span>', "",
                    *preprocess("\n".join(body)).splitlines(), "", "</div>", ""]
            continue
        if ln.lstrip().startswith("```"):
            tag = ln.strip()[3:]
            if not fence and tag in ("eer", "mermaid"):
                body = []; i += 1
                while not lines[i].strip().startswith("```"): body.append(lines[i]); i += 1
                i += 1
                inner = eer_svg("\n".join(body)) if tag == "eer" else \
                    '<pre class="mermaid">' + html.escape("\n".join(body), quote=False).replace("\n", "&#10;") + "</pre>"
                out += ["", f'<figure class="fig">{inner}</figure>', ""]
                continue
            fence = not fence
        if not fence:
            if ln.startswith("|") and out and out[-1].strip() and not out[-1].startswith("|"): out.append("")
            parts = re.split(r"(`[^`]*`)", ln)
            ln = "".join(p if p.startswith("`") else re.sub(r"==(?=\S)(.+?)(?<=\S)==", r"<mark>\1</mark>", p) for p in parts)
        out.append(ln); i += 1
    return "\n".join(out)

def md(src):
    h = subprocess.run(["pandoc", "-f", "gfm", "-t", "html5", "--no-highlight"], input=preprocess(src),
                       capture_output=True, text=True, encoding="utf-8", check=True).stdout
    return re.sub(r"<table>(.*?)</table>", r'<div class="tw"><table>\1</table></div>', h, flags=re.S)

def inline(s):
    s = html.escape(s.strip(), quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    return re.sub(r"`(.+?)`", r"<code>\1</code>", s)

def slugify(s): return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:60]

def split_h2(src):
    parts = re.split(r"(?m)^## +", src)
    return parts[0], [(p.split("\n", 1)[0], p.split("\n", 1)[1] if "\n" in p else "") for p in parts[1:]]

PRI = {"must": ("p3", "Must know"), "imp": ("p2", "Important"), "basic": ("p1", "Basics")}

# ---------------- page shell ----------------
THEME = """<script>(function(){var d=document.documentElement;d.dataset.theme=localStorage.getItem('theme')||'dark';
d.style.setProperty('--fs',(localStorage.getItem('adb:fs')||17)+'px');})();</script>"""

def sidebar(pre, cur):
    def a(href, label, key, extra=""):
        return f'<a href="{pre}{href}" class="{"on" if key == cur else ""}">{extra}{html.escape(label)}</a>'
    def tool(href, label, hint, key):
        return f'<a href="{pre}{href}" class="two {"on" if key == cur else ""}">{html.escape(label)}<small>{html.escape(hint)}</small></a>'
    s = a("learn/index.html", "Start learning (short lessons)", "learn") + a("index.html", "Home", "home") + "<h4>Units (notes and questions)</h4>"
    for n, f, t, *_ in UNITS:
        on = cur in (f, "answers_" + f)
        s += f'<a href="{pre}pages/{f}.html" class="{"on" if on else ""}"><i class="dot">{n}</i>{html.escape(t)}</a>'
    s += "<h4>After studying</h4>" + tool("pages/02_cheat_sheet.html", "Revision sheet", "Everything on one page", "02_cheat_sheet")
    s += tool("pages/flashcards.html", "Flashcards", "Remember the terms", "flashcards")
    s += tool("pages/short_questions.html", "Short questions", "One-line answers", "short_questions")
    s += tool("quiz/quiz.html", "Quiz", "Multiple choice, scored", "quiz")
    s += tool("pages/my_notes.html", "My highlights", "What you marked", "my_notes")
    s += "<h4>About the exam</h4>" + a("pages/00_analysis.html", "Exam analysis", "00_analysis")
    s += a("pages/03_study_plan.html", "Study plan", "03_study_plan") + a("pages/01_how_to_score_more.html", "How to score more", "01_how_to_score_more")
    s += a("STUDY_GUIDE.html", "Printable full guide", "guide")
    return s

def tabs(f, cur):
    return '<nav class="tabs">' + "".join(f'<a href="{h}" class="{"on" if k == cur else ""}">{t}<small>{d}</small></a>' for k, h, t, d in (
        ("notes", f"{f}.html", "1. Notes", "Understand it"), ("qa", f"answers_{f}.html", "2. Questions and answers", "Practise it"))) + "</nav>"

def shell(pre, cur, title, inner, unit=0, scripts="", toc=False, head=""):
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>{THEME}<link rel="stylesheet" href="{pre}assets/site.css">{head}</head>
<body class="app u{unit}" data-page="{cur}" data-root="{pre}" data-title="{html.escape(title.split(' · ')[0])}">
<header class="top"><button class="ibtn menu" data-act="menu">Menu</button>
<a class="brand" href="{pre}index.html">Cloud Computing<small>CSC481 · TU CSIT VIII</small></a><span class="sp"></span>
<div class="search"><input id="q" type="search" placeholder="Search notes  ( / )" autocomplete="off" aria-label="Search"><div id="qr" hidden></div></div>
<button class="ibtn" data-act="smaller" title="Smaller text">A−</button><button class="ibtn" data-act="bigger" title="Bigger text">A+</button>
<button class="ibtn" data-act="theme" title="Light or dark">◐</button></header>
<nav class="side">{sidebar(pre, cur)}</nav>
<main class="{'has-toc' if toc else ''}"><div class="doc"><article>{inner}</article>{'<aside class="toc" id="toc"></aside>' if toc else ''}</div></main>
<script src="{pre}assets/search.js"></script>{scripts}<script src="{pre}assets/app.js"></script></body></html>"""

MERMAID = '<script src="../assets/mermaid.min.js"></script>'
search = []

def index_entry(url, where, title, body_html):
    text = re.sub(r"<(svg|pre class=\"mermaid\").*?</(svg|pre)>", " ", body_html, flags=re.S)
    text = html.unescape(re.sub(r"<[^>]+>", " ", text))
    search.append({"u": url, "w": where, "t": title, "x": re.sub(r"\s+", " ", text)[:8000]})

def pager(prev, nxt):
    l = f'<a href="{prev[0]}"><small>Previous</small>{html.escape(prev[1])}</a>' if prev else "<span></span>"
    r = f'<a class="r" href="{nxt[0]}"><small>Next</small>{html.escape(nxt[1])}</a>' if nxt else "<span></span>"
    return f'<div class="pager">{l}{r}</div>'

print_parts = []

# ---------------- unit note pages ----------------
for n, f, short, full, hrs, focus in UNITS:
    intro, secs = split_h2((ROOT / "notes" / f"{f}.md").read_text(encoding="utf-8"))
    body, rows, counts = [], [], {"must": 0, "imp": 0, "basic": 0}
    for head, src in secs:
        bits = [b.strip() for b in head.split("|")]
        title, pri, years = bits[0], (bits[1] if len(bits) > 1 else ""), (bits[2] if len(bits) > 2 else "")
        sid, h = slugify(title), md(src)
        plain = re.search(r"> \[!PLAIN\] (.+)", src)
        if title != "Which is which":
            rows.append(f'<tr><td><a href="#{sid}">{inline(title)}</a></td><td>{inline(plain.group(1)) if plain else ""}</td><td>{PRI.get(pri, ("", ""))[1]}</td></tr>')
        tags = ""
        if pri in PRI:
            counts[pri] += 1
            tags += f'<span class="pri {PRI[pri][0]}">{PRI[pri][1]}</span>'
        if years: tags += f'<span class="yr">Asked {html.escape(years)}</span>'
        body.append(f'<section class="topic {pri}" id="{sid}" data-sec="{sid}"><div class="tags">{tags}</div><h2>{inline(title)}</h2>{h}</section>')
        index_entry(f"pages/{f}.html#{sid}", f"Unit {n}", title, h)
    hero = f"""<div class="hero"><span class="kicker">Unit {n} · {hrs} hours</span><h1>{html.escape(full)}</h1>
<p>Focus on: {html.escape(focus)}.</p>
<div class="modes"><div class="seg" role="group" aria-label="Reading mode">
<button data-mode="learn">Learn</button><button data-mode="revise">Revise</button><button data-mode="recall">Recall test</button></div>
<label class="chk"><input type="checkbox" id="onlymust"> Must-know only</label>
</div>
<div class="prog"><div class="bar"><i id="pbar"></i></div><span id="ptext"></span></div></div>
<p class="help"><b>Learn</b> shows everything. <b>Revise</b> keeps the one-line summaries, tables, diagrams and memory hooks. <b>Recall test</b> hides key terms until you click them. Select any text to highlight it or attach a note.</p>"""
    topicmap = (f'<details class="map" open><summary>What is in this unit</summary><div class="tw"><table><thead><tr><th>Topic</th><th>What it is about</th><th>Priority</th></tr></thead>'
                f'<tbody>{"".join(rows)}</tbody></table></div></details>')
    i = n - 1
    nav = pager((f"{UNITS[i-1][1]}.html", "Unit %d · %s" % (n-1, UNITS[i-1][2])) if i else None,
                (f"answers_{f}.html", f"Unit {n} important questions"))
    (ROOT / "pages" / f"{f}.html").write_text(
        shell("../", f, f"Unit {n} {short} · Cloud Computing", tabs(f, "notes") + hero + md(intro) + topicmap + "".join(body) + nav, n, MERMAID, True), encoding="utf-8")
    print_parts.append((f"Unit {n}: {short}", hero.split('<div class="modes">')[0] + "</div>" + md(intro) + "".join(body)))

# ---------------- important-question pages ----------------
asked = {}
qa_total = 0
for n, f, short, full, *_ in UNITS:
    intro, secs = split_h2((ROOT / "questions" / f"{f}.md").read_text(encoding="utf-8"))
    cards = []
    for k, (head, src) in enumerate(secs, 1):
        title, marks, years = [b.strip() for b in head.rsplit("|", 2)]
        src = src.strip()
        m = re.match(r"Keywords:\s*(.+)", src)
        keys = [x.strip() for x in m.group(1).split(";")] if m else []
        h = md(src[m.end():] if m else src)
        sid = f"q{n}-{k}"
        refs = re.findall(r"(20\d\d):(\d+)", years)
        for y, q in refs: asked.setdefault((y, int(q)), []).append(sid)
        tag = "".join(f'<span class="yr">{y} Q{q}</span>' for y, q in refs) or '<span class="yr pred">Predicted</span>'
        rep = len({y for y, _ in refs})
        if rep >= 2: tag = f'<span class="pri p3">Repeated {rep} years</span>' + tag
        kw = "".join(f"<li>{inline(x)}</li>" for x in keys)
        cards.append(f"""<section class="qa" id="{sid}" data-sec="{sid}" data-rep="{rep}"><button class="qh" aria-expanded="false">
<span class="mk">{marks}<small>marks</small></span><span class="qt">{inline(title)}</span></button><div class="tags">{tag}</div>
<div class="ans"><div class="kw"><span class="cl">Keywords the answer must contain</span><ul>{kw}</ul></div>{h}</div></section>""")
        index_entry(f"pages/answers_{f}.html#{sid}", f"Unit {n} question", title, h)
        qa_total += 1
    hero = f"""<div class="hero"><span class="kicker">Unit {n} · {len(secs)} questions with full answers</span><h1>{html.escape(short)}: important questions</h1>
<p>Answer each one aloud or on paper first, then open it and check your keywords.</p>
<div class="modes"><button class="btn primary" data-act="openall">Open all answers</button><button class="btn" data-act="closeall">Close all</button>
</div>
<div class="prog"><div class="bar"><i id="pbar"></i></div><span id="ptext"></span></div></div>"""
    nav = pager((f"{f}.html", f"Unit {n} notes"),
                (f"{UNITS[n][1]}.html", "Unit %d · %s" % (n+1, UNITS[n][2])) if n < len(UNITS) else ("02_cheat_sheet.html", "Last-day revision sheet"))
    (ROOT / "pages" / f"answers_{f}.html").write_text(
        shell("../", "answers_" + f, f"Unit {n} questions · Cloud Computing", tabs(f, "qa") + hero + md(intro) + "".join(cards) + nav, n, MERMAID, False), encoding="utf-8")
    print_parts.append((f"Unit {n} questions", f"<h1>Unit {n}: important questions</h1>" + "".join(cards)))

# ---------------- extra pages ----------------
for path, name, title in EXTRA:
    h = md((ROOT / path).read_text(encoding="utf-8"))
    (ROOT / "pages" / f"{name}.html").write_text(
        shell("../", name, f"{title} · Cloud Computing", f'<section class="plain" data-sec="{name}">{h}</section>', 0, MERMAID, True), encoding="utf-8")
    index_entry(f"pages/{name}.html", "Page", title, h)
    if name == "02_cheat_sheet": print_parts.append((title, h))

# flashcards from the markdown tables
cards, unit = [], 1
for ln in (ROOT / "quiz/flashcards.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"## Unit (\d)", ln)
    if m: unit = int(m.group(1)); continue
    m = re.match(r"\|(.+?)\|(.+)\|\s*$", ln)
    if m and m.group(1).strip() not in ("Term",) and not set(m.group(1).strip()) <= set("-: "):
        cards.append({"u": unit, "t": inline(m.group(1).replace("**", "")), "d": inline(m.group(2))})
opts = "".join(f'<option value="{u[0]}">Unit {u[0]}</option>' for u in UNITS)
fc = f"""<div class="hero"><span class="kicker">{len(cards)} cards</span><h1>Flashcards</h1><p>Say the definition, then flip. Cards you miss come back until you know them.</p>
<div class="modes"><select id="fcu" aria-label="Unit"><option value="0">All units</option>{opts}</select><label class="chk"><input type="checkbox" id="fcr"> Definition first</label></div></div>
<button class="card3" id="card"></button><div class="fcbtns"><button class="btn" id="again">Again <kbd>1</kbd></button><button class="btn primary" id="got">Got it <kbd>2</kbd></button></div>
<p class="muted" id="fcs"></p><script>window.CARDS={json.dumps(cards, ensure_ascii=False).replace("</", "<\\/")}</script>"""
(ROOT / "pages" / "flashcards.html").write_text(shell("../", "flashcards", "Flashcards · Cloud Computing", fc), encoding="utf-8")

mine = """<div class="hero"><span class="kicker">Saved in this browser</span><h1>My highlights &amp; notes</h1><p>Everything you highlighted, noted or marked for later, in one place.</p>
<div class="modes"><button class="btn primary" data-act="export">Download as text</button><button class="btn" data-act="backup">Backup file</button>
<label class="btn">Restore backup<input type="file" id="restore" accept=".json" hidden></label><button class="btn" data-act="print">Print</button></div></div><div id="mine"></div>"""
(ROOT / "pages" / "my_notes.html").write_text(shell("../", "my_notes", "My notes · Cloud Computing", mine), encoding="utf-8")

# ---------------- quiz ----------------
# ---------- generate quiz.html from template + questions ----------
UNIT_NAMES = ["Introduction", "Architecture", "Virtualization", "Programming Models", "Cloud Security", "Platforms and Applications"]
_qs = (ROOT / "quiz/questions.js").read_text(encoding="utf-8").strip().rstrip(",")
_qcount = len(re.findall(r"^\[\d,", _qs, flags=re.M))
_units = "".join(f'<option value="{i+1}">Unit {i+1} – {n}</option>' for i, n in enumerate(UNIT_NAMES))

_tpl = (ROOT / "quiz/quiz_template.html").read_text(encoding="utf-8")
_page = shell("../", "quiz", "Quiz · Cloud Computing", "")
_chrome = _page[_page.index("<header"):_page.index("<main")]
(ROOT / "quiz" / "quiz.html").write_text(_tpl.replace("{{CHROME}}", _chrome).replace("{{COUNT}}", str(_qcount)).replace("{{UNITS}}", _units).replace("{{QUESTIONS}}", _qs), encoding="utf-8")

# ---------------- guided lessons ----------------
LEARN = """<div class="lrn">
<section id="start">
<h1>Start learning</h1>
<p class="lede">Fifteen short lessons in a sensible order. Each one gives you the big idea, a real-life comparison, a figure to remember, a memory hook and two quick checks. Do one, and the next one makes sense.</p>

<button class="go main" id="resume" hidden style="width:100%;margin-bottom:12px"><b id="resumeT"></b><span id="resumeS"></span></button>

<div class="startbox"><h3>What do you want to learn?</h3><p class="hint">Type a topic (for example hypervisor, MapReduce, SaaS, security, Azure) and press Enter to jump straight to it.</p>
<div class="finder"><input id="find" type="text" placeholder="Type a topic..." autocomplete="off" aria-label="Topic"><div class="sugg" id="sugg"></div></div></div>

<div class="goes">
<button class="go main" id="beginAll"><b>Start from the beginning</b><span>Recommended. All 15 lessons, about 1.5 hours.</span></button>
<button class="go" id="beginFast"><b>Fast track: must-know only</b><span>7 lessons that cover the most likely exam questions.</span></button>
</div>

<h3 style="margin:26px 0 0">Or pick any lesson <small style="color:var(--faint);font-weight:400" id="statline"></small></h3>
<div class="map" id="map"></div>
<p style="margin-top:18px"><button class="ibtn" id="reset">Reset my progress</button></p>
</section>

<section id="lesson" hidden>
<div class="prog"><div class="row2"><button class="ibtn" id="home">All lessons</button><div class="bar2"><i id="pbar"></i></div><span id="ptxt"></span></div><div class="dots" id="dots"></div></div>
<div id="body">
<div class="ltop" id="ltop"></div><h2 class="lt" id="ltitle"></h2>
<div class="blk"><div class="lab">The big idea</div><div class="big" id="big"></div></div>
<div class="blk"><div class="analogy" id="analogy"></div></div>
<div class="blk"><div class="lab">Figure to remember</div><div class="figure" id="visual"></div></div>
<div class="blk remember"><div class="lab">Lock it in</div><div id="remember"></div></div>
<div class="blk chk"><div class="lab">Check yourself</div><div id="checks"></div><div class="done-banner" id="banner">Lesson learned. Move on when you are ready.</div></div>
<div class="blk"><div class="exam" id="exam"></div></div>
<div class="nav2"><button class="btn" id="prev">← Previous</button><a class="btn" id="deep" href="#">Full notes for this topic</a><span class="sp"></span><button class="btn primary" id="next">Next lesson →</button></div>
</div>
<div id="finish" class="finish" hidden><h2>Nicely done</h2><p id="finMsg"></p>
<p><a class="btn primary" href="../quiz/quiz.html">Take the full quiz</a> <a class="btn" href="../pages/02_cheat_sheet.html">Open the cheat sheet</a> <button class="btn" id="home2">Back to all lessons</button></p></div>
</section></div>"""
LEARN_TAIL = '<script src="lessons.js"></script><script src="../assets/learn.js"></script>'
(ROOT / "learn").mkdir(exist_ok=True)
(ROOT / "learn" / "index.html").write_text(shell("../", "learn", "Start learning · Cloud Computing", LEARN, scripts=LEARN_TAIL,
    head='<link rel="stylesheet" href="../assets/learn.css">'), encoding="utf-8")

# ---------------- home ----------------
ucards = ""
for n, f, short, full, hrs, focus in UNITS:
    nq = len(split_h2((ROOT / "questions" / f"{f}.md").read_text(encoding="utf-8"))[1])
    nt = len(split_h2((ROOT / "notes" / f"{f}.md").read_text(encoding="utf-8"))[1])
    ucards += f"""<div class="ucard u{n}" data-unit="{f}" data-total="{nt}"><span class="kicker">Unit {n} · {hrs} h</span><h3>{html.escape(short)}</h3><p>{html.escape(focus)}</p>
<div class="bar"><i></i></div><small class="pt">0 of {nt} topics done</small>
<div class="ua"><a class="btn primary" href="pages/{f}.html">Notes</a><a class="btn" href="pages/answers_{f}.html">{nq} questions</a></div></div>"""
home = f"""<div class="hero home"><span class="kicker">CSC481 · 60 theory marks · 3 hours</span><h1>Introduction to Cloud Computing</h1>
<p>Built from the syllabus (no past papers were available). Read each unit once, test yourself with the important questions, then come back only for what you flagged.</p></div>
<p><a class="btn primary" href="learn/index.html">New here? Start with the short lessons</a></p>
<ol class="steps"><li><b>Learn</b><span>Read a unit. Highlight what is new to you. Press “Done” on each topic.</span></li>
<li><b>Practise</b><span>Answer the unit's questions from memory, then check the keywords.</span></li>
<li><b>Revise</b><span>Switch a unit to Revise or Recall mode, and clear your review list.</span></li></ol>
<h2 class="sh">Units <small>suggested order: 2 → 3 → 4 → 6 → 5 → 1</small></h2><div class="ugrid">{ucards}</div>
<h2 class="sh">Your review list</h2><div id="review" class="review"><p class="muted">Nothing yet. Press “Review later” on any topic or question and it appears here.</p></div>
<h2 class="sh">Usual TU paper pattern</h2>
<div class="tw"><table><thead><tr><th>Section</th><th>You answer</th><th>Marks</th><th>Time to spend</th></tr></thead><tbody>
<tr><td><b>A</b> (long)</td><td>any 2 of 3</td><td>2 × 10 = 20</td><td>about 28 min each</td></tr>
<tr><td><b>B</b> (short)</td><td>any 8 of 9</td><td>8 × 5 = 40</td><td>about 9 min each</td></tr></tbody></table></div>
<h2 class="sh">More</h2><div class="more"><a href="pages/02_cheat_sheet.html">Last-day revision sheet</a><a href="pages/flashcards.html">Flashcards</a><a href="quiz/quiz.html">MCQ quiz</a>
<a href="pages/short_questions.html">Short questions</a><a href="pages/00_analysis.html">Exam analysis</a><a href="STUDY_GUIDE.pdf">PDF of everything</a></div>"""
(ROOT / "index.html").write_text(shell("", "home", "Cloud Computing · Exam preparation", home), encoding="utf-8")

# ---------------- single printable guide ----------------
toc = "".join(f'<li><a href="#p{i}">{html.escape(t)}</a></li>' for i, (t, _) in enumerate(print_parts))
allh = f'<div class="hero"><span class="kicker">CSC481</span><h1>Cloud Computing: complete guide</h1></div><ol class="printtoc">{toc}</ol>'
allh += "".join(f'<div class="part" id="p{i}">{b}</div>' for i, (_, b) in enumerate(print_parts))
(ROOT / "STUDY_GUIDE.html").write_text(shell("", "guide", "Complete guide · Cloud Computing", allh, 0,
    '<script src="assets/mermaid.min.js"></script>'), encoding="utf-8")

(ROOT / "assets" / "search.js").write_text("window.IDX=" + json.dumps(search, ensure_ascii=False) + ";", encoding="utf-8")
print(f"built: {len(UNITS)} unit pages, {qa_total} questions, {len(cards)} flashcards, {_qcount} quiz questions")
