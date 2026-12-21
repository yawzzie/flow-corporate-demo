/* Flow Corporate: the building blocks of every screen (buttons, tables, forms, side panels, boards...), so all modules look and behave the same. */
(function (root) {
  'use strict';
  const FC = root.FC, { h, icon, T, db } = FC;
  const doc = root.document;
  const narrow = () => root.matchMedia('(max-width: 760px)').matches;

  /* ---------- small pieces ---------- */
  /* go: 'finance/cash' instead of onclick: opens that page, and there is no button while it is switched off (also linkBtn, menus and the figures) */
  const shut = (to) => !!to && !FC.has(to);
  function btn(label, o) {
    const p = o || {}; if (shut(p.go)) return null;
    return h('button', { type: p.type || 'button', class: `fb ${p.kind || 'soft'}${p.small ? ' sm' : ''}${label ? '' : ' only'}${p.class ? ' ' + p.class : ''}`, onclick: p.go ? () => FC.go(p.go) : p.onclick, disabled: p.disabled, title: p.title || (label ? null : p.label), 'aria-label': label ? null : p.label },
      p.icon ? icon(p.icon) : null, label ? h('span', {}, label) : null, p.count ? h('b', { class: 'cnt' }, String(p.count)) : null);
  }
  const linkBtn = (label, to, ic) => (typeof to === 'string' && shut(to) ? null : h('button', { type: 'button', class: 'flink', onclick: typeof to === 'string' ? () => FC.go(to) : to }, label, ic ? icon(ic) : null));

  /* one look per state, everywhere: green = finished well, blue = moving, amber = waiting for someone, red = needs attention, grey = not started */
  const TONE = { ok: ['Approved', 'Paid', 'Accepted', 'Won', 'Done', 'Active', 'Received', 'Matched', 'Posted', 'Resolved', 'Present', 'Completed', 'Hired', 'Valid', 'On track', 'In stock', 'Confirmed', 'Ready', 'Validated', 'Available', 'Signed', 'Closed', 'Billed'],
    go: ['Sent', 'Viewed', 'In progress', 'Open', 'Scheduled', 'Ordered', 'Submitted', 'Partly paid', 'Part received', 'New', 'In use', 'Interview', 'Offer', 'Qualified', 'Running', 'Started', 'Converted', 'Contacted', 'Screening'],
    wait: ['Waiting', 'Waiting approval', 'Pending', 'Draft ready', 'On hold', 'At risk', 'Low', 'Due soon', 'Probation', 'Waiting parts', 'Late', 'Checking', 'Review', 'Expiring', 'Waiting for you', 'To check'],
    bad: ['Overdue', 'Rejected', 'Lost', 'Declined', 'Expired', 'Out of stock', 'Absent', 'Off track', 'Mismatch', 'Urgent', 'Blocked', 'Breached'] };
  const toneOf = (s) => Object.keys(TONE).find((k) => TONE[k].includes(s)) || 'idle';
  const word = (t) => (t === 'Open' && FC.lang() !== 'en' ? T('Open (status)') : t);      // "Open" on a button is something to do, on a label or a filter it means not finished yet: two words in Malay and Chinese
  const pill = (text, tone) => h('span', { class: 'pill ' + (tone || toneOf(text)) }, word(text));
  const tag = (text, ic) => h('span', { class: 'ftag' }, ic ? icon(ic) : null, text);
  const demo = (why) => h('span', { class: 'ftag demo', title: why || 'Shown for the demo. It needs setting up before real use.' }, 'Demo only');
  const aiTag = (text) => h('span', { class: 'ftag ai' }, icon('spark'), text || 'Flow AI');

  const HUES = ['#1f4ad8', '#0f8f86', '#b45309', '#7c3aed', '#be3d6b', '#0369a1', '#4d7c0f', '#9a3412', '#4338ca', '#0f766e'];
  const hue = (s) => HUES[Array.from(String(s)).reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % HUES.length];
  const initials = (n) => String(n || '?').replace(/\b(bin|binti|a\/l|a\/p|sdn|bhd|encik|puan)\b\.?/gi, ' ').split(/[\s-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  function avatar(who, size) {
    const e = typeof who === 'string' && db.ready() ? db.get('employees', who) : who && who.name ? who : null, n = e ? e.name : String(who || '?');
    return h('span', { class: 'av' + (size ? ' ' + size : ''), style: { '--c': hue(n) }, 'data-name': n, 'aria-hidden': 'true' }, h('i', { raw: initials(n) }));
  }
  const person = (id, sub) => { const e = db.get('employees', id); return h('span', { class: 'who' }, avatar(id, 'sm'), h('span', {}, h('b', { raw: e ? e.short || e.name : '—' }), sub ? h('small', {}, sub) : null)); };
  const people = (ids) => h('span', { class: 'avs' }, ids.slice(0, 4).map((i) => avatar(i, 'sm')), ids.length > 4 ? h('span', { class: 'av sm more' }, `+${ids.length - 4}`) : null);

  function card(title, o, ...body) {
    const p = o || {};
    return h('section', { class: 'fcard' + (p.class ? ' ' + p.class : '') },
      title || p.action ? h('header', {}, h('div', {}, title ? h('h3', {}, p.icon ? icon(p.icon) : null, title) : null, p.sub ? h('p', {}, p.sub) : null), p.action || null) : null, ...body);
  }
  const note = (tone, text, action) => h('div', { class: 'fnote ' + tone }, icon(tone === 'ok' ? 'check' : tone === 'ai' ? 'spark' : tone === 'info' ? 'info' : 'warn'), h('div', {}, text), action || null);
  const empty = (o) => h('div', { class: 'fempty' }, h('span', { class: 'eic' }, icon(o.icon || 'folder')), h('b', {}, o.title), o.text ? h('p', {}, o.text) : null, o.action || null);
  const kv = (rows, cls) => h('dl', { class: 'kv' + (cls ? ' ' + cls : '') }, rows.filter((r) => r && r[1] != null && r[1] !== '').map((r) => [h('dt', {}, r[0]), h('dd', {}, r[1])]));
  const bar = (v, tone) => h('span', { class: 'fbar ' + (tone || ''), role: 'img', 'aria-label': FC.pct(v) }, h('i', { style: { width: FC.clamp(v, 0, 1) * 100 + '%' } }));
  const raw = (s) => h('span', { raw: s == null ? '' : s });

  /* ---------- the top of a page ---------- */
  function page(o, ...body) {
    return h('div', { class: 'fpage ' + (o.class || '') },
      h('div', { class: 'phead' },
        h('div', { class: 'ptitle' }, o.back ? h('button', { type: 'button', class: 'pback', onclick: () => FC.go(o.back.to) }, icon('back'), o.back.label) : null, h('h1', {}, o.title), o.sub ? h('p', {}, o.sub) : null),
        o.actions ? h('div', { class: 'pacts' }, o.actions) : null),
      ...body);
  }

  /* figures in a row. { label, value, sub, tone, delta: { text, good, down }, spark: [..], go, onclick, icon } */
  function kpis(list) {
    const l = list.filter(Boolean).map((k) => (shut(k.go) ? Object.assign({}, k, { go: '' }) : k));
    return h('div', { class: 'kpis', style: { '--n': l.length } }, l.map((k) => h(k.go || k.onclick ? 'button' : 'div', { class: 'kpi' + (k.tone ? ' ' + k.tone : ''), type: k.go || k.onclick ? 'button' : null, onclick: k.onclick || (k.go ? () => FC.go(k.go) : null) },
      h('span', { class: 'kl' }, k.icon ? icon(k.icon) : null, h('span', {}, word(k.label))), h('span', { class: 'kv2' }, k.value),
      h('span', { class: 'ks' }, k.delta ? h('em', { class: k.delta.good ? 'up' : k.delta.good === false ? 'dn' : '' }, icon(k.delta.down ? 'downright' : 'upright'), k.delta.text) : null, k.sub ? h('span', {}, k.sub) : null),
      k.spark ? FC.chart.spark(k.spark) : null)));
  }

  /* choose one of a few */
  function segments(opts, value, onpick, label) {
    return h('div', { class: 'seg', role: 'group', 'aria-label': label || 'View' }, opts.map((o) => { const v = o.id !== undefined ? o.id : o; return h('button', { type: 'button', class: v === value ? 'on' : '', 'aria-pressed': String(v === value), title: o.title, onclick: () => onpick(v) }, o.icon ? icon(o.icon) : null, o.name !== undefined ? (o.name ? h('span', {}, word(o.name)) : null) : h('span', {}, String(o)), o.count != null ? h('b', {}, String(o.count)) : null); }));
  }

  /* what a page remembers while the app is open (chosen filter, search words) */
  const memory = {};
  const state = (k, d) => memory[k] || (memory[k] = Object.assign({}, d)), forget = () => Object.keys(memory).forEach((k) => { delete memory[k]; });      // forget: a fresh demo shows nothing of the last one

  /* ---------- table: sorts, searches, filters; turns into cards on a phone ----------
     cols: { label, key | get (value for sorting and search), cell (what is drawn), right, width, main (title on a phone), meta (second line on a phone), amount (right side on a phone), badge, hide: 'm' (tablet) } */
  const wide = (t) => (t ? FC.clamp(Array.from(T(t)).reduce((n, c) => n + (c > '\u2e80' ? 14 : 7.2), 6), 60, 232) + 'px' : null);      // the search box is as wide as the words in it
  const ROWS = 10;                                      // no list shows more than ten lines at once (owner, 21 December 2026); Show more opens the next ten
  function table(o) {
    const top10 = Math.min(ROWS, o.pageSize || ROWS), st = state('tbl:' + o.id, { q: '', f: o.filter || 'all', sort: o.sort == null ? -1 : o.sort, dir: o.dir || 1, n: top10 });
    const box = h('div', { class: 'ftable' }), body = h('div', { class: 'tbody' });
    const val = (c, r) => (c.get ? c.get(r) : r[c.key]);
    const cell = (c, r) => { const v = c.cell ? c.cell(r) : val(c, r); return v == null || v === '' ? h('span', { class: 'dim' }, '—') : typeof v === 'string' || typeof v === 'number' ? raw(v) : v; };
    function rows() {
      let list = o.rows;
      if (o.filters && st.f !== 'all') { const f = o.filters.find((x) => x.id === st.f); if (f) list = list.filter(f.test); }
      if (st.q) { const words = FC.norm(st.q).split(' '); list = list.filter((r) => { const t = FC.norm(o.cols.map((c) => val(c, r)).concat(o.find ? o.find(r) : []).join(' ')); return words.every((w) => t.includes(w)); }); }
      if (st.sort >= 0) { const c = o.cols[st.sort]; list = list.slice().sort((a, b) => { const x = c.sortBy ? c.sortBy(a) : val(c, a), y = c.sortBy ? c.sortBy(b) : val(c, b); return (typeof x === 'string' && typeof y === 'string' ? x.localeCompare(y) : x < y ? -1 : x > y ? 1 : 0) * st.dir; }); }
      return list;
    }
    const open = (r) => (e) => { const t = e.target.closest('button, a, input, select, label'); if (t && t !== e.currentTarget) return; o.onrow(r); };
    const key = (r) => (e) => { if (e.key === 'Enter' && e.target === e.currentTarget) o.onrow(r); };
    const tap = (r, cls) => ({ class: cls + (o.onrow ? ' tap' : '') + (o.mark && o.mark(r) ? ' mark' : ''), tabindex: o.onrow ? '0' : null, onclick: o.onrow ? open(r) : null, onkeydown: o.onrow ? key(r) : null });
    function paint() {
      const list = rows(), part = list.slice(0, st.n);
      body.textContent = '';
      if (!list.length) {
        body.append(o.rows.length ? empty({ icon: 'search', title: 'Nothing matches', text: 'Try another word or filter.', action: btn('Clear', { small: true, onclick: () => { st.q = ''; st.f = 'all'; bars(); paint(); } }) }) : empty(o.empty || { title: 'Nothing here yet' }));
        return;
      }
      if (narrow() && !o.keepTable) {
        const main = o.cols.find((c) => c.main) || o.cols[0], amt = o.cols.find((c) => c.amount), meta = o.cols.filter((c) => c.meta), badge = o.cols.filter((c) => c.badge);
        body.append(h('div', { class: 'mlist' }, part.map((r) => h('div', tap(r, 'mrow'),
          h('div', { class: 'm1' }, h('div', { class: 'mmain' }, cell(main, r)), amt ? h('div', { class: 'mamt' }, cell(amt, r)) : null),
          meta.length || badge.length ? h('div', { class: 'm2' }, h('div', { class: 'mmeta' }, meta.map((c) => h('span', {}, cell(c, r)))), badge.length ? h('div', { class: 'mbadge' }, badge.map((c) => cell(c, r))) : null) : null))));
      } else {
        const cls = (c) => (c.right ? 'r ' : '') + (c.hide ? 'h' + c.hide : '');
        const head = h('tr', {}, o.cols.map((c, i) => h('th', { class: cls(c), style: c.width ? { width: c.width } : null, 'aria-sort': st.sort === i ? (st.dir > 0 ? 'ascending' : 'descending') : null },
          c.label && !c.nosort ? h('button', { type: 'button', onclick: () => { if (st.sort === i) st.dir = -st.dir; else { st.sort = i; st.dir = c.right ? -1 : 1; } paint(); } }, c.label, st.sort === i ? icon(st.dir > 0 ? 'up' : 'down') : null) : c.label || h('span', { class: 'offscreen' }, 'Action'))));
        body.append(h('div', { class: 'tscroll' }, h('table', {}, h('thead', {}, head), h('tbody', {}, part.map((r) => h('tr', tap(r, ''), o.cols.map((c) => h('td', { class: cls(c) }, cell(c, r)))))),
          o.foot ? h('tfoot', {}, h('tr', {}, o.foot(list).map((x, i) => h('td', { class: o.cols[i] ? cls(o.cols[i]) : '' }, x)))) : null)));
      }
      if (list.length > st.n) body.append(h('div', { class: 'tmore' }, btn(T('Show more ({n} left)', { n: list.length - st.n }), { small: true, onclick: () => { st.n += ROWS; paint(); } })));
    }
    const top = h('div', { class: 'ttop' });
    function bars() {
      top.textContent = '';
      if (o.filters) top.append(segments([{ id: 'all', name: o.allName || 'All', count: o.rows.length }].concat(o.filters.map((f) => ({ id: f.id, name: f.name, count: o.rows.filter(f.test).length }))), st.f, (v) => { st.f = v; st.n = top10; bars(); paint(); }, 'Filter'));
      const right = h('div', { class: 'tright' });
      if (o.search !== false && o.rows.length > 5) right.append(h('label', { class: 'tsearch' }, icon('search'), h('input', { type: 'search', value: st.q, style: { minWidth: wide(o.searchText) }, placeholder: o.searchText || 'Search', 'aria-label': 'Search this list', oninput: (e) => { st.q = e.target.value; st.n = top10; paint(); } })));
      if (o.tools) right.append(...[].concat(o.tools).filter(Boolean));
      if (right.childNodes.length) top.append(right);
    }
    bars(); paint();
    if (top.childNodes.length) box.append(top);
    box.append(body);
    return box;
  }
  const setFilter = (id, f, q) => Object.assign(state('tbl:' + id, { q: '', f: 'all', sort: -1, dir: 1, n: 25 }), { f: f || 'all', q: q || '' });

  /* ---------- side panel (a sheet from the bottom on a phone) ---------- */
  const stack = [];
  function panel(o) {                                   // { title, sub, body: (api) => node | [], foot: (api) => node | [], wide, center, onclose, class, live }
    const d = h('dialog', { class: 'fpanel' + (o.wide ? ' wide' : '') + (o.center ? ' center' : '') + (o.class ? ' ' + o.class : '') });
    const titleEl = h('div', { class: 'ph-t' }), bodyEl = h('div', { class: 'pbody' }), footEl = h('div', { class: 'pfoot' });
    const api = { el: d, close, paint, body: bodyEl };
    function paint() {
      const top = bodyEl.scrollTop;
      const t = typeof o.title === 'function' ? o.title() : o.title, sub = typeof o.sub === 'function' ? o.sub() : o.sub;
      titleEl.textContent = ''; titleEl.append(...[t && t.nodeType ? t : h('h2', {}, t || ''), sub ? (sub.nodeType ? sub : h('p', {}, sub)) : null].filter(Boolean));
      if (typeof t === 'string') d.setAttribute('aria-label', T(t));
      const b = [].concat(o.body(api)).flat().filter(Boolean); bodyEl.textContent = ''; bodyEl.append(...b);
      const f = o.foot ? [].concat(o.foot(api)).flat().filter(Boolean) : []; footEl.textContent = ''; footEl.append(...f); footEl.hidden = !f.length;
      bodyEl.scrollTop = top;
    }
    let off = null, done = false;
    function close(v) { if (done) return; done = true; if (off) off(); const i = stack.indexOf(api); if (i >= 0) stack.splice(i, 1); d.classList.add('out'); setTimeout(() => { if (toastBox && d.contains(toastBox)) { (stack.length ? stack[stack.length - 1].el : doc.body).append(toastBox); lift(); } d.close(); d.remove(); }, 170); if (o.onclose) o.onclose(v); }
    d.append(h('div', { class: 'pin' }, h('header', { class: 'phd' }, titleEl, o.tools ? h('div', { class: 'ph-x' }, o.tools) : null, btn('', { icon: 'x', kind: 'plain', label: 'Close', onclick: () => close() })), bodyEl, footEl));
    d.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    let downOn = null;
    d.addEventListener('pointerdown', (e) => { downOn = e.target; });
    d.addEventListener('click', (e) => { if (e.target === d && downOn === d && !o.hold) close(); });
    doc.body.append(d); paint(); d.showModal(); stack.push(api); if (toastBox && toastBox.childNodes.length) { d.append(toastBox); lift(); }      // a message with Undo stays in reach when a panel opens right after it
    titleEl.setAttribute('tabindex', '-1');
    const auto = bodyEl.querySelector('[autofocus]'); if (auto && !narrow()) auto.focus(); else titleEl.focus({ preventScroll: true });
    if (o.live !== false) off = FC.on('change', () => { if (!done) paint(); });
    return api;
  }
  const closeAll = () => stack.slice().forEach((p) => p.close());

  function confirm(title, o) {
    const p = o || {};
    return new Promise((resolve) => {
      let ans = false;
      panel({ title, center: true, live: false, class: 'ask', onclose: () => resolve(ans), body: () => h('p', { class: 'asktext' }, p.text || ''), foot: (api) => [btn(p.no || 'Cancel', { onclick: () => api.close() }), btn(p.ok || 'OK', { kind: p.danger ? 'danger' : 'primary', onclick: () => { ans = true; api.close(); } })] });
    });
  }

  /* ---------- short message at the bottom, with Undo when something can be put back ---------- */
  let toastBox = null;
  const lift = () => setTimeout(() => { const f = toastBox.parentNode && toastBox.parentNode.querySelector(':scope > .pin > .pfoot'); toastBox.style.bottom = f && f.offsetHeight ? f.offsetHeight + 12 + 'px' : ''; }, 60);      // messages sit above a panel's buttons, also when those take two rows on a phone
  function toast(text, o) {
    const p = o || {};
    if (!toastBox) toastBox = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' });
    (stack.length ? stack[stack.length - 1].el : doc.body).append(toastBox);       // a panel covers the page: the message goes inside it
    const el = h('div', { class: 'toast ' + (p.tone || '') + (p.undo ? ' undo' : '') }, icon(p.icon || (p.tone === 'bad' ? 'warn' : 'check')), h('span', {}, text), p.action ? h('button', { type: 'button', onclick: () => { p.action.run(); gone(); } }, p.action.label) : null);
    const gone = () => { el.classList.add('out'); setTimeout(() => el.remove(), 200); };
    if (p.undo) toastBox.querySelectorAll('.toast.undo').forEach((x) => x.remove());      // only the last step can be put back: an older Undo would silently take the newer step back too
    toastBox.append(el); while (toastBox.childNodes.length > 3) toastBox.firstChild.remove();
    lift();
    setTimeout(gone, p.ms || (p.action ? 7000 : 3800));
  }
  function undoable(text, fn) { const before = db.snapshot(); const r = db.batch(fn); toast(text, { undo: true, action: { label: 'Undo', run: () => { db.restore(before); toast('Put back as it was', { icon: 'refresh' }); } } }); return r; }

  /* ---------- little menu under a button ---------- */
  function menu(anchor, items, o) {                     // o.two: a long list, in two columns without the small lines
    doc.querySelectorAll('.fmenu').forEach((m) => m.remove());
    const m = h('div', { class: 'fmenu' + (o && o.two ? ' two' : ''), role: 'menu' }, items.filter((i) => i && !shut(i.go)).map((i) => (i === '-' ? h('div', { class: 'msep' }) : i.head ? h('div', { class: 'mhead' }, i.head) : h('button', { type: 'button', role: 'menuitem', class: i.danger ? 'danger' : i.on ? 'on' : '', onclick: () => { gone(); if (i.go) FC.go(i.go); else i.run(); } }, i.icon ? icon(i.icon) : i.node || null, h('span', {}, i.raw ? raw(i.raw) : i.name, i.sub ? h('small', {}, i.sub) : null), i.on ? icon('check', 'tick') : null))));
    const host = anchor.closest('dialog') || doc.body; host.append(m);
    const a = anchor.getBoundingClientRect(), w = m.offsetWidth, ht = m.offsetHeight;
    m.style.left = FC.clamp(a.left + w > root.innerWidth - 8 ? a.right - w : a.left, 8, root.innerWidth - w - 8) + 'px';
    m.style.top = (a.bottom + ht + 8 > root.innerHeight && a.top - ht - 6 > 0 ? a.top - ht - 6 : Math.max(8, Math.min(a.bottom + 6, root.innerHeight - ht - 8))) + 'px';
    const gone = () => { m.remove(); doc.removeEventListener('pointerdown', out, true); doc.removeEventListener('keydown', esc, true); };
    const out = (e) => { if (!m.contains(e.target)) gone(); };
    const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); gone(); anchor.focus(); } if (e.key === 'Tab') { e.preventDefault(); gone(); anchor.focus(); } if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const b = Array.from(m.querySelectorAll('button')), i = b.indexOf(doc.activeElement); b[(i + (e.key === 'ArrowDown' ? 1 : -1) + b.length) % b.length].focus(); } };
    setTimeout(() => { doc.addEventListener('pointerdown', out, true); doc.addEventListener('keydown', esc, true); }, 0);
    const f = m.querySelector('button'); if (f) f.focus({ preventScroll: true });
  }

  /* ---------- forms ----------
     fields: { k, label, type: text|area|number|money|date|time|month|select|person|people|chips|check|email|tel|custom|head, options, need, hint, span, show(values), ph } */
  function form(fields, values, o) {
    const v = Object.assign({}, values), p = o || {}, refs = {};
    const el = h('div', { class: 'fform' + (p.one ? ' one' : '') });
    const opts = (f) => (typeof f.options === 'function' ? f.options(v) : f.options || []).map((x) => (x && x.id !== undefined ? x : { id: x, name: String(x) }));
    const shows = () => fields.forEach((x) => { const r = refs[x.k || x.label]; if (x.show && r) r.wrap.hidden = !x.show(v); });
    const changed = (f) => { if (f.onchange) f.onchange(v, api); shows(); if (p.onchange) p.onchange(v, api); };
    const staff = () => db.where('employees', (e) => e.status !== 'Left');
    function make(f) {
      if (f.type === 'head') { const w = h('div', { class: 'fhead' }, h('h4', {}, f.label), f.hint ? h('p', {}, f.hint) : null); refs[f.label] = { wrap: w, field: f }; return w; }
      const id = 'f' + Math.random().toString(36).slice(2, 8);
      let inp, wrap = null;
      const upd = (x) => { v[f.k] = x; if (wrap) wrap.classList.remove('bad'); changed(f); };
      if (f.type === 'custom') inp = f.draw(v, upd, api);
      else if (f.type === 'area') { inp = h('textarea', { id, rows: f.rows || 3, placeholder: f.ph || '', oninput: (e) => upd(e.target.value) }); inp.value = v[f.k] || ''; if (f.auto) inp.setAttribute('autofocus', ''); } else if (f.type === 'select' || f.type === 'person') {
        const list = f.type === 'person' ? staff().map((e) => ({ id: e.id, name: e.name, raw: 1 })) : opts(f);
        inp = h('select', { id, onchange: (e) => upd(e.target.value) }, f.blank !== undefined || v[f.k] == null || v[f.k] === '' ? h('option', { value: '' }, f.blank || 'Choose…') : null, list.map((x) => (x.raw ? h('option', { value: x.id, raw: x.name }) : h('option', { value: x.id }, x.name))));
        inp.value = v[f.k] == null ? '' : v[f.k];
      } else if (f.type === 'people') {
        const set = new Set(v[f.k] || []);
        inp = h('div', { class: 'fpick', role: 'group' }, staff().map((e) => { const b = h('button', { type: 'button', class: set.has(e.id) ? 'on' : '', 'aria-pressed': String(set.has(e.id)), onclick: () => { if (set.has(e.id)) set.delete(e.id); else set.add(e.id); b.classList.toggle('on'); b.setAttribute('aria-pressed', String(set.has(e.id))); upd(Array.from(set)); } }, avatar(e.id, 'xs'), raw(e.short || e.name)); return b; }));
      } else if (f.type === 'check') {
        inp = h('label', { class: 'fcheck' }, h('input', { type: 'checkbox', id, checked: !!v[f.k], onchange: (e) => upd(e.target.checked) }), h('span', {}, f.label, f.hint ? h('small', {}, f.hint) : null));
      } else if (f.type === 'chips') {
        inp = h('div', { class: 'fpick', role: 'group' }, opts(f).map((x) => h('button', { type: 'button', class: v[f.k] === x.id ? 'on' : '', 'aria-pressed': String(v[f.k] === x.id), onclick: (e) => { inp.querySelectorAll('button').forEach((b) => { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); }); e.currentTarget.classList.add('on'); e.currentTarget.setAttribute('aria-pressed', 'true'); upd(x.id); } }, x.icon ? icon(x.icon) : null, x.name)));
      } else {
        const money = f.type === 'money', numeric = money || f.type === 'number';
        inp = h('input', { id, type: numeric ? 'number' : f.type || 'text', step: f.step || (money ? '0.01' : numeric ? 'any' : null), min: f.min, max: f.max, inputmode: numeric ? 'decimal' : null, placeholder: f.ph || '', autocomplete: 'off', list: f.list ? id + 'l' : null, oninput: (e) => upd(numeric ? (e.target.value === '' ? null : +e.target.value) : e.target.value) });
        inp.value = v[f.k] == null ? '' : v[f.k];
        if (f.auto) inp.setAttribute('autofocus', '');
        if (f.list) inp = h('span', { class: 'fwraps' }, inp, h('datalist', { id: id + 'l' }, f.list().map((x) => h('option', { value: x }))));
        if (money) inp = h('span', { class: 'frm' }, h('i', { raw: 'RM' }), inp);
      }
      wrap = h('div', { class: 'ff' + (f.span || ['area', 'people', 'custom', 'chips'].includes(f.type) ? ' span' : '') },
        f.type === 'check' || !f.label ? null : h('label', { for: id }, f.label, f.need ? h('i', { class: 'req' }, ' *') : null), inp, f.hint && f.type !== 'check' ? h('small', { class: 'hint' }, f.hint) : null);
      refs[f.k] = { wrap, field: f };
      if (f.show) wrap.hidden = !f.show(v);
      return wrap;
    }
    const api = {
      el, values: v,
      set(k, x) { v[k] = x; const r = refs[k]; if (!r) return; const old = r.wrap; old.replaceWith(make(r.field)); },
      redraw(k) { const r = refs[k]; if (r) { const old = r.wrap; old.replaceWith(make(r.field)); } },
      check() {
        let ok = true;
        fields.forEach((f) => { if (!f.k || !refs[f.k] || (f.show && !f.show(v))) return; const x = v[f.k], bad = (f.need && (x == null || x === '' || (Array.isArray(x) && !x.length))) || (f.test && x !== '' && x != null && !f.test(x, v)); refs[f.k].wrap.classList.toggle('bad', !!bad); if (bad && ok) { const i = refs[f.k].wrap.querySelector('input, select, textarea, button'); if (i) i.focus(); ok = false; } });
        if (!ok) toast('Please fill in the boxes marked in red', { tone: 'bad' });
        return ok;
      },
    };
    fields.forEach((f) => el.append(make(f)));
    return api;
  }
  function formPanel(o) {                               // { title, sub, fields, values, save, onsave(values) -> false keeps it open, wide, intro, extra, danger }
    const f = form(o.fields, o.values || {}, { onchange: o.onchange, one: o.one });
    const p = panel({ title: o.title, sub: o.sub, wide: o.wide, live: false, hold: true, body: () => [o.intro || null, f.el, o.extra ? o.extra(f) : null], foot: (api) => [o.danger ? btn(o.danger.name, { kind: 'plain', class: 'dangerlink', onclick: () => { api.close(); o.danger.run(); } }) : null, btn('Cancel', { onclick: () => api.close() }), btn(o.save || 'Save', { kind: 'primary', icon: o.saveIcon, onclick: () => { if (!f.check()) return; const r = o.onsave(f.values, api); if (r !== false) api.close(); } })] });
    p.form = f;
    return p;
  }

  /* ---------- board: drag a card to another column (mouse or finger); the menu on each card does the same for the keyboard ---------- */
  function board(o) {                                   // { cols: [{ id, name, sum }], items, col: (x) => id, card: (x) => node, onmove(x, to), onopen }
    const el = h('div', { class: 'board', style: { '--cols': o.cols.length } });
    o.cols.forEach((c) => {
      const items = o.items.filter((x) => o.col(x) === c.id);
      const list = h('div', { class: 'blist', data: { col: c.id } }, items.map((x) => {
        const k = h('div', { class: 'bcard', tabindex: '0', onclick: (e) => { if (k.dragged || e.target.closest('button')) return; o.onopen(x); }, onkeydown: (e) => { if (e.key === 'Enter' && e.target === k) o.onopen(x); } }, o.card(x),
          o.onmove ? h('button', { type: 'button', class: 'bmove', title: 'Move to…', 'aria-label': 'Move to…', onclick: (e) => menu(e.currentTarget, [{ head: 'Move to' }].concat(o.cols.filter((y) => y.id !== c.id).map((y) => ({ name: y.name, run: () => o.onmove(x, y.id) })))) }, icon('dots')) : null);
        if (o.onmove) drag(k, x);
        return k;
      }), items.length ? null : h('p', { class: 'bnone' }, 'Nothing here'));
      el.append(h('section', { class: 'bcol', 'aria-label': c.name }, h('header', {}, h('b', {}, c.name), h('span', { class: 'bn' }, String(items.length)), c.sum ? h('small', {}, c.sum(items)) : null), list));
    });
    function drag(k, x) {
      let sx = 0, sy = 0, ghost = null, over = null, timer = 0, pid = null;
      const start = (e) => {
        ghost = k.cloneNode(true); ghost.classList.add('ghost'); ghost.style.width = k.offsetWidth + 'px'; doc.body.append(ghost); k.classList.add('lift'); k.dragged = true;
        try { k.setPointerCapture(pid); } catch (err) { /* pointer already gone */ }
        move(e);
      };
      const move = (e) => {
        ghost.style.transform = `translate(${e.clientX - ghost.offsetWidth / 2}px, ${e.clientY - 24}px) rotate(1.5deg)`;
        const t = doc.elementsFromPoint(e.clientX, e.clientY).map((n) => n.closest && n.closest('.bcol')).find(Boolean);
        if (over && over !== t) over.classList.remove('over');
        over = t || null; if (over) over.classList.add('over');
        const r = el.getBoundingClientRect(); if (e.clientX > r.right - 50) el.scrollLeft += 14; else if (e.clientX < r.left + 50) el.scrollLeft -= 14;
      };
      const onmove = (e) => { const far = Math.hypot(e.clientX - sx, e.clientY - sy); if (ghost) { e.preventDefault(); move(e); } else if (e.pointerType === 'mouse' && far > 6) start(e); else if (e.pointerType !== 'mouse' && far > 8) clearTimeout(timer); };
      const end = (drop) => {
        clearTimeout(timer); k.removeEventListener('pointermove', onmove); if (!ghost) return;
        ghost.remove(); ghost = null; k.classList.remove('lift');
        const to = over && over.querySelector('.blist').dataset.col; if (over) over.classList.remove('over'); over = null;
        setTimeout(() => { k.dragged = false; }, 50);
        if (drop && to && to !== o.col(x)) o.onmove(x, to);
      };
      k.addEventListener('pointerdown', (e) => { if (e.button || e.target.closest('button')) return; sx = e.clientX; sy = e.clientY; pid = e.pointerId; k.addEventListener('pointermove', onmove); if (e.pointerType !== 'mouse') timer = setTimeout(() => start(e), 320); });       // a finger holds first, so the page still scrolls
      k.addEventListener('pointerup', () => end(true)); k.addEventListener('pointercancel', () => end(false));
      k.addEventListener('touchmove', (e) => { if (ghost) e.preventDefault(); }, { passive: false });
      k.addEventListener('dragstart', (e) => e.preventDefault());
    }
    return el;
  }

  /* what happened, newest first */
  const timeline = (items) => h('ol', { class: 'tline' }, items.map((i) => h('li', { class: i.tone || '' }, h('span', { class: 'td' }, icon(i.icon || 'clock')), h('div', {}, h('b', {}, i.title), i.text ? h('p', { raw: i.text }) : null, i.when ? h('small', {}, i.when) : null), i.action || null)));
  const historyOf = (ref) => { const l = db.history(ref).slice(0, 12); return l.length ? timeline(l.map((x) => ({ icon: x.ai ? 'spark' : x.kind === 'approval' ? 'check' : 'clock', title: T(x.text, x.vars), when: `${FC.emp(x.by) || 'Flow'} · ${FC.ago(x.at)}` }))) : null; };

  /* files made on this device */
  function download(name, data, type) { const b = data instanceof Blob ? data : new Blob([data], { type: type || 'text/plain' }); const a = h('a', { href: URL.createObjectURL(b), download: name }); doc.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
  const csv = (rows) => '﻿' + rows.map((r) => r.map((c) => { let t = String(c == null ? '' : c); if (/^[=+\-@\t\r\n＝＋－＠]/.test(t) && !/^-?\d+(\.\d+)?$/.test(t)) t = "'" + t; return /[",;\t\r\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; }).join(',')).join('\r\n');       // a cell that starts with = + - @ or a tab could run as a formula in Excel: made plain text
  const saveCsv = (name, rows) => { download(name + '.csv', csv(rows), 'text/csv;charset=utf-8'); toast('Saved to your Downloads'); };
  async function copy(text, done) { try { await root.navigator.clipboard.writeText(text); } catch (e) { const t = h('textarea', { class: 'offscreen' }); t.value = text; (stack.length ? stack[stack.length - 1].el : doc.body).append(t); t.select(); doc.execCommand('copy'); t.remove(); } toast(done || 'Copied'); }
  const wa = (phone, text) => { const n = (db.settings().demo ? '' : String(phone || '')).replace(/\D/g, '').replace(/^0/, '60'); root.open(`https://wa.me/${n}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); };
  const mail = (to, subject, body) => root.open(`mailto:${db.settings().demo ? '' : encodeURIComponent(String(to || '').trim()).replace(/%40/g, '@')}?subject=${encodeURIComponent(subject || '')}&body=${encodeURIComponent(body || '')}`);      // the address is encoded, so an imported one can't add a hidden receiver

  Object.assign(FC, { narrow, ui: { btn, linkBtn, word, pill, toneOf, tag, demo, aiTag, avatar, person, people, card, note, empty, kv, bar, raw, page, kpis, segments, state, forget, table, setFilter, panel, closeAll, confirm, toast, undoable, menu, form, formPanel, board, timeline, historyOf, download, csv, saveCsv, copy, wa, mail, hue, initials, stack } });
})(window);
