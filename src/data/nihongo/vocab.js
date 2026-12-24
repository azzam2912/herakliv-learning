// More vocabulary per JLPT level, on top of the themed N5 lists in words.js.
//   = id | Judul | Title      starts a group;   word|arti|meaning
// In a word, "漢字:かんじ" is a reading and "+" joins parts: 忘:わす+れる.
// Card ids come from the group id and the word itself, so words may move inside a group but
// must not change group.
const N5 = `
= n5-keluarga | Keluarga dan tubuh | Family and body
父:ちち|ayahku|my father
母:はは|ibuku|my mother
お+父:とう+さん|ayah (orang lain, panggilan)|father
お+母:かあ+さん|ibu (orang lain, panggilan)|mother
兄:あに|kakak laki-lakiku|my elder brother
姉:あね|kakak perempuanku|my elder sister
弟:おとうと|adik laki-laki|younger brother
妹:いもうと|adik perempuan|younger sister
両親:りょうしん|orang tua|parents
奥:おく+さん|istri (orang lain)|wife
顔:かお|wajah|face
目:め|mata|eye
耳:みみ|telinga|ear
手:て|tangan|hand
足:あし|kaki|foot, leg
頭:あたま|kepala|head
お+腹:なか|perut|stomach
体:からだ|badan|body
= n5-rumah | Rumah dan barang | Home and things
机:つくえ|meja tulis|desk
椅子:いす|kursi|chair
窓:まど|jendela|window
ドア|pintu|door
鍵:かぎ|kunci|key
傘:かさ|payung|umbrella
靴:くつ|sepatu|shoes
服:ふく|baju|clothes
帽子:ぼうし|topi|hat
眼鏡:めがね|kacamata|glasses
時計:とけい|jam|clock, watch
鞄:かばん|tas|bag
財布:さいふ|dompet|wallet
写真:しゃしん|foto|photo
新聞:しんぶん|koran|newspaper
雑誌:ざっし|majalah|magazine
辞書:じしょ|kamus|dictionary
手紙:てがみ|surat|letter
切手:きって|prangko|stamp
切符:きっぷ|tiket|ticket
自転車:じてんしゃ|sepeda|bicycle
冷蔵庫:れいぞうこ|kulkas|refrigerator
お+風呂:ふろ|bak mandi|bath
台所:だいどころ|dapur|kitchen
= n5-harian | Kerja harian | Everyday verbs
開:あ+ける|membuka|to open
閉:し+める|menutup|to close
付:つ+ける|menyalakan|to turn on
消:け+す|mematikan, menghapus|to turn off, erase
入:い+れる|memasukkan|to put in
出:だ+す|mengeluarkan|to take out
座:すわ+る|duduk|to sit
立:た+つ|berdiri|to stand
歩:ある+く|berjalan|to walk
走:はし+る|berlari|to run
泳:およ+ぐ|berenang|to swim
遊:あそ+ぶ|bermain|to play
働:はたら+く|bekerja|to work
休:やす+む|istirahat, libur|to rest
会:あ+う|bertemu|to meet
教:おし+える|mengajar, memberi tahu|to teach, tell
習:なら+う|belajar (dari guru)|to learn
覚:おぼ+える|menghafal, ingat|to memorise
忘:わす+れる|lupa|to forget
貸:か+す|meminjamkan|to lend
借:か+りる|meminjam|to borrow
返:かえ+す|mengembalikan|to return (something)
洗:あら+う|mencuci|to wash
着:き+る|memakai (atasan)|to wear (upper body)
履:は+く|memakai (bawahan, sepatu)|to wear (lower body, shoes)
脱:ぬ+ぐ|melepas (baju, sepatu)|to take off
使:つか+う|memakai (alat)|to use
作:つく+る|membuat|to make
切:き+る|memotong|to cut
降:お+りる|turun (kendaraan)|to get off
曲:ま+がる|belok|to turn
渡:わた+る|menyeberang|to cross
止:と+まる|berhenti|to stop
始:はじ+まる|mulai|to begin
終:お+わる|selesai|to end
住:す+む|tinggal|to live
知:し+る|tahu|to know
分:わ+かる|mengerti|to understand
死:し+ぬ|mati|to die
生:う+まれる|lahir|to be born
結婚:けっこん+する|menikah|to marry
掃除:そうじ+する|bersih-bersih|to clean
洗濯:せんたく+する|cuci baju|to do laundry
散歩:さんぽ+する|jalan-jalan|to take a walk
= n5-sifat | Sifat dan warna | Qualities and colours
いい|bagus|good
悪:わる+い|buruk|bad
長:なが+い|panjang|long
短:みじか+い|pendek|short
広:ひろ+い|luas|spacious
狭:せま+い|sempit|narrow
重:おも+い|berat|heavy
軽:かる+い|ringan|light
明:あか+るい|terang|bright
暗:くら+い|gelap|dark
早:はや+い|cepat, awal|early
遅:おそ+い|lambat, larut|slow, late
近:ちか+い|dekat|near
遠:とお+い|jauh|far
多:おお+い|banyak|many
少:すく+ない|sedikit|few
強:つよ+い|kuat|strong
弱:よわ+い|lemah|weak
忙:いそが+しい|sibuk|busy
楽:たの+しい|menyenangkan|fun
易:やさ+しい|mudah|easy
甘:あま+い|manis|sweet
辛:から+い|pedas|spicy
冷:つめ+たい|dingin (disentuh)|cold (to touch)
涼:すず+しい|sejuk|cool
暖:あたた+かい|hangat|warm
痛:いた+い|sakit|painful
欲:ほ+しい|ingin punya|wanted
上手:じょうず|pandai|skilful
下手:へた|nggak pandai|unskilful
大切:たいせつ|penting, berharga|precious, important
大丈夫:だいじょうぶ|nggak apa-apa|all right
赤:あか+い|merah|red
青:あお+い|biru|blue
黒:くろ+い|hitam|black
白:しろ+い|putih|white
= n5-keterangan | Alam, arah, keterangan | Nature, directions, adverbs
天気:てんき|cuaca|weather
雨:あめ|hujan|rain
雪:ゆき|salju|snow
風:かぜ|angin|wind
春:はる|musim semi|spring
夏:なつ|musim panas|summer
秋:あき|musim gugur|autumn
冬:ふゆ|musim dingin|winter
海:うみ|laut|sea
山:やま|gunung|mountain
川:かわ|sungai|river
道:みち|jalan|road, way
橋:はし|jembatan|bridge
交差点:こうさてん|perempatan|crossroads
真:ま+っ+直:す+ぐ|lurus|straight ahead
一緒:いっしょ+に|bersama|together
一人:ひとり+で|sendirian|alone
もう|sudah|already
まだ|masih, belum|still, not yet
すぐ|segera|right away
たくさん|banyak|a lot
ちょっと|sedikit, sebentar|a little
`;
const N4 = `
= n4-hidup | Hidup sehari-hari | Daily life
生活:せいかつ|kehidupan|daily life
習慣:しゅうかん|kebiasaan|habit, custom
約束:やくそく|janji|promise
予定:よてい|rencana, jadwal|plan, schedule
用事:ようじ|urusan|errand
準備:じゅんび|persiapan|preparation
引:ひ+っ+越:こ+す|pindah rumah|to move house
近所:きんじょ|tetangga, sekitar|neighbourhood
隣:となり|sebelah|next door
棚:たな|rak|shelf
引:ひ+き+出:だ+し|laci|drawer
押:お+し+入:い+れ|lemari dinding|closet
畳:たたみ|tatami|tatami mat
布団:ふとん|kasur lipat|futon
壁:かべ|dinding|wall
屋上:おくじょう|atap datar|rooftop
暖房:だんぼう|pemanas|heating
冷房:れいぼう|pendingin|air conditioning
石鹸:せっけん|sabun|soap
手袋:てぶくろ|sarung tangan|gloves
指輪:ゆびわ|cincin|ring
ごみ|sampah|rubbish
お+土産:みやげ|oleh-oleh|souvenir
お+祝:いわ+い|perayaan, hadiah|celebration, gift
お+見舞:みま+い|menjenguk orang sakit|visit to a sick person
お+祭:まつ+り|festival|festival
花見:はなみ|piknik melihat sakura|cherry blossom viewing
= n4-studi | Belajar dan kerja | Study and work
授業:じゅぎょう|pelajaran, kuliah|class
講義:こうぎ|kuliah|lecture
試験:しけん|ujian|exam
研究:けんきゅう|penelitian|research
専門:せんもん|bidang keahlian|speciality
経験:けいけん|pengalaman|experience
復習:ふくしゅう|mengulang pelajaran|review
予習:よしゅう|belajar sebelum kelas|preparing for class
卒業:そつぎょう|lulus|graduation
入学:にゅうがく|masuk sekolah|entering school
説明:せつめい|penjelasan|explanation
会議:かいぎ|rapat|meeting
工場:こうじょう|pabrik|factory
社長:しゃちょう|direktur|company president
部長:ぶちょう|kepala bagian|department head
受付:うけつけ|resepsionis|reception
会場:かいじょう|tempat acara|venue
住所:じゅうしょ|alamat|address
電報:でんぽう|telegram|telegram
資料:しりょう|bahan, dokumen|materials
政治:せいじ|politik|politics
経済:けいざい|ekonomi|economy
法律:ほうりつ|hukum|law
文学:ぶんがく|sastra|literature
歴史:れきし|sejarah|history
数学:すうがく|matematika|mathematics
科学:かがく|sains|science
技術:ぎじゅつ|teknik|technology
= n4-kerja | Kata kerja | Verbs
集:あつ+める|mengumpulkan|to collect
集:あつ+まる|berkumpul|to gather
続:つづ+ける|melanjutkan|to continue
続:つづ+く|berlanjut|to go on
変:か+える|mengubah|to change
変:か+わる|berubah|to change (itself)
決:き+める|memutuskan|to decide
決:き+まる|diputuskan|to be decided
見:み+つける|menemukan|to find
見:み+つかる|ditemukan|to be found
直:なお+す|memperbaiki|to fix
直:なお+る|sembuh, jadi baik|to get fixed
壊:こわ+す|merusak|to break
壊:こわ+れる|rusak|to get broken
割:わ+る|memecahkan|to smash
割:わ+れる|pecah|to be smashed
落:お+とす|menjatuhkan|to drop
落:お+ちる|jatuh|to fall
並:なら+べる|menjajarkan|to line up
並:なら+ぶ|berjajar, antre|to stand in line
片付:かたづ+ける|merapikan|to tidy up
比:くら+べる|membandingkan|to compare
調:しら+べる|memeriksa, mencari tahu|to look up, investigate
考:かんが+える|berpikir|to think
選:えら+ぶ|memilih|to choose
運:はこ+ぶ|mengangkut|to carry
届:とど+ける|mengantarkan|to deliver
届:とど+く|sampai (barang)|to arrive, reach
送:おく+る|mengirim|to send
迎:むか+える|menyambut, menjemput|to welcome, pick up
訪:たず+ねる|mengunjungi|to visit
尋:たず+ねる|bertanya|to inquire
頼:たの+む|minta tolong|to ask a favour
断:ことわ+る|menolak|to refuse
謝:あやま+る|minta maaf|to apologise
褒:ほ+める|memuji|to praise
叱:しか+る|memarahi|to scold
笑:わら+う|tertawa|to laugh
泣:な+く|menangis|to cry
怒:おこ+る|marah|to get angry
驚:おどろ+く|kaget|to be surprised
喜:よろこ+ぶ|senang|to be glad
困:こま+る|kesulitan|to be in trouble
慣:な+れる|terbiasa|to get used to
疲:つか+れる|capek|to get tired
眠:ねむ+る|tidur|to sleep
起:お+こす|membangunkan|to wake someone
着替:きが+える|ganti baju|to change clothes
濡:ぬ+れる|basah|to get wet
乾:かわ+く|kering|to dry
滑:すべ+る|terpeleset|to slip
転:ころ+ぶ|jatuh tersandung|to fall over
逃:に+げる|kabur|to run away
捕:つか+まえる|menangkap|to catch
盗:ぬす+む|mencuri|to steal
拾:ひろ+う|memungut|to pick up
捨:す+てる|membuang|to throw away
足:た+りる|cukup|to be enough
増:ふ+える|bertambah|to increase
減:へ+る|berkurang|to decrease
間:ま+に+合:あ+う|keburu|to be in time
遅:おく+れる|terlambat|to be late
通:かよ+う|bolak-balik rutin|to commute
寄:よ+る|mampir|to drop by
過:す+ぎる|lewat|to pass
似:に+る|mirip|to resemble
育:そだ+てる|membesarkan|to raise
植:う+える|menanam|to plant
踏:ふ+む|menginjak|to step on
触:さわ+る|menyentuh|to touch
包:つつ+む|membungkus|to wrap
飾:かざ+る|menghias|to decorate
誘:さそ+う|mengajak|to invite
= n4-sifat | Sifat dan perasaan | Qualities and feelings
厳:きび+しい|tegas, keras|strict
優:やさ+しい|baik hati|kind
怖:こわ+い|menakutkan|scary
悲:かな+しい|sedih|sad
嬉:うれ+しい|senang|happy
寂:さび+しい|kesepian|lonely
恥:は+ずかしい|malu|embarrassed
素晴:すば+らしい|luar biasa|wonderful
珍:めずら+しい|langka|rare
正:ただ+しい|benar|correct
美:うつく+しい|indah|beautiful
若:わか+い|muda|young
深:ふか+い|dalam|deep
浅:あさ+い|dangkal|shallow
固:かた+い|keras|hard
柔:やわ+らかい|lembut|soft
苦:にが+い|pahit|bitter
眠:ねむ+い|mengantuk|sleepy
危険:きけん|berbahaya|dangerous
安全:あんぜん|aman|safe
必要:ひつよう|perlu|necessary
特別:とくべつ|khusus|special
複雑:ふくざつ|rumit|complicated
簡単:かんたん|mudah|simple
丁寧:ていねい|sopan, teliti|polite, careful
親切:しんせつ|ramah, baik|kind
熱心:ねっしん|tekun|enthusiastic
残念:ざんねん|sayang sekali|regrettable
自由:じゆう|bebas|free
= n4-keterangan | Kesehatan dan keterangan | Health and adverbs
熱:ねつ|demam|fever
風邪:かぜ|masuk angin, flu|a cold
怪我:けが|luka|injury
喉:のど|tenggorokan|throat
血:ち|darah|blood
入院:にゅういん|rawat inap|going into hospital
退院:たいいん|keluar rumah sakit|leaving hospital
注射:ちゅうしゃ|suntikan|injection
具合:ぐあい|kondisi|condition
最近:さいきん|belakangan ini|recently
急:きゅう+に|tiba-tiba|suddenly
必:かなら+ず|pasti|without fail
絶対:ぜったい+に|pasti, mutlak|absolutely
多分:たぶん|mungkin|probably
やっと|akhirnya|at last
やはり|sudah kuduga, tetap saja|as expected
ずっと|terus, jauh lebih|all along, by far
そろそろ|sudah waktunya|about time
だいたい|kira-kira|roughly
なるほど|oh begitu|I see
`;
const N3 = `
= n3-masyarakat | Masyarakat dan berita | Society and news
社会:しゃかい|masyarakat|society
政府:せいふ|pemerintah|government
選挙:せんきょ|pemilu|election
国民:こくみん|warga negara|citizens
人口:じんこう|jumlah penduduk|population
事件:じけん|kasus, peristiwa|incident
事故:じこ|kecelakaan|accident
犯人:はんにん|pelaku|culprit
警察:けいさつ|polisi|police
原因:げんいん|penyebab|cause
結果:けっか|hasil|result
影響:えいきょう|pengaruh|influence
被害:ひがい|kerusakan|damage
災害:さいがい|bencana|disaster
地震:じしん|gempa|earthquake
環境:かんきょう|lingkungan|environment
汚染:おせん|pencemaran|pollution
資源:しげん|sumber daya|resources
平和:へいわ|perdamaian|peace
戦争:せんそう|perang|war
国際:こくさい|internasional|international
貿易:ぼうえき|perdagangan luar negeri|foreign trade
税金:ぜいきん|pajak|tax
物価:ぶっか|harga barang|prices
景気:けいき|keadaan ekonomi|business conditions
制度:せいど|sistem|system
規則:きそく|peraturan|rule
義務:ぎむ|kewajiban|duty
権利:けんり|hak|right
責任:せきにん|tanggung jawab|responsibility
記事:きじ|artikel|article
情報:じょうほう|informasi|information
調査:ちょうさ|survei, penyelidikan|survey
報告:ほうこく|laporan|report
= n3-kantor | Kantor dan kampus | Office and campus
就職:しゅうしょく|mendapat kerja|getting a job
面接:めんせつ|wawancara|interview
給料:きゅうりょう|gaji|salary
残業:ざんぎょう|lembur|overtime
出張:しゅっちょう|dinas luar|business trip
転勤:てんきん|pindah tugas|job transfer
同僚:どうりょう|rekan kerja|colleague
上司:じょうし|atasan|boss
部下:ぶか|bawahan|subordinate
締:し+め+切:き+り|batas waktu|deadline
書類:しょるい|berkas|documents
担当:たんとう|penanggung jawab|person in charge
計画:けいかく|rencana|plan
目標:もくひょう|target|goal
目的:もくてき|tujuan|purpose
能力:のうりょく|kemampuan|ability
努力:どりょく|usaha keras|effort
成績:せいせき|nilai, prestasi|grades, results
合格:ごうかく|lulus|passing
論文:ろんぶん|makalah, tesis|thesis, paper
課題:かだい|tugas, masalah|assignment, issue
発表:はっぴょう|presentasi|presentation
参加:さんか|ikut serta|participation
募集:ぼしゅう|perekrutan|recruitment
応募:おうぼ|melamar|application
契約:けいやく|kontrak|contract
連絡:れんらく|kontak, kabar|contact
相談:そうだん|konsultasi|consultation
協力:きょうりょく|kerja sama|cooperation
競争:きょうそう|persaingan|competition
= n3-pikiran | Pikiran dan perasaan | Thoughts and feelings
意見:いけん|pendapat|opinion
考:かんが+え|pikiran|idea
想像:そうぞう|bayangan|imagination
印象:いんしょう|kesan|impression
記憶:きおく|ingatan|memory
感情:かんじょう|emosi|emotion
感動:かんどう|terharu|being moved
緊張:きんちょう|tegang, gugup|nervousness
興奮:こうふん|bersemangat|excitement
満足:まんぞく|puas|satisfaction
不満:ふまん|ketidakpuasan|dissatisfaction
不安:ふあん|cemas|anxiety
安心:あんしん|lega|relief
後悔:こうかい|penyesalan|regret
尊敬:そんけい|rasa hormat|respect
感謝:かんしゃ|rasa terima kasih|gratitude
期待:きたい|harapan|expectation
希望:きぼう|keinginan, harapan|hope
信用:しんよう|kepercayaan|trust
誤解:ごかい|salah paham|misunderstanding
冗談:じょうだん|bercanda|joke
性格:せいかく|kepribadian|personality
態度:たいど|sikap|attitude
勇気:ゆうき|keberanian|courage
自信:じしん|percaya diri|confidence
我慢:がまん|menahan diri|endurance
遠慮:えんりょ|sungkan|holding back
迷惑:めいわく|merepotkan|nuisance
興味:きょうみ|minat|interest
理解:りかい|pemahaman|understanding
= n3-kerja1 | Kata kerja 1: berpikir dan berhubungan | Verbs 1: thinking and relating
信:しん+じる|percaya|to believe
疑:うたが+う|curiga|to doubt
感:かん+じる|merasa|to feel
悩:なや+む|galau|to be troubled
迷:まよ+う|bimbang, tersesat|to hesitate, get lost
諦:あきら+める|menyerah|to give up
認:みと+める|mengakui|to admit
許:ゆる+す|memaafkan, mengizinkan|to forgive, permit
誤:あやま+る|keliru|to err
気:き+づく|menyadari|to notice
思:おも+い+出:だ+す|teringat|to recall
伝:つた+える|menyampaikan|to convey
伝:つた+わる|tersampaikan|to be conveyed
表:あらわ+す|mengungkapkan|to express
示:しめ+す|menunjukkan|to show
述:の+べる|menyatakan|to state
従:したが+う|menuruti|to follow, obey
逆:さか+らう|melawan|to go against
守:まも+る|menjaga, menepati|to protect, keep
破:やぶ+る|melanggar, merobek|to break, tear
助:たす+ける|menolong|to help
支:ささ+える|menopang|to support
励:はげ+ます|menyemangati|to encourage
慰:なぐさ+める|menghibur|to comfort
責:せ+める|menyalahkan|to blame
騙:だま+す|menipu|to deceive
裏切:うらぎ+る|mengkhianati|to betray
付:つ+き+合:あ+う|bergaul, berpacaran|to associate with, date
仲直:なかなお+り+する|berbaikan|to make up
別:わか+れる|berpisah|to part
= n3-kerja2 | Kata kerja 2: gerak dan perubahan | Verbs 2: movement and change
進:すす+む|maju|to advance
戻:もど+る|kembali|to go back
移:うつ+る|berpindah|to move
近:ちか+づく|mendekat|to approach
離:はな+れる|menjauh|to separate from
追:お+う|mengejar|to chase
追:お+い+越:こ+す|menyalip|to overtake
追:お+い+付:つ+く|menyusul|to catch up
避:さ+ける|menghindari|to avoid
防:ふせ+ぐ|mencegah|to prevent
起:お+こる|terjadi|to occur
現:あらわ+れる|muncul|to appear
消:き+える|menghilang|to disappear
失:うしな+う|kehilangan|to lose
残:のこ+る|tersisa|to remain
加:くわ+える|menambahkan|to add
減:へ+らす|mengurangi|to reduce
広:ひろ+がる|meluas|to spread
縮:ちぢ+む|menyusut|to shrink
伸:の+びる|memanjang, berkembang|to stretch, grow
溶:と+ける|meleleh, larut|to melt
凍:こお+る|membeku|to freeze
燃:も+える|terbakar|to burn
焼:や+ける|matang terpanggang|to be baked
枯:か+れる|layu|to wither
腐:くさ+る|busuk|to rot
沈:しず+む|tenggelam|to sink
浮:う+く|mengapung|to float
流:なが+れる|mengalir|to flow
揺:ゆ+れる|berguncang|to shake
倒:たお+れる|roboh, pingsan|to fall down
折:お+れる|patah|to snap
破:やぶ+れる|sobek|to be torn
溜:た+まる|menumpuk|to pile up
混:ま+ぜる|mencampur|to mix
= n3-kerja3 | Kata kerja 3: tangan dan urusan | Verbs 3: hands and business
扱:あつか+う|menangani|to handle
与:あた+える|memberikan|to give
得:え+る|mendapatkan|to gain
求:もと+める|meminta, mencari|to seek
受:う+け+取:と+る|menerima|to receive
引:ひ+き+受:う+ける|menyanggupi|to take on
申:もう+し+込:こ+む|mendaftar|to apply
取:と+り+消:け+す|membatalkan|to cancel
済:す+ませる|menyelesaikan|to get done
間違:まちが+える|salah|to make a mistake
確:たし+かめる|memastikan|to make sure
試:ため+す|mencoba|to try out
含:ふく+む|mengandung|to include
占:し+める|menempati (persen)|to account for
抱:かか+える|menanggung, memeluk|to hold, have (problems)
握:にぎ+る|menggenggam|to grip
掴:つか+む|menangkap, menggenggam|to grab
離:はな+す|melepaskan|to let go
投:な+げる|melempar|to throw
蹴:け+る|menendang|to kick
殴:なぐ+る|memukul|to punch
隠:かく+す|menyembunyikan|to hide
貼:は+る|menempelkan|to stick
塗:ぬ+る|mengoleskan, mengecat|to spread, paint
掘:ほ+る|menggali|to dig
埋:う+める|mengubur|to bury
結:むす+ぶ|mengikat|to tie
外:はず+す|melepas, mencopot|to remove
畳:たた+む|melipat|to fold
磨:みが+く|menggosok|to polish, brush
稼:かせ+ぐ|mencari uang|to earn
貯:た+める|menabung|to save up
払:はら+い+戻:もど+す|mengembalikan uang|to refund
= n3-sifat | Sifat | Adjectives
激:はげ+しい|hebat, keras|intense
鋭:するど+い|tajam|sharp
鈍:にぶ+い|tumpul, lamban|dull
細:こま+かい|rinci, kecil-kecil|fine, detailed
詳:くわ+しい|rinci, paham betul|detailed, knowledgeable
親:した+しい|akrab|close, familiar
貧:まず+しい|miskin|poor
賢:かしこ+い|cerdas|clever
苦:くる+しい|menyakitkan, sesak|painful
辛:つら+い|berat (perasaan)|hard to bear
悔:くや+しい|kesal karena kalah|frustrated
懐:なつ+かしい|bikin kangen|nostalgic
羨:うらや+ましい|iri|envious
恐:おそ+ろしい|mengerikan|terrible
怪:あや+しい|mencurigakan|suspicious
面倒:めんどう+くさい|merepotkan|a bother
もったいない|sayang, mubazir|wasteful
仕方:しかた+ない|apa boleh buat|it can't be helped
積極的:せっきょくてき|proaktif|proactive
消極的:しょうきょくてき|pasif|passive
具体的:ぐたいてき|konkret|concrete
正直:しょうじき|jujur|honest
真剣:しんけん|serius|earnest
冷静:れいせい|berkepala dingin|calm
勝手:かって|seenaknya|selfish
贅沢:ぜいたく|mewah|luxurious
地味:じみ|sederhana, nggak mencolok|plain
派手:はで|mencolok|showy
平気:へいき|tenang saja, nggak masalah|unbothered
無駄:むだ|sia-sia|futile
適切:てきせつ|tepat|appropriate
豊:ゆた+か|kaya, melimpah|rich, abundant
わがまま|egois, manja|selfish, spoilt
= n3-keterangan | Kata keterangan dan waktu | Adverbs and time
突然:とつぜん|tiba-tiba|suddenly
偶然:ぐうぜん|kebetulan|by chance
次々:つぎつぎ+に|satu demi satu|one after another
徐々:じょじょ+に|perlahan-lahan|gradually
次第:しだい+に|lama-lama|gradually
相変:あいか+わらず|masih seperti biasa|as ever
早速:さっそく|langsung|at once
至急:しきゅう|sesegera mungkin|urgently
常:つね+に|selalu|always
滅多:めった+に|jarang (+ negatif)|rarely (+ negative)
当然:とうぜん|sudah sewajarnya|naturally
案外:あんがい|di luar dugaan|unexpectedly
意外:いがい+に|nggak disangka|surprisingly
結局:けっきょく|ujung-ujungnya|in the end
一応:いちおう|untuk berjaga-jaga|just in case, more or less
実:じつ+は|sebenarnya|actually
確:たし+か|kalau nggak salah|if I remember right
例:たと+えば|misalnya|for example
特:とく+に|khususnya|in particular
全:まった+く|sama sekali|completely
かなり|cukup banyak|considerably
ずいぶん|lumayan sekali|quite
せめて|setidaknya|at least
いよいよ|akhirnya tiba saatnya|at long last
いつの+間:ま+にか|tahu-tahu|before one knows it
しばらく|sementara, sudah lama|for a while
この+間:あいだ|beberapa waktu lalu|the other day
将来:しょうらい|masa depan|the future
現在:げんざい|sekarang|at present
当時:とうじ|waktu itu|at that time
`;

const markup = (s) => s.split('+').map((x) => x.replace(/^(.+):(.+)$/, '{$1|$2}')).join('');
const parse = (level, text) => {
  const groups = [];
  for (const line of text.trim().split('\n')) {
    if (line.startsWith('= ')) {
      const [id, ind, en] = line.slice(2).split(' | ');
      groups.push({ id, level, title: { id: ind, en }, rows: [] });
    } else {
      const f = line.split('|');
      if (f.length !== 3) throw new Error(`vocab: ${line}`);
      groups.at(-1).rows.push({ jp: markup(f[0]), meaning: { id: f[1], en: f[2] } });
    }
  }
  return groups;
};
export const MORE_WORDS = [...parse('n5', N5), ...parse('n4', N4), ...parse('n3', N3)];
