// Difficulty levels. They group the lessons and practice problems; nothing is hidden or locked.
export const LEVELS = ['basic', 'deep', 'advanced']; // circuits
export const JLPT = ['pemula', 'n5', 'n4', 'n3']; // Japanese
/** `track` is "/nihongo" or "/circuits". */
export const levelsOf = (track) => (track === '/nihongo' ? JLPT : LEVELS);
export const inLevel = (items, level) => items.filter((x) => x.level === level);
