// Difficulty levels. They group the lessons and practice problems; nothing is hidden or locked.
export const LEVELS = ['basic', 'deep', 'advanced'];
export const inLevel = (items, level) => items.filter((x) => x.level === level);
