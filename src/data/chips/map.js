// Chips, part 1: the industry, the job, and the plan.
import { lesson } from '../notation.js';

export const MAP = [
lesson('peta-industri', 'map', 'Peta industri semikonduktor ¦ A map of the semiconductor industry', 'Desain, fabrikasi, perakitan dan pengujian: siapa mengerjakan apa, dan di mana. ¦ Design, fabrication, assembly and test: who does what, and where.', String.raw`
. Dari luar, "industri chip" kelihatan seperti satu industri. Dari dalam, itu tiga pekerjaan yang sangat berbeda: **merancang** chip, **membuat** chip di wafer, lalu **merakit dan menguji**. Alatnya beda, latar belakang orangnya beda, kotanya sering beda. Kalau kamu datang dari Computer Science, peta ini menentukan pintu mana yang masuk akal kamu ketuk. ¦ From outside, "the chip industry" looks like one industry. From inside it is three very different jobs: **designing** a chip, **making** it on a wafer, then **assembling and testing** it. The tools differ, the backgrounds differ, and often so do the cities. If you come from Computer Science, this map tells you which door is worth knocking on.
@ chain Yang berpindah antar tahap: file tata letak (GDSII), wafer jadi, lalu chip yang sudah dikemas. ¦ What moves between stages: a layout file (GDSII), finished wafers, then packaged chips.
# Tiga tahap ¦ The three stages
| Tahap ¦ Stage | Yang dikerjakan ¦ The work | Latar yang biasa dicari ¦ Usual background
| Desain ¦ Design | Dari spesifikasi sampai tata letak: arsitektur, RTL, verifikasi, tata letak fisik, sirkuit analog. Semuanya di komputer ¦ From specification to layout: architecture, RTL, verification, physical design, analog circuits. All of it on computers | Elektro, teknik komputer, Computer Science ¦ Electrical, computer engineering, computer science
| Fabrikasi ¦ Fabrication | Ratusan langkah proses di ruang bersih: litografi, etsa, deposisi, implantasi, pengukuran ¦ Hundreds of process steps in a clean room: lithography, etch, deposition, implantation, metrology | Kimia, fisika, material, mesin, elektro ¦ Chemistry, physics, materials, mechanical, electrical
| Rakit dan uji ¦ Assembly and test | Wafer dipotong, dipasang di kemasan, disambung, lalu tiap chip diuji ¦ Wafers are cut, mounted in packages, connected, and every chip is tested | Mesin, elektro, industri, material ¦ Mechanical, electrical, industrial, materials
. Ada juga orang software di fabrikasi dan pengujian (otomasi pabrik, analisis data yield, program penguji). Tapi pintu yang pekerjaan **intinya** menulis kode adalah desain, khususnya verifikasi. ¦ There are software people in fabrication and test too (factory automation, yield data analysis, test programs). But the door where writing code **is the core job** is design, and verification in particular.
# Jenis perusahaan ¦ Kinds of company
| Jenis ¦ Kind | Artinya ¦ Meaning | Contoh ¦ Examples
| Fabless | Merancang sendiri, pembuatannya dititipkan ke pabrik lain ¦ Designs chips, has others make them | Qualcomm, MediaTek, Broadcom, AMD
| Foundry | Membuat chip rancangan orang lain ¦ Makes chips that others designed | TSMC, GlobalFoundries, UMC
| IDM | Merancang dan membuat sendiri ¦ Designs and makes its own | Intel, Micron, Infineon
| OSAT | Jasa perakitan dan pengujian ¦ Assembly and test as a service | ASE, Amkor
| EDA dan IP ¦ EDA and IP | Alat desain, dan blok siap pakai seperti inti prosesor ¦ Design tools, and ready-made blocks such as processor cores | Synopsys, Cadence, Siemens EDA, Arm
. Batasnya nggak selalu rapi: Intel juga membuka jasa foundry, dan OSAT bisa ikut merancang kemasan. Yang penting saat membaca lowongan: perusahaan yang **merancang** (fabless, IDM, IP) yang punya lowongan verifikasi. OSAT murni jarang punya. ¦ The borders are not always clean: Intel also offers foundry services, and an OSAT may help design packages. What matters when you read postings: companies that **design** (fabless, IDM, IP) have verification jobs. A pure OSAT rarely does.
# Singapura dan Penang ¦ Singapore and Penang
* **Singapura** punya semuanya dalam satu kota: pabrik wafer (Micron, GlobalFoundries), pembuat mesin, dan kantor desain. Badan ekonominya menyebut Broadcom, Marvell, Realtek, Silicon Labs, Skyworks, Qualcomm, dan MediaTek sebagai perusahaan desain yang ada di sana, dan sekitar seperlima peralatan semikonduktor dunia dibuat di Singapura ([EDB](https://www.edb.gov.sg/en/industries/semiconductor.html)). ¦ **Singapore** has it all in one city: wafer fabs (Micron, GlobalFoundries), equipment makers and design offices. Its economic agency names Broadcom, Marvell, Realtek, Silicon Labs, Skyworks, Qualcomm and MediaTek among the design companies there, and says about a fifth of the world's semiconductor equipment is made in Singapore ([EDB](https://www.edb.gov.sg/en/industries/semiconductor.html)).
* **Malaysia** kuat di perakitan dan pengujian: sekitar 13% dari kapasitas perakitan, pengujian, dan pengemasan dunia ([Bank Negara Malaysia](https://www.bnm.gov.my/publications/emr2024/box1)). Pusatnya di Penang. ¦ **Malaysia** is strong in assembly and test: about 13% of the world's assembly, testing and packaging ([Bank Negara Malaysia](https://www.bnm.gov.my/publications/emr2024/box1)). Penang is its centre.
* **Penang** punya sekitar 60 perusahaan semikonduktor, termasuk IDM besar, dan sedang mendorong desain lewat taman desain IC di Bayan Lepas yang didukung pemerintah negara bagian (Penang Institute, Penang Economic Outlook 2026). Intel, AMD, dan Altera pernah memasang lowongan verifikasi di sana. ¦ **Penang** has about 60 semiconductor companies, large IDMs among them, and is pushing into design with a state-backed IC design park in Bayan Lepas (Penang Institute, Penang Economic Outlook 2026). Intel, AMD and Altera have posted verification jobs there.
! Satu nama perusahaan bisa punya kantor dengan fungsi berbeda. Kantor di Penang bisa berupa pabrik perakitan, tim desain, atau dua-duanya. Baca deskripsi kerjanya, jangan cuma nama dan kotanya. ¦ One company name can cover sites with different jobs. A Penang site may be an assembly plant, a design team, or both. Read the job description, not just the name and the city.
# Perjalanan satu chip ¦ The life of one chip
@ flow
. Setelah spesifikasi, desainer menulis **RTL** (register-transfer level): deskripsi perilaku chip per siklus clock, dalam Verilog atau SystemVerilog. Alat sintesis mengubahnya jadi jaringan gerbang, tim fisik menata jutaan gerbang itu di atas silikon, lalu hasilnya dikirim ke pabrik. Pengiriman itu disebut **tape-out**. ¦ After the specification, designers write **RTL** (register-transfer level): what the chip does in each clock cycle, in Verilog or SystemVerilog. A synthesis tool turns it into a network of gates, the physical team places those millions of gates on silicon, and the result goes to the fab. That hand-over is called **tape-out**.
. Di software, bug yang lolos ditambal besok. Di silikon, bug yang lolos berarti membuat ulang masker, menunggu pabrik berbulan-bulan, dan kehilangan jendela pasar. Makanya verifikasi berjalan **sepanjang** alur, bukan tahap kecil di akhir. ¦ In software, a bug that slips through is patched tomorrow. In silicon, it means new masks, months of waiting for the fab, and a missed market window. That is why verification runs **along the whole** flow instead of being a small step at the end.
? Perusahaan yang merancang chip sendiri tapi menitipkan pembuatannya ke pabrik lain disebut apa? ¦ What do you call a company that designs its own chips but has others make them?
+ Fabless
- Foundry
- OSAT
- IDM
^ Fabless artinya tanpa fab. Kebalikannya, foundry membuat tanpa merancang, dan IDM melakukan dua-duanya. ¦ Fabless means without a fab. A foundry is the opposite: it makes but does not design. An IDM does both.
? Apa yang dikirim tim desain ke pabrik saat tape-out? ¦ What does the design team send to the fab at tape-out?
+ File tata letak lapisan-lapisan chip ¦ Layout files for the chip's layers
- Kode RTL dalam SystemVerilog ¦ The RTL in SystemVerilog
- Wafer yang sudah diuji ¦ Tested wafers
- Laporan coverage ¦ The coverage report
^ Pabrik membuat masker dari tata letak (GDSII atau OASIS). RTL sudah lama diterjemahkan sebelum titik itu. ¦ The fab makes masks from the layout (GDSII or OASIS). The RTL was translated long before that point.
? Kamu bisa Python dan C++, belum pernah menyentuh ruang bersih. Bagian mana yang pekerjaan intinya paling dekat dengan kemampuanmu? ¦ You know Python and C++ and have never been in a clean room. Which area's core work is closest to your skills?
+ Verifikasi desain ¦ Design verification
- Integrasi proses litografi ¦ Lithography process integration
- Rekayasa bahan kemasan ¦ Packaging materials engineering
- Perawatan mesin etsa ¦ Etch equipment maintenance
^ Verifikasi itu menulis program yang menguji program lain, hanya saja yang diuji adalah perangkat keras. ¦ Verification is writing programs that test another program, except that the thing under test is hardware.
? Kenapa OSAT murni jarang membuka lowongan verifikasi RTL? ¦ Why does a pure OSAT rarely post RTL verification jobs?
+ Karena pekerjaannya dimulai setelah wafer jadi, bukan saat RTL ditulis ¦ Because its work starts once wafers are finished, not while RTL is being written
- Karena chip yang dirakitnya nggak pernah punya bug ¦ Because the chips it assembles never have bugs
- Karena pengujian di OSAT dilakukan tanpa program ¦ Because testing at an OSAT uses no programs
- Karena verifikasi dilakukan di foundry ¦ Because verification is done at the foundry
^ OSAT menguji **tiap keping** untuk cacat produksi. Verifikasi memeriksa **rancangannya**, sekali untuk semua keping, sebelum tape-out. ¦ An OSAT tests **every part** for manufacturing defects. Verification checks **the design**, once for all parts, before tape-out.
? Apa beda pengujian produksi (test) dan verifikasi desain? ¦ How do production test and design verification differ?
+ Test mencari cacat pembuatan di tiap chip, verifikasi mencari kesalahan rancangan ¦ Test looks for manufacturing defects in each chip, verification looks for mistakes in the design
- Test dilakukan sebelum tape-out, verifikasi sesudahnya ¦ Test happens before tape-out, verification after it
- Keduanya sama, cuma beda istilah antarnegara ¦ They are the same, the word differs by country
- Test hanya untuk chip analog ¦ Test is only for analog chips
^ Chip yang rancangannya salah akan lulus test produksi dengan mulus: semua keping salah dengan cara yang sama. ¦ A chip with a wrong design sails through production test: every part is wrong in the same way.
? RTL menggambarkan apa? ¦ What does RTL describe?
+ Data apa yang berpindah antar register di tiap siklus clock ¦ Which data moves between registers in each clock cycle
- Posisi transistor di atas silikon ¦ Where transistors sit on the silicon
- Urutan langkah kimia di pabrik ¦ The order of chemical steps in the fab
- Program yang dijalankan prosesor setelah chip jadi ¦ The program a processor runs once the chip exists
^ Itu asal namanya: register-transfer level. Posisi fisik baru muncul di tahap tata letak. ¦ That is where the name comes from: register-transfer level. Physical position only appears in the layout stage.
`),

lesson('kenapa-verifikasi', 'map', 'Kenapa verifikasi, dan kenapa cocok dari CS ¦ Why verification, and why it suits CS', 'Masalahnya, isi harinya, dan apa yang sudah kamu punya. ¦ The problem, the daily work, and what you already have.', String.raw`
. Verifikasi menjawab satu pertanyaan: **apakah rancangan ini berperilaku sesuai spesifikasi, di semua keadaan yang mungkin?** Kedengarannya sederhana. Lihat dulu seberapa besar kata "semua" itu. ¦ Verification answers one question: **does this design behave as specified, in every situation that can occur?** It sounds simple. First look at how big "every" is.
# Kenapa nggak dicoba semua saja ¦ Why not just try everything
. Penjumlah 32 bit punya dua masukan 32 bit, jadi $2^{64}$ kombinasi. Dengan satu miliar tes per detik: ¦ A 32-bit adder has two 32-bit inputs, so $2^{64}$ combinations. At a billion tests per second:
= \frac{2^{64}}{10^9\ \text{/s}} \approx 1.8\times10^{10}\ \text{s} \approx 585\ \text{tahun/years}
. Itu penjumlah, rangkaian tanpa ingatan. Begitu ada register, keluarannya juga bergantung pada **riwayat**. Blok dengan 100 flip-flop punya sampai $2^{100}$ state. Mencoba semua itu mustahil, jadi seluruh keahlian verifikasi adalah: **memilih** apa yang dites, **tahu** apa yang belum tersentuh, dan **membuktikan** secara matematis bagian yang cukup kecil. ¦ And that is an adder, a circuit with no memory. Add registers and the output also depends on **history**. A block with 100 flip-flops has up to $2^{100}$ states. Trying them all is impossible, so the whole craft of verification is: **choosing** what to test, **knowing** what has not been touched, and **proving** mathematically the parts that are small enough.
! Seberapa sulit? Survei Siemens EDA dan Wilson Research tahun 2024 (597 responden) menemukan hanya 14% proyek IC/ASIC yang silikon pertamanya langsung berhasil, terendah dalam dua dekade ([laporannya](https://verificationacademy.com/topics/planning-measurement-and-analysis/wrg-industry-data-and-trends/2024-siemens-eda-and-wilson-research-group-ic-asic-functional-verification-trend-report/)). ¦ How hard is it? The 2024 Siemens EDA and Wilson Research survey (597 responses) found that only 14% of IC/ASIC projects had first-silicon success, the lowest in two decades ([the report](https://verificationacademy.com/topics/planning-measurement-and-analysis/wrg-industry-data-and-trends/2024-siemens-eda-and-wilson-research-group-ic-asic-functional-verification-trend-report/)).
# Isi testbench, dalam istilah software ¦ A testbench in software terms
| Verifikasi ¦ Verification | Padanan di software ¦ Software counterpart
| DUT (design under test) | Kode yang diuji ¦ The code under test
| Stimulus acak dengan batasan ¦ Constrained-random stimulus | Property-based testing, fuzzing
| Scoreboard dengan model acuan ¦ Scoreboard with a reference model | Test oracle, differential testing
| Assertion (SVA) | Assert, tapi tentang urutan kejadian dalam waktu ¦ Assert, but about sequences over time
| Functional coverage | Daftar skenario yang wajib pernah terjadi, bukan coverage baris kode ¦ A list of scenarios that must have happened, not line coverage
| UVM | Framework berorientasi objek, semacam JUnit yang jauh lebih besar ¦ An object-oriented framework, like a much larger JUnit
| Regresi semalam ¦ Nightly regression | CI dengan ribuan seed ¦ CI with thousands of seeds
. Hampir semua idenya sudah kamu kenal. Yang baru dua: **waktu** (semuanya terjadi serentak, diatur clock) dan **perangkat kerasnya** sendiri. Itu sebabnya kursus ini mulai dari logika digital, bukan langsung UVM. ¦ You already know most of the ideas. Two things are new: **time** (everything happens at once, paced by a clock) and the **hardware** itself. That is why this course starts with digital logic instead of jumping to UVM.
# Seperti apa harinya ¦ What a day looks like
* Membaca spesifikasi dan menulis **rencana verifikasi**: fitur apa saja, bagaimana dites, kapan dianggap selesai. ¦ Reading the specification and writing a **verification plan**: which features, how each is tested, when it counts as done.
* Menulis komponen testbench, sequence, dan assertion dalam SystemVerilog. ¦ Writing testbench components, sequences and assertions in SystemVerilog.
* Menyelidiki kegagalan regresi: mulai dari log, buka waveform, telusuri mundur sampai sinyal pertama yang salah. Ini porsi besar dari harinya. ¦ Investigating regression failures: start from the log, open the waveform, trace back to the first wrong signal. This is a large part of the day.
* Berdebat (dengan sopan) sama desainer: ini bug RTL, bug testbench, atau spesifikasinya yang ambigu? ¦ Arguing (politely) with the designer: is this an RTL bug, a testbench bug, or an ambiguous specification?
* Menulis skrip Python, Perl, atau shell untuk menjalankan ribuan simulasi dan merangkum hasilnya. ¦ Writing Python, Perl or shell scripts that run thousands of simulations and summarise them.
# Kerjaan tetangga ¦ Neighbouring jobs
| Peran ¦ Role | Bedanya dengan verifikasi ¦ How it differs from verification
| RTL design | Menulis rancangannya. Biasanya lebih menuntut dasar elektro dan pengalaman mikroarsitektur ¦ Writes the design itself. Usually asks for more electrical background and microarchitecture experience
| Formal verification | Membuktikan properti dengan solver. Dekat dengan logika dan SAT/SMT ¦ Proves properties with solvers. Close to logic and SAT/SMT
| Emulation | Menjalankan desain di perangkat khusus atau FPGA supaya cukup cepat untuk boot sistem operasi ¦ Runs the design on special hardware or FPGAs, fast enough to boot an operating system
| Post-silicon validation | Menguji chip sungguhan di lab ¦ Tests real chips in the lab
| Design for test (DFT) | Menambah rangkaian supaya cacat produksi bisa ditemukan ¦ Adds circuitry so that manufacturing defects can be found
| CAD / EDA software | Membuat alat yang dipakai semua orang di atas. Paling dekat dengan CS murni ¦ Builds the tools everyone above uses. The closest to pure CS
. Peran-peran itu saling pindah. Verifikasi sering jadi pintu masuk karena kebutuhannya besar dan keterampilan programnya langsung terpakai. Jujurnya: sebagian besar lowongan minta pengalaman, dan lowongan tingkat pemula bersaing ketat. Proyek yang bisa kamu tunjukkan adalah pembeda yang bisa kamu kendalikan. ¦ People move between these roles. Verification is often the way in, because demand is large and programming skill is used directly. To be honest: most postings ask for experience, and entry-level ones are competitive. Projects you can show are the difference you control.
{ Penjumlah 4 bit dengan carry masuk punya 512 kombinasi, bisa dicoba semua. Berapa untuk penjumlah 8, 16, dan 32 bit, dan mana yang masih masuk akal dengan satu miliar tes per detik? ¦ A 4-bit adder with carry-in has 512 cases, so all can be tried. How many for 8, 16 and 32 bits, and which are still feasible at a billion tests per second?
. Dua masukan $n$ bit dan satu carry: $2^{2n+1}$ kombinasi. ¦ Two $n$-bit inputs and one carry: $2^{2n+1}$ combinations.
| n | Kombinasi ¦ Cases | Waktu ¦ Time
| 8 | $2^{17} = 131072$ | 0.13 ms
| 16 | $2^{33} \approx 8.6\times10^9$ | 8.6 s
| 32 | $2^{65} \approx 3.7\times10^{19}$ | ± 1170 tahun ¦ ± 1170 years
. Menambah satu bit di tiap masukan mengalikan pekerjaan dengan empat. Simulator RTL juga jauh lebih lambat dari satu miliar kasus per detik, jadi 16 bit pun sudah batasnya. Untuk 32 bit, jalannya adalah formal: solver membuktikan ekuivalensinya tanpa menghitung satu per satu. ¦ Each extra bit per input multiplies the work by four. RTL simulators are also far slower than a billion cases per second, so 16 bits is already the limit. For 32 bits the answer is formal: a solver proves equivalence without enumerating.
}
{ Sebuah pembanding 32 bit salah hanya kalau $a=b$. Tes memilih $a$ dan $b$ acak merata, 1000 tes per detik. Berapa lama sampai peluang menemukan bug-nya 99%? Lalu 5% tes dipaksa memakai $a=b$. Berapa tes sekarang? ¦ A 32-bit comparator is wrong only when $a=b$. The test picks $a$ and $b$ uniformly at random, 1000 tests per second. How long until the chance of finding the bug is 99%? Then 5% of the tests are forced to use $a=b$. How many tests now?
= 1-(1-p)^n\ge0.99 \;\Rightarrow\; n=\frac{\ln 0.01}{\ln(1-p)}\approx\frac{4.6}{p}
. $p=2^{-32}$: $n\approx1.98\times10^{10}$ tes, atau **229 hari**. Dengan $p=0.05$: **90 tes**, kurang dari sepersepuluh detik. ¦ $p=2^{-32}$: $n\approx1.98\times10^{10}$ tests, or **229 days**. With $p=0.05$: **90 tests**, under a tenth of a second.
. Menambah 100 komputer cuma membeli faktor 100. Satu kalimat yang memahami desainnya membeli faktor 200 juta. Itulah pekerjaan insinyur verifikasi. ¦ Adding 100 computers buys only a factor of 100. One sentence that understands the design buys a factor of 200 million. That is a verification engineer's job.
}
? Kenapa mengetes semua masukan nggak cukup untuk rangkaian yang punya register? ¦ Why is trying every input not enough for a circuit with registers?
+ Keluarannya juga bergantung pada state, yaitu riwayat masukan ¦ Its output also depends on state, that is, on past inputs
- Register membuat simulasi nggak deterministik ¦ Registers make simulation non-deterministic
- Register hanya bisa dites setelah chip jadi ¦ Registers can only be tested on real silicon
- Masukannya selalu lebih dari 64 bit ¦ The inputs are always wider than 64 bits
^ Bug di FIFO yang kita temukan nanti baru muncul setelah delapan push dalam urutan tertentu. Tiap masukannya sendiri biasa saja. ¦ The FIFO bug we find later only appears after eight pushes in a certain history. Each input on its own is ordinary.
? Scoreboard dengan model acuan paling mirip dengan apa di software? ¦ What does a scoreboard with a reference model resemble most in software?
+ Differential testing: jalankan dua implementasi, bandingkan hasilnya ¦ Differential testing: run two implementations and compare
- Profiling
- Code review
- Static typing
^ Model acuan adalah implementasi kedua yang lebih sederhana dan ditulis terpisah. Beda hasil berarti salah satunya salah, dan belum tentu DUT. ¦ The reference model is a second, simpler implementation written separately. A difference means one of them is wrong, not necessarily the DUT.
? Functional coverage 100% berarti apa? ¦ What does 100% functional coverage mean?
+ Semua skenario yang kita daftarkan pernah terjadi ¦ Every scenario we listed has occurred
- Desainnya bebas bug ¦ The design has no bugs
- Semua baris RTL pernah dieksekusi ¦ Every line of RTL has run
- Semua state yang mungkin sudah dikunjungi ¦ Every possible state has been visited
^ Coverage hanya sebaik daftarnya. Skenario yang lupa ditulis nggak akan muncul sebagai lubang. ¦ Coverage is only as good as its list. A scenario nobody wrote down never shows up as a hole.
? Regresi gagal. Urutan penyelidikan yang paling masuk akal? ¦ A regression fails. Which order of investigation makes most sense?
+ Pesan error pertama di log, lalu waveform di waktu itu, lalu telusuri mundur ¦ First error in the log, then the waveform at that time, then trace back
- Error terakhir di log, karena paling baru ¦ The last error in the log, because it is the newest
- Baca seluruh RTL dari baris pertama ¦ Read all the RTL from line one
- Jalankan dengan seed lain sampai lulus ¦ Rerun with other seeds until it passes
^ Error pertama paling dekat dengan penyebabnya, sisanya sering cuma akibat. Ganti seed sampai lulus cuma menyembunyikan bug. ¦ The first error is closest to the cause; the rest are often consequences. Changing seeds until it passes hides the bug.
? Yang paling membedakan verifikasi dari testing software biasa? ¦ What sets verification apart from ordinary software testing the most?
+ Banyak hal terjadi serentak di tiap clock, dan bug yang lolos sangat mahal diperbaiki ¦ Many things happen at once in every clock cycle, and escaped bugs are very expensive to fix
- Verifikasi nggak memakai bahasa berorientasi objek ¦ Verification uses no object-oriented language
- Verifikasi nggak perlu model acuan ¦ Verification needs no reference model
- Verifikasi hanya dilakukan sekali di akhir ¦ Verification is done once, at the end
^ Kelas, inheritance, dan model acuan justru dipakai setiap hari. Konkurensi dan ongkos kesalahannya yang beda. ¦ Classes, inheritance and reference models are used daily. Concurrency and the price of mistakes are what differ.
? Peran mana yang membuat alat simulasi dan sintesis itu sendiri? ¦ Which role builds the simulation and synthesis tools themselves?
+ Engineer software EDA ¦ EDA software engineer
- Engineer DFT ¦ DFT engineer
- Engineer validasi pasca-silikon ¦ Post-silicon validation engineer
- Engineer tata letak fisik ¦ Physical design engineer
^ Simulator adalah compiler, dan place and route adalah optimasi graf raksasa. Itu masalah CS murni. ¦ A simulator is a compiler, and place and route is a giant graph optimisation. Those are pure CS problems.
`),

lesson('rencana-belajar', 'map', 'Rencana belajar dan alat gratis ¦ Study plan and free tools', 'Urutan yang masuk akal, tanda kamu siap lanjut, dan simulator yang bisa dipakai hari ini. ¦ A sensible order, signs that you are ready to go on, and simulators you can use today.', String.raw`
. Urutannya bukan selera: tiap tahap memakai yang sebelumnya. UVM tanpa SystemVerilog terasa seperti mantra, dan SystemVerilog tanpa logika digital membuatmu menulis kode yang jalan di simulator tapi nggak berarti apa-apa sebagai perangkat keras. ¦ The order is not a matter of taste: every stage uses the one before. UVM without SystemVerilog feels like incantations, and SystemVerilog without digital logic lets you write code that simulates but means nothing as hardware.
# Lima tahap dan tanda selesainya ¦ Five stages and how to know you are done
| Tahap ¦ Stage | Kamu siap lanjut kalau bisa ¦ You are ready to go on when you can
| Logika digital ¦ Digital logic | Menggambar pendeteksi pola sebagai FSM, dan menghitung frekuensi maksimum dari jeda jalurnya ¦ Draw a pattern detector as an FSM, and compute the maximum frequency from path delays
| Verilog | Menulis FIFO dan testbench yang mengecek dirinya sendiri, dan menjelaskan beda ‹=› dan ‹<=› ¦ Write a FIFO with a self-checking testbench, and explain ‹=› versus ‹<=›
| SystemVerilog | Menulis stimulus acak dengan constraint, coverage, dan tiga assertion untuk FIFO itu ¦ Write constrained-random stimulus, coverage and three assertions for that FIFO
| UVM | Membangun env lengkap dari berkas kosong, dan menjelaskan jalannya satu item dari sequence sampai scoreboard ¦ Build a complete env from an empty file, and explain an item's trip from sequence to scoreboard
| Proyek ¦ Projects | Punya repositori publik yang bisa dijalankan orang lain dengan satu perintah ¦ Have a public repository that anyone can run with one command
! Jangan nunggu sempurna di satu tahap. Kalau kolom kanan bisa kamu lakukan tanpa menyontek, lanjut. Yang bolong akan ketahuan sendiri di tahap berikutnya, dan materi lama tinggal dibuka lagi. ¦ Do not wait to be perfect at one stage. If you can do the right column without copying, move on. Gaps show themselves in the next stage, and the old lessons are still here.
# Alat gratis ¦ Free tools
| Alat ¦ Tool | Untuk apa ¦ What for | Batasnya ¦ Its limits
| [Icarus Verilog](https://github.com/steveicarus/iverilog) | Simulasi Verilog, paling gampang dipasang ¦ Verilog simulation, the easiest to install | Sebagian kecil SystemVerilog, tanpa kelas ¦ Little SystemVerilog, no classes
| [Verilator](https://github.com/verilator/verilator) | SystemVerilog, sangat cepat. Versi terbaru bisa kelas, ‹randomize()›, coverage, SVA, dan UVM ¦ SystemVerilog, very fast. Recent versions run classes, ‹randomize()›, coverage, SVA and UVM | Dua state (tanpa ‹x›), versi dari repositori distro sering ketinggalan ¦ Two-state (no ‹x›), and distro packages are often too old
| [Yosys](https://github.com/YosysHQ/yosys) dan nextpnr ¦ [Yosys](https://github.com/YosysHQ/yosys) and nextpnr | Sintesis dan place and route untuk FPGA iCE40 dan ECP5, plus formal ¦ Synthesis and place and route for iCE40 and ECP5 FPGAs, plus formal | Bukan alat yang dipakai untuk ASIC komersial ¦ Not what commercial ASIC teams use
| GTKWave | Melihat waveform ¦ Viewing waveforms | Tampilannya jadul, fungsinya cukup ¦ Looks dated, does the job
| [EDA Playground](https://www.edaplayground.com) | Simulator komersial lewat browser, setelah daftar ¦ Commercial simulators in the browser, after signing up | Hanya untuk contoh kecil, dan kodemu tersimpan di sana ¦ Small examples only, and your code is stored there
. Di kantor yang dipakai adalah VCS (Synopsys), Xcelium (Cadence), atau Questa (Siemens). Bahasanya sama, tombolnya beda. Konsep yang kamu pelajari dengan alat gratis tetap terpakai. ¦ At work the simulators are VCS (Synopsys), Xcelium (Cadence) or Questa (Siemens). The language is the same, the buttons differ. What you learn with free tools carries over.
# Menjalankan contoh di kursus ini ¦ Running this course's examples
. Semua kode di materi ini adalah berkas sungguhan di folder ‹hdl/› pada repositori situs ini, dan keluaran yang ditampilkan adalah hasil menjalankannya. Untuk bagian Verilog kamu cuma butuh Icarus: ¦ All code in these lessons is real files in the ‹hdl/› folder of this site's repository, and the output shown comes from running them. For the Verilog part you only need Icarus:
_ sudo apt install iverilog gtkwave make     # Ubuntu, WSL
_ brew install icarus-verilog gtkwave        # macOS
_ git clone https://github.com/azzam2912/herakliv-learning
_ cd herakliv-learning/hdl
_ make adder4
> adder4
. Bagian SystemVerilog dan UVM butuh Verilator versi 5 yang baru, solver ‹z3› untuk ‹randomize()›, dan sumber UVM. Kalau versi dari paket distro gagal, bangun dari sumbernya: ¦ The SystemVerilog and UVM parts need a recent Verilator 5, the ‹z3› solver for ‹randomize()›, and the UVM sources. If your distro's version fails, build from source:
_ sudo apt install git help2man perl python3 make autoconf g++ flex bison libfl-dev z3
_ git clone https://github.com/verilator/verilator
_ cd verilator && autoconf && ./configure && make -j4 && sudo make install
_ cd .. && git clone https://github.com/verilator/uvm
_ cd herakliv-learning/hdl
_ make types                       # SystemVerilog
_ make uvm UVM_HOME=../../uvm      # UVM
# Cara belajar yang jalan ¦ A way of studying that works
* **Prediksi dulu, baru jalankan.** Tulis keluaran yang kamu duga sebelum menekan enter. Selisihnya itulah yang kamu pelajari. ¦ **Predict, then run.** Write down the output you expect before pressing enter. The difference is what you learn.
* **Rusak dengan sengaja.** Hapus satu ‹else›, tukar ‹<=› dengan ‹=›, kurangi satu bit pointer. Lalu lihat apakah testbench-mu ketahuan. Kalau nggak, testbench-mu yang kurang. ¦ **Break things on purpose.** Remove an ‹else›, swap ‹<=› for ‹=›, drop a pointer bit. Then see whether your testbench notices. If not, the testbench is the problem.
* **Gambar rangkaiannya.** Setiap blok ‹always› harus bisa kamu gambar sebagai register dan logika. Kalau nggak bisa digambar, kemungkinan besar nggak bisa disintesis. ¦ **Draw the circuit.** You should be able to draw every ‹always› block as registers and logic. If you cannot draw it, it probably cannot be synthesised.
? Kenapa kursus ini mulai dari logika digital, bukan langsung UVM? ¦ Why does this course start with digital logic rather than UVM?
+ Kegagalan di UVM diselidiki di tingkat sinyal dan clock, jadi kamu harus paham rangkaiannya ¦ UVM failures are investigated at the level of signals and clocks, so you must understand the circuit
- UVM hanya bisa dijalankan setelah punya FPGA ¦ UVM only runs once you own an FPGA
- UVM ditulis dalam bahasa yang berbeda dari SystemVerilog ¦ UVM is written in a different language from SystemVerilog
- Lowongan nggak pernah menanyakan UVM ¦ Job postings never ask for UVM
^ UVM adalah pustaka kelas SystemVerilog. Menulisnya bagian mudah, menemukan kenapa ‹full› salah di 815 ns butuh dasar digital. ¦ UVM is a SystemVerilog class library. Writing it is the easy part; finding out why ‹full› is wrong at 815 ns takes digital basics.
? Kamu punya kode dengan kelas dan ‹randomize()›. Alat gratis mana yang bisa menjalankannya? ¦ You have code with classes and ‹randomize()›. Which free tool can run it?
+ Verilator versi baru ¦ A recent Verilator
- Icarus Verilog
- GTKWave
- nextpnr
^ Icarus nggak mendukung kelas. GTKWave cuma penampil, dan nextpnr menata letak hasil sintesis. ¦ Icarus does not support classes. GTKWave only displays, and nextpnr places synthesised designs.
? Kamu menghapus satu baris penting di desain, dan testbench-mu tetap lulus. Kesimpulan terbaik? ¦ You delete an important line of the design and your testbench still passes. Best conclusion?
+ Testbench-nya nggak mengecek perilaku itu ¦ The testbench does not check that behaviour
- Baris itu memang nggak perlu ¦ The line was not needed
- Simulatornya rusak ¦ The simulator is broken
- Desainnya lebih bagus sekarang ¦ The design is better now
^ Ini versi tangan dari mutation testing. Bisa saja barisnya memang mubazir, tapi selama kamu tahu baris itu penting, yang bolong adalah pengecekannya. ¦ This is mutation testing by hand. A line can be redundant, but as long as you know it matters, the hole is in the checking.
? Verilator bekerja dengan dua state. Bug jenis apa yang karena itu lebih gampang lolos? ¦ Verilator is two-state. Which kind of bug slips through more easily because of that?
+ Register yang lupa di-reset ¦ A register that was never reset
- Penjumlahan yang salah ¦ A wrong addition
- FSM dengan transisi yang tertukar ¦ An FSM with swapped transitions
- Alamat yang salah satu ¦ An address off by one
^ Simulator empat state menampilkan ‹x› untuk register yang belum diisi. Di dua state nilainya 0 atau 1, jadi kelihatan normal. ¦ A four-state simulator shows ‹x› for an uninitialised register. With two states it is 0 or 1 and looks normal.
? Mana yang paling meyakinkan sebagai proyek di repositori publik? ¦ Which is the most convincing project in a public repository?
+ FIFO kecil dengan testbench, coverage, dan satu perintah untuk menjalankannya ¦ A small FIFO with a testbench, coverage and one command to run it
- Prosesor besar tanpa testbench ¦ A big processor without a testbench
- Salinan tutorial tanpa perubahan ¦ An unchanged copy of a tutorial
- Tangkapan layar waveform tanpa kode ¦ Waveform screenshots without code
^ Untuk peran verifikasi, yang dinilai adalah cara kamu membuktikan sesuatu benar, dan apakah orang lain bisa mengulanginya. ¦ For a verification role, what counts is how you show that something is right, and whether others can repeat it.
`),
];
