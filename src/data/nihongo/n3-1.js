// N3, part 1: patterns grouped by what they do (time, cause, conclusions, contrast, particles).
import { lesson } from './dsl.js';

export const N3_1 = [
  lesson('waktu-n3', ['Waktu: sebelum terlambat, tiap kali, begitu', 'Time: before it is too late, whenever, as soon as'],
    ['うちに, たびに, とたん, 最中に, dan bedanya satu sama lain.', 'うちに, たびに, とたん, 最中に and how they differ.'], `
# Memakai kesempatan | Using the moment
@ 〜うちに | V-る / ている / ない・A・N の + うちに | selagi ・ tanpa sadar selama | while still ・ in the course of
> Dua arti. (1) Lakukan sebelum keadaannya berubah, jadi ada rasa "keburu". (2) Dengan ている: selama itu terjadi perubahan pelan-pelan. {間|あいだ}に cuma menyebut rentang waktu, tanpa rasa mendesak. | Two senses. (1) Do it before the situation changes, with a sense of urgency. (2) With ている: a slow change happens meanwhile. {間|あいだ}に only names a time span, with no urgency.
- {熱|あつ}いうちに{食|た}べてください | Makanlah selagi panas | Eat it while it is hot
- {忘|わす}れないうちに{書|か}いておこう | Kutulis dulu sebelum lupa | I'll write it down before I forget
- {話|はな}しているうちに、{仲良|なかよ}くなった | Lama-lama ngobrol, kami jadi akrab | As we talked, we became friends
@ 〜{最中|さいちゅう}に | V-ている / N の + {最中|さいちゅう}に | tepat di tengah-tengah | right in the middle of
> Biasanya ada gangguan yang datang. | Usually something interrupts.
- {会議|かいぎ}の{最中|さいちゅう}に{携帯|けいたい}が{鳴|な}った | HP-ku bunyi tepat di tengah rapat | My phone rang right in the middle of the meeting
@ 〜{際|さい}に | V-る / V-た / N の + {際|さい}(に) | pada saat (resmi) | on the occasion of (formal)
- お{降|お}りの{際|さい}は、お{忘|わす}れ{物|もの}にご{注意|ちゅうい}ください | Saat turun, perhatikan barang bawaan Anda | When getting off, please make sure you have your belongings
# Berurutan sangat rapat | One right after the other
@ 〜とたん(に) | V-た + とたん(に) | begitu... langsung | the moment that
> Kejadian kedua mendadak dan mengejutkan. Nggak bisa diikuti rencana, perintah, atau ajakan. | The second event is sudden and surprising. It cannot be a plan, command or invitation.
- {立|た}ち{上|あ}がったとたん、{目|め}の{前|まえ}が{暗|くら}くなった | Begitu berdiri, pandanganku jadi gelap | The moment I stood up, everything went dark
@ 〜{次第|しだい} | V-ます / N + {次第|しだい} | segera setelah (resmi) | as soon as (formal)
> Kebalikan dari とたん: yang di belakang justru kehendak atau janji. | The reverse of とたん: what follows is an intention or a promise.
- {分|わ}かり{次第|しだい}、ご{連絡|れんらく}します | Segera setelah tahu, saya kabari | I will contact you as soon as I know
@ 〜て{以来|いらい} | V-て / N + {以来|いらい} | sejak (sampai sekarang terus) | ever since
- {卒業|そつぎょう}して{以来|いらい}、{彼|かれ}に{会|あ}っていない | Sejak lulus aku belum bertemu dia lagi | I have not seen him since graduation
@ 〜てからでないと | V-て + からでないと / からでなければ | kalau belum..., nggak bisa | not until
> Bagian belakang selalu negatif atau berarti "nggak bisa". | The second half is always negative or means "cannot".
- {親|おや}に{聞|き}いてからでないと、{決|き}められません | Aku nggak bisa memutuskan sebelum tanya orang tua | I can't decide until I have asked my parents
@ 〜ところに・〜ところへ・〜ところを | V-ている / V-た + ところに | tepat saat... (datang, ketahuan) | just as (something arrived, was seen)
> に / へ kalau sesuatu datang, を kalau dilihat, ditangkap, ditolong. | に / へ when something arrives; を when seen, caught or helped.
- {出|で}かけようとしたところに、{客|きゃく}が{来|き}た | Tepat waktu mau pergi, ada tamu | A visitor came just as I was about to leave
- {寝|ね}ているところを{写真|しゃしん}に{撮|と}られた | Aku difoto waktu sedang tidur | I was photographed while asleep
# Berulang | Repetition
@ 〜たびに | V-る / N の + たびに | setiap kali | every time
- この{曲|きょく}を{聞|き}くたびに、{昔|むかし}を{思|おも}い{出|だ}す | Tiap dengar lagu ini aku teringat masa lalu | Every time I hear this song I remember the old days
@ 〜ごとに・〜おきに | jumlah / N + ごとに ・ jumlah + おきに | tiap... ・ selang... | every... ・ at intervals of
> Untuk hari, bedanya nyata: {二日|ふつか}ごとに tiap dua hari, {二日|ふつか}おきに selang dua hari (jadi tiap tiga hari). | With days the difference is real: {二日|ふつか}ごとに is every two days, {二日|ふつか}おきに skips two days (every third day).
- バスは{十分|じゅっぷん}おきに{来|き}ます | Bus datang tiap sepuluh menit | The bus comes at ten-minute intervals
@ 〜ぶりに | lama waktu + ぶり | setelah sekian lama | for the first time in
- {五年|ごねん}ぶりに{国|くに}へ{帰|かえ}った | Aku pulang kampung setelah lima tahun | I went home for the first time in five years
@ 〜ついでに | V-る / V-た / N の + ついでに | sekalian | while one is at it
- {買|か}い{物|もの}のついでに{銀行|ぎんこう}に{寄|よ}った | Sekalian belanja aku mampir ke bank | I stopped by the bank while out shopping
? ドアを{開|あ}けた___、{猫|ねこ}が{飛|と}び{出|だ}した。 | ドアを{開|あ}けた___、{猫|ねこ}が{飛|と}び{出|だ}した。 | うちに / *とたん / {際|さい}に | Mendadak dan mengejutkan setelah V-た. | Sudden and surprising after V-た.
? {明|あか}るい___{帰|かえ}りましょう。 | {明|あか}るい___{帰|かえ}りましょう。 | {間|あいだ} / *うちに / たびに | Sebelum keburu gelap. | Before it gets dark.
? {準備|じゅんび}が{出来|でき}___、{出発|しゅっぱつ}します。 | {準備|じゅんび}が{出来|でき}___、{出発|しゅっぱつ}します。 | たとたん / *{次第|しだい} / るうちに | Diikuti rencana, jadi {次第|しだい}. とたん nggak bisa diikuti kehendak. | An intention follows, so {次第|しだい}. とたん cannot be followed by intention.
? お{金|かね}を{払|はら}って___、{商品|しょうひん}はお{渡|わた}しできません。 | お{金|かね}を{払|はら}って___、{商品|しょうひん}はお{渡|わた}しできません。 | {以来|いらい} / から / *からでないと | Bagian belakangnya "nggak bisa". | The second half is "cannot".
? {一日|いちにち}おきに{薬|くすり}を{飲|の}む berarti minum obat... | {一日|いちにち}おきに{薬|くすり}を{飲|の}む means taking medicine... | tiap hari / *selang satu hari / sekali saja | Senin, Rabu, Jumat, dan seterusnya. | Monday, Wednesday, Friday and so on.
? {隠|かく}れて{食|た}べている___{見|み}られてしまった。 | {隠|かく}れて{食|た}べている___{見|み}られてしまった。 | ところに / *ところを / ところで | Dilihat, jadi を. | Being seen takes を.
`),
  lesson('sebab-n3', ['Sebab: berkat, gara-gara, karena itu', 'Cause: thanks to, because of, hence'],
    ['Memilih kata sebab berarti menunjukkan sikapmu.', 'Your choice of "because" shows your attitude.'], `
# Sebab yang bernada | Causes with a tone
@ 〜おかげで | V-た・A・N の + おかげで | berkat | thanks to
- {先生|せんせい}のおかげで{合格|ごうかく}できました | Berkat guru, aku bisa lulus | Thanks to my teacher I passed
@ 〜せいで・〜せいか | V・A・N の + せいで ・ せいか | gara-gara ・ mungkin karena | because of (blame) ・ perhaps because
> おかげ bisa dipakai menyindir. せいか dipakai kalau sebabnya nggak yakin, dan nadanya bisa netral. | おかげ can be ironic. せいか is for an uncertain cause and can be neutral.
- {電車|でんしゃ}が{遅|おく}れたせいで{遅刻|ちこく}した | Gara-gara kereta telat aku terlambat | I was late because of the train delay
- {年|とし}のせいか、{疲|つか}れやすい | Mungkin karena umur, aku gampang capek | Perhaps it is my age, but I tire easily
@ 〜ため(に) (sebab) | V biasa・A・N の + ため | karena (resmi, tertulis) | because of (formal)
> Kalau bagian depannya bukan kehendak (lampau, sifat, kejadian), ため berarti sebab, bukan tujuan. | When the first part is not intentional (past, adjective, event), ため means cause, not purpose.
- {大雪|おおゆき}のため、{飛行機|ひこうき}が{欠航|けっこう}になった | Karena salju lebat, penerbangan dibatalkan | The flight was cancelled due to heavy snow
@ 〜ものだから・〜もので | biasa / な + ものだから ・ もので | soalnya (membela diri) | because, you see (excuse)
- {道|みち}が{混|こ}んでいたものですから、{遅|おく}れてすみません | Maaf telat, soalnya jalannya macet | Sorry I am late, you see the roads were jammed
@ 〜もん・〜んだもん | kalimat + もん | habisnya... (manja) | but... (childish)
- だって、{眠|ねむ}いんだもん | Habisnya ngantuk | But I'm sleepy
# Sebab yang dinalar | Reasoned causes
@ 〜ことから | V・A・N である + ことから | berdasarkan, karena itulah | from the fact that
> Dipakai untuk asal nama dan dasar kesimpulan. | Used for the origin of names and grounds for a conclusion.
- {富士山|ふじさん}が{見|み}えることから、{富士見町|ふじみちょう}と{呼|よ}ばれる | Disebut Fujimi-cho karena Gunung Fuji kelihatan dari situ | It is called Fujimi-cho because you can see Mount Fuji
@ 〜{上|うえ}に | V・A・N の / である + {上|うえ}に | selain itu, malah juga | on top of that
> Menumpuk hal yang searah: baik dengan baik, buruk dengan buruk. | Stacks things pointing the same way: good with good, bad with bad.
- この{部屋|へや}は{狭|せま}い{上|うえ}に、{日|ひ}も{当|あ}たらない | Kamar ini sempit, nggak kena matahari pula | This room is small and gets no sun on top of that
@ 〜{以上|いじょう}(は)・〜からには | V biasa + | karena sudah... tentu harus | now that, since
> Bagian belakangnya kewajiban atau tekad. | What follows is a duty or a resolve.
- {約束|やくそく}した{以上|いじょう}、{守|まも}らなければならない | Karena sudah janji, harus ditepati | Since I promised, I have to keep it
- やるからには、{勝|か}ちたい | Kalau sudah ikut, aku mau menang | If I am going to do it, I want to win
@ それで・そのため・だから | awal kalimat | jadi, karena itu | so, for that reason
> だから membawa pendapat, dan bisa terdengar menggurui. それで menceritakan akibat. そのため untuk tulisan. | だから carries opinion and may sound pushy. それで narrates the outcome. そのため is for writing.
- {昨日|きのう}は{熱|ねつ}があった。それで{休|やす}んだんです | Kemarin demam. Jadi aku nggak masuk | I had a fever yesterday. So I took the day off
# Hasil | Results
@ 〜{結果|けっか} | V-た / N の + {結果|けっか} | hasilnya | as a result of
- {調|しら}べた{結果|けっか}、{原因|げんいん}が{分|わ}かった | Setelah diselidiki, penyebabnya ketemu | The investigation revealed the cause
@ {結局|けっきょく}・ついに・やっと・とうとう | kata keterangan | akhirnya | in the end, at last
> やっと lega setelah usaha, とうとう dan ついに untuk ujung proses panjang (baik atau buruk), {結局|けっきょく} untuk hasil setelah berbelit, sering mengecewakan. | やっと has relief after effort, とうとう and ついに mark the end of a long process (good or bad), {結局|けっきょく} is the outcome after all that, often a let-down.
- {三時間|さんじかん}{待|ま}ったが、{結局|けっきょく}{彼|かれ}は{来|こ}なかった | Tiga jam kutunggu, ujung-ujungnya dia nggak datang | I waited three hours, but in the end he never came
- やっと{宿題|しゅくだい}が{終|お}わった | Akhirnya PR-ku selesai juga | At last my homework is done
? {友達|ともだち}が{手伝|てつだ}ってくれた___、{早|はや}く{終|お}わった。 | {友達|ともだち}が{手伝|てつだ}ってくれた___、{早|はや}く{終|お}わった。 | せいで / *おかげで / ものだから | Hasil baik yang disyukuri. | A good result you are grateful for.
? {引|ひ}き{受|う}けた___、{最後|さいご}までやります。 | {引|ひ}き{受|う}けた___、{最後|さいご}までやります。 | せいで / {上|うえ}に / *{以上|いじょう} | Diikuti tekad. | A resolve follows.
? {彼|かれ}は{頭|あたま}がいい___、スポーツもできる。 | {彼|かれ}は{頭|あたま}がいい___、スポーツもできる。 | *{上|うえ}に / せいで / {以上|いじょう} | Dua hal baik ditumpuk. | Two good things stacked.
? {事故|じこ}の___、{道|みち}が{混|こ}んでいる。(berita) | {事故|じこ}の___、{道|みち}が{混|こ}んでいる。(news) | もので / *ため / もん | Gaya berita: N の + ため. | News style: N の + ため.
? Mana yang bernada lega? | Which one sounds relieved? | {結局|けっきょく}{終|お}わった / とうとう{終|お}わった / *やっと{終|お}わった | やっと: selesai setelah ditunggu-tunggu. | やっと: finished after long waiting.
`),
  lesson('kesimpulan-n3', ['わけ, はず, に違いない: menarik kesimpulan', 'わけ, はず, に違いない: drawing conclusions'],
    ['Empat kalimat わけ yang mirip, dan cara nggak tertukar.', 'Four look-alike わけ patterns and how to keep them apart.'], `
# Keluarga わけ | The わけ family
. わけ berarti "alasan" atau "jalan logika". Keempat pola di bawah cuma soal di mana letak negatifnya. | わけ means "reason" or "line of logic". The four patterns below differ only in where the negative falls.
@ 〜わけだ | biasa / な + わけだ | pantas, berarti | no wonder, so that means
- {暖房|だんぼう}が{消|き}えている。{寒|さむ}いわけだ | Pemanasnya mati. Pantas dingin | The heating is off. No wonder it is cold
@ 〜わけがない | biasa / な + わけがない | mustahil | there is no way that
> Logikanya **nggak ada**: penolakan total. | The logic **does not exist**: total denial.
- そんなに{安|やす}いわけがない | Mana mungkin semurah itu | There is no way it is that cheap
@ 〜わけではない | biasa / な・という + わけではない | bukan berarti | it does not mean that
> Menolak **kesimpulan**, cuma sebagian. Sering bersama いつも, {全部|ぜんぶ}, {必|かなら}ずしも. | Denies the **conclusion**, only in part. Often with いつも, {全部|ぜんぶ}, {必|かなら}ずしも.
- {嫌|きら}いなわけではないが、あまり{食|た}べない | Bukan berarti nggak suka, cuma jarang makan | It is not that I dislike it, I just rarely eat it
@ 〜わけにはいかない | V-る / V-ない + わけにはいかない | nggak bisa (karena keadaan, rasa tanggung jawab) | cannot (socially, morally)
> Bukan soal mampu. Bentuk ないわけにはいかない: mau nggak mau harus. | Not about ability. ないわけにはいかない: have no choice but to.
- {大事|だいじ}な{試験|しけん}だから、{休|やす}むわけにはいかない | Ini ujian penting, jadi nggak bisa bolos | It is an important exam, so I can't miss it
- {社長|しゃちょう}の{誘|さそ}いだから、{行|い}かないわけにはいかない | Yang mengajak direktur, jadi mau nggak mau pergi | The president invited me, so I have to go
# Yakin dan kurang yakin | Sure and not so sure
@ 〜に{違|ちが}いない | biasa / N + に{違|ちが}いない | pasti (dugaan kuat) | must be
> はず berdasar fakta atau jadwal. に{違|ちが}いない keyakinan pribadi, sering dari firasat. | はず rests on facts or schedules. に{違|ちが}いない is a personal conviction, often a hunch.
- {電気|でんき}がついている。{誰|だれ}かいるに{違|ちが}いない | Lampunya nyala. Pasti ada orang | The light is on. Someone must be there
@ 〜はずがない・〜ないはずだ | biasa / の / な + | mustahil ・ seharusnya nggak | cannot be ・ should not be
- {彼|かれ}が{嘘|うそ}をつくはずがない | Nggak mungkin dia bohong | He could not possibly lie
@ 〜はずだった | biasa + はずだった | seharusnya (tapi nggak jadi) | was supposed to
- {今日|きょう}{届|とど}くはずだったのに | Padahal seharusnya sampai hari ini | It was supposed to arrive today
@ 〜とは{限|かぎ}らない | biasa / N + とは{限|かぎ}らない | belum tentu | not necessarily
- {高|たか}い{物|もの}がいい{物|もの}とは{限|かぎ}らない | Barang mahal belum tentu bagus | Expensive things are not necessarily good
@ 〜ことはない | V-る + ことはない | nggak perlu | there is no need to
> Menenangkan atau menasihati. Beda dengan ことがない, "nggak pernah". | Reassures or advises. Different from ことがない, "never".
- {心配|しんぱい}することはないよ | Nggak usah khawatir | You needn't worry
@ 〜ないことはない | V-ない / A くない + ことはない | bukan nggak bisa, bisa sih | it is not that... not
- {食|た}べられないことはないが、{好|す}きではない | Bisa sih dimakan, tapi aku nggak suka | I can eat it, but I don't like it
@ 〜しかない | V-る + しかない | nggak ada jalan lain selain | have no choice but
- バスがないから、{歩|ある}くしかない | Nggak ada bus, jadi terpaksa jalan | There is no bus, so we have to walk
@ 〜ざるを{得|え}ない・〜ずにはいられない | V-ない tanpa ない + (する → せざる / せずに) | terpaksa ・ nggak tahan untuk nggak | cannot avoid ・ cannot help
> しかない menimbang pilihan. ざるを{得|え}ない dipaksa keadaan, resmi. ずにはいられない didorong perasaan. | しかない weighs options. ざるを{得|え}ない is forced by circumstances and formal. ずにはいられない is driven by feeling.
- あの{映画|えいが}を{見|み}ると{泣|な}かずにはいられない | Tiap nonton film itu aku nggak bisa menahan tangis | I can't help crying at that film
? {一度|いちど}{負|ま}けただけだ。{弱|よわ}い___。 | {一度|いちど}{負|ま}けただけだ。{弱|よわ}い___。 | わけだ / *わけではない / わけにはいかない | Menolak kesimpulan "berarti lemah". | Denies the conclusion "so he is weak".
? {借|か}りたお{金|かね}だから、{返|かえ}さない___。 | {借|か}りたお{金|かね}だから、{返|かえ}さない___。 | わけがない / わけではない / *わけにはいかない | Kewajiban moral: mau nggak mau harus. | A moral duty: no choice but to.
? {鍵|かぎ}は{私|わたし}が{持|も}っている。{彼|かれ}が{入|はい}れる___。 | {鍵|かぎ}は{私|わたし}が{持|も}っている。{彼|かれ}が{入|はい}れる___。 | *わけがない / わけではない / しかない | Mustahil secara logika. | Logically impossible.
? わざわざ{行|い}く___。{電話|でんわ}で{十分|じゅうぶん}だ。 | わざわざ{行|い}く___。{電話|でんわ}で{十分|じゅうぶん}だ。 | しかない / *ことはない / ことがない | V-る ことはない = nggak perlu. | V-る ことはない = no need.
? お{金持|かねも}ちが{幸|しあわ}せだ___。 | お{金持|かねも}ちが{幸|しあわ}せだ___。 | に{違|ちが}いない / *とは{限|かぎ}らない / はずだった | Belum tentu. | Not necessarily.
? {日本|にほん}に{三年|さんねん}{住|す}んでいたんですか。{上手|じょうず}な___ですね。 | {日本|にほん}に{三年|さんねん}{住|す}んでいたんですか。{上手|じょうず}な___ですね。 | *わけ / はずがない / こと | Pantas saja pandai. | No wonder you are good.
`),
  lesson('lawan-n3', ['Lawan arah: padahal, meski, sebaliknya', 'Contrast: although, even if, on the other hand'],
    ['くせに, としても, 反面, かわりに, dan harapan yang meleset.', 'くせに, としても, 反面, かわりに and missed expectations.'], `
# Padahal | Although
@ 〜くせに | V・A・A な・N の + くせに | padahal (menyalahkan) | even though (reproach)
> のに untuk kecewa secara umum, くせに khusus menyerang orangnya. Subjek kedua bagian harus sama. | のに is general disappointment; くせに attacks the person. Both halves share one subject.
- {知|し}っているくせに、{教|おし}えてくれない | Padahal tahu, tapi nggak mau kasih tahu | He knows but won't tell me
@ 〜といっても | biasa / N + といっても | walaupun dibilang... (kenyataannya kecil) | although I say
- {料理|りょうり}ができるといっても、{卵焼|たまごや}きぐらいです | Bisa masak sih, tapi cuma telur dadar | I can cook, but only omelettes really
@ 〜にしては・〜わりに(は) | N / V + にしては ・ V・A・N の + わりに | untuk ukuran..., nggak sebanding dengan | for (a...), considering
> にしては butuh patokan yang jelas (umur 10 tahun, pertama kali). わりに bisa dengan patokan yang samar (mahal, umurnya). | にしては needs a definite standard (aged ten, first time). わりに accepts a vague one (expensive, one's age).
- {初|はじ}めてにしては{上手|じょうず}だ | Untuk yang pertama kali, ini bagus | That is good for a first try
- {値段|ねだん}のわりに{美味|おい}しくない | Nggak seenak harganya | It is not good for the price
@ 〜ながら(も) | V-ます / A い / N + ながら(も) | meskipun | although, while
- {残念|ざんねん}ながら、{参加|さんか}できません | Sayangnya aku nggak bisa ikut | Unfortunately I cannot take part
# Kalaupun | Even if
@ たとえ〜ても | たとえ + V-て / A くて / N で + も | sekalipun | even if
- たとえ{反対|はんたい}されても、{行|い}くつもりだ | Sekalipun ditentang, aku tetap pergi | Even if they object, I intend to go
@ 〜としても・〜としたら・〜とすれば | biasa + | andaikan pun ・ andaikan | even supposing ・ supposing
- {今|いま}{出|で}たとしても、{間|ま}に{合|あ}わない | Andaikan berangkat sekarang pun, nggak keburu | Even if we left now, we would not make it
- {宝|たから}くじが{当|あ}たったとしたら、{何|なに}をしますか | Andaikan menang lotre, kamu mau apa? | Supposing you won the lottery, what would you do?
@ いくら〜ても・どんなに〜ても | + V-て / A くて + も | seberapa pun | however much
- いくら{考|かんが}えても{分|わ}からない | Dipikir seperti apa pun tetap nggak paham | However much I think, I don't get it
# Dua sisi | Two sides
@ 〜{反面|はんめん}・〜{一方|いっぽう}(で) | V・A・な / である + | di satu sisi... di sisi lain | while, on the other hand
> {反面|はんめん}: dua sifat berlawanan dari **satu** hal. {一方|いっぽう}で: dua hal berjalan bersamaan, nggak harus berlawanan. | {反面|はんめん}: opposite sides of **one** thing. {一方|いっぽう}で: two things side by side, not necessarily opposed.
- {便利|べんり}な{反面|はんめん}、{危険|きけん}もある | Praktis, tapi ada bahayanya juga | It is convenient but also has its dangers
- {母|はは}は{仕事|しごと}をする{一方|いっぽう}で、{大学|だいがく}にも{通|かよ}っている | Ibu bekerja, dan di saat yang sama juga kuliah | My mother works while also attending university
@ 〜{一方|いっぽう}だ | V-る + {一方|いっぽう}だ | makin lama makin | keep on ...ing
> Cuma satu arah perubahan, biasanya memburuk. | A one-way change, usually for the worse.
- {物価|ぶっか}は{上|あ}がる{一方|いっぽう}だ | Harga-harga naik terus | Prices just keep rising
@ 〜のに{対|たい}して | V・A な・N (な) + のに{対|たい}して | sedangkan | whereas
- {兄|あに}が{静|しず}かなのに{対|たい}して、{弟|おとうと}はうるさい | Kakaknya pendiam, sedangkan adiknya berisik | The elder brother is quiet, whereas the younger is noisy
@ 〜{代|か}わりに | V・A・N の + {代|か}わりに | sebagai ganti, sebagai imbalan | instead of, in return for
- {部長|ぶちょう}の{代|か}わりに{会議|かいぎ}に{出|で}た | Aku ikut rapat menggantikan kepala bagian | I attended the meeting in place of the manager
- {英語|えいご}を{教|おし}える{代|か}わりに、{日本語|にほんご}を{教|おし}えてもらう | Aku mengajar bahasa Inggris, imbalannya diajari bahasa Jepang | I teach English and am taught Japanese in return
@ 〜どころか | V・A・N + どころか | jangankan..., malah | far from
- {貯金|ちょきん}どころか、{借金|しゃっきん}がある | Jangankan tabungan, malah punya utang | Far from having savings, I have debts
? {子供|こども}の___、{生意気|なまいき}なことを{言|い}うな。 | {子供|こども}の___、{生意気|なまいき}なことを{言|い}うな。 | わりに / *くせに / {反面|はんめん} | Menyalahkan orangnya. | Reproaches the person.
? {彼女|かのじょ}は{十歳|じゅっさい}___、{背|せ}が{高|たか}い。 | {彼女|かのじょ}は{十歳|じゅっさい}___、{背|せ}が{高|たか}い。 | *にしては / くせに / といっても | Patokan jelas: sepuluh tahun. | A definite standard: ten years old.
? {都会|とかい}は{便利|べんり}な___、{家賃|やちん}が{高|たか}い。 | {都会|とかい}は{便利|べんり}な___、{家賃|やちん}が{高|たか}い。 | {一方|いっぽう}だ / *{反面|はんめん} / どころか | Dua sisi berlawanan dari satu hal. | Opposite sides of one thing.
? {病気|びょうき}は{悪|わる}くなる___。 | {病気|びょうき}は{悪|わる}くなる___。 | {代|か}わりだ / {反面|はんめん}だ / *{一方|いっぽう}だ | Terus memburuk. | It only gets worse.
? {雨|あめ}が{止|や}む___、もっと{強|つよ}くなった。 | {雨|あめ}が{止|や}む___、もっと{強|つよ}くなった。 | *どころか / わりに / としても | Jangankan berhenti, malah makin deras. | Far from stopping, it got heavier.
`),
  lesson('partikel-n3', ['さえ, こそ, ばかり, ほど: partikel penekan', 'さえ, こそ, ばかり, ほど: particles of emphasis'],
    ['Partikel kecil yang mengubah seluruh nada kalimat.', 'Small particles that change the tone of the whole sentence.'], `
# Menyorot | Spotlighting
@ 〜さえ | N (に / で) + さえ | bahkan | even
> Contoh yang paling ekstrem, supaya yang lain tersirat. | The most extreme example, so the rest is implied.
- ひらがなさえ{読|よ}めない | Hiragana saja nggak bisa baca | He can't even read hiragana
@ 〜さえ〜ば | N さえ ・ V-ます さえすれば | asalkan | as long as
> Satu syarat itu cukup. | That single condition is enough.
- {時間|じかん}さえあれば、{行|い}きたい | Asalkan ada waktu, aku mau pergi | As long as I have time, I want to go
- {薬|くすり}を{飲|の}みさえすれば{治|なお}る | Asal minum obat, sembuh | You will recover if you just take the medicine
@ 〜こそ・〜からこそ | N + こそ ・ biasa + からこそ | justru | precisely
- {今年|ことし}こそ{合格|ごうかく}したい | Tahun inilah aku mau lulus | This year I really want to pass
- {友達|ともだち}だからこそ、{言|い}うんだ | Justru karena teman, aku bilang begini | I say this precisely because we are friends
@ 〜まで | N + まで | sampai-sampai | even (going that far)
- {家族|かぞく}にまで{笑|わら}われた | Sampai keluargaku pun menertawakan | Even my own family laughed at me
# Melulu dan nggak cuma | Nothing but, not only
@ 〜ばかり・〜てばかりいる | N + ばかり ・ V-て + ばかりいる | melulu | nothing but
> Biasanya mengkritik. だけ netral. | Usually critical. だけ is neutral.
- {弟|おとうと}はゲームばかりしている | Adikku main game melulu | My brother does nothing but play games
- {泣|な}いてばかりいないで、{話|はな}して | Jangan nangis terus, ceritalah | Stop just crying and talk to me
@ 〜だけでなく・〜ばかりでなく・〜ばかりか | + 〜も | nggak cuma... tapi juga | not only... but also
> ばかりか untuk sesuatu yang lebih mengejutkan, dan nggak diikuti ajakan atau perintah. | ばかりか leads to something more surprising and is not followed by a request or command.
- {彼|かれ}は{英語|えいご}だけでなく、{中国語|ちゅうごくご}も{話|はな}せる | Dia nggak cuma bisa bahasa Inggris, tapi juga Mandarin | He speaks not only English but Chinese too
@ 〜はもちろん・〜はもとより | N + | apalagi..., tentu saja | not to mention
- {平日|へいじつ}はもちろん、{週末|しゅうまつ}も{働|はたら}いている | Hari biasa tentu saja, akhir pekan pun aku kerja | I work weekends, not to mention weekdays
@ 〜だけ・〜だけの | V-る / potensial + だけ | sebanyak mungkin, sepadan | as much as
- できるだけ{早|はや}く{返事|へんじ}をください | Balaslah secepat mungkin | Please reply as soon as possible
# Meremehkan | Playing things down
@ なんか・なんて・など | N + なんか / なんて ・ kalimat + なんて | cuma, segala | the likes of
> Untuk diri sendiri terdengar rendah hati, untuk orang lain merendahkan. Kalimat + なんて menunjukkan kaget. | Modest about yourself, dismissive about others. A clause + なんて shows surprise.
- {私|わたし}なんか、まだまだです | Aku sih belum ada apa-apanya | Me? I still have a long way to go
- {一人|ひとり}で{行|い}くなんて、{危|あぶ}ないよ | Pergi sendirian? Bahaya, tahu | Going alone? That is dangerous
# Kadar | Degree
@ 〜くらい・〜ほど | V-る / V-ない / N + | sampai (menggambarkan kadar) | to the extent that
> Sering bisa ditukar. くらい bisa untuk hal sepele, ほど untuk kadar yang tinggi. | Often interchangeable. くらい can be for trivial things, ほど for a high degree.
- {死|し}ぬほど{疲|つか}れた | Capek setengah mati | I am dead tired
- {挨拶|あいさつ}くらいしなさい | Setidaknya beri salam | At least say hello
@ 〜ほど〜ない・〜くらい〜はない | N ほど / くらい + N はない | nggak ada yang se- | nothing is as... as
- {健康|けんこう}ほど{大切|たいせつ}な{物|もの}はない | Nggak ada yang sepenting kesehatan | Nothing is as important as health
@ 〜ば〜ほど | V-ば V-る ほど ・ A ければ A い ほど | makin... makin... | the more... the more...
- {考|かんが}えれば{考|かんが}えるほど、{分|わ}からなくなる | Makin dipikir makin bingung | The more I think, the less I understand
@ 〜くらいなら | V-る + くらいなら | daripada harus..., lebih baik | rather than
- {彼|かれ}に{頼|たの}むくらいなら、{自分|じぶん}でやる | Daripada minta tolong dia, mending kukerjakan sendiri | I would rather do it myself than ask him
? {水|みず}___あれば、{三日|みっか}は{生|い}きられる。 | {水|みず}___あれば、{三日|みっか}は{生|い}きられる。 | こそ / *さえ / まで | さえ〜ば: asalkan. | さえ〜ば: as long as.
? {彼|かれ}は{文句|もんく}を{言|い}って___いる。 | {彼|かれ}は{文句|もんく}を{言|い}って___いる。 | だけ / ほど / *ばかり | てばかりいる: melulu. | てばかりいる: nothing but.
? {練習|れんしゅう}すれ___{上手|じょうず}になる。 | {練習|れんしゅう}すれ___{上手|じょうず}になる。 | ばさえ / *ばするほど / ばこそ | Makin latihan makin pandai. | The more you practise, the better.
? {難|むずか}しい___、やる{価値|かち}がある。 | {難|むずか}しい___、やる{価値|かち}がある。 | *からこそ / くらいなら / さえ | Justru karena sulit. | Precisely because it is hard.
? {途中|とちゅう}で{止|や}める___、{始|はじ}めない{方|ほう}がいい。 | {途中|とちゅう}で{止|や}める___、{始|はじ}めない{方|ほう}がいい。 | だけでなく / ほど / *くらいなら | Daripada berhenti di tengah jalan. | Rather than quitting halfway.
? {今度|こんど}___{負|ま}けないぞ。 | {今度|こんど}___{負|ま}けないぞ。 | さえ / *こそ / ばかり | Tekad: kali inilah. | Resolve: this time for sure.
`),
  lesson('partikel-gabungan', ['について, に対して, によって: partikel gabungan', 'について, に対して, によって: compound particles'],
    ['Bahasa berita, laporan, dan soal bacaan N3.', 'The language of news, reports and N3 reading passages.'], `
# Topik, sasaran, sudut pandang | Topic, target, viewpoint
. Tiga ini paling sering tertukar: について isi pembicaraan, に{対|たい}して arah sikap, にとって penilaian dari sudut seseorang. | These three get mixed up most: について is the content, に{対|たい}して the direction of an attitude, にとって a judgement from someone's viewpoint.
@ 〜について・〜に{関|かん}して | N + | tentang | about, concerning
> に{関|かん}して lebih resmi. Di depan N: についての N, に{関|かん}する N. | に{関|かん}して is more formal. Before a noun: についての N, に{関|かん}する N.
- {日本|にほん}の{歴史|れきし}について{調|しら}べている | Aku sedang meneliti sejarah Jepang | I am researching Japanese history
@ 〜に{対|たい}して | N + に{対|たい}して | terhadap | toward, against
- お{客様|きゃくさま}に{対|たい}して{失礼|しつれい}なことを{言|い}うな | Jangan berkata kasar kepada pelanggan | Do not be rude to customers
@ 〜にとって | N (orang, kelompok) + にとって | bagi | for, from the viewpoint of
> Diikuti penilaian ({大切|たいせつ}だ, {難|むずか}しい), bukan tindakan. | Followed by a judgement ({大切|たいせつ}だ, {難|むずか}しい), not an action.
- {私|わたし}にとって、{家族|かぞく}が{一番|いちばん}{大切|たいせつ}です | Bagiku keluarga yang terpenting | For me, family matters most
@ 〜として | N + として | sebagai | as
- {留学生|りゅうがくせい}として{日本|にほん}に{来|き}た | Aku datang ke Jepang sebagai mahasiswa asing | I came to Japan as an international student
# によって dan empat artinya | によって and its four meanings
@ 〜によって・〜による | N + | tergantung ・ dengan cara ・ oleh ・ karena | depending on ・ by means of ・ by ・ due to
- {国|くに}によって{習慣|しゅうかん}が{違|ちが}う | Kebiasaan berbeda tergantung negaranya | Customs differ from country to country
- {話|はな}し{合|あ}いによって{解決|かいけつ}した | Diselesaikan lewat musyawarah | It was settled by discussion
- {台風|たいふう}による{被害|ひがい}が{大|おお}きかった | Kerusakan akibat topan besar | The damage caused by the typhoon was great
@ 〜によると・〜によれば | N + によると + 〜そうだ | menurut (sumber) | according to
- {天気予報|てんきよほう}によると、{明日|あした}は{雪|ゆき}だそうだ | Menurut prakiraan cuaca, besok salju | According to the forecast, it will snow tomorrow
# Tempat, waktu, rentang | Place, time, range
@ 〜において・〜における | N + | di, dalam (resmi) | in, at (formal)
- {会議|かいぎ}は{東京|とうきょう}において{行|おこな}われた | Rapat diadakan di Tokyo | The conference was held in Tokyo
@ 〜から〜にかけて | N から N にかけて | sekitar dari... sampai... | from... through...
> Batasnya kabur, beda dengan から〜まで. | The limits are vague, unlike から〜まで.
- {今夜|こんや}から{明日|あした}の{朝|あさ}にかけて{雨|あめ}が{降|ふ}るでしょう | Hujan akan turun dari malam ini sampai besok pagi | Rain is expected from tonight into tomorrow morning
@ 〜を{通|つう}じて・〜を{通|とお}して | N + | melalui ・ sepanjang | through ・ throughout
- {友人|ゆうじん}を{通|つう}じて{知|し}り{合|あ}った | Kami kenal lewat teman | We met through a friend
@ 〜を{中心|ちゅうしん}に・〜をはじめ | N + | berpusat pada ・ mulai dari, terutama | centred on ・ starting with
- {東京|とうきょう}をはじめ、{大都市|だいとし}で{人気|にんき}がある | Populer di kota besar, terutama Tokyo | It is popular in big cities, Tokyo above all
# Seiring dan dibandingkan | Along with and compared to
@ 〜につれて・〜にしたがって | V-る / N + | seiring | as, in proportion to
> Dua perubahan yang berjalan bersama. にしたがって juga berarti "menurut (aturan)". | Two changes moving together. にしたがって also means "in accordance with".
- {時間|じかん}が{経|た}つにつれて、{忘|わす}れていく | Seiring waktu, aku melupakannya | I forget as time passes
@ 〜とともに・〜に{伴|ともな}って | N / V-る + | bersama, seiring | together with, accompanying
- {人口|じんこう}の{増加|ぞうか}に{伴|ともな}って、{問題|もんだい}も{増|ふ}えた | Seiring pertumbuhan penduduk, masalah juga bertambah | Problems grew along with the population
@ 〜に{比|くら}べて | N + に{比|くら}べて | dibandingkan | compared with
- {去年|きょねん}に{比|くら}べて{寒|さむ}い | Dibanding tahun lalu, lebih dingin | It is cold compared with last year
@ 〜に{加|くわ}えて・〜に{代|か}わって | N + | ditambah ・ menggantikan | in addition to ・ in place of
- {社長|しゃちょう}に{代|か}わって、ご{挨拶|あいさつ}いたします | Mewakili direktur, saya menyampaikan salam | I would like to say a few words on behalf of the president
# Dasar dan kebalikan | Basis and opposite
@ 〜に{基|もと}づいて・〜をもとに | N + | berdasarkan ・ berbahan dari | based on ・ drawing on
> に{基|もと}づいて mengikuti aturan atau data. をもとに mengolahnya jadi sesuatu yang baru. | に{基|もと}づいて follows rules or data. をもとに turns it into something new.
- {事実|じじつ}に{基|もと}づいて{書|か}かれた{小説|しょうせつ} | novel yang ditulis berdasarkan kenyataan | a novel based on facts
@ 〜に{反|はん}して | N ({予想|よそう}, {期待|きたい}, {規則|きそく}) + | berlawanan dengan | contrary to
- {予想|よそう}に{反|はん}して、{簡単|かんたん}だった | Di luar dugaan, ternyata mudah | Contrary to expectations, it was easy
? この{問題|もんだい}は{子供|こども}___{難|むずか}しすぎる。 | この{問題|もんだい}は{子供|こども}___{難|むずか}しすぎる。 | に{対|たい}して / *にとって / について | Penilaian dari sudut anak. | A judgement from the child's viewpoint.
? {人|ひと}___{考|かんが}え{方|かた}が{違|ちが}う。 | {人|ひと}___{考|かんが}え{方|かた}が{違|ちが}う。 | *によって / によると / として | Tergantung orangnya. | It depends on the person.
? {親|おや}___そんな{態度|たいど}はよくない。 | {親|おや}___そんな{態度|たいど}はよくない。 | にとって / *に{対|たい}して / において | Arah sikap. | Direction of an attitude.
? {新聞|しんぶん}___、{事故|じこ}の{原因|げんいん}はまだ{分|わ}からないそうだ。 | {新聞|しんぶん}___、{事故|じこ}の{原因|げんいん}はまだ{分|わ}からないそうだ。 | によって / に{関|かん}して / *によると | Sumber berita + そうだ. | Source of information + そうだ.
? {年|とし}を{取|と}る___、{体|からだ}が{弱|よわ}くなる。 | {年|とし}を{取|と}る___、{体|からだ}が{弱|よわ}くなる。 | に{比|くら}べて / *につれて / に{反|はん}して | Dua perubahan bersamaan. | Two changes together.
? {期待|きたい}___、{結果|けっか}は{悪|わる}かった。 | {期待|きたい}___、{結果|けっか}は{悪|わる}かった。 | に{基|もと}づいて / に{加|くわ}えて / *に{反|はん}して | Kebalikan dari harapan. | The opposite of what was hoped.
`),
  lesson('bacaan-n3-1', ['Membaca N3: opini dan penjelasan', 'N3 reading: opinion and explanation'],
    ['Dua teks sepanjang soal ujian, dengan pertanyaan jenis JLPT.', 'Two exam-length texts with JLPT-type questions.'], `
# Teks 1: menghafal dan melupakan | Text 1: remembering and forgetting
~ {新|あたら}しい{言葉|ことば}を{覚|おぼ}えても、すぐに{忘|わす}れてしまう。そう{言|い}って、{自分|じぶん}は{記憶力|きおくりょく}が{悪|わる}いと{思|おも}い{込|こ}んでいる{人|ひと}は{多|おお}い。しかし、{忘|わす}れることは{決|けっ}して{悪|わる}いことではない。{脳|のう}は、{使|つか}わない{情報|じょうほう}を{捨|す}てることによって、{大切|たいせつ}な{情報|じょうほう}を{使|つか}いやすくしているのである。 | Menghafal kata baru pun langsung lupa. Banyak orang berkata begitu dan yakin daya ingatnya buruk. Namun lupa sama sekali bukan hal buruk. Dengan membuang informasi yang nggak dipakai, otak membuat informasi penting lebih mudah digunakan. | Even when you learn new words you forget them at once. Many people say this and are convinced their memory is bad. But forgetting is by no means a bad thing. By discarding information it does not use, the brain makes important information easier to use.
~ では、どうすれば「{大切|たいせつ}な{情報|じょうほう}」だと{脳|のう}に{分|わ}からせることができるだろうか。{答|こた}えは{簡単|かんたん}で、{忘|わす}れかけた{頃|ころ}にもう{一度|いちど}{思|おも}い{出|だ}せばいい。{覚|おぼ}えた{直後|ちょくご}に{何度|なんど}も{見直|みなお}すより、{少|すこ}し{時間|じかん}を{置|お}いてから{思|おも}い{出|だ}すほうが、ずっと{効果|こうか}がある。{苦労|くろう}して{思|おも}い{出|だ}すからこそ、{記憶|きおく}は{強|つよ}くなるのだ。 | Lalu bagaimana membuat otak paham bahwa sesuatu itu "informasi penting"? Jawabannya mudah: ingat kembali saat hampir lupa. Mengingat setelah jeda jauh lebih efektif daripada mengulang berkali-kali tepat setelah menghafal. Justru karena susah payah mengingat, ingatan jadi kuat. | So how can you make the brain see something as "important information"? The answer is simple: recall it again just as you are about to forget. Recalling after a gap is far more effective than reviewing over and over right after learning. It is precisely because recalling is hard that memory grows strong.
# Teks 2: bekerja dari rumah | Text 2: working from home
~ {家|いえ}で{働|はたら}く{人|ひと}が{増|ふ}えるにつれて、{通勤|つうきん}の{疲|つか}れがなくなったと{喜|よろこ}ぶ{声|こえ}が{多|おお}く{聞|き}かれるようになった。{確|たし}かに、{満員電車|まんいんでんしゃ}に{乗|の}らずにすむのはありがたい。{空|あ}いた{時間|じかん}を{家族|かぞく}や{趣味|しゅみ}のために{使|つか}えるようになった{人|ひと}もいる。 | Seiring bertambahnya orang yang bekerja di rumah, makin sering terdengar suara senang karena lelahnya perjalanan hilang. Memang, nggak perlu naik kereta penuh sesak itu patut disyukuri. Ada juga yang jadi bisa memakai waktu luangnya untuk keluarga atau hobi. | As more people work from home, one often hears joy that the tiredness of commuting is gone. It is certainly welcome not to have to ride packed trains. Some can now spend the time on family or hobbies.
~ その{一方|いっぽう}で、{仕事|しごと}と{生活|せいかつ}の{区別|くべつ}がつかなくなったという{悩|なや}みもある。{会社|かいしゃ}にいれば「お{先|さき}に」と{言|い}って{帰|かえ}れるが、{家|いえ}ではいつまでも{仕事|しごと}を{続|つづ}けてしまいがちだ。{大切|たいせつ}なのは、どこで{働|はたら}くかというより、どこで{終|お}わりにするかを{自分|じぶん}で{決|き}めることではないだろうか。 | Di sisi lain, ada keluhan bahwa batas kerja dan hidup jadi kabur. Di kantor kita bisa pulang sambil bilang "duluan ya", tapi di rumah kita cenderung bekerja terus tanpa henti. Bukankah yang penting itu bukan di mana kita bekerja, melainkan memutuskan sendiri di mana kita berhenti? | On the other hand, some struggle to separate work from life. At the office you can say "see you tomorrow" and leave, but at home it is easy to keep working on and on. Perhaps what matters is less where you work than deciding for yourself where to stop.
# Cara menjawab soal bacaan N3 | How to answer N3 reading questions
. Pendapat penulis hampir selalu ada **setelah** しかし, {一方|いっぽう}で, atau つまり, dan di kalimat berakhiran のだ, のである, ではないだろうか. Kalimat dengan {確|たし}かに biasanya cuma pengakuan sebelum dibantah. | The writer's view nearly always comes **after** しかし, {一方|いっぽう}で or つまり, and in sentences ending in のだ, のである or ではないだろうか. A sentence with {確|たし}かに is usually a concession before the rebuttal.
! 「〜ではないだろうか」 bentuknya pertanyaan negatif, tapi artinya **pendapat**: "menurutku begitulah". | 「〜ではないだろうか」 looks like a negative question but states an **opinion**: "I think it is so".
? Teks 1: menurut penulis, lupa itu... | Text 1: according to the writer, forgetting is... | tanda ingatan buruk / *cara otak menjaga informasi penting / akibat kurang tidur | Lihat kalimat setelah しかし dan akhiran のである. | See the sentence after しかし and the ending のである.
? Teks 1: cara yang paling efektif? | Text 1: which method is most effective? | Mengulang tepat setelah menghafal / Menulis berkali-kali / *Mengingat saat hampir lupa | {忘|わす}れかけた{頃|ころ}に = saat hampir lupa. | {忘|わす}れかけた{頃|ころ}に = when about to forget.
? Teks 2: 「{乗|の}らずにすむ」 berarti... | Text 2: 「{乗|の}らずにすむ」 means... | *nggak perlu naik / terpaksa naik / nggak bisa naik | ずにすむ = selesai tanpa harus. | ずにすむ = get by without having to.
? Teks 2: yang paling ingin disampaikan penulis: | Text 2: the writer's main point: | Kerja di rumah lebih baik / Kerja di kantor lebih baik / *Tentukan sendiri kapan berhenti | Pendapatnya ada di kalimat terakhir, ではないだろうか. | The opinion is in the last sentence, ではないだろうか.
? Teks 2: 「{続|つづ}けてしまいがち」 menyiratkan... | Text 2: 「{続|つづ}けてしまいがち」 implies... | sengaja melanjutkan / *cenderung keterusan / sudah selesai | てしまう + がち: kecenderungan yang nggak diinginkan. | てしまう + がち: an unwanted tendency.
`),
];
