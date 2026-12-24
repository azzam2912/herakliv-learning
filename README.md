# Herakliv Learning

A static site for learning Japanese and circuit analysis, in Indonesian and English.

**Nihongo:** kana chart and drill, travel phrases (with a full-screen "show this to staff" view),
vocabulary, first kanji, a conjugation drill, and 24 grammar lessons in three levels (about N5 to N2). Audio uses the browser's Japanese voice.

**Circuits:** 28 lessons in three levels, from Ohm's law to transmission lines and noise, with proofs
and challenges you can unfold. Random practice problems with worked steps, and a lab that solves any
netlist: DC, AC, diodes, coupled coils, transients and Bode plots.

**Levels:** each track asks which level you want (basic, intermediate, advanced). Nothing is locked.

**Review:** spaced repetition cards. Progress stays in the browser; back it up from the review page.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

## Deploy

| Push to | Goes to |
|---|---|
| `dev` | `https://azzam2912.github.io/herakliv-learning/staging/` |
| `main` | `https://azzam2912.github.io/herakliv-learning/` |

GitHub Actions tests, builds and publishes to the `gh-pages` branch. One-time setup after the first
run: **Settings → Pages → Deploy from a branch → `gh-pages`, `/ (root)`**.
