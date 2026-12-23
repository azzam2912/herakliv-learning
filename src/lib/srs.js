// Spaced repetition (SM-2, whole days). A card is { ef, days, reps, due, first },
// where due and first are day numbers. Pure functions; storage lives in storage.js.

export const GRADES = { again: 1, hard: 3, good: 4, easy: 5 };

/** Day number in the viewer's own time zone. */
export const dayNumber = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);

export function review(card, grade, today) {
  const q = GRADES[grade];
  const c = card || { ef: 2.5, days: 0, reps: 0, first: today };
  const ef = Math.max(1.3, c.ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (grade === 'again') return { ...c, ef, reps: 0, days: 0, due: today };
  let days;
  if (c.reps === 0) days = grade === 'easy' ? 3 : 1;
  else if (c.reps === 1) days = grade === 'hard' ? 3 : 6;
  else days = Math.max(c.days + 1, Math.round(c.days * (grade === 'hard' ? 1.2 : ef)));
  return { ...c, ef, reps: c.reps + 1, days, due: today + days };
}

/** Due cards first (oldest first), then up to `newLimit` unseen cards per day. */
export function buildQueue(ids, cards, today, newLimit = 10) {
  const due = ids.filter((id) => cards[id] && cards[id].due <= today).sort((a, b) => cards[a].due - cards[b].due);
  const introduced = ids.filter((id) => cards[id]?.first === today).length;
  const fresh = ids.filter((id) => !cards[id]).slice(0, Math.max(0, newLimit - introduced));
  return { due, fresh };
}

const isCard = (c) => c && typeof c === 'object'
  && ['ef', 'days', 'reps', 'due', 'first'].every((k) => Number.isFinite(c[k]));

/** Keep only well-formed cards (used when importing a backup file). */
export function cleanCards(obj) {
  if (!obj || typeof obj !== 'object') return {};
  return Object.fromEntries(Object.entries(obj)
    .filter(([, c]) => isCard(c))
    .map(([id, { ef, days, reps, due, first }]) => [id, { ef, days, reps, due, first }]));
}
