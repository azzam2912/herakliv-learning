// Everything the site remembers lives in this browser, under the hl_ prefix.
import { useCallback, useSyncExternalStore } from 'react';
import { cleanCards } from './srs.js';

const listeners = new Set();
const cache = new Map(); // key → { raw, value }, so snapshots stay referentially stable
const notify = () => listeners.forEach((f) => f());
if (typeof window !== 'undefined') window.addEventListener('storage', notify);

export function read(key, fallback) {
  let raw = null;
  try { raw = localStorage.getItem(key); } catch { /* storage blocked */ }
  const hit = cache.get(key);
  if (raw === null) {
    // Keep the in-memory value when storage is blocked or was never written.
    if (hit?.memory) return hit.value;
    return fallback;
  }
  if (hit && hit.raw === raw) return hit.value;
  let value = fallback;
  try { value = JSON.parse(raw); } catch { /* unreadable: use the fallback */ }
  cache.set(key, { raw, value });
  return value;
}

export function write(key, value) {
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem(key, raw);
    cache.set(key, { raw, value });
  } catch {
    cache.set(key, { raw, value, memory: true });
  }
  notify();
}

const subscribe = (f) => { listeners.add(f); return () => listeners.delete(f); };

/** `fallback` must be a constant (module-level) value. */
export function useStored(key, fallback) {
  const value = useSyncExternalStore(subscribe, () => read(key, fallback));
  const set = useCallback((next) => write(key, typeof next === 'function' ? next(read(key, fallback)) : next), [key, fallback]);
  return [value, set];
}

const EMPTY = {};
export const useCards = () => useStored('hl_srs', EMPTY);
export const useDone = () => useStored('hl_done', EMPTY);
/** Solved exam parts: { [exam id]: [part index, ...] }. */
export const useExams = () => useStored('hl_exam', EMPTY);
/** Last opened lesson id per track, for the "continue" button. */
export const useLast = () => useStored('hl_last', EMPTY);

export const exportProgress = () => JSON.stringify(
  { app: 'herakliv-learning', version: 1, srs: read('hl_srs', EMPTY), done: read('hl_done', EMPTY), exam: read('hl_exam', EMPTY) }, null, 2);

/** Replaces the saved progress with a backup file. Throws when the file isn't one of ours. */
export function importProgress(text) {
  const data = JSON.parse(text);
  if (data?.app !== 'herakliv-learning') throw new Error('not a backup');
  write('hl_srs', cleanCards(data.srs));
  write('hl_done', Object.fromEntries(Object.entries(data.done || {}).filter(([, v]) => v === true)));
  write('hl_exam', Object.fromEntries(Object.entries(data.exam || {}).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v.filter(Number.isInteger)])));
}
