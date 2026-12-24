// Pemula and N5: what the first lessons in lessons.js leave out.
import { lesson } from './dsl.js';

export const PEMULA = [
  lesson('tulisan', ['Tiga aksara dan cara bacanya', 'Three scripts and how to read them'],
    ['Hiragana, katakana, kanji, dan empat aturan bunyi yang sering bikin salah.', 'Hiragana, katakana, kanji, and the four sound rules people trip over.'], `
# Tiga aksara, tiga tugas | Three scripts, three jobs
. Satu kalimat Jepang biasanya memakai ketiganya sekaligus. **Kanji** membawa arti, **hiragana** membawa tata bahasa, **katakana** untuk kata serapan dan nama asing. | One Japanese sentence usually mixes all three. **Kanji** carries meaning, **hiragana** carries grammar, and **katakana** is for loanwords and foreign names.
@ {私|わたし}はコーヒーを{飲|の}みます | kanji + hiragana + katakana | Saya minum kopi | I drink coffee
> Kanji-nya {私|わたし} dan {飲|の}. Hiraganya は, を, dan みます. Katakananya コーヒー. Pergantian aksara ini yang menggantikan spasi. | The kanji are {私|わたし} and {飲|の}. The hiragana are は, を and みます. The katakana is コーヒー. These switches do the job that spaces do in English.
- テレビを{見|み}ます | Saya menonton TV | I watch TV
- {名前|なまえ}はアニです | Nama saya Ani | My name is Ani
. Hafalkan hiragana dulu (46 huruf), lalu katakana. Pakai tabel dan latihannya di menu Kana. Mulai N5, contoh baru di sini nggak lagi memakai romaji. | Learn hiragana first (46 characters), then katakana. Use the chart and drill on the Kana page. From N5 on, new examples here no longer show romaji.
# Empat aturan bunyi | Four sound rules
@ Bunyi panjang | ああ・いい・うう・えい・おう・ー | vokal ditahan dua ketuk | a vowel held for two beats
> Panjang pendek mengubah arti. おう dibaca "oo", えい dibaca "ee". Di katakana pakai garis ー. | Length changes meaning. おう sounds like a long o, えい like a long e. Katakana uses the bar ー.
- おばさん / おばあさん | bibi / nenek | aunt / grandmother
- ビル / ビール | gedung / bir | building / beer
@ っ kecil | っ + konsonan | tahan satu ketuk sebelum konsonan | hold one beat before the consonant
> っ bukan bunyi "tsu", tapi jeda sepanjang satu ketuk. | This っ is not "tsu". It is a pause one beat long.
- {来|き}て / {切|き}って | datanglah / potonglah | come / cut
- {学校|がっこう} | sekolah | school
@ ゃ・ゅ・ょ kecil | き + ゃ → きゃ | dua huruf, satu ketuk | two characters, one beat
> Ukurannya penting: ひやく tiga ketuk, ひゃく dua ketuk. | Size matters: ひやく has three beats, ひゃく has two.
- {病院|びょういん} / {美容院|びよういん} | rumah sakit / salon | hospital / hair salon
@ ん | satu ketuk penuh | "n" yang berdiri sendiri | an "n" that stands alone
> ん selalu satu ketuk sendiri. Sebelum vokal jangan disambung: きんえん itu ki-n-e-n, bukan "kinen". | ん always takes its own beat. Do not run it into a vowel: きんえん is ki-n-e-n, not "kinen".
- {禁煙|きんえん} / {記念|きねん} | dilarang merokok / kenangan | no smoking / commemoration
# Kanji dan furigana | Kanji and furigana
. Satu kanji bisa punya beberapa bacaan. **Kun'yomi** itu bacaan asli Jepang, biasanya saat kanji berdiri sendiri atau diikuti hiragana. **On'yomi** itu bacaan dari bahasa Tionghoa, biasanya saat kanji bergabung. | One kanji can have several readings. **Kun'yomi** is the native reading, usually when the kanji stands alone or is followed by hiragana. **On'yomi** came from Chinese, usually in compounds.
@ {水|みず} → {水曜日|すいようび} | kun → on | air → hari Rabu | water → Wednesday
> Jangan hafal bacaan kanji satu per satu. Hafal **kata**-nya, bacaannya ikut. | Do not memorise readings one kanji at a time. Learn **words** and the readings come along.
- {新|あたら}しい / {新聞|しんぶん} | baru / koran | new / newspaper
- {食|た}べる / {食堂|しょくどう} | makan / kantin | to eat / canteen
? おばさん dan おばあさん dibedakan oleh... | What separates おばさん from おばあさん? | nada / *panjang vokal / huruf kapital | Vokal あ yang ditahan dua ketuk mengubah bibi jadi nenek. | Holding the あ for two beats turns an aunt into a grandmother.
? Tulisan yang benar untuk "sekolah"? | Which spelling is "school"? | がこう / *がっこう / がつこう | Ada jeda satu ketuk sebelum k, ditulis っ kecil. | There is a one-beat pause before the k, written with a small っ.
? Kata "komputer" biasanya ditulis dengan... | The word for "computer" is normally written in... | hiragana / *katakana / kanji | Kata serapan ditulis dengan katakana: コンピューター. | Loanwords take katakana: コンピューター.
? Berapa ketuk ひゃく? | How many beats in ひゃく? | 1 / *2 / 3 | ひゃ satu ketuk, く satu ketuk. | ひゃ is one beat and く is one beat.
`),
  lesson('salam', ['Salam dan ungkapan tetap', 'Greetings and set phrases'],
    ['Yang diucapkan setiap hari, dan kapan persisnya.', 'What people say every day, and exactly when.'], `
# Bertemu dan berpisah | Meeting and parting
@ おはようございます | pagi | selamat pagi | good morning
> Ke teman cukup おはよう. Di tempat kerja, ini dipakai saat pertama bertemu, bahkan kalau sudah siang. | To friends, おはよう is enough. At work it is used the first time you meet that day, even past noon.
- {先生|せんせい}、おはようございます | Selamat pagi, Bu Guru | Good morning, teacher
@ こんにちは・こんばんは | siang ・ malam | selamat siang ・ selamat malam | hello ・ good evening
> Huruf terakhirnya は, bukan わ, karena asalnya partikel topik: "adapun hari ini...". Nggak dipakai ke keluarga sendiri. | The last letter is は, not わ, because it began as the topic particle: "as for today...". Not used with your own family.
- こんにちは、お{元気|げんき}ですか | Halo, apa kabar? | Hello, how are you?
@ {失礼|しつれい}します | masuk / pamit | permisi | excuse me
> Dipakai saat masuk ruangan, lewat di depan orang, menutup telepon, dan pulang duluan. さようなら terdengar seperti perpisahan lama. | Used when entering a room, passing in front of someone, ending a call and leaving first. さようなら sounds like a long goodbye.
- お{先|さき}に{失礼|しつれい}します | Saya pulang duluan | I am leaving before you
- じゃ、また{明日|あした} | Sampai besok | See you tomorrow
# Terima kasih dan maaf | Thanks and apologies
@ ありがとうございます | sedang ・ akan diterima | terima kasih | thank you
> Kalau bantuannya sudah selesai, pakai bentuk lampau ありがとうございました. | When the help is already complete, use the past form ありがとうございました.
- {手伝|てつだ}ってくれて、ありがとうございました | Terima kasih sudah membantu | Thank you for helping
@ すみません | maaf ・ permisi ・ terima kasih | tiga arti dalam satu kata | three meanings in one word
> Bisa untuk minta maaf ringan, memanggil pelayan, dan berterima kasih karena sudah merepotkan. Untuk kesalahan serius: {申|もう}し{訳|わけ}ありません. ごめん cuma untuk orang dekat. | Works for a light apology, calling a waiter, and thanking someone for the trouble. For something serious: {申|もう}し{訳|わけ}ありません. ごめん is for people you are close to.
- すみません、{注文|ちゅうもん}をお{願|ねが}いします | Permisi, saya mau pesan | Excuse me, I would like to order
@ どうぞ・どうも | mempersilakan ・ menguatkan | silakan ・ makasih | go ahead ・ thanks
- こちらへどうぞ | Silakan ke sini | This way, please
# Di rumah dan saat makan | At home and at meals
@ いただきます・ごちそうさまでした | sebelum ・ sesudah makan | (sebelum makan) ・ (sesudah makan) | (before eating) ・ (after eating)
> Diucapkan juga saat makan sendirian. Ke penjual makanan waktu keluar: ごちそうさまでした. | Said even when eating alone. Say ごちそうさまでした to the staff as you leave a restaurant.
- おいしかったです。ごちそうさまでした | Enak sekali. Terima kasih makanannya | It was delicious. Thank you for the meal
@ {行|い}ってきます・ただいま | pergi ・ pulang | aku berangkat ・ aku pulang | I'm off ・ I'm home
> Jawabannya {行|い}ってらっしゃい dan おかえり(なさい). | The replies are {行|い}ってらっしゃい and おかえり(なさい).
- 「ただいま」「おかえり」 | "Aku pulang." "Selamat datang." | "I'm home." "Welcome back."
# Memperkenalkan diri | Introducing yourself
@ はじめまして。〜です。よろしくお{願|ねが}いします | tiga langkah tetap | salam, nama, mohon bantuannya | greeting, name, "please treat me well"
> Jangan pakai さん untuk nama sendiri. よろしくお{願|ねが}いします juga menutup email dan permintaan tolong. | Never put さん on your own name. よろしくお{願|ねが}いします also closes emails and requests.
- はじめまして。アニです。インドネシアから{来|き}ました。よろしくお{願|ねが}いします | Perkenalkan, saya Ani dari Indonesia. Mohon bantuannya | Nice to meet you. I am Ani, from Indonesia. I look forward to knowing you
? Temanmu sudah selesai membantu pindahan. Kamu bilang... | A friend has finished helping you move. You say... | いただきます / *ありがとうございました / どうぞ | Bantuannya sudah selesai, jadi bentuk lampau. | The help is complete, so the past form.
? Pulang kantor lebih dulu dari rekan kerja: | Leaving the office before your colleagues: | *お{先|さき}に{失礼|しつれい}します / さようなら / ごめんなさい | Secara harfiah "saya permisi mendahului". | Literally "excuse me for going ahead".
? Jawaban untuk ただいま? | The reply to ただいま? | {行|い}ってきます / *おかえり / こんにちは | おかえり dari kata {帰|かえ}る, pulang. | おかえり comes from {帰|かえ}る, to return.
? Huruf terakhir "konnichiwa" ditulis... | The last letter of "konnichiwa" is written... | わ / *は / あ | Itu partikel topik は. | It is the topic particle は.
`),
];

export const N5 = [
  lesson('partikel-n5', ['Partikel N5 yang belum kebagian', 'The remaining N5 particles'],
    ['Batas, daftar, jumlah, alat, dan akhiran kalimat.', 'Limits, lists, amounts, means, and sentence endings.'], `
# に, で, へ, dan と lebih lengkap | に, で, へ and と in full
@ 〜に〜{回|かい} | waktu + に + jumlah | sekian kali per... | so many times per...
- {一週間|いっしゅうかん}に{三回|さんかい}{走|はし}ります | Aku lari tiga kali seminggu | I run three times a week
@ 〜に{行|い}く・{来|く}る | V-ます(tanpa ます) / N + に | pergi / datang untuk melakukan | go / come to do
> Hanya untuk kata kerja berpindah tempat. Tujuan yang besar atau jangka panjang memakai ために (N4). | Only with verbs of movement. Larger or long-term aims use ために (N4).
- {映画|えいが}を{見|み}に{行|い}きます | Aku pergi nonton film | I am going to see a film
- {日本|にほん}へ{勉強|べんきょう}に{来|き}ました | Aku datang ke Jepang untuk belajar | I came to Japan to study
@ で | N + で | alat, bahan, sebab, batas | means, material, cause, limit
> Satu ide: "dengan syarat itu". Karena itu で juga menandai sebab ({病気|びょうき}で) dan jumlah total ({三|みっ}つで). | One idea: "under that condition". So で also marks a cause ({病気|びょうき}で) and a total ({三|みっ}つで).
- {病気|びょうき}で{学校|がっこう}を{休|やす}みました | Aku nggak masuk sekolah karena sakit | I missed school because of illness
- {三|みっ}つで{五百円|ごひゃくえん}です | Tiga buah 500 yen | Three for 500 yen
- {世界|せかい}で{一番|いちばん}{高|たか}い{山|やま} | gunung tertinggi di dunia | the highest mountain in the world
@ へ | tempat + へ | ke arah | toward
> Dibaca "e". Hampir selalu bisa diganti に, tapi へ menekankan arah, に titik tujuannya. | Read "e". に nearly always works too, but へ stresses direction while に stresses the end point.
- {北|きた}へ{行|い}きます | Aku pergi ke utara | I am heading north
# Daftar dan batas | Lists and limits
@ 〜や〜など | N や N (など) | antara lain | such as, among others
> と menyebut semuanya. や memberi contoh dan menyiratkan masih ada lagi. | と names everything. や gives examples and implies there is more.
- かばんの{中|なか}に{本|ほん}やノートなどがあります | Di dalam tas ada buku, catatan, dan lain-lain | There are books, notebooks and so on in the bag
@ 〜から〜まで | N から N まで | dari... sampai... | from... to...
- {九時|くじ}から{五時|ごじ}まで{働|はたら}きます | Aku bekerja dari jam 9 sampai jam 5 | I work from nine to five
@ だけ | N / kalimat biasa + だけ | hanya (netral) | only (neutral)
- {一|ひと}つだけください | Minta satu saja | Just one, please
@ しか〜ない | N + しか + negatif | cuma (terasa kurang) | only (and that feels like too little)
> だけ menyebut fakta. しか mengeluh, dan kata kerjanya **wajib** negatif. | だけ states a fact. しか complains, and its verb **must** be negative.
- {千円|せんえん}しかありません | Uangku cuma 1.000 yen | I have only 1,000 yen
@ も | jumlah + も | sampai sebanyak itu | as much as that
> Setelah angka, も berarti "banyak sekali". Kebalikan しか. | After a number, も means "that many!". The opposite of しか.
- {十時間|じゅうじかん}も{寝|ね}ました | Aku tidur sampai sepuluh jam | I slept for ten whole hours
@ くらい・ごろ | jumlah + くらい ・ titik waktu + ごろ | kira-kira | about
> くらい untuk lama dan jumlah, ごろ untuk jam dan tanggal. | くらい goes with durations and amounts, ごろ with points in time.
- {駅|えき}まで{十分|じゅっぷん}くらいかかります | Sampai stasiun kira-kira 10 menit | It takes about ten minutes to the station
- {七時|しちじ}ごろ{起|お}きます | Aku bangun sekitar jam 7 | I get up around seven
# Akhir kalimat dan pengganti kata benda | Sentence endings and stand-in nouns
@ ね・よ | kalimat + ね / よ | kan? ・ lho | right? ・ you know
> ね untuk hal yang kalian sama-sama tahu, よ untuk memberi tahu hal baru. | ね is for what you both know, よ for telling something new.
- {今日|きょう}は{暑|あつ}いですね | Panas ya hari ini | Hot today, isn't it
- この{店|みせ}はおいしいですよ | Toko ini enak, lho | This place is good, you know
@ 〜の | A い / A な + の | yang... | the... one
- {赤|あか}いのをください | Minta yang merah | The red one, please
@ か〜か | N か N | atau | or
- {土曜日|どようび}か{日曜日|にちようび}に{会|あ}いましょう | Ayo ketemu Sabtu atau Minggu | Let's meet on Saturday or Sunday
? {財布|さいふ}に{百円|ひゃくえん}___ありません。 | {財布|さいふ}に{百円|ひゃくえん}___ありません。 | だけ / *しか / も | Kata kerjanya negatif dan maksudnya "cuma". | The verb is negative and the sense is "nothing but".
? {友達|ともだち}に{会|あ}い___{行|い}きます。 | {友達|ともだち}に{会|あ}い___{行|い}きます。 | を / で / *に | Tujuan berpindah: akar ます + に. | Purpose of movement: ます stem + に.
? {風邪|かぜ}___{会社|かいしゃ}を{休|やす}みました。 | {風邪|かぜ}___{会社|かいしゃ}を{休|やす}みました。 | に / *で / を | で menandai sebab. | で marks the cause.
? {三時|さんじ}___{来|き}てください (sekitar) | {三時|さんじ}___{来|き}てください (around) | *ごろ / {間|かん} / しか | Titik waktu memakai ごろ. | Points in time take ごろ.
? "Beli roti, susu, dan sebagainya" | "I bought bread, milk and so on" | パンと{牛乳|ぎゅうにゅう} / *パンや{牛乳|ぎゅうにゅう}など / パンか{牛乳|ぎゅうにゅう} | や〜など memberi contoh. | や〜など lists examples.
`),
  lesson('waktu-hitung', ['Tanggal, lama waktu, dan kata bantu bilangan', 'Dates, durations and counters'],
    ['Bacaan yang nggak beraturan, dan urutan kejadian.', 'The irregular readings, and the order of events.'], `
# Tanggal | Dates
. Bulan gampang: angka + {月|がつ}. Tapi 4 {月|がつ} = しがつ, 7 {月|がつ} = しちがつ, 9 {月|がつ} = くがつ. Tanggal 1 sampai 10 memakai bacaan asli Jepang, harus dihafal. | Months are easy: number + {月|がつ}. But April is しがつ, July is しちがつ, September is くがつ. The 1st to the 10th use native readings and must be memorised.
@ {一日|ついたち}・{二日|ふつか}・{三日|みっか}・{四日|よっか}・{五日|いつか} | 1 – 5 | tanggal 1 sampai 5 | 1st to 5th
@ {六日|むいか}・{七日|なのか}・{八日|ようか}・{九日|ここのか}・{十日|とおか} | 6 – 10 | tanggal 6 sampai 10 | 6th to 10th
> Setelah itu angka + {日|にち}, kecuali 14 {十四日|じゅうよっか}, 20 {二十日|はつか}, 24 {二十四日|にじゅうよっか}. Bentuk yang sama dipakai untuk lama hari, kecuali satu hari: {一日|いちにち}. | After that it is number + {日|にち}, except 14 {十四日|じゅうよっか}, 20 {二十日|はつか} and 24 {二十四日|にじゅうよっか}. The same words count days, except one day: {一日|いちにち}.
- {誕生日|たんじょうび}は{四月|しがつ}{八日|ようか}です | Ulang tahunku 8 April | My birthday is April 8
- {京都|きょうと}に{三日|みっか}いました | Aku tiga hari di Kyoto | I was in Kyoto for three days
# Lama waktu | Durations
@ 〜{時間|じかん}・〜{週間|しゅうかん}・〜か{月|げつ}・〜{年|ねん} | angka + satuan | jam, minggu, bulan, tahun | hours, weeks, months, years
> Lama waktu nggak memakai に. Bandingkan {三時|さんじ}に (jam tiga) dan {三時間|さんじかん} (tiga jam). | Durations take no に. Compare {三時|さんじ}に (at three) with {三時間|さんじかん} (for three hours).
- {日本語|にほんご}を{六|ろっ}か{月|げつ}{勉強|べんきょう}しました | Aku belajar bahasa Jepang enam bulan | I studied Japanese for six months
# Kata bantu bilangan | Counters
. Bilangan harus diberi satuan sesuai bendanya. Bunyi berubah di 1, 3, 6, 8, dan 10. | Numbers need a counter that suits the thing counted. Sounds shift at 1, 3, 6, 8 and 10.
@ {人|にん} | {一人|ひとり}・{二人|ふたり}・{三人|さんにん}・{四人|よにん} | orang | people
- {家族|かぞく}は{五人|ごにん}です | Keluargaku lima orang | There are five of us in my family
@ {本|ほん} | {一本|いっぽん}・{三本|さんぼん}・{六本|ろっぽん} | benda panjang: botol, pensil | long things: bottles, pencils
- ビールを{二本|にほん}ください | Minta bir dua botol | Two bottles of beer, please
@ {枚|まい} | {一枚|いちまい}・{二枚|にまい} | benda tipis: tiket, kertas, baju | flat things: tickets, paper, shirts
- {切符|きっぷ}を{三枚|さんまい}{買|か}いました | Aku beli tiga tiket | I bought three tickets
@ {冊|さつ}・{台|だい}・{匹|ひき}・{杯|はい}・{階|かい} | {一冊|いっさつ}・{一台|いちだい}・{一匹|いっぴき}・{一杯|いっぱい}・{三階|さんがい} | buku ・ mesin ・ hewan kecil ・ gelas ・ lantai | books ・ machines ・ small animals ・ cups ・ floors
- {猫|ねこ}が{三匹|さんびき}います | Ada tiga ekor kucing | There are three cats
- {水|みず}を{一杯|いっぱい}{飲|の}みました | Aku minum segelas air | I drank a glass of water
> Letak bilangan: setelah partikel, tanpa partikel sendiri. りんごを{三|みっ}つ, bukan {三|みっ}つりんごを. | Position: after the particle, with no particle of its own. りんごを{三|みっ}つ, not {三|みっ}つりんごを.
# Urutan kejadian | Order of events
@ 〜{前|まえ}に | V-る / N の / lama waktu + {前|まえ}に | sebelum | before, ago
> Kata kerjanya selalu bentuk kamus, walau kejadiannya lampau. | The verb is always the dictionary form, even about the past.
- {寝|ね}る{前|まえ}に{歯|は}を{磨|みが}きます | Aku sikat gigi sebelum tidur | I brush my teeth before bed
- {二年前|にねんまえ}に{日本|にほん}へ{来|き}ました | Aku datang ke Jepang dua tahun lalu | I came to Japan two years ago
@ 〜{後|あと}で | V-た / N の + {後|あと}で | setelah | after
- {仕事|しごと}の{後|あと}で{飲|の}みに{行|い}きませんか | Setelah kerja, mau pergi minum? | Shall we go for a drink after work?
@ 〜てから | V-て + から | setelah (langsung berurutan) | after, and then
- {手|て}を{洗|あら}ってから{食|た}べてください | Cuci tangan dulu, baru makan | Wash your hands and then eat
@ 〜{時|とき} | V biasa / A い / A な / N の + {時|とき} | saat | when
- {子供|こども}の{時|とき}、{大阪|おおさか}に{住|す}んでいました | Waktu kecil aku tinggal di Osaka | When I was a child I lived in Osaka
@ もう・まだ | もう〜ました ・ まだ〜ていません | sudah ・ belum | already ・ not yet
> Jawaban "belum" memakai ていません, bukan ませんでした. | "Not yet" is ていません, not ませんでした.
- 「もう{食|た}べましたか」「いいえ、まだ{食|た}べていません」 | "Sudah makan?" "Belum." | "Have you eaten?" "Not yet."
? Tanggal 20 dibaca... | The 20th is read... | にじゅうにち / *はつか / ふつか | はつか dua puluh, ふつか dua. | はつか is the 20th, ふつか the 2nd.
? {寝|ね}___{前|まえ}に、{本|ほん}を{読|よ}みました。 | {寝|ね}___{前|まえ}に、{本|ほん}を{読|よ}みました。 | た / *る / て | {前|まえ}に selalu diikuti bentuk kamus. | {前|まえ}に always follows the dictionary form.
? Tiga batang pensil: {鉛筆|えんぴつ}を... | Three pencils: {鉛筆|えんぴつ}を... | {三本|さんほん} / {三本|さんぽん} / *{三本|さんぼん} | Setelah さん, h jadi b: さんぼん. | After さん, h becomes b: さんぼん.
? 「{宿題|しゅくだい}は{終|お}わりましたか」「いいえ、まだ___」 | 「{宿題|しゅくだい}は{終|お}わりましたか」「いいえ、まだ___」 | {終|お}わりませんでした / *{終|お}わっていません / {終|お}わりました | Belum = まだ〜ていません. | Not yet = まだ〜ていません.
? {昨日|きのう}、{三|さん}___{勉強|べんきょう}しました。(3 jam) | {昨日|きのう}、{三|さん}___{勉強|べんきょう}しました。(3 hours) | {時|じ} / {時|じ}に / *{時間|じかん} | Lama waktu memakai {時間|じかん} tanpa に. | A duration takes {時間|じかん} with no に.
`),
  lesson('kata-tanya', ['Kata tanya, dan yang lahir darinya', 'Question words and what grows from them'],
    ['Siapa, kapan, kenapa, plus seseorang, nggak ada, dan siapa pun.', 'Who, when, why, plus someone, no one and anyone.'], `
# Kata tanya | Question words
@ {誰|だれ}・いつ・どこ・{何|なに} | + か | siapa ・ kapan ・ di mana ・ apa | who ・ when ・ where ・ what
> いつ nggak memakai に. {何|なに} dibaca なん sebelum です, の, dan kata bantu bilangan. Kata tanya sebagai subjek selalu が, nggak pernah は. | いつ takes no に. {何|なに} is read なん before です, の and counters. A question word as the subject always takes が, never は.
- {誰|だれ}が{来|き}ましたか | Siapa yang datang? | Who came?
- いつ{日本|にほん}へ{行|い}きますか | Kapan kamu ke Jepang? | When are you going to Japan?
@ どちら・どれ | dua pilihan ・ tiga atau lebih | yang mana | which one
> どちら juga bentuk sopan dari どこ. | どちら is also the polite form of どこ.
- コーヒーと{紅茶|こうちゃ}と、どちらがいいですか | Mau kopi atau teh? | Coffee or tea, which would you like?
@ どう・どんな・どうやって | bagaimana ・ yang seperti apa + N ・ dengan cara apa | keadaan, jenis, cara | state, kind, method
- {日本|にほん}の{生活|せいかつ}はどうですか | Bagaimana kehidupan di Jepang? | How is life in Japan?
- どんな{音楽|おんがく}が{好|す}きですか | Suka musik seperti apa? | What kind of music do you like?
- {駅|えき}までどうやって{行|い}きますか | Ke stasiun naik apa? | How do you get to the station?
@ どうして・なぜ | + か → 〜から(です) | kenapa | why
> どうして untuk percakapan, なぜ lebih resmi. Jawabannya diakhiri から. | どうして is conversational, なぜ more formal. The answer ends in から.
- 「どうして{休|やす}みましたか」「{頭|あたま}が{痛|いた}かったからです」 | "Kenapa nggak masuk?" "Karena sakit kepala." | "Why were you absent?" "Because I had a headache."
@ いくら・いくつ・どのくらい | harga ・ jumlah / umur ・ lama atau jarak | berapa | how much, many, long
- ここから{空港|くうこう}までどのくらいかかりますか | Dari sini ke bandara berapa lama? | How long does it take from here to the airport?
# Kata tanya + か, も, でも | Question word + か, も, でも
. Satu tabel, tiga partikel: か membuat "sesuatu yang belum pasti", も + negatif membuat "nggak satu pun", でも membuat "yang mana pun boleh". | One table, three particles: か makes an unknown "some-", も + negative makes "no-", でも makes "any- at all".
@ 〜か | {誰|だれ}か・{何|なに}か・どこか・いつか | seseorang, sesuatu, suatu tempat, suatu hari | someone, something, somewhere, someday
- {何|なに}か{飲|の}みませんか | Mau minum sesuatu? | Would you like something to drink?
- いつか{富士山|ふじさん}に{登|のぼ}りたいです | Suatu hari aku mau mendaki Gunung Fuji | I want to climb Mount Fuji someday
@ 〜も + negatif | {誰|だれ}も・{何|なに}も・どこ(へ)も | nggak ada siapa pun, apa pun, ke mana pun | no one, nothing, nowhere
- {部屋|へや}に{誰|だれ}もいません | Di kamar nggak ada siapa-siapa | There is no one in the room
- {週末|しゅうまつ}はどこへも{行|い}きませんでした | Akhir pekan aku nggak ke mana-mana | I went nowhere at the weekend
@ 〜でも | {誰|だれ}でも・{何|なん}でも・いつでも・どこでも | siapa pun, apa pun, kapan pun, di mana pun | anyone, anything, any time, anywhere
- これは{誰|だれ}でもできます | Ini siapa pun bisa | Anyone can do this
- いつでも{電話|でんわ}してください | Telepon kapan pun boleh | Call me any time
# Menawarkan dan memastikan | Offering and confirming
@ 〜ましょうか | V-ます → ましょうか | mau kubantu...? | shall I...?
- {荷物|にもつ}を{持|も}ちましょうか | Mau kubawakan barangnya? | Shall I carry your bags?
@ 〜でしょう(か) | kalimat biasa + でしょう | mungkin ・ kan? | probably ・ right?
> Nada turun: dugaan (seperti ramalan cuaca). Nada naik: minta persetujuan. | Falling tone: a guess, as in weather forecasts. Rising tone: asking for agreement.
- {明日|あした}は{雨|あめ}が{降|ふ}るでしょう | Besok mungkin hujan | It will probably rain tomorrow
? ___が{窓|まど}を{開|あ}けましたか。 | ___が{窓|まど}を{開|あ}けましたか。 | *{誰|だれ} / {誰|だれ}は / {誰|だれ}か | Kata tanya sebagai subjek + が. | A question word as subject + が.
? お{腹|なか}がいっぱいで、___{食|た}べたくないです。 | お{腹|なか}がいっぱいで、___{食|た}べたくないです。 | {何|なに}か / *{何|なに}も / {何|なん}でも | Kalimatnya negatif: nggak mau makan apa pun. | The sentence is negative: nothing at all.
? 「{何時|なんじ}がいいですか」「___いいですよ」 | 「{何時|なんじ}がいいですか」「___いいですよ」 | いつか / いつも / *いつでも | Kapan pun boleh = いつでも. | Any time is fine = いつでも.
? りんごとみかんと、___が{好|す}きですか。 | りんごとみかんと、___が{好|す}きですか。 | どれ / *どちら / どんな | Dua pilihan memakai どちら. | Two options take どちら.
`),
  lesson('aturan-pengalaman', ['Boleh, harus, pernah, dan rencana', 'May, must, have done, and plans'],
    ['Pola yang dibangun dari bentuk ない, た, dan kamus.', 'Patterns built from the ない, た and dictionary forms.'], `
# Dari bentuk ない | From the ない form
. Bentuk ない: grup 2 {食|た}べ**ない**, grup 1 {行|い}**かない** (bunyi u jadi a), {買|か}う → {買|か}**わない**, する → **しない**, {来|く}る → {来|こ}**ない**, ある → **ない**. | The ない form: group 2 {食|た}べ**ない**, group 1 {行|い}**かない** (final u becomes a), {買|か}う → {買|か}**わない**, する → **しない**, {来|く}る → {来|こ}**ない**, ある → **ない**.
@ 〜ないでください | V-ない + でください | tolong jangan | please don't
- ここで{写真|しゃしん}を{撮|と}らないでください | Tolong jangan memotret di sini | Please do not take photos here
@ 〜なければなりません・〜なくてはいけません | V-ない → なければ / なくては | harus | must
> Harfiahnya "kalau nggak, nggak bisa jadi". Di percakapan memendek: 〜なきゃ, 〜なくちゃ. | Literally "if not, it will not do". Contracts in speech: 〜なきゃ, 〜なくちゃ.
- {薬|くすり}を{飲|の}まなければなりません | Aku harus minum obat | I have to take medicine
- もう{帰|かえ}らなくちゃ | Aku harus pulang sekarang | I have to go home now
@ 〜なくてもいいです | V-ない → なくてもいい | nggak harus | don't have to
> Kebalikan dari harus, bukan dari boleh. "Nggak boleh" itu 〜てはいけません. | The opposite of must, not of may. "Must not" is 〜てはいけません.
- {明日|あした}は{来|こ}なくてもいいです | Besok nggak datang juga nggak apa-apa | You don't have to come tomorrow
# Dari bentuk た | From the た form
. Bentuk た dibuat persis seperti bentuk て: ganti て jadi た, で jadi だ. | The た form is made exactly like the て form: swap て for た and で for だ.
@ 〜たことがあります | V-た + ことがある | pernah | have done before
> Untuk pengalaman, bukan kejadian dengan waktu yang jelas. "Kemarin" cukup 〜ました. | For experience, not for an event at a stated time. With "yesterday" just use 〜ました.
- {寿司|すし}を{食|た}べたことがありますか | Pernah makan sushi? | Have you ever eaten sushi?
- {一度|いちど}も{行|い}ったことがありません | Aku belum pernah sekali pun ke sana | I have never once been there
@ 〜たほうがいいです | V-た / V-ない + ほうがいい | sebaiknya | you had better
> Nasihat yang cukup kuat. Positifnya bentuk た, negatifnya bentuk ない (bukan なかった). | Fairly strong advice. The positive uses た, the negative uses ない (not なかった).
- {早|はや}く{寝|ね}たほうがいいですよ | Sebaiknya kamu tidur cepat | You had better go to bed early
- お{酒|さけ}を{飲|の}まないほうがいいです | Sebaiknya jangan minum alkohol | You had better not drink
@ 〜たり〜たりします | V-たり V-たりする | kadang... kadang..., antara lain | do things like... and...
- {休|やす}みの{日|ひ}は{本|ほん}を{読|よ}んだり{散歩|さんぽ}したりします | Hari libur aku baca buku, jalan-jalan, dan semacamnya | On days off I read, take walks and so on
# Dari bentuk kamus | From the dictionary form
@ 〜ことができます | V-る こと / N + ができる | bisa | can, be able to
> Lebih resmi dari bentuk potensial (N4). | More formal than the potential form (N4).
- {漢字|かんじ}を{読|よ}むことができます | Aku bisa membaca kanji | I can read kanji
@ 〜つもりです | V-る / V-ない + つもり | berniat | intend to
> Ke atasan jangan tanya つもりですか, kesannya menantang. | Do not ask a superior つもりですか; it sounds like a challenge.
- {来年|らいねん}{留学|りゅうがく}するつもりです | Tahun depan aku berniat kuliah di luar negeri | I intend to study abroad next year
@ 〜のが{好|す}き・{上手|じょうず}・{下手|へた} | V-る + のが | suka, pandai, nggak pandai melakukan | like, good at, bad at doing
> {上手|じょうず} jangan dipakai untuk diri sendiri. Bilang {得意|とくい}. | Do not say {上手|じょうず} about yourself. Say {得意|とくい}.
- {歌|うた}を{歌|うた}うのが{好|す}きです | Aku suka menyanyi | I like singing
? {日本|にほん}の{映画|えいが}を___ことがありますか。 | {日本|にほん}の{映画|えいが}を___ことがありますか。 | {見|み}る / *{見|み}た / {見|み}て | Pengalaman = bentuk た + ことがある. | Experience = た form + ことがある.
? {熱|ねつ}がありますから、お{風呂|ふろ}に___ほうがいいです。 | {熱|ねつ}がありますから、お{風呂|ふろ}に___ほうがいいです。 | {入|はい}った / *{入|はい}らない / {入|はい}らなかった | Nasihat negatif memakai ない. | Negative advice uses ない.
? "Nggak perlu bayar" | "You don't have to pay" | {払|はら}ってはいけません / {払|はら}わないでください / *{払|はら}わなくてもいいです | Nggak harus = なくてもいい. | Not obliged = なくてもいい.
? {明日|あした}テストですから、{今晩|こんばん}{勉強|べんきょう}し___。 | {明日|あした}テストですから、{今晩|こんばん}{勉強|べんきょう}し___。 | *なければなりません / たことがあります / なくてもいいです | Ada ujian, jadi harus. | There is a test, so it is a must.
? {買|か}う → bentuk ない | {買|か}う → ない form | {買|か}あない / *{買|か}わない / {買|か}ない | Kata kerja berakhiran う memakai わ. | Verbs ending in う take わ.
`),
  lesson('banding-perubahan', ['Membandingkan, menyambung, dan berubah', 'Comparing, joining and changing'],
    ['より, 一番, くて, なる, dan kata penghubung.', 'より, 一番, くて, なる and basic connectives.'], `
# Perbandingan | Comparison
@ A は B より〜 | N は N より + sifat | A lebih... daripada B | A is more... than B
- {電車|でんしゃ}はバスより{速|はや}いです | Kereta lebih cepat dari bus | Trains are faster than buses
@ B より A の{方|ほう}が〜 | N より N のほうが | A yang lebih... | A is the more... one
> Bahasa Jepang nggak punya bentuk "lebih" pada sifatnya. Yang menandai cuma partikel. | Japanese adjectives have no "-er" form. Only the particles mark the comparison.
- {肉|にく}より{魚|さかな}の{方|ほう}が{好|す}きです | Aku lebih suka ikan daripada daging | I like fish more than meat
@ A は B ほど〜ない | N は N ほど + negatif | A nggak se-... B | A is not as... as B
- {今日|きょう}は{昨日|きのう}ほど{寒|さむ}くないです | Hari ini nggak sedingin kemarin | Today is not as cold as yesterday
@ 〜の{中|なか}で〜が{一番|いちばん}〜 | kelompok + で + N が{一番|いちばん} | paling... di antara | the most... among
- {果物|くだもの}の{中|なか}でマンゴーが{一番|いちばん}{好|す}きです | Dari semua buah, aku paling suka mangga | Of all fruit I like mango best
# Menyambung sifat dan kalimat | Joining adjectives and sentences
@ 〜くて・〜で | A い → くて ・ A な / N → で | dan, sehingga | and, so
> Kalau yang kedua akibat dari yang pertama, artinya "karena". Dua sifat yang berlawanan jangan disambung begini, pakai けど. | When the second follows from the first, it means "because". Do not join opposites this way; use けど.
- この{部屋|へや}は{広|ひろ}くて{明|あか}るいです | Kamar ini luas dan terang | This room is spacious and bright
- うるさくて{寝|ね}られません | Berisik, jadi aku nggak bisa tidur | It is so noisy I can't sleep
@ が・けど | kalimat + が / けど | tapi | but
> Juga untuk membuka pembicaraan dengan halus: すみませんが... | Also softens an opening: すみませんが...
- {高|たか}いですが、おいしいです | Mahal, tapi enak | It is expensive but good
@ から・ので | biasa / sopan + から ・ biasa / な + ので | karena | because
> から menekankan alasan pembicara. ので lebih halus dan objektif, cocok untuk minta izin. | から stresses the speaker's reason. ので is softer and more objective, good for requests.
- {用事|ようじ}があるので、お{先|さき}に{失礼|しつれい}します | Karena ada urusan, saya permisi duluan | I have something to do, so I will excuse myself
@ そして・それから・でも・だから | di awal kalimat | dan ・ lalu ・ tapi ・ jadi | and ・ then ・ but ・ so
- {朝|あさ}ご{飯|はん}を{食|た}べました。それから{出|で}かけました | Aku sarapan. Lalu aku pergi | I had breakfast. Then I went out
# Berubah | Changing
@ 〜くなる・〜になる | A い → く ・ A な / N → に + なる | menjadi | become
- {暖|あたた}かくなりました | Sudah jadi hangat | It has become warm
- {医者|いしゃ}になりたいです | Aku mau jadi dokter | I want to become a doctor
@ 〜くする・〜にする | A い → く ・ A な / N → に + する | membuat jadi ・ memilih | make it... ・ decide on
> なる terjadi sendiri, する disengaja. Saat memesan: コーヒーにします. | なる happens by itself, する is deliberate. When ordering: コーヒーにします.
- {音|おと}を{小|ちい}さくしてください | Tolong kecilkan suaranya | Please turn the sound down
# Kata keterangan | Adverbs
@ とても・あまり・{全然|ぜんぜん} | とても + positif ・ あまり / {全然|ぜんぜん} + negatif | sangat ・ nggak begitu ・ sama sekali nggak | very ・ not very ・ not at all
- この{本|ほん}はあまり{面白|おもしろ}くないです | Buku ini nggak begitu menarik | This book is not very interesting
@ いつも・よく・{時々|ときどき}・たまに | 100% → 10% | selalu ・ sering ・ kadang ・ sesekali | always ・ often ・ sometimes ・ rarely
- {時々|ときどき}{一人|ひとり}で{映画|えいが}を{見|み}ます | Kadang aku nonton film sendirian | I sometimes watch films alone
? {東京|とうきょう}は{大阪|おおさか}___{人|ひと}が{多|おお}いです。 | {東京|とうきょう}は{大阪|おおさか}___{人|ひと}が{多|おお}いです。 | ほど / *より / の{方|ほう} | A は B より: lebih daripada B. | A は B より: more than B.
? {日本語|にほんご}が{上手|じょうず}___なりました。 | {日本語|にほんご}が{上手|じょうず}___なりました。 | く / *に / で | {上手|じょうず} sifat な: に なる. | {上手|じょうず} is a な adjective: に なる.
? この{店|みせ}は{安|やす}___おいしいです。 | この{店|みせ}は{安|やす}___おいしいです。 | い / *くて / で | Sifat い disambung dengan くて. | い adjectives join with くて.
? このテストは{前|まえ}のテスト___{難|むずか}しくなかったです。 | このテストは{前|まえ}のテスト___{難|むずか}しくなかったです。 | *ほど / より{方|ほう} / だけ | B ほど + negatif: nggak se-... B. | B ほど + negative: not as... as B.
? お{酒|さけ}は___{飲|の}みません。 | お{酒|さけ}は___{飲|の}みません。 | とても / よく / *あまり | あまり berpasangan dengan negatif. | あまり pairs with a negative.
`),
  lesson('baca-n5', ['Membaca: tingkat N5', 'Reading: N5 level'],
    ['Buku harian, pesan, dan pengumuman pendek.', 'A diary entry, a message and a short notice.'], `
# Bacaan 1: hari Minggu | Reading 1: Sunday
~ {昨日|きのう}は{日曜日|にちようび}でした。{朝|あさ}は{十時|じゅうじ}まで{寝|ね}ました。{午後|ごご}、{友達|ともだち}と{新宿|しんじゅく}で{映画|えいが}を{見|み}ました。{映画|えいが}は{少|すこ}し{長|なが}かったですが、とてもおもしろかったです。 | Kemarin hari Minggu. Paginya aku tidur sampai jam 10. Siangnya aku nonton film dengan teman di Shinjuku. Filmnya agak panjang, tapi seru sekali. | Yesterday was Sunday. In the morning I slept until ten. In the afternoon I saw a film with a friend in Shinjuku. It was a little long but very interesting.
~ それから、{駅|えき}の{近|ちか}くのレストランでご{飯|はん}を{食|た}べました。{人|ひと}が{多|おお}くて、{三十分|さんじゅっぷん}ぐらい{待|ま}ちました。{夜|よる}は{宿題|しゅくだい}をしなければなりませんでしたが、{疲|つか}れていたので、{早|はや}く{寝|ね}ました。 | Lalu kami makan di restoran dekat stasiun. Ramai, jadi kami menunggu sekitar 30 menit. Malamnya aku harus mengerjakan PR, tapi karena capek, aku tidur cepat. | Then we ate at a restaurant near the station. It was crowded, so we waited about thirty minutes. At night I had homework to do, but I was tired and went to bed early.
# Bacaan 2: pesan dari Tanaka | Reading 2: a message from Tanaka
~ アニさんへ。{明日|あした}の{会議|かいぎ}は{三時|さんじ}からでしたが、{四時|よじ}になりました。{場所|ばしょ}は{同|おな}じです。{会議|かいぎ}の{前|まえ}に、この{紙|かみ}を{十枚|じゅうまい}コピーしてください。{私|わたし}は{午前中|ごぜんちゅう}{銀行|ぎんこう}へ{行|い}きますから、{用事|ようじ}がある{時|とき}は{電話|でんわ}してください。{田中|たなか} | Untuk Ani. Rapat besok yang tadinya jam 3 jadi jam 4. Tempatnya sama. Sebelum rapat, tolong fotokopi kertas ini 10 lembar. Paginya aku ke bank, jadi kalau ada perlu telepon saja. Tanaka | To Ani. Tomorrow's meeting was at three but is now at four. The place is the same. Before the meeting, please make ten copies of this sheet. I will be at the bank in the morning, so call me if you need anything. Tanaka
# Bacaan 3: pengumuman perpustakaan | Reading 3: a library notice
~ {図書館|としょかん}は{九時|くじ}から{八時|はちじ}までです。{月曜日|げつようび}は{休|やす}みです。{本|ほん}は{一人|ひとり}{五冊|ごさつ}まで、{二週間|にしゅうかん}{借|か}りることができます。{中|なか}で{食|た}べたり{飲|の}んだりしないでください。{電話|でんわ}は{外|そと}でお{願|ねが}いします。 | Perpustakaan buka jam 9 sampai 8. Senin libur. Tiap orang boleh meminjam sampai 5 buku selama dua minggu. Jangan makan dan minum di dalam. Telepon silakan di luar. | The library is open from nine to eight. It is closed on Mondays. Each person may borrow up to five books for two weeks. Do not eat or drink inside. Please make calls outside.
? Bacaan 1: kenapa penulis tidur cepat? | Reading 1: why did the writer go to bed early? | PR-nya selesai / *Capek / Filmnya membosankan | {疲|つか}れていたので = karena capek. | {疲|つか}れていたので = because of tiredness.
? Bacaan 2: apa yang harus dilakukan Ani sebelum jam 4? | Reading 2: what must Ani do before four o'clock? | Pergi ke bank / *Menyalin 10 lembar / Menelepon Tanaka | Rapat jam 4, dan salinannya diminta sebelum rapat. Yang ke bank itu Tanaka. | The meeting is at four and the copies come before it. Tanaka is the one going to the bank.
? Bacaan 3: mana yang boleh? | Reading 3: which is allowed? | Meminjam 6 buku / Minum kopi di dalam / *Mengembalikan buku setelah 10 hari | Batasnya dua minggu, jadi 10 hari masih boleh. | The limit is two weeks, so ten days is fine.
? 「{三時|さんじ}からでしたが、{四時|よじ}になりました」 berarti rapatnya... | 「{三時|さんじ}からでしたが、{四時|よじ}になりました」 means the meeting... | dari jam 3 sampai 4 / *diundur ke jam 4 / dibatalkan | になる menandai perubahan. | になる marks a change.
`),
];
