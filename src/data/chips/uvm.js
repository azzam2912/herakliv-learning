// Chips, part 5: UVM. The testbench shown is /hdl/uvm and has been run on a good and a broken FIFO.
import { lesson } from '../notation.js';

export const UVM = [
lesson('uvm-arsitektur', 'uvm', 'UVM: kerangka dan cara jalannya ¦ UVM: structure and how it runs', 'Bab ini menjelaskan apa itu UVM, bagian-bagian dari sebuah testbench UVM, dan bagaimana semuanya dibuat, disambung, dan dijalankan. ¦ This chapter explains what UVM is, the parts of a UVM testbench, and how all of it is built, connected and run.', String.raw`
. Dengan kelas, proses, constraint, dan coverage kita punya semua bahan untuk sebuah testbench yang besar. Tetapi setiap orang akan menyusunnya dengan cara sendiri. Kalau setiap tim punya susunan yang lain, tidak ada bagian yang bisa dipakai ulang, dan orang baru harus belajar dari nol di setiap proyek. ¦ With classes, processes, constraints and coverage we have all the ingredients for a large testbench. But everyone would arrange them in their own way. If every team has a different arrangement, no part can be reused, and a newcomer must learn from scratch in every project.
: UVM (Universal Verification Methodology) ¦ UVM (Universal Verification Methodology) :: Sebuah pustaka kelas SystemVerilog, beserta kesepakatan tentang cara menyusun testbench dengannya. Standarnya bernomor IEEE 1800.2. ¦ A library of SystemVerilog classes, together with an agreement on how to arrange a testbench with them. Its standard is numbered IEEE 1800.2.
. Hampir semua lowongan verifikasi memintanya. Banyak orang takut padanya, karena kodenya penuh dengan makro, yaitu kata-kata yang diawali dengan tanda ‹\`›. Tetapi di baliknya ada beberapa pola perancangan perangkat lunak yang mungkin sudah kamu kenal. ¦ Almost all verification jobs ask for it. Many people fear it, because its code is full of macros, words that begin with the sign ‹\`›. But behind them are a few software design patterns that you may already know.
| Di UVM ¦ In UVM | Pola yang mirip ¦ The similar pattern |
| Factory, ‹type_id::create› | Factory, dependency injection |
| ‹uvm_analysis_port› | Observer, publish-subscribe |
| ‹uvm_config_db› | Service locator, yaitu tempat menitipkan konfigurasi ¦ Service locator, a place to leave configuration |
| ‹build_phase›, ‹run_phase› | Siklus hidup sebuah komponen ¦ The life cycle of a component |
| Sequence dan sequencer ¦ Sequence and sequencer | Produser dan konsumen yang saling menunggu ¦ A producer and a consumer that wait for each other |
# Siapa mengerjakan apa ¦ Who does what
. Sebuah testbench melakukan tiga pekerjaan yang berbeda: memilih masukan, menggerakkan dan mengamati kaki dari DUT, dan memeriksa hasilnya. UVM memberi setiap pekerjaan sebuah kelas sendiri. ¦ A testbench does three different jobs: choosing inputs, driving and observing the pins of the DUT, and checking the results. UVM gives each job a class of its own.
@ uvm Stimulus berjalan ke kanan, pengamatan berjalan dari monitor. Driver dan scoreboard tidak pernah bicara langsung. ¦ Stimulus flows to the right, observation flows from the monitor. Driver and scoreboard never talk to each other directly.
: Sequence item ¦ Sequence item :: Satu transaksi. Ia hanya berisi data. ¦ One transaction. It contains only data.
: Sequence ¦ Sequence :: Sebuah skenario, yaitu kode yang membuat deretan item. ¦ A scenario, which is code that produces a series of items.
: Sequencer ¦ Sequencer :: Perantara yang mengatur giliran item-item dan memberikannya kepada driver. ¦ The go-between that arranges the turns of the items and hands them to the driver.
: Driver ¦ Driver :: Bagian yang mengubah sebuah item menjadi gerakan di kaki DUT. ¦ The part that turns an item into movement on the pins of the DUT.
: Monitor ¦ Monitor :: Bagian yang mengamati kaki DUT dan mengubahnya kembali menjadi item. Ia tidak pernah menggerakkan apa pun. ¦ The part that watches the pins of the DUT and turns them back into items. It never drives anything.
: Scoreboard ¦ Scoreboard :: Bagian yang membandingkan apa yang dilihat monitor dengan sebuah model. ¦ The part that compares what the monitor saw with a model.
: Agent ¦ Agent :: Sequencer, driver, dan monitor untuk satu antarmuka, digabung supaya bisa dipakai ulang. ¦ The sequencer, driver and monitor for one interface, combined so that they can be reused.
: Env dan test ¦ Env and test :: **Env** (environment) merakit semua agent dan scoreboard. **Test** memilih skenario dan pengaturannya. ¦ The **env** (environment) assembles all agents and scoreboards. The **test** chooses the scenario and its settings.
! Kenapa scoreboard mendengarkan monitor, dan bukan driver? Karena yang penting adalah apa yang **benar-benar terjadi di kaki DUT**. Sebuah driver yang salah akan melaporkan maksudnya, dan bukan perbuatannya. ¦ Why does the scoreboard listen to the monitor, and not to the driver? Because what counts is what **really happened on the pins**. A faulty driver would report its intentions, and not its actions.
# Program UVM yang pertama ¦ A first UVM program
. Inilah program UVM yang paling kecil. Ia tidak punya DUT, dan hanya menunjukkan urutan kerjanya. ¦ This is the smallest UVM program. It has no DUT, and only shows the order of things.
$ uvm/hello.sv
. ‹\`uvm_component_utils› mendaftarkan kelasnya ke factory, dan itu kita bahas nanti di bab ini. ‹run_test› membuat sebuah objek dari kelas yang disebutkan namanya, dan menjalankannya. ‹\`uvm_info› mencetak sebuah pesan. ¦ ‹\`uvm_component_utils› registers the class with the factory, which we discuss later in this chapter. ‹run_test› makes an object of the class whose name is given, and runs it. ‹\`uvm_info› prints a message.
> hello
. Setiap pesan punya bentuk yang sama: tingkatnya, nama berkas dan barisnya, waktunya, tempat komponennya di dalam pohon, sebuah label dalam kurung siku, lalu isinya. Kamu akan membaca sangat banyak baris seperti ini. Dengan labelnya kamu bisa menyaringnya. Pesan pembuka dari pustakanya sudah kami hapus dari keluaran di atas. ¦ Every message has the same form: its level, the file and line, the time, the place of the component in the tree, a label in square brackets, and then the text. You will read a great many lines like these. With the label you can filter them. The library's opening messages have been removed from the output above.
# Phase: urutan kerja ¦ Phases: the order of work
. Di contoh tadi kita tidak memanggil ‹build_phase› atau ‹run_phase› sendiri. UVM yang melakukannya, untuk semua komponen, dalam urutan yang tetap. ¦ In the example we did not call ‹build_phase› or ‹run_phase› ourselves. UVM does that, for all components, in a fixed order.
: Phase ¦ Phase :: Satu tahap dari kerja sebuah testbench UVM. Semua komponen menyelesaikan sebuah phase sebelum phase berikutnya mulai. ¦ One stage in the work of a UVM testbench. All components finish a phase before the next one begins.
| Phase | Jenis ¦ Kind | Urutannya ¦ Order | Isinya ¦ What happens |
| ‹build_phase› | function | Dari atas ke bawah ¦ From the top down | Membuat komponen anaknya ¦ Create the child components |
| ‹connect_phase› | function | Dari bawah ke atas ¦ From the bottom up | Menyambungkan mereka ¦ Connect them |
| ‹run_phase› | task | Semuanya bersamaan ¦ All at the same time | Menjalankan tesnya. Hanya phase ini yang memakan waktu simulasi ¦ Run the test. Only this phase takes simulation time |
| ‹check_phase›, ‹report_phase› | function | Dari bawah ke atas ¦ From the bottom up | Memeriksa sisa, dan merangkum hasilnya ¦ Check what is left, and sum up the results |
. Build harus mulai dari atas, karena induknya yang membuat anak-anaknya, dan yang memilih pengaturan serta **jenis** mereka. Connect baru bisa setelah itu, karena sebuah sambungan memerlukan kedua ujungnya. ¦ Build must start at the top, because it is the parent that creates its children, and that chooses their settings and **type**. Connect can only come after that, because a connection needs both of its ends.
# Objection: kapan tesnya selesai? ¦ Objections: when is the test done?
. Semua ‹run_phase› berjalan bersamaan. Driver dan monitor berisi putaran tanpa akhir, jadi mereka tidak pernah selesai sendiri. Lalu bagaimana UVM tahu bahwa tesnya sudah selesai? ¦ All ‹run_phase› tasks run at the same time. The driver and the monitor contain endless loops, so they never finish by themselves. Then how does UVM know that the test is done?
: Objection ¦ Objection :: Tanda dari sebuah komponen bahwa ia belum selesai. ‹run_phase› berakhir kalau tidak ada objection yang tersisa. ¦ A sign from a component that it is not done yet. The ‹run_phase› ends when no objection is left.
. Test menaikkan sebuah objection sebelum mulai, dan menurunkannya setelah skenarionya selesai. Dua kesalahan sering terjadi. Kalau ‹raise_objection› terlupa, tesnya selesai di waktu 0 tanpa melakukan apa pun. Kalau ‹drop_objection› tidak pernah tercapai, tesnya tidak pernah selesai. ¦ The test raises an objection before it starts, and drops it when its scenario is finished. Two mistakes are common. If ‹raise_objection› is forgotten, the test ends at time 0 without doing anything. If ‹drop_objection› is never reached, the test never ends.
# Factory: mengganti jenis dari luar ¦ The factory: changing a type from outside
. Sebuah env mungkin dipakai oleh sepuluh tim. Salah satu dari mereka ingin mengirim item yang istimewa. Bolehkah ia mengubah kode env itu? Tidak. UVM karena itu punya cara untuk mengganti jenis sebuah objek **tanpa menyentuh env-nya**. ¦ An env may be used by ten teams. One of them wants to send special items. May it change the code of the env? No. So UVM has a way to change the type of an object **without touching the env**.
: Factory ¦ Factory :: Daftar kelas di dalam UVM yang membuat objek atas permintaan. Sebuah test bisa menyuruhnya membuat jenis lain sebagai gantinya. ¦ A register of classes inside UVM that creates objects on request. A test can tell it to create another type instead.
. Karena itu di UVM kita tidak menulis ‹new()›, tetapi ‹fifo_item::type_id::create("req")›. Test lalu bisa mengatakan bahwa setiap ‹fifo_item› harus menjadi ‹bad_item›: ¦ That is why in UVM we do not write ‹new()›, but ‹fifo_item::type_id::create("req")›. A test can then say that every ‹fifo_item› must become a ‹bad_item›:
_ class bad_item extends fifo_item;
_   \`uvm_object_utils(bad_item)
_   constraint always_push { push == 1; }
_   ...
_ endclass
_ // in the test's build_phase:
_ fifo_item::type_id::set_type_override(bad_item::get_type());
. Ini [polimorfisme](#/chips/lessons/sv-oop) yang diatur dari luar. Kalau di suatu tempat seseorang menulis ‹new()› langsung, penggantian itu tidak berlaku di sana, dan tidak ada yang memberitahumu. ¦ This is [polymorphism](#/chips/lessons/sv-oop) set from outside. If somewhere a person wrote ‹new()› directly, the replacement does not work there, and nobody tells you.
# config_db: jembatan ke kabel ¦ config_db: the bridge to the wires
. Komponen UVM adalah objek, dan objek baru ada setelah simulasi mulai. DUT dan kabelnya adalah modul, dan sudah ada sebelumnya. Jadi sebuah kelas tidak bisa menyebut nama kabelnya secara langsung. Ia memerlukan sebuah penunjuk. ¦ UVM components are objects, and objects exist only after the simulation has started. The DUT and its wires are modules, and exist before that. So a class cannot name the wires directly. It needs a pointer.
: Virtual interface ¦ Virtual interface :: Sebuah handle, di dalam sebuah kelas, yang menunjuk interface sungguhan di sebuah modul. ¦ A handle, inside a class, that points at a real interface in a module.
: uvm_config_db ¦ uvm_config_db :: Tempat penitipan bersama. Modul teratas menaruh sebuah nilai dengan ‹set›, dan komponen mengambilnya dengan ‹get›. Nilainya dicari menurut tempat di pohon, nama, dan **tipenya**. ¦ A shared store. The top module leaves a value there with ‹set›, and a component picks it up with ‹get›. The value is looked up by the place in the tree, the name, and its **type**.
. Beginilah modul teratas dari testbench FIFO kita. ¦ This is the top module of our FIFO testbench.
$ uvm/tb_top.sv
! Kalau ‹get› tidak menemukan nilainya, ia hanya mengembalikan 0. Tipe yang sedikit berbeda sudah cukup, misalnya ‹virtual fifo_if› dan ‹virtual fifo_if.mon›. Karena itu periksa selalu hasilnya dan panggil ‹\`uvm_fatal›. Kalau tidak, baru jauh kemudian muncul pesan tentang sebuah handle yang kosong. ¦ If ‹get› does not find the value, it only returns 0. A slightly different type is enough, for example ‹virtual fifo_if› and ‹virtual fifo_if.mon›. So always check the result and call ‹\`uvm_fatal›. Otherwise, only much later, there is a message about a null handle.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Driver, monitor | Dari item ke kaki, dan dari kaki ke item ¦ From items to pins, and from pins to items |
| Scoreboard | Membandingkan pengamatan dengan model ¦ Compares observations with a model |
| Phase | Tahap kerja yang urutannya ditentukan UVM ¦ A stage of work whose order UVM decides |
| Objection | “Aku belum selesai” ¦ “I am not done yet” |
| Factory | Membuat objek, dengan jenis yang bisa diganti oleh test ¦ Creates objects, of a type that a test can replace |
| config_db | Menitipkan nilai, terutama virtual interface ¦ A store for values, above all virtual interfaces |
# Tantangan ¦ Challenges
{ **Penggantian yang tidak berpengaruh.** Kamu mewarisi sebuah env dari tim lain. Di test-mu kamu menulis sebuah penggantian jenis (override), tetapi tidak ada yang berubah. Sebutkan empat penyebab yang masuk akal, mulai dari yang paling mudah diperiksa. ¦ **An override without effect.** You inherit an env from another team. In your test you write a type override, but nothing changes. Name four plausible causes, starting with the one that is easiest to check.
* Objeknya dibuat dengan ‹new()›, dan bukan dengan ‹type_id::create›. ¦ The object is made with ‹new()›, and not with ‹type_id::create›.
* Penggantiannya dipasang setelah objeknya dibuat, misalnya baru di ‹connect_phase›. ¦ The override is set after the object was created, for example only in ‹connect_phase›.
* Kelas penggantinya bukan turunan dari kelas yang diganti, atau makro ‹\`uvm_*_utils›-nya terlupa. ¦ The replacing class does not extend the class it replaces, or its macro ‹\`uvm_*_utils› was forgotten.
* Penggantian untuk satu objek saja memakai tempat yang salah di dalam pohon. ¦ An override for a single object uses the wrong place in the tree.
. **Cara memeriksanya.** ‹uvm_factory::get().print()› menampilkan semua penggantian yang terdaftar. ‹uvm_top.print_topology()› menampilkan jenis komponen yang benar-benar dibuat. Dua perintah itu menjelaskan sebagian besar masalah. ¦ **How to check.** ‹uvm_factory::get().print()› lists all registered overrides. ‹uvm_top.print_topology()› shows the types of the components that were really built. Those two commands explain most problems.
}
{ **Item yang tidak pernah diperiksa.** Sebuah test mengirim 200 item, satu setiap 4 periode, dan langsung setelah itu menurunkan objection-nya. DUT memerlukan 30 periode dari akhir pengiriman sebuah item sampai hasilnya keluar. Berapa item yang hasilnya tidak pernah diperiksa? Kenapa laporannya tetap mengatakan 0 kesalahan, dan bagaimana mencegahnya? ¦ **Items that are never checked.** A test sends 200 items, one every 4 periods, and drops its objection right after that. The DUT needs 30 periods from the end of sending an item until its result comes out. How many items never have their result checked? Why does the report still say 0 errors, and how can this be prevented?
. **Langkah 1: kapan hasilnya keluar.** Item nomor $i$ selesai dikirim di periode $4i$, dan hasilnya keluar di periode $4i+30$. Test-nya berakhir di periode $4\cdot200=800$. ¦ **Step 1: when the results appear.** Item number $i$ has been sent at period $4i$, and its result appears at period $4i+30$. The test ends at period $4\cdot200=800$.
. **Langkah 2: hitung yang terlambat.** $4i+30>800$ berarti $i>192.5$, jadi $i=193$ sampai $200$. Itu **8 item**. ¦ **Step 2: count those that are late.** $4i+30>800$ means $i>192.5$, so $i=193$ to $200$. That is **8 items**.
. **Langkah 3: kenapa tidak ada kesalahan.** Scoreboard hanya melapor kalau ia membandingkan sesuatu. Hasil yang tidak pernah datang juga tidak pernah dibandingkan. ¦ **Step 3: why there is no error.** A scoreboard only reports when it compares something. A result that never arrives is never compared either.
. **Langkah 4: dua obatnya.** Pakailah keduanya. Di ‹check_phase› sebuah antrean yang masih berisi hasil yang diharapkan adalah sebuah **kesalahan**. Dan test-nya menunggu sampai antrean itu kosong, dengan batas waktu, sebelum menurunkan objection. Menunggu selama waktu yang tetap (‹set_drain_time›) juga bisa, tetapi itu rusak begitu DUT-nya menjadi lebih lambat. ¦ **Step 4: two cures.** Use both. In ‹check_phase›, a queue that still holds expected results is an **error**. And the test waits until that queue is empty, with a time limit, before it drops the objection. Waiting for a fixed time (‹set_drain_time›) works too, but that breaks as soon as the DUT becomes slower.
}
? Sebuah tes UVM berakhir di waktu 0 tanpa kesalahan. Apa penyebab yang paling mungkin? ¦ A UVM test ends at time 0 without errors. What is the most likely cause?
+ Tidak ada yang menaikkan sebuah objection di ‹run_phase› ¦ Nobody raised an objection in the ‹run_phase›
- Scoreboard-nya tidak tersambung ¦ The scoreboard is not connected
- Seed dari tesnya bernilai nol ¦ The seed of the test is zero
- Clock-nya terlalu cepat ¦ The clock is too fast
^ Tanpa objection ‹run_phase› langsung dianggap selesai. Laporannya mengatakan 0 kesalahan, dan itu kelihatan seperti lulus. ¦ Without an objection the ‹run_phase› counts as done at once. The report says 0 errors, and that looks like a pass.
? Kenapa ‹build_phase› berjalan dari atas ke bawah? ¦ Why does ‹build_phase› run from the top down?
+ Karena induknya harus ada, dan mengatur semuanya, sebelum anaknya dibuat ¦ Because the parent must exist, and set things up, before its children are created
- Karena dengan begitu simulasinya lebih cepat ¦ Because that makes the simulation faster
- Karena sambungannya dibuat di phase itu ¦ Because the connections are made in that phase
- Karena clock datang dari modul teratas ¦ Because the clock comes from the top module
^ Induknyalah yang memanggil ‹create› untuk anak-anaknya. ¦ It is the parent that calls ‹create› for its children.
? Apa pekerjaan sebuah monitor? ¦ What is the job of a monitor?
+ Mengamati kaki DUT dan menyiarkan yang dilihatnya sebagai transaksi ¦ To watch the pins of the DUT and broadcast what it sees as transactions
- Mengirim masukan ke DUT ¦ To send inputs to the DUT
- Memilih tes yang akan dijalankan ¦ To choose which test will be run
- Mengatur urutan dari phase ¦ To arrange the order of the phases
^ Karena tidak menggerakkan apa pun, monitor yang sama bisa dipakai lagi saat bloknya ada di dalam sistem yang lebih besar. ¦ Because it drives nothing, the same monitor can be used again when the block sits inside a larger system.
? Kenapa kita menulis ‹type_id::create›, dan bukan ‹new›? ¦ Why do we write ‹type_id::create›, and not ‹new›?
+ Supaya sebuah test bisa mengganti jenisnya lewat factory ¦ So that a test can replace the type through the factory
- Karena SystemVerilog tidak punya ‹new› ¦ Because SystemVerilog has no ‹new›
- Supaya objeknya ada sejak waktu 0 ¦ So that the object exists from time 0
- Supaya simulasinya lebih cepat ¦ So that the simulation is faster
^ Sebuah env yang dipakai oleh banyak tim tidak boleh diubah hanya karena satu tes memerlukan driver yang lain. ¦ An env used by many teams must not be changed only because one test needs a different driver.
? Phase mana yang boleh berisi ‹@(posedge vif.clk)›? ¦ Which phase may contain ‹@(posedge vif.clk)›?
+ ‹run_phase›
- ‹build_phase›
- ‹connect_phase›
- ‹report_phase›
^ Dari phase-phase ini hanya ‹run_phase› yang berupa task, dan hanya task yang boleh menunggu. ¦ Of these phases only ‹run_phase› is a task, and only a task may wait.
? Apa itu sebuah virtual interface? ¦ What is a virtual interface?
+ Handle di dalam sebuah kelas yang menunjuk interface sungguhan di sebuah modul ¦ A handle inside a class that points at a real interface in a module
- Sebuah interface yang tidak punya kabel ¦ An interface that has no wires
- Sebuah salinan dari nilai-nilai sinyalnya ¦ A copy of the values of its signals
- Sebuah interface yang hanya dipakai saat sintesis ¦ An interface that is only used in synthesis
^ Objek dibuat selama simulasi, sedangkan kabelnya sudah ada sebelumnya. Handle ini menghubungkan keduanya. ¦ Objects are created during the simulation, while the wires exist beforehand. This handle connects the two.
`),

lesson('uvm-sequence', 'uvm', 'Dari sequence ke pin dan kembali ¦ From sequence to pins and back', 'Bab ini mengikuti satu transaksi dari saat ia dibuat, lewat driver ke kaki DUT, dan lewat monitor kembali ke testbench. ¦ This chapter follows one transaction from its creation, through the driver to the pins of the DUT, and through the monitor back to the testbench.', String.raw`
. Di [bab sebelumnya](#/chips/lessons/uvm-arsitektur) kita berkenalan dengan semua bagian dari sebuah testbench UVM. Sekarang kita mengikuti satu transaksi lewat semuanya, untuk FIFO yang sudah kita kenal. Kalau kamu bisa menceritakan perjalanan ini tanpa melihat, kamu sudah siap untuk separuh dari wawancara tentang UVM. ¦ In the [previous chapter](#/chips/lessons/uvm-arsitektur) we met all parts of a UVM testbench. Now we follow one transaction through all of them, for the FIFO that we already know. If you can tell the story of this journey without looking, you are ready for half of a UVM interview.
# 1. Item: datanya ¦ 1. The item: the data
. Untuk FIFO kita satu transaksi adalah satu periode clock: apakah ada push, apakah ada pop, dan data apa yang masuk. ¦ For our FIFO one transaction is one clock period: whether there is a push, whether there is a pop, and which data go in.
$ uvm/item.svh
. ‹push›, ‹pop›, dan ‹din› ditandai dengan ‹rand›, karena dipilih oleh testbench. ‹dout›, ‹full›, dan ‹empty› **tidak**, karena itu jawaban dari DUT. Yang mengisinya adalah monitor. ¦ ‹push›, ‹pop› and ‹din› are marked with ‹rand›, because the testbench chooses them. ‹dout›, ‹full› and ‹empty› are **not**, because they are the answer of the DUT. It is the monitor that fills them in.
. ‹convert2string› mengubah sebuah item menjadi satu baris teks. Ia kelihatan sepele, tetapi semua pesan kesalahanmu nanti memakainya. Tulislah dengan rapi. ¦ ‹convert2string› turns an item into a line of text. It looks trivial, but all your error messages will use it later. Write it with care.
# 2. Sequence: skenarionya ¦ 2. The sequence: the scenario
$ uvm/sequence.svh
. Isi sebuah sequence ada di task ‹body›. Di sini ia membuat ‹n› item acak, dengan bobot untuk push dan pop yang bisa diatur dari luar. ¦ The contents of a sequence are in the task ‹body›. Here it makes ‹n› random items, with weights for push and pop that can be set from outside.
. Sequence dan driver adalah dua proses yang berjalan bersamaan. Untuk setiap item mereka bertemu dan **saling menunggu**. Bacalah tabel berikut dari atas ke bawah. ¦ The sequence and the driver are two processes that run at the same time. For every item they meet and **wait for each other**. Read the next table from top to bottom.
| Sequence | Driver |
| ‹start_item(req)›: antre, dan tunggu giliran ¦ ‹start_item(req)›: queue up, and wait for a turn | ‹get_next_item(req)›: minta sebuah item, dan tunggu ¦ ‹get_next_item(req)›: ask for an item, and wait |
| ‹req.randomize()›: baru sekarang nilainya dipilih ¦ ‹req.randomize()›: only now are the values chosen | Masih menunggu ¦ Still waiting |
| ‹finish_item(req)›: serahkan, dan tunggu sampai selesai ¦ ‹finish_item(req)›: hand over, and wait until done | Gerakkan kakinya, lalu panggil ‹item_done()› ¦ Drive the pins, and then call ‹item_done()› |
. **Kenapa nilainya dipilih di antara keduanya?** Di antara antre dan mendapat giliran bisa lewat waktu yang lama. Dengan memilih selambat mungkin, sequence bisa memakai keadaan yang terbaru, misalnya bahwa FIFO-nya sekarang hampir penuh. ¦ **Why are the values chosen between the two?** A long time may pass between queueing up and getting a turn. By choosing as late as possible, the sequence can use the latest state, for example that the FIFO is now nearly full.
# 3. Driver: dari item ke kaki ¦ 3. The driver: from item to pins
$ uvm/driver.svh
. Di ‹build_phase› driver mengambil virtual interface-nya dari ‹uvm_config_db›. Di ‹run_phase› ia meminta item satu per satu, tanpa akhir. ¦ In its ‹build_phase› the driver fetches its virtual interface from ‹uvm_config_db›. In its ‹run_phase› it asks for items one by one, without end.
. Ia mengubah kakinya di tepi **turun**, jadi DUT membaca nilai yang sudah tenang di tepi naik. Itu cara yang sama dengan di [testbench Verilog](#/chips/lessons/testbench) kita. Untuk antarmuka valid/ready, di sinilah tempat untuk menunggu ‹ready›. ¦ It changes the pins at the **falling** edge, so the DUT reads values that have settled at the rising edge. That is the same way as in our [Verilog testbench](#/chips/lessons/testbench). For a valid/ready interface, this is the place to wait for ‹ready›.
# 4. Monitor: dari kaki ke item ¦ 4. The monitor: from pins to item
$ uvm/monitor.svh
. Dua hal di sini sering salah. Yang pertama: item yang baru dibuat **di dalam** putaran. Kalau ia dibuat satu kali di luar, semua penerima memegang [objek yang sama](#/chips/lessons/sv-oop). ¦ Two things here often go wrong. The first: a new item is created **inside** the loop. If it were created once outside, all receivers would hold [the same object](#/chips/lessons/sv-oop).
. Yang kedua: monitor membaca di tepi **naik**, dan mendapat nilai sebelum DUT mengubahnya. Itu bekerja karena DUT memakai ‹<=›, sehingga register-registernya baru berubah [setelah semua orang selesai membaca](#/chips/lessons/blocking). ¦ The second: the monitor reads at the **rising** edge, and gets the values from before the DUT changes them. That works because the DUT uses ‹<=›, so that its registers change only [after everyone has finished reading](#/chips/lessons/blocking).
! Untuk sinyal yang tidak datang langsung dari register dengan clock yang sama, urutan itu tidak pasti. Proyek besar karena itu memakai sebuah **clocking block** dengan ‹input #1step›. Dengan itu nilainya pasti dibaca dari sesaat sebelum tepinya. ¦ For signals that do not come straight from a register with the same clock, that order is not certain. Large projects therefore use a **clocking block** with ‹input #1step›. With that, the values are certain to be read from just before the edge.
: Analysis port ¦ Analysis port :: Pemancar di sebuah komponen. ‹ap.write(t)› mengirim item ‹t› ke semua yang berlangganan. ¦ A broadcaster in a component. ‹ap.write(t)› sends the item ‹t› to all who subscribe.
. Monitor tidak tahu siapa yang mendengarkan. Itu bisa sebuah scoreboard, sebuah pengukur coverage, sebuah pencatat, atau tidak ada siapa pun. Karena itu monitor yang sama bisa dipakai di mana saja. ¦ The monitor does not know who is listening. It may be a scoreboard, a coverage collector, a logger, or nobody at all. That is why the same monitor can be used anywhere.
# 5. Agent dan env: merakitnya ¦ 5. Agent and env: putting it together
$ uvm/env.svh
. ‹fifo_agent› membuat ketiga bagiannya di ‹build_phase›, dan menyambungkan driver ke sequencer di ‹connect_phase›. ‹fifo_env› menyambungkan monitor ke scoreboard. ¦ ‹fifo_agent› creates its three parts in ‹build_phase›, and connects the driver to the sequencer in ‹connect_phase›. ‹fifo_env› connects the monitor to the scoreboard.
: Agent aktif dan pasif ¦ Active and passive agents :: Agent yang **aktif** menggerakkan kaki dan mengamati. Agent yang **pasif** hanya mengamati, dan tidak punya driver dan sequencer. ¦ An **active** agent drives the pins and observes. A **passive** agent only observes, and has no driver and no sequencer.
. Itulah alasan dari pemisahan yang tadinya mungkin kelihatan berlebihan. Suatu saat FIFO ini masuk ke dalam chip yang lebih besar. Di sana masukannya digerakkan oleh blok lain, tetapi monitor dan scoreboard-mu bisa ikut, tanpa satu baris pun diubah. ¦ That is the reason for a separation that may have seemed excessive at first. One day this FIFO goes into a larger chip. There its inputs are driven by another block, but your monitor and scoreboard can come along, without changing a single line.
# Ringkasan ¦ Summary
| Langkah ¦ Step | Yang terjadi ¦ What happens |
| ‹start_item› | Sequence menunggu gilirannya ¦ The sequence waits for its turn |
| ‹randomize› | Nilainya dipilih, selambat mungkin ¦ The values are chosen, as late as possible |
| ‹finish_item› … ‹item_done› | Driver menggerakkan kakinya, dan sequence menunggu ¦ The driver drives the pins, and the sequence waits |
| ‹ap.write› | Monitor menyiarkan yang dilihatnya ¦ The monitor broadcasts what it sees |
| ‹UVM_PASSIVE› | Hanya mengamati ¦ Only observing |
# Tantangan ¦ Challenges
{ **Mengisi sampai penuh.** Tulis sebuah sequence yang mengisi FIFO sampai penuh, lalu melakukan push dan pop bersamaan 20 kali. Pakai ulang ‹fifo_item›, dan jangan ubah kelas yang lain. ¦ **Filling to the top.** Write a sequence that fills the FIFO, and then does a push and a pop together 20 times. Reuse ‹fifo_item›, and do not change any other class.
_ class full_boundary_seq extends uvm_sequence #(fifo_item);
_   \`uvm_object_utils(full_boundary_seq)
_   function new(string name = "full_boundary_seq"); super.new(name); endfunction
_
_   task send(bit do_push, bit do_pop);
_     req = fifo_item::type_id::create("req");
_     start_item(req);
_     if (!req.randomize() with { push == do_push; pop == do_pop; })
_       \`uvm_fatal("RAND", "randomize failed")
_     finish_item(req);
_   endtask
_
_   task body();
_     repeat (5)  send(1, 0);     // one more than fits
_     repeat (20) send(1, 1);     // at the boundary
_   endtask
_ endclass
. **Kenapa lima push.** FIFO-nya muat empat kata. Push yang kelima menguji push saat penuh. ¦ **Why five pushes.** The FIFO holds four words. The fifth push tests a push while full.
. **Kenapa ‹do_push›.** Misalkan argumennya juga bernama ‹push›. Di dalam ‹with› sebuah nama dicari dulu di objek yang diacak. Jadi ‹push == push› membandingkan bagian dari item dengan dirinya sendiri, dan itu selalu benar. Constraint-nya hilang tanpa pesan. Kalau namanya terlanjur sama, tulis ‹push == local::push›. ¦ **Why ‹do_push›.** Suppose the argument were also called ‹push›. Inside ‹with› a name is first looked up in the object that is being randomised. So ‹push == push› compares the item's field with itself, and that is always true. The constraint vanishes without a message. If the names happen to be equal, write ‹push == local::push›.
}
{ **Dua sequence, satu register.** Dua sequence berjalan bersamaan di satu sequencer. Masing-masing membaca sebuah register yang mula-mula berisi 0, menyalakan satu bit di dalamnya (yang satu bit 0, yang lain bit 1), dan menuliskannya kembali. Berapa urutan yang mungkin, dan berapa di antaranya yang kehilangan satu bit? Bagaimana memperbaikinya? ¦ **Two sequences, one register.** Two sequences run at the same time on one sequencer. Each reads a register that holds 0 at first, sets one bit in it (one of them bit 0, the other bit 1), and writes it back. How many orders are possible, and how many of them lose a bit? How can it be repaired?
. **Langkah 1: hitung urutannya.** Setiap sequence melakukan dua operasi, baca dan tulis, dengan urutan yang tetap. Dari empat tempat kita memilih dua untuk sequence yang pertama: $\binom42=6$ urutan. ¦ **Step 1: count the orders.** Each sequence does two operations, a read and a write, in a fixed order. Out of four places we choose two for the first sequence: $\binom42=6$ orders.
. **Langkah 2: mana yang benar.** Hanya **dua** yang benar, yaitu kalau satu sequence sudah selesai sebelum yang lain mulai. Hasilnya lalu ‹11›. Di **empat** yang lain keduanya membaca 0, dan yang menulis terakhir menang: dua kali hasilnya ‹01›, dan dua kali ‹10›. ¦ **Step 2: which are right.** Only **two** are right, namely when one sequence is done before the other begins. The result is then ‹11›. In the other **four** both read 0, and the last to write wins: twice the result is ‹01›, and twice ‹10›.
. **Langkah 3: perbaikannya.** Sequencer memberi giliran **per item**, dan bukan per sequence. Supaya baca dan tulis tidak terpisah, sequence memegang sequencer-nya dengan ‹lock()› dan melepaskannya dengan ‹unlock()›. ‹grab()› melakukan hal yang sama, tetapi mendahului antrean. ¦ **Step 3: the repair.** A sequencer gives turns **per item**, and not per sequence. To keep the read and the write together, a sequence holds the sequencer with ‹lock()› and releases it with ‹unlock()›. ‹grab()› does the same, but jumps the queue.
. **Artinya.** Ini race condition yang biasa, dan ‹lock()› adalah sebuah mutex. Bahayanya juga sama: kalau ‹unlock()› terlupa, semua sequence yang lain menunggu selamanya. ¦ **What it means.** This is an ordinary race condition, and ‹lock()› is a mutex. The danger is the same as well: if ‹unlock()› is forgotten, all other sequences wait for ever.
}
? Kapan ‹finish_item(req)› selesai menunggu? ¦ When does ‹finish_item(req)› stop waiting?
+ Setelah driver memanggil ‹item_done()› ¦ After the driver has called ‹item_done()›
- Segera setelah item-nya diacak ¦ Right after the item has been randomised
- Setelah scoreboard memeriksa item itu ¦ After the scoreboard has checked the item
- Di akhir dari ‹run_phase› ¦ At the end of the ‹run_phase›
^ Kalau driver lupa memanggil ‹item_done()›, sequence-nya menunggu selamanya, dan karena objection-nya tesnya tidak pernah selesai. ¦ If the driver forgets to call ‹item_done()›, the sequence waits for ever, and because of the objection the test never ends.
? Kenapa ‹full› di dalam item tidak ditandai dengan ‹rand›? ¦ Why is ‹full› in the item not marked with ‹rand›?
+ Karena nilainya ditentukan oleh DUT, dan diisi oleh monitor ¦ Because its value is determined by the DUT, and filled in by the monitor
- Karena ia hanya satu bit ¦ Because it is only one bit
- Karena dengan begitu solver-nya lebih cepat ¦ Because that makes the solver faster
- Karena ‹full› adalah kata kunci di SystemVerilog ¦ Because ‹full› is a keyword of SystemVerilog
^ Kalau ia diacak, tidak ada yang rusak. Tetapi itu menyesatkan, seolah-olah testbench bisa memilih jawabannya. ¦ If it were randomised, nothing would break. But it would mislead, as if the testbench could choose the answer.
? Blokmu sekarang ada di dalam sebuah chip yang lebih besar. Bagaimana agent-nya sebaiknya diatur? ¦ Your block now sits inside a larger chip. How should its agent be set up?
+ Pasif, dengan monitor yang tetap berjalan ¦ Passive, with the monitor still running
- Dihapus seluruhnya ¦ Removed altogether
- Aktif, supaya bloknya tetap diuji ¦ Active, so that the block is still tested
- Diganti dengan sebuah modul ¦ Replaced by a module
^ Dua penggerak di kaki yang sama akan bertentangan. Tetapi mengamati dan memeriksa tetap berguna. ¦ Two drivers on the same pins would conflict. But observing and checking remain useful.
? Kenapa sebuah item lebih baik diacak setelah ‹start_item›, dan bukan sebelumnya? ¦ Why is it better to randomise an item after ‹start_item›, and not before?
+ Karena nilainya lalu bisa bergantung pada keadaan terbaru saat gilirannya tiba ¦ Because its values can then depend on the latest state when its turn comes
- Karena ‹randomize› hanya bekerja di tempat itu ¦ Because ‹randomize› only works in that place
- Karena item-nya lalu bisa dipakai oleh dua driver ¦ Because the item can then be used by two drivers
- Karena urutan item-nya menjadi terbalik ¦ Because the order of the items is then reversed
^ Di antara antre dan mendapat giliran bisa lewat ribuan periode. ¦ Thousands of periods may pass between queueing up and getting a turn.
? Sebuah analysis port tidak punya pelanggan, dan ‹ap.write(t)› dipanggil. Apa yang terjadi? ¦ An analysis port has no subscribers, and ‹ap.write(t)› is called. What happens?
+ Tidak terjadi apa-apa, dan itu sah ¦ Nothing happens, and that is legal
- Simulasinya berhenti dengan sebuah kesalahan ¦ The simulation stops with an error
- Monitor menunggu sampai ada pelanggan ¦ The monitor waits until there is a subscriber
- Item-nya disimpan untuk nanti ¦ The item is stored for later
^ Karena itu sebuah scoreboard yang lupa disambungkan tidak ketahuan. Cetaklah banyaknya pemeriksaan di ‹report_phase›. ¦ That is why a scoreboard that was never connected goes unnoticed. Print the number of checks in ‹report_phase›.
? Sebuah task punya argumen ‹addr›, dan memanggil ‹randomize() with { addr == addr; }› pada item yang juga punya ‹addr›. Apa akibatnya? ¦ A task has an argument ‹addr›, and calls ‹randomize() with { addr == addr; }› on an item that also has ‹addr›. What is the effect?
+ Aturannya selalu benar, jadi alamatnya acak ¦ The rule is always true, so the address is random
- Alamatnya sama dengan argumennya ¦ The address equals the argument
- Kodenya tidak bisa dikompilasi ¦ The code does not compile
- ‹randomize› mengembalikan 0 ¦ ‹randomize› returns 0
^ Sebuah nama dicari dulu di objek yang diacak. Tulis ‹addr == local::addr›. ¦ A name is first looked up in the object that is being randomised. Write ‹addr == local::addr›.
`),

lesson('uvm-fifo', 'uvm', 'Env lengkap yang menemukan bug ¦ A complete env that finds a bug', 'Bab ini menjelaskan scoreboard dan test untuk FIFO kita, lalu menyelidiki sebuah kegagalan yang sebenarnya, langkah demi langkah, dari catatannya. ¦ This chapter explains the scoreboard and the test for our FIFO, and then investigates a real failure, step by step, from its log.', String.raw`
. Item, sequence, driver, monitor, dan agent sudah ada. Yang masih kurang adalah scoreboard dan sebuah test. Setelah itu kita menjalankan semuanya dua kali: pada FIFO yang benar, dan pada FIFO dengan kesalahan lebar dari [bab tentang assertion](#/chips/lessons/assertion). Bagian yang terakhir itu paling mirip dengan pekerjaan yang sebenarnya. ¦ The item, sequence, driver, monitor and agent exist. What is missing is the scoreboard and a test. After that we run everything twice: on the correct FIFO, and on the FIFO with the width mistake from the [chapter on assertions](#/chips/lessons/assertion). That last part is the closest to the real job.
# Scoreboard-nya ¦ The scoreboard
$ uvm/scoreboard.svh
. ‹uvm_subscriber› adalah kelas dasar untuk sebuah komponen yang mendengarkan satu analysis port. Setiap kali monitor menyiarkan sebuah item, fungsi ‹write› di sini dipanggil dengan item itu. ¦ ‹uvm_subscriber› is a base class for a component that listens to one analysis port. Every time the monitor broadcasts an item, the function ‹write› here is called with that item.
. Modelnya adalah sebuah queue yang bekerja seperti FIFO yang ideal. Ada dua pemeriksaan, dan masing-masing punya label sendiri. ‹FLAG› memeriksa bendera ‹full› dan ‹empty›, dan ‹DATA› memeriksa kata yang keluar. Label yang jelas menghemat banyak waktu saat membaca catatannya. ¦ The model is a queue that works like an ideal FIFO. There are two checks, and each has its own label. ‹FLAG› checks the flags ‹full› and ‹empty›, and ‹DATA› checks the word that comes out. Clear labels save much time when reading the log.
. **Satu urutan yang penting.** ‹take› mengatakan apakah push-nya diterima, dan dihitung **sebelum** ‹pop_front›. Bayangkan sebuah push dan pop bersamaan saat FIFO penuh. DUT memutuskan dari keadaan sebelum tepi clock, dan di sana ia penuh, jadi push itu ditolak. Kalau modelnya melakukan pop dulu, ia akan menerima push itu, dan kamu melaporkan kesalahan yang tidak ada. ¦ **One order that matters.** ‹take› says whether the push is accepted, and it is computed **before** ‹pop_front›. Imagine a push and a pop together while the FIFO is full. The DUT decides from the state before the clock edge, and there it is full, so the push is refused. If the model did the pop first, it would accept the push, and you would report a mistake that does not exist.
. Perilaku mana yang benar harus dikatakan oleh spesifikasinya. Untuk FIFO ini: kalau penuh, sebuah push ditolak, juga kalau ada pop pada saat yang sama. ¦ Which behaviour is right must be said by the specification. For this FIFO: when it is full, a push is refused, even if there is a pop at the same moment.
# Test-nya ¦ The test
$ uvm/test.svh
. Test ini menjalankan sequence yang sama tiga kali, dengan bobot yang berbeda: seimbang, lalu kebanyakan push, lalu kebanyakan pop. Kenapa itu perlu sudah kita lihat di [bab tentang coverage](#/chips/lessons/coverage). Dengan bobot yang seimbang saja FIFO-nya jarang penuh dan jarang kosong. ¦ This test runs the same sequence three times, with different weights: balanced, then mostly push, then mostly pop. Why that is needed we saw in the [chapter on coverage](#/chips/lessons/coverage). With balanced weights alone the FIFO is rarely full and rarely empty.
# Pada FIFO yang benar ¦ On the correct FIFO
> uvm
. Lihat baris dengan label ‹SCORE›. Test ini tidak hanya mengatakan bahwa tidak ada kesalahan. Ia juga mengatakan bahwa ia **benar-benar memeriksa** lebih dari 100 kata. ¦ Look at the line with the label ‹SCORE›. This test does not only say that there were no errors. It also says that it **really checked** more than 100 words.
# Pada FIFO yang rusak ¦ On the broken FIFO
. Sekarang testbench yang sama, tanpa satu perubahan pun, pada versi yang salah. ¦ Now the same testbench, without a single change, on the faulty version.
> uvm_bug
. Ada 98 kesalahan. Jangan membacanya semua. Setelah kesalahan yang pertama, isi model dan isi DUT sudah berbeda, jadi yang berikutnya sering hanya akibat. **Mulailah dari yang pertama.** ¦ There are 98 errors. Do not read them all. After the first error the contents of the model and of the DUT already differ, so the later ones are often mere consequences. **Start with the first.**
. **Waktu 815.** Modelnya berisi 4 kata, tetapi ‹full› bernilai 0. ‹push› dan ‹pop› keduanya 0 di periode ini. Jadi ini bukan soal urutan waktu. Bendera itu salah selagi tidak ada yang bergerak. ¦ **Time 815.** The model holds 4 words, but ‹full› is 0. ‹push› and ‹pop› are both 0 in this period. So this is not a matter of timing. The flag is wrong while nothing moves.
. **Waktu 825.** Ada push dengan data ‹3a›, selagi FIFO-nya sebenarnya penuh. DUT menerimanya, karena ‹full›-nya tidak naik. ¦ **Time 825.** There is a push with data ‹3a›, while the FIFO is really full. The DUT accepts it, because its ‹full› is not up.
. **Waktu 835.** ‹dout› sekarang ‹3a›, padahal seharusnya ‹e1›. Kata yang paling depan sudah **ditimpa** oleh push tadi. ¦ **Time 835.** ‹dout› is now ‹3a›, but should be ‹e1›. The word at the front has been **overwritten** by that push.
. Dengan tiga baris ceritanya sudah lengkap. ‹full› tidak naik, sebuah push yang terlarang masuk, dan data yang paling lama hilang. Penyebabnya ada di rumus untuk ‹full›. Memorinya tidak salah apa-apa, walaupun ada puluhan pesan ‹DATA›. ¦ With three lines the story is complete. ‹full› does not rise, a forbidden push gets in, and the oldest data are lost. The cause is in the formula for ‹full›. There is nothing wrong with the memory, even though there are dozens of ‹DATA› messages.
. **Satu pertanyaan lagi.** Kenapa baru di waktu 815, padahal FIFO-nya mungkin sudah pernah penuh sebelumnya? Dugaan kita: rumusnya baru salah kalau ‹wp› sudah kembali ke nol dan lebih kecil dari ‹rp›. Dugaan itu bisa diperiksa di waveform, pada waktu 815. Jangan mengirim laporan sebelum dugaannya diperiksa. ¦ **One more question.** Why only at time 815, when the FIFO may well have been full before? Our guess: the formula is wrong only once ‹wp› has returned to zero and is smaller than ‹rp›. That guess can be checked in the waveform, at time 815. Do not send a report before the guess has been checked.
# Laporan kesalahan yang baik ¦ A good bug report
. Orang yang memperbaiki kesalahannya biasanya bukan kamu. Laporan yang baik membuat ia bisa mengulangnya dalam beberapa menit. ¦ The person who repairs the mistake is usually not you. A good report lets them repeat it within minutes.
_ Title: fifo.full stays 0 with 4 words inside once wp has wrapped
_ Repro: make uvm_bug (+define+BUG), fifo_test, first error at t=815
_ Seen:  wp - rp = 4 (mod 8), full = 0; next push overwrites the oldest word
_ Want:  full = 1 whenever 4 words are stored (spec: "full: no free entry")
_ Cause: (wp - rp) == DEPTH is evaluated in 32 bits, DEPTH is an int
_ Check: no_overflow assertion fails too; formal finds it in 9 steps
. Judulnya menyebutkan gejalanya dan syaratnya. Setelah itu ada cara mengulangnya, apa yang terlihat, dan apa yang seharusnya. Dugaan tentang penyebabnya ditulis **terpisah** dari yang dilihat, karena sebuah dugaan bisa salah. ¦ The title names the symptom and the condition. Then come the way to repeat it, what was seen, and what was expected. The guess about the cause is written **separately** from what was seen, because a guess can be wrong.
# Ringkasan ¦ Summary
| Aturan ¦ Rule | Alasannya ¦ The reason |
| Hitung ‹take› sebelum ‹pop_front› ¦ Compute ‹take› before ‹pop_front› | DUT memutuskan dari keadaan yang lama ¦ The DUT decides from the old state |
| Laporkan banyaknya pemeriksaan ¦ Report the number of checks | Nol kesalahan dari nol pemeriksaan tidak berarti apa-apa ¦ Zero errors out of zero checks means nothing |
| Selidiki kesalahan yang pertama ¦ Investigate the first error | Yang berikutnya sering hanya akibat ¦ Later ones are often mere consequences |
| Pisahkan pengamatan dari dugaan ¦ Separate observation from guess | Dugaan bisa salah ¦ A guess can be wrong |
# Tantangan ¦ Challenges
{ **Titik buta.** Env ini masih melewatkan beberapa kesalahan. Temukan setidaknya tiga jenis kesalahan di dalam sebuah FIFO yang tidak akan ditemukannya. Baca kodenya baik-baik sebelum membuka jawabannya. ¦ **Blind spots.** This env still misses some mistakes. Find at least three kinds of mistake in a FIFO that it would not catch. Read the code carefully before you open the answer.
* **Reset di tengah jalan.** Reset hanya terjadi di awal. Monitor mengabaikan periode reset, jadi scoreboard juga tidak pernah mengosongkan modelnya. ¦ **A reset along the way.** Reset happens only at the start. The monitor ignores reset periods, so the scoreboard never empties its model either.
* **‹x› di keluaran.** Item-nya memakai tipe ‹bit›, jadi ‹x› berubah menjadi 0 sebelum dibandingkan. ¦ **‹x› on an output.** The item uses the type ‹bit›, so ‹x› turns into 0 before it is compared.
* **Ukuran yang lain.** Hanya 4 kata dari 8 bit yang diuji, padahal keduanya parameter. ¦ **Other sizes.** Only 4 words of 8 bits are tested, although both are parameters.
* **‹dout› saat kosong.** Kalau spesifikasinya menjanjikan sebuah nilai di sana, tidak ada yang memeriksanya. ¦ **‹dout› while empty.** If the specification promises a value there, nobody checks it.
* **Sisa di akhir.** Kata yang masih ada di model saat tesnya selesai tidak diperiksa. Itu pekerjaan untuk ‹check_phase›. ¦ **What is left at the end.** Words that are still in the model when the test ends are not checked. That is a job for ‹check_phase›.
}
{ **Membaca pola kesalahannya.** Ke sebuah FIFO dikirim bilangan 1, 2, 3, dan seterusnya. Test yang pertama mencetak “harap 5, dapat 6”, “harap 6, dapat 7”, “harap 7, dapat 8”, dan seterusnya. Yang kedua mencetak “harap 5, dapat 4”, “harap 6, dapat 5”, dan seterusnya. Yang ketiga hanya mencetak satu baris: “harap 5, dapat 9”. Apa yang terjadi di masing-masing test? Bagaimana scoreboard bisa mengatakannya sendiri? ¦ **Reading the pattern of errors.** Into a FIFO go the numbers 1, 2, 3 and so on. The first test prints “expected 5, got 6”, “expected 6, got 7”, “expected 7, got 8” and so on. The second prints “expected 5, got 4”, “expected 6, got 5” and so on. The third prints a single line: “expected 5, got 9”. What happened in each test? How could the scoreboard say so by itself?
. **Langkah 1: baca polanya.** Di test yang pertama kata 5 **hilang**, dan semua yang sesudahnya bergeser satu tempat. Di yang kedua kata 4 **keluar dua kali**. Di yang ketiga kata 5 **rusak**, tetapi urutannya utuh. ¦ **Step 1: read the pattern.** In the first test word 5 was **lost**, and everything after it moved by one place. In the second, word 4 **came out twice**. In the third, word 5 was **damaged**, but the order is intact.
. **Langkah 2: ajari scoreboard-nya.** Kalau sebuah kata tidak cocok, coba tiga penjelasan. Apakah ia sama dengan kata **berikutnya** yang diharapkan? Laporkan “hilang”, dan buang satu harapan. Apakah ia sama dengan kata yang **baru saja** diterima? Laporkan “ganda”, dan jangan majukan antreannya. Kalau bukan keduanya, laporkan “rusak”, dan lanjutkan. ¦ **Step 2: teach the scoreboard.** If a word does not match, try three explanations. Does it equal the **next** word expected? Report “lost”, and drop one expectation. Does it equal the word **just** received? Report “duplicate”, and do not advance the queue. If neither, report “damaged”, and carry on.
. **Artinya.** Setelah itu modelnya sejajar lagi dengan DUT, dan satu kesalahan menghasilkan satu pesan, dan bukan ratusan. ¦ **What it means.** After that the model is in step with the DUT again, and one mistake gives one message, and not hundreds.
. **Batas berlakunya.** Kalau datanya sering berulang, misalnya banyak nol, beberapa penjelasan bisa cocok sekaligus. Karena itu beri datanya sebuah nomor urut di sebagian bitnya. ¦ **Where it stops.** If the data often repeat, with many zeros for example, several explanations may fit at once. So give the data a sequence number in some of their bits.
}
? Sebuah catatan berisi 98 kesalahan. Yang mana yang kamu selidiki lebih dulu? ¦ A log contains 98 errors. Which do you investigate first?
+ Yang waktunya paling awal ¦ The one that is earliest in time
- Yang labelnya paling sering muncul ¦ The one whose label appears most often
- Yang paling akhir ¦ The very last one
- Yang pesannya paling pendek ¦ The one with the shortest message
^ Setelah kesalahan pertama model dan DUT sudah berbeda, jadi yang berikutnya sering hanya akibatnya. ¦ After the first error the model and the DUT already differ, so later ones are often just its consequences.
? Kenapa ‹take› dihitung sebelum ‹pop_front()›? ¦ Why is ‹take› computed before ‹pop_front()›?
+ Karena DUT memutuskan sebuah push dari keadaan sebelum tepi clock ¦ Because the DUT decides about a push from the state before the clock edge
- Karena queue itu tidak boleh kosong ¦ Because the queue must not be empty
- Karena ‹pop_front› mungkin gagal ¦ Because ‹pop_front› might fail
- Karena itu lebih cepat ¦ Because it is faster that way
^ Semua keputusan di perangkat keras memakai nilai yang lama. Modelnya harus menirunya. ¦ All decisions in hardware use the old values. The model must imitate that.
? Sebuah scoreboard tidak menemukan kesalahan, tetapi ‹checked› bernilai 0. Apa kesimpulannya? ¦ A scoreboard finds no errors, but ‹checked› is 0. What is the conclusion?
+ Test itu tidak mengatakan apa pun tentang datanya ¦ The test says nothing about the data
- Semua datanya benar ¦ All the data were right
- DUT-nya tidak pernah kosong ¦ The DUT was never empty
- Modelnya sempurna ¦ The model is perfect
^ Lebih baik lagi kalau “terlalu sedikit pemeriksaan” dilaporkan sebagai kesalahan, dan bukan sebagai pesan biasa. ¦ Better still, report “too few checks” as an error, and not as an ordinary message.
? Di waktu 835 ‹dout› salah. Kenapa kesimpulan bahwa memorinya rusak terlalu cepat? ¦ At time 835 ‹dout› is wrong. Why is the conclusion that the memory is broken too quick?
+ Karena kesalahan ‹FLAG› dua periode sebelumnya sudah menjelaskan penimpaannya ¦ Because the ‹FLAG› error two periods earlier already explains the overwriting
- Karena sebuah memori tidak mungkin salah ¦ Because a memory can never be wrong
- Karena ‹dout› tidak diperiksa ¦ Because ‹dout› is not checked
- Karena push dan pop terjadi bersamaan ¦ Because a push and a pop happened together
^ Memorinya menulis di tempat yang diperintahkan. Yang salah adalah izin untuk menulisnya. ¦ The memory wrote where it was told to. What was wrong is the permission to write.
? Item-nya memakai ‹bit [7:0] dout›. DUT mengeluarkan ‹8'hxx›, dan modelnya mengharapkan ‹8'h00›. Apa yang dilaporkan? ¦ The item uses ‹bit [7:0] dout›. The DUT puts out ‹8'hxx›, and the model expects ‹8'h00›. What is reported?
+ Tidak ada, karena ‹x› sudah menjadi 0 ¦ Nothing, because ‹x› has already become 0
- Kesalahan dengan label ‹DATA› ¦ An error with the label ‹DATA›
- Kesalahan dengan label ‹FLAG› ¦ An error with the label ‹FLAG›
- Simulasinya berhenti dengan ‹uvm_fatal› ¦ The simulation stops with ‹uvm_fatal›
^ Pakailah ‹logic› untuk nilai yang datang dari DUT, atau periksa ‹$isunknown› di monitor. ¦ Use ‹logic› for values that come from the DUT, or check ‹$isunknown› in the monitor.
? Bagian mana dari sebuah laporan kesalahan yang paling penting untuk perancangnya? ¦ Which part of a bug report matters most to the designer?
+ Cara mengulangnya, dan pengamatan salah yang pertama ¦ How to repeat it, and the first wrong observation
- Jumlah kesalahan seluruhnya ¦ The total number of errors
- Nama tim yang bersalah ¦ The name of the team at fault
- Seluruh catatan dari simulasinya ¦ The entire log of the simulation
^ Kalau kesalahannya bisa diulang dan titik awalnya jelas, separuh pekerjaannya sudah selesai. ¦ If the mistake can be repeated and its starting point is clear, half of the work is done.
`),

lesson('uvm-lanjut', 'uvm', 'UVM sehari-hari ¦ UVM day to day', 'Bab ini menjelaskan apa yang ditambahkan di proyek yang sebenarnya: virtual sequence, model register, regresi, kapan verifikasi selesai, dan cocotb. ¦ This chapter explains what is added in real projects: virtual sequences, register models, regressions, when verification is done, and cocotb.', String.raw`
. Env untuk FIFO kita punya satu antarmuka. Sebuah blok yang sebenarnya mungkin punya lima: satu bus untuk mengaturnya, dua aliran data, sebuah interupsi, dan reset. Bab ini membahas apa yang ditambahkan orang di atas kerangka yang sama. ¦ The env for our FIFO has one interface. A real block may have five: a bus to configure it, two streams of data, an interrupt, and a reset. This chapter is about what people add on top of the same skeleton.
# Virtual sequence: satu dirigen ¦ Virtual sequences: one conductor
. Bayangkan skenario ini: atur dulu bloknya lewat bus, lalu kirim data, dan di tengah-tengahnya picu sebuah interupsi. Di sini ada tiga antarmuka, jadi tiga sequencer. Siapa yang mengatur urutannya? ¦ Imagine this scenario: first configure the block over its bus, then send data, and trigger an interrupt somewhere in the middle. That involves three interfaces, so three sequencers. Who arranges the order?
: Virtual sequence ¦ Virtual sequence :: Sebuah sequence yang tidak mengirim item sendiri, tetapi menjalankan sequence lain di sequencer mereka masing-masing. ¦ A sequence that sends no items itself, but starts other sequences on their own sequencers.
_ task body();
_   cfg_seq.start(p_sequencer.bus_sqr);          // configure first, wait
_   fork
_     data_seq.start(p_sequencer.data_sqr);      // then both at once
_     begin #500ns; irq_seq.start(p_sequencer.irq_sqr); end
_   join
_ endtask
. ‹start› menunggu sampai sequence-nya selesai. Karena itu pengaturannya pasti selesai sebelum datanya mulai, dan ‹fork› menjalankan dua yang terakhir bersamaan. ¦ ‹start› waits until its sequence is finished. So the configuration is certain to be done before the data start, and ‹fork› runs the last two at the same time.
# Model untuk register pengaturan ¦ A model for the configuration registers
. Perangkat lunak mengatur sebuah blok dengan menulis ke register-registernya, dan sebuah blok bisa punya ratusan. Menulis alamat dan nomor bitnya dengan tangan di setiap tes akan penuh kesalahan. ¦ Software configures a block by writing to its registers, and a block may have hundreds of them. Writing their addresses and bit numbers by hand in every test would be full of mistakes.
: RAL (register abstraction layer) ¦ RAL (register abstraction layer) :: Bagian dari UVM yang memberi setiap register sebuah objek dengan nama. Objek-objek itu biasanya dibuat otomatis dari sebuah tabel. ¦ The part of UVM that gives every register an object with a name. These objects are usually generated from a table.
_ regs.ctrl.enable.set(1);
_ regs.ctrl.update(status);                 // writes only if something changed
_ regs.status.mirror(status, UVM_CHECK);    // read and compare with the mirror
. Objek itu juga mengingat nilai yang seharusnya ada di registernya. Salinan itu disebut **mirror**. ‹mirror› dengan ‹UVM_CHECK› membaca registernya dan membandingkan keduanya. ¦ The object also remembers the value that should be in the register. That copy is called the **mirror**. ‹mirror› with ‹UVM_CHECK› reads the register and compares the two.
: Frontdoor dan backdoor ¦ Frontdoor and backdoor :: **Frontdoor** berarti lewat bus, seperti perangkat lunak. **Backdoor** berarti langsung ke sinyal di dalam RTL, tanpa memakan waktu. ¦ **Frontdoor** means over the bus, like software. **Backdoor** means straight to the signal inside the RTL, without taking time.
. Kenapa keduanya perlu? Misalkan dua bit tertukar saat ditulis, dan tertukar lagi saat dibaca. Lewat bus semuanya kelihatan benar. Kalau kamu menulis lewat depan dan membaca lewat belakang, kesalahannya langsung kelihatan. ¦ Why are both needed? Suppose two bits are swapped on writing, and swapped again on reading. Over the bus everything looks right. If you write through the front and read through the back, the mistake shows at once.
! Tidak semua register biasa. Ada yang bitnya dihapus dengan menulis angka 1 (**write-1-to-clear**), ada yang terhapus kalau dibaca, dan ada yang diubah oleh perangkat kerasnya sendiri. Modelnya harus tahu itu. Kalau tidak, ‹UVM_CHECK› melaporkan kesalahan yang tidak ada. ¦ Not all registers are ordinary. In some, a bit is cleared by writing a 1 (**write-1-to-clear**), some are cleared when read, and some are changed by the hardware itself. The model must know that. If not, ‹UVM_CHECK› reports mistakes that do not exist.
# Regresi ¦ Regressions
: Regresi ¦ Regression :: Menjalankan semua tes lagi, biasanya setiap malam, dengan seed yang baru. ¦ Running all tests again, usually every night, with new seeds.
. Setiap malam ribuan pasangan dari tes dan seed dijalankan di banyak komputer. Di pagi hari ada, misalnya, 40 kegagalan. Pekerjaan pertama hari itu bernama **triage**: memilah kegagalan-kegagalan itu. ¦ Every night thousands of pairs of test and seed are run on many computers. In the morning there are, say, 40 failures. The first job of the day is called **triage**: sorting those failures.
* Kelompokkan kegagalannya menurut pesan kesalahan yang **pertama**. Buang dulu angka dan waktunya, karena itu berbeda di setiap seed. ¦ Group the failures by their **first** error message. Remove the numbers and times first, because those differ for every seed.
* Ambil dari setiap kelompok kasus yang paling awal gagal. Ia yang paling cepat diulang. ¦ From each group take the case that fails earliest. It is the quickest to repeat.
* Bandingkan dengan perubahan kode sejak malam sebelumnya. ¦ Compare with the changes in the code since the night before.
. Skrip untuk pekerjaan seperti ini adalah tempat di mana orang dari ilmu komputer cepat berguna. Yang berikut mengelompokkan catatan-catatan yang gagal. ¦ Scripts for work like this are where people from computer science are useful quickly. The next one groups the logs of failed tests.
$ cocotb/triage.py
# Kapan selesai? ¦ When is it done?
. Tidak ada bukti bahwa semua kesalahan sudah ditemukan. Tetapi pada suatu hari seseorang harus memutuskan bahwa chipnya boleh dibuat. Keputusan itu memakai beberapa petunjuk sekaligus. ¦ There is no proof that all mistakes have been found. But one day someone must decide that the chip may be made. That decision uses several signs together.
* Setiap butir di rencana verifikasi punya tes atau assertion yang lulus. ¦ Every item in the verification plan has a test or an assertion that passes.
* Functional coverage dan code coverage 100%, atau pengecualiannya sudah ditinjau dan disetujui. ¦ Functional and code coverage are at 100%, or the exceptions have been reviewed and approved.
* Kesalahan baru hampir tidak ditemukan lagi, **selagi tesnya masih berubah**. Kalau tesnya selalu sama, tidak adanya kesalahan baru tidak berarti apa-apa. ¦ Hardly any new mistakes are found, **while the tests are still changing**. If the tests are always the same, the absence of new mistakes means nothing.
* Regresinya bersih selama beberapa minggu, dengan RTL yang tidak berubah lagi. ¦ The regressions have been clean for several weeks, with RTL that no longer changes.
# Python: cocotb
: cocotb ¦ cocotb :: Pustaka untuk menulis testbench dalam Python. Rancangannya tetap berjalan di simulator biasa. ¦ A library for writing testbenches in Python. The design still runs in an ordinary simulator.
. [cocotb](https://github.com/cocotb/cocotb) dipakai di banyak proyek terbuka dan di sebagian perusahaan. Kalau kamu sudah bisa Python, ini cara yang cepat untuk mulai. Tes berikut memeriksa FIFO Verilog kita, dengan sebuah list Python sebagai modelnya. ¦ [cocotb](https://github.com/cocotb/cocotb) is used in many open projects and in some companies. If you know Python already, it is a quick way to start. The next test checks our Verilog FIFO, with a Python list as its model.
$ cocotb/test_fifo.py
> cocotb
! Untuk melamar pekerjaan UVM tetap diperlukan. cocotb adalah tambahan yang bagus, dan bukan penggantinya. ¦ For job applications UVM is still needed. cocotb is a good addition, and not a replacement.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Isinya ¦ What it says |
| Virtual sequence | Mengatur sequence di beberapa sequencer ¦ Arranges sequences on several sequencers |
| RAL | Sebuah objek bernama untuk setiap register ¦ A named object for every register |
| Frontdoor, backdoor | Lewat bus, atau langsung ke dalam RTL ¦ Over the bus, or straight into the RTL |
| Triage | Memilah kegagalan menurut pesan yang pertama ¦ Sorting failures by their first message |
| cocotb | Testbench dalam Python ¦ Testbenches in Python |
# Tantangan ¦ Challenges
{ **Satu hari, empat puluh kegagalan.** Dalam regresi dari 2000 tes ada 40 yang gagal. Pesan pertama dari 31 di antaranya adalah “DATA mismatch” (data tidak cocok), dari 8 “timeout” (batas waktu terlewati), dan dari 1 “X on ready” (nilai ‹x› di sinyal ‹ready›). Kamu punya satu hari, dan bekerja sendiri. Dalam urutan apa kamu bekerja? ¦ **One day, forty failures.** In a regression of 2000 tests 40 fail. The first message of 31 of them is “DATA mismatch”, of 8 it is “timeout”, and of 1 it is “X on ready” (the value ‹x› on the signal ‹ready›). You have one day, and work alone. In which order do you work?
. **Gagasannya.** Banyaknya kegagalan bukan ukuran pentingnya. Pilih menurut dua hal: seberapa mungkin sebuah kelompok adalah **penyebab** dari yang lain, dan seberapa mahal penyelidikannya. ¦ **The idea.** The number of failures is not a measure of importance. Choose by two things: how likely a group is to be the **cause** of the others, and how costly it is to investigate.
* **“X on ready” dulu.** Hanya satu kasus. Tetapi ‹x› di sinyal kendali biasanya berarti register yang tidak di-reset, atau dua penggerak di satu kabel. Itu mudah dilacak, dan bisa menjelaskan yang lain. ¦ **“X on ready” first.** It is a single case. But ‹x› on a control signal usually means a register that was not reset, or two drivers on one wire. That is easy to trace, and may explain the others.
* **Lalu “timeout” yang paling pendek.** Kalau ‹ready› bernilai ‹x›, sesuatu bisa menunggu selamanya. ¦ **Then the shortest “timeout”.** If ‹ready› is ‹x›, something may wait for ever.
* **Lalu “DATA mismatch”.** 31 kasus itu hampir pasti berasal dari satu atau dua penyebab. Ambil yang paling awal gagal, dan cari perubahan kode mana yang memulainya. ¦ **Then “DATA mismatch”.** Those 31 cases almost certainly come from one or two causes. Take the one that fails earliest, and find which change in the code started it.
. Setelah setiap perbaikan jalankan ulang dulu ke-40 pasangan tes dan seed itu. Baru setelah itu jalankan seluruh regresinya. ¦ After each repair first rerun those 40 pairs of test and seed. Only then run the whole regression.
}
{ **Berapa malam yang cukup?** Sebuah kesalahan muncul rata-rata di 1 dari 2000 seed. Regresi setiap malam menjalankan 2000 seed baru. Berapa peluang bahwa kesalahan itu terlihat dalam satu malam? Setelah kesalahannya “diperbaiki”, berapa malam tanpa kegagalan yang kamu perlukan untuk yakin 95%? Adakah cara yang lebih cepat? ¦ **How many nights are enough?** A mistake appears in 1 out of 2000 seeds on average. The regression runs 2000 new seeds every night. What is the probability that the mistake is seen in one night? After it has been “repaired”, how many nights without failures do you need to be 95% sure? Is there a faster way?
. **Langkah 1: satu malam.** Peluang bahwa satu seed tidak menunjukkannya adalah $1-\frac1{2000}$. Untuk 2000 seed yang saling bebas peluang itu dipangkatkan, dan hasilnya hampir sama dengan $e^{-1}$. Jadi peluang untuk melihatnya: ¦ **Step 1: one night.** The probability that one seed does not show it is $1-\frac1{2000}$. For 2000 independent seeds this is raised to a power, and the result is almost equal to $e^{-1}$. So the probability of seeing it is
= 1-\left(1-\tfrac1{2000}\right)^{2000}\approx1-e^{-1}=63\%
. Satu malam tanpa kegagalan jadi hampir tidak berarti. Dengan peluang 37% kesalahannya masih ada, dan kebetulan tidak muncul. ¦ So one night without failures means very little. With a probability of 37% a mistake that is still there would simply not have appeared.
. **Langkah 2: beberapa malam.** Setelah $n$ malam peluang itu $e^{-n}$. Supaya paling banyak 0.05, diperlukan $n\ge\ln 20=3.0$, jadi **3 malam**. ¦ **Step 2: several nights.** After $n$ nights this probability is $e^{-n}$. For it to be at most 0.05 we need $n\ge\ln 20=3.0$, so **3 nights**.
. **Langkah 3: lebih cepat.** Jalankan ulang seed yang gagal. Tetapi hati-hati: perubahan di RTL atau testbench bisa menggeser urutan bilangan acaknya, dan seed yang sama lalu tidak melewati keadaan yang sama. Periksa dengan sebuah ‹cover property› bahwa keadaan itu memang terjadi. ¦ **Step 3: faster.** Rerun the seed that failed. But be careful: a change in the RTL or the testbench can shift the sequence of random numbers, and the same seed then no longer passes through the same situation. Check with a ‹cover property› that the situation really occurs.
. Yang terbaik adalah menulis sebuah tes khusus yang memicunya setiap kali, dan menyimpannya di regresi untuk seterusnya. ¦ Best of all is to write a dedicated test that triggers it every time, and to keep that in the regression for good.
}
? Untuk apa sebuah virtual sequence dipakai? ¦ What is a virtual sequence used for?
+ Untuk mengatur sequence di beberapa sequencer ¦ To arrange sequences on several sequencers
- Untuk menggantikan driver ¦ To take the place of the driver
- Untuk menjalankan tes tanpa DUT ¦ To run tests without a DUT
- Untuk memilih seed secara acak ¦ To choose a random seed
^ Ia sendiri tidak punya item. Pekerjaannya adalah menentukan siapa yang mulai, dan kapan. ¦ It has no items of its own. Its job is to decide who starts, and when.
? Bit-bit sebuah register tertukar saat ditulis **dan** saat dibaca lewat bus. Bagaimana cara menemukannya? ¦ The bits of a register are swapped on writing **and** on reading over the bus. How can this be found?
+ Tulis lewat frontdoor, dan baca lewat backdoor ¦ Write through the frontdoor, and read through the backdoor
- Tulis dan baca lewat frontdoor ¦ Write and read through the frontdoor
- Tulis nilai yang sama dua kali ¦ Write the same value twice
- Baca registernya setelah reset ¦ Read the register after a reset
^ Dua kesalahan yang saling menghapus hanya kelihatan kalau salah satu sisinya dilihat langsung. ¦ Two mistakes that cancel each other show only if one of the sides is looked at directly.
? Selama tiga minggu tidak ada kesalahan baru, dengan tes dan seed yang persis sama. Apa artinya? ¦ For three weeks there have been no new mistakes, with exactly the same tests and seeds. What does that mean?
+ Hampir tidak ada, karena tesnya tidak mencari hal yang baru ¦ Hardly anything, because the tests are not looking for anything new
- Rancangannya siap untuk dibuat ¦ The design is ready to be made
- Coverage-nya pasti sudah 100% ¦ Coverage must have reached 100%
- Simulatornya macet ¦ The simulator is stuck
^ Tes yang sama dengan seed yang sama selalu memberi jawaban yang sama. ¦ The same tests with the same seeds always give the same answer.
? Sebuah register “write-1-to-clear” berisi ‹0110›. Apa isinya setelah ‹0010› ditulis ke sana? ¦ A “write-1-to-clear” register holds ‹0110›. What does it hold after ‹0010› has been written to it?
+ ‹0100›
- ‹0010›
- ‹0110›
- ‹0000›
^ Bit yang ditulis dengan 1 dihapus, dan yang lain tetap. Ini biasa dipakai untuk status dari interupsi. ¦ The bit that is written with 1 is cleared, and the others stay. This is common for the status of interrupts.
? Apa cara yang paling berguna untuk mengelompokkan 500 catatan dari tes yang gagal? ¦ What is the most useful way to group 500 logs of failed tests?
+ Menurut pesan kesalahan pertama, tanpa angka dan waktunya ¦ By the first error message, without its numbers and times
- Menurut pesan kesalahan yang terakhir ¦ By the last error message
- Menurut ukuran berkasnya ¦ By the size of the file
- Menurut nama komputer yang menjalankannya ¦ By the name of the computer that ran them
^ Pesan yang pertama paling dekat dengan penyebabnya. Tanpa angka kasus yang sama masuk ke kelompok yang sama. ¦ The first message is closest to the cause. Without the numbers, equal cases fall into the same group.
? Bagaimana kedudukan cocotb terhadap UVM saat mencari pekerjaan di verifikasi? ¦ How does cocotb compare with UVM when looking for a job in verification?
+ Tambahan yang bagus, tetapi lowongan umumnya meminta SystemVerilog dan UVM ¦ A good addition, but postings generally ask for SystemVerilog and UVM
- cocotb sudah menggantikan UVM di semua perusahaan ¦ cocotb has replaced UVM in all companies
- cocotb hanya bisa dipakai untuk FPGA ¦ cocotb can only be used for FPGAs
- cocotb tidak bisa memakai model acuan ¦ cocotb cannot use a reference model
^ Dalam contoh lowongan yang kami baca, SystemVerilog dan UVM disebut di hampir semuanya. Python disebut sebagai bahasa untuk skrip. ¦ In the sample of postings that we read, SystemVerilog and UVM are named in nearly all. Python is named as a language for scripts.
`),
];
