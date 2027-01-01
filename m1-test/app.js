(() => {
  const $ = id => document.getElementById(id);
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const Q = window.QUESTIONS, T = window.TOPICS, KEY = 'm1-test-v1';
  const byId = new Map(Q.map(q => [q.id, q]));
  let S = { k: {}, scores: [], test: null };            // k: id -> 1 review, 2 known
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} stats(); };
  const moto = Q.filter(q => q.topic !== 'road'), road = Q.filter(q => q.topic === 'road');
  const review = () => Q.filter(q => S.k[q.id] === 1);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const src = q => `<a class="src" href="${q.url}" target="_blank" rel="noopener">${q.src}</a>`;

  function stats() {
    const n = moto.filter(q => S.k[q.id] === 2).length, last = S.scores[S.scores.length - 1];
    $('stats').textContent = `${n} of ${moto.length} motorcycle questions learned` + (last ? `. Last test: ${last[0]} of ${last[1]}` : '');
    $('bar').style.width = (100 * n / moto.length) + '%';
  }

  // Study
  $('topics').innerHTML = Object.entries(T).map(([t, name]) => {
    const qs = Q.filter(q => q.topic === t);
    return `<details><summary>${name} <small>${qs.length}</small></summary>` +
      qs.map(q => `<div class="fact"><p>${esc(q.q)}</p><p class="a">${esc(q.a)}</p><p>${esc(q.why)}</p>${src(q)}</div>`).join('') + '</details>';
  }).join('');

  // Flashcards
  let cards = [], ci = 0, back = false;
  function decks() {
    const v = $('deck').value || 'moto', r = review().length;
    $('deck').innerHTML = `<option value="moto">All motorcycle questions (${moto.length})</option>` +
      `<option value="sample">Topics on DMV’s sample tests (${Q.filter(q => q.sample).length})</option>` +
      `<option value="review">Ones I missed (${r})</option>` +
      Object.entries(T).map(([t, n]) => `<option value="${t}">${n} (${Q.filter(q => q.topic === t).length})</option>`).join('');
    $('deck').value = v;
  }
  function pool(v) { return v === 'moto' ? moto : v === 'sample' ? Q.filter(q => q.sample) : v === 'review' ? review() : Q.filter(q => q.topic === v); }
  function deal() {
    const p = shuffle(pool($('deck').value));           // unlearned cards come first
    cards = p.filter(q => S.k[q.id] !== 2).concat(p.filter(q => S.k[q.id] === 2)); ci = 0; back = false; card();
  }
  function card(focus) {
    const box = $('cardbox'), q = cards[ci];
    if (!q) {
      box.innerHTML = cards.length ? `<h3>Deck finished</h3><p>${review().length} marked for review.</p><div class="stack"><button id="again">Go again</button></div>`
        : '<p>Nothing to review. Questions you miss will show up here.</p>';
      if ($('again')) $('again').onclick = deal;
      return;
    }
    box.innerHTML = `<p class="meta"><span>${T[q.topic]}</span><span>${ci + 1} of ${cards.length}</span></p>` +
      `<button class="card${back ? ' back' : ''}" id="flip"><span class="q">${esc(q.q)}</span>` +
      (back ? `<span class="ans">${esc(q.a)}</span><span>${esc(q.why)}</span>` : '<span class="hint">Tap to see the answer</span>') + '</button>' +
      (back ? `<div class="btns"><button class="plain" id="miss">Review again</button><button id="know">I knew it</button></div><p style="margin-top:.875rem">${src(q)}</p>` : '');
    $('flip').onclick = () => { back = !back; card(true); };
    if (back) { $('miss').onclick = () => mark(1); $('know').onclick = () => mark(2); }
    if (focus) $('flip').focus({ preventScroll: true });
  }
  function mark(v) { S.k[cards[ci].id] = v; ci++; back = false; save(); card(true); }
  $('deck').onchange = deal;

  // Practice test
  function pick(kind) {
    if (kind === 'review') return shuffle(review()).slice(0, 25);
    if (kind === 'road') return shuffle(road).slice(0, 25);
    const by = Object.keys(T).filter(t => t !== 'road').map(t => shuffle(moto.filter(q => q.topic === t)));
    const out = by.flatMap(a => a.splice(0, 2));        // two from each topic, the rest at random
    return shuffle(out.concat(shuffle(by.flat()).slice(0, 25 - out.length)));
  }
  function start(kind) {
    const live = $('live') ? $('live').checked : true;
    S.test = { kind, live, i: 0, qs: pick(kind).map(q => ({ id: q.id, c: shuffle([0, 1, 2]), p: null })) };
    save(); test();
  }
  const opt = (q, n) => n === 0 ? q.a : q.wrong[n - 1];
  function test() {
    const box = $('testbox'), t = S.test;
    if (t && t.qs.some(x => !byId.has(x.id))) { S.test = null; return test(); }
    if (!t) {
      const r = review().length;
      box.innerHTML = `<h2>Practice test</h2><p>25 random questions. You need 20 right to pass, which matches DMV’s 80%.</p>
        <div class="opts"><label class="check"><input type="checkbox" id="live" checked> Show the answer after each question</label></div>
        <div class="stack"><button id="go">Start motorcycle test</button><button class="plain" id="goroad">Start road rules test</button>${r ? `<button class="plain" id="gomiss">Retry missed questions (${r})</button>` : ''}</div>` +
        (S.scores.length ? `<h3>Your scores</h3><ul>${S.scores.slice(-8).reverse().map(s => `<li>${s[0]} of ${s[1]}, ${s[3]}: ${s[0] / s[1] >= .8 ? 'pass' : 'not yet'}, ${s[2]}</li>`).join('')}</ul>` : '');
      $('go').onclick = () => start('moto'); $('goroad').onclick = () => start('road'); if (r) $('gomiss').onclick = () => start('review');
      return;
    }
    if (t.i >= t.qs.length) return done();
    const x = t.qs[t.i], q = byId.get(x.id), shown = x.p !== null;
    box.innerHTML = `<p class="meta" style="margin-top:1.5rem"><span>Question ${t.i + 1} of ${t.qs.length}</span>${t.live ? `<span>${t.qs.filter(y => y.p === 0).length} right</span>` : ''}</p>
      <h2 class="tq" tabindex="-1" id="tq">${esc(q.q)}</h2>
      <div class="choices">${x.c.map(n => `<button data-n="${n}" ${shown ? 'disabled' : ''} class="${shown ? (n === 0 ? 'right' : n === x.p ? 'wrong' : '') : ''}">${esc(opt(q, n))}</button>`).join('')}</div>
      <div aria-live="polite">${shown ? `<p class="why"><b>${x.p === 0 ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why)} ${src(q)}</p>` : ''}</div>
      ${shown ? `<button id="next">${t.i + 1 === t.qs.length ? 'See my score' : 'Next question'}</button>` : '<button class="plain" id="quit">End test</button>'}`;
    box.querySelectorAll('[data-n]').forEach(b => b.onclick = () => {
      x.p = +b.dataset.n; S.k[x.id] = x.p === 0 ? 2 : 1;
      if (!t.live) t.i++;
      save(); test(); const f = $('next') || $('tq'); if (f) f.focus({ preventScroll: !!t.live });
    });
    if ($('next')) $('next').onclick = () => { t.i++; save(); test(); scrollTo({ top: 0, behavior: 'instant' }); if ($('tq')) $('tq').focus({ preventScroll: true }); };
    if ($('quit')) $('quit').onclick = () => { S.test = null; save(); test(); };
  }
  function done() {
    const t = S.test, n = t.qs.length, r = t.qs.filter(x => x.p === 0).length, pass = r / n >= .8, miss = t.qs.filter(x => x.p !== 0);
    if (!t.logged) { t.logged = true; S.scores.push([r, n, new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }), { moto: 'motorcycle', road: 'road rules', review: 'missed questions' }[t.kind]]); S.scores = S.scores.slice(-30); save(); }
    $('testbox').innerHTML = `<p class="score">${r} of ${n}</p><p>${pass ? 'That is a passing score.' : `You need ${Math.ceil(n * .8)} to pass.`}</p>
      <div class="stack"><button id="new">New test</button>${miss.length ? '<button class="plain" id="gomiss">Retry missed questions</button>' : ''}</div>` +
      (miss.length ? '<h3>What you missed</h3>' + miss.map(x => { const q = byId.get(x.id); return `<div class="fact"><p>${esc(q.q)}</p><p>You chose: ${esc(opt(q, x.p))}</p><p class="a">${esc(q.a)}</p><p>${esc(q.why)}</p>${src(q)}</div>`; }).join('') : '');
    $('new').onclick = () => { S.test = null; save(); test(); scrollTo({ top: 0, behavior: 'instant' }); };
    if ($('gomiss')) $('gomiss').onclick = () => { start('review'); scrollTo({ top: 0, behavior: 'instant' }); };
    scrollTo({ top: 0, behavior: 'instant' });
  }

  $('reset').onclick = () => { if (confirm('Clear all progress and scores on this device?')) { S = { k: {}, scores: [], test: null }; save(); } };

  function route() {
    const h = ['study', 'cards', 'test', 'day'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'study';
    document.body.dataset.tab = h;
    for (const s of document.querySelectorAll('main > section')) s.hidden = s.id !== h;
    for (const a of document.querySelectorAll('.tabs a')) a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    if (h === 'cards') { decks(); deal(); }
    if (h === 'test') test();
    scrollTo({ top: 0, behavior: 'instant' });
  }
  addEventListener('hashchange', route);
  stats(); route();
})();
