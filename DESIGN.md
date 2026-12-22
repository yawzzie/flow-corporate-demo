# Design rules for this site

Two experiments live side by side:

- **Sign-in page** (experiment 2): every component, background animation or visual is built in the style of Magic UI — animated grid pattern, aurora text, shimmer button, border beam. The site has no React or Tailwind, so the components are faithful plain-CSS rebuilds, not the library itself.
- **Everything inside the app** (experiment 1): follow the rules below in every change.

- Headings and display text at font-weight 400 to 500, never bold.
- No arrows on buttons, except the main call to action.
- No small labels above headings and no pills above the headline.
- No · separators, no sparkle icons, no pulsing status dots.
- The background is not cream or beige. Use #f5f6f8 (cool grey) with white cards; the sign-in page is white with a light blue-to-teal wash.
- No glows, gradient orbs or blurred blobs. No dithered images.
- At most six bordered cards on a page. Never three icon cards in a row.
- No numbered section labels such as 01, 02, 03.
- No italic accent word in headings. Do not use Instrument Serif.
- No coloured left border on quotes or callouts.
- Never use the words quiet, real, truly, genuinely or seamless.
- No invented statistics. Every number needs a source.
- No two-word sentences in headings or buttons.
- At most three scroll reveal animations, none on the hero.
- Nothing tilts toward the pointer.
- Respect prefers-reduced-motion.
