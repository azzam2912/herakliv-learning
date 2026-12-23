export default {
  nav: { home: 'Home', nihongo: 'Nihongo', circuits: 'Circuits', practice: 'Practice', lab: 'Lab', review: 'Review', menu: 'Menu', language: 'Switch language', langId: 'Bahasa Indonesia', langEn: 'English' },
  common: {
    lesson: 'Lesson {n}', done: 'Done', markDone: 'Mark as done', undone: 'Mark as not done', next: 'Next', back: 'Back', listen: 'Listen', close: 'Close',
    furigana: 'Furigana', romaji: 'Romaji', example: 'Example', note: 'Note', quiz: 'Check yourself', right: 'Right', wrong: 'Not quite', openLab: 'Open in the lab', progress: '{done} of {total} lessons', search: 'Search', skip: 'Skip to content',
  },
  home: {
    eyebrow: 'Nihongo · Circuit analysis', title: 'Learn it slowly, *make it stick.*',
    lead: "Two tracks in one place: Japanese from kana to getting around, and circuit analysis from Ohm's law to phasors. Take your time.",
    startNihongo: 'Start nihongo', startCircuits: 'Start circuits',
    nihongoTitle: 'Japanese', nihongoText: 'Kana, travel phrases, vocabulary, first kanji and N5 grammar.',
    circuitsTitle: 'Circuit analysis', circuitsText: 'Lessons, problems with fresh numbers, and a lab that solves your own circuits.',
    continue: 'Continue: {title}', allDone: 'All lessons done', dueTitle: "Today's review", due: '{n} cards waiting', dueNone: 'No cards are due yet.', reviewCta: 'Open review', privacy: 'Progress is saved in this browser only.',
  },
  nihongo: {
    eyebrow: 'Track 1 · 日本語', title: 'From kana to *conversation.*', lead: "Can't read kana yet? Start there. Leaving for Japan soon? Take the phrases first and let the grammar follow.",
    kana: 'Kana', kanaText: 'Hiragana and katakana charts, plus a reading drill.', phrases: 'Travel phrases', phrasesText: 'Trains, food, shopping, hotels and emergencies.', words: 'Words and kanji', wordsText: 'Vocabulary by theme and the kanji you will see on signs.', lessons: 'Grammar', lessonsText: 'In order, starting from the most basic pattern.',
  },
  kana: {
    title: 'Hiragana and *katakana*', lead: 'Hiragana is for native Japanese words, katakana for loanwords. Click a character to hear it.', table: 'Chart', drill: 'Drill',
    basic: 'Basic', voiced: 'With ゛゜ marks', combo: 'Combined', prompt: 'Type the reading', check: 'Check', next: 'Next character', answer: 'The answer is {r}', score: '{right} right out of {total}', sets: 'What to drill', pickOne: 'Pick at least one group.', reviewLink: 'Memorise with cards',
  },
  phrases: { title: 'Travel *phrases*', lead: 'Click "Show" to fill the screen with a phrase, then hold your phone out to staff or whoever you are asking.', show: 'Show', all: 'All', placeholder: 'Search meaning, romaji or Japanese', none: 'Nothing matches. Try another word.', style: 'Romaji follows the kana spelling, so おう is written ou and おお is written oo.' },
  words: { title: 'Words and *kanji*', lead: 'Read them out loud. Once they feel familiar, memorise them with the review cards.', words: 'Vocabulary', kanji: 'Kanji', on: 'On', kun: 'Kun' },
  circuits: {
    eyebrow: 'Track 2 · Electronics', title: 'Read the circuit, *then solve it.*', lead: 'Eleven short lessons with worked examples. Then try random problems, or change values in the lab and see what happens.',
    lessons: 'Lessons', practice: 'Practice', practiceText: 'Fresh numbers every time, with worked steps.', lab: 'Lab', labText: 'Write a circuit, get the voltage and current of every element.',
  },
  practice: {
    title: 'Practice *problems*', lead: 'Work it out on paper first. Answers may use prefixes such as 2.2k or 4.7m, with 2% tolerance.', topic: 'Topic', random: 'Random', yourAnswer: 'Your answer', check: 'Check', steps: 'Show the steps', newProblem: 'New problem', answer: 'Answer', theory: 'Read the lesson',
    right: 'Correct.', wrong: 'Not quite. Check your equation, or look at the steps.', prefix: 'The digits match but the unit prefix is off. Check k, m or µ.', sign: 'Right size, wrong sign. Check the reference direction.', unreadable: "Can't read that. Write just a number, such as 4.7m or 2200.",
  },
  lab: {
    title: 'Circuit *lab*', lead: 'Change a value in the netlist and the results follow right away.', solver: 'Circuit solver', rc: 'RC response', presets: 'Start from', netlist: 'Netlist', omega: 'ω (rad/s)', omegaHint: '0 means DC. f = {f}',
    help: 'One element per line: name, nodes, value. Node 0 is ground.', helpRows: [['R1 a b 2.2k', 'resistor (C and L work the same)'], ['V1 a b 10', 'voltage source, + at a'], ['I1 a b 2m', 'current source, flowing from a to b'], ['O1 out plus minus', 'ideal op-amp'], ['E1 a b c d 5', 'v(a,b) = 5 × v(c,d)']],
    prefixNote: 'm = milli, M = mega.', nodes: 'Node voltages', elements: 'Elements', element: 'Element', voltage: 'Voltage', current: 'Current', power: 'Power', signNote: 'Current is measured from the first node to the second. Positive power means absorbing.', acNote: 'AC values are amplitude∠phase. Power is the average, ½ Re(V I*).', noDrawing: 'You changed the layout, so the drawing is hidden. The numbers still work.',
    err: { empty: 'The netlist is empty.', ground: 'There is no ground. Connect one node to 0.', singular: 'This circuit has no single answer. Usually a node is left floating, or two sources contradict each other.', kind: 'Line {line}: unknown element "{text}".', short: 'Line {line}: something is missing.', value: "Line {line}: can't read the value.", positive: 'Line {line}: the value must be above 0.', duplicate: 'Line {line}: that element name is already used.' },
    rcLead: 'An empty capacitor charges through a resistor. Move the values and watch the curve.', rcTitle: 'Capacitor voltage over time', source: 'Source', time: 'Time', percent: 'Percent of final', rcNote: 'The curve always has the same shape. R and C only stretch the time axis.',
  },
  review: {
    title: 'Card *review*', lead: 'Cards come back just before you forget them. At most 10 new cards per deck per day, the rest is review.',
    decks: { hiragana: 'Hiragana', katakana: 'Katakana', phrases: 'Phrases', words: 'Vocabulary', kanji: 'Kanji' },
    due: '{n} to review', fresh: '{n} new', learned: '{n} of {total} seen', start: 'Start', nothing: 'Done for today', reveal: 'Show answer', left: '{n} cards left', finish: 'Done for today.', finishText: 'Take a break if you like. The cards will wait until tomorrow.', more: 'Add 10 new cards', toDecks: 'Back to decks',
    grade: { again: 'Forgot', hard: 'Hard', good: 'Got it', easy: 'Easy' }, soon: 'in a moment', day: '1 day', days: '{n} days',
    keys: 'Space shows the answer, 1 to 4 grades it.',
    backup: 'Backup', backupText: 'Your progress only exists in this browser. Download it before switching devices or clearing the browser.', export: 'Download backup', import: 'Restore from file', confirm: 'This replaces the progress saved in this browser. Continue?', imported: 'Progress restored.', badFile: 'This file is not a backup from this site.',
  },
  notFound: { title: 'This page *does not exist.*', text: 'The link may have changed.', cta: 'Go home' },
};
