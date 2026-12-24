export default {
  nav: { home: 'Home', nihongo: 'Nihongo', circuits: 'Circuits', practice: 'Practice', lab: 'Lab', review: 'Review', menu: 'Menu', language: 'Switch language', langId: 'Bahasa Indonesia', langEn: 'English' },
  common: {
    lesson: 'Lesson {n}', done: 'Done', markDone: 'Mark as done', undone: 'Mark as not done', next: 'Next', back: 'Back', listen: 'Listen', close: 'Close',
    tools: 'Practice tools', onPage: 'On this page', lessonList: 'All lessons', overview: 'Overview', prev: 'Previous', prevNext: 'Previous and next lesson', proof: 'Proof', challenge: 'Challenge', showProof: 'Show the proof', showSolution: 'Show the solution', hide: 'Hide',
    form: 'Form', translation: 'Show translation', furigana: 'Furigana', romaji: 'Romaji', example: 'Example', note: 'Note', quiz: 'Check yourself', right: 'Right', wrong: 'Not quite', openLab: 'Open in the lab', progress: '{done} of {total} lessons', search: 'Search', skip: 'Skip to content',
  },
  levels: {
    basic: 'Basic', deep: 'Intermediate', advanced: 'Advanced', pemula: 'Beginner', n5: 'N5', n4: 'N4', n3: 'N3', all: 'All', label: 'Difficulty',
    circuits: {
      basic: "Short and quick: Ohm's law to the ideal op-amp. For a first pass, or a refresher.",
      deep: 'Where the formulas come from. Derivations from Maxwell, proofs of the theorems, second-order circuits, complex power, magnetic coupling. Needs calculus.',
      advanced: 'The s-domain, Bode, active filters, stability, transistors, two-ports, transmission lines, noise. Needs differential equations and linear algebra.',
    },
    nihongo: {
      pemula: 'Before N5: scripts and sounds, greetings, first sentences, numbers.',
      n5: 'Everyday sentences: particles, verbs, adjectives, the て form, time and comparison.',
      n4: 'Joining sentences and saying what you intend: potential, conditionals, giving and receiving, passive, causative, keigo.',
      n3: 'The language of news, offices and real conversation: shades of cause, conclusions, compound particles and longer reading.',
    },
  },
  plot: { table: 'View as a table', time: 'Voltage over time', gain: 'Gain', phase: 'Phase' },
  home: {
    eyebrow: 'Nihongo · Circuit analysis', title: 'Learn it down to *the root.*',
    lead: "Two tracks in one place: circuit analysis from Ohm's law to transmission lines, and Japanese from kana to reading engineering textbooks. Every lesson is open, from basic to advanced.",
    startNihongo: 'Start nihongo', startCircuits: 'Start circuits',
    nihongoTitle: 'Japanese', nihongoText: 'Kana, travel phrases, vocabulary, kanji, and grammar from zero to N3.',
    circuitsTitle: 'Circuit analysis', circuitsText: 'Derivations and proofs, problems with fresh numbers, and a lab that solves your own circuits.',
    continue: 'Continue: {title}', seeAll: 'See all lessons', dueTitle: "Today's review", due: '{n} cards waiting', dueNone: 'No cards are due yet.', reviewCta: 'Open review', privacy: 'Progress is saved in this browser only.',
  },
  nihongo: {
    eyebrow: 'Track 1 · 日本語', title: 'From kana to *conversation.*', lead: "Grammar as a system rather than a list to memorise. Every lesson is open, so start anywhere.",
    kana: 'Kana', kanaText: 'Hiragana and katakana charts, plus a reading drill.', phrases: 'Travel phrases', phrasesText: 'Trains, food, shopping, hotels and emergencies.', words: 'Words and kanji', wordsText: 'Vocabulary by theme and 613 kanji, N5 to N3.', lessons: 'Grammar', lessonsText: 'In order, starting from the most basic pattern.',
  },
  grammar: { link: 'Grammar index', linkText: 'Every pattern from N5 to N3, searchable.', title: 'Grammar *index*', lead: 'Search by the Japanese or by meaning, then click to read the explanation.', placeholder: 'For example わけ, although, must', count: '{n} patterns', none: 'Nothing matches. Try another word.' },
  jlpt: {
    link: 'JLPT practice', linkText: 'Ten random questions per level: grammar, kanji readings, vocabulary.', title: 'JLPT *practice*', lead: 'Ten random questions in the style of the exam. The kanji reading options are made to look alike on purpose, so read slowly.', level: 'Level', type: 'Question type',
    grammar: 'Grammar', reading: 'Kanji readings', vocab: 'Vocabulary', again: 'Ten new questions', askReading: 'How do you read {w}?', askMeaning: 'What does {w} mean?', score: '{right} right out of {total}', toLesson: 'Taken from the lesson',
  },
  kana: {
    title: 'Hiragana and *katakana*', lead: 'Hiragana is for native Japanese words, katakana for loanwords. Click a character to hear it.', table: 'Chart', drill: 'Drill',
    basic: 'Basic', voiced: 'With ゛゜ marks', combo: 'Combined', prompt: 'Type the reading', check: 'Check', next: 'Next character', answer: 'The answer is {r}', score: '{right} right out of {total}', sets: 'What to drill', pickOne: 'Pick at least one group.', reviewLink: 'Memorise with cards',
  },
  phrases: { title: 'Travel *phrases*', lead: 'Click "Show" to fill the screen with a phrase, then hold your phone out to staff or whoever you are asking.', show: 'Show', all: 'All', placeholder: 'Search meaning, romaji or Japanese', none: 'Nothing matches. Try another word.', style: 'Romaji follows the kana spelling, so おう is written ou and おお is written oo.' },
  words: { title: 'Words and *kanji*', lead: 'Read them out loud. Once they feel familiar, memorise them with the review cards.', words: 'Vocabulary', kanji: 'Kanji', on: 'On', kun: 'Kun' },
  conj: {
    title: 'Conjugation *drill*', lead: 'Change the verb into the form asked for. Answer in hiragana or romaji. It starts with four basic forms; add more as you get faster.', link: 'Conjugation', linkText: '36 verbs, 12 forms, in random order.', forms: 'Forms', prompt: 'Hiragana or romaji', check: 'Check', next: 'Next',
    masu: 'polite 〜ます', nai: 'negative 〜ない', te: 'て form', ta: 'past 〜た', tai: 'want to 〜たい', ba: 'conditional 〜ば', volitional: "let's 〜よう", potential: 'potential (can)', passive: 'passive', causative: 'causative', causativePassive: 'causative-passive', imperative: 'imperative',
  },
  circuits: {
    eyebrow: 'Track 2 · Electronics', title: 'Read the circuit, *then solve it.*', lead: '28 lessons in three levels, with proofs and challenges. Nearly every example opens in the lab, where you can change it.',
    lessons: 'Lessons', practice: 'Practice', practiceText: 'Fresh numbers every time, with worked steps.', lab: 'Lab', labText: 'Write a circuit, get the voltage and current of every element.',
  },
  practice: {
    harder: 'These are warm-ups. The hard ones are in',
    title: 'Practice *problems*', lead: 'Work it out on paper first. Answers may use prefixes such as 2.2k or 4.7m, with 2% tolerance.', topic: 'Topic', random: 'Random', yourAnswer: 'Your answer', check: 'Check', steps: 'Show the steps', newProblem: 'New problem', answer: 'Answer', theory: 'Read the lesson',
    right: 'Correct.', wrong: 'Not quite. Check your equation, or look at the steps.', prefix: 'The digits match but the unit prefix is off. Check k, m or µ.', sign: 'Right size, wrong sign. Check the reference direction.', unreadable: "Can't read that. Write just a number, such as 4.7m or 2200.",
  },
  exam: {
    link: 'Exam problems', linkText: '{n} hard university-level problems in several parts, with full solutions.', title: 'Exam *problems*',
    lead: 'On the level of university exams in circuits and electronics. Get some paper: every problem has several parts, each checked on its own.', minutes: '± {n} min', parts: '{done} of {n} parts',
    hint: 'Hint', solution: 'Solution', all: 'All exam problems', theory: 'Read the lesson',
    unitHint: 'Unit prefixes are fine, such as 4.7m or 2.2k. The tolerance is 2 to 3 percent.',
    topics: { networks: 'Networks and theorems', transients: 'Transients', ac: 'AC, coupling and synthesis', opamps: 'Op-amps, filters and feedback', devices: 'Transistors', lines: 'Ports, lines and noise' },
  },
  lab: {
    title: 'Circuit *lab*', lead: 'Change a value in the netlist and the results follow right away.', solver: 'Circuit solver', rc: 'RC response', presets: 'Start from', netlist: 'Netlist', omega: 'ω (rad/s)', omegaHint: '0 means DC. f = {f}',
    help: 'One element per line: name, nodes, value. Node 0 is ground.', helpRows: [['R1 a b 2.2k', 'resistor (C and L work the same)'], ['V1 a b 10', 'voltage source, + at a'], ['I1 a b 2m', 'current source, flowing from a to b'], ['O1 out plus minus', 'ideal op-amp'], ['E1 a b c d 5', 'v(a,b) = 5 × v(c,d)'], ['G1 a b c d 5m', 'current a → b of 5 mS × v(c,d)'], ['F1 a b V1 100', 'current a → b of 100 × i(V1)'], ['H1 a b V1 50', 'v(a,b) = 50 Ω × i(V1)'], ['K1 L1 L2 0.9', 'coupling between two inductors'], ['D1 a k 1e-14', 'diode from a to k, saturation current optional']],
    prefixNote: 'm = milli, M = mega.', nodes: 'Node voltages', elements: 'Elements', element: 'Element', voltage: 'Voltage', current: 'Current', power: 'Power', signNote: 'Current is measured from the first node to the second. Positive power means absorbing.', acNote: 'AC values are amplitude∠phase. Power is the average, ½ Re(V I*).', noDrawing: 'You changed the layout, so the drawing is hidden. The numbers still work.',
    bode: 'Frequency', duration: 'Duration (s)', from: 'ω from (rad/s)', to: 'ω to (rad/s)', plotNodes: 'Nodes',
    omegaTime: '0 means a DC source switched on at t = 0.', timeNote: 'Starts from rest: every capacitor at 0 V, every inductor at 0 A. The switch closes at t = 0.', bodeNote: 'Gain is relative to the first voltage source. Move along the plot to read values.',
    err: { control: 'Line {line}: {text} refers to an element that is not there. A dependent source needs the name of a voltage source, a coupling needs two inductors.', coupling: 'Line {line}: the coupling factor is at most 1.', nonlinear: 'A diode is nonlinear, so it has no phasor. Use ω = 0, or switch to Time.', node: 'That node is not in the netlist.', range: 'That range is not valid yet.', empty: 'The netlist is empty.', ground: 'There is no ground. Connect one node to 0.', singular: 'This circuit has no single answer. Usually a node is left floating, or two sources contradict each other.', kind: 'Line {line}: unknown element "{text}".', short: 'Line {line}: something is missing.', value: "Line {line}: can't read the value.", positive: 'Line {line}: the value must be above 0.', duplicate: 'Line {line}: that element name is already used.' },
    rcLead: 'An empty capacitor charges through a resistor. Move the values and watch the curve.', rcTitle: 'Capacitor voltage over time', source: 'Source', time: 'Time', percent: 'Percent of final', rcNote: 'The curve always has the same shape. R and C only stretch the time axis.',
  },
  review: {
    title: 'Card *review*', lead: 'Cards come back just before you forget them. At most 10 new cards per deck per day, the rest is review.',
    decks: { hiragana: 'Hiragana', katakana: 'Katakana', phrases: 'Phrases', words: 'N5 vocabulary', kanji: 'N5 kanji', 'words-n4': 'N4 vocabulary', 'kanji-n4': 'N4 kanji', 'words-n3': 'N3 vocabulary', 'kanji-n3': 'N3 kanji' },
    due: '{n} to review', fresh: '{n} new', learned: '{n} of {total} seen', start: 'Start', nothing: 'Done for today', reveal: 'Show answer', left: '{n} cards left', finish: 'Done for today.', finishText: 'Take a break if you like. The cards will wait until tomorrow.', more: 'Add 10 new cards', toDecks: 'Back to decks',
    grade: { again: 'Forgot', hard: 'Hard', good: 'Got it', easy: 'Easy' }, soon: 'in a moment', day: '1 day', days: '{n} days',
    keys: 'Space shows the answer, 1 to 4 grades it.',
    backup: 'Backup', backupText: 'Your progress only exists in this browser. Download it before switching devices or clearing the browser.', export: 'Download backup', import: 'Restore from file', confirm: 'This replaces the progress saved in this browser. Continue?', imported: 'Progress restored.', badFile: 'This file is not a backup from this site.',
  },
  notFound: { title: 'This page *does not exist.*', text: 'The link may have changed.', cta: 'Go home' },
};
