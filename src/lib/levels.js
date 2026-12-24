// Learning levels, chosen per track. Nothing is assumed: until the reader picks, `level` is null.
import { useStored } from './storage.js';

export const LEVELS = ['basic', 'deep', 'advanced'];
export const inLevel = (items, level) => items.filter((x) => x.level === level);

const NONE = {};
/** `track` is "/nihongo" or "/circuits". */
export function useLevel(track) {
  const [levels, setLevels] = useStored('hl_level', NONE);
  const level = LEVELS.includes(levels[track]) ? levels[track] : null;
  return [level, (v) => setLevels((all) => ({ ...all, [track]: v }))];
}
