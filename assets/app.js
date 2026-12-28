/* Reading modes, progress, highlights, notes, search. Everything is stored in this browser only. */
(function () {
  'use strict';
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
  const body = document.body, page = body.dataset.page, root = body.dataset.root;
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem('cc:' + k)) || d; } catch (e) { return d; } };
  const save = (k, v) => localStorage.setItem('cc:' + k, JSON.stringify(v));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const el = (tag, cls, htm) => { const e = document.createElement(tag); if (cls) e.className = cls; if (htm != null) e.innerHTML = htm; return e; };
  let marks = load('marks', []), done = load('done', {}), flag = load('flag', {}), notes = load('notes', {});
  const secs = $$('[data-sec]');
  const key = s => page + '#' + s.dataset.sec;
  const titleOf = s => ($('h2', s) || $('.qt', s) || $('h1', s) || { textContent: body.dataset.title }).textContent.trim();
  const meta = s => ({ title: titleOf(s), page: body.dataset.title, url: 'pages/' + page + '.html#' + s.id });

  /* ---------- diagrams ---------- */
  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: false, securityLevel: 'loose', theme: 'base', fontFamily: 'Segoe UI, system-ui, sans-serif',
      themeVariables: { primaryColor: '#eef4ff', primaryBorderColor: '#4a6fd1', primaryTextColor: '#172033', lineColor: '#5a6785',
        secondaryColor: '#fff4dc', tertiaryColor: '#f6f8fc', fontSize: '14px' }
    });
    (async () => {
      const list = $$('pre.mermaid');
      for (let i = 0; i < list.length; i++) {
        try { list[i].innerHTML = (await mermaid.render('mm' + i, list[i].textContent)).svg; }
        catch (e) { list[i].classList.add('mfail'); console.error('diagram failed', i, e); }
      }
      body.dataset.done = '1';
    })();
  }

  /* ---------- per topic: done / review later / my note ---------- */
  if (page !== 'guide') secs.filter(s => !s.classList.contains('plain')).forEach(s => {
    const k = key(s), bar = el('div', 'tools');
    const d = el('button', 'tool done', ''), f = el('button', 'tool later', ''), n = el('button', 'tool', '✎ My note');
    const ta = el('textarea', 'mynote');
    ta.placeholder = 'Write your own words, a trick, a doubt… (saved automatically)';
    ta.value = notes[k] ? notes[k].text : ''; ta.hidden = !ta.value;
    const paint = () => {
      d.textContent = done[k] ? '✓ Done' : (s.classList.contains('qa') ? '○ I can answer this' : '○ Mark done');
      f.textContent = flag[k] ? '★ In review list' : '☆ Review later';
      d.classList.toggle('on', !!done[k]); f.classList.toggle('on', !!flag[k]);
      s.classList.toggle('is-done', !!done[k]); progress();
    };
    d.onclick = () => { if (done[k]) delete done[k]; else done[k] = 1; save('done', done); paint(); };
    f.onclick = () => { if (flag[k]) delete flag[k]; else flag[k] = meta(s); save('flag', flag); paint(); };
    n.onclick = () => { ta.hidden = !ta.hidden; if (!ta.hidden) ta.focus(); };
    ta.oninput = () => { if (ta.value.trim()) notes[k] = Object.assign(meta(s), { text: ta.value }); else delete notes[k]; save('notes', notes); };
    bar.append(d, f, n);
    (s.classList.contains('qa') ? $('.ans', s) : s).append(bar, ta);
    paint();
  });

  function progress() {
    const t = secs.filter(s => !s.classList.contains('plain'));
    const bar = $('#pbar'); if (!bar || !t.length) return;
    const n = t.filter(s => done[key(s)]).length;
    bar.style.width = (100 * n / t.length) + '%';
    $('#ptext').textContent = n + ' of ' + t.length + ' done';
  }
  progress();

  /* ---------- reading modes ---------- */
  const setMode = m => {
    body.classList.remove('m-learn', 'm-revise', 'm-recall'); body.classList.add('m-' + m);
    $$('.seg button').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
    $$('.shown').forEach(x => x.classList.remove('shown'));
    save('mode', m);
  };
  if ($('.seg')) { setMode(load('mode', 'learn')); $$('.seg button').forEach(b => b.onclick = () => setMode(b.dataset.mode)); }
  const om = $('#onlymust'); if (om) om.onchange = () => body.classList.toggle('only-must', om.checked);
  const op = $('#onlypast'); if (op) op.onchange = () => body.classList.toggle('only-past', op.checked);
  document.addEventListener('click', e => {
    if (!body.classList.contains('m-recall')) return;
    const t = e.target.closest('section.topic strong, section.topic mark');
    if (t) t.classList.toggle('shown');
  });

  /* ---------- question cards ---------- */
  const openQ = (s, on) => { s.classList.toggle('open', on); $('.qh', s).setAttribute('aria-expanded', on); };
  $$('.qa').forEach(s => $('.qh', s).onclick = () => openQ(s, !s.classList.contains('open')));

  /* ---------- highlights ---------- */
  const SKIP = 'figure, .tools, .mynote, .tags, script';
  function textNodes(s) {
    const w = document.createTreeWalker(s, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest(SKIP) || !n.data.trim() ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const out = []; let n; while ((n = w.nextNode())) out.push(n); return out;
  }
  function paintMark(s, m) {
    let pos = 0; const todo = [];
    textNodes(s).forEach(n => {
      const a = Math.max(m.start - pos, 0), b = Math.min(m.end - pos, n.data.length);
      if (a < b) todo.push([n, a, b]);
      pos += n.data.length;
    });
    todo.forEach(([n, a, b]) => {
      const r = document.createRange(); r.setStart(n, a); r.setEnd(n, b);
      const u = el('span', 'hl ' + m.color + (m.note ? ' noted' : '')); u.dataset.id = m.id; if (m.note) u.title = m.note;
      r.surroundContents(u);
    });
  }
  const sectionOf = node => (node.nodeType === 1 ? node : node.parentElement).closest('[data-sec]');
  secs.forEach(s => marks.filter(m => m.page === page && m.sec === s.dataset.sec).forEach(m => paintMark(s, m)));

  const pop = el('div', 'pop'); pop.hidden = true; body.append(pop);
  const place = rect => {
    pop.hidden = false;
    pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, rect.left + rect.width / 2 - pop.offsetWidth / 2)) + scrollX + 'px';
    pop.style.top = (rect.top > 70 ? rect.top - pop.offsetHeight - 8 : rect.bottom + 8) + scrollY + 'px';
  };
  const swatches = ['yellow', 'green', 'pink'].map(c => `<button class="sw ${c}" data-c="${c}" title="Highlight ${c}"></button>`).join('');

  function offsets(s, range) {
    let pos = 0, start = null, end = null;
    textNodes(s).forEach(n => {
      if (range.intersectsNode(n)) {
        const a = n === range.startContainer ? range.startOffset : 0;
        const b = n === range.endContainer ? range.endOffset : n.data.length;
        if (b > a) { if (start === null) start = pos + a; end = pos + b; }
      }
      pos += n.data.length;
    });
    return start === null ? null : { start, end };
  }
  function offerHighlight() {
    const sel = getSelection();
    if (!sel.rangeCount || sel.isCollapsed || page === 'guide') return;
    const range = sel.getRangeAt(0), s = sectionOf(range.startContainer);
    if (!s || sectionOf(range.endContainer) !== s || !sel.toString().trim()) return;
    const o = offsets(s, range); if (!o) return;
    const text = sel.toString().trim().replace(/\s+/g, ' ');
    pop.innerHTML = swatches + '<button class="pbtn" data-c="yellow" data-note="1">+ Note</button>';
    $$('button', pop).forEach(b => b.onclick = () => {
      const note = b.dataset.note ? (prompt('Your note for: ' + text.slice(0, 60)) || '') : '';
      const m = Object.assign(meta(s), { id: 'h' + Date.now(), page, pageTitle: body.dataset.title, sec: s.dataset.sec, start: o.start, end: o.end, text, color: b.dataset.c, note });
      marks.push(m); save('marks', marks); paintMark(s, m); sel.removeAllRanges(); pop.hidden = true;
    });
    place(range.getBoundingClientRect());
  }
  const unwrap = id => $$(`.hl[data-id="${id}"]`).forEach(u => { const p = u.parentNode; u.replaceWith(...u.childNodes); p.normalize(); });
  function editHighlight(u) {
    const m = marks.find(x => x.id === u.dataset.id); if (!m) return;
    pop.innerHTML = (m.note ? `<span class="pnote">${esc(m.note)}</span>` : '') + '<button class="pbtn" data-a="note">Edit note</button><button class="pbtn" data-a="del">Remove</button>';
    $('[data-a=note]', pop).onclick = () => {
      const v = prompt('Note', m.note || ''); if (v === null) return;
      m.note = v; save('marks', marks); $$(`.hl[data-id="${m.id}"]`).forEach(x => { x.title = v; x.classList.toggle('noted', !!v); }); pop.hidden = true;
    };
    $('[data-a=del]', pop).onclick = () => { marks = marks.filter(x => x !== m); save('marks', marks); unwrap(m.id); pop.hidden = true; };
    place(u.getBoundingClientRect());
  }
  document.addEventListener('pointerup', e => {
    if (pop.contains(e.target)) return;
    setTimeout(() => {
      if (!getSelection().isCollapsed) return offerHighlight();
      const u = e.target.closest && e.target.closest('.hl');
      if (u && !body.classList.contains('m-recall')) editHighlight(u); else pop.hidden = true;
    }, 10);
  });
  document.addEventListener('selectionchange', () => { if (matchMedia('(pointer:coarse)').matches) { clearTimeout(offerHighlight.t); offerHighlight.t = setTimeout(offerHighlight, 500); } });

  /* ---------- table of contents ---------- */
  const toc = $('#toc');
  if (toc) {
    const hs = $$('article h1, article h2').filter(h => !h.closest('.hero'));
    if (hs.length < 3) toc.remove(); else {
      toc.innerHTML = '<b>On this page</b>';
      hs.forEach((h, i) => {
        const target = h.closest('section.topic') || h; if (!target.id) target.id = 'h' + i;
        const a = el('a', target.classList.contains('must') ? 'must' : '', esc(h.textContent)); a.href = '#' + target.id; toc.append(a);
      });
      const links = $$('a', toc);
      addEventListener('scroll', () => {
        let cur = 0; hs.forEach((h, i) => { if (h.getBoundingClientRect().top < 160) cur = i; });
        links.forEach((l, i) => l.classList.toggle('on', i === cur));
      }, { passive: true });
    }
  }

  /* ---------- deep links into a collapsed answer ---------- */
  const goHash = () => {
    const t = location.hash && document.getElementById(location.hash.slice(1));
    if (t) { if (t.classList.contains('qa')) openQ(t, true); setTimeout(() => t.scrollIntoView(), 80); }
  };
  addEventListener('hashchange', goHash); goHash();

  /* ---------- home: progress and review list ---------- */
  $$('.ucard').forEach(c => {
    const n = Object.keys(done).filter(k => k.startsWith(c.dataset.unit + '#')).length, t = +c.dataset.total;
    $('.bar>i', c).style.width = Math.min(100, 100 * n / t) + '%'; $('.pt', c).textContent = n + ' of ' + t + ' topics done';
  });
  const rv = $('#review');
  if (rv && Object.keys(flag).length) rv.innerHTML = Object.values(flag).map(m => `<a href="${root}${m.url}"><small>${esc(m.page)}</small>${esc(m.title)}</a>`).join('');

  /* ---------- my notes page ---------- */
  const mine = $('#mine');
  function collect() {
    const g = {};
    const at = m => (g[m.url] = g[m.url] || { m, hl: [], note: '', flag: false });
    marks.forEach(m => at(m).hl.push(m));
    Object.values(notes).forEach(m => at(m).note = m.text);
    Object.values(flag).forEach(m => at(m).flag = true);
    return Object.entries(g).sort();
  }
  if (mine) {
    const list = collect();
    mine.innerHTML = list.length ? list.map(([url, v]) => `<div class="mcard"><a href="${root}${url}"><small>${esc(v.m.pageTitle || v.m.page)}</small>${esc(v.m.title)}</a>${v.flag ? '<span class="pri p2">Review later</span>' : ''}` +
      v.hl.map(h => `<p><span class="hl ${h.color}">${esc(h.text)}</span>${h.note ? ' <em>— ' + esc(h.note) + '</em>' : ''}</p>`).join('') +
      (v.note ? `<pre>${esc(v.note)}</pre>` : '') + '</div>').join('') : '<p class="muted">Nothing saved yet. Open a unit, select some text and pick a colour.</p>';
  }
  const download = (name, text) => { const a = el('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = name; a.click(); };
  const restore = $('#restore');
  if (restore) restore.onchange = async () => {
    try {
      const d = JSON.parse(await restore.files[0].text());
      const ids = new Set(marks.map(m => m.id));
      save('marks', marks.concat((d.marks || []).filter(m => !ids.has(m.id))));
      save('done', Object.assign(done, d.done)); save('flag', Object.assign(flag, d.flag)); save('notes', Object.assign(notes, d.notes));
      location.reload();
    } catch (e) { alert('That file is not a backup from this site.'); }
  };

  /* ---------- flashcards ---------- */
  const card = $('#card');
  if (card && window.CARDS) {
    let pile = [], total = 0, flipped = false;
    const draw = () => {
      const c = pile[0], rev = $('#fcr').checked;
      $('#fcs').textContent = c ? `${total - pile.length} known · ${pile.length} to go` : '';
      if (!c) { card.innerHTML = '<b>All done.</b><small>Change the unit to start again.</small>'; return; }
      const front = rev ? c.d : c.t, backside = rev ? c.t : c.d;
      card.innerHTML = `<small>Unit ${c.u} · ${flipped ? 'answer' : 'click or press space to flip'}</small><b>${flipped ? backside : front}</b>`;
      card.classList.toggle('flip', flipped);
    };
    const start = () => { const u = +$('#fcu').value; pile = CARDS.filter(c => !u || c.u === u).sort(() => Math.random() - .5); total = pile.length; flipped = false; draw(); };
    card.onclick = () => { flipped = !flipped; draw(); };
    $('#got').onclick = () => { pile.shift(); flipped = false; draw(); };
    $('#again').onclick = () => { if (pile.length) pile.splice(Math.min(4, pile.length - 1), 0, pile.shift()); flipped = false; draw(); };
    $('#fcu').onchange = start; $('#fcr').onchange = draw;
    addEventListener('keydown', e => {
      if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.key === ' ') { e.preventDefault(); card.click(); } else if (e.key === '1') $('#again').click(); else if (e.key === '2') $('#got').click();
    });
    start();
  }

  /* ---------- search ---------- */
  const q = $('#q'), qr = $('#qr');
  if (q) {
    q.oninput = () => {
      const words = q.value.toLowerCase().split(/\s+/).filter(w => w.length > 1);
      if (!words.length) { qr.hidden = true; return; }
      const hits = (window.IDX || []).map(x => {
        const t = x.t.toLowerCase(), all = t + ' ' + x.x.toLowerCase();
        return words.every(w => all.includes(w)) ? { x, s: words.filter(w => t.includes(w)).length } : null;
      }).filter(Boolean).sort((a, b) => b.s - a.s).slice(0, 12);
      qr.innerHTML = hits.length ? hits.map(h => `<a href="${root}${h.x.u}"><small>${esc(h.x.w)}</small>${esc(h.x.t)}</a>`).join('') : '<span>No match</span>';
      qr.hidden = false;
    };
    addEventListener('keydown', e => {
      if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
      if (e.key === 'Escape') { qr.hidden = true; pop.hidden = true; q.blur(); }
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search')) qr.hidden = true; });
  }

  /* ---------- buttons ---------- */
  const acts = {
    menu: () => body.classList.toggle('nav-open'),
    theme: () => { const d = document.documentElement, n = d.dataset.theme === 'dark' ? 'light' : 'dark'; d.dataset.theme = n; localStorage.setItem('theme', n); },
    bigger: () => size(1), smaller: () => size(-1),
    openall: () => $$('.qa').forEach(s => openQ(s, true)), closeall: () => $$('.qa').forEach(s => openQ(s, false)),
    print: () => print(),
    backup: () => download('advanced-db-notes-backup.json', JSON.stringify({ marks, done, flag, notes })),
    export: () => download('advanced-db-my-notes.txt', collect().map(([, v]) =>
      `## ${v.m.title}  (${v.m.pageTitle || v.m.page})\n` + v.hl.map(h => `- ${h.text}${h.note ? '  [' + h.note + ']' : ''}\n`).join('') + (v.note ? v.note + '\n' : '')).join('\n'))
  };
  function size(d) {
    const s = Math.max(14, Math.min(22, +(localStorage.getItem('cc:fs') || 17) + d));
    localStorage.setItem('cc:fs', s); document.documentElement.style.setProperty('--fs', s + 'px');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (b && acts[b.dataset.act]) acts[b.dataset.act]();
    if (e.target.closest('.side a')) body.classList.remove('nav-open');
  });
  if (page === 'guide') { addEventListener('beforeprint', () => $$('.qa').forEach(s => openQ(s, true))); $$('.qa').forEach(s => openQ(s, true)); }
})();
