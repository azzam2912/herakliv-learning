// Difficulty levels. They group the lessons and practice problems; nothing is hidden or locked.
export const LEVELS = ['basic', 'deep', 'advanced']; // circuits
export const JLPT = ['pemula', 'n5', 'n4', 'n3']; // Japanese
export const ELECTRONICS = ['el-digital', 'dv-fisika', 'dv-piranti', 'dv-rangkaian', 'an-dasar', 'an-tahap', 'an-sistem', 'ss-inti', 'ss-opamp', 'ss-khusus', 'na-gelombang', 'na-balistik', 'na-batas', 'fb-panas', 'fb-film', 'fb-pola', 'fb-chip', 'ic-gerbang', 'ic-blok', 'ic-waktu', 'ic-sistem', 'ms-rancang', 'ms-teliti', 'ms-ubah']; // electronics, in learning order
export const STAGES = ['map', 'digital', 'verilog', 'sv', 'uvm', 'project', 'ca-bahasa', 'ca-mesin', 'st-logika', 'st-sistem', 'lb-papan', 'lb-gambar', 'dh-angka', 'dh-mesin', 'sk-alur', 'sk-susun', 'pa-proyek', 'ak-prosesor', 'ak-memori', 'al-eksekusi', 'al-data']; // chips, in learning order
export const SIGNALS = ['waktu', 'fourier', 'terapan', 'laplacez', 'dsp', 'fft', 'spektrum', 'ko-model', 'ko-loop', 'ko-keadaan', 'ko-nyata', 'kd-sumber', 'kd-gelombang', 'kd-deteksi', 'kd-kode', 'in-tebak', 'in-acak', 'in-saring', 'in-putus']; // signals, in learning order
export const MATH = ['ka-turunan', 'ka-terapan', 'ka-integral', 'ka-takhingga', 'mv-vektor', 'mv-turunan', 'mv-luas', 'mv-medan', 'la-ruang', 'la-ortogonal', 'la-nilai-eigen', 'la-lanjut', 'pd-satu', 'pd-dua', 'pd-sistem', 'vk-analitik', 'vk-residu', 'pr-awal', 'pr-sinambung', 'pr-jangka', 'py-alat', 'ag-data', 'ag-jaringan']; // mathematics, in learning order
export const PHYSICS = ['fi-gerak', 'fi-kekal', 'fi-putar', 'em-muatan', 'em-bahan', 'em-magnet', 'em-maxwell', 'eg-medan', 'eg-gelombang', 'eg-saluran', 'eg-antena']; // physics, in learning order
export const QUANTUM = ['ku-gelombang', 'ku-formal', 'ku-terikat', 'ku-hamburan', 'sp-keadaan', 'sp-gerak', 'sp-gabung', 'qs-qubit', 'qs-kendali', 'qs-derau', 'qs-guna', 'qc-dasar', 'qc-periode', 'qc-cari', 'qc-kode', 'pk-cahaya', 'pk-benda', 'pk-mesin']; // quantum, in learning order
/** `track` is "/nihongo", "/circuits", "/electronics", "/chips", "/signals", "/math", "/physics" or "/quantum". */
export const levelsOf = (track) => ({ '/nihongo': JLPT, '/electronics': ELECTRONICS, '/chips': STAGES, '/signals': SIGNALS, '/math': MATH, '/physics': PHYSICS, '/quantum': QUANTUM }[track] || LEVELS);
export const inLevel = (items, level) => items.filter((x) => x.level === level);

/** Colours of a track. Whole class names, because Tailwind looks for them in the source. */
const TONES = {
  '/nihongo': { button: 'primary', bar: 'bg-crimson', soft: 'bg-crimson-soft text-crimson-ink', toc: 'border-crimson text-crimson-ink font-medium' },
  '/circuits': { button: 'navy', bar: 'bg-navy', soft: 'bg-navy-soft text-navy-ink', toc: 'border-navy text-navy font-medium' },
  '/electronics': { button: 'midnight', bar: 'bg-navy-ink', soft: 'bg-navy-soft text-navy-ink', toc: 'border-navy-ink text-navy-ink font-medium' },
  '/chips': { button: 'gold', bar: 'bg-gold', soft: 'bg-gold-soft text-gold-ink', toc: 'border-gold text-gold-ink font-medium' },
  '/signals': { button: 'emerald', bar: 'bg-emerald', soft: 'bg-emerald-soft text-emerald-ink', toc: 'border-emerald text-emerald-ink font-medium' },
  '/math': { button: 'ink', bar: 'bg-ink', soft: 'bg-surface-alt text-ink', toc: 'border-ink text-ink font-medium' },
  '/physics': { button: 'forest', bar: 'bg-emerald-ink', soft: 'bg-emerald-soft text-emerald-ink', toc: 'border-emerald-ink text-emerald-ink font-medium' },
  '/quantum': { button: 'wine', bar: 'bg-crimson-ink', soft: 'bg-crimson-soft text-crimson-ink', toc: 'border-crimson-ink text-crimson-ink font-medium' },
};
export const toneOf = (track) => TONES[track];
