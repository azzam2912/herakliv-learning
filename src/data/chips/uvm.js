// Chips, part 5: UVM. The testbench shown is /hdl/uvm and has been run on a good and a broken FIFO.
import { lesson } from '../notation.js';

export const UVM = [
lesson('uvm-arsitektur', 'uvm', 'UVM: kerangka dan cara jalannya ¦ UVM: structure and how it runs', 'Komponen, phase, objection, factory, dan config_db. ¦ Components, phases, objections, the factory and the config_db.', String.raw`
. **Universal Verification Methodology** adalah pustaka kelas SystemVerilog, distandarkan sebagai IEEE 1800.2, dan diminta hampir semua lowongan verifikasi. Reputasinya menakutkan karena penuh makro. Isinya sebenarnya beberapa pola desain yang sudah kamu kenal. ¦ The **Universal Verification Methodology** is a SystemVerilog class library, standardised as IEEE 1800.2, and asked for in nearly every verification posting. It has a scary reputation because it is full of macros. Inside are a few design patterns you already know.
| Di UVM ¦ In UVM | Pola yang kamu kenal ¦ The pattern you know
| Factory, ‹type_id::create› | Factory, dependency injection
| ‹uvm_analysis_port› | Observer, publish-subscribe
| ‹uvm_config_db› | Service locator, konfigurasi berjenjang ¦ Service locator, hierarchical configuration
| ‹run_phase› vs ‹build_phase› | Template method, siklus hidup komponen ¦ Template method, component life cycle
| Sequence dan sequencer ¦ Sequence and sequencer | Producer-consumer dengan rendezvous ¦ Producer-consumer with rendezvous
# Siapa mengerjakan apa ¦ Who does what
@ uvm Stimulus berjalan ke kanan, pengamatan berjalan dari monitor. Driver dan scoreboard nggak pernah bicara langsung. ¦ Stimulus flows to the right, observation flows from the monitor. Driver and scoreboard never talk to each other directly.
* **Sequence item**: satu transaksi, data saja. ¦ **Sequence item**: one transaction, just data.
* **Sequence**: skenario, membuat deretan item. ¦ **Sequence**: a scenario, produces a series of items.
* **Driver**: mengubah item jadi gerakan pin. ¦ **Driver**: turns items into pin movement.
* **Monitor**: mengubah gerakan pin kembali jadi item. Pasif, nggak pernah menggerakkan apa pun. ¦ **Monitor**: turns pin movement back into items. Passive, never drives anything.
* **Scoreboard**: membandingkan yang dilihat monitor dengan model. ¦ **Scoreboard**: compares what the monitor saw with a model.
* **Agent**: sequencer, driver, dan monitor untuk satu antarmuka. Bisa dipakai ulang di proyek lain. ¦ **Agent**: sequencer, driver and monitor for one interface. Reusable in other projects.
* **Env** dan **test**: env merakit komponennya, test memilih skenario dan konfigurasi. ¦ **Env** and **test**: the env assembles components, the test picks scenario and configuration.
! Kenapa scoreboard mendengar monitor dan bukan driver? Karena yang penting adalah apa yang **benar-benar terjadi di pin**. Driver yang punya bug akan melaporkan niatnya, bukan perbuatannya. ¦ Why does the scoreboard listen to the monitor and not the driver? Because what counts is what **really happened on the pins**. A buggy driver would report its intentions, not its actions.
# Hello, UVM
$ uvm/hello.sv
> hello
. Format pesannya: tingkat, berkas(baris), @ waktu, jalur komponen, [ID], isi. Kamu akan membaca jutaan baris seperti ini, jadi biasakan memfilter dengan ID. (Keluaran di atas sudah dipangkas dari pesan pembuka pustakanya.) ¦ The message format: severity, file(line), @ time, component path, [ID], text. You will read millions of lines like this, so get used to filtering by ID. (The library's opening messages are trimmed from the output above.)
# Phase
| Phase | Jenis ¦ Kind | Arah ¦ Order | Isinya ¦ What happens
| ‹build_phase› | function | Atas ke bawah ¦ Top down | Membuat anak-anaknya ¦ Create the children
| ‹connect_phase› | function | Bawah ke atas ¦ Bottom up | Menyambung port ¦ Connect the ports
| ‹run_phase› | task | Serentak ¦ In parallel | Satu-satunya yang memakan waktu simulasi ¦ The only one that consumes simulated time
| ‹check_phase›, ‹report_phase› | function | Bawah ke atas ¦ Bottom up | Cek sisa, rangkum hasil ¦ Check leftovers, summarise
. Build harus dari atas karena induk menentukan konfigurasi dan **jenis** anaknya. Connect setelahnya, karena port baru bisa disambung kalau semuanya sudah ada. ¦ Build must run top down because the parent decides the configuration and **type** of its children. Connect comes after, since ports can only be joined once everything exists.
# Objection
. Semua ‹run_phase› berjalan serentak, dan kebanyakan berisi ‹forever›. Jadi kapan selesai? Saat nggak ada lagi yang keberatan. Test menaikkan **objection** sebelum mulai dan menurunkannya setelah selesai, seperti reference count. ¦ All ‹run_phase› tasks run in parallel, and most contain a ‹forever›. So when does it end? When nobody objects any more. The test raises an **objection** before starting and drops it when done, like a reference count.
. Dua gejala yang akan kamu temui: tes selesai di waktu 0 (lupa ‹raise_objection›), dan tes yang nggak pernah selesai (lupa ‹drop_objection›, atau item yang nggak pernah dijawab driver). ¦ Two symptoms you will meet: a test that ends at time 0 (forgotten ‹raise_objection›), and one that never ends (forgotten ‹drop_objection›, or an item the driver never completes).
# Factory
. ‹fifo_driver::type_id::create("drv", this)› dipakai menggantikan ‹new› supaya test bisa menukar kelasnya **tanpa menyentuh env**: ¦ ‹fifo_driver::type_id::create("drv", this)› is used instead of ‹new› so that a test can swap the class **without touching the env**:
_ class bad_item extends fifo_item;
_   \`uvm_object_utils(bad_item)
_   constraint always_push { push == 1; }
_   ...
_ endclass
_ // in the test's build_phase:
_ fifo_item::type_id::set_type_override(bad_item::get_type());
. Semua ‹create› untuk ‹fifo_item› sekarang menghasilkan ‹bad_item›. Itu polimorfisme yang diatur dari luar. Kalau ada yang menulis ‹new› langsung, override-nya diam-diam nggak berlaku di situ. ¦ Every ‹create› of a ‹fifo_item› now yields a ‹bad_item›. That is polymorphism configured from outside. Where someone wrote ‹new› directly, the override silently does not apply.
# config_db
. Kelas nggak bisa menyebut kabel secara langsung, jadi interface dititipkan lewat ‹uvm_config_db› dan diambil sebagai **virtual interface**. Kuncinya terdiri dari jalur, nama, dan **tipe**. ¦ Classes cannot name wires directly, so the interface is passed through ‹uvm_config_db› and picked up as a **virtual interface**. The key consists of path, name and **type**.
$ uvm/tb_top.sv
! ‹get› yang gagal hanya mengembalikan 0. Tipe yang sedikit beda (‹virtual fifo_if› vs ‹virtual fifo_if.mon›) sudah cukup membuatnya gagal. Selalu cek hasilnya dan beri ‹\`uvm_fatal›, kalau nggak kamu dapat null handle jauh di kemudian waktu. ¦ A failing ‹get› just returns 0. A slightly different type (‹virtual fifo_if› vs ‹virtual fifo_if.mon›) is enough to make it fail. Always check the result and call ‹\`uvm_fatal›, or you get a null handle much later.
{ Kamu mewarisi env, dan perintah override dari test nggak berpengaruh. Sebutkan empat penyebab yang masuk akal, urut dari yang paling mudah dicek. ¦ You inherit an env, and an override from your test has no effect. Name four plausible causes, easiest to check first.
* Objeknya dibuat dengan ‹new›, bukan ‹type_id::create›. ¦ The object is made with ‹new›, not ‹type_id::create›.
* Override dipasang setelah ‹create›, misalnya setelah env dibangun atau di ‹connect_phase›. ¦ The override is set after the ‹create›, for example once the env is built or in ‹connect_phase›.
* Kelas penggantinya bukan turunan dari yang diganti, atau lupa makro ‹\`uvm_*_utils›. ¦ The replacement does not extend the original, or lacks the ‹\`uvm_*_utils› macro.
* Override per-instance memakai jalur yang salah. ¦ An instance override uses the wrong path.
. ‹uvm_factory::get().print()› menampilkan semua override yang terdaftar, dan ‹uvm_top.print_topology()› menampilkan tipe yang benar-benar dibuat. Dua perintah itu menyelesaikan sebagian besar misteri. ¦ ‹uvm_factory::get().print()› lists all registered overrides, and ‹uvm_top.print_topology()› shows the types that were really built. Those two commands settle most mysteries.
}
{ Test mengirim 200 item, satu tiap 4 siklus, lalu langsung menurunkan objection. DUT punya latensi 30 siklus sejak item selesai dikirim. Berapa item yang hasilnya nggak pernah diperiksa? Kenapa laporannya tetap "0 error", dan bagaimana mencegahnya? ¦ A test sends 200 items, one every 4 cycles, then drops its objection at once. The DUT has a latency of 30 cycles from the end of an item. How many items never have their result checked? Why does the report still say "0 errors", and how do you prevent it?
. Item ke-$i$ selesai dikirim di siklus $4i$ dan hasilnya keluar di $4i+30$. Test berakhir di siklus 800. Yang terlambat: $4i>770$, jadi $i=193$ sampai $200$: **8 item**. ¦ Item $i$ has been sent at cycle $4i$, and its result appears at $4i+30$. The test ends at cycle 800. Too late are $4i>770$, so $i=193$ to $200$: **8 items**.
. Scoreboard hanya melapor saat membandingkan. Hasil yang nggak pernah datang nggak pernah dibandingkan. ¦ A scoreboard reports only when it compares. A result that never arrives is never compared.
. Dua obat, pakai keduanya. Di ‹check_phase› scoreboard, antrean harapan yang belum kosong adalah **error**. Dan test menunggu sampai antrean itu kosong (dengan batas waktu) sebelum menurunkan objection. ‹phase.phase_done.set_drain_time› dengan angka tetap juga bisa, tapi rusak begitu latensinya berubah. ¦ Two cures, use both. In the scoreboard's ‹check_phase›, a non-empty queue of expected results is an **error**. And the test waits until that queue is empty (with a timeout) before dropping the objection. ‹phase.phase_done.set_drain_time› with a fixed number also works, but breaks as soon as the latency changes.
}
? Tes UVM berakhir di waktu 0 tanpa error. Penyebab paling mungkin? ¦ A UVM test ends at time 0 without errors. The most likely cause?
+ Nggak ada yang menaikkan objection di ‹run_phase› ¦ Nobody raised an objection in ‹run_phase›
- Scoreboard nggak tersambung ¦ The scoreboard is not connected
- Seed-nya nol ¦ The seed is zero
- Clock terlalu cepat ¦ The clock is too fast
^ Tanpa objection, run phase langsung dianggap selesai. Dan "0 error" terlihat seperti lulus. ¦ Without objections the run phase counts as finished at once. And "0 errors" looks like a pass.
? Kenapa ‹build_phase› berjalan dari atas ke bawah? ¦ Why does ‹build_phase› run top down?
+ Induk harus ada dan mengatur konfigurasi sebelum anaknya dibuat ¦ The parent must exist and set the configuration before its children are created
- Supaya lebih cepat ¦ To be faster
- Karena port disambung di situ ¦ Because ports are connected there
- Karena clock datang dari atas ¦ Because the clock comes from the top
^ Induknya yang memanggil ‹create› untuk anaknya. ¦ It is the parent that calls ‹create› for its children.
? Fungsi monitor? ¦ What does a monitor do?
+ Mengamati pin dan menyiarkannya sebagai transaksi ¦ Watches the pins and broadcasts what it sees as transactions
- Mengirim stimulus ke DUT ¦ Sends stimulus to the DUT
- Memilih tes yang dijalankan ¦ Chooses which test runs
- Mengatur urutan phase ¦ Orders the phases
^ Karena pasif, monitor yang sama bisa dipakai saat bloknya sudah ada di dalam sistem yang lebih besar. ¦ Being passive, the same monitor works when the block sits inside a larger system.
? Kenapa ‹type_id::create› dan bukan ‹new›? ¦ Why ‹type_id::create› instead of ‹new›?
+ Supaya test bisa mengganti tipenya lewat factory ¦ So that a test can replace the type through the factory
- Karena ‹new› nggak ada di SystemVerilog ¦ Because SystemVerilog has no ‹new›
- Supaya objeknya jadi static ¦ To make the object static
- Supaya simulasi lebih cepat ¦ To speed up simulation
^ Env yang dipakai sepuluh tim nggak boleh diedit hanya karena satu tes butuh driver yang nakal. ¦ An env used by ten teams must not be edited because one test needs a naughty driver.
? Phase mana yang boleh memuat ‹@(posedge vif.clk)›? ¦ Which phase may contain ‹@(posedge vif.clk)›?
+ ‹run_phase›
- ‹build_phase›
- ‹connect_phase›
- ‹report_phase›
^ Hanya run_phase yang berupa task. ¦ Only run_phase is a task.
? Apa isi virtual interface? ¦ What is a virtual interface?
+ Handle dari dalam kelas ke interface sungguhan di module ¦ A handle, held by a class, to a real interface in a module
- Interface yang nggak punya kabel ¦ An interface without wires
- Salinan nilai sinyal ¦ A copy of the signal values
- Interface yang hanya dipakai saat sintesis ¦ An interface used only in synthesis
^ Kelas dibuat saat runtime, sedangkan kabel sudah ada sejak elaborasi. Handle ini jembatannya. ¦ Classes are created at run time while wires exist from elaboration. This handle is the bridge.
`),

lesson('uvm-sequence', 'uvm', 'Dari sequence ke pin dan kembali ¦ From sequence to pins and back', 'Item, sequence, driver, monitor, agent: jalannya satu transaksi. ¦ Item, sequence, driver, monitor, agent: the trip of one transaction.', String.raw`
. Ikuti satu transaksi dari lahir sampai diperiksa. Kalau kamu bisa menceritakan ini tanpa melihat, kamu sudah melewati separuh wawancara UVM. ¦ Follow one transaction from birth to check. If you can tell this story without looking, you are halfway through a UVM interview.
# 1. Item
$ uvm/item.svh
. ‹rand› untuk yang dipilih stimulus. ‹dout›, ‹full›, dan ‹empty› **bukan** ‹rand›, karena itu jawaban DUT yang diisi monitor. ¦ ‹rand› marks what stimulus chooses. ‹dout›, ‹full› and ‹empty› are **not** ‹rand›: they are the DUT's answers, filled in by the monitor.
. ‹convert2string› kelihatan sepele sampai kamu membaca log jam dua pagi. Tulis dengan rapi. ¦ ‹convert2string› seems trivial until you read a log at two in the morning. Write it well.
# 2. Sequence
$ uvm/sequence.svh
. Jalannya sebuah item adalah **rendezvous** antara dua proses: ¦ An item moves by **rendezvous** between two processes:
| Sequence | Driver
| ‹start_item(req)›: antre, tunggu giliran ¦ ‹start_item(req)›: queue up, wait for a turn | ‹get_next_item(req)›: minta item, tunggu ¦ ‹get_next_item(req)›: ask for an item, wait
| ‹req.randomize()›: baru sekarang isinya dipilih ¦ ‹req.randomize()›: only now are values chosen | (masih menunggu) ¦ (still waiting)
| ‹finish_item(req)›: serahkan, tunggu selesai ¦ ‹finish_item(req)›: hand over, wait for completion | Menggerakkan pin, lalu ‹item_done()› ¦ Drives the pins, then ‹item_done()›
. Kenapa acaknya di **antara** ‹start_item› dan ‹finish_item›? Supaya keputusan diambil selambat mungkin. Sequence bisa melihat keadaan terbaru (misalnya FIFO hampir penuh) tepat sebelum item-nya dipakai. ¦ Why randomise **between** ‹start_item› and ‹finish_item›? To decide as late as possible. The sequence can look at the latest state (say, the FIFO is nearly full) right before the item is used.
# 3. Driver
$ uvm/driver.svh
. Driver mengubah pin di ‹negedge›, jadi DUT menyampel nilai yang tenang di ‹posedge›. Untuk protokol dengan handshake, di sinilah tempat menunggu ‹ready›. ¦ The driver changes pins on ‹negedge›, so the DUT samples settled values on ‹posedge›. In a protocol with a handshake, this is where you wait for ‹ready›.
# 4. Monitor
$ uvm/monitor.svh
. Dua detail yang sering salah: item baru dibuat **di dalam** loop (kalau nggak, semua penerima memegang objek yang sama), dan pengambilan sampel di ‹posedge› membaca nilai sebelum DUT memperbaruinya. ¦ Two details people get wrong: a new item is created **inside** the loop (otherwise all listeners hold the same object), and sampling at ‹posedge› reads values before the DUT updates them.
! Yang kedua itu bergantung pada DUT memakai ‹<=›: monitor membaca di region Active, register baru berubah di NBA. Sinyal yang datang lewat ‹assign› dari clock lain bisa balapan. Di proyek besar, pakai **clocking block** dengan ‹input #1step› supaya sampelnya pasti dari sebelum tepi. ¦ The second relies on the DUT using ‹<=›: the monitor reads in the Active region, registers change later in NBA. Signals arriving through an ‹assign› from another clock can race. In large projects use a **clocking block** with ‹input #1step› so samples are surely from before the edge.
. ‹ap.write(t)› menyiarkan ke semua yang berlangganan: scoreboard, coverage, atau logger. Monitor nggak tahu siapa mereka. Nol pelanggan juga boleh. ¦ ‹ap.write(t)› broadcasts to every subscriber: scoreboard, coverage or a logger. The monitor does not know who they are. Zero subscribers is fine too.
# 5. Agent dan env ¦ 5. Agent and env
$ uvm/env.svh
. ‹UVM_PASSIVE› mematikan driver dan sequencer, menyisakan monitor. Saat FIFO ini masuk ke chip yang lebih besar, masukannya digerakkan blok lain, tapi pengecekanmu tetap ikut. Itulah alasan pemisahan yang tadinya terasa berlebihan. ¦ ‹UVM_PASSIVE› removes driver and sequencer and keeps the monitor. When this FIFO goes into a larger chip, another block drives its inputs, but your checks come along. That is the reason for a separation that seemed excessive at first.
{ Tulis sequence yang mengisi FIFO sampai penuh lalu melakukan push dan pop bersamaan 20 kali, memakai ulang ‹fifo_item› tanpa mengubah kelas lain. ¦ Write a sequence that fills the FIFO and then does push and pop together 20 times, reusing ‹fifo_item› without changing any other class.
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
. Lima push dan bukan empat: push kelima menguji push saat penuh. Perhatikan nama ‹do_push›. Kalau argumennya juga bernama ‹push›, ‹push == push› di dalam ‹with› merujuk ke field item dan selalu benar. Constraint-nya diam-diam hilang. ‹local::push› adalah jalan keluarnya. ¦ Five pushes, not four: the fifth tests a push while full. Mind the name ‹do_push›. If the argument were called ‹push› too, ‹push == push› inside ‹with› would refer to the item's field and always hold. The constraint silently disappears. ‹local::push› is the way out.
}
{ Dua sequence berjalan bersamaan di satu sequencer. Masing-masing membaca register (awalnya 0), menyalakan satu bit (bit 0 dan bit 1), lalu menulisnya kembali. Berapa urutan yang mungkin, dan berapa yang kehilangan satu bit? Bagaimana memperbaikinya? ¦ Two sequences run at once on one sequencer. Each reads a register (0 at first), sets one bit (bit 0 and bit 1), and writes it back. How many orders are possible, and how many lose a bit? How do you fix it?
. Dua operasi dari tiap sequence, urutan di dalamnya tetap: $\binom42=6$ urutan. Hanya dua yang benar, yaitu saat satu sequence selesai sebelum yang lain mulai (hasil ‹11›). Di **empat** lainnya keduanya membaca 0, dan yang menulis terakhir menang: ‹01› dua kali, ‹10› dua kali. ¦ Two operations from each sequence, with a fixed order inside: $\binom42=6$ orders. Only two are right, when one sequence finishes before the other starts (result ‹11›). In the other **four** both read 0, and the last writer wins: ‹01› twice, ‹10› twice.
. Sequencer mengatur giliran **per item**, bukan per sequence. Untuk membuat baca-ubah-tulis nggak terpotong, pegang sequencer dengan ‹lock()› dan lepas dengan ‹unlock()›. ‹grab()› sama tapi menyerobot antrean. ¦ A sequencer arbitrates **per item**, not per sequence. To make read-modify-write indivisible, hold the sequencer with ‹lock()› and release it with ‹unlock()›. ‹grab()› is the same but jumps the queue.
. Ini race condition biasa, dan ‹lock()› adalah mutex. Bahayanya juga sama: lupa ‹unlock()› membuat semua sequence lain menunggu selamanya. ¦ This is an ordinary race condition, and ‹lock()› is a mutex. So are the dangers: forget ‹unlock()› and every other sequence waits for ever.
}
? Kapan ‹finish_item(req)› kembali? ¦ When does ‹finish_item(req)› return?
+ Setelah driver memanggil ‹item_done()› ¦ After the driver calls ‹item_done()›
- Segera setelah item diacak ¦ Right after the item is randomised
- Setelah scoreboard mengecek ¦ After the scoreboard has checked
- Di akhir ‹run_phase› ¦ At the end of ‹run_phase›
^ Kalau driver lupa ‹item_done()›, sequence menunggu selamanya, dan tesnya menggantung karena objection. ¦ If the driver forgets ‹item_done()›, the sequence waits forever and the objection hangs the test.
? Kenapa field ‹full› di item bukan ‹rand›? ¦ Why is the item's ‹full› field not ‹rand›?
+ Nilainya ditentukan DUT dan diisi monitor ¦ The DUT determines it and the monitor fills it in
- Karena cuma satu bit ¦ Because it is only one bit
- Supaya solver lebih cepat ¦ To make the solver faster
- Karena ‹full› adalah kata kunci ¦ Because ‹full› is a keyword
^ Mengacaknya nggak merusak apa-apa, tapi menyesatkan: seolah stimulus bisa memilih jawaban. ¦ Randomising it breaks nothing but misleads: as if stimulus could choose the answer.
? Blokmu sekarang ada di dalam SoC. Agent-nya sebaiknya dikonfigurasi bagaimana? ¦ Your block now sits inside an SoC. How should its agent be configured?
+ ‹UVM_PASSIVE›, monitor tetap jalan ¦ ‹UVM_PASSIVE›, with the monitor still running
- Dihapus ¦ Removed
- ‹UVM_ACTIVE›, supaya tetap dites ¦ ‹UVM_ACTIVE›, to keep testing it
- Diganti module ¦ Replaced by a module
^ Dua penggerak di pin yang sama akan bentrok, tapi pengamatan dan pengecekan masih berharga. ¦ Two drivers on the same pins would clash, but observing and checking are still valuable.
? Apa keuntungan mengacak item setelah ‹start_item› dibanding sebelumnya? ¦ Why randomise after ‹start_item› rather than before?
+ Nilainya bisa bergantung pada keadaan terbaru saat gilirannya tiba ¦ Values can depend on the latest state when its turn comes
- ‹randomize› hanya jalan di situ ¦ ‹randomize› only works there
- Supaya item bisa dipakai dua driver ¦ So that two drivers can use the item
- Supaya urutannya terbalik ¦ To reverse the order
^ Di antara antre dan giliran bisa lewat ribuan siklus. ¦ Thousands of cycles may pass between queueing and the turn.
? Analysis port tanpa pelanggan, lalu ‹ap.write(t)› dipanggil. Yang terjadi? ¦ An analysis port has no subscribers and ‹ap.write(t)› is called. What happens?
+ Nggak ada apa-apa, itu sah ¦ Nothing, it is legal
- Fatal error ¦ A fatal error
- Menunggu sampai ada pelanggan ¦ It waits for a subscriber
- Item-nya disimpan untuk nanti ¦ The item is stored for later
^ Itulah kenapa scoreboard yang lupa disambung nggak kelihatan. Cetak jumlah pengecekan di ‹report_phase›. ¦ That is why a scoreboard nobody connected goes unnoticed. Print the number of checks in ‹report_phase›.
? Di ‹randomize() with { addr == addr; }›, dengan ‹addr› juga nama argumen task. Hasilnya? ¦ In ‹randomize() with { addr == addr; }›, where ‹addr› is also a task argument. The result?
+ Selalu benar, jadi alamatnya acak ¦ Always true, so the address is random
- Alamatnya sama dengan argumen ¦ The address equals the argument
- Error kompilasi ¦ A compile error
- ‹randomize› mengembalikan 0 ¦ ‹randomize› returns 0
^ Nama dicari dulu di objek yang diacak. Tulis ‹addr == local::addr›. ¦ Names are looked up in the randomised object first. Write ‹addr == local::addr›.
`),

lesson('uvm-fifo', 'uvm', 'Env lengkap yang menemukan bug ¦ A complete env that finds a bug', 'Scoreboard, test, lalu menyelidiki kegagalan sungguhan dari log. ¦ Scoreboard, test, then investigating a real failure from its log.', String.raw`
. Semua bagiannya sudah ada. Sekarang disambung, dijalankan pada FIFO yang benar, lalu pada FIFO dengan bug lebar dari materi assertion. Bagian terakhir itu yang paling mirip pekerjaan sungguhan. ¦ All the parts are there. Now connect them, run them on the correct FIFO, then on the FIFO with the width bug from the assertions lesson. That last part is the closest to the real job.
# Scoreboard
$ uvm/scoreboard.svh
. ‹uvm_subscriber› sudah punya ‹analysis_export›, dan ‹write› dipanggil untuk tiap item dari monitor. Modelnya queue sebagai FIFO ideal. Ada dua pengecekan terpisah dengan ID berbeda: bendera (‹FLAG›) dan data (‹DATA›). ID yang jelas menghemat waktu saat membaca log. ¦ ‹uvm_subscriber› comes with an ‹analysis_export›, and ‹write› is called for each item from the monitor. The model is a queue as an ideal FIFO. There are two separate checks with different IDs: flags (‹FLAG›) and data (‹DATA›). Clear IDs save time when reading logs.
. ‹take› dihitung **sebelum** ‹pop_front›. Kalau dibalik, push saat penuh yang bersamaan dengan pop akan diterima model tapi ditolak DUT, dan kamu melaporkan bug yang nggak ada. Spesifikasinya harus menjawab yang mana yang benar. Di FIFO ini: penuh berarti push ditolak, titik. ¦ ‹take› is computed **before** ‹pop_front›. The other way round, a push while full together with a pop would be accepted by the model but refused by the DUT, and you would report a bug that does not exist. The specification must say which is right. In this FIFO: full means the push is refused, period.
# Test
$ uvm/test.svh
. Tiga fase dengan bobot berbeda, dari pelajaran di materi coverage: seimbang, mengisi, menguras. ¦ Three phases with different weights, as learned in the coverage lesson: balanced, filling, draining.
# Pada FIFO yang benar ¦ On the correct FIFO
> uvm
. Perhatikan baris ‹SCORE›: tes ini juga melaporkan bahwa ia **benar-benar mengecek** lebih dari 100 kata. ¦ Notice the ‹SCORE› line: the test also reports that it **really checked** more than 100 words.
# Pada FIFO yang rusak ¦ On the broken FIFO
> uvm_bug
. Sekarang pakai cara kerja yang benar. **Mulai dari error pertama**, abaikan 97 sisanya: ¦ Now work properly. **Start with the first error** and ignore the other 97:
* @815: model bilang 4 kata, tapi ‹full=0›. ‹push› dan ‹pop› sama-sama 0 di siklus ini, jadi bukan soal waktu: bendera itu memang salah dalam keadaan diam. ¦ @815: the model says 4 words, but ‹full=0›. ‹push› and ‹pop› are both 0 in this cycle, so timing is not the issue: the flag is wrong while nothing moves.
* @825: ada ‹push=1 din=3a› sementara sebenarnya penuh. DUT menerimanya. ¦ @825: a ‹push=1 din=3a› while actually full. The DUT accepts it.
* @835: ‹dout› jadi ‹3a›, padahal harusnya ‹e1›. Kata terdepan **ditimpa** oleh push barusan. ¦ @835: ‹dout› is ‹3a› and should be ‹e1›. The front word was **overwritten** by that push.
. Tiga baris, dan ceritanya sudah lengkap: ‹full› gagal naik, push yang terlarang masuk, data tertua hilang. Penyebabnya di rumus ‹full›, bukan di memori atau di jalur data, walaupun ada 53 error ‹DATA› yang berteriak sebaliknya. ¦ Three lines, and the story is complete: ‹full› fails to rise, a forbidden push gets in, the oldest data is lost. The cause is in the ‹full› formula, not in the memory or data path, even though 53 ‹DATA› errors shout otherwise.
. Pertanyaan terakhir: kenapa baru di t = 815, padahal FIFO pernah penuh sebelumnya? Karena rumusnya hanya salah setelah ‹wp› wrap melewati ‹rp›. Hipotesis itu bisa diuji: cari di waveform apakah ‹wp < rp› di 815. Jangan mengirim laporan bug sebelum hipotesisnya terkonfirmasi. ¦ One last question: why only at t = 815, if the FIFO may have been full before? Because the formula fails only after ‹wp› wraps below ‹rp›. That hypothesis can be tested: check in the waveform whether ‹wp < rp› at 815. Do not file the bug before the hypothesis is confirmed.
# Laporan bug yang bagus ¦ A good bug report
_ Title: fifo.full stays 0 with 4 words inside once wp has wrapped
_ Repro: make uvm_bug (+define+BUG), fifo_test, first error at t=815
_ Seen:  wp - rp = 4 (mod 8), full = 0; next push overwrites the oldest word
_ Want:  full = 1 whenever 4 words are stored (spec: "full: no free entry")
_ Cause: (wp - rp) == DEPTH is evaluated in 32 bits, DEPTH is an int
_ Check: no_overflow assertion fails too; formal finds it in 9 steps
. Judulnya menyebut gejala dan syaratnya. Isinya bisa diulang orang lain. Dugaan penyebab ditulis **terpisah** dari pengamatan. ¦ The title names symptom and condition. Others can reproduce it. The suspected cause is kept **separate** from the observation.
{ Env ini masih punya titik buta. Temukan setidaknya tiga jenis bug di FIFO yang nggak akan ketahuan olehnya. ¦ This env still has blind spots. Find at least three kinds of FIFO bug it would not catch.
* **Reset di tengah jalan.** Reset hanya terjadi di awal, dan monitor mengabaikan siklus reset, jadi scoreboard juga nggak pernah mengosongkan modelnya. ¦ **Reset in mid-flight.** Reset only happens at the start, and the monitor ignores reset cycles, so the scoreboard never clears its model either.
* **‹x› di keluaran.** Item-nya memakai ‹bit›, jadi ‹x› berubah jadi 0 sebelum dibandingkan. ¦ **‹x› on outputs.** The item uses ‹bit›, so ‹x› turns into 0 before the comparison.
* **Kedalaman dan lebar lain.** Hanya 4 × 8 yang dites, padahal parameternya bebas. ¦ **Other depths and widths.** Only 4 × 8 is tested although both are parameters.
* **‹dout› saat kosong.** Kalau spesifikasinya menjanjikan 0, nggak ada yang mengecek. ¦ **‹dout› while empty.** If the specification promises 0, nobody checks it.
* **Sisa di akhir.** Kata yang masih di model saat tes selesai nggak diperiksa. Itu tugas ‹check_phase›. ¦ **Leftovers at the end.** Words still in the model when the test ends are not checked. That is a job for ‹check_phase›.
}
{ Scoreboard mencetak "harap 5, dapat 6", lalu "harap 6, dapat 7", "harap 7, dapat 8", dan seterusnya. Test lain mencetak "harap 5, dapat 4", "harap 6, dapat 5", … Yang ketiga cuma sekali: "harap 5, dapat 9". Datanya dikirim berurutan. Apa bug-nya masing-masing, dan bagaimana scoreboard bisa menyebutkannya sendiri? ¦ A scoreboard prints "expected 5, got 6", then "expected 6, got 7", "expected 7, got 8", and so on. Another test prints "expected 5, got 4", "expected 6, got 5", … A third prints just once: "expected 5, got 9". The data was sent in order. What is each bug, and how could the scoreboard name it by itself?
. Pertama: kata 5 **hilang**, dan semua sesudahnya bergeser. Kedua: kata 4 **keluar dua kali**. Ketiga: kata 5 **rusak**, tapi urutannya utuh. Ratusan pesan error, satu kejadian: selalu selidiki yang **pertama**. ¦ First: word 5 was **lost**, and everything after it shifted. Second: word 4 **came out twice**. Third: word 5 was **corrupted**, but the order is intact. Hundreds of error messages, one event: always investigate the **first**.
. Saat ada ketidakcocokan, scoreboard mencoba tiga penjelasan. Sama dengan harapan **berikutnya**? Lapor "hilang" dan buang satu harapan. Sama dengan kata yang **baru saja** diterima? Lapor "ganda" dan jangan majukan harapan. Selain itu: "rusak", lalu lanjut. Setelah itu ia selaras lagi, dan satu bug menghasilkan satu pesan. ¦ On a mismatch the scoreboard tries three explanations. Equal to the **next** expected word? Report "lost" and drop one expectation. Equal to the word **just** received? Report "duplicate" and do not advance. Otherwise "corrupted", and carry on. It is then back in step, and one bug gives one message.
. Batasnya: kalau datanya berulang (misalnya banyak nol), ketiga penjelasan bisa sama-sama cocok. Karena itu stimulus sebaiknya diberi nomor urut di sebagian bit-nya. ¦ The limit: when data repeats (many zeros, say), several explanations can fit. That is why stimulus should carry a sequence number in some of its bits.
}
? Log berisi 98 error. Mana yang diselidiki dulu? ¦ A log has 98 errors. Which one do you investigate first?
+ Yang paling awal waktunya ¦ The earliest in time
- Yang paling banyak ID-nya ¦ The ID with the most entries
- Yang terakhir ¦ The last one
- Yang bertingkat paling pendek pesannya ¦ The one with the shortest message
^ Setelah error pertama, model dan DUT sudah berpisah jalan, jadi error berikutnya sering cuma gema. ¦ After the first error model and DUT have parted ways, so later errors are often just echoes.
? Kenapa ‹take› dihitung sebelum ‹pop_front()›? ¦ Why is ‹take› computed before ‹pop_front()›?
+ DUT memutuskan push dari keadaan sebelum tepi clock ¦ The DUT decides on the push from the state before the clock edge
- Supaya queue nggak pernah kosong ¦ So that the queue is never empty
- Karena ‹pop_front› bisa gagal ¦ Because ‹pop_front› may fail
- Supaya lebih cepat ¦ To be faster
^ Semua keputusan di perangkat keras membaca nilai lama. Modelnya harus meniru itu. ¦ All decisions in hardware read old values. The model has to mimic that.
? Scoreboard lulus tapi ‹checked› = 0. Kesimpulannya? ¦ The scoreboard passes but ‹checked› = 0. The conclusion?
+ Tesnya nggak mengatakan apa pun tentang data ¦ The test says nothing about data
- Datanya semua benar ¦ All data was right
- DUT nggak pernah kosong ¦ The DUT was never empty
- Modelnya sempurna ¦ The model is perfect
^ Lebih baik lagi: jadikan "terlalu sedikit pengecekan" sebagai error, bukan info. ¦ Better still: make "too few checks" an error, not an info.
? ‹dout› salah di @835. Kenapa kesimpulan "memori rusak" terlalu cepat? ¦ ‹dout› is wrong at @835. Why is "the memory is broken" too quick a conclusion?
+ Karena error ‹FLAG› dua siklus sebelumnya sudah menjelaskan penimpaannya ¦ Because the ‹FLAG› error two cycles earlier already explains the overwrite
- Karena memori nggak bisa salah ¦ Because memories cannot be wrong
- Karena ‹dout› nggak dicek ¦ Because ‹dout› is not checked
- Karena push dan pop terjadi bersamaan ¦ Because push and pop happened together
^ Memorinya patuh: menulis di alamat yang disuruh. Yang salah adalah izin menulisnya. ¦ The memory obeyed: it wrote where it was told. The permission to write was wrong.
? Item memakai ‹bit [7:0] dout›. DUT mengeluarkan ‹8'hxx› saat model menunggu ‹8'h00›. Yang dilaporkan? ¦ The item uses ‹bit [7:0] dout›. The DUT drives ‹8'hxx› while the model wants ‹8'h00›. What is reported?
+ Nggak ada, ‹x› sudah jadi 0 ¦ Nothing, ‹x› has become 0
- Error ‹DATA› ¦ A ‹DATA› error
- Error ‹FLAG› ¦ A ‹FLAG› error
- ‹uvm_fatal›
^ Pakai ‹logic› untuk nilai yang datang dari DUT, atau cek ‹$isunknown› di monitor. ¦ Use ‹logic› for values from the DUT, or check ‹$isunknown› in the monitor.
? Bagian laporan bug yang paling penting bagi desainer? ¦ What matters most to the designer in a bug report?
+ Cara mengulangnya dan pengamatan pertama yang salah ¦ How to reproduce it and the first wrong observation
- Jumlah total error ¦ The total number of errors
- Nama tim yang salah ¦ The name of the team at fault
- Seluruh log ditempel ¦ The whole log pasted in
^ Kalau bisa diulang dan titik awalnya jelas, separuh pekerjaannya selesai. ¦ If it can be repeated and the starting point is clear, half the work is done.
`),

lesson('uvm-lanjut', 'uvm', 'UVM sehari-hari ¦ UVM day to day', 'Virtual sequence, model register, regresi, closure, dan cocotb. ¦ Virtual sequences, register models, regressions, closure and cocotb.', String.raw`
. Env FIFO tadi punya satu antarmuka. Blok sungguhan punya lima: bus konfigurasi, dua aliran data, interupsi, dan reset. Materi ini tentang apa yang ditambahkan orang di atas kerangka yang sama. ¦ The FIFO env had one interface. A real block has five: a configuration bus, two data streams, an interrupt and reset. This lesson is about what people add on top of the same skeleton.
# Virtual sequence: satu dirigen ¦ Virtual sequences: one conductor
. Skenario seperti "tulis register, lalu kirim data, dan di tengahnya tarik interupsi" melibatkan beberapa sequencer. **Virtual sequence** nggak mengirim item sendiri. Ia menjalankan sequence lain di sequencer masing-masing. ¦ A scenario like "write a register, then send data, and raise an interrupt in the middle" involves several sequencers. A **virtual sequence** sends no items itself. It starts other sequences on their own sequencers.
_ task body();
_   cfg_seq.start(p_sequencer.bus_sqr);          // configure first, wait
_   fork
_     data_seq.start(p_sequencer.data_sqr);      // then both at once
_     begin #500ns; irq_seq.start(p_sequencer.irq_sqr); end
_   join
_ endtask
# Model register (RAL) ¦ The register model (RAL)
. Blok sungguhan punya ratusan register konfigurasi. **Register abstraction layer** memberi objek untuk tiap register, biasanya dibuat otomatis dari spreadsheet atau IP-XACT: ¦ Real blocks have hundreds of configuration registers. The **register abstraction layer** gives each an object, usually generated from a spreadsheet or IP-XACT:
_ regs.ctrl.enable.set(1);
_ regs.ctrl.update(status);                 // writes only if something changed
_ regs.status.mirror(status, UVM_CHECK);    // read and compare with the mirror
* **Frontdoor** lewat bus seperti software. **Backdoor** langsung ke sinyal di RTL, waktu nol. ¦ **Frontdoor** goes over the bus like software. **Backdoor** touches the RTL signal directly, in zero time.
* Tulis lewat depan, baca lewat belakang: cara menemukan register yang bit-nya tertukar **dua kali** (saat tulis dan saat baca) sehingga dari depan kelihatan benar. ¦ Write through the front, read through the back: that is how you find registers whose bits are swapped **twice** (on write and on read), which look right from the front.
* Nggak semua register biasa. Ada write-1-to-clear, read-to-clear, dan bit yang diubah hardware. Model harus tahu, kalau nggak ‹UVM_CHECK› berteriak tanpa alasan. ¦ Not every register is plain. Some are write-1-to-clear, some clear on read, some bits are changed by hardware. The model must know, or ‹UVM_CHECK› cries wolf.
# Regresi ¦ Regressions
. Tiap malam ribuan pasangan (tes, seed) dijalankan di farm. Pagi harinya pekerjaan dimulai dengan **triage**: ¦ Each night thousands of (test, seed) pairs run on a compute farm. The morning starts with **triage**:
* Kelompokkan kegagalan menurut pesan error **pertama**, setelah angka dan waktunya dibuang. ¦ Group failures by their **first** error message, with numbers and times stripped.
* Ambil satu kasus terpendek dari tiap kelompok. ¦ Take the shortest case from each group.
* Bandingkan dengan perubahan kode sejak malam sebelumnya. ¦ Compare with the code changes since the night before.
. Skrip untuk itu adalah tempat orang CS cepat bersinar. Contoh pengelompokan dalam Python: ¦ Scripts for this are where CS people shine early. Grouping in Python:
$ cocotb/triage.py
# Kapan selesai ¦ When is it done
. Nggak ada bukti bahwa bug sudah habis, jadi keputusan tape-out memakai beberapa bukti sekaligus: ¦ Nothing proves that the bugs are gone, so a tape-out decision weighs several kinds of evidence:
* Rencana verifikasi: semua butirnya punya tes atau properti yang lulus. ¦ The verification plan: every item has a passing test or property.
* Functional dan code coverage 100%, atau pengecualiannya ditinjau dan ditandatangani. ¦ Functional and code coverage at 100%, or exclusions reviewed and signed off.
* Laju bug baru mendekati nol **sementara stimulusnya masih berubah**. Kurva yang datar karena tesnya itu-itu saja nggak berarti apa-apa. ¦ The rate of new bugs near zero **while the stimulus keeps changing**. A flat curve because the tests never change means nothing.
* Regresi bersih selama beberapa minggu di RTL yang sudah dibekukan. ¦ Clean regressions for weeks on frozen RTL.
# Python: cocotb
. [cocotb](https://github.com/cocotb/cocotb) menulis testbench dalam Python di atas simulator biasa. Dipakai di proyek open source dan sebagian perusahaan, dan bagus untuk belajar cepat karena kamu sudah kenal bahasanya. ¦ [cocotb](https://github.com/cocotb/cocotb) writes testbenches in Python on top of an ordinary simulator. It is used in open source projects and by some companies, and it is a quick way to learn because you already know the language.
$ cocotb/test_fifo.py
> cocotb
! Untuk melamar kerja, UVM tetap wajib. cocotb pelengkap yang bagus, bukan pengganti. ¦ For job applications UVM remains a must. cocotb is a good addition, not a replacement.
{ Regresi: 2000 tes, 40 gagal. 31 berpesan "DATA mismatch", 8 "timeout", 1 "X on ready". Kamu punya satu hari dan satu orang. Apa urutanmu? ¦ A regression: 2000 tests, 40 failures. 31 say "DATA mismatch", 8 "timeout", 1 "X on ready". You have one day and one person. What is your order?
. Banyaknya bukan prioritas. Kerjakan menurut **kemungkinan jadi penyebab** dan ongkos penyelidikan: ¦ Count is not priority. Go by **likelihood of being a cause** and cost of investigation:
* "X on ready" dulu: satu kasus, tapi ‹x› pada sinyal kontrol biasanya reset atau driver ganda, murah dilacak, dan bisa menjelaskan yang lain. ¦ "X on ready" first: a single case, but ‹x› on a control signal is usually a reset or a double driver, cheap to trace, and may explain others.
* Lalu satu "timeout" terpendek: ‹ready› yang ‹x› bisa berakhir sebagai menunggu selamanya. ¦ Then the shortest "timeout": a ‹ready› that is ‹x› may well end as waiting forever.
* 31 "DATA mismatch" hampir pasti satu atau dua sebab. Ambil yang paling awal waktunya, cek apakah muncul sejak commit tertentu dengan bisect. ¦ 31 "DATA mismatches" are almost certainly one or two causes. Take the one that fails earliest, and bisect to see whether a commit introduced it.
. Setelah tiap perbaikan, jalankan ulang ke-40 (tes, seed) itu dulu, baru regresi penuh. ¦ After each fix rerun those 40 (test, seed) pairs first, then the full regression.
}
{ Sebuah bug muncul rata-rata di 1 dari 2000 seed, dan regresi malam menjalankan 2000 seed baru. Berapa peluang bug itu terlihat dalam satu malam? Setelah "diperbaiki", berapa malam hijau yang kamu butuhkan supaya yakin 95%? Adakah cara yang lebih cepat? ¦ A bug shows up in 1 of 2000 seeds on average, and the nightly regression runs 2000 new seeds. What is the chance of seeing it in one night? After a "fix", how many green nights do you need to be 95% confident? Is there a faster way?
= 1-\left(1-\tfrac1{2000}\right)^{2000}\approx1-e^{-1}=63\%
. Jadi satu malam hijau nyaris nggak berarti: 37% kemungkinan bug-nya masih ada dan cuma nggak muncul. Butuh $e^{-n}\le0.05$, yaitu **3 malam**. ¦ So one green night means very little: there is a 37% chance that the bug is still there and just did not appear. You need $e^{-n}\le0.05$, that is **3 nights**.
. Lebih cepat: jalankan ulang **seed yang gagal** dengan perbaikannya. Tapi hati-hati, perbaikan RTL atau testbench bisa menggeser urutan bilangan acak, jadi seed yang sama nggak lagi melewati situasi yang sama. Pastikan situasinya benar terjadi, misalnya dengan ‹cover property› untuk pemicunya. ¦ Faster: rerun the **failing seed** with the fix. But beware: a change in the RTL or testbench can shift the random sequence, so the same seed no longer passes through the same situation. Make sure that it really occurs, for example with a ‹cover property› on the trigger.
. Paling kuat: tulis tes terarah yang memicunya setiap kali, lalu simpan di regresi selamanya. ¦ Strongest of all: write a directed test that triggers it every time, and keep it in the regression for good.
}
? Virtual sequence dipakai untuk apa? ¦ What is a virtual sequence for?
+ Mengatur sequence di beberapa sequencer ¦ Coordinating sequences on several sequencers
- Menggantikan driver ¦ Replacing the driver
- Menjalankan tes tanpa DUT ¦ Running tests without a DUT
- Mengacak seed ¦ Randomising the seed
^ Ia sendiri nggak punya item. Kerjanya mengatur siapa mulai kapan. ¦ It has no items of its own. Its job is who starts when.
? Bit register tertukar saat ditulis **dan** saat dibaca lewat bus. Bagaimana ketahuannya? ¦ Register bits are swapped on write **and** on read over the bus. How do you catch it?
+ Tulis lewat frontdoor, baca lewat backdoor ¦ Write by frontdoor, read by backdoor
- Tulis dan baca lewat frontdoor ¦ Write and read by frontdoor
- Tulis dua kali ¦ Write twice
- Baca setelah reset ¦ Read after reset
^ Dua kesalahan yang saling membatalkan cuma kelihatan kalau satu sisinya dilihat langsung. ¦ Two errors that cancel out are only visible if you look at one side directly.
? Laju bug baru nol selama tiga minggu dengan tes yang sama persis. Artinya? ¦ No new bugs for three weeks with exactly the same tests. What does it mean?
+ Sedikit, karena stimulusnya nggak mencari hal baru ¦ Little, because the stimulus is not looking for anything new
- Desainnya siap tape-out ¦ The design is ready for tape-out
- Coverage pasti 100% ¦ Coverage must be 100%
- Simulatornya macet ¦ The simulator is stuck
^ Tes yang sama dengan seed yang sama selalu memberi jawaban yang sama. ¦ The same tests with the same seeds always give the same answers.
? Register "write-1-to-clear" berisi ‹0110›. Setelah ditulis ‹0010›, isinya? ¦ A write-1-to-clear register holds ‹0110›. After writing ‹0010› it holds?
+ ‹0100›
- ‹0010›
- ‹0110›
- ‹0000›
^ Bit yang ditulis 1 dihapus, sisanya tetap. Biasa dipakai untuk status interupsi. ¦ Bits written as 1 are cleared, the rest stay. Common for interrupt status.
? Cara mengelompokkan 500 log gagal yang paling berguna? ¦ The most useful way to group 500 failing logs?
+ Pesan error pertama, tanpa angka dan waktu ¦ First error message, without numbers and times
- Pesan error terakhir ¦ Last error message
- Ukuran berkas log ¦ Size of the log file
- Nama server ¦ Server name
^ Pesan pertama paling dekat dengan sebab. Angkanya dibuang supaya kasus yang sama jatuh ke satu kelompok. ¦ The first message is closest to the cause. Numbers are stripped so that equal cases fall into one group.
? Apa posisi cocotb terhadap UVM untuk mencari kerja verifikasi? ¦ Where does cocotb stand next to UVM for a verification job search?
+ Pelengkap yang bagus, tapi lowongan umumnya meminta SystemVerilog dan UVM ¦ A good addition, but postings generally ask for SystemVerilog and UVM
- Sudah menggantikan UVM di mana-mana ¦ It has replaced UVM everywhere
- Hanya bisa untuk FPGA ¦ It only works for FPGAs
- Nggak bisa memakai model acuan ¦ It cannot use reference models
^ Di sampel lowongan yang kami baca, SystemVerilog dan UVM muncul hampir di semuanya, sedangkan Python muncul sebagai bahasa skrip. ¦ In the sample of postings we read, SystemVerilog and UVM appear in nearly all, while Python appears as a scripting language.
`),
];
