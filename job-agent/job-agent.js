(async function () {
  const $ = (s) => document.querySelector(s);
  const fmt = (n) => Number(n).toLocaleString('en-US');
  const field = $('#field');
  let d;
  try {
    const r = await fetch('./data.json', { cache: 'no-cache' });
    if (!r.ok) throw new Error(r.status);
    d = await r.json();
  } catch (e) {
    $('#updated').textContent = 'The numbers didn\u2019t load. Refresh the page to try again.';
    return;
  }

  const vals = Object.assign({}, d, { peak: Math.max(...d.days.map((x) => x[1])), waiting: d.total - d.invites - d.passes });
  document.querySelectorAll('[data-n]').forEach((el) => { el.textContent = fmt(vals[el.dataset.n]); });
  const day = (iso, o) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', Object.assign({ timeZone: 'UTC', month: 'short', day: 'numeric' }, o));
  $('#updated').textContent = 'Counting since ' + day(d.days[0][0]) + '. Last updated ' +
    new Date(d.updated).toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles', month: 'long', day: 'numeric', year: 'numeric' }) + '.';

  const keys = Object.keys(d.dims);
  const newest = Math.max(...d.dots.map((x) => x[4]));
  const dots = d.dots.map((x) => {
    const el = document.createElement('span');
    el.className = 'ja-dot' + (x[4] === newest ? ' new' : '');
    el.setAttribute('aria-hidden', 'true');
    field.appendChild(el);
    return el;
  });

  let dim = 'role';
  function layout() {
    const k = keys.indexOf(dim), names = d.dims[dim], w = field.clientWidth, narrow = w < 640;
    const size = dots.length > 900 ? 7 : narrow ? 11 : dots.length > 450 ? 11 : 15;
    const step = size + (size > 10 ? 5 : 3), left = narrow ? 0 : 310, per = Math.floor((w - left) / step);
    field.querySelectorAll('.ja-label').forEach((l) => l.remove());
    let y = 0; const said = [];
    names.map((n, i) => [n, i, d.dots.map((x, j) => (x[k] === i ? j : -1)).filter((j) => j >= 0)])
      .filter((g) => g[2].length)
      .sort((a, b) => b[2].length - a[2].length)
      .forEach(([n, , ids]) => {
        const l = document.createElement('div');
        l.className = 'ja-label'; l.style.top = y + 'px';
        const b = document.createElement('b'); b.textContent = ids.length;
        l.append(b, n); field.appendChild(l);
        said.push(n + ' ' + ids.length);
        const y0 = y + (narrow ? 38 : 6);
        ids.forEach((j, q) => {
          const s = dots[j].style;
          s.width = s.height = size + 'px';
          s.transform = 'translate(' + (left + (q % per) * step) + 'px,' + (y0 + Math.floor(q / per) * step) + 'px)';
        });
        y = Math.max(y0 + Math.ceil(ids.length / per) * step, y + 34) + 24;
      });
    field.style.height = y - 24 + 'px';
    $('#fieldText').textContent = said.join(', ');
  }
  document.querySelectorAll('.ja-tabs button').forEach((b) => b.addEventListener('click', () => {
    dim = b.dataset.dim;
    document.querySelectorAll('.ja-tabs button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    layout();
  }));
  let lastW = 0;
  new ResizeObserver(() => { if (field.clientWidth !== lastW) { lastW = field.clientWidth; layout(); } }).observe(field);
  layout();

  const show = d.days.slice(-10), max = Math.max(...show.map((x) => x[1]), 1), box = $('#days');
  const lastDay = d.days.filter((x) => x[1]).pop()[0];
  show.forEach(([iso, n]) => {
    const c = document.createElement('div');
    c.className = 'ja-day' + (n ? '' : ' zero') + (iso === lastDay ? ' last' : '');
    const b = document.createElement('b'), i = document.createElement('i'), s = document.createElement('span');
    b.textContent = n; i.style.height = (n / max) * 165 + 'px';
    s.textContent = show.length > 6 ? day(iso, { month: 'numeric' }) : day(iso);
    c.append(b, i, s); box.appendChild(c);
  });
})();
