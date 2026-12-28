(function(){
const L = window.LESSONS, $ = id => document.getElementById(id);
const KEY = 'cc_learn_v1';
let st = {done:[], last:0, path:'all'};
try { st = Object.assign(st, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch(e){}
const save = () => localStorage.setItem(KEY, JSON.stringify(st));
const must = () => L.filter(l => l.must);
const pathList = () => st.path === 'fast' ? must() : L;
const idxOf = id => L.findIndex(l => l.id === id);
let cur = null;

/* ---------- start screen ---------- */
function drawStart(){
  $('start').hidden = false; $('lesson').hidden = true;
  const done = st.done.length, total = L.length;
  const nxt = L.find(l => !st.done.includes(l.id));
  $('resume').hidden = !(done && nxt);
  if (done && nxt){ $('resumeT').textContent = 'Resume: lesson ' + nxt.id + ', ' + nxt.title; $('resumeS').textContent = done + ' of ' + total + ' lessons learned'; $('resume').onclick = () => open(nxt.id); }
  $('map').innerHTML = '';
  L.forEach(l => {
    const b = document.createElement('button'); b.className = 'node' + (st.done.includes(l.id) ? ' done' : '') + (nxt && nxt.id === l.id ? ' cur' : '');
    b.innerHTML = '<span class="n">' + (st.done.includes(l.id) ? '✓' : l.id) + '</span><span class="t">' + l.title + '<small>Unit ' + l.unit + ' · ' + l.mins + ' min</small></span>' + (l.must ? '<span class="tag">must</span>' : '');
    b.onclick = () => open(l.id); $('map').appendChild(b);
  });
  $('statline').textContent = done + ' of ' + total + ' lessons learned';
}
$('beginAll').onclick = () => { st.path = 'all'; save(); open(1); };
$('beginFast').onclick = () => { st.path = 'fast'; save(); open(must()[0].id); };
$('reset').onclick = () => { if (confirm('Clear all saved progress?')) { st.done = []; st.last = 0; save(); drawStart(); } };

/* topic finder */
const q = $('find'), sg = $('sugg');
function suggest(){
  const t = q.value.trim().toLowerCase(); sg.innerHTML = '';
  if (!t) return;
  const hits = L.filter(l => (l.title + ' ' + l.kw).toLowerCase().includes(t)).slice(0, 5);
  if (!hits.length){ sg.innerHTML = '<p class="hint">No lesson matches "' + t.replace(/</g,'&lt;') + '". Try: hypervisor, MapReduce, SaaS, security, Azure.</p>'; return; }
  hits.forEach((l, i) => { const b = document.createElement('button'); if (!i) b.className = 'first';
    b.innerHTML = '<b>' + l.id + '.</b> ' + l.title + '<small>Unit ' + l.unit + '</small>'; b.onclick = () => open(l.id); sg.appendChild(b); });
}
q.oninput = suggest;
q.onkeydown = e => { if (e.key === 'Enter'){ const f = sg.querySelector('button'); if (f) f.click(); } };

/* ---------- lesson view ---------- */
function progress(){
  const list = pathList(), d = list.filter(l => st.done.includes(l.id)).length;
  $('pbar').style.width = Math.round(d / list.length * 100) + '%';
  $('ptxt').textContent = d + ' of ' + list.length + ' learned' + (st.path === 'fast' ? ' (fast track)' : '');
  $('dots').innerHTML = '';
  L.forEach(l => { const b = document.createElement('button'); b.textContent = l.id; b.title = l.title;
    b.className = (st.done.includes(l.id) ? 'done ' : '') + (cur && cur.id === l.id ? 'cur ' : '') + (st.path === 'fast' && !l.must ? 'skip' : '');
    b.onclick = () => open(l.id); $('dots').appendChild(b); });
}
function open(id){
  const l = L.find(x => x.id === id); if (!l) return; cur = l; st.last = id; save();
  location.hash = 'l' + id;
  $('start').hidden = true; $('lesson').hidden = false; $('finish').hidden = true; $('body').hidden = false;
  $('ltop').innerHTML = '<span>Lesson ' + l.id + ' of ' + L.length + '</span><span class="u">Unit ' + l.unit + '</span><span>' + l.mins + ' min</span>' + (l.must ? '<span class="u">Must-know</span>' : '');
  $('ltitle').textContent = l.title;
  $('big').innerHTML = l.big; $('analogy').innerHTML = l.analogy; $('visual').innerHTML = l.visual;
  $('remember').innerHTML = '<ul>' + l.remember.map(r => '<li>' + r + '</li>').join('') + '</ul><div class="hook"><b class="l">' + l.hook.label + '</b>' + l.hook.text + '</div>';
  $('exam').innerHTML = '<b>In the exam.</b> ' + l.exam;
  $('deep').href = '../pages/' + l.notes;
  drawChecks(l); progress(); updateNav();
  window.scrollTo({top: 0});
}
function drawChecks(l){
  const box = $('checks'); box.innerHTML = ''; let answered = 0;
  $('banner').classList.toggle('on', st.done.includes(l.id));
  l.checks.forEach((c, qi) => {
    const w = document.createElement('div'); w.className = 'qb';
    w.innerHTML = '<p class="q">' + (qi + 1) + '. ' + c.q + '</p>'; const exp = document.createElement('div'); exp.className = 'reveal'; exp.hidden = true;
    c.o.forEach((t, k) => { const b = document.createElement('button'); b.className = 'opt'; b.innerHTML = '<b>' + String.fromCharCode(65 + k) + '</b><span>' + t + '</span>';
      b.onclick = () => { [...w.querySelectorAll('.opt')].forEach((x, i) => { x.disabled = true; if (i === c.c) x.classList.add('ok'); });
        if (k !== c.c) b.classList.add('bad'); exp.className = 'reveal ' + (k === c.c ? 'ok' : 'bad');
        exp.innerHTML = '<span class="lbl">' + (k === c.c ? 'Correct' : 'Not quite') + '</span>' + c.w; exp.hidden = false;
        if (++answered === l.checks.length) markDone(l.id); };
      w.appendChild(b); });
    w.appendChild(exp); box.appendChild(w);
  });
}
function markDone(id){ if (!st.done.includes(id)) { st.done.push(id); save(); } $('banner').classList.add('on'); progress(); updateNav(); }
function nextId(){ const list = pathList(), i = list.findIndex(l => l.id === cur.id);
  if (i >= 0) return i < list.length - 1 ? list[i + 1].id : null;
  const n = list.find(l => l.id > cur.id); return n ? n.id : null; }
function prevId(){ const list = pathList(), i = list.findIndex(l => l.id === cur.id);
  if (i > 0) return list[i - 1].id; const p = [...list].reverse().find(l => l.id < cur.id); return p ? p.id : null; }
function updateNav(){
  const n = nextId(), p = prevId();
  $('prev').disabled = p === null; $('next').textContent = n === null ? 'Finish' : 'Next lesson →';
  $('next').onclick = () => n === null ? finish() : open(n);
  $('prev').onclick = () => p !== null && open(p);
}
function finish(){
  $('body').hidden = true; $('finish').hidden = false; window.scrollTo({top: 0});
  const left = L.filter(l => !st.done.includes(l.id));
  $('finMsg').textContent = left.length ? left.length + ' lesson(s) left: ' + left.map(l => l.id).join(', ') + '. Click a number above to go back.'
    : 'You have been through every lesson. Now test yourself with the full quiz, then use the cheat sheet in the last hour.';
}
$('home').onclick = () => { location.hash = ''; drawStart(); window.scrollTo({top: 0}); };
$('home2').onclick = $('home').onclick;
document.addEventListener('keydown', e => {
  if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) || $('lesson').hidden) return;
  if (e.key === 'ArrowRight' && !$('next').disabled) $('next').click();
  if (e.key === 'ArrowLeft' && !$('prev').disabled) $('prev').click();
});
const m = /^#l(\d+)$/.exec(location.hash);
if (m && L.find(l => l.id === +m[1])) open(+m[1]); else drawStart();
})();
