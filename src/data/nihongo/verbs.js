// Verbs for the conjugation drill: [written, kind, Indonesian, English].
const V = [
  ['{書|か}く', 'u', 'menulis', 'write'], ['{行|い}く', 'u', 'pergi', 'go'], ['{聞|き}く', 'u', 'mendengar, bertanya', 'listen, ask'], ['{働|はたら}く', 'u', 'bekerja', 'work'],
  ['{泳|およ}ぐ', 'u', 'berenang', 'swim'], ['{急|いそ}ぐ', 'u', 'buru-buru', 'hurry'], ['{話|はな}す', 'u', 'berbicara', 'speak'], ['{直|なお}す', 'u', 'memperbaiki', 'repair'],
  ['{待|ま}つ', 'u', 'menunggu', 'wait'], ['{持|も}つ', 'u', 'memegang, punya', 'hold, have'], ['{死|し}ぬ', 'u', 'mati', 'die'], ['{遊|あそ}ぶ', 'u', 'bermain', 'play'], ['{選|えら}ぶ', 'u', 'memilih', 'choose'],
  ['{読|よ}む', 'u', 'membaca', 'read'], ['{飲|の}む', 'u', 'minum', 'drink'], ['{買|か}う', 'u', 'membeli', 'buy'], ['{使|つか}う', 'u', 'memakai', 'use'], ['{会|あ}う', 'u', 'bertemu', 'meet'],
  ['{乗|の}る', 'u', 'naik (kendaraan)', 'ride'], ['{帰|かえ}る', 'u', 'pulang', 'go home'], ['{入|はい}る', 'u', 'masuk', 'enter'], ['{走|はし}る', 'u', 'berlari', 'run'], ['{切|き}る', 'u', 'memotong', 'cut'], ['{知|し}る', 'u', 'mengetahui', 'get to know'],
  ['{食|た}べる', 'ru', 'makan', 'eat'], ['{見|み}る', 'ru', 'melihat', 'see'], ['{起|お}きる', 'ru', 'bangun', 'get up'], ['{寝|ね}る', 'ru', 'tidur', 'sleep'], ['{教|おし}える', 'ru', 'mengajar, memberi tahu', 'teach, tell'], ['{着|き}る', 'ru', 'mengenakan', 'put on'], ['{考|かんが}える', 'ru', 'memikirkan', 'think over'], ['{調|しら}べる', 'ru', 'menyelidiki', 'look up'],
  ['する', 'suru', 'melakukan', 'do'], ['{勉強|べんきょう}する', 'suru', 'belajar', 'study'], ['{計算|けいさん}する', 'suru', 'menghitung', 'calculate'], ['{来|く}る', 'kuru', 'datang', 'come'],
];
export const VERBS = V.map(([jp, kind, id, en]) => ({ jp, kind, meaning: { id, en } }));
