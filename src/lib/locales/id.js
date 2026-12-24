export default {
  nav: { home: 'Beranda', nihongo: 'Nihongo', circuits: 'Rangkaian', practice: 'Latihan soal', lab: 'Lab', review: 'Review', menu: 'Menu', language: 'Ganti bahasa', langId: 'Bahasa Indonesia', langEn: 'English' },
  common: {
    lesson: 'Materi {n}', done: 'Selesai', markDone: 'Tandai selesai', undone: 'Batal tandai selesai', next: 'Berikutnya', prev: 'Sebelumnya', prevNext: 'Materi sebelum dan sesudah', back: 'Kembali', listen: 'Dengarkan', close: 'Tutup',
    tools: 'Alat latihan', onPage: 'Di halaman ini', lessonList: 'Daftar materi', overview: 'Ringkasan', proof: 'Bukti', challenge: 'Tantangan', showProof: 'Lihat buktinya', showSolution: 'Lihat solusinya', hide: 'Sembunyikan',
    form: 'Bentuk', translation: 'Lihat terjemahan', furigana: 'Furigana', romaji: 'Romaji', example: 'Contoh', note: 'Catatan', quiz: 'Cek pemahaman', right: 'Benar', wrong: 'Belum tepat', openLab: 'Buka di lab', progress: '{done} dari {total} materi', search: 'Cari', skip: 'Langsung ke isi',
  },
  levels: {
    basic: 'Dasar', deep: 'Menengah', advanced: 'Lanjut', pemula: 'Pemula', n5: 'N5', n4: 'N4', n3: 'N3', all: 'Semua', label: 'Tingkat kesulitan',
    circuits: {
      basic: 'Ringkas dan cepat: hukum Ohm sampai op-amp ideal. Cocok buat pertama kali, atau menyegarkan ingatan.',
      deep: 'Dari mana rumusnya datang. Penurunan dari Maxwell, pembuktian teorema, rangkaian orde dua, daya kompleks, kopling magnet. Butuh kalkulus.',
      advanced: 'Domain s, Bode, filter aktif, kestabilan, transistor, dua-port, saluran transmisi, derau. Butuh persamaan diferensial dan aljabar linear.',
    },
    nihongo: {
      pemula: 'Sebelum N5: aksara dan bunyi, salam, kalimat pertama, angka.',
      n5: 'Kalimat sehari-hari: partikel, kata kerja, kata sifat, bentuk て, waktu, dan perbandingan.',
      n4: 'Menyambung kalimat dan menyatakan maksud: potensial, pengandaian, memberi-menerima, pasif, kausatif, keigo.',
      n3: 'Bahasa yang sebenarnya dipakai di berita, kantor, dan obrolan: nuansa sebab, kesimpulan, partikel gabungan, dan bacaan panjang.',
    },
  },
  plot: { table: 'Lihat sebagai tabel', time: 'Tegangan terhadap waktu', gain: 'Penguatan', phase: 'Fase' },
  home: {
    eyebrow: 'Nihongo · Analisis rangkaian', title: 'Belajar sampai *akarnya.*',
    lead: 'Dua jalur di satu tempat: analisis rangkaian dari hukum Ohm sampai saluran transmisi, dan bahasa Jepang dari kana sampai membaca buku teknik. Semua materinya terbuka, dari dasar sampai lanjut.',
    startNihongo: 'Mulai nihongo', startCircuits: 'Mulai rangkaian',
    nihongoTitle: 'Bahasa Jepang', nihongoText: 'Kana, frasa buat jalan-jalan, kosakata, kanji dasar, dan tata bahasa dari nol sampai N3.',
    circuitsTitle: 'Analisis rangkaian', circuitsText: 'Penurunan dan bukti, soal dengan angka acak, dan lab yang menghitung rangkaianmu sendiri.',
    continue: 'Lanjut: {title}', seeAll: 'Lihat semua materi', dueTitle: 'Review hari ini', due: '{n} kartu menunggu', dueNone: 'Belum ada kartu yang jatuh tempo.', reviewCta: 'Buka review', privacy: 'Progres disimpan di browser ini saja.',
  },
  nihongo: {
    eyebrow: 'Jalur 1 · 日本語', title: 'Dari kana sampai *ngobrol.*', lead: 'Tata bahasa sebagai sistem, bukan daftar hafalan. Semua materi terbuka, jadi mulai dari mana saja.',
    kana: 'Kana', kanaText: 'Tabel hiragana dan katakana, plus latihan baca.', phrases: 'Frasa jalan-jalan', phrasesText: 'Kereta, makan, belanja, hotel, dan darurat.', words: 'Kata dan kanji', wordsText: 'Kosakata per tema dan 613 kanji, N5 sampai N3.', lessons: 'Tata bahasa', lessonsText: 'Urut dari pola paling dasar.',
  },
  grammar: { link: 'Indeks tata bahasa', linkText: 'Semua pola N5 sampai N3, bisa dicari.', title: 'Indeks *tata bahasa*', lead: 'Cari pola dari tulisan Jepangnya atau artinya, lalu klik untuk membaca penjelasannya.', placeholder: 'Misalnya わけ, meskipun, harus', count: '{n} pola', none: 'Nggak ada yang cocok. Coba kata lain.' },
  jlpt: {
    link: 'Latihan JLPT', linkText: 'Sepuluh soal acak per level: tata bahasa, bacaan kanji, kosakata.', title: 'Latihan *JLPT*', lead: 'Sepuluh soal acak dengan pola soal yang mirip ujiannya. Pilihan bacaan kanji sengaja dibuat mirip, jadi baca pelan-pelan.', level: 'Level', type: 'Jenis soal',
    grammar: 'Tata bahasa', reading: 'Bacaan kanji', vocab: 'Kosakata', again: 'Sepuluh soal baru', askReading: 'Cara baca {w}?', askMeaning: 'Arti {w}?', score: '{right} benar dari {total}', toLesson: 'Diambil dari materi',
  },
  kana: {
    title: 'Hiragana dan *katakana*', lead: 'Hiragana untuk kata asli Jepang, katakana untuk kata serapan. Klik huruf untuk dengar bunyinya.', table: 'Tabel', drill: 'Latihan',
    basic: 'Dasar', voiced: 'Dengan tanda ゛゜', combo: 'Gabungan', prompt: 'Ketik bacaannya', check: 'Cek', next: 'Huruf berikutnya', answer: 'Jawabannya {r}', score: '{right} benar dari {total}', sets: 'Yang dilatih', pickOne: 'Pilih minimal satu kelompok.', reviewLink: 'Hafalkan dengan kartu',
  },
  phrases: { title: 'Frasa *jalan-jalan*', lead: 'Klik "Tunjukkan" untuk menampilkan frasa besar-besar, lalu sodorkan HP-mu ke staf atau orang yang kamu tanya.', show: 'Tunjukkan', all: 'Semua', placeholder: 'Cari arti, romaji, atau tulisan Jepang', none: 'Nggak ada yang cocok. Coba kata lain.', style: 'Romaji ditulis sesuai kana, jadi おう ditulis ou dan おお ditulis oo.' },
  words: { title: 'Kata dan *kanji*', lead: 'Baca keras-keras. Kalau sudah kenal, lanjut hafalkan lewat kartu review.', words: 'Kosakata', kanji: 'Kanji', on: 'On', kun: 'Kun' },
  conj: {
    title: 'Latihan *konjugasi*', lead: 'Ubah kata kerjanya ke bentuk yang diminta. Jawab dengan hiragana atau romaji. Mulai dari empat bentuk dasar, tambah sendiri kalau sudah lancar.', link: 'Konjugasi', linkText: '36 kata kerja, 12 bentuk, urutan acak.', forms: 'Bentuk', prompt: 'Hiragana atau romaji', check: 'Cek', next: 'Berikutnya',
    masu: 'sopan 〜ます', nai: 'negatif 〜ない', te: 'bentuk て', ta: 'lampau 〜た', tai: 'ingin 〜たい', ba: 'pengandaian 〜ば', volitional: 'ajakan 〜よう', potential: 'potensial (bisa)', passive: 'pasif', causative: 'kausatif', causativePassive: 'kausatif-pasif', imperative: 'perintah',
  },
  circuits: {
    eyebrow: 'Jalur 2 · Elektronika', title: 'Baca rangkaian, *lalu hitung.*', lead: '28 materi dalam tiga level, dengan pembuktian dan soal tantangan. Hampir semua contohnya bisa dibuka di lab dan diubah.',
    lessons: 'Materi', practice: 'Latihan soal', practiceText: 'Angkanya selalu baru, ada langkah pengerjaannya.', lab: 'Lab', labText: 'Tulis rangkaian, dapat tegangan dan arus di tiap elemen.',
  },
  practice: {
    harder: 'Ini soal pemanasan. Yang susah ada di',
    title: 'Latihan *soal*', lead: 'Hitung di kertas dulu. Jawaban boleh pakai awalan seperti 2.2k atau 4,7m, dan toleransinya 2%.', topic: 'Topik', random: 'Acak', yourAnswer: 'Jawabanmu', check: 'Cek', steps: 'Lihat langkahnya', newProblem: 'Soal baru', answer: 'Jawaban', theory: 'Baca materinya',
    right: 'Benar.', wrong: 'Belum tepat. Cek lagi persamaannya, atau lihat langkahnya.', prefix: 'Angkanya cocok, tapi awalan satuannya meleset. Cek k, m, atau µ.', sign: 'Besarnya cocok, tandanya terbalik. Cek arah referensinya.', unreadable: 'Belum kebaca. Tulis angka saja, misalnya 4.7m atau 2200.',
  },
  exam: {
    link: 'Soal ujian', linkText: '{n} soal susah tingkat kuliah, beberapa bagian, dengan pembahasan lengkap.', title: 'Soal *ujian*',
    lead: 'Setara ujian mata kuliah Rangkaian Listrik dan Elektronika. Siapkan kertas: tiap soal punya beberapa bagian, dan jawabannya dicek satu-satu.', minutes: '± {n} menit', parts: '{done} dari {n} bagian',
    hint: 'Petunjuk', solution: 'Pembahasan', all: 'Semua soal ujian', theory: 'Baca materinya',
    unitHint: 'Awalan satuan boleh dipakai, misalnya 4,7m atau 2.2k. Toleransinya 2 sampai 3 persen.',
    topics: { networks: 'Jaringan dan teorema', transients: 'Transien', ac: 'AC, kopling, dan sintesis', opamps: 'Op-amp, filter, dan umpan balik', devices: 'Transistor', lines: 'Port, saluran, dan derau' },
  },
  lab: {
    title: 'Lab *rangkaian*', lead: 'Ubah nilai di netlist dan hasilnya langsung ikut berubah.', solver: 'Penghitung rangkaian', rc: 'Respons RC', presets: 'Mulai dari', netlist: 'Netlist', omega: 'ω (rad/s)', omegaHint: '0 berarti DC. f = {f}',
    help: 'Satu elemen per baris: nama, simpul, nilai. Simpul 0 adalah ground.', helpRows: [['R1 a b 2.2k', 'resistor (C dan L sama polanya)'], ['V1 a b 10', 'sumber tegangan, + di a'], ['I1 a b 2m', 'sumber arus, mengalir dari a ke b'], ['O1 out plus minus', 'op-amp ideal'], ['E1 a b c d 5', 'v(a,b) = 5 × v(c,d)'], ['G1 a b c d 5m', 'arus a → b sebesar 5 mS × v(c,d)'], ['F1 a b V1 100', 'arus a → b sebesar 100 × i(V1)'], ['H1 a b V1 50', 'v(a,b) = 50 Ω × i(V1)'], ['K1 L1 L2 0.9', 'kopling antara dua induktor'], ['D1 a k 1e-14', 'dioda dari a ke k, arus saturasi boleh dikosongkan']],
    prefixNote: 'm = mili, M = mega.', nodes: 'Tegangan simpul', elements: 'Elemen', element: 'Elemen', voltage: 'Tegangan', current: 'Arus', power: 'Daya', signNote: 'Arus dihitung dari simpul pertama ke simpul kedua. Daya positif berarti menyerap.', acNote: 'Nilai AC ditulis amplitudo∠fase. Daya adalah rata-rata, ½ Re(V I*).', noDrawing: 'Susunannya sudah kamu ubah, jadi gambarnya disembunyikan. Hasil hitungannya tetap jalan.',
    bode: 'Frekuensi', duration: 'Durasi (s)', from: 'ω awal (rad/s)', to: 'ω akhir (rad/s)', plotNodes: 'Simpul',
    omegaTime: '0 berarti sumber DC yang dinyalakan di t = 0.', timeNote: 'Mulai dari keadaan kosong: semua kapasitor 0 V dan induktor 0 A. Saklar dianggap menutup di t = 0.', bodeNote: 'Penguatan dihitung relatif terhadap sumber tegangan pertama. Geser di grafik untuk membaca nilainya.',
    err: { control: 'Baris {line}: {text} merujuk elemen yang nggak ada. Sumber dependen butuh nama sumber tegangan, kopling butuh dua induktor.', coupling: 'Baris {line}: faktor kopling maksimal 1.', nonlinear: 'Dioda nggak linear, jadi nggak punya fasor. Pakai ω = 0, atau pindah ke mode Waktu.', node: 'Simpul itu nggak ada di netlist.', range: 'Rentangnya belum valid.', empty: 'Netlist masih kosong.', ground: 'Belum ada ground. Sambungkan salah satu simpul ke 0.', singular: 'Rangkaian ini nggak punya satu jawaban. Biasanya ada simpul yang menggantung, atau dua sumber yang saling bertentangan.', kind: 'Baris {line}: elemen "{text}" nggak dikenal.', short: 'Baris {line}: kurang lengkap.', value: 'Baris {line}: nilainya nggak kebaca.', positive: 'Baris {line}: nilai harus lebih dari 0.', duplicate: 'Baris {line}: nama elemen sudah dipakai.' },
    rcLead: 'Kapasitor kosong diisi lewat resistor. Geser nilainya, lihat kurvanya.', rcTitle: 'Tegangan kapasitor terhadap waktu', source: 'Sumber', time: 'Waktu', percent: 'Persen akhir', rcNote: 'Bentuk kurvanya selalu sama. R dan C cuma meregangkan sumbu waktunya.',
  },
  review: {
    title: 'Review *kartu*', lead: 'Kartu muncul lagi tepat sebelum kamu lupa. Paling banyak 10 kartu baru per hari di tiap tumpukan, sisanya ulangan.',
    decks: { hiragana: 'Hiragana', katakana: 'Katakana', phrases: 'Frasa', words: 'Kosakata N5', kanji: 'Kanji N5', 'words-n4': 'Kosakata N4', 'kanji-n4': 'Kanji N4', 'words-n3': 'Kosakata N3', 'kanji-n3': 'Kanji N3' },
    due: '{n} ulangan', fresh: '{n} baru', learned: '{n} dari {total} sudah dikenal', start: 'Mulai', nothing: 'Beres untuk hari ini', reveal: 'Lihat jawaban', left: '{n} kartu lagi', finish: 'Selesai untuk hari ini.', finishText: 'Istirahat dulu juga nggak apa-apa. Kartunya nunggu besok.', more: 'Tambah 10 kartu baru', toDecks: 'Kembali ke tumpukan',
    grade: { again: 'Lupa', hard: 'Susah', good: 'Ingat', easy: 'Gampang' }, soon: 'sebentar lagi', day: '1 hari', days: '{n} hari',
    keys: 'Spasi untuk lihat jawaban, 1 sampai 4 untuk menilai.',
    backup: 'Cadangan', backupText: 'Progres cuma ada di browser ini. Unduh filenya kalau mau pindah perangkat atau membersihkan browser.', export: 'Unduh cadangan', import: 'Pulihkan dari file', confirm: 'Ini akan mengganti progres yang ada di browser ini. Lanjut?', imported: 'Progres sudah dipulihkan.', badFile: 'File ini bukan cadangan dari sini.',
  },
  notFound: { title: 'Halamannya *nggak ada.*', text: 'Mungkin linknya sudah berubah.', cta: 'Ke beranda' },
};
