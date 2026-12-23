# Herakliv Learning

A static site for learning Japanese and circuit analysis, in Indonesian and English.

**Nihongo:** kana chart and drill, travel phrases (with a full-screen "show this to staff" view),
vocabulary, first kanji, eight N5 grammar lessons. Audio uses the browser's Japanese voice.

**Circuits:** eleven lessons from Ohm's law to phasors and op-amps, random practice problems with
worked steps, and a lab that solves any netlist (DC or AC) and plots RC charging.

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
