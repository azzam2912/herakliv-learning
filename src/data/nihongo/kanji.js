// Kanji for N5 to N3. One per line:
//   kanji|on|kun|arti|meaning|example|arti|meaning
// In the example, "漢字:かんじ" is a reading and "+" joins parts: お+茶:ちゃ, 打:う+つ.
// The level lists follow the common unofficial ones (JLPT publishes none since 2010).
// The card id is the kanji itself, so entries may move freely.
const N5 = `
四|シ|よん・よっ(つ)|empat|four|四人:よにん|empat orang|four people
五|ゴ|いつ(つ)|lima|five|五日:いつか|tanggal 5, lima hari|the 5th, five days
六|ロク|むっ(つ)|enam|six|六月:ろくがつ|Juni|June
七|シチ|なな(つ)|tujuh|seven|七日:なのか|tanggal 7, tujuh hari|the 7th, seven days
八|ハチ|やっ(つ)|delapan|eight|八百屋:やおや|toko sayur|greengrocer
九|キュウ・ク|ここの(つ)|sembilan|nine|九時:くじ|jam 9|nine o'clock
万|マン||sepuluh ribu|ten thousand|一万円:いちまんえん|10.000 yen|10,000 yen
今|コン|いま|sekarang|now|今週:こんしゅう|minggu ini|this week
休|キュウ|やす(む)|istirahat, libur|rest, holiday|休日:きゅうじつ|hari libur|day off
何|カ|なに・なん|apa|what|何時:なんじ|jam berapa|what time
先|セン|さき|dulu, ujung|ahead, previous|先週:せんしゅう|minggu lalu|last week
前|ゼン|まえ|depan, sebelum|front, before|午前:ごぜん|pagi (AM)|morning, a.m.
午|ゴ||tengah hari|noon|午後:ごご|siang-malam (PM)|afternoon, p.m.
半|ハン|なか(ば)|setengah|half|半分:はんぶん|separuh|half
友|ユウ|とも|teman|friend|友人:ゆうじん|teman|friend
名|メイ・ミョウ|な|nama|name|名前:なまえ|nama|name
国|コク|くに|negara|country|外国:がいこく|luar negeri|foreign country
外|ガイ|そと・はず(す)|luar|outside|外国人:がいこくじん|orang asing|foreigner
天|テン|あま|langit|heaven, sky|天気:てんき|cuaca|weather
子|シ|こ|anak|child|女:おんな+の+子:こ|anak perempuan|girl
山|サン|やま|gunung|mountain|火山:かざん|gunung api|volcano
川|セン|かわ|sungai|river|川:かわ|sungai|river
年|ネン|とし|tahun|year|去年:きょねん|tahun lalu|last year
後|ゴ・コウ|うし(ろ)・あと|belakang, sesudah|behind, after|後:うし+ろ|belakang|behind
書|ショ|か(く)|menulis|write|辞書:じしょ|kamus|dictionary
校|コウ||sekolah|school|高校:こうこう|SMA|high school
母|ボ|はは|ibu|mother|母:はは|ibuku|my mother
父|フ|ちち|ayah|father|父:ちち|ayahku|my father
毎|マイ||setiap|every|毎朝:まいあさ|setiap pagi|every morning
白|ハク|しろ(い)|putih|white|白:しろ+い|putih|white
聞|ブン|き(く)|mendengar, bertanya|hear, ask|新聞:しんぶん|koran|newspaper
話|ワ|はな(す)|berbicara|speak|会話:かいわ|percakapan|conversation
語|ゴ|かた(る)|bahasa|language|日本語:にほんご|bahasa Jepang|Japanese
読|ドク|よ(む)|membaca|read|読書:どくしょ|membaca buku|reading books
長|チョウ|なが(い)|panjang, kepala|long, chief|社長:しゃちょう|direktur|company president
間|カン|あいだ・ま|antara, selang|interval, between|時間:じかん|waktu|time
雨|ウ|あめ|hujan|rain|大雨:おおあめ|hujan lebat|heavy rain
`;
const N4 = `
不|フ・ブ||tidak|not, un-|不便:ふべん|merepotkan, nggak praktis|inconvenient
世|セイ・セ|よ|dunia, generasi|world, generation|世界:せかい|dunia|world
主|シュ|おも・ぬし|utama, tuan|main, master|主人:しゅじん|suami, tuan rumah|husband, host
事|ジ|こと|hal, urusan|matter, thing|仕事:しごと|pekerjaan|work
京|キョウ||ibu kota|capital|京都:きょうと|Kyoto|Kyoto
仕|シ|つか(える)|melayani|serve|仕方:しかた|cara|way, method
代|ダイ|か(わる)・よ|ganti, generasi|substitute, era|時代:じだい|zaman|era
以|イ||dari titik ini|from this point|以上:いじょう|lebih dari, di atas|or more, above
会|カイ|あ(う)|bertemu, perkumpulan|meet, association|会社:かいしゃ|perusahaan|company
住|ジュウ|す(む)|tinggal|live, dwell|住所:じゅうしょ|alamat|address
体|タイ|からだ|badan|body|体重:たいじゅう|berat badan|body weight
作|サク・サ|つく(る)|membuat|make|作文:さくぶん|karangan|essay
使|シ|つか(う)|memakai|use|大使館:たいしかん|kedutaan besar|embassy
借|シャク|か(りる)|meminjam|borrow|借金:しゃっきん|utang|debt
元|ゲン・ガン|もと|asal, awal|origin|元気:げんき|sehat, semangat|well, lively
兄|ケイ・キョウ|あに|kakak laki-laki|elder brother|兄弟:きょうだい|saudara kandung|siblings
公|コウ|おおやけ|umum, publik|public|公園:こうえん|taman|park
写|シャ|うつ(す)|menyalin, memotret|copy, photograph|写真:しゃしん|foto|photograph
冬|トウ|ふゆ|musim dingin|winter|冬休:ふゆやす+み|libur musim dingin|winter holiday
切|セツ|き(る)|memotong|cut|大切:たいせつ|penting, berharga|important
別|ベツ|わか(れる)|berpisah, lain|separate, other|特別:とくべつ|istimewa|special
力|リョク・リキ|ちから|kekuatan|power|協力:きょうりょく|kerja sama|cooperation
勉|ベン||berusaha|exertion|勉強:べんきょう|belajar|study
動|ドウ|うご(く)|bergerak|move|運動:うんどう|olahraga, gerak|exercise
医|イ||kedokteran|medicine|医者:いしゃ|dokter|doctor
去|キョ・コ|さ(る)|pergi, lampau|leave, past|過去:かこ|masa lalu|the past
古|コ|ふる(い)|lama, kuno|old|中古:ちゅうこ|bekas|second-hand
台|ダイ・タイ||alas, hitungan mesin|stand, counter for machines|台風:たいふう|topan|typhoon
同|ドウ|おな(じ)|sama|same|同時:どうじ|bersamaan|simultaneous
味|ミ|あじ|rasa|taste|意味:いみ|arti|meaning
品|ヒン|しな|barang|goods|食料品:しょくりょうひん|bahan makanan|groceries
員|イン||anggota|member|店員:てんいん|pelayan toko|shop clerk
問|モン|と(う)|bertanya, soal|question|質問:しつもん|pertanyaan|question
図|ズ・ト|はか(る)|gambar, denah|diagram|地図:ちず|peta|map
地|チ・ジ||tanah|ground|地震:じしん|gempa|earthquake
堂|ドウ||aula|hall|食堂:しょくどう|kantin|canteen
場|ジョウ|ば|tempat|place|場所:ばしょ|tempat|place
売|バイ|う(る)|menjual|sell|売店:ばいてん|kios|kiosk
夏|カ|なつ|musim panas|summer|夏休:なつやす+み|libur musim panas|summer holiday
夕|セキ|ゆう|sore|evening|夕方:ゆうがた|sore|early evening
多|タ|おお(い)|banyak|many|多分:たぶん|mungkin|probably
夜|ヤ|よる・よ|malam|night|今夜:こんや|malam ini|tonight
妹|マイ|いもうと|adik perempuan|younger sister|姉妹:しまい|kakak-adik perempuan|sisters
姉|シ|あね|kakak perempuan|elder sister|お+姉:ねえ+さん|kakak perempuan|elder sister
始|シ|はじ(まる)・はじ(める)|mulai|begin|開始:かいし|permulaan|start
字|ジ||huruf|letter, character|漢字:かんじ|kanji|kanji
室|シツ||ruangan|room|教室:きょうしつ|ruang kelas|classroom
家|カ|いえ・や|rumah, keluarga|house, family|家族:かぞく|keluarga|family
少|ショウ|すく(ない)・すこ(し)|sedikit|few, little|少:すこ+し|sedikit|a little
屋|オク|や|toko, atap|shop, roof|部屋:へや|kamar|room
工|コウ・ク||kerajinan, konstruksi|craft, construction|工場:こうじょう|pabrik|factory
帰|キ|かえ(る)|pulang|return home|帰国:きこく|pulang ke negara asal|return to one's country
広|コウ|ひろ(い)|luas|wide|広告:こうこく|iklan|advertisement
店|テン|みせ|toko|shop|店長:てんちょう|manajer toko|shop manager
度|ド|たび|kali, derajat|times, degree|今度:こんど|lain kali, kali ini|next time, this time
建|ケン|た(てる)|membangun|build|建物:たてもの|bangunan|building
弟|テイ・ダイ|おとうと|adik laki-laki|younger brother|弟:おとうと|adik laki-laki|younger brother
強|キョウ|つよ(い)|kuat|strong|強:つよ+い|kuat|strong
待|タイ|ま(つ)|menunggu|wait|期待:きたい|harapan|expectation
心|シン|こころ|hati|heart|中心:ちゅうしん|pusat|centre
思|シ|おも(う)|berpikir|think|不思議:ふしぎ|aneh, ajaib|mysterious
急|キュウ|いそ(ぐ)|buru-buru|hurry|特急:とっきゅう|kereta ekspres|limited express
悪|アク|わる(い)|buruk|bad|悪:わる+い|buruk|bad
意|イ||maksud, pikiran|intention, mind|意見:いけん|pendapat|opinion
手|シュ|て|tangan|hand|手紙:てがみ|surat|letter
持|ジ|も(つ)|memegang, punya|hold, have|気持:きも+ち|perasaan|feeling
教|キョウ|おし(える)|mengajar|teach|教育:きょういく|pendidikan|education
文|ブン・モン||kalimat, tulisan|sentence, writing|文化:ぶんか|budaya|culture
料|リョウ||biaya, bahan|fee, materials|料理:りょうり|masakan|cooking
方|ホウ|かた|arah, cara, orang|direction, way, person|方法:ほうほう|metode|method
旅|リョ|たび|perjalanan|journey|旅館:りょかん|penginapan Jepang|Japanese inn
族|ゾク||suku, keluarga|family, tribe|水族館:すいぞくかん|akuarium|aquarium
早|ソウ|はや(い)|cepat, awal|early|早:はや+い|awal|early
明|メイ|あか(るい)・あ(ける)|terang|bright|説明:せつめい|penjelasan|explanation
映|エイ|うつ(る)|terpantul, tayang|reflect, project|映画:えいが|film|film
春|シュン|はる|musim semi|spring|青春:せいしゅん|masa muda|youth
昼|チュウ|ひる|siang|daytime|昼食:ちゅうしょく|makan siang|lunch
曜|ヨウ||hari dalam minggu|day of the week|曜日:ようび|hari|day of the week
有|ユウ|あ(る)|ada, punya|have, exist|有名:ゆうめい|terkenal|famous
服|フク||pakaian|clothes|洋服:ようふく|baju|clothes
朝|チョウ|あさ|pagi|morning|朝食:ちょうしょく|sarapan|breakfast
業|ギョウ|わざ|usaha, pekerjaan|business, work|授業:じゅぎょう|pelajaran|lesson, class
楽|ガク・ラク|たの(しい)|senang, musik|fun, music|音楽:おんがく|musik|music
歌|カ|うた・うた(う)|lagu|song|歌手:かしゅ|penyanyi|singer
止|シ|と(まる)・や(める)|berhenti|stop|中止:ちゅうし|dibatalkan|cancellation
正|セイ・ショウ|ただ(しい)|benar|correct|正月:しょうがつ|tahun baru|New Year
歩|ホ|ある(く)|berjalan|walk|散歩:さんぽ|jalan-jalan|a walk
死|シ|し(ぬ)|mati|death|必死:ひっし|mati-matian|desperate
注|チュウ|そそ(ぐ)|menuang, fokus|pour, focus|注意:ちゅうい|perhatian, hati-hati|caution
洋|ヨウ||samudra, Barat|ocean, Western|西洋:せいよう|dunia Barat|the West
海|カイ|うみ|laut|sea|海外:かいがい|luar negeri|overseas
漢|カン||Tiongkok (klasik)|China (classical)|漢方薬:かんぽうやく|obat herbal|herbal medicine
牛|ギュウ|うし|sapi|cow|牛肉:ぎゅうにく|daging sapi|beef
物|ブツ・モツ|もの|benda|thing|荷物:にもつ|barang bawaan|luggage
特|トク||khusus|special|特:とく+に|terutama|especially
犬|ケン|いぬ|anjing|dog|子犬:こいぬ|anak anjing|puppy
理|リ||alasan, logika|reason, logic|理由:りゆう|alasan|reason
用|ヨウ|もち(いる)|kegunaan, urusan|use, errand|用事:ようじ|urusan|errand
田|デン|た|sawah|rice field|田:た+んぼ|sawah|rice field
町|チョウ|まち|kota kecil|town|下町:したまち|kawasan kota lama|old downtown
画|ガ・カク||gambar, rencana|picture, plan|計画:けいかく|rencana|plan
界|カイ||batas, dunia|boundary, world|限界:げんかい|batas|limit
病|ビョウ|やまい|penyakit|illness|病気:びょうき|sakit|illness
発|ハツ||berangkat, muncul|depart, emit|発音:はつおん|pelafalan|pronunciation
目|モク|め|mata|eye|目的:もくてき|tujuan|purpose
真|シン|ま|benar, sejati|true|真面目:まじめ|rajin, serius|serious, earnest
着|チャク|き(る)・つ(く)|memakai, tiba|wear, arrive|着物:きもの|kimono|kimono
知|チ|し(る)|tahu|know|知識:ちしき|pengetahuan|knowledge
研|ケン|と(ぐ)|mengasah|polish, hone|研究:けんきゅう|penelitian|research
社|シャ||perusahaan, kuil|company, shrine|神社:じんじゃ|kuil Shinto|Shinto shrine
私|シ|わたし|saya, pribadi|I, private|私立:しりつ|swasta|private (school)
秋|シュウ|あき|musim gugur|autumn|秋:あき|musim gugur|autumn
究|キュウ||mendalami|investigate|研究室:けんきゅうしつ|ruang riset|research lab
空|クウ|そら・あ(く)|langit, kosong|sky, empty|空港:くうこう|bandara|airport
立|リツ|た(つ)|berdiri|stand|国立:こくりつ|milik negara|national (institution)
答|トウ|こた(える)|jawaban|answer|回答:かいとう|jawaban|reply
紙|シ|かみ|kertas|paper|表紙:ひょうし|sampul|cover
終|シュウ|お(わる)|selesai|end|最終:さいしゅう|terakhir|final
習|シュウ|なら(う)|belajar|learn|練習:れんしゅう|latihan|practice
考|コウ|かんが(える)|berpikir|think, consider|参考:さんこう|rujukan|reference
者|シャ|もの|orang|person|若者:わかもの|anak muda|young people
肉|ニク||daging|meat|焼:や+き+肉:にく|daging bakar|grilled meat
自|ジ・シ|みずか(ら)|diri sendiri|self|自分:じぶん|diri sendiri|oneself
色|ショク|いろ|warna|colour|景色:けしき|pemandangan|scenery
花|カ|はな|bunga|flower|花火:はなび|kembang api|fireworks
英|エイ||Inggris, unggul|England, excellent|英語:えいご|bahasa Inggris|English
茶|チャ・サ||teh|tea|喫茶店:きっさてん|kedai kopi|coffee shop
親|シン|おや・した(しい)|orang tua, akrab|parent, intimate|両親:りょうしん|kedua orang tua|parents
言|ゲン・ゴン|い(う)|berkata|say|言葉:ことば|kata, bahasa|word, language
計|ケイ|はか(る)|mengukur|measure|時計:とけい|jam|clock, watch
試|シ|ため(す)|mencoba|try, test|試合:しあい|pertandingan|match
買|バイ|か(う)|membeli|buy|買:か+い+物:もの|belanja|shopping
貸|タイ|か(す)|meminjamkan|lend|貸:か+す|meminjamkan|to lend
質|シツ||kualitas, bahan|quality|品質:ひんしつ|mutu|quality
赤|セキ|あか(い)|merah|red|赤:あか+ちゃん|bayi|baby
走|ソウ|はし(る)|berlari|run|走:はし+る|berlari|to run
起|キ|お(きる)|bangun, terjadi|get up, occur|起:お+こす|membangunkan|to wake someone
足|ソク|あし・た(りる)|kaki, cukup|foot, suffice|不足:ふそく|kekurangan|shortage
転|テン|ころ(ぶ)|berputar, jatuh|turn, fall|運転:うんてん|menyetir|driving
近|キン|ちか(い)|dekat|near|最近:さいきん|belakangan ini|recently
送|ソウ|おく(る)|mengirim|send|放送:ほうそう|siaran|broadcast
通|ツウ|とお(る)・かよ(う)|lewat, bolak-balik|pass, commute|交通:こうつう|lalu lintas|traffic
週|シュウ||minggu|week|毎週:まいしゅう|tiap minggu|every week
運|ウン|はこ(ぶ)|membawa, nasib|carry, luck|運:はこ+ぶ|mengangkut|to carry
道|ドウ|みち|jalan|road, way|道具:どうぐ|alat|tool
重|ジュウ・チョウ|おも(い)・かさ(ねる)|berat, menumpuk|heavy, pile up|重要:じゅうよう|penting|important
野|ヤ|の|padang|field|野球:やきゅう|bisbol|baseball
銀|ギン||perak|silver|銀行:ぎんこう|bank|bank
開|カイ|あ(く)・ひら(く)|membuka|open|開店:かいてん|buka toko|opening a shop
院|イン||lembaga|institution|大学院:だいがくいん|pascasarjana|graduate school
集|シュウ|あつ(まる)|berkumpul|gather|集中:しゅうちゅう|konsentrasi|concentration
青|セイ|あお(い)|biru|blue|青空:あおぞら|langit biru|blue sky
音|オン|おと|bunyi|sound|録音:ろくおん|rekaman suara|recording
題|ダイ||judul, soal|title, topic|宿題:しゅくだい|PR|homework
風|フウ|かぜ|angin, gaya|wind, style|風呂:ふろ|bak mandi|bath
飯|ハン|めし|nasi, makan|rice, meal|夕飯:ゆうはん|makan malam|dinner
館|カン||gedung besar|large building|図書館:としょかん|perpustakaan|library
験|ケン||menguji|test, verify|試験:しけん|ujian|exam
魚|ギョ|さかな|ikan|fish|金魚:きんぎょ|ikan mas|goldfish
鳥|チョウ|とり|burung|bird|小鳥:ことり|burung kecil|small bird
黒|コク|くろ(い)|hitam|black|黒板:こくばん|papan tulis|blackboard
`;
const N3 = `
与|ヨ|あた(える)|memberi|give|与:あた+える|memberikan|to give
両|リョウ||kedua|both|両方:りょうほう|keduanya|both
乗|ジョウ|の(る)|naik|ride|乗客:じょうきゃく|penumpang|passenger
予|ヨ||sebelumnya|beforehand|予約:よやく|reservasi|reservation
争|ソウ|あらそ(う)|bersaing, bertengkar|contend|戦争:せんそう|perang|war
互|ゴ|たが(い)|saling|mutual|お+互:たが+い|satu sama lain|each other
亡|ボウ|な(き)|meninggal|pass away|亡:な+くなる|meninggal|to pass away
交|コウ|まじ(わる)|bertukar, bersilang|exchange, cross|交換:こうかん|pertukaran|exchange
他|タ|ほか|lain|other|他人:たにん|orang lain|other people
付|フ|つ(く)|menempel|attach|受付:うけつけ|resepsionis|reception
件|ケン||perkara|matter, case|条件:じょうけん|syarat|condition
任|ニン|まか(せる)|menyerahkan tugas|entrust|責任:せきにん|tanggung jawab|responsibility
伝|デン|つた(える)|menyampaikan|convey|伝言:でんごん|pesan titipan|message
似|ジ|に(る)|mirip|resemble|似合:にあ+う|cocok, serasi|to suit
位|イ|くらい|peringkat, posisi|rank, position|単位:たんい|satuan, SKS|unit, credit
余|ヨ|あま(る)|sisa, lebih|surplus|余裕:よゆう|kelonggaran|leeway
例|レイ|たと(える)|contoh|example|例:たと+えば|misalnya|for example
供|キョウ|とも・そな(える)|menyediakan|provide|提供:ていきょう|penyediaan|offer, provision
便|ベン・ビン|たよ(り)|praktis, pos|convenient, mail|便利:べんり|praktis|convenient
係|ケイ|かかり|berkaitan, petugas|relation, person in charge|関係:かんけい|hubungan|relationship
信|シン||percaya|trust|信号:しんごう|lampu lalu lintas|traffic light
倒|トウ|たお(れる)|roboh|collapse|倒:たお+れる|roboh, pingsan|to collapse
候|コウ||cuaca, menanti|weather, season|気候:きこう|iklim|climate
値|チ|ね・あたい|nilai|value|値段:ねだん|harga|price
偉|イ|えら(い)|hebat|great|偉大:いだい|agung|great
側|ソク|がわ|sisi|side|右側:みぎがわ|sisi kanan|right side
偶|グウ||kebetulan|by chance|偶然:ぐうぜん|kebetulan|coincidence
備|ビ|そな(える)|menyiapkan|prepare|準備:じゅんび|persiapan|preparation
働|ドウ|はたら(く)|bekerja|work|働:はたら+く|bekerja|to work
優|ユウ|やさ(しい)・すぐ(れる)|baik hati, unggul|kind, superior|優勝:ゆうしょう|juara|championship
光|コウ|ひかり|cahaya|light|観光:かんこう|wisata|sightseeing
全|ゼン|すべ(て)・まった(く)|seluruh|whole|安全:あんぜん|aman|safety
共|キョウ|とも|bersama|together|共通:きょうつう|sama, umum|common
具|グ||alat, isi|tool, ingredient|具合:ぐあい|kondisi|condition
内|ナイ|うち|dalam|inside|案内:あんない|panduan|guidance
冷|レイ|つめ(たい)・ひ(える)|dingin|cold|冷蔵庫:れいぞうこ|kulkas|refrigerator
処|ショ||menangani|deal with|処理:しょり|penanganan|processing
列|レツ||barisan|row|行列:ぎょうれつ|antrean, matriks|queue, matrix
初|ショ|はじ(め)・はつ|pertama|first|最初:さいしょ|yang pertama|the first
判|ハン・バン||menilai, cap|judge, stamp|判断:はんだん|penilaian|judgement
利|リ|き(く)|untung, guna|profit, use|利用:りよう|pemanfaatan|use
到|トウ||sampai|arrive|到着:とうちゃく|kedatangan|arrival
制|セイ||sistem, membatasi|system, control|制度:せいど|sistem|system
刻|コク|きざ(む)|mencacah, waktu|chop, time|時刻表:じこくひょう|jadwal kereta|timetable
割|カツ|わり・わ(る)|membagi, pecah|divide, break|割引:わりびき|diskon|discount
加|カ|くわ(える)|menambah|add|参加:さんか|ikut serta|participation
助|ジョ|たす(ける)|menolong|help|助:たす+ける|menolong|to help
努|ド|つと(める)|berusaha|effort|努力:どりょく|usaha keras|effort
労|ロウ||jerih payah|labour|苦労:くろう|susah payah|hardship
務|ム|つと(める)|tugas|duty|事務所:じむしょ|kantor|office
勝|ショウ|か(つ)|menang|win|勝手:かって|seenaknya|selfish, as one likes
勤|キン|つと(める)|bekerja di|be employed|通勤:つうきん|berangkat kerja|commuting
化|カ|ば(ける)|berubah|change|変化:へんか|perubahan|change
単|タン||tunggal, sederhana|single, simple|簡単:かんたん|mudah|easy
危|キ|あぶ(ない)|bahaya|dangerous|危険:きけん|bahaya|danger
原|ゲン|はら|asal, padang|origin, plain|原因:げんいん|penyebab|cause
参|サン|まい(る)|ikut, datang (rendah hati)|participate, go (humble)|参考書:さんこうしょ|buku rujukan|reference book
反|ハン|そ(る)|berlawanan|opposite|反対:はんたい|menentang, kebalikan|opposition
収|シュウ|おさ(める)|menerima, menyimpan|take in|収入:しゅうにゅう|pendapatan|income
取|シュ|と(る)|mengambil|take|取材:しゅざい|liputan|news coverage
受|ジュ|う(ける)|menerima|receive|受験:じゅけん|ikut ujian|taking an exam
号|ゴウ||nomor|number|番号:ばんごう|nomor|number
合|ゴウ|あ(う)|cocok, bergabung|fit, join|都合:つごう|kesempatan, keadaan|convenience
向|コウ|む(く)・む(かう)|menghadap|face toward|方向:ほうこう|arah|direction
君|クン|きみ|kamu, -kun|you|君:きみ|kamu|you
否|ヒ|いな|menolak|deny|否定:ひてい|penyangkalan|denial
吸|キュウ|す(う)|mengisap|inhale|呼吸:こきゅう|napas|breathing
吹|スイ|ふ(く)|meniup|blow|吹:ふ+く|bertiup|to blow
告|コク|つ(げる)|memberitahu|inform|報告:ほうこく|laporan|report
呼|コ|よ(ぶ)|memanggil|call|呼:よ+ぶ|memanggil|to call
命|メイ|いのち|nyawa, perintah|life, order|命令:めいれい|perintah|order
和|ワ|なご(む)|damai, Jepang|harmony, Japanese|平和:へいわ|perdamaian|peace
商|ショウ|あきな(う)|dagang|commerce|商品:しょうひん|barang dagangan|merchandise
喜|キ|よろこ(ぶ)|gembira|rejoice|喜:よろこ+ぶ|senang|to be glad
回|カイ|まわ(る)|kali, berputar|times, turn|今回:こんかい|kali ini|this time
因|イン|よ(る)|sebab|cause|原因:げんいん|penyebab|cause
困|コン|こま(る)|kesulitan|be in trouble|困難:こんなん|kesulitan|difficulty
園|エン|その|taman|garden|動物園:どうぶつえん|kebun binatang|zoo
在|ザイ|あ(る)|berada|exist|現在:げんざい|saat ini|present
報|ホウ|むく(いる)|kabar|news, report|情報:じょうほう|informasi|information
増|ゾウ|ふ(える)・ま(す)|bertambah|increase|増加:ぞうか|kenaikan|increase
声|セイ|こえ|suara|voice|声:こえ|suara|voice
変|ヘン|か(わる)|berubah, aneh|change, strange|大変:たいへん|berat, gawat|tough, serious
夢|ム|ゆめ|mimpi|dream|夢中:むちゅう|asyik sekali|absorbed
太|タイ・タ|ふと(い)|gemuk, tebal|fat, thick|太陽:たいよう|matahari|sun
夫|フ|おっと|suami|husband|夫婦:ふうふ|suami istri|married couple
失|シツ|うしな(う)|kehilangan|lose|失敗:しっぱい|kegagalan|failure
好|コウ|す(き)・この(む)|suka|like|好物:こうぶつ|makanan favorit|favourite food
妻|サイ|つま|istri|wife|夫妻:ふさい|suami istri (sopan)|Mr and Mrs
娘|ジョウ|むすめ|anak perempuan|daughter|娘:むすめ|anak perempuan|daughter
婚|コン||pernikahan|marriage|結婚:けっこん|pernikahan|marriage
婦|フ||wanita, istri|woman, wife|主婦:しゅふ|ibu rumah tangga|housewife
存|ソン・ゾン||ada, mengetahui|exist, know|存在:そんざい|keberadaan|existence
宅|タク||kediaman|residence|自宅:じたく|rumah sendiri|one's home
守|シュ・ス|まも(る)|menjaga, menepati|protect, keep|留守:るす|sedang nggak di rumah|away from home
完|カン||lengkap|complete|完全:かんぜん|sempurna|complete
官|カン||pejabat|government official|警官:けいかん|polisi|police officer
定|テイ・ジョウ|さだ(める)|menetapkan|fix, decide|予定:よてい|jadwal|schedule
実|ジツ|み・みの(る)|nyata, buah|reality, fruit|実際:じっさい|kenyataannya|actually
客|キャク||tamu, pelanggan|guest, customer|観客:かんきゃく|penonton|audience
害|ガイ||kerugian|harm|被害:ひがい|kerusakan, kerugian|damage
容|ヨウ||isi, wadah|contents, contain|内容:ないよう|isi|content
宿|シュク|やど|penginapan|lodging|宿泊:しゅくはく|menginap|staying overnight
寄|キ|よ(る)|mampir, mendekat|drop by, approach|年寄:としよ+り|lansia|elderly person
富|フ|とみ・と(む)|kaya|wealth|豊富:ほうふ|berlimpah|abundant
寒|カン|さむ(い)|dingin (cuaca)|cold (weather)|寒気:さむけ|menggigil|chills
寝|シン|ね(る)|tidur|sleep|寝坊:ねぼう|bangun kesiangan|oversleeping
察|サツ||menduga|guess, inspect|警察:けいさつ|kepolisian|police
対|タイ・ツイ||terhadap, lawan|versus, opposite|絶対:ぜったい|mutlak, pasti|absolutely
局|キョク||kantor, biro|bureau|薬局:やっきょく|apotek|pharmacy
居|キョ|い(る)|berada, tinggal|reside|居間:いま|ruang keluarga|living room
差|サ|さ(す)|selisih|difference|差別:さべつ|diskriminasi|discrimination
市|シ|いち|kota, pasar|city, market|市場:しじょう|pasar (ekonomi)|market
師|シ||guru, ahli|master, teacher|教師:きょうし|guru (profesi)|teacher
席|セキ||tempat duduk|seat|出席:しゅっせき|hadir|attendance
常|ジョウ|つね|selalu, biasa|usual|非常:ひじょう+に|sangat|extremely
平|ヘイ・ビョウ|たい(ら)・ひら|datar, tenang|flat, calm|平日:へいじつ|hari kerja|weekday
幸|コウ|しあわ(せ)・さいわ(い)|bahagia|happiness|不幸:ふこう|kemalangan|misfortune
幾|キ|いく|berapa, beberapa|how many, some|幾:いく+つ|berapa buah|how many
座|ザ|すわ(る)|duduk|sit|座席:ざせき|kursi|seat
庭|テイ|にわ|halaman|garden|家庭:かてい|rumah tangga|household
式|シキ||upacara, rumus|ceremony, formula|結婚式:けっこんしき|upacara pernikahan|wedding
引|イン|ひ(く)|menarik|pull|引:ひ+っ+越:こ+し|pindahan|moving house
当|トウ|あ(たる)|mengenai, tepat|hit, correct|本当:ほんとう|benar, sungguh|true
形|ケイ・ギョウ|かたち|bentuk|shape|人形:にんぎょう|boneka|doll
役|ヤク||peran, tugas|role, duty|役:やく+に+立:た+つ|berguna|to be useful
彼|ヒ|かれ・かの|dia (laki-laki)|he|彼女:かのじょ|dia (perempuan), pacar|she, girlfriend
徒|ト||pengikut, jalan kaki|follower, on foot|生徒:せいと|murid|pupil
得|トク|え(る)|mendapat|gain|得意:とくい|mahir|good at
御|ゴ・ギョ|おん|awalan hormat|honorific prefix|御中:おんちゅう|kepada (perusahaan)|to (an organisation)
必|ヒツ|かなら(ず)|pasti|without fail|必要:ひつよう|perlu|necessary
忘|ボウ|わす(れる)|lupa|forget|忘:わす+れ+物:もの|barang ketinggalan|lost item
忙|ボウ|いそが(しい)|sibuk|busy|忙:いそが+しい|sibuk|busy
念|ネン||pikiran, perasaan|thought|残念:ざんねん|sayang sekali|regrettable
怒|ド|おこ(る)・いか(る)|marah|angry|怒:おこ+る|marah|to get angry
怖|フ|こわ(い)|menakutkan|scary|怖:こわ+い|menakutkan|scary
性|セイ・ショウ||sifat, jenis kelamin|nature, gender|性格:せいかく|kepribadian|personality
恐|キョウ|おそ(ろしい)|mengerikan|fear|恐:おそ+ろしい|mengerikan|terrifying
恥|チ|は(ずかしい)・はじ|malu|shame|恥:は+ずかしい|malu|embarrassed
息|ソク|いき|napas|breath|息子:むすこ|anak laki-laki|son
悲|ヒ|かな(しい)|sedih|sad|悲:かな+しい|sedih|sad
情|ジョウ|なさ(け)|perasaan, keadaan|feeling, situation|感情:かんじょう|emosi|emotion
想|ソウ||bayangan pikiran|idea, imagine|感想:かんそう|kesan|impressions
愛|アイ||cinta|love|恋愛:れんあい|percintaan|romance
感|カン||merasa|feel|感謝:かんしゃ|rasa syukur|gratitude
慣|カン|な(れる)|terbiasa|get used to|習慣:しゅうかん|kebiasaan|custom, habit
成|セイ|な(る)|menjadi|become|完成:かんせい|rampung|completion
戦|セン|たたか(う)|bertarung|fight|挑戦:ちょうせん|tantangan|challenge
戻|レイ|もど(る)|kembali|return|戻:もど+る|kembali|to return
所|ショ|ところ|tempat|place|台所:だいどころ|dapur|kitchen
才|サイ||bakat|talent|天才:てんさい|jenius|genius
打|ダ|う(つ)|memukul|hit|打:う+ち+合:あ+わせ|rapat koordinasi|planning meeting
払|フツ|はら(う)|membayar|pay|支払:しはら+う|membayar|to pay
投|トウ|な(げる)|melempar|throw|投票:とうひょう|pemungutan suara|voting
折|セツ|お(る)|melipat, patah|fold, break|右折:うせつ|belok kanan|right turn
抜|バツ|ぬ(く)|mencabut|pull out|抜:ぬ+く|mencabut|to pull out
抱|ホウ|だ(く)・かか(える)|memeluk|hug, hold|抱:だ+く|menggendong|to hold in one's arms
押|オウ|お(す)|mendorong|push|押:お+し+入:い+れ|lemari dinding|closet
招|ショウ|まね(く)|mengundang|invite|招待:しょうたい|undangan|invitation
指|シ|ゆび・さ(す)|jari, menunjuk|finger, point|指輪:ゆびわ|cincin|ring
捕|ホ|つか(まえる)|menangkap|catch|逮捕:たいほ|penangkapan|arrest
掛|カイ|か(ける)|menggantung|hang|掛:か+ける|menggantungkan|to hang
探|タン|さが(す)|mencari|search|探:さが+す|mencari|to look for
支|シ|ささ(える)|menopang, cabang|support, branch|支店:してん|kantor cabang|branch office
放|ホウ|はな(す)|melepas|release|放送局:ほうそうきょく|stasiun penyiaran|broadcasting station
政|セイ||pemerintahan|government|政治:せいじ|politik|politics
敗|ハイ|やぶ(れる)|kalah|defeat|敗:やぶ+れる|kalah|to be defeated
散|サン|ち(る)|berserakan|scatter|散:ち+る|berguguran|to scatter, fall
数|スウ|かず・かぞ(える)|angka, menghitung|number, count|数学:すうがく|matematika|mathematics
断|ダン|ことわ(る)|menolak, memutus|refuse, cut|横断:おうだん|menyeberang|crossing
易|エキ・イ|やさ(しい)|mudah, dagang|easy, trade|貿易:ぼうえき|perdagangan luar negeri|foreign trade
昔|セキ|むかし|dahulu|long ago|昔話:むかしばなし|dongeng|folk tale
昨|サク||kemarin, lalu|previous|昨年:さくねん|tahun lalu (resmi)|last year (formal)
晩|バン||malam|evening|晩御飯:ばんごはん|makan malam|dinner
景|ケイ||pemandangan|scenery|風景:ふうけい|pemandangan|landscape
晴|セイ|は(れる)|cerah|clear up|晴:は+れる|menjadi cerah|to clear up
暗|アン|くら(い)|gelap|dark|暗記:あんき|menghafal|memorising
暮|ボ|く(らす)・く(れる)|hidup, menjelang malam|live, grow dark|暮:く+らす|hidup sehari-hari|to live
曲|キョク|ま(がる)|belok, lagu|bend, tune|曲:ま+がる|belok|to turn
更|コウ|さら(に)|memperbarui, lebih|renew, further|変更:へんこう|perubahan|alteration
最|サイ|もっと(も)|paling|most|最後:さいご|terakhir|last
望|ボウ|のぞ(む)|berharap|hope|希望:きぼう|harapan|hope
期|キ||periode|period|学期:がっき|semester|school term
未|ミ||belum|not yet|未来:みらい|masa depan|future
末|マツ|すえ|akhir|end|週末:しゅうまつ|akhir pekan|weekend
束|ソク|たば|ikatan|bundle|約束:やくそく|janji|promise
杯|ハイ||gelas, cangkir|cup|乾杯:かんぱい|bersulang|cheers
果|カ|は(たす)|buah, hasil|fruit, result|結果:けっか|hasil|result
格|カク||status, aturan|status, rule|合格:ごうかく|lulus|passing an exam
構|コウ|かま(う)|susunan, peduli|structure, mind|結構:けっこう|cukup, bagus|quite, fine
様|ヨウ|さま|keadaan, Tuan/Nyonya|manner, Mr/Ms|様子:ようす|keadaan|state, appearance
権|ケン||hak|right|権利:けんり|hak|right
横|オウ|よこ|samping, mendatar|side, horizontal|横:よこ|samping|side
機|キ||mesin, kesempatan|machine, chance|機会:きかい|kesempatan|opportunity
欠|ケツ|か(ける)|kurang|lack|欠席:けっせき|absen|absence
次|ジ|つぎ|berikutnya|next|次回:じかい|kali berikutnya|next time
欲|ヨク|ほ(しい)|ingin|want|食欲:しょくよく|nafsu makan|appetite
歯|シ|は|gigi|tooth|歯医者:はいしゃ|dokter gigi|dentist
歳|サイ||tahun (umur)|years old|二十歳:はたち|dua puluh tahun|twenty years old
残|ザン|のこ(る)|sisa|remain|残業:ざんぎょう|lembur|overtime
段|ダン||tangga, tahap|step, stage|階段:かいだん|tangga|stairs
殺|サツ|ころ(す)|membunuh|kill|殺:ころ+す|membunuh|to kill
民|ミン|たみ|rakyat|people|国民:こくみん|warga negara|the people, citizens
求|キュウ|もと(める)|meminta, mencari|seek|要求:ようきゅう|tuntutan|demand
決|ケツ|き(める)|memutuskan|decide|解決:かいけつ|penyelesaian|solution
治|ジ・チ|なお(る)・おさ(める)|sembuh, memerintah|heal, govern|治:なお+る|sembuh|to recover
法|ホウ||hukum, cara|law, method|法律:ほうりつ|hukum|law
泳|エイ|およ(ぐ)|berenang|swim|水泳:すいえい|renang|swimming
洗|セン|あら(う)|mencuci|wash|洗濯:せんたく|cuci baju|laundry
活|カツ||hidup, aktif|life, active|生活:せいかつ|kehidupan|daily life
流|リュウ|なが(れる)|mengalir|flow|流行:りゅうこう|tren|trend
浮|フ|う(く)|mengapung|float|浮:う+く|mengapung|to float
消|ショウ|き(える)・け(す)|padam, hapus|disappear, erase|消:け+しゴム|penghapus|eraser
深|シン|ふか(い)|dalam|deep|深夜:しんや|larut malam|late night
済|サイ|す(む)|selesai|finish|経済:けいざい|ekonomi|economy
渡|ト|わた(る)|menyeberang|cross|渡:わた+る|menyeberang|to cross
港|コウ|みなと|pelabuhan|harbour|港:みなと|pelabuhan|harbour
満|マン|み(ちる)|penuh|full|満足:まんぞく|puas|satisfaction
演|エン||tampil|perform|演奏:えんそう|pertunjukan musik|musical performance
点|テン||titik, nilai|point, score|欠点:けってん|kekurangan|shortcoming
然|ゼン・ネン||begitu adanya|as such|自然:しぜん|alam|nature
煙|エン|けむり|asap|smoke|禁煙:きんえん|dilarang merokok|no smoking
熱|ネツ|あつ(い)|panas, demam|heat, fever|熱心:ねっしん|tekun, antusias|enthusiastic
犯|ハン|おか(す)|melanggar|offend|犯罪:はんざい|kejahatan|crime
状|ジョウ||keadaan, surat|condition, letter|状態:じょうたい|keadaan|state
猫|ビョウ|ねこ|kucing|cat|子猫:こねこ|anak kucing|kitten
王|オウ||raja|king|王様:おうさま|raja|king
現|ゲン|あらわ(れる)|muncul, sekarang|appear, present|表現:ひょうげん|ungkapan|expression
球|キュウ|たま|bola|ball|地球:ちきゅう|bumi|the earth
産|サン|う(む)|menghasilkan, melahirkan|produce, give birth|生産:せいさん|produksi|production
由|ユ・ユウ|よし|alasan, lewat|reason, via|自由:じゆう|bebas|freedom
申|シン|もう(す)|berkata (rendah hati)|say (humble)|申:もう+し+込:こ+む|mendaftar|to apply
留|リュウ・ル|と(まる)|tinggal, menahan|stay, detain|留学:りゅうがく|belajar di luar negeri|study abroad
番|バン||nomor, giliran|number, turn|順番:じゅんばん|urutan, giliran|order, turn
疑|ギ|うたが(う)|curiga|doubt|疑問:ぎもん|pertanyaan, keraguan|doubt, question
疲|ヒ|つか(れる)|lelah|tired|疲:つか+れる|lelah|to get tired
痛|ツウ|いた(い)|sakit|pain|頭痛:ずつう|sakit kepala|headache
登|トウ・ト|のぼ(る)|mendaki|climb|登山:とざん|mendaki gunung|mountain climbing
皆|カイ|みな|semua orang|everyone|皆:みな+さん|hadirin, semuanya|everyone
盗|トウ|ぬす(む)|mencuri|steal|盗:ぬす+む|mencuri|to steal
直|チョク・ジキ|なお(す)・ただ(ちに)|memperbaiki, lurus|fix, straight|正直:しょうじき|jujur|honest
相|ソウ・ショウ|あい|saling, tampang|mutual, aspect|相談:そうだん|konsultasi|consultation
眠|ミン|ねむ(い)|mengantuk|sleepy|睡眠:すいみん|tidur|sleep
石|セキ|いし|batu|stone|石:いし|batu|stone
破|ハ|やぶ(る)|merobek, melanggar|tear, break|破:やぶ+る|merobek, melanggar|to tear, to break
確|カク|たし(か)|pasti|certain|確認:かくにん|konfirmasi|confirmation
示|ジ|しめ(す)|menunjukkan|show|指示:しじ|instruksi|instructions
礼|レイ||sopan santun, terima kasih|courtesy, thanks|失礼:しつれい|nggak sopan, permisi|rude, excuse me
祖|ソ||leluhur|ancestor|祖母:そぼ|nenek|grandmother
神|シン・ジン|かみ|dewa, Tuhan|god|神様:かみさま|Tuhan, dewa|God
福|フク||keberuntungan|fortune|幸福:こうふく|kebahagiaan|happiness
科|カ||jurusan, cabang ilmu|department, subject|科学:かがく|sains|science
程|テイ|ほど|kadar|degree, extent|程度:ていど|tingkat|degree
種|シュ|たね|benih, jenis|seed, kind|種類:しゅるい|jenis|kind
積|セキ|つ(もる)|menumpuk|accumulate|積極的:せっきょくてき|aktif, proaktif|proactive
突|トツ|つ(く)|menusuk, mendadak|thrust, sudden|突然:とつぜん|tiba-tiba|suddenly
窓|ソウ|まど|jendela|window|窓口:まどぐち|loket|counter window
笑|ショウ|わら(う)|tertawa|laugh|笑顔:えがお|wajah tersenyum|smile
等|トウ|ひと(しい)・など|sama, dan lain-lain|equal, etc.|平等:びょうどう|setara|equality
箱|ソウ|はこ|kotak|box|ごみ+箱:ばこ|tempat sampah|bin
米|ベイ・マイ|こめ|beras, Amerika|rice, America|米:こめ|beras|rice
精|セイ||teliti, semangat|spirit, precise|精神:せいしん|jiwa, mental|mind, spirit
約|ヤク||janji, kira-kira|promise, about|婚約:こんやく|pertunangan|engagement
組|ソ|くみ・く(む)|kelompok, merakit|group, assemble|番組:ばんぐみ|acara TV|TV programme
経|ケイ|へ(る)・た(つ)|melewati|pass, go through|経験:けいけん|pengalaman|experience
給|キュウ||memberi, gaji|supply, pay|給料:きゅうりょう|gaji|salary
絵|カイ・エ||gambar, lukisan|picture|絵画:かいが|lukisan|painting
絶|ゼツ|た(える)|terputus|cease|絶:た+えず|terus-menerus|constantly
続|ゾク|つづ(く)|berlanjut|continue|続:つづ+く|berlanjut|to continue
緒|ショ|お|tali, awal|cord, beginning|一緒:いっしょ+に|bersama|together
罪|ザイ|つみ|dosa, kesalahan|crime, sin|罪:つみ|dosa, kejahatan|crime, sin
置|チ|お(く)|menaruh|put|位置:いち|posisi|position
美|ビ|うつく(しい)|indah|beautiful|美術館:びじゅつかん|museum seni|art museum
老|ロウ|お(いる)|tua|old age|老人:ろうじん|orang tua, lansia|old person
耳|ジ|みみ|telinga|ear|耳:みみ|telinga|ear
職|ショク||pekerjaan|employment|就職:しゅうしょく|mendapat kerja|getting a job
育|イク|そだ(てる)|membesarkan|raise|育:そだ+てる|membesarkan|to raise
背|ハイ|せ|punggung|back, height|背中:せなか|punggung|back
能|ノウ||kemampuan|ability|能力:のうりょく|kemampuan|ability
腹|フク|はら|perut|stomach|空腹:くうふく|perut kosong|hunger
舞|ブ|ま(う)|menari|dance|お+見舞:みま+い|menjenguk orang sakit|visiting the sick
船|セン|ふね|kapal|ship|風船:ふうせん|balon|balloon
良|リョウ|よ(い)|baik|good|不良:ふりょう|cacat, rusak|defective
若|ジャク|わか(い)|muda|young|若:わか+い|muda|young
苦|ク|くる(しい)・にが(い)|menderita, pahit|suffer, bitter|苦手:にがて|nggak pandai, nggak suka|bad at
草|ソウ|くさ|rumput|grass|草:くさ|rumput|grass
落|ラク|お(ちる)|jatuh|fall|落:お+とす|menjatuhkan|to drop
葉|ヨウ|は|daun|leaf|紅葉:こうよう|daun musim gugur|autumn leaves
薬|ヤク|くすり|obat|medicine|薬:くすり|obat|medicine
術|ジュツ||teknik, seni|technique, art|技術:ぎじゅつ|teknologi, teknik|technology
表|ヒョウ|おもて・あらわ(す)|tabel, muka|table, surface|発表:はっぴょう|presentasi, pengumuman|presentation
要|ヨウ|い(る)|penting, perlu|essential, need|主要:しゅよう|utama|main, major
規|キ||standar|standard|規則:きそく|peraturan|rule
覚|カク|おぼ(える)・さ(める)|ingat, terjaga|remember, wake|感覚:かんかく|indra, rasa|sense
観|カン||mengamati|observe|観察:かんさつ|pengamatan|observation
解|カイ|と(く)|mengurai, memecahkan|untie, solve|理解:りかい|pemahaman|understanding
記|キ|しる(す)|mencatat|write down|日記:にっき|buku harian|diary
訪|ホウ|たず(ねる)・おとず(れる)|mengunjungi|visit|訪問:ほうもん|kunjungan|visit
許|キョ|ゆる(す)|mengizinkan|permit|許可:きょか|izin|permission
認|ニン|みと(める)|mengakui|recognise|認:みと+める|mengakui|to acknowledge
誤|ゴ|あやま(る)|keliru|mistake|誤解:ごかい|salah paham|misunderstanding
説|セツ|と(く)|teori, menjelaskan|theory, explain|小説:しょうせつ|novel|novel
調|チョウ|しら(べる)|memeriksa, nada|investigate, tone|調査:ちょうさ|survei|survey
談|ダン||pembicaraan|talk|冗談:じょうだん|candaan|joke
論|ロン||argumen|argument|結論:けつろん|kesimpulan|conclusion
識|シキ||mengetahui|know, discern|意識:いしき|kesadaran|awareness
警|ケイ||memperingatkan|warn, guard|警告:けいこく|peringatan|warning
議|ギ||berunding|deliberate|会議:かいぎ|rapat|meeting
負|フ|ま(ける)・お(う)|kalah, menanggung|lose, bear|勝負:しょうぶ|pertandingan|contest
財|ザイ・サイ||harta|wealth|財布:さいふ|dompet|wallet
貧|ヒン・ビン|まず(しい)|miskin|poor|貧乏:びんぼう|miskin|poor
責|セキ|せ(める)|menyalahkan|blame|責:せ+める|menyalahkan|to blame
費|ヒ|つい(やす)|biaya|expense|消費:しょうひ|konsumsi|consumption
資|シ||modal, bahan|resources|資料:しりょう|bahan, dokumen|materials, documents
賛|サン||setuju, memuji|approve, praise|賛成:さんせい|setuju|agreement
越|エツ|こ(える)|melewati|go over|越:こ+える|melampaui|to go beyond
路|ロ|じ|jalan|road|道路:どうろ|jalan raya|road
辞|ジ|や(める)|kata, berhenti|word, resign|辞:や+める|berhenti kerja|to quit
込||こ(む)|masuk, penuh sesak|crowded, into|込:こ+む|penuh sesak|to be crowded
迎|ゲイ|むか(える)|menyambut|welcome|歓迎:かんげい|sambutan|welcome
返|ヘン|かえ(す)|mengembalikan|return|返事:へんじ|balasan|reply
迷|メイ|まよ(う)|tersesat, bimbang|be lost|迷惑:めいわく|gangguan|nuisance
追|ツイ|お(う)|mengejar|chase|追加:ついか|tambahan|addition
退|タイ|しりぞ(く)|mundur|retreat|退院:たいいん|keluar dari rumah sakit|leaving hospital
逃|トウ|に(げる)|kabur|escape|逃:に+げる|kabur|to run away
途|ト||jalan|way|途中:とちゅう|di tengah jalan|on the way
速|ソク|はや(い)|cepat|fast|速度:そくど|kecepatan|speed
連|レン|つ(れる)|membawa serta, beruntun|take along, link|連絡:れんらく|kabar, kontak|contact
進|シン|すす(む)|maju|advance|進歩:しんぽ|kemajuan|progress
遅|チ|おく(れる)・おそ(い)|terlambat|late, slow|遅刻:ちこく|terlambat|being late
遊|ユウ|あそ(ぶ)|bermain|play|遊園地:ゆうえんち|taman hiburan|amusement park
過|カ|す(ぎる)|lewat, kelewatan|pass, exceed|過:す+ごす|menghabiskan waktu|to spend time
達|タツ||mencapai, jamak|attain, plural|上達:じょうたつ|makin mahir|improvement
違|イ|ちが(う)|berbeda, salah|differ|間違:まちが+い|kesalahan|mistake
遠|エン|とお(い)|jauh|far|遠慮:えんりょ|sungkan|holding back
適|テキ||cocok|suitable|適当:てきとう|sesuai, asal-asalan|suitable, sloppy
選|セン|えら(ぶ)|memilih|choose|選手:せんしゅ|atlet|athlete
部|ブ||bagian|part, section|全部:ぜんぶ|semuanya|all
都|ト・ツ|みやこ|ibu kota|capital|都会:とかい|kota besar|big city
配|ハイ|くば(る)|membagikan|distribute|心配:しんぱい|khawatir|worry
酒|シュ|さけ|minuman beralkohol|alcohol|日本酒:にほんしゅ|sake|sake
閉|ヘイ|し(まる)・と(じる)|menutup|close|閉店:へいてん|toko tutup|shop closing
関|カン|かか(わる)・せき|hubungan, gerbang|relate, barrier|玄関:げんかん|pintu depan|entrance hall
降|コウ|お(りる)・ふ(る)|turun|descend, fall|以降:いこう|setelah itu|from then on
限|ゲン|かぎ(る)|batas|limit|期限:きげん|batas waktu|deadline
除|ジョ・ジ|のぞ(く)|menyingkirkan|remove|掃除:そうじ|bersih-bersih|cleaning
険|ケン|けわ(しい)|curam, bahaya|steep, risk|保険:ほけん|asuransi|insurance
陽|ヨウ||matahari, positif|sun, positive|陽気:ようき|ceria|cheerful
際|サイ|きわ|saat, tepi|occasion, edge|国際:こくさい|internasional|international
雑|ザツ・ゾウ||campur aduk|miscellaneous|雑誌:ざっし|majalah|magazine
難|ナン|むずか(しい)|sulit|difficult|難:むずか+しい|sulit|difficult
雪|セツ|ゆき|salju|snow|大雪:おおゆき|salju lebat|heavy snow
静|セイ|しず(か)|tenang|quiet|冷静:れいせい|tenang, kepala dingin|calm
非|ヒ||bukan|non-, un-|非常口:ひじょうぐち|pintu darurat|emergency exit
面|メン|おも・つら|muka, sisi|face, surface|面接:めんせつ|wawancara|interview
靴|カ|くつ|sepatu|shoes|靴下:くつした|kaus kaki|socks
頂|チョウ|いただ(く)|puncak, menerima|summit, receive (humble)|頂上:ちょうじょう|puncak|summit
頭|トウ・ズ|あたま|kepala|head|頭:あたま|kepala|head
頼|ライ|たの(む)・たよ(る)|meminta, mengandalkan|request, rely|信頼:しんらい|kepercayaan|trust
顔|ガン|かお|wajah|face|顔色:かおいろ|raut muka|complexion
願|ガン|ねが(う)|memohon|wish|願書:がんしょ|formulir pendaftaran|application form
類|ルイ||jenis|sort|書類:しょるい|berkas|documents
飛|ヒ|と(ぶ)|terbang|fly|飛行機:ひこうき|pesawat|aeroplane
首|シュ|くび|leher, kepala|neck, head|首都:しゅと|ibu kota|capital city
馬|バ|うま|kuda|horse|馬:うま|kuda|horse
髪|ハツ|かみ|rambut|hair|髪:かみ+の+毛:け|rambut|hair
鳴|メイ|な(く)・な(る)|berbunyi|sound, cry|鳴:な+る|berbunyi|to ring
`;

const parse = (level, text) => text.trim().split('\n').map((line) => {
  const f = line.split('|');
  if (f.length !== 8) throw new Error(`kanji: ${line}`);
  const [k, on, kun, id, en, word, wid, wen] = f;
  const jp = word.split('+').map((s) => s.replace(/^(.+):(.+)$/, '{$1|$2}')).join('');
  return { k, on, kun, level, meaning: { id, en }, jp, example: { id: wid, en: wen } };
});
export const MORE_KANJI = [...parse('n5', N5), ...parse('n4', N4), ...parse('n3', N3)];
