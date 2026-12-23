export default {
  nav: { home: 'Beranda', nihongo: 'Nihongo', circuits: 'Rangkaian', practice: 'Latihan soal', lab: 'Lab', review: 'Review', menu: 'Menu', language: 'Ganti bahasa', langId: 'Bahasa Indonesia', langEn: 'English' },
  common: {
    lesson: 'Materi {n}', done: 'Selesai', markDone: 'Tandai selesai', undone: 'Batal tandai selesai', next: 'Lanjut', back: 'Kembali', listen: 'Dengarkan', close: 'Tutup',
    furigana: 'Furigana', romaji: 'Romaji', example: 'Contoh', note: 'Catatan', quiz: 'Cek pemahaman', right: 'Benar', wrong: 'Belum tepat', openLab: 'Buka di lab', progress: '{done} dari {total} materi', search: 'Cari', skip: 'Langsung ke isi',
  },
  home: {
    eyebrow: 'Nihongo · Analisis rangkaian', title: 'Belajar pelan-pelan, *tapi nempel.*',
    lead: 'Dua jalur di satu tempat: bahasa Jepang dari kana sampai ngobrol di jalan, dan analisis rangkaian dari hukum Ohm sampai fasor. Ambil waktumu.',
    startNihongo: 'Mulai nihongo', startCircuits: 'Mulai rangkaian',
    nihongoTitle: 'Bahasa Jepang', nihongoText: 'Kana, frasa buat jalan-jalan, kosakata, kanji dasar, dan tata bahasa N5.',
    circuitsTitle: 'Analisis rangkaian', circuitsText: 'Materi, soal dengan angka acak, dan lab yang menghitung rangkaianmu sendiri.',
    continue: 'Lanjut: {title}', allDone: 'Semua materi selesai', dueTitle: 'Review hari ini', due: '{n} kartu menunggu', dueNone: 'Belum ada kartu yang jatuh tempo.', reviewCta: 'Buka review', privacy: 'Progres disimpan di browser ini saja.',
  },
  nihongo: {
    eyebrow: 'Jalur 1 · 日本語', title: 'Dari kana sampai *ngobrol.*', lead: 'Belum bisa baca kana? Mulai dari sana. Mau berangkat ke Jepang? Ambil frasa dulu, tata bahasanya nyusul.',
    kana: 'Kana', kanaText: 'Tabel hiragana dan katakana, plus latihan baca.', phrases: 'Frasa jalan-jalan', phrasesText: 'Kereta, makan, belanja, hotel, dan darurat.', words: 'Kata dan kanji', wordsText: 'Kosakata per tema dan kanji yang sering muncul di jalan.', lessons: 'Tata bahasa', lessonsText: 'Urut dari pola paling dasar.',
  },
  kana: {
    title: 'Hiragana dan *katakana*', lead: 'Hiragana untuk kata asli Jepang, katakana untuk kata serapan. Klik huruf untuk dengar bunyinya.', table: 'Tabel', drill: 'Latihan',
    basic: 'Dasar', voiced: 'Dengan tanda ゛゜', combo: 'Gabungan', prompt: 'Ketik bacaannya', check: 'Cek', next: 'Huruf berikutnya', answer: 'Jawabannya {r}', score: '{right} benar dari {total}', sets: 'Yang dilatih', pickOne: 'Pilih minimal satu kelompok.', reviewLink: 'Hafalkan dengan kartu',
  },
  phrases: { title: 'Frasa *jalan-jalan*', lead: 'Klik "Tunjukkan" untuk menampilkan frasa besar-besar, lalu sodorkan HP-mu ke staf atau orang yang kamu tanya.', show: 'Tunjukkan', all: 'Semua', placeholder: 'Cari arti, romaji, atau tulisan Jepang', none: 'Nggak ada yang cocok. Coba kata lain.', style: 'Romaji ditulis sesuai kana, jadi おう ditulis ou dan おお ditulis oo.' },
  words: { title: 'Kata dan *kanji*', lead: 'Baca keras-keras. Kalau sudah kenal, lanjut hafalkan lewat kartu review.', words: 'Kosakata', kanji: 'Kanji', on: 'On', kun: 'Kun' },
  circuits: {
    eyebrow: 'Jalur 2 · Elektronika', title: 'Baca rangkaian, *lalu hitung.*', lead: 'Sebelas materi pendek dengan contoh. Setelah itu coba soal acak, atau ubah nilainya di lab dan lihat apa yang terjadi.',
    lessons: 'Materi', practice: 'Latihan soal', practiceText: 'Angkanya selalu baru, ada langkah pengerjaannya.', lab: 'Lab', labText: 'Tulis rangkaian, dapat tegangan dan arus di tiap elemen.',
  },
  practice: {
    title: 'Latihan *soal*', lead: 'Hitung di kertas dulu. Jawaban boleh pakai awalan seperti 2.2k atau 4,7m, dan toleransinya 2%.', topic: 'Topik', random: 'Acak', yourAnswer: 'Jawabanmu', check: 'Cek', steps: 'Lihat langkahnya', newProblem: 'Soal baru', answer: 'Jawaban', theory: 'Baca materinya',
    right: 'Benar.', wrong: 'Belum tepat. Cek lagi persamaannya, atau lihat langkahnya.', prefix: 'Angkanya cocok, tapi awalan satuannya meleset. Cek k, m, atau µ.', sign: 'Besarnya cocok, tandanya terbalik. Cek arah referensinya.', unreadable: 'Belum kebaca. Tulis angka saja, misalnya 4.7m atau 2200.',
  },
  lab: {
    title: 'Lab *rangkaian*', lead: 'Ubah nilai di netlist dan hasilnya langsung ikut berubah.', solver: 'Penghitung rangkaian', rc: 'Respons RC', presets: 'Mulai dari', netlist: 'Netlist', omega: 'ω (rad/s)', omegaHint: '0 berarti DC. f = {f}',
    help: 'Satu elemen per baris: nama, simpul, nilai. Simpul 0 adalah ground.', helpRows: [['R1 a b 2.2k', 'resistor (C dan L sama polanya)'], ['V1 a b 10', 'sumber tegangan, + di a'], ['I1 a b 2m', 'sumber arus, mengalir dari a ke b'], ['O1 out plus minus', 'op-amp ideal'], ['E1 a b c d 5', 'v(a,b) = 5 × v(c,d)']],
    prefixNote: 'm = mili, M = mega.', nodes: 'Tegangan simpul', elements: 'Elemen', element: 'Elemen', voltage: 'Tegangan', current: 'Arus', power: 'Daya', signNote: 'Arus dihitung dari simpul pertama ke simpul kedua. Daya positif berarti menyerap.', acNote: 'Nilai AC ditulis amplitudo∠fase. Daya adalah rata-rata, ½ Re(V I*).', noDrawing: 'Susunannya sudah kamu ubah, jadi gambarnya disembunyikan. Hasil hitungannya tetap jalan.',
    err: { empty: 'Netlist masih kosong.', ground: 'Belum ada ground. Sambungkan salah satu simpul ke 0.', singular: 'Rangkaian ini nggak punya satu jawaban. Biasanya ada simpul yang menggantung, atau dua sumber yang saling bertentangan.', kind: 'Baris {line}: elemen "{text}" nggak dikenal.', short: 'Baris {line}: kurang lengkap.', value: 'Baris {line}: nilainya nggak kebaca.', positive: 'Baris {line}: nilai harus lebih dari 0.', duplicate: 'Baris {line}: nama elemen sudah dipakai.' },
    rcLead: 'Kapasitor kosong diisi lewat resistor. Geser nilainya, lihat kurvanya.', rcTitle: 'Tegangan kapasitor terhadap waktu', source: 'Sumber', time: 'Waktu', percent: 'Persen akhir', rcNote: 'Bentuk kurvanya selalu sama. R dan C cuma meregangkan sumbu waktunya.',
  },
  review: {
    title: 'Review *kartu*', lead: 'Kartu muncul lagi tepat sebelum kamu lupa. Paling banyak 10 kartu baru per hari di tiap tumpukan, sisanya ulangan.',
    decks: { hiragana: 'Hiragana', katakana: 'Katakana', phrases: 'Frasa', words: 'Kosakata', kanji: 'Kanji' },
    due: '{n} ulangan', fresh: '{n} baru', learned: '{n} dari {total} sudah dikenal', start: 'Mulai', nothing: 'Beres untuk hari ini', reveal: 'Lihat jawaban', left: '{n} kartu lagi', finish: 'Selesai untuk hari ini.', finishText: 'Istirahat dulu juga nggak apa-apa. Kartunya nunggu besok.', more: 'Tambah 10 kartu baru', toDecks: 'Kembali ke tumpukan',
    grade: { again: 'Lupa', hard: 'Susah', good: 'Ingat', easy: 'Gampang' }, soon: 'sebentar lagi', day: '1 hari', days: '{n} hari',
    keys: 'Spasi untuk lihat jawaban, 1 sampai 4 untuk menilai.',
    backup: 'Cadangan', backupText: 'Progres cuma ada di browser ini. Unduh filenya kalau mau pindah perangkat atau membersihkan browser.', export: 'Unduh cadangan', import: 'Pulihkan dari file', confirm: 'Ini akan mengganti progres yang ada di browser ini. Lanjut?', imported: 'Progres sudah dipulihkan.', badFile: 'File ini bukan cadangan dari sini.',
  },
  notFound: { title: 'Halamannya *nggak ada.*', text: 'Mungkin linknya sudah berubah.', cta: 'Ke beranda' },
};
