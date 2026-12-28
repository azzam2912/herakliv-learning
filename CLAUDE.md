# CLAUDE.md: context for Herakliv Learning

A bilingual (ID/EN) static site for learning Japanese (nihongo), circuit analysis, electronics, signals and systems, advanced mathematics, physics, quantum physics, and chip design verification.
No backend, no accounts, no database. It runs on GitHub Pages.

**This repository is public.** Never commit personal details (travel plans, email, schedules),
tokens, or details of the owner's other private projects.

## Branch, test and deploy

- **Commit directly to `main`.** No `dev`, staging or feature branches: the site is for personal use.
- Pushing `main` tests, builds and deploys to the live site on GitHub Pages.
- `gh-pages` is written by `.github/workflows/deploy.yml` only. Don't edit it by hand.
- Before pushing: `npm test && npm run build`.

## Stack

React 18, Vite, Tailwind, KaTeX, react-router (hash routing). Run with `npm install && npm run dev`.

Two rules follow from hosting under a subpath: Vite's `base` stays `'./'`, and routing stays hash
based. Raw `<a>` links to pages need `href="#/path"`; `Link` and `Button to=` take plain paths.

## Where things live

| What | Where |
|---|---|
| Japanese content | `src/data/nihongo/` (`lessons.js` first lessons + `ORDER`, the full list per JLPT level; `n5.js`, `n4.js`, `n3-1.js`, `n3-2.js` in the line notation of `dsl.js`; `quiz-n5/n4/n3.js` extra questions per lesson; `deep.js`, `advanced.js`, `kanji.js`, `vocab.js` with `vocab-n5/n4/n3.js`, `phrases.js`, `words.js`, `verbs.js`) |
| Kana, romaji input, conjugation | `src/lib/kana.js`, `src/lib/conjugate.js` |
| Circuit content | `src/data/circuits/` (`start.js` the first chapters with the symbols, drawings of the symbols in `drawings-symbols.js`, `basic-1.js` and `basic-2.js` the rest of basic, `lessons.js` full list, `deep-*.js`, `advanced-*.js`, `drawings.js`, `drawings-deep.js`, `problems.js`) |
| Exam problems (university level) | `src/data/circuits/exams.js` (list), `exams-1.js`, `exams-2.js`, `exams-3.js` and `exams-4.js` (olympiad), format in `exam.js` (blank line = new paragraph, `$$…$$` = formula on its own line, lines of `| a | b |` = table), page `Exams.jsx`. Every answer needs an independent check in `tests/exams.test.js` (solver or simulation, not the same formula). Problem ids are saved progress |
| Electronics track | `src/data/electronics/` (`lessons.js` full list; digital circuits at transistor level in `digital.js`, line notation of `../notation.js`; semiconductor devices in `semiconductor.js`, `devices.js`, `amplifiers.js`, `problems-dv.js`, `exams-dv.js`; analogue electronics in `analog-1.js` to `analog-3.js`, `problems-an.js`, `exams-an.js`; solid-state circuits in `solid-1.js` to `solid-3.js`, `graphs-ss.js`, `problems-ss.js`, `exams-ss.js`; nanoelectronics in `nano-1.js` to `nano-3.js`, `graphs-na.js`, `problems-na.js`, `exams-na.js`; chip fabrication in `fab-1.js` to `fab-3.js`, `graphs-fb.js` (plots and the cross-section), `problems-fb.js`, `exams-fb.js`; digital IC design in `icd-1.js` to `icd-4.js`, `graphs-ic.js`, `problems-ic.js`, `exams-ic.js`; analogue and mixed-signal ICs in `amix-1.js` to `amix-3.js`, `graphs-ms.js` (plots and the layout picture), `problems-ms.js`, `exams-ms.js`; `drawings.js`, merged into the circuit drawings and shown with `@ skema/name`; `diagrams.js` cross-sections; `graphs.js`, `problems.js`, `exams.js`), page `Electronics.jsx`, checked in `tests/electronics.test.js` with `tests/devices.js`, `tests/analog.js`, `tests/solid.js`, `tests/nano.js`, `tests/fab.js`, `tests/icd.js` and `tests/mixed.js`. Constants: $V_t$ = 25.85 mV, n_i = 10¹⁰ /cm³. |
| Signals track | `src/data/signals/` (`time.js`, `fourier.js`, `applied.js`, `laplace.js`, then DSP: `filters.js`, `fft.js`, `spectrum.js`, in the line notation of `../notation.js`; `graphs.js` plots with a slider, `diagrams.js`, `problems.js`, `exams.js` with a topic of olympiad problems, `exams-dsp.js`; control in `control-1.js` to `control-4.js`, `control-graphs.js` (plots and diagrams), `problems-ko.js`, `exams-ko.js`, checked with `tests/control.js`; digital communication in `comm-1.js` to `comm-4.js`, `graphs-kd.js` (plots and diagrams), `problems-kd.js`, `exams-kd.js`, checked with `tests/comm.js`; inference in `infer-1.js` to `infer-4.js`, `graphs-in.js`, `problems-in.js`, `exams-in.js`, checked with `tests/infer.js`), page `Signals.jsx`, plots in `components/Graph.jsx` |
| Mathematics track | `src/data/math/` (`lessons.js` full list; calculus in `calc-1.js` to `calc-4.js`, `problems-calc.js`, `exams-calc.js`, answers checked in `tests/calculus.test.js`; multivariable calculus in `multi-1.js`, `multi-2.js`, `problems-multi.js`, `exams-multi.js`, checked in `tests/multivariable.test.js`; linear algebra in `linear-1.js` to `linear-4.js`, line notation of `../notation.js`; differential equations in `ode-1.js` to `ode-3.js`, `graphs-pd.js`, `problems-pd.js`, `exams-pd.js`, checked in `tests/ode.test.js`; complex variables in `complex-1.js`, `complex-2.js`, `graphs-vk.js`, `problems-vk.js`, `exams-vk.js`, checked in `tests/complex.test.js`; probability in `prob-1.js` to `prob-3.js`, `graphs-pr.js` (plots and diagrams), `problems-pr.js`, `exams-pr.js`, checked in `tests/probability.test.js`; Python for simulation in `python.js`, `problems-py.js`, `exams-py.js`, checked in `tests/python.test.js`; algorithms in `algo-1.js`, `algo-2.js`, `graphs-ag.js` (plots and diagrams), `problems-ag.js`, `exams-ag.js`, checked in `tests/algorithms.test.js`; `graphs.js`, `problems.js`, `exams.js`), page `Math.jsx`. New maths courses join this track with their own levels |
| Physics track | `src/data/physics/` (`lessons.js` full list; mechanics in `mechanics-1.js` to `mechanics-3.js` in the line notation of `../notation.js`; electricity and magnetism in `electric-1.js`, `electric-2.js`, `magnetic.js`, `maxwell.js`, `problems-em.js`, `exams-em.js`, checked in `tests/electromagnetism.test.js`; electromagnetics in `fields-1.js` to `fields-3.js`, `graphs-eg.js`, `problems-eg.js`, `exams-eg.js`, checked in `tests/electrodynamics.test.js`; `graphs.js`, `problems.js`, `exams.js`, `olympiad.js`), page `Physics.jsx`. New physics courses join this track with their own levels. g = 9.8 m/s². Units the answer box doesn't know (N, kg, m) go in the question |
| Quantum track | `src/data/quantum/` (`lessons.js` full list; `amplitude.js` opening chapter; `waves-1.js`, `waves-2.js`, `formal.js`, `bound.js`, `scatter.js` in the line notation of `../notation.js`; `graphs.js`, `problems.js`, `exams.js`; spin and formalism in `spin-1.js` to `spin-4.js`, `graphs-sp.js`, `problems-sp.js`, `exams-sp.js`, checked with `tests/spin.js`; quantum systems engineering in `eng-1.js` to `eng-4.js`, `graphs-qs.js` (plots, and circuit pictures made by `circuit()`), `problems-qs.js`, `exams-qs.js`, checked with `tests/qsystems.js`; quantum computing in `comp-1.js` to `comp-4.js`, `graphs-qc.js`, `problems-qc.js`, `exams-qc.js`, checked with `tests/qcomputing.js`; quantum platforms in `platform-1.js`, `platform-2.js`, `graphs-pk.js`, `problems-pk.js`, `exams-pk.js`, checked with `tests/platforms.js`), page `Quantum.jsx`. Answers in eV, nm or fs have no unit in the data: say the unit in the question |
| Example Python | `dsp/`: pure Python, no packages. `dsp/out/<name>.txt` is what it prints; `tests/signals.test.js`, `tests/math.test.js`, `tests/physics.test.js` and `tests/quantum.test.js` rerun every one |
| Chip track | `src/data/chips/` (`map.js`, `digital.js`, `verilog.js`, `sv.js`, `uvm.js`, `project.js` in the line notation of `../notation.js`; C and assembly in `c-1.js`, `c-2.js`, `graphs-ca.js`, `problems-ca.js`, `exams-ca.js`, ids `ca-`, checked with `tests/clang.js`, code in `hdl/c/`; computation structures in `struct-1.js`, `struct-2.js`, `graphs-st.js`, `problems-st.js`, `exams-st.js`, ids `st-`, checked with `tests/struct.js`, code in `hdl/struct/` (Python); digital systems lab in `lab-1.js`, `lab-2.js`, `graphs-lb.js`, `problems-lb.js`, `exams.js`, ids `lb-`, held to the standard of the theory tracks and checked with `tests/lab.js`; DSP in hardware in `dsp-1.js`, `dsp-2.js`, `graphs-dh.js`, `problems-dh.js`, `exams-dh.js`, ids `dh-`, same standard, checked with `tests/hard.js`, code in `hdl/dsp/`; complex digital systems in `soc-1.js`, `soc-2.js`, `graphs-sk.js`, `problems-sk.js`, `exams-sk.js`, ids `sk-`, same standard, checked with `tests/soc.js`, code in `hdl/soc/` (some of it Python); the final project in `final.js`, `graphs-pa.js`, `problems-pa.js`, `exams-pa.js`, ids `pa-`, same standard, checked with `tests/final.js`, code in `hdl/final/`, layout picture `public/chip.png` made by `hdl/final/draw.py` (`@ gambar/chip.png` shows a picture from `public/`); constructive computer architecture in `arch-1.js`, `arch-2.js`, `graphs-ak.js`, `problems-ak.js`, `exams-ak.js`, ids `ak-`, same standard, checked with `tests/arch.js`, code in `hdl/arch/`; advanced computer architecture in `modern-1.js` to `modern-4.js`, `graphs-al.js`, `problems-al.js`, `exams-al.js`, ids `al-`, same standard, checked with `tests/modern.js`, code in `hdl/modern/` (mostly Python); `diagrams.js`, `problems.js`), pages `Chips.jsx`, `Logic.jsx`, blocks in `components/Hdl.jsx` |
| Example hardware code | `hdl/`: shown in the lessons as is. `hdl/out/<name>.txt` is what `make <name>` prints; run it again after changing the code. `tests/chips.test.js` reruns the Icarus ones; the Verilator, UVM, formal and cocotb ones, `compiled` and `compiled_show` (clang and lld with a RISC-V back end), `lab/fpga.sh` (Yosys and nextpnr) `lab/dram.py` and `make fft_check fft_check_bug place rules mutants analyser_fpga pipe_fpga chip` (`chip` needs OpenROAD and the SKY130 files, see `hdl/final/chip.sh`) are run by hand |
| Boolean logic (tables, shortest form) | `src/lib/logic.js` |
| Levels | `src/lib/levels.js`: Japanese by JLPT (`pemula`, `n5`, `n4`, `n3`), circuits `basic`, `deep`, `advanced`, electronics `el-digital`, `dv-fisika`, `dv-piranti`, `dv-rangkaian`, `an-dasar`, `an-tahap`, `an-sistem`, `ss-inti`, `ss-opamp`, `ss-khusus`, `na-gelombang`, `na-balistik`, `na-batas`, `fb-panas`, `fb-film`, `fb-pola`, `fb-chip`, `ic-gerbang`, `ic-blok`, `ic-waktu`, `ic-sistem`, `ms-rancang`, `ms-teliti`, `ms-ubah`, signals `waktu`, `fourier`, `terapan`, `laplacez`, `dsp`, `fft`, `spektrum`, `ko-model`, `ko-loop`, `ko-keadaan`, `ko-nyata`, `kd-sumber`, `kd-gelombang`, `kd-deteksi`, `kd-kode`, `in-tebak`, `in-acak`, `in-saring`, `in-putus`, mathematics `ka-turunan`, `ka-terapan`, `ka-integral`, `ka-takhingga`, `mv-vektor`, `mv-turunan`, `mv-luas`, `mv-medan`, `la-ruang`, `la-ortogonal`, `la-nilai-eigen`, `la-lanjut`, `pd-satu`, `pd-dua`, `pd-sistem`, `vk-analitik`, `vk-residu`, `pr-awal`, `pr-sinambung`, `pr-jangka`, `py-alat`, `ag-data`, `ag-jaringan`, physics `fi-gerak`, `fi-kekal`, `fi-putar`, `em-muatan`, `em-bahan`, `em-magnet`, `em-maxwell`, `eg-medan`, `eg-gelombang`, `eg-saluran`, `eg-antena`, quantum `ku-gelombang`, `ku-formal`, `ku-terikat`, `ku-hamburan`, `sp-keadaan`, `sp-gerak`, `sp-gabung`, `qs-qubit`, `qs-kendali`, `qs-derau`, `qs-guna`, `qc-dasar`, `qc-periode`, `qc-cari`, `qc-kode`, `pk-cahaya`, `pk-benda`, `pk-mesin`, chips by stage (`map` to `project`), then `ca-bahasa`, `ca-mesin`, `st-logika`, `st-sistem`, `lb-papan`, `lb-gambar`, `dh-angka`, `dh-mesin`, `sk-alur`, `sk-susun`, `pa-proyek`, `ak-prosesor`, `ak-memori`, `al-eksekusi`, `al-data`. Track colours are in `toneOf`. Sections that group lessons, never a filter |
| Home page | `Home.jsx`: the learning order from `src/data/path.js` (every level once, checked in `tests/path.test.js`), then the tracks. No tagline or slogan there: the owner asked for none |
| Track pages, laid out like documentation | `src/components/TrackLayout.jsx` (left sidebar, drawer on phones), `TrackOverview.jsx` (track front page), `Toc.jsx` ("on this page", right) |
| Lesson building blocks | `src/data/blocks.js`, rendered by `src/components/Lesson.jsx` |
| Circuit drawings | `src/components/Schematic.jsx` (element kinds are listed at the top) |
| Circuit solver (MNA; DC, AC, diodes, dependent sources, coupling) | `src/lib/mna.js` |
| Transient and Bode simulation | `src/lib/sim.js`, plotted by `components/Plot.jsx` |
| Spaced repetition (SM-2) | `src/lib/srs.js`, decks in `src/lib/decks.js` |
| Grammar index, JLPT practice | `src/data/nihongo/grammar.js`, `src/lib/jlpt.js`, pages `Grammar.jsx`, `Jlpt.jsx` |
| Saved progress | `src/lib/storage.js` (localStorage, `hl_` prefix) |
| UI strings | `src/lib/locales/id.js`, `en.js` |

## Content rules (checked by `tests/content.test.js`)

- Every text exists in both languages: `p('Indonesia', 'English')`. UI strings go through `t()`,
  content through `tx()`. Indonesian is the default. UI strings are casual and natural; lessons and problems follow "Textbook style" below.
- Every kanji carries furigana as `{漢字|かんじ}`.
- Lessons from N5 on teach in kana and kanji with furigana, without romaji. Where romaji is given, it follows the kana spelling: ou, ei, oo; ん before a vowel is `n'`; particles は へ を are wa, e, o.
- A drawing with a `netlist` gets an "open in the lab" link. Give it `expect` so the solver checks the
  worked example. A practice generator needs a `netlist` and `probe`, so its answer is checked too.
- Every lesson and practice generator has a `level`. Every lesson of every level stays visible in the sidebar;
  never hide lessons behind a level choice or assume the reader's level.
- Every lesson needs at least two `h()` sections: they fill the "on this page" list.
- Every electronics, signals, mathematics, physics and quantum lesson (and later theory lessons) has at least 2 `{!` proofs with assumptions and limits stated, 2 `{=` worked
  examples, 3 challenges, 6 quiz questions, a practice generator and an exam problem. Every number is checked a second way in
  `tests/electronics.test.js`, `tests/signals.test.js`, `tests/math.test.js` (with `calculus`, `multivariable`, `ode`, `complex`, `probability`, `python` and `algorithms`), `tests/physics.test.js` (with `electromagnetism` and `electrodynamics`) or `tests/quantum.test.js` (shared checks: `tests/track.js`). Olympiad problems are rewritten in our own words and link to their source.
- Every Japanese lesson has at least 10 quiz questions, each with exactly one defensible answer.
- In the line notation, live simulations are added after the lesson with `insertAfter(LESSONS, id, 'drawing or Indonesian heading', simTime(…))`.
- `proof()` and `challenge()` fold a derivation or solution away. `simTime()` / `simBode()` run live, and each
  needs a `check` against the closed-form value.
- Chip lessons: `‹code›` marks inline code, `¦` separates the languages. Never show output that was not produced by running the code. Job postings are dated samples; say so.
- Lesson ids are saved progress too. Only use LaTeX inside `$...$`; most data files need doubled backslashes.
- **Card ids are saved progress.** They come from group + position (phrases), group + romaji (words.js), group + Japanese word (vocab.js)
  or the kanji. Add new phrases at the end of a group; don't reorder or rename.

## Textbook style (lessons and problems)

The owner found the first version too short, too abstract and full of undefined terms. Everything is being
rewritten to this standard; `src/data/quantum/amplitude.js`, `src/data/circuits/start.js` and `src/data/physics/olympiad.js` are the models.

- **Define before use.** Every term, symbol, unit and drawing symbol is explained before its first use, in the lesson
  itself or by a link to the lesson that defines it. Key terms get a definition block: `: Istilah ¦ Term :: definisi ¦ definition`.
- **Order inside a section:** why we need it (an observation or a question), the definition, what it means in plain words,
  the derivation, a worked example, and where it stops being valid.
- **Full sentences and paragraphs.** No telegram style, no chains of fragments, no "obviously". One idea per paragraph.
  Say in words what a formula means, and name every letter in it.
- **Proofs and solutions show every step** and say why it is allowed ("Langkah 1 / Step 1"). Examples list what is given.
- **No jumps.** A prerequisite from another track gets a short recap. End with a summary table of symbols and results.
- **Problems are given in full:** the complete setup, every assumption, all data, what each symbol means, and all parts of the
  original when there is a source (own words, with the link). Mark parts we added. Solutions derive the general formula
  first and then insert numbers. A blank line in an exam text starts a new paragraph.
- Indonesian here is clear textbook Indonesian: "tidak" and "kita", still "kamu" for the reader. English matches it.
- Keep ids (lessons, exams, cards), the live graphs, and every checked number when rewriting.

## Design system: Helvethia

Same system as the owner's Helvethia project. Warm and academic: cream surfaces, crimson primary,
editorial serif headlines, mono labels.

- The logo is this site's own: 回 (from 回路, circuit) as a loop with two open terminals. Not Helvethia's H.
- Never hardcode hex colours or add new accents. Use the token classes (`bg-surface`, `text-ink-soft`,
  `bg-crimson`, `text-navy`...), defined in `src/index.css` and `tailwind.config.js`. Opacity
  modifiers (`bg-gold-soft/60`) don't work on these variables.
- `font-serif` Newsreader for headlines, `font-sans` Geist for everything functional, `font-mono` Geist
  Mono for meta labels and numbers, `font-jp` Klee One for Japanese (its strokes look handwritten).
  Never Inter, Roboto or Fraunces.
- Nihongo is crimson, circuits are navy, electronics is navy-ink, signals are emerald, chips are gold, mathematics is ink, physics is emerald-ink, quantum is crimson-ink. Shadows only `shadow-hv-*`.
- Reuse `Button`, and `Card`, `Badge`, `Chip`, `Segmented`, `Toggle`, `PageHeader` from `components/ui.jsx`.
- Body text at least 13px, tap targets at least 44px on phones, visible focus rings.

## Editorial language

- Warm and direct; address the reader as "kamu" / "you". Short headlines, often one crimson italic
  accent (written `*like this*` in locale strings).
- Encourage without gamifying. No streaks, XP, leaderboards, confetti or badges.
- No emoji. Use line icons (`components/icons.jsx`) or glyphs such as ✓ and →.
