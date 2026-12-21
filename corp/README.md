# Flow Corporate: how it is built

Plain HTML, CSS and JavaScript. No build step, no server, no framework. `index.html` loads the files in order; each adds to the one global, `FC`.
The original claim, leave and name card tools are still here unchanged (`js/`, `css/`), shown inside the new frame. Since 21 December 2026 only Name cards is in the menu: the claim and leave forms are `hidden` pages (end of `corp/modules/pay.js`).

## Where things are

| Part | File | Rule |
|---|---|---|
| Edition (name, modules, sample company, price placeholders) | `corp/edition.js` | Another edition = another copy of this file |
| Dates, money, drawing, icons | `corp/core/base.js` | `h()`, `icon()`, `T()`, `rm()`, `fShort()`, `addDays()` … |
| Yearly rules (holidays, rates) | `corp/core/rules.js` | Data only |
| Records | `corp/core/store.js` | `FC.db` is the only door to the data |
| Who may do what, approvals | `corp/core/access.js` | `FC.can(module, level)`, `FC.sees()`, `FC.approvals` |
| **Every calculation** | `corp/core/logic.js` (`FC.x`) | Screens never calculate on their own: add a function here |
| Bank statements: reading (CSV, PDF), what each line is, doubtful payments | `corp/core/bank.js` (also `FC.x`) | `readStatement`, `readStatementPdf`, `bankMatch`, `bankSort`, `checking` |
| Invoices from another program: reading their PDF | `corp/core/papers.js` (also `FC.x`) | `readInvoicePdf`, `invoiceIn`; saved by `FC.flow.addInvoices`, screen `corp/modules/upload.js` |
| Payroll arithmetic | `corp/core/payroll.js` (`FC.pay`) | Tested against the official tables |
| Reading everyday text | `corp/core/nlp.js` (`FC.nlp`) | `enquiry()`, `notes()`, `date()`, `period()`, `dealNote()`, `policy()` |
| Ask Flow's answers | `corp/core/ask.js` (`FC.ask`) | Figures from `FC.x`, never written by an AI |
| **What happens between modules** | `corp/core/flows.js` (`FC.flow`) | Accept quote → job + deposit invoice, approve → …; every step logs |
| Early warnings | `corp/core/alerts.js` | One list for Home, the bell and Ask Flow |
| Building blocks of every screen | `corp/core/ui.js` (`FC.ui`), `charts.js` (`FC.chart`), `docs.js` (`FC.docs`) | Use these; do not invent new buttons or tables |
| Frame: menu, search, addresses | `corp/core/shell.js` | `FC.module()`, `FC.go()`, `FC.open()` |
| Screens | `corp/modules/*.js` | One module may be split over two files |
| Sample company | `corp/data/light.js` | At most ten of everything (test: `light.test.js`). Dates are counted from today. The months before are one total each: `settings.past`, read by `X.past`. The big company of the older tests is `corp/tests/aircond.js` |
| Languages | `corp/words/ms.js`, `zh.js` | English text is the key |
| Styles | `corp/css/corp.css`, small extras in `corp/css/m-*.css` | Colours come from `css/style.css` |
| Tests | `corp/tests/*.test.js`, `tour.js` (opens every page in a hidden browser), `e2e.js` (follows real work from one department to the next: `node corp/tests/e2e.js [story] [--size mobile] [--company light]`) | |

## Writing a screen

```js
(function (root) {
  'use strict';
  const FC = root.FC, { h, icon, T, db, ui, rm, rm0, sum, today, addDays } = FC, X = FC.x, F = FC.flow;

  function list() {
    const rows = db.all('suppliers');
    return ui.page({ title: 'Suppliers', sub: 'One short sentence', actions: ui.btn('Add supplier', { icon: 'plus', kind: 'primary', onclick: edit }) },
      ui.kpis([{ label: 'Open orders', icon: 'cart', value: '7', sub: 'RM 80k', go: 'operations/orders' }]),
      ui.table({ id: 'sup', rows, cols: [
        { label: 'Supplier', key: 'name', main: true, cell: (s) => h('div', {}, h('b', { raw: s.name }), h('small', { raw: s.what })) },
        { label: 'Terms', get: (s) => s.terms, right: true, meta: true, cell: (s) => T('{n} days', { n: s.terms }) },
      ], filters: [{ id: 'late', name: 'Late', test: (s) => false }], onrow: (s) => FC.open('suppliers', s.id), empty: { icon: 'truck', title: 'No suppliers yet', text: 'Add the first one, or snap a bill.' } }));
  }
  FC.opener('suppliers', (id) => ui.panel({ title: () => db.get('suppliers', id).name, body: () => [/* nodes */], foot: (api) => [ui.btn('Close', { onclick: () => api.close() })] }));
})(window);
```

- `h(tag, props, ...kids)`: text kids are translated; text people typed (names, notes) goes in `{ raw: value }` so it is shown as it is. Never `innerHTML`.
- `T('Sentence with {n}', { n })` for anything with a number or name in it.
- `ui.btn(label, { icon, kind: 'primary' | 'soft' | 'tint' | 'good' | 'danger' | 'plain' | 'wa', small, onclick })`. One `primary` per screen.
- `ui.pill('Overdue')` picks the colour from the word (list in ui.js). `ui.note('ok'|'info'|'wait'|'bad'|'ai', text, action)`. `ui.demo('why')` marks anything that is only for show.
- `ui.form(fields, values)` / `ui.formPanel({ title, fields, values, save, onsave })`. `ui.panel({ title, sub, body, foot, wide, center })` repaints itself when data changes.
- `ui.table`: columns need `main`, `meta`, `amount`, `badge` flags so it turns into a tidy list on a phone.
- `ui.board`, `ui.segments`, `ui.menu`, `ui.confirm(title, { text, ok })` (a promise), `ui.toast`, `ui.undoable(text, fn)` (shows Undo), `ui.timeline`, `ui.historyOf(id)`, `ui.kv`, `ui.card(title, { sub, action, class }, ...)`, `ui.empty`, `ui.avatar(empId)`, `ui.person(empId, sub)`, `ui.saveCsv(name, rows)`, `ui.state(key, defaults)` (what a page remembers), `ui.setFilter(tableId, filter, search)`.
- Charts: `FC.chart.card({ id, title, sub, draw, head, rows })` wraps `FC.chart.bars | line | ranked | parts | ring`. Never two scales on one chart.
- Papers: `FC.docs.preview('quote'|'invoice'|'order'|'statement', rec, { list })`, `FC.docs.save(...)`, `FC.docs.message({ title, to, texts: { en, ms, zh }, lang, onsent })` for anything that goes to a customer. **Nothing is ever sent by itself.**
- Change data only through `FC.flow` or `db.add / set / del` (then `db.log(text, { vars, module, ref })`). The page redraws itself.
- Layout: `h('div', { class: 'cols' }, …)` is a 12-column grid, children `c3 c4 c6 c8 c12`; `stackv` stacks. Use the classes in `corp.css`.

## Rules

- Plain words a shop manager understands. Sentence case. No jargon, no filler, no exclamation marks.
- Every button works. No empty pages, no "coming soon". Anything that only pretends carries `ui.demo()`.
- AI text is drafted, a person confirms. Say where a figure comes from.
- No list shows more than ten lines at once (`ROWS` in `ui.js`); Home and the bell show the ten most urgent warnings (`FC.topAlerts`).
- Works at 390 px wide and at 1440 px. Touch targets 36 px or more.
- Modules and single tabs can be switched off (Admin > Modules, `edition.needs` = tabs that go together). Ask with `FC.has('finance/bank')`. Give a button `go: 'finance/cash'` instead of `onclick`, an action `tab: '…'` and a finder its tab: they disappear by themselves. After a change: `node corp/tests/switches.js`.
- Roles: check `FC.can(...)` before showing money, pay or other people's records. Margin and cost are for `owner`, `finance` and `operations` (full) only.
- Raise the `?v=` numbers in `index.html` when a file changes after release (see CONTRIBUTING.md).
