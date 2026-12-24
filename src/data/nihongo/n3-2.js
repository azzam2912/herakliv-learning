// N3, part 2: appearance, よう and こと, spoken forms, compound verbs, connectives, reading.
import { lesson } from './dsl.js';

export const N3_2 = [
  lesson('kecenderungan-n3', ['っぽい, がち, 気味: kesan dan kecenderungan', 'っぽい, がち, 気味: impressions and tendencies'],
    ['Akhiran yang semuanya diterjemahkan "agak", padahal beda.', 'Suffixes that all translate as "-ish" but are not the same.'], `
# Kecenderungan | Tendencies
@ 〜がち | V-ます / N + がち | cenderung (sering, dan nggak bagus) | tend to (often, undesirably)
> Menghitung **seberapa sering**. | It counts **how often**.
- {冬|ふゆ}は{運動不足|うんどうぶそく}になりがちだ | Musim dingin orang cenderung kurang gerak | People tend to lack exercise in winter
- {病気|びょうき}がちな{子供|こども} | anak yang sakit-sakitan | a sickly child
@ 〜{気味|ぎみ} | V-ます / N + {気味|ぎみ} | agak, ada gejala (saat ini) | a touch of (right now)
> Mengukur **kadar saat ini**, ringan. {風邪|かぜ}がち nggak wajar, yang benar {風邪気味|かぜぎみ}. | It gauges **the current degree**, slight. {風邪|かぜ}がち is odd; say {風邪気味|かぜぎみ}.
- {今日|きょう}は{風邪気味|かぜぎみ}です | Hari ini aku agak nggak enak badan, kayak mau flu | I feel a cold coming on today
@ 〜っぽい | N / V-ます / A tanpa い + っぽい | kesannya..., gampang... | -ish, prone to
> Menilai **sifat atau kesan**. {忘|わす}れっぽい pelupa, {子供|こども}っぽい kekanakan. | It judges **character or impression**. {忘|わす}れっぽい forgetful, {子供|こども}っぽい childish.
- この{牛乳|ぎゅうにゅう}は{水|みず}っぽい | Susu ini encer seperti air | This milk is watery
- {年|とし}を{取|と}って{忘|わす}れっぽくなった | Sudah tua, aku jadi pelupa | I have become forgetful with age
@ 〜らしい (khas) | N + らしい | sebagaimana mestinya | typical of, worthy of
> {子供|こども}らしい pujian (memang seperti anak), {子供|こども}っぽい celaan (sudah besar tapi begitu). | {子供|こども}らしい is praise (as a child should be), {子供|こども}っぽい is criticism (grown up but like that).
- {今日|きょう}は{春|はる}らしい{天気|てんき}だ | Cuaca hari ini khas musim semi | Today's weather is just what spring should be
@ 〜だらけ・〜まみれ | N + | penuh dengan ・ berlumuran | full of ・ covered in
> だらけ untuk jumlah banyak yang nggak disukai, まみれ hanya untuk yang menempel di permukaan: darah, lumpur, keringat. | だらけ is for lots of something unwanted; まみれ only for what sticks to a surface: blood, mud, sweat.
- {間違|まちが}いだらけの{作文|さくぶん} | karangan penuh kesalahan | an essay full of mistakes
@ 〜{向|む}き・〜{向|む}け | N + | cocok untuk ・ dibuat untuk | suited to ・ aimed at
- この{山|やま}は{初心者|しょしんしゃ}{向|む}きだ | Gunung ini cocok untuk pemula | This mountain suits beginners
- {子供|こども}{向|む}けの{番組|ばんぐみ} | acara untuk anak-anak | a programme aimed at children
# Seperti dan pura-pura | Like, and pretending
@ まるで〜のようだ・〜みたいだ | まるで + N の / V + ようだ ・ N / V + みたいだ | seakan-akan | just as if
- まるで{夢|ゆめ}のようだ | Seakan-akan mimpi | It is just like a dream
@ 〜ように{見|み}える・〜ような{気|き}がする | V / N の + | kelihatannya ・ rasanya | looks as if ・ have a feeling that
- どこかで{会|あ}ったような{気|き}がする | Rasanya kita pernah bertemu entah di mana | I have a feeling we have met somewhere
@ 〜ふりをする | V / A / N の + ふりをする | pura-pura | pretend
- {寝|ね}ているふりをした | Aku pura-pura tidur | I pretended to be asleep
@ 〜とみえる・〜とみえて | biasa + | tampaknya | it seems, evidently
- {疲|つか}れているとみえて、すぐ{寝|ね}た | Tampaknya capek, dia langsung tidur | Evidently tired, he fell asleep at once
? もう{大人|おとな}なのに、{泣|な}くなんて{子供|こども}___。 | もう{大人|おとな}なのに、{泣|な}くなんて{子供|こども}___。 | らしい / *っぽい / {向|む}けだ | Celaan untuk orang dewasa. | Criticism of an adult.
? {最近|さいきん}{少|すこ}し{太|ふと}り___だ。 | {最近|さいきん}{少|すこ}し{太|ふと}り___だ。 | がち / *{気味|ぎみ} / だらけ | Kadar ringan saat ini, ada {少|すこ}し. | A slight current degree, note {少|すこ}し.
? {一人|ひとり}{暮|ぐ}らしだと、{食事|しょくじ}を{抜|ぬ}き___になる。 | {一人|ひとり}{暮|ぐ}らしだと、{食事|しょくじ}を{抜|ぬ}き___になる。 | *がち / っぽい / {気味|ぎみ} | Seringnya, kecenderungan buruk. | Frequency of a bad habit.
? この{辞書|じしょ}は{外国人|がいこくじん}___に{作|つく}られた。 | この{辞書|じしょ}は{外国人|がいこくじん}___に{作|つく}られた。 | {向|む}き / らしい / *{向|む}け | Sengaja dibuat untuk. | Deliberately made for.
? {知|し}らない___をしないで、{答|こた}えてください。 | {知|し}らない___をしないで、{答|こた}えてください。 | *ふり / よう / {気|き} | Pura-pura nggak tahu. | Pretending not to know.
`),
  lesson('you-koto-n3', ['よう, こと, もの: rumus tetap', 'よう, こと, もの: fixed formulas'],
    ['Aturan, kabar, usaha, harapan, dan kenangan.', 'Rules, reports, attempts, wishes and memories.'], `
# よう | よう
@ 〜ようとする | V-(よ)う + とする | berusaha, hampir | try to, be about to
> てみる: mencoba dan melihat hasilnya. ようとする: usaha yang belum berhasil atau terpotong. | てみる: do it and see. ようとする: an attempt not yet achieved, or interrupted.
- ドアを{開|あ}けようとしたが、{開|あ}かなかった | Aku berusaha membuka pintu, tapi nggak terbuka | I tried to open the door but it would not open
@ 〜ようとしない | V-(よ)う + としない | sama sekali nggak mau | will not (refuses to)
- {彼|かれ}は{謝|あやま}ろうとしない | Dia nggak mau minta maaf | He will not apologise
@ 〜ようがない・〜ようもない | V-ます + ようがない | nggak ada cara untuk | there is no way to
> Mau, tapi caranya nggak ada. Beda dari わけにはいかない, yang tertahan oleh rasa pantas. | Willing, but no means. Unlike わけにはいかない, where propriety holds you back.
- {住所|じゅうしょ}が{分|わ}からないので、{連絡|れんらく}しようがない | Alamatnya nggak tahu, jadi nggak ada cara menghubungi | I don't know the address, so there is no way to contact them
@ 〜ように (harapan) | V-ます + ように | semoga | may, I hope
- {試験|しけん}に{合格|ごうかく}しますように | Semoga lulus ujian | May I pass the exam
@ 〜ように(と) (perintah resmi) | V-る / V-ない + ように | harap | please be sure to
- {明日|あした}は{遅|おく}れないように | Besok jangan sampai terlambat | Be sure not to be late tomorrow
# こと | こと
@ 〜ことになっている | V-る / V-ない + ことになっている | aturannya, sudah dijadwalkan | it is the rule that, be due to
- ここでは{靴|くつ}を{脱|ぬ}ぐことになっています | Di sini aturannya lepas sepatu | You are supposed to take off your shoes here
@ 〜ということだ・〜とのことだ | biasa + | katanya ・ artinya | I hear that ・ that means
> Dua arti: meneruskan kabar, dan menyimpulkan ("jadi maksudnya..."). | Two senses: passing on news, and concluding ("so that means...").
- {部長|ぶちょう}は{今日|きょう}{休|やす}むとのことです | Katanya kepala bagian hari ini nggak masuk | I am told the manager is off today
- {返事|へんじ}がない。つまり、{行|い}かないということだ | Nggak ada balasan. Artinya dia nggak ikut | No reply. That means he isn't coming
@ 〜ことに(は) | V-た / A い / A な + ことに | yang bikin (perasaan) adalah | to my (feeling)
- {驚|おどろ}いたことに、{誰|だれ}も{知|し}らなかった | Yang mengejutkan, nggak ada yang tahu | To my surprise, no one knew
@ 〜ことだ | V-る / V-ない + ことだ | sebaiknya, kuncinya | you should
- {上手|じょうず}になりたければ、{毎日|まいにち}{練習|れんしゅう}することだ | Kalau mau mahir, kuncinya latihan tiap hari | If you want to improve, you should practise daily
# もの, べき, つもり | もの, べき, つもり
@ 〜ものだ | V-る / A / な + ものだ | memang begitulah (umum), sepatutnya | that is how things are, one should
> ことだ nasihat untuk orang tertentu, ものだ kebenaran atau norma umum. | ことだ advises a particular person; ものだ states a general truth or norm.
- {人|ひと}の{心|こころ}は{変|か}わるものだ | Hati orang memang berubah-ubah | People's hearts do change
@ 〜たものだ | V-た + ものだ | dulu sering (kenangan) | used to (nostalgia)
- {子供|こども}の{頃|ころ}、よくこの{川|かわ}で{泳|およ}いだものだ | Waktu kecil aku sering berenang di sungai ini | As a child I often swam in this river
@ 〜べきだ・〜べきではない | V-る + べき (する → すべき / するべき) | seharusnya ・ nggak sepatutnya | ought to ・ ought not to
> Pendapat tentang apa yang benar. Untuk aturan dan hukum pakai なければならない. | An opinion about what is right. For rules and laws use なければならない.
- {約束|やくそく}は{守|まも}るべきだ | Janji seharusnya ditepati | Promises ought to be kept
@ 〜たつもり・〜つもりだった | V-た + つもり ・ V-る + つもりだった | merasa sudah (nyatanya belum) ・ tadinya berniat | believed one had ・ had meant to
- {鍵|かぎ}をかけたつもりだったが、{開|あ}いていた | Kukira sudah kukunci, ternyata terbuka | I thought I had locked it, but it was open
? {手|て}が{届|とど}かないから、{取|と}り___。 | {手|て}が{届|とど}かないから、{取|と}り___。 | ようとする / *ようがない / わけにはいかない | Nggak ada caranya. | There is no means.
? {赤|あか}ん{坊|ぼう}が{立|た}とう___が、すぐ{転|ころ}んだ。 | {赤|あか}ん{坊|ぼう}が{立|た}とう___が、すぐ{転|ころ}んだ。 | とみた / *とした / となった | Usaha yang belum berhasil. | An attempt that failed.
? この{寮|りょう}では{十時|じゅうじ}までに{帰|かえ}る___います。 | この{寮|りょう}では{十時|じゅうじ}までに{帰|かえ}る___います。 | ことにして / ものになって / *ことになって | Aturan dari pihak lain. ことにしている adalah aturan pribadi. | A rule set by others. ことにしている is a personal one.
? {学生|がくせい}の{頃|ころ}は、よく{朝|あさ}まで{飲|の}んだ___。 | {学生|がくせい}の{頃|ころ}は、よく{朝|あさ}まで{飲|の}んだ___。 | ことだ / *ものだ / べきだ | Kenangan: V-た ものだ. | Nostalgia: V-た ものだ.
? {残念|ざんねん}な___、{試合|しあい}は{中止|ちゅうし}になった。 | {残念|ざんねん}な___、{試合|しあい}は{中止|ちゅうし}になった。 | *ことに / ものに / ように | Perasaan + ことに di depan kalimat. | Feeling + ことに opens the sentence.
`),
  lesson('percakapan-n3', ['Percakapan: っけ, って, ちゃう, といい', 'Conversation: っけ, って, ちゃう, といい'],
    ['Yang muncul di soal mendengar N3, bukan di buku tata bahasa dasar.', 'What turns up in N3 listening but not in beginner grammar books.'], `
# Mengutip dan mengingat | Quoting and recalling
@ 〜って | kalimat / N + って | katanya ・ yang namanya ・ bilang | I hear ・ speaking of ・ said
> Bentuk santai dari と, というのは, dan そうだ sekaligus. | The casual form of と, というのは and そうだ all at once.
- {田中|たなか}さん、{会社|かいしゃ}を{辞|や}めるんだって | Katanya Tanaka mau berhenti kerja | I hear Tanaka is quitting
- {納豆|なっとう}って、{何|なん}ですか | Natto itu apa sih? | What is natto?
@ 〜っけ | V-た / だ + っけ | ...ya? (mengingat-ingat) | ...was it? (trying to recall)
- {明日|あした}の{会議|かいぎ}、{何時|なんじ}からだっけ | Rapat besok mulai jam berapa ya? | What time was tomorrow's meeting again?
@ 〜というと・〜といえば | N + | kalau ngomongin | speaking of
- {日本|にほん}といえば、{桜|さくら}ですね | Kalau ngomongin Jepang, ya sakura | Speaking of Japan, cherry blossoms come to mind
@ 〜というのは | N + というのは〜のことだ | yang dimaksud... adalah | ...means
- {終電|しゅうでん}というのは、{最後|さいご}の{電車|でんしゃ}のことです | Yang dimaksud shuuden adalah kereta terakhir | Shuuden means the last train
# Penyusutan | Contractions
@ 〜ちゃう・〜とく・〜てる | てしまう ・ ておく ・ ている | keburu, telanjur ・ sekalian dulu ・ sedang | end up ・ in advance ・ be ...ing
- {全部|ぜんぶ}{食|た}べちゃった | Kuhabiskan semua | I ate it all up
- {買|か}っといて | Belikan dulu ya | Buy it in advance, will you
@ 〜なきゃ・〜なくちゃ・〜ないと | V-ない → | harus | gotta
- もう{行|い}かないと | Aku harus pergi sekarang | I have to go
@ 〜じゃない(か) | kalimat + じゃない | kan! ・ bukankah | isn't it ・ I told you
- やっぱりここにあるじゃない | Tuh kan, memang ada di sini | See, it was here after all
# Harapan dan penyesalan | Wishes and regrets
@ 〜といい・〜たらいい・〜ばいい | biasa + と / たら / ば + いい(なあ) | semoga, enaknya | I hope, it would be nice if
- {明日|あした}{晴|は}れるといいね | Semoga besok cerah ya | I hope it is sunny tomorrow
@ 〜ばよかった・〜なければよかった | V-ば + よかった | coba tadi... | I wish I had
- もっと{早|はや}く{寝|ね}ればよかった | Coba tadi aku tidur lebih cepat | I wish I had gone to bed earlier
@ 〜ところだった | V-る / V-ない + ところだった | hampir saja | nearly
> Kejadian buruk yang **nggak** jadi. Sering bersama もう{少|すこ}しで. | A bad thing that did **not** happen. Often with もう{少|すこ}しで.
- もう{少|すこ}しで{電車|でんしゃ}に{遅|おく}れるところだった | Hampir saja aku ketinggalan kereta | I nearly missed the train
@ 〜て(は){場合|ばあい}じゃない | V-ている + {場合|ばあい}じゃない | bukan waktunya untuk | this is no time to
- {遊|あそ}んでいる{場合|ばあい}じゃない | Ini bukan waktunya main | This is no time to be playing
# Perasaan yang meluap | Overflowing feelings
@ 〜てしょうがない・〜てたまらない | V-て / A くて / A な で + | ...banget, nggak tertahan | unbearably, terribly
> Hanya untuk perasaan dan keadaan tubuh si pembicara. | Only for the speaker's feelings and bodily states.
- {国|くに}の{家族|かぞく}に{会|あ}いたくてたまらない | Aku kangen banget sama keluarga di kampung | I am dying to see my family back home
@ 〜てもしかたがない・〜てもしょうがない | V-て + も | percuma | there is no point in
- {今|いま}さら{言|い}ってもしょうがない | Sekarang baru bilang, percuma | There is no point saying it now
@ 〜てごらん | V-て + ごらん | coba deh (ke anak, teman dekat) | try and see (to a child or friend)
- {食|た}べてごらん、おいしいよ | Coba deh, enak | Try it, it's good
? 「{彼|かれ}の{名前|なまえ}、{何|なん}だ___」「{佐藤|さとう}さんだよ」 | 「{彼|かれ}の{名前|なまえ}、{何|なん}だ___」「{佐藤|さとう}さんだよ」 | って / *っけ / もん | Mengingat-ingat sesuatu yang pernah tahu. | Recalling something once known.
? {危|あぶ}ない！ もう{少|すこ}しで{車|くるま}にひかれる___。 | {危|あぶ}ない！ もう{少|すこ}しで{車|くるま}にひかれる___。 | ばよかった / *ところだった / つもりだった | Hampir terjadi, tapi nggak. | It nearly happened, but did not.
? {傘|かさ}を{持|も}って{来|く}れ___。{濡|ぬ}れちゃった。 | {傘|かさ}を{持|も}って{来|く}れ___。{濡|ぬ}れちゃった。 | *ばよかった / ばいい / といい | Penyesalan atas yang sudah lewat. | Regret about the past.
? {買|か}っとく adalah bentuk pendek dari... | {買|か}っとく is short for... | {買|か}ってしまう / {買|か}っている / *{買|か}っておく | ておく → とく. | ておく → とく.
? {暑|あつ}くて___。{窓|まど}を{開|あ}けよう。 | {暑|あつ}くて___。{窓|まど}を{開|あ}けよう。 | *たまらない / しかたがある / ごらん | Panas nggak tertahankan. | Unbearably hot.
`),
  lesson('majemuk-n3', ['Kata kerja majemuk', 'Compound verbs'],
    ['切る, 込む, 合う, 直す: bagian kedua yang membawa pola arti.', '切る, 込む, 合う, 直す: second halves with a regular meaning.'], `
# Sampai tuntas | All the way through
. Rumusnya V-ます + kata kerja kedua. Bagian kedua kehilangan arti aslinya dan menjadi semacam akhiran. Kalau kamu hafal akhirannya, ratusan kata baru bisa ditebak. | The formula is V-ます + a second verb. The second loses its literal meaning and works like a suffix. Learn the suffixes and you can guess hundreds of new words.
@ 〜{切|き}る・〜{切|き}れない | V-ます + | sampai habis ・ nggak sanggup habis | completely ・ cannot finish
- {長|なが}い{小説|しょうせつ}を{読|よ}み{切|き}った | Aku menamatkan novel panjang | I read a long novel to the end
- {一人|ひとり}では{食|た}べ{切|き}れない | Sendirian nggak sanggup menghabiskan | I can't finish it on my own
@ 〜{抜|ぬ}く・〜{通|とお}す | V-ます + | sampai akhir (melewati kesulitan) ・ terus sampai selesai | to the end (through hardship) ・ all the way
- {最後|さいご}まで{走|はし}り{抜|ぬ}いた | Aku berlari sampai garis akhir | I ran right to the finish
@ 〜{上|あ}がる・〜{上|あ}げる | V-ます + | jadi, selesai | be finished ・ finish up
- レポートを{書|か}き{上|あ}げた | Laporan sudah kurampungkan | I finished writing the report
# Arah dan kedalaman | Direction and depth
@ 〜{込|こ}む | V-ます + {込|こ}む | masuk ・ sungguh-sungguh, terbenam | into ・ deeply
> {飛|と}び{込|こ}む terjun masuk, {申|もう}し{込|こ}む mendaftar, {思|おも}い{込|こ}む yakin (padahal keliru), {考|かんが}え{込|こ}む termenung. | {飛|と}び{込|こ}む jump in, {申|もう}し{込|こ}む apply, {思|おも}い{込|こ}む be convinced (wrongly), {考|かんが}え{込|こ}む be lost in thought.
- {電車|でんしゃ}に{飛|と}び{込|こ}まないでください | Jangan melompat masuk ke kereta | Please do not rush onto the train
@ 〜{出|だ}す・〜かける・〜かけの | V-ます + | keluar, muncul ・ baru setengah jalan | out ・ half done
- {飲|の}みかけのコーヒー | kopi yang baru diminum setengah | a half-drunk coffee
- いい{考|かんが}えを{思|おも}いつき、{走|はし}り{出|だ}した | Muncul ide bagus, aku langsung berlari | Struck by a good idea, I started running
@ 〜{回|まわ}る・〜{回|まわ}す | V-ます + | ke sana kemari | around
- {一日中|いちにちじゅう}{歩|ある}き{回|まわ}った | Seharian aku jalan ke sana kemari | I walked around all day
# Saling, ulang, luput | Each other, again, missed
@ 〜{合|あ}う | V-ます + {合|あ}う | saling | each other
- {困|こま}った{時|とき}は{助|たす}け{合|あ}おう | Saat susah, ayo saling bantu | Let's help each other in hard times
@ 〜{直|なお}す・〜{返|かえ}す | V-ます + | mengulang dengan lebih baik ・ membalas, mengulang | redo ・ back, again
- {答|こた}えを{書|か}き{直|なお}した | Jawabannya kutulis ulang | I rewrote the answer
@ 〜{忘|わす}れる・〜{残|のこ}す・〜{過|す}ごす | V-ます + | lupa ・ menyisakan ・ kelewatan | forget to ・ leave un- ・ miss
- {駅|えき}を{乗|の}り{過|す}ごした | Aku kelewatan stasiun | I missed my stop
@ 〜{慣|な}れる・〜に{慣|な}れる | V-ます + {慣|な}れる ・ N に{慣|な}れる | terbiasa | get used to
- {使|つか}い{慣|な}れた{辞書|じしょ}が{一番|いちばん}いい | Kamus yang sudah biasa dipakai itu yang terbaik | The dictionary you are used to is best
@ 〜たて | V-ます + たて | baru saja (segar) | freshly
- {焼|や}きたてのパン | roti yang baru matang | freshly baked bread
? {友達|ともだち}と{意見|いけん}を{話|はな}し___。 | {友達|ともだち}と{意見|いけん}を{話|はな}し___。 | {切|き}った / *{合|あ}った / {込|こ}んだ | Saling berbicara: {話|はな}し{合|あ}う. | Talking with each other: {話|はな}し{合|あ}う.
? {字|じ}が{汚|きたな}いので、もう{一度|いちど}{書|か}き___。 | {字|じ}が{汚|きたな}いので、もう{一度|いちど}{書|か}き___。 | *{直|なお}した / {残|のこ}した / {回|まわ}った | Mengulang supaya lebih baik. | Do again, better.
? {彼|かれ}が{犯人|はんにん}だと{思|おも}い___いた。(ternyata bukan) | {彼|かれ}が{犯人|はんにん}だと{思|おも}い___いた。(it wasn't him) | {出|だ}して / {合|あ}って / *{込|こ}んで | {思|おも}い{込|こ}む: yakin padahal salah. | {思|おも}い{込|こ}む: firmly but wrongly believe.
? {量|りょう}が{多|おお}くて{食|た}べ___。 | {量|りょう}が{多|おお}くて{食|た}べ___。 | *{切|き}れない / {合|あ}えない / {直|なお}せない | Nggak sanggup menghabiskan. | Unable to finish.
? {読|よ}み___の{本|ほん}が{三冊|さんさつ}ある。 | {読|よ}み___の{本|ほん}が{三冊|さんさつ}ある。 | たて / *かけ / {切|き}り | Baru dibaca sebagian. | Partly read.
`),
  lesson('kata-sambung-n3', ['Kata sambung dan kata keterangan', 'Connectives and adverbs'],
    ['Peta sebuah paragraf, dan pasangan tetap seperti 決して〜ない.', 'The map of a paragraph, and fixed pairs like 決して〜ない.'], `
# Kata sambung: ke mana kalimat berbelok | Connectives: where the text turns
. Di soal bacaan, kata sambung menunjukkan jalan pikiran. Hafalkan menurut **fungsi**. | In reading questions connectives show the line of thought. Learn them by **function**.
@ したがって・そのため | akibat | oleh karena itu | therefore
- {雨|あめ}が{続|つづ}いた。したがって、{川|かわ}の{水|みず}が{増|ふ}えた | Hujan terus turun. Oleh karena itu air sungai naik | Rain kept falling. Therefore the river rose
@ すると・そこで | lalu terjadi ・ maka aku melakukan | seketika itu ・ maka dari itu | thereupon ・ so I
> すると diikuti kejadian yang ditemukan, そこで diikuti tindakan untuk menyelesaikan. | すると leads to something discovered, そこで to an action taken in response.
- {窓|まど}を{開|あ}けた。すると、{鳥|とり}が{入|はい}ってきた | Kubuka jendela. Lalu seekor burung masuk | I opened the window, and a bird came in
- {道|みち}に{迷|まよ}った。そこで、{交番|こうばん}で{聞|き}いた | Aku tersesat. Maka aku tanya di pos polisi | I got lost, so I asked at the police box
@ ところが・それなのに・しかし | berlawanan dugaan ・ padahal ・ namun | ternyata ・ meskipun begitu ・ tetapi | however ・ and yet ・ but
- {晴|は}れると{思|おも}った。ところが、{雪|ゆき}が{降|ふ}ってきた | Kukira cerah. Ternyata turun salju | I expected sun. Instead it snowed
@ ところで・さて | ganti topik | ngomong-ngomong ・ nah | by the way ・ well now
- ところで、お{母|かあ}さんはお{元気|げんき}ですか | Ngomong-ngomong, ibumu sehat? | By the way, how is your mother?
@ つまり・すなわち・{要|よう}するに | merumuskan ulang | artinya, singkatnya | in other words, in short
- {父|ちち}の{弟|おとうと}、つまり{叔父|おじ}です | Adik ayah, artinya paman | My father's brother, in other words my uncle
@ なぜなら(〜からだ)・というのは | alasan | karena | the reason is
- {行|い}かない。なぜなら、お{金|かね}がないからだ | Aku nggak pergi. Karena nggak punya uang | I am not going. The reason is I have no money
@ その{上|うえ}・しかも・さらに・また | menambah | selain itu, lagi pula, lebih jauh, juga | besides, moreover, furthermore, also
- {安|やす}くて、しかもおいしい | Murah, enak pula | It is cheap and, what's more, good
@ ただし・もっとも | pengecualian | dengan catatan | provided that, though
- {入場|にゅうじょう}は{無料|むりょう}です。ただし、{予約|よやく}が{必要|ひつよう}です | Masuk gratis. Dengan catatan, harus pesan dulu | Admission is free. However, you must book
@ それとも・または・あるいは | pilihan | ataukah ・ atau | or
> それとも untuk pertanyaan, または untuk pilihan di pernyataan dan aturan. | それとも joins questions; または joins options in statements and rules.
- {電車|でんしゃ}で{行|い}きますか。それとも、バスで{行|い}きますか | Mau naik kereta? Atau bus? | Will you go by train, or by bus?
# Pasangan tetap | Fixed pairs
@ {決|けっ}して〜ない・{必|かなら}ずしも〜ない・めったに〜ない・ちっとも〜ない | + negatif | sekali-kali nggak ・ nggak selalu ・ jarang sekali ・ sedikit pun nggak | never ・ not always ・ rarely ・ not a bit
- {彼|かれ}はめったに{怒|おこ}らない | Dia jarang sekali marah | He rarely gets angry
- {約束|やくそく}は{決|けっ}して{忘|わす}れません | Janji itu nggak akan pernah kulupakan | I will never forget the promise
@ もしかしたら〜かもしれない・きっと〜だろう・まさか〜ないだろう | + dugaan | jangan-jangan ・ pasti ・ masa sih | perhaps ・ surely ・ surely not
- もしかしたら、もう{着|つ}いたかもしれない | Jangan-jangan dia sudah sampai | Perhaps he has already arrived
@ どうしても・なかなか〜ない・{別|べつ}に〜ない | + | bagaimanapun ・ susah untuk ・ nggak juga sih | at any cost ・ not easily ・ not particularly
- バスがなかなか{来|こ}ない | Busnya nggak datang-datang | The bus is taking forever to come
@ わざと・わざわざ・せっかく | sengaja ・ repot-repot ・ sudah susah payah | tiga jenis "sengaja" | three kinds of "on purpose"
> わざと dengan niat buruk atau iseng, わざわざ dengan usaha ekstra, せっかく usaha yang sayang disia-siakan. | わざと with mischief, わざわざ with extra effort, せっかく effort it would be a shame to waste.
- わざわざ{来|き}てくださって、ありがとうございます | Terima kasih sudah repot-repot datang | Thank you for going to the trouble of coming
- せっかく{作|つく}ったのに、{誰|だれ}も{食|た}べなかった | Sudah susah payah masak, nggak ada yang makan | I went to all that trouble cooking and no one ate it
@ つい・うっかり・ふと・{思|おも}わず | tanpa sadar | kebablasan ・ lengah ・ tiba-tiba terpikir ・ spontan | without meaning to ・ carelessly ・ suddenly ・ involuntarily
- ダイエット{中|ちゅう}なのに、つい{食|た}べてしまう | Lagi diet, tapi kebablasan makan | I am on a diet but end up eating anyway
? {彼|かれ}は{来|く}ると{言|い}った。___、{来|こ}なかった。 | {彼|かれ}は{来|く}ると{言|い}った。___、{来|こ}なかった。 | ところで / したがって / *ところが | Berlawanan dugaan. ところで cuma ganti topik. | Contrary to expectation. ところで just changes topic.
? コーヒーにしますか。___、{紅茶|こうちゃ}にしますか。 | コーヒーにしますか。___、{紅茶|こうちゃ}にしますか。 | *それとも / しかも / ただし | Pilihan antara dua pertanyaan. | A choice between two questions.
? {高|たか}い{物|もの}が___いいとは{限|かぎ}らない。 | {高|たか}い{物|もの}が___いいとは{限|かぎ}らない。 | {決|けっ}して / めったに / *{必|かなら}ずしも | {必|かなら}ずしも〜とは{限|かぎ}らない: pasangan tetap. | {必|かなら}ずしも〜とは{限|かぎ}らない is a fixed pair.
? ___{遠|とお}くから{来|き}てくれて、ありがとう。 | ___{遠|とお}くから{来|き}てくれて、ありがとう。 | わざと / *わざわざ / うっかり | Usaha ekstra yang dihargai. わざと menyiratkan niat buruk. | Appreciated effort. わざと implies bad intent.
? {参加|さんか}は{自由|じゆう}です。___、{子供|こども}は{親|おや}と{一緒|いっしょ}に{来|き}てください。 | {参加|さんか}は{自由|じゆう}です。___、{子供|こども}は{親|おや}と{一緒|いっしょ}に{来|き}てください。 | つまり / *ただし / すると | Menambah syarat. | Adds a condition.
? {財布|さいふ}を{忘|わす}れた。___{友達|ともだち}に{借|か}りた。 | {財布|さいふ}を{忘|わす}れた。___{友達|ともだち}に{借|か}りた。 | すると / *そこで / なぜなら | Tindakan untuk mengatasi. | An action to solve the problem.
`),
  lesson('banding-n3', ['Lebih dari, terbatas pada, terkenal karena', 'Rather than, limited to, known for'],
    ['というより, に限る, としては, ずつ, dan pola yang tersisa.', 'というより, に限る, としては, ずつ and the remaining patterns.'], `
# Memilih kata yang lebih tepat | Finding the better word
@ 〜というより | biasa / N + というより | lebih tepatnya | rather than
- {寒|さむ}いというより、{痛|いた}い | Bukan dingin lagi, lebih tepatnya sakit | It is painful rather than cold
@ むしろ | A というより、むしろ B | malah, justru | if anything
- {失敗|しっぱい}ではなく、むしろ{成功|せいこう}だ | Bukan gagal, malah berhasil | It is not a failure but, if anything, a success
@ 〜としては | N + としては | sebagai, untuk ukuran | for, as
- {私|わたし}としては、{賛成|さんせい}できない | Kalau aku pribadi, nggak bisa setuju | For my part, I cannot agree
# Batas | Limits
@ 〜に{限|かぎ}る・〜に{限|かぎ}り | V-る / N + | paling enak, nggak ada tandingannya ・ khusus | nothing beats ・ only for
- {夏|なつ}は{冷|つめ}たいビールに{限|かぎ}る | Musim panas paling enak bir dingin | Nothing beats a cold beer in summer
- {学生|がくせい}に{限|かぎ}り、{無料|むりょう}です | Gratis khusus mahasiswa | Free for students only
@ 〜きり | V-た / N + きり | sejak itu nggak lagi ・ cuma | since then never ・ just
- {朝|あさ}{出|で}かけたきり、{帰|かえ}ってこない | Pergi tadi pagi dan belum pulang juga | He left this morning and has not come back
- {二人|ふたり}きりで{話|はな}したい | Aku mau bicara berdua saja | I want to talk, just the two of us
@ 〜ずつ | jumlah + ずつ | masing-masing, sedikit demi sedikit | each, little by little
- {少|すこ}しずつ{慣|な}れてきた | Sedikit demi sedikit aku terbiasa | I am getting used to it little by little
@ 〜{以外|いがい}・〜{別|べつ}として | N + {以外|いがい} ・ N は{別|べつ}として | selain ・ terlepas dari | other than ・ apart from
- {日曜日|にちようび}{以外|いがい}は{毎日|まいにち}{開|あ}いています | Buka tiap hari kecuali Minggu | Open every day except Sunday
# Cukup dan selesai | Enough and done
@ 〜てすむ・〜ずにすむ・〜ないですむ | V-て ・ V-ない | cukup dengan ・ nggak perlu sampai | get by with ・ get away without
- {電話|でんわ}ですむことだ | Itu cukup lewat telepon | A phone call will do
- {手術|しゅじゅつ}をせずにすんだ | Untung nggak perlu operasi | I got by without surgery
@ 〜{中|ちゅう}・〜{中|じゅう} | N + | sedang, selama ・ sepanjang, seluruh | during ・ throughout
> Dibaca **ちゅう** untuk "sedang", **じゅう** untuk "seluruh". | Read **ちゅう** for "in the middle of", **じゅう** for "all over".
- {電話中|でんわちゅう}です | Sedang menelepon | He is on the phone
- {世界中|せかいじゅう}で{有名|ゆうめい}だ | Terkenal di seluruh dunia | It is famous all over the world
@ 〜{的|てき} | N + {的|てき}(な ・ に) | secara, bersifat | -al, -ic, -ally
- {経済的|けいざいてき}な{問題|もんだい} | masalah ekonomi | an economic problem
# Keputusan dan sikap | Decisions and attitudes
@ 〜(よ)うか〜まいか | V-(よ)う か V-る まいか | antara mau atau nggak | whether or not to
- {行|い}こうか{行|い}くまいか{迷|まよ}っている | Aku bimbang antara pergi atau nggak | I am torn over whether to go
@ 〜がたい | V-ます + がたい | sulit (secara batin) | hard to (emotionally)
> にくい untuk kesulitan nyata, がたい untuk yang sulit diterima hati: {信|しん}じがたい, {許|ゆる}しがたい. | にくい is practical difficulty, がたい what the mind resists: {信|しん}じがたい, {許|ゆる}しがたい.
- {信|しん}じがたい{話|はなし}だ | Cerita yang sulit dipercaya | It is a story hard to believe
@ 〜も〜ば〜も | N も V-ば N も | ada... ada juga... | some... and some...
- {楽|たの}しい{日|ひ}もあれば、{辛|つら}い{日|ひ}もある | Ada hari yang menyenangkan, ada juga yang berat | There are good days and hard days
@ 〜てもかまわない・〜て{初|はじ}めて | V-て + | nggak apa-apa ・ baru setelah | it is fine to ・ only after
- {病気|びょうき}になって{初|はじ}めて{健康|けんこう}の{大切|たいせつ}さが{分|わ}かる | Baru setelah sakit kita paham pentingnya kesehatan | Only when you fall ill do you learn the value of health
? {彼|かれ}は{先生|せんせい}___、{友達|ともだち}のようだ。 | {彼|かれ}は{先生|せんせい}___、{友達|ともだち}のようだ。 | に{限|かぎ}り / *というより / きり | Lebih tepat disebut teman. | More a friend than a teacher.
? {疲|つか}れた{時|とき}は、{寝|ね}る___。 | {疲|つか}れた{時|とき}は、{寝|ね}る___。 | *に{限|かぎ}る / きりだ / がたい | Nggak ada yang lebih baik dari tidur. | Nothing beats sleep.
? Untuk arti "sepanjang hari", {一日|いちにち} + akhiran "seluruh" dibaca... | For "all day long", {一日|いちにち} + the suffix for "throughout" is read... | {一日|いちにち}ちゅう / *{一日|いちにち}じゅう / {一日|いちにち}なか | "Seluruh, sepanjang" dibaca じゅう. ちゅう berarti "sedang" atau "dalam batas". | "All through" is read じゅう. ちゅう means "in the middle of" or "within".
? {保険|ほけん}があったので、お{金|かね}を{払|はら}わ___。 | {保険|ほけん}があったので、お{金|かね}を{払|はら}わ___。 | ざるを{得|え}なかった / *ずにすんだ / ずにはいられなかった | Nggak perlu sampai bayar. | Did not have to pay after all.
? {親|おや}になって___、{親|おや}の{気持|きも}ちが{分|わ}かった。 | {親|おや}になって___、{親|おや}の{気持|きも}ちが{分|わ}かった。 | *{初|はじ}めて / {以来|いらい} / もかまわない | Baru setelah menjadi orang tua. | Only after becoming a parent.
`),
  lesson('bacaan-n3-2', ['Membaca N3: informasi dan cerita', 'N3 reading: information and narrative'],
    ['Pengumuman penuh syarat, dan cerita dengan perasaan tersirat.', 'A notice full of conditions, and a story with implied feelings.'], `
# Teks 1: pengumuman kursus | Text 1: a course notice
~ {市民|しみん}{料理教室|りょうりきょうしつ}のお{知|し}らせ。{日時|にちじ}：{十月|じゅうがつ}の{毎週土曜日|まいしゅうどようび}、{午前|ごぜん}{十時|じゅうじ}から{正午|しょうご}まで({全|ぜん}{四回|よんかい})。{対象|たいしょう}：{市内|しない}に{住|す}んでいる{方|かた}、または{市内|しない}で{働|はたら}いている{方|かた}。{定員|ていいん}：{二十名|にじゅうめい}。{申|もう}し{込|こ}みが{多|おお}い{場合|ばあい}は、{初|はじ}めての{方|かた}を{優先|ゆうせん}します。 | Pengumuman kelas masak warga. Waktu: setiap Sabtu bulan Oktober, jam 10 sampai 12 siang (total empat kali). Peserta: yang tinggal atau bekerja di kota ini. Kuota: 20 orang. Kalau pendaftar banyak, yang baru pertama kali ikut didahulukan. | Community cooking class. When: every Saturday in October, 10 a.m. to noon (four sessions). Who: people who live or work in the city. Places: 20. If there are many applications, first-timers have priority.
~ {参加費|さんかひ}は{四回分|よんかいぶん}で{四千円|よんせんえん}です。{材料費|ざいりょうひ}は{含|ふく}まれていますが、エプロンは{各自|かくじ}でお{持|も}ちください。{申|もう}し{込|こ}みは{九月|くがつ}{二十日|はつか}までに、{市|し}のホームページからお{願|ねが}いします。なお、{途中|とちゅう}で{欠席|けっせき}された{場合|ばあい}も、{参加費|さんかひ}はお{返|かえ}しできませんので、ご{了承|りょうしょう}ください。 | Biaya 4.000 yen untuk empat kali. Bahan sudah termasuk, tapi celemek bawa sendiri. Daftar lewat situs kota paling lambat 20 September. Biaya nggak bisa dikembalikan walaupun Anda absen di tengah jalan, mohon maklum. | The fee is 4,000 yen for all four. Ingredients are included, but please bring your own apron. Apply on the city website by September 20. Please note that the fee cannot be refunded even if you miss a session.
# Teks 2: payung | Text 2: the umbrella
~ {先月|せんげつ}の{雨|あめ}の{日|ひ}、{駅|えき}の{前|まえ}で{困|こま}っていると、{知|し}らないおばあさんが「よかったら、{使|つか}って」と{傘|かさ}を{差|さ}し{出|だ}してくれた。{遠慮|えんりょ}しようとしたが、「{家|いえ}はすぐそこだから」と{言|い}って、{私|わたし}に{傘|かさ}を{持|も}たせたまま、{雨|あめ}の{中|なか}を{走|はし}って{行|い}ってしまった。{名前|なまえ}を{聞|き}く{暇|ひま}さえなかった。 | Bulan lalu di hari hujan, saat aku kebingungan di depan stasiun, seorang nenek nggak kukenal menyodorkan payung, "Kalau mau, pakailah." Aku mau menolak, tapi dia bilang "Rumahku dekat kok," lalu berlari menembus hujan, meninggalkan payung itu di tanganku. Menanyakan namanya pun aku nggak sempat. | One rainy day last month I was stuck outside the station when an old woman I did not know held out an umbrella: "Use this if you like." I tried to decline, but she said "I live just over there" and ran off in the rain, leaving it in my hands. I did not even have time to ask her name.
~ それ{以来|いらい}、{私|わたし}はかばんに{折|お}りたたみ{傘|がさ}を{二本|にほん}{入|い}れている。{重|おも}くないと{言|い}えば{嘘|うそ}になる。それでも、いつか{誰|だれ}かに「よかったら」と{言|い}える{日|ひ}が{来|く}るのを、{少|すこ}し{楽|たの}しみにしている。あの{傘|かさ}は{返|かえ}せなくても、{親切|しんせつ}なら{返|かえ}せるような{気|き}がするのだ。 | Sejak itu aku menyimpan dua payung lipat di tas. Kalau kubilang nggak berat, itu bohong. Meski begitu, aku agak menantikan hari ketika aku bisa bilang "kalau mau" kepada seseorang. Payung itu mungkin nggak bisa kukembalikan, tapi rasanya kebaikannya bisa. | Since then I have carried two folding umbrellas in my bag. It would be a lie to say they are not heavy. Still, I rather look forward to the day I can say "if you like" to someone. I may not be able to return that umbrella, but I feel I can return the kindness.
# Membaca soal informasi | Reading information questions
. Baca **pertanyaannya dulu**, lalu cari syaratnya di teks. Jebakan hampir selalu ada setelah ただし, なお, dan {場合|ばあい}は. | Read **the question first**, then hunt for the condition. The trap nearly always sits after ただし, なお or {場合|ばあい}は.
? Teks 1: siapa yang **nggak** bisa ikut? | Text 1: who **cannot** join? | Yang tinggal di kota lain tapi bekerja di sini / Warga yang sudah pernah ikut / *Warga kota lain yang bekerja di kota lain | Syaratnya tinggal **atau** bekerja di kota ini. Yang sudah pernah ikut cuma nggak diprioritaskan. | You must live **or** work in the city. Repeaters merely lack priority.
? Teks 1: apa yang harus dibawa? | Text 1: what must you bring? | Bahan masakan / *Celemek / Nggak ada | エプロンは{各自|かくじ}で = masing-masing. | エプロンは{各自|かくじ}で = each their own.
? Teks 1: datang tiga kali saja. Biayanya? | Text 1: you attend only three times. The fee? | 3.000 yen / *4.000 yen / 1.000 yen dikembalikan | {欠席|けっせき}された{場合|ばあい}も... お{返|かえ}しできません. | {欠席|けっせき}された{場合|ばあい}も... お{返|かえ}しできません.
? Teks 2: kenapa penulis membawa **dua** payung? | Text 2: why does the writer carry **two** umbrellas? | Sering hilang / Untuk dikembalikan ke nenek itu / *Supaya bisa meminjamkan ke orang lain | Menantikan hari bisa bilang 「よかったら」. | Looking forward to saying 「よかったら」.
? Teks 2: 「{重|おも}くないと{言|い}えば{嘘|うそ}になる」 berarti... | Text 2: 「{重|おも}くないと{言|い}えば{嘘|うそ}になる」 means... | nggak berat / *sebenarnya berat / penulis suka berbohong | "Kalau kubilang nggak berat, bohong" = berat. | "To say it is not heavy would be a lie" = it is heavy.
`),
];
