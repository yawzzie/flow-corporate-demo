/* Which edition of Flow this is. Everything that makes "Flow Corporate" different from another edition is in this one file:
   its name, the modules it carries, the words it uses, the sample company it opens with and the settings the claim tool starts from.
   Another edition (say, for warehouses) is a copy of this file with its own list, plus the modules only it needs. Nothing else changes. */
(function (root) {
  'use strict';
  const FC = root.FC = root.FC || {};
  FC.edition = {
    id: 'corporate',
    name: 'Flow Corporate',
    tagline: 'One place to run the whole company',
    by: 'Developed by WFC',
    version: '1.0 demo',
    storage: 'flowcorp',                              // the start of every storage name this edition uses, so two editions never share data
    modules: ['home', 'marketing', 'sales', 'operations', 'hr', 'finance', 'company', 'assistant', 'admin'],
    // the side menu follows a working day: what needs me, winning work, doing it, people, money, the company itself
    groups: [['Today', ['home', 'assistant']], ['Win work', ['marketing', 'sales']], ['Do the work', ['operations']], ['People', ['hr']], ['Money', ['finance']], ['Company', ['company', 'admin']]],
    locked: ['home', 'admin'],                        // these can't be switched off
    sample: 'aircond',                                // which sample company (corp/data) the demo opens with
    // the name and logo the demo company shows (the logo picture is in corp/data/brand-logo.js); the records stay made up
    brand: { name: 'WFC Systems', short: 'WFC Systems', email: 'hello@wfc.example', web: 'wfc.example', logo: '', color: '#0060c0', color2: '#3d8bff' },
    // a fixed setup fee and a fixed monthly fee; the amounts are typed in by WFC, never guessed here
    price: { setup: 'RM [setup fee]', monthly: 'RM [monthly fee]', note: 'Prices are placeholders until WFC confirms them.' },
    /* The original claim tool sends saved claims to WFC's own accountant. A demo or another company's copy must never do that,
       so this edition starts it with no address and no dashboard (js/app.js reads this). */
    claimTool: { toEmail: '', dashApi: '', sendDash: false },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = FC.edition;
})(typeof window !== 'undefined' ? window : globalThis);
