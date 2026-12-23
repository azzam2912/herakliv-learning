# CLAUDE.md: context for Herakliv Learning

A bilingual (ID/EN) static site for learning Japanese (nihongo) and circuit analysis.
No backend, no accounts, no database. It runs on GitHub Pages.

**This repository is public.** Never commit personal details (travel plans, email, schedules),
tokens, or details of the owner's other private projects.

## Branch, test and deploy

- **Commit directly to `dev`.** Don't create feature branches; every push goes to `dev`.
- Pushing `dev` deploys to `/staging/` on GitHub Pages. That is where changes get checked.
- **`main` = production** (site root). Only the user merges `dev` → `main`. Never push to `main`
  unless explicitly asked.
- `gh-pages` is written by `.github/workflows/deploy.yml` only. Don't edit it by hand.
- Before pushing: `npm test && npm run build`.

## Stack

React 18, Vite, Tailwind, KaTeX, react-router (hash routing). Run with `npm install && npm run dev`.

Two rules follow from hosting under a subpath: Vite's `base` stays `'./'`, and routing stays hash
based. Raw `<a>` links to pages need `href="#/path"`; `Link` and `Button to=` take plain paths.

## Where things live

| What | Where |
|---|---|
| Japanese content | `src/data/nihongo/` (`lessons.js`, `phrases.js`, `words.js`), kana in `src/lib/kana.js` |
| Circuit content | `src/data/circuits/` (`lessons.js`, `drawings.js`, `problems.js`) |
| Lesson building blocks | `src/data/blocks.js`, rendered by `src/components/Lesson.jsx` |
| Circuit drawings | `src/components/Schematic.jsx` (element kinds are listed at the top) |
| Circuit solver (MNA, DC and AC) | `src/lib/mna.js` |
| Spaced repetition (SM-2) | `src/lib/srs.js`, decks in `src/lib/decks.js` |
| Saved progress | `src/lib/storage.js` (localStorage, `hl_` prefix) |
| UI strings | `src/lib/locales/id.js`, `en.js` |

## Content rules (checked by `tests/content.test.js`)

- Every text exists in both languages: `p('Indonesia', 'English')`. UI strings go through `t()`,
  content through `tx()`. Indonesian is the default: casual and natural ("nggak", "kamu"), not formal.
- Every kanji carries furigana as `{漢字|かんじ}`.
- Romaji follows the kana spelling: ou, ei, oo; ん before a vowel is `n'`; particles は へ を are wa, e, o.
- A drawing with a `netlist` gets an "open in the lab" link. Give it `expect` so the solver checks the
  worked example. A practice generator needs a `netlist` and `probe`, so its answer is checked too.
- **Card ids are saved progress.** They come from group + position (phrases), group + romaji (words)
  or the kanji. Add new phrases at the end of a group; don't reorder or rename.

## Design system: Helvethia

Same system as the owner's Helvethia project. Warm and academic: cream surfaces, crimson primary,
editorial serif headlines, mono labels.

- Never hardcode hex colours or add new accents. Use the token classes (`bg-surface`, `text-ink-soft`,
  `bg-crimson`, `text-navy`...), defined in `src/index.css` and `tailwind.config.js`. Opacity
  modifiers (`bg-gold-soft/60`) don't work on these variables.
- `font-serif` Newsreader for headlines, `font-sans` Geist for everything functional, `font-mono` Geist
  Mono for meta labels and numbers, `font-jp` Klee One for Japanese (its strokes look handwritten).
  Never Inter, Roboto or Fraunces.
- Nihongo is crimson, circuits are navy. Shadows only `shadow-hv-*`.
- Reuse `Button`, and `Card`, `Badge`, `Chip`, `Segmented`, `Toggle`, `PageHeader` from `components/ui.jsx`.
- Body text at least 13px, tap targets at least 44px on phones, visible focus rings.

## Editorial language

- Warm and direct; address the reader as "kamu" / "you". Short headlines, often one crimson italic
  accent (written `*like this*` in locale strings).
- Encourage without gamifying. No streaks, XP, leaderboards, confetti or badges.
- No emoji. Use line icons (`components/icons.jsx`) or glyphs such as ✓ and →.
