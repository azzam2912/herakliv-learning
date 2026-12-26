// Difficulty levels. They group the lessons and practice problems; nothing is hidden or locked.
export const LEVELS = ['basic', 'deep', 'advanced']; // circuits
export const JLPT = ['pemula', 'n5', 'n4', 'n3']; // Japanese
export const STAGES = ['map', 'digital', 'verilog', 'sv', 'uvm', 'project']; // chips, in learning order
export const SIGNALS = ['waktu', 'fourier', 'terapan', 'laplacez', 'dsp', 'fft', 'spektrum']; // signals, in learning order
export const MATH = ['la-ruang', 'la-ortogonal', 'la-nilai-eigen', 'la-lanjut']; // mathematics, in learning order
/** `track` is "/nihongo", "/circuits", "/chips", "/signals" or "/math". */
export const levelsOf = (track) => ({ '/nihongo': JLPT, '/chips': STAGES, '/signals': SIGNALS, '/math': MATH }[track] || LEVELS);
export const inLevel = (items, level) => items.filter((x) => x.level === level);

/** Colours of a track. Whole class names, because Tailwind looks for them in the source. */
const TONES = {
  '/nihongo': { button: 'primary', bar: 'bg-crimson', soft: 'bg-crimson-soft text-crimson-ink', toc: 'border-crimson text-crimson-ink font-medium' },
  '/circuits': { button: 'navy', bar: 'bg-navy', soft: 'bg-navy-soft text-navy-ink', toc: 'border-navy text-navy font-medium' },
  '/chips': { button: 'gold', bar: 'bg-gold', soft: 'bg-gold-soft text-gold-ink', toc: 'border-gold text-gold-ink font-medium' },
  '/signals': { button: 'emerald', bar: 'bg-emerald', soft: 'bg-emerald-soft text-emerald-ink', toc: 'border-emerald text-emerald-ink font-medium' },
  '/math': { button: 'ink', bar: 'bg-ink', soft: 'bg-surface-alt text-ink', toc: 'border-ink text-ink font-medium' },
};
export const toneOf = (track) => TONES[track];
