// Algorithms, part 2: graphs, shortest paths, difference constraints, dynamic programming, hard problems. Notation: ../notation.js; programs in dsp/.
import { lesson } from '../notation.js';

export const ALGO_GRAPH = [
lesson('ag-graf', 'ag-jaringan', 'Menjelajahi graf ¦ Exploring graphs', 'Bab ini menjelaskan apa itu graf, dua cara untuk menjelajahinya, dan bagaimana keduanya menemukan jarak terpendek, urutan yang sah, dan lingkaran. ¦ This chapter explains what a graph is, two ways to explore one, and how they find shortest distances, valid orders and loops.', String.raw`
. Sebuah peta kota berisi persimpangan dan jalan. Sebuah rangkaian digital berisi gerbang dan kabel. Sebuah permainan berisi posisi dan langkah. Ketiganya punya bentuk yang sama: ada benda, dan ada hubungan di antara benda itu. Kalau kita mempelajari bentuk itu sendiri, satu algoritma bekerja untuk semuanya. ¦ A city map has junctions and roads. A digital circuit has gates and wires. A game has positions and moves. All three have the same form: there are things, and there are links between those things. If we study that form itself, one algorithm works for all of them.
: Graf ¦ Graph :: Himpunan titik (juga disebut simpul) dan sisi, yang masing-masing menghubungkan dua titik. $n$ adalah banyaknya titik dan $m$ banyaknya sisi. ¦ A set of nodes and edges, each edge joining two nodes. $n$ is the number of nodes and $m$ the number of edges.
: Graf berarah ¦ Directed graph :: Graf di mana setiap sisi punya arah, ditulis $u\to v$. Di graf tak berarah sebuah sisi bisa dilalui ke dua arah. ¦ A graph in which every edge has a direction, written $u\to v$. In an undirected graph an edge can be walked both ways.
: Jalan dan lingkaran ¦ Path and loop :: Sebuah jalan adalah deretan sisi yang bersambungan. Sebuah lingkaran adalah jalan yang kembali ke titik awalnya. ¦ A path is a sequence of connected edges. A loop is a path that returns to its starting node.
. Menjelajahi graf berarti mengunjungi semua titik yang bisa dicapai dari sebuah titik awal. Ada dua cara dasar. Keduanya memakai $O(n+m)$ langkah, karena setiap titik dan setiap sisi dilihat paling banyak sekali atau dua kali. Bedanya adalah titik mana yang dikunjungi berikutnya. ¦ Exploring a graph means visiting all nodes that can be reached from a starting node. There are two basic ways. Both take $O(n+m)$ steps, because every node and every edge is looked at only once or twice. The difference is which node is visited next.
| Cara ¦ Way | Titik yang menunggu disimpan di ¦ Waiting nodes are kept in | Pertanyaan yang dijawab ¦ Question answered |
| **Melebar** (BFS, breadth-first search) ¦ **Breadth first** (BFS, breadth-first search) | Antrean: yang pertama masuk keluar dulu ¦ A queue: first in, first out | Paling sedikit berapa langkah? ¦ What is the fewest steps? |
| **Mendalam** (DFS, depth-first search) ¦ **Depth first** (DFS, depth-first search) | Tumpukan: yang terakhir masuk keluar dulu ¦ A stack: last in, first out | Adakah urutan yang sah? Adakah lingkaran? ¦ Is there a valid order? Is there a loop? |
# Melebar: langkah paling sedikit ¦ Breadth first: the fewest steps
. BFS menyebar seperti riak air. Mulai di titik $s$ dengan jarak 0, dan masukkan $s$ ke antrean. Sesudah itu ulangi: ambil titik $u$ dari depan antrean, dan beri setiap tetangganya yang belum punya jarak nilai $d(u)+1$, lalu masukkan ke belakang antrean. ¦ BFS spreads like a ripple on water. Start at the node $s$ with distance 0, and put $s$ into the queue. Then repeat: take the node $u$ from the front of the queue, give each of its neighbours that has no distance yet the value $d(u)+1$, and put it at the back of the queue.
{! (BFS benar) Kalau titik diambil dari antrean menurut urutan masuk, tiap titik mendapat jarak terpendeknya dari $s$, dihitung dalam sisi. ¦ (BFS is right) If nodes leave the queue in the order they entered, every node gets its shortest distance from $s$, counted in edges.
. **Asumsi:** setiap sisi berharga sama. $\delta(v)$ (delta) adalah jarak yang sebenarnya, dan $d(v)$ jarak yang dicatat BFS. ¦ **Assumption:** every edge costs the same. $\delta(v)$ (delta) is the true distance, and $d(v)$ the distance that BFS records.
. **Langkah 1: $d$ tidak pernah terlalu kecil.** $d(v)$ adalah panjang sebuah jalan yang benar-benar ada, jadi $d(v)\ge\delta(v)$. ¦ **Step 1: $d$ is never too small.** $d(v)$ is the length of a path that really exists, so $d(v)\ge\delta(v)$.
. **Langkah 2: sebuah invarian dari antreannya.** Nilai $d$ di antrean tidak pernah turun dari depan ke belakang, dan berbeda paling banyak 1. Kalau $u$ diambil, hanya nilai $d(u)+1$ yang ditambahkan di belakang, jadi hal itu tetap benar. Karena itu titik diambil menurut urutan $d$. ¦ **Step 2: an invariant of the queue.** The values $d$ in the queue never fall from front to back, and differ by at most 1. When $u$ is taken, only the value $d(u)+1$ is added at the back, so this stays true. That is why nodes are taken in order of $d$.
. **Langkah 3: andaikan ada yang salah.** Ambil titik $v$ dengan $d(v)>\delta(v)$ yang $\delta$-nya paling kecil. Sebut $u$ titik tepat sebelum $v$ di sebuah jalan terpendek. Untuk $u$ jaraknya benar: $d(u)=\delta(v)-1$. ¦ **Step 3: suppose something is wrong.** Take the node $v$ with $d(v)>\delta(v)$ that has the smallest $\delta$. Call $u$ the node just before $v$ on a shortest path. For $u$ the distance is right: $d(u)=\delta(v)-1$.
. **Langkah 4: kontradiksi.** Saat $u$ diambil ada dua kemungkinan. Kalau $v$ belum punya jarak, ia mendapat $d(u)+1=\delta(v)$. Kalau sudah, ia mendapatnya dari titik yang diambil lebih dulu, jadi $d(v)\le d(u)+1=\delta(v)$. Keduanya bertentangan dengan $d(v)>\delta(v)$. $\blacksquare$ ¦ **Step 4: a contradiction.** When $u$ is taken there are two possibilities. If $v$ has no distance yet, it gets $d(u)+1=\delta(v)$. If it has one, it came from a node taken earlier, so $d(v)\le d(u)+1=\delta(v)$. Both contradict $d(v)>\delta(v)$. $\blacksquare$
. **Batas berlakunya:** kalau sisi-sisinya punya panjang yang berbeda, dibutuhkan [algoritma Dijkstra](#/math/lessons/ag-jalur). ¦ **Where it stops:** if the edges have different lengths, [Dijkstra’s algorithm](#/math/lessons/ag-jalur) is needed.
}
{= Kita punya dua teko tanpa garis ukuran, dari 9 dan 4 liter, dan sebuah keran. Di setiap langkah kita mengisi sebuah teko sampai penuh, mengosongkannya, atau menuang dari satu teko ke yang lain sampai yang satu kosong atau yang lain penuh. Paling sedikit berapa langkah untuk mendapat tepat 6 liter di satu teko? ¦ We have two jugs without marks, of 9 and 4 litres, and a tap. In every step we fill a jug completely, empty it, or pour from one jug into the other until the one is empty or the other full. What is the fewest steps to get exactly 6 litres in one jug?
. **Apa titiknya?** Bukan tekonya, tetapi **keadaan** $(x,y)$: isi dari kedua teko. Ada paling banyak $10\cdot5=50$ keadaan. Yang bisa dicapai hanya keadaan di mana salah satu teko kosong atau penuh. ¦ **What are the nodes?** Not the jugs, but the **states** $(x,y)$: the contents of the two jugs. There are at most $10\cdot5=50$ states. Only states in which one of the jugs is empty or full can be reached.
. **Jalankan BFS** dari $(0,0)$. Ia memberi 8 langkah: $(9,0)$, $(5,4)$, $(5,0)$, $(1,4)$, $(1,0)$, $(0,1)$, $(9,1)$, $(6,4)$. ¦ **Run BFS** from $(0,0)$. It gives 8 steps: $(9,0)$, $(5,4)$, $(5,0)$, $(1,4)$, $(1,0)$, $(0,1)$, $(9,1)$, $(6,4)$.
. **Pemakaiannya.** Alat yang memeriksa [mesin keadaan](#/chips/lessons/fsm) secara formal melakukan hal yang sama. Karena BFS, contoh pelanggaran yang ia temukan selalu yang terpendek. ¦ **Its use.** Tools that formally check [state machines](#/chips/lessons/fsm) do the same. Thanks to BFS, the counterexample they find is always a shortest one.
}
# Mendalam: urutan dan lingkaran ¦ Depth first: orders and loops
. Sebuah simulator rangkaian harus menghitung setiap gerbang **sesudah** semua masukannya dihitung. Dalam urutan apa gerbang-gerbang itu harus dikerjakan, dan kapan urutan seperti itu tidak ada? ¦ A circuit simulator must evaluate every gate **after** all its inputs have been evaluated. In which order must the gates be handled, and when is there no such order?
: Urutan topologis ¦ Topological order :: Urutan dari semua titik di graf berarah di mana setiap titik datang sesudah semua titik yang ia butuhkan. ¦ An order of all nodes of a directed graph in which every node comes after all nodes it needs.
. DFS berjalan sejauh mungkin sebelum kembali. Untuk mengunjungi titik $u$, kita **membukanya**, mengunjungi setiap tetangga yang belum dikunjungi dengan cara yang sama, dan sesudah itu $u$ **selesai**. ¦ DFS goes as far as possible before turning back. To visit a node $u$, we **open** it, visit every neighbour not visited yet in the same way, and after that $u$ is **finished**.
{! (Lingkaran atau urutan) Kunjungi semua titik secara mendalam, dan catat tiap titik waktu ia **selesai**. Kalau kita pernah bertemu titik yang masih terbuka, ada lingkaran. Kalau tidak pernah, urutan selesainya menaruh tiap titik sesudah semua yang ditunjuknya. ¦ (A loop or an order) Visit all nodes depth first, and note each node when it **finishes**. If we ever meet a node that is still open, there is a loop. If never, the finishing order puts each node after everything it points to.
. **Asumsi:** sebuah sisi $u\to v$ berarti "$u$ membutuhkan $v$". ¦ **Assumption:** an edge $u\to v$ means "$u$ needs $v$".
. **Langkah 1: titik yang terbuka berarti lingkaran.** Titik-titik yang terbuka membentuk sebuah jalan dari titik awal sampai titik sekarang. Kalau kita melihat salah satunya lagi, jalan itu menutup menjadi lingkaran. ¦ **Step 1: an open node means a loop.** The open nodes form a path from the start to the current node. If we see one of them again, that path closes into a loop.
. **Langkah 2: selain itu urutannya sah.** Ambil sebuah sisi $u\to v$. Saat $u$ melihat $v$, $v$ sudah selesai, atau belum dikunjungi. Di kasus kedua ia dikunjungi sekarang, dan selesai sebelum $u$. Jadi $v$ selalu selesai sebelum $u$. ¦ **Step 2: otherwise the order is valid.** Take an edge $u\to v$. When $u$ looks at $v$, $v$ is either finished, or not visited yet. In the second case it is visited now, and finishes before $u$. So $v$ always finishes before $u$.
. **Langkah 3: tidak ada lingkaran yang terlewat.** Kalau ada lingkaran, urutan yang sah mustahil. Jadi menurut langkah 2 kita pasti bertemu sebuah titik yang terbuka. $\blacksquare$ ¦ **Step 3: no loop is missed.** If there is a loop, a valid order is impossible. So by step 2 we surely meet an open node. $\blacksquare$
. **Batas berlakunya:** sebuah lingkaran di rangkaian belum tentu sebuah kesalahan. [Flip-flop](#/chips/lessons/sekuensial) menyimpan nilainya sampai clock berikutnya, jadi ia memutus lingkarannya. Karena itu grafnya harus dipotong di setiap flip-flop dulu. ¦ **Where it stops:** a loop in a circuit is not always a mistake. A [flip-flop](#/chips/lessons/sekuensial) keeps its value until the next clock, so it breaks the loop. That is why the graph must first be cut at every flip-flop.
}
. Program berikut mencari urutan untuk sebuah penjumlah penuh, menemukan lingkaran di rangkaian yang kedua, dan memecahkan beberapa teka-teki teko. ¦ The following program finds an order for a full adder, detects a loop in a second circuit, and solves several jug puzzles.
$ jaring.py
> jaring
. Rangkaian yang kedua adalah lingkaran kombinasional yang nyata: dua modul saling menunggu sinyal ‹busy› dari yang lain. Setiap modul sendiri baik-baik saja. Kesalahannya hanya terlihat di graf gabungannya. ¦ The second circuit is a real combinational loop: two modules wait for each other’s ‹busy› signal. Each module alone is fine. The mistake shows only in the graph of both together.
{= Di penjumlah penuh itu $sum$ dan $t$ membutuhkan $p$, dan $cout$ membutuhkan $g$ dan $t$. Berapa urutan topologis yang dimilikinya? ¦ In that full adder $sum$ and $t$ need $p$, and $cout$ needs $g$ and $t$. How many topological orders does it have?
. **Tanpa $sum$.** $cout$ harus yang terakhir, dan $p$ sebelum $t$. Untuk $p$, $g$, dan $t$ ada 3 urutan: $pgt$, $ptg$, dan $gpt$. ¦ **Without $sum$.** $cout$ must be last, and $p$ before $t$. For $p$, $g$ and $t$ there are 3 orders: $pgt$, $ptg$ and $gpt$.
. **Sisipkan $sum$** di mana pun sesudah $p$. Di dua urutan yang pertama ada 4 tempat, dan di urutan yang ketiga 3. Jadi $4+4+3=11$. ¦ **Insert $sum$** anywhere after $p$. In the first two orders there are 4 places, and in the third 3. So $4+4+3=11$.
}
# Dua warna ¦ Two colours
. Kabel di sebuah chip dicetak dengan masker, sejenis film dengan gambar kabelnya. Dua kabel yang terlalu dekat tidak bisa dicetak dengan satu masker, jadi pabrik membagi kabel-kabelnya ke dua masker. Buat sebuah graf: titiknya kabel, dan sebuah sisi berarti "terlalu dekat". Bisakah titik-titiknya diberi dua warna sehingga setiap sisi menghubungkan warna yang berbeda? ¦ The wires of a chip are printed with masks, a kind of film with the picture of the wires. Two wires that are too close cannot be printed with one mask, so a fab splits the wires over two masks. Make a graph: its nodes are wires, and an edge means "too close". Can the nodes be given two colours so that every edge joins different colours?
@ ag-masker Kiri: rantai empat kabel, dua warna cukup. Kanan: tiga kabel yang saling dekat, sebuah lingkaran ganjil. ¦ Left: a chain of four wires, two colours suffice. Right: three wires all close to each other, an odd loop.
{! (Dua warna) Graf bisa diberi dua warna tepat kalau ia tidak punya lingkaran dengan panjang ganjil. ¦ (Two colours) A graph can be coloured with two colours exactly if it has no loop of odd length.
. **Asumsi:** grafnya tak berarah dan terhubung. Kalau ia terdiri dari beberapa bagian, bukti ini berlaku untuk setiap bagian. ¦ **Assumption:** the graph is undirected and connected. If it consists of several parts, this proof holds for each part.
. **Langkah 1: dua warna berarti semua lingkaran genap.** Di sepanjang sebuah lingkaran warnanya berganti di setiap sisi. Sesudah satu putaran kita kembali ke warna awal, jadi banyaknya sisi genap. ¦ **Step 1: two colours mean that all loops are even.** Along a loop the colour changes at every edge. After one round we are back at the first colour, so the number of edges is even.
. **Langkah 2: kalau semua lingkaran genap, warnai menurut jarak.** Beri setiap titik warna menurut jarak BFS-nya: genap atau ganjil. Andaikan sebuah sisi $uv$ menghubungkan warna yang sama. Jarak kedua ujung sebuah sisi berbeda paling banyak 1, jadi di sini $d(u)=d(v)$. ¦ **Step 2: if all loops are even, colour by distance.** Colour every node by its BFS distance: even or odd. Suppose an edge $uv$ joins equal colours. The distances of the two ends of an edge differ by at most 1, so here $d(u)=d(v)$.
. **Langkah 3: itu memberi lingkaran ganjil.** Ikuti jalan BFS dari $u$ dan dari $v$ ke belakang, sampai keduanya bertemu di sebuah titik $w$. Keduanya punya $k$ sisi. Bersama $uv$ ada lingkaran dengan panjang $2k+1$, yang ganjil. Itu bertentangan dengan anggapannya. $\blacksquare$ ¦ **Step 3: that gives an odd loop.** Follow the BFS paths back from $u$ and from $v$, until they meet at a node $w$. Both have $k$ edges. Together with $uv$ there is a loop of length $2k+1$, which is odd. That contradicts the assumption. $\blacksquare$
. **Batas berlakunya:** untuk **tiga** warna tidak dikenal syarat yang semudah ini. Pertanyaan itu [NP-lengkap](#/math/lessons/ag-sulit), jadi untuk graf yang besar mungkin tidak ada cara cepat yang selalu berhasil. ¦ **Where it stops:** for **three** colours no condition this easy is known. That question is [NP-complete](#/math/lessons/ag-sulit), so for large graphs there may be no fast method that always works.
}
& ag-lebar Berapa titik di tiap jarak dari pusat, untuk kisi dan untuk graf bercabang. Penggeser: cabang tiap titik. ¦ How many nodes at each distance from the centre, for a grid and for a branching graph. Slider: the branches of each node.
# Ringkasan ¦ Summary
| Istilah ¦ Term | Artinya ¦ Meaning |
| $n$, $m$ | Banyaknya titik dan sisi ¦ Number of nodes and edges |
| BFS | Antrean, memberi jarak terpendek dalam sisi ¦ Queue, gives shortest distances in edges |
| DFS | Tumpukan, memberi urutan topologis atau lingkaran ¦ Stack, gives a topological order or a loop |
| Urutan topologis ¦ Topological order | Setiap titik sesudah semua yang ia butuhkan ¦ Every node after all it needs |
| Dua warna ¦ Two colours | Mungkin tepat kalau tidak ada lingkaran ganjil ¦ Possible exactly if there is no odd loop |
# Tantangan ¦ Challenges
{ **Mencari dari kedua ujung.** Di sebuah graf setiap titik punya $b$ tetangga yang baru, dan sasarannya ada $d$ langkah dari titik awal. Bandingkan banyaknya titik yang dikunjungi BFS dari satu ujung dengan BFS dari kedua ujung sekaligus. Kapan cara yang kedua bisa dipakai? ¦ **Searching from both ends.** In a graph every node has $b$ new neighbours, and the goal is $d$ steps from the start. Compare the number of nodes visited by BFS from one end with BFS from both ends at once. When can the second way be used?
. **Hitung.** Dari satu ujung ada sekitar $b^d$ titik. Dari kedua ujung pencariannya bertemu di tengah, sesudah $\frac d2$ langkah masing-masing: sekitar $2b^{d/2}$ titik. Untuk $b=10$ dan $d=6$ itu sejuta melawan 2000. ¦ **Count.** From one end there are about $b^d$ nodes. From both ends the searches meet in the middle, after $\frac d2$ steps each: about $2b^{d/2}$ nodes. For $b=10$ and $d=6$ that is a million against 2000.
. **Syaratnya.** Sisi-sisinya harus bisa dilalui mundur, dan sasarannya harus diketahui dengan tepat. Berhentilah hanya sesudah satu lapisan penuh yang menyentuh sisi yang lain. $\blacksquare$ ¦ **The conditions.** The edges must be walkable backwards, and the goal must be known exactly. Stop only after a complete layer that touches the other side. $\blacksquare$
}
{ **Lingkaran yang tidak berbahaya.** Sebuah alat sintesis menolak sebuah rangkaian kombinasional karena ada lingkaran di dalamnya. Perancangnya bersumpah bahwa keluarannya selalu pasti. Beri contoh di mana itu benar, dan jelaskan mengapa alatnya tetap menolak. ¦ **A harmless loop.** A synthesis tool rejects a combinational circuit because there is a loop in it. The designer swears that its output is always settled. Give an example where that is true, and explain why the tool still rejects it.
. **Contohnya.** $y$ adalah $f(z)$ kalau $s=1$ dan $a$ kalau $s=0$. $z$ adalah $b$ kalau $s=1$ dan $g(y)$ kalau $s=0$. Ada lingkaran $y\to z\to y$. Tetapi untuk $s=0$ didapat $y=a$ dan $z=g(a)$, dan untuk $s=1$ didapat $z=b$ dan $y=f(b)$. Jadi nilainya selalu pasti, dan blok $f$ dan $g$ dipakai untuk dua tujuan. ¦ **The example.** $y$ is $f(z)$ if $s=1$ and $a$ if $s=0$. $z$ is $b$ if $s=1$ and $g(y)$ if $s=0$. There is a loop $y\to z\to y$. But for $s=0$ we get $y=a$ and $z=g(a)$, and for $s=1$ we get $z=b$ and $y=f(b)$. So the values are always settled, and the blocks $f$ and $g$ serve two purposes.
. **Mengapa ditolak?** Analisis waktu mencari jalan yang **terpanjang**, dan di graf dengan lingkaran jalan seperti itu tidak ada. Untuk membuktikan bahwa lingkarannya tidak pernah aktif dibutuhkan [pemecah SAT](#/math/lessons/ag-sulit). $\blacksquare$ ¦ **Why is it rejected?** Timing analysis looks for the **longest** path, and in a graph with a loop there is no such path. To prove that the loop is never active, a [SAT solver](#/math/lessons/ag-sulit) is needed. $\blacksquare$
}
{ **Jembatan.** Sebuah sisi di graf tak berarah yang terhubung disebut jembatan kalau grafnya terputus tanpa sisi itu. Temukan semua jembatan dalam $O(n+m)$ dengan satu DFS. ¦ **Bridges.** An edge of a connected undirected graph is called a bridge if the graph falls apart without it. Find all bridges in $O(n+m)$ with one DFS.
. **Beri nomor.** Sebut $t(v)$ nomor urut kunjungan titik $v$. Sisi yang dipakai DFS untuk mencapai titik baru membentuk sebuah pohon. Di graf tak berarah setiap sisi lain menghubungkan sebuah titik dengan **leluhurnya** di pohon itu. ¦ **Number the nodes.** Call $t(v)$ the visiting number of node $v$. The edges by which DFS reached new nodes form a tree. In an undirected graph every other edge joins a node to its **ancestor** in that tree.
. **Seberapa tinggi kita bisa naik?** Sebut $low(v)$ nomor terkecil yang bisa dicapai dari subpohon $v$ dengan satu sisi yang bukan dari pohon, atau $t(v)$ sendiri kalau itu lebih kecil. Nilainya dihitung dari anak-anaknya saat $v$ selesai. ¦ **How high can we climb?** Call $low(v)$ the smallest number that can be reached from the subtree of $v$ by one edge outside the tree, or $t(v)$ itself if that is smaller. Its value is computed from the children when $v$ finishes.
. **Syaratnya.** Sisi pohon $u\to v$ adalah jembatan tepat kalau $low(v)>t(u)$. Lalu tidak ada sisi lain yang keluar dari subpohon $v$. $\blacksquare$ ¦ **The condition.** A tree edge $u\to v$ is a bridge exactly if $low(v)>t(u)$. Then no other edge leaves the subtree of $v$. $\blacksquare$
. **Pemakaiannya.** Di jaring daya sebuah chip, sebuah jembatan adalah kabel yang tidak punya cadangan. ¦ **Its use.** In the power grid of a chip, a bridge is a wire without a backup.
}
? Apa yang menjamin bahwa BFS memberi jarak terpendek? ¦ What guarantees that BFS gives shortest distances?
+ Titik-titik diambil menurut urutan jaraknya ¦ The nodes are taken in order of their distance
- Setiap titik dikunjungi dua kali ¦ Every node is visited twice
- BFS memakai sebuah tumpukan ¦ BFS uses a stack
- Grafnya tidak punya lingkaran ¦ The graph has no loops
^ Antreannya menjaga urutan itu, selama setiap sisi berharga sama. ¦ The queue keeps that order, as long as every edge costs the same.
? Di sebuah rangkaian dengan flip-flop ditemukan sebuah lingkaran. Apa kesimpulannya? ¦ A loop is found in a circuit with flip-flops. What follows?
+ Itu belum tentu salah, karena hanya lingkaran tanpa flip-flop yang bermasalah ¦ It is not necessarily wrong, because only loops without a flip-flop are a problem
- Rangkaian itu pasti salah ¦ The circuit is surely wrong
- Simulasinya tidak akan pernah selesai ¦ Its simulation will never finish
- Rangkaian itu punya terlalu sedikit flip-flop ¦ The circuit has too few flip-flops
^ Juga sebuah penghitung yang biasa adalah lingkaran: nilai berikutnya dihitung dari nilai sekarang. ¦ Even an ordinary counter is a loop: the next value is computed from the present one.
? Tujuh kabel membentuk satu lingkaran di graf "terlalu dekat". Paling sedikit berapa masker yang dibutuhkan? ¦ Seven wires form one loop in the graph "too close". What is the smallest number of masks needed?
+ 3
- 2
- 7
- 4
^ Lingkaran dengan panjang ganjil tidak bisa diberi dua warna, dan untuk satu lingkaran tiga warna selalu cukup. ¦ A loop of odd length cannot be coloured with two colours, and for a single loop three colours are always enough.
? Berapa urutan topologis dimiliki sebuah graf dengan $n$ titik dan tanpa sisi? ¦ How many topological orders does a graph with $n$ nodes and no edges have?
+ $n!$
- 1
- $n$
- $2^n$
^ Tidak ada titik yang harus mendahului titik lain, jadi semua urutan sah. ¦ No node has to come before another, so all orders are valid.
? Kita melakukan DFS di graf **tak berarah**. Ke mana sebuah sisi yang bukan bagian dari pohon DFS menunjuk? ¦ We do a DFS in an **undirected** graph. Where does an edge that is not part of the DFS tree lead?
+ Ke seorang leluhur atau keturunan ¦ To an ancestor or a descendant
- Ke seorang saudara ¦ To a sibling
- Ke cabang yang lain ¦ To another branch
- Selalu ke akarnya ¦ Always to the root
^ Kalau sisi itu menuju cabang lain, titik di sana sudah akan dikunjungi dari sini. ¦ If that edge led to another branch, the node there would have been visited from here.
? $b=4$ dan $d=10$. Kira-kira berapa kali lebih sedikit titik yang dikunjungi kalau BFS berjalan dari kedua ujung? ¦ $b=4$ and $d=10$. Roughly how many times fewer nodes are visited if BFS runs from both ends?
+ 512
- 2
- 1024
- 32
^ $\frac{4^{10}}{2\cdot4^5}=\frac{4^5}2$.
`),

lesson('ag-jalur', 'ag-jaringan', 'Jalur terpendek ¦ Shortest paths', 'Bab ini menjelaskan cara menemukan jalan terpendek di graf dengan panjang yang berbeda, dengan algoritma Dijkstra, Bellman-Ford, dan A*, dan kapan masing-masing benar. ¦ This chapter explains how to find shortest paths in graphs with different lengths, with the algorithms of Dijkstra, Bellman-Ford and A*, and when each is right.', String.raw`
. Di [bab sebelumnya](#/math/lessons/ag-graf) setiap sisi berharga sama. Tetapi jalan di sebuah peta punya panjang yang berbeda, dan gerbang di sebuah chip punya tunda yang berbeda. Bagaimana kita menemukan jalan yang terpendek di sana? ¦ In the [previous chapter](#/math/lessons/ag-graf) every edge cost the same. But the roads on a map have different lengths, and the gates of a chip have different delays. How do we find the shortest path there?
: Bobot ¦ Weight :: Sebuah bilangan $w(u,v)$ untuk setiap sisi $u\to v$, misalnya panjang atau biayanya. Panjang sebuah jalan adalah jumlah bobot sisinya. ¦ A number $w(u,v)$ for every edge $u\to v$, such as its length or cost. The length of a path is the sum of the weights of its edges.
: Melonggarkan sebuah sisi ¦ Relaxing an edge :: Untuk sebuah sisi $u\to v$: kalau $d(u)+w(u,v)<d(v)$, ganti $d(v)$ dengan nilai yang lebih kecil itu. $d(v)$ adalah panjang jalan terbaik ke $v$ yang sudah ditemukan, dan mulai dengan $\infty$, kecuali $d(s)=0$ di titik awal $s$. ¦ For an edge $u\to v$: if $d(u)+w(u,v)<d(v)$, replace $d(v)$ by that smaller value. $d(v)$ is the length of the best path to $v$ found so far, and starts at $\infty$, except $d(s)=0$ at the start $s$.
. Semua cara di bab ini mengulang satu gerakan itu. $d(v)$ selalu panjang sebuah jalan yang benar-benar ada, jadi ia tidak pernah terlalu kecil. Cara-cara itu hanya berbeda dalam **urutan** melonggarkan sisi-sisinya. ¦ All methods in this chapter repeat that one move. $d(v)$ is always the length of a path that really exists, so it is never too small. The methods differ only in the **order** in which they relax the edges.
| Graf ¦ Graph | Urutan ¦ Order | Kerja ¦ Work |
| Tanpa lingkaran ¦ Without loops | [Urutan topologis](#/math/lessons/ag-graf) ¦ [Topological order](#/math/lessons/ag-graf) | $O(n+m)$ |
| Semua bobot $\ge0$ ¦ All weights $\ge0$ | Dijkstra: titik yang terdekat dulu ¦ Dijkstra: the nearest node first | $O(m\log n)$ |
| Bobot apa pun ¦ Any weights | Bellman-Ford: semua sisi, $n-1$ kali ¦ Bellman-Ford: all edges, $n-1$ times | $O(nm)$ |
# Dijkstra ¦ Dijkstra’s algorithm
. Algoritma Dijkstra menyimpan titik yang belum selesai di sebuah [heap](#/math/lessons/ag-tumpuk), menurut $d$. Ia mengulang: ambil titik dengan $d$ yang terkecil, dan longgarkan semua sisi yang keluar darinya. ¦ Dijkstra’s algorithm keeps the unfinished nodes in a [heap](#/math/lessons/ag-tumpuk), ordered by $d$. It repeats: take the node with the smallest $d$, and relax all edges that leave it.
{! (Dijkstra benar) Kalau semua bobot $\ge0$, tiap titik yang diambil dari heap sudah punya jarak yang benar. ¦ (Dijkstra is right) If all weights are $\ge0$, every node taken from the heap already has its true distance.
. **Asumsi:** semua bobot $w\ge0$. ¦ **Assumption:** all weights $w\ge0$.
. **Langkah 1: induksi menurut urutan pengambilan.** Misalkan $v$ diambil sekarang, dan $P$ adalah jalan mana pun dari $s$ ke $v$. Sebut $x\to y$ sisi pertama di $P$ yang keluar dari himpunan titik yang sudah diambil. ¦ **Step 1: induction over the order of taking.** Suppose $v$ is taken now, and $P$ is any path from $s$ to $v$. Call $x\to y$ the first edge of $P$ that leaves the set of nodes already taken.
. **Langkah 2: jalan itu tidak bisa lebih pendek dari $d(y)$.** $d(x)$ sudah benar menurut induksi, dan $x\to y$ sudah dilonggarkan. Jadi $d(y)$ paling besar sepanjang $P$ sampai $y$. Sisa dari $P$ tidak negatif, jadi seluruh $P$ paling sedikit sepanjang $d(y)$. ¦ **Step 2: that path cannot be shorter than $d(y)$.** $d(x)$ is right by induction, and $x\to y$ has been relaxed. So $d(y)$ is at most the length of $P$ up to $y$. The rest of $P$ is not negative, so the whole of $P$ is at least $d(y)$ long.
. **Langkah 3: bandingkan dengan $v$.** Heap memilih $v$ dan bukan $y$, jadi $d(y)\ge d(v)$. Tidak ada jalan yang lebih pendek dari $d(v)$. $\blacksquare$ ¦ **Step 3: compare with $v$.** The heap chose $v$ and not $y$, so $d(y)\ge d(v)$. No path is shorter than $d(v)$. $\blacksquare$
. **Batas berlakunya:** satu bobot negatif cukup untuk merusak langkah 2. Menambahkan sebuah konstanta ke semua bobot tidak menolong, karena jalan dengan banyak sisi lalu bertambah lebih banyak. ¦ **Where it stops:** one negative weight is enough to break step 2. Adding a constant to all weights does not help, because paths with many edges then grow by more.
}
{= Sebuah graf punya sisi $0\to1$ dengan bobot 4, $0\to2$ dengan 5, $2\to1$ dengan $-3$, dan $1\to3$ dengan 2. Titik awalnya 0. Apa jawaban Dijkstra kalau ia tidak pernah membuka lagi sebuah titik yang sudah diambil, dan apa yang benar? ¦ A graph has the edges $0\to1$ with weight 4, $0\to2$ with 5, $2\to1$ with $-3$, and $1\to3$ with 2. The start is 0. What does Dijkstra answer if it never reopens a node already taken, and what is right?
. **Dijkstra.** Ia mengambil titik 1 dengan jarak 4, dan memberi titik 3 jarak 6. Baru sesudah itu ia mengambil titik 2, yang menawarkan jalan ke 1 dengan panjang $5-3=2$. Itu sudah terlambat. ¦ **Dijkstra.** It takes node 1 at distance 4, and gives node 3 the distance 6. Only after that does it take node 2, which offers a path to 1 of length $5-3=2$. That is too late.
. **Yang benar.** $d(1)=2$ dan $d(3)=4$. ¦ **What is right.** $d(1)=2$ and $d(3)=4$.
}
# Bellman-Ford ¦ The Bellman-Ford algorithm
. Kalau bobot boleh negatif, muncul sebuah kemungkinan yang baru: sebuah **lingkaran negatif**, yang jumlah bobotnya di bawah 0. Setiap putaran di lingkaran itu membuat jalannya lebih pendek, jadi jalan yang terpendek tidak ada. ¦ If weights may be negative, a new possibility appears: a **negative loop**, whose weights add up to less than 0. Every round of that loop makes the path shorter, so there is no shortest path.
{! (Bellman-Ford) Longgarkan semua sisi $n-1$ kali. Kalau dari $s$ tidak ada lingkaran negatif yang bisa dicapai, semua jarak benar. Kalau ada, putaran ke-$n$ masih memperbaiki sesuatu. ¦ (Bellman-Ford) Relax all edges $n-1$ times. If no negative loop can be reached from $s$, all distances are right. If one can, round $n$ still improves something.
. **Asumsi:** bobotnya bilangan apa pun, dan grafnya punya $n$ titik. ¦ **Assumption:** the weights are any numbers, and the graph has $n$ nodes.
. **Langkah 1: tanpa lingkaran negatif.** Lalu ada jalan terpendek yang tidak mengulang titik, jadi dengan paling banyak $n-1$ sisi. Sesudah putaran ke-$k$, $k$ sisi pertama jalan itu sudah dilonggarkan dalam urutan yang benar. Jadi titik ke-$k$ di jalan itu punya jarak yang benar. ¦ **Step 1: without a negative loop.** Then some shortest path repeats no node, so it has at most $n-1$ edges. After round $k$ the first $k$ edges of that path have been relaxed in the right order. So the $k$-th node on that path has its true distance.
. **Langkah 2: sebaliknya.** Andaikan putaran ke-$n$ tidak memperbaiki apa pun, jadi $d(v)\le d(u)+w(u,v)$ untuk setiap sisi. Jumlahkan ini di sepanjang sebuah lingkaran yang bisa dicapai. Semua $d$ saling menghapus, dan tersisa $0\le\sum w$. Jadi lingkaran itu tidak negatif. $\blacksquare$ ¦ **Step 2: conversely.** Suppose round $n$ improves nothing, so $d(v)\le d(u)+w(u,v)$ for every edge. Add this along any loop that can be reached. All the $d$ cancel, and $0\le\sum w$ is left. So that loop is not negative. $\blacksquare$
. **Batas berlakunya:** dengan $O(nm)$ langkah cara ini jauh lebih lambat daripada Dijkstra. Pakailah hanya kalau bobot negatif memang mungkin. ¦ **Where it stops:** with $O(nm)$ steps this method is much slower than Dijkstra. Use it only if negative weights are really possible.
}
{= Ini kurs hari ini, yaitu nilai tukar uang: 1 USD memberi 0.9 EUR, 1 EUR memberi 160 JPY, dan 1 JPY memberi 0.007 USD. Bagaimana Bellman-Ford menemukan bahwa menukar berputar memberi untung? ¦ Today’s exchange rates: 1 USD gives 0.9 EUR, 1 EUR gives 160 JPY, and 1 JPY gives 0.007 USD. How does Bellman-Ford find that exchanging in a circle makes money?
. **Ubah hasil kali menjadi jumlah.** Beri setiap sisi bobot $-\ln r$, dengan $r$ kursnya. Lalu jumlah bobot di sebuah jalan adalah $-\ln$ dari hasil kali kursnya. ¦ **Turn products into sums.** Give every edge the weight $-\ln r$, with $r$ the exchange rate. Then the sum of the weights along a path is $-\ln$ of the product of the rates.
. **Hitung.** $0.9\cdot160\cdot0.007=1.008$, jadi jumlahnya $-\ln1.008=-0.00797$. Untung sama artinya dengan lingkaran negatif, dan putaran ke-$n$ menemukannya. ¦ **Compute.** $0.9\cdot160\cdot0.007=1.008$, so the sum is $-\ln1.008=-0.00797$. A profit is the same as a negative loop, and round $n$ detects it.
}
# Jalur kritis dan A* ¦ Critical paths and A*
. Di graf tanpa lingkaran cukup satu putaran menurut urutan topologis. Di sana jalan yang **terpanjang** juga mudah: ganti minimum dengan maksimum. Tepat itulah yang dilakukan [analisis waktu statis](#/chips/lessons/sk-sta) dari sebuah chip. Saat tiba sinyal di keluaran sebuah gerbang adalah maksimum dari saat tiba masukannya, ditambah tunda gerbangnya. Jalan yang terpanjang disebut **jalur kritis**, dan ia menentukan kecepatan clock. (Di graf dengan lingkaran, jalan terpanjang tanpa titik yang berulang adalah masalah yang [NP-susah](#/math/lessons/ag-sulit).) ¦ In a graph without loops one round in topological order is enough. There the **longest** path is easy too: replace the minimum by the maximum. That is exactly what the [static timing analysis](#/chips/lessons/sk-sta) of a chip does. The arrival time at the output of a gate is the maximum of the arrival times of its inputs, plus the delay of the gate. The longest path is called the **critical path**, and it determines the clock speed. (In a graph with loops, the longest path without repeated nodes is an [NP-hard](#/math/lessons/ag-sulit) problem.)
. Sebuah router mencari jalan untuk setiap kabel di sebuah kisi dengan jutaan kotak. Dijkstra menyebar ke semua arah, juga menjauh dari sasarannya. Bisakah kita memberi tahu ke arah mana sasarannya, tanpa kehilangan jaminannya? ¦ A router looks for a path for every wire in a grid of millions of cells. Dijkstra spreads in all directions, also away from the goal. Can we tell it in which direction the goal lies, without losing the guarantee?
: A* ¦ A* (A star) :: Dijkstra yang mengambil titik dengan $d(v)+h(v)$ yang terkecil. $h(v)$ adalah sebuah tebakan untuk jarak yang tersisa dari $v$ ke sasaran. ¦ Dijkstra that takes the node with the smallest $d(v)+h(v)$. $h(v)$ is a guess of the remaining distance from $v$ to the goal.
: Tebakan yang konsisten ¦ Consistent guess :: $h(u)\le w(u,v)+h(v)$ untuk setiap sisi, dan $h=0$ di sasaran. Jadi tebakannya tidak pernah turun lebih cepat daripada jarak yang ditempuh. ¦ $h(u)\le w(u,v)+h(v)$ for every edge, and $h=0$ at the goal. So the guess never falls faster than the distance travelled.
{! (A* tetap benar) Kalau tebakannya **konsisten**, A* menemukan jalan terpendek ke sasaran $g$, dan hanya mengambil titik dengan $\delta(v)+h(v)\le\delta(g)$. ¦ (A* stays right) If the guess is **consistent**, A* finds a shortest path to the goal $g$, and only takes nodes with $\delta(v)+h(v)\le\delta(g)$.
. **Asumsi:** semua bobot $w\ge0$. $\delta(v)$ adalah jarak yang sebenarnya dari $s$ ke $v$. ¦ **Assumption:** all weights $w\ge0$. $\delta(v)$ is the true distance from $s$ to $v$.
. **Langkah 1: geser bobotnya.** Ambil $w'(u,v)=w(u,v)-h(u)+h(v)$. Karena konsisten, $w'\ge0$. Di sepanjang sebuah jalan dari $s$ ke $v$ suku-suku $h$ saling menghapus, jadi panjangnya berubah sebesar $h(v)-h(s)$. Itu sama untuk **semua** jalan ke $v$, jadi jalan yang terpendek tetap yang terpendek. ¦ **Step 1: shift the weights.** Take $w'(u,v)=w(u,v)-h(u)+h(v)$. By consistency $w'\ge0$. Along a path from $s$ to $v$ the terms $h$ cancel, so its length changes by $h(v)-h(s)$. That is the same for **all** paths to $v$, so the shortest path stays the shortest.
. **Langkah 2: A* adalah Dijkstra dengan $w'$.** Dijkstra dengan bobot itu mengurutkan titik menurut $d(v)+h(v)-h(s)$. Itu urutan yang sama dengan A*, jadi A* benar. ¦ **Step 2: A* is Dijkstra with $w'$.** Dijkstra with those weights orders the nodes by $d(v)+h(v)-h(s)$. That is the same order as A*, so A* is right.
. **Langkah 3: titik mana yang diambil?** Titik diambil menurut nilai $\delta+h$ yang naik, sampai sasaran diambil. Di sana $h=0$, jadi nilainya $\delta(g)$. $\blacksquare$ ¦ **Step 3: which nodes are taken?** Nodes are taken in rising order of $\delta+h$, until the goal is taken. There $h=0$, so its value is $\delta(g)$. $\blacksquare$
. **Batas berlakunya:** tebakan yang terlalu besar bisa memberi jalan yang bukan terpendek. Dengan $h=0$ di mana-mana A* menjadi Dijkstra lagi. ¦ **Where it stops:** a guess that is too large can give a path that is not the shortest. With $h=0$ everywhere, A* becomes Dijkstra again.
}
. Program ini memeriksa contoh dengan bobot negatif di atas, dan mencari jalan di kisi dengan 0%, 20%, dan 35% kotak yang tertutup, dengan dan tanpa tebakan. ¦ This program checks the example with a negative weight above, and finds paths in a grid with 0%, 20% and 35% of the cells blocked, with and without a guess.
$ jalur.py
> jalur
. Panjang jalannya selalu sama. Tebakannya di sini **jarak Manhattan** $|\Delta x|+|\Delta y|$, banyaknya langkah mendatar dan tegak ke sasaran. Tanpa halangan ia mengunjungi 200 kotak, bukan 2575. Semakin banyak halangan, semakin sedikit tebakan itu menolong. ¦ The length of the path is always the same. The guess here is the **Manhattan distance** $|\Delta x|+|\Delta y|$, the number of horizontal and vertical steps to the goal. Without obstacles it visits 200 cells, not 2575. The more obstacles there are, the less the guess helps.
& ag-duga Kotak yang diambil di kisi kosong tanpa batas, sasaran di jarak $L$ pada satu garis dan sasaran di diagonal. Penggeser: tebakan dikali $\alpha$. ¦ Cells taken in an empty endless grid, with the goal at distance $L$ along a line and along the diagonal. Slider: the guess multiplied by $\alpha$.
# Ringkasan ¦ Summary
| Lambang atau cara ¦ Symbol or method | Artinya ¦ Meaning |
| $w(u,v)$ | Bobot sisi $u\to v$ ¦ Weight of the edge $u\to v$ |
| $d(v)\to\min(d(v),d(u)+w)$ | Melonggarkan sebuah sisi ¦ Relaxing an edge |
| Dijkstra ¦ Dijkstra’s algorithm | Terdekat dulu, butuh $w\ge0$ ¦ Nearest first, needs $w\ge0$ |
| Bellman-Ford ¦ The Bellman-Ford algorithm | Semua sisi $n-1$ kali, menemukan lingkaran negatif ¦ All edges $n-1$ times, detects negative loops |
| A* ¦ The A* algorithm | Dijkstra dengan tebakan yang konsisten ¦ Dijkstra with a consistent guess |
| Jalur kritis ¦ Critical path | Jalan terpanjang di graf tanpa lingkaran ¦ Longest path in a graph without loops |
# Tantangan ¦ Challenges
{ **Jalan yang paling lebar.** Setiap sisi $u\to v$ punya kapasitas $c(u,v)$, misalnya berapa truk yang bisa lewat. Kapasitas sebuah jalan adalah kapasitas sisinya yang **terkecil**. Cari jalan dari $s$ ke $t$ dengan kapasitas yang terbesar. ¦ **The widest path.** Every edge $u\to v$ has a capacity $c(u,v)$, such as how many lorries can pass. The capacity of a path is that of its **smallest** edge. Find the path from $s$ to $t$ with the largest capacity.
. **Ubah Dijkstra.** Sebut $b(v)$ kapasitas terbaik ke $v$ yang sudah ditemukan. Melonggarkan sekarang berarti: ganti $b(v)$ dengan $\min(b(u),c(u,v))$ kalau itu lebih besar. Ambil selalu titik dengan $b$ yang terbesar. ¦ **Change Dijkstra.** Call $b(v)$ the best capacity to $v$ found so far. Relaxing now means: replace $b(v)$ by $\min(b(u),c(u,v))$ if that is larger. Always take the node with the largest $b$.
. **Mengapa itu benar?** Dari "$w\ge0$" bukti Dijkstra hanya memakai bahwa memperpanjang sebuah jalan tidak pernah membuatnya lebih baik. Itu juga benar di sini. $\blacksquare$ ¦ **Why is it right?** From "$w\ge0$" the proof of Dijkstra only used that extending a path never makes it better. That is true here as well. $\blacksquare$
}
{ **Berapa jalan yang terpendek?** Semua bobot positif. Hitung untuk setiap titik berapa jalan terpendek yang ada dari $s$. Berapa banyaknya dari pojok ke pojok di sebuah kisi dengan $8\times8$ titik, jadi 7 langkah di setiap arah? ¦ **How many shortest paths?** All weights are positive. Count for every node how many shortest paths lead to it from $s$. How many are there from corner to corner of a grid of $8\times8$ nodes, so 7 steps in each direction?
. **Simpan hanya sisi yang berguna.** Sesudah Dijkstra, ambil sisi-sisi dengan $d(u)+w(u,v)=d(v)$. Karena $d$ naik di setiap sisi itu, mereka membentuk graf tanpa lingkaran. Sebut $N(v)$ banyaknya jalan terpendek. Menurut urutan $d$ yang naik, $N(v)$ adalah jumlah $N(u)$ dari semua sisi seperti itu yang masuk ke $v$. ¦ **Keep only the useful edges.** After Dijkstra, take the edges with $d(u)+w(u,v)=d(v)$. As $d$ rises along each of them, they form a graph without loops. Call $N(v)$ the number of shortest paths. In rising order of $d$, $N(v)$ is the sum of $N(u)$ over all such edges into $v$.
. **Di kisi.** Dari 14 langkah kita memilih 7 yang mendatar: $\binom{14}7=3432$. Router punya sebanyak itu pilihan yang sama pendek, dan memakainya untuk menghindari kemacetan. $\blacksquare$ ¦ **In the grid.** Of 14 steps we choose the 7 horizontal ones: $\binom{14}7=3432$. A router has that many equally short choices, and uses them to avoid congestion. $\blacksquare$
}
{ **Belokan yang mahal.** Di sebuah chip kabel mendatar dan kabel tegak ada di lapisan yang berbeda. Setiap belokan membutuhkan sebuah via, sambungan di antara kedua lapisan, yang berharga seperti 3 langkah. Bagaimana kita memasukkan ini tanpa algoritma yang baru? Berapa titik yang dibutuhkan untuk sebuah kisi $k\times k$? ¦ **Expensive turns.** In a chip the horizontal and the vertical wires are on different layers. Every turn needs a via, a connection between the two layers, which costs as much as 3 steps. How do we include this without a new algorithm? How many nodes are needed for a $k\times k$ grid?
. **Perluas keadaannya.** Biaya sebuah belokan bergantung pada arah dari mana kita datang. Jadi arah itu harus menjadi bagian dari titiknya: $(x,y,\text{arah})$, dengan arah mendatar atau tegak. Sebuah sisi dengan bobot 3 menghubungkan kedua titik di tempat yang sama. Itu $2k^2$ titik. ¦ **Extend the state.** The cost of a turn depends on the direction from which we come. So that direction must be part of the node: a place $(x,y)$ together with horizontal or vertical. An edge of weight 3 joins the two nodes at the same place. That gives $2k^2$ nodes.
. **Itu juga gambaran yang sebenarnya:** dua lapisan logam, masing-masing dengan satu arah, dan via di antaranya. $\blacksquare$ ¦ **It is also the real picture:** two metal layers, each with one direction, and vias between them. $\blacksquare$
}
? Mengapa Dijkstra bisa salah kalau ada bobot negatif? ¦ Why can Dijkstra be wrong if there are negative weights?
+ Jalan yang sekarang lebih panjang nanti masih bisa menjadi lebih pendek ¦ A path that is longer now can still become shorter later
- Sebuah heap tidak bisa menyimpan bilangan negatif ¦ A heap cannot store negative numbers
- Jaraknya menjadi pecahan ¦ The distances become fractions
- Algoritmanya menjadi terlalu lambat ¦ The algorithm becomes too slow
^ Karena itu sebuah titik bisa diambil terlalu cepat. ¦ That is why a node can be taken too early.
? Di Bellman-Ford putaran ke-$n$ masih memperbaiki sebuah jarak. Apa artinya? ¦ In Bellman-Ford round $n$ still improves a distance. What does that mean?
+ Ada lingkaran negatif yang bisa dicapai dari $s$ ¦ There is a negative loop that can be reached from $s$
- Dibutuhkan satu putaran lagi ¦ One more round is needed
- Grafnya tidak terhubung ¦ The graph is not connected
- Semua bobotnya positif ¦ All weights are positive
^ Tanpa lingkaran negatif semua jarak sudah benar sesudah $n-1$ putaran. ¦ Without a negative loop all distances are right after $n-1$ rounds.
? Bagaimana saat tiba di keluaran sebuah gerbang dihitung dalam analisis waktu statis untuk setup? ¦ How is the arrival time at the output of a gate computed in static timing analysis for setup?
+ Maksimum dari saat tiba masukannya, ditambah tunda gerbangnya ¦ The maximum of the arrival times of its inputs, plus the delay of the gate
- Minimum dari saat tiba masukannya, ditambah tunda gerbangnya ¦ The minimum of the arrival times of its inputs, plus the delay of the gate
- Jumlah dari semua saat tiba masukannya ¦ The sum of all arrival times of its inputs
- Banyaknya gerbang di depannya ¦ The number of gates before it
^ Keluarannya baru pasti kalau masukan yang terakhir sudah tiba. Untuk hold yang dipakai adalah minimumnya. ¦ The output is settled only after the last input has arrived. For hold the minimum is used.
? Di sebuah kisi kita bisa bergerak ke empat arah, dengan harga 1 per langkah. Tebakan $h$ mana yang konsisten dan paling kuat? ¦ In a grid we can move in four directions, at a cost of 1 per step. Which guess $h$ is consistent and strongest?
+ $|\Delta x|+|\Delta y|$
- $\sqrt{\Delta x^2+\Delta y^2}$
- $2(|\Delta x|+|\Delta y|)$
- 0
^ Yang ketiga terlalu besar, jadi tidak konsisten. Yang kedua dan keempat konsisten, tetapi lebih kecil. ¦ The third is too large, so not consistent. The second and fourth are consistent, but smaller.
? Kita membutuhkan jarak di antara **semua** pasangan titik di graf tanpa bobot, dengan $n$ titik dan $m$ sisi. Cara mana yang baik? ¦ We need the distances between **all** pairs of nodes in an unweighted graph with $n$ nodes and $m$ edges. Which way is good?
+ BFS dari setiap titik, dengan $O(n(n+m))$ langkah ¦ BFS from every node, with $O(n(n+m))$ steps
- Bellman-Ford dari setiap titik, dengan $O(n^2m)$ langkah ¦ Bellman-Ford from every node, with $O(n^2m)$ steps
- Satu DFS dari satu titik ¦ One DFS from one node
- Sebuah urutan topologis ¦ A topological order
^ Kalau setiap sisi berharga sama, BFS sudah memberi jarak terpendek. ¦ If every edge costs the same, BFS already gives shortest distances.
? Seseorang menambahkan 10 ke semua bobot supaya tidak ada lagi yang negatif, dan lalu memakai Dijkstra. Apa yang salah? ¦ Someone adds 10 to all weights so that none is negative any more, and then uses Dijkstra. What is wrong?
+ Jalan dengan lebih banyak sisi bertambah lebih banyak ¦ Paths with more edges grow by more
- Tidak ada yang salah ¦ Nothing is wrong
- Semua jarak hanya bergeser 10 ¦ All distances just shift by 10
- Heapnya menjadi terlalu besar ¦ The heap becomes too large
^ Pergeseran yang aman memakai selisih potensial, seperti $w-h(u)+h(v)$ di bukti untuk A*. ¦ A safe shift uses a difference of potentials, like $w-h(u)+h(v)$ in the proof for A*.
`),

lesson('ag-selisih', 'ag-jaringan', 'Semua pasangan dan kendala selisih ¦ All pairs and difference constraints', 'Bab ini menjelaskan cara menghitung semua jarak sekaligus, dan bagaimana sebuah sistem pertidaksamaan diselesaikan dengan jalur terpendek, misalnya untuk mempercepat clock sebuah chip. ¦ This chapter explains how to compute all distances at once, and how a system of inequalities is solved with shortest paths, for instance to speed up the clock of a chip.', String.raw`
. Di sebuah chip sinyal clock tidak harus tiba di semua register pada saat yang sama. Seorang perancang bisa menundanya dengan sengaja di beberapa register, supaya jalur yang lambat mendapat lebih banyak waktu. Berapa saat tiba yang terbaik? Syaratnya adalah banyak pertidaksamaan seperti $s_u-s_v\le T-900$. Itu terlihat seperti masalah optimasi yang sulit. Di bab ini kita melihat bahwa itu sebuah masalah [jalur terpendek](#/math/lessons/ag-jalur). ¦ In a chip the clock signal does not have to reach all registers at the same moment. A designer can delay it on purpose at some registers, to give slow paths more time. Which arrival times are best? The conditions are many inequalities like $s_u-s_v\le T-900$. That looks like a hard optimisation problem. In this chapter we see that it is a [shortest path](#/math/lessons/ag-jalur) problem.
# Semua pasangan ¦ All pairs
. Dijkstra memberi jarak dari **satu** titik awal. Kadang kita membutuhkan jarak di antara semua pasangan titik. Ada sebuah algoritma yang pendek untuk itu, dengan tiga loop yang bersarang. $D_{ij}$ adalah jarak terbaik dari $i$ ke $j$ yang sudah ditemukan. ¦ Dijkstra gives the distances from **one** start. Sometimes we need the distances between all pairs of nodes. There is a short algorithm for that, with three nested loops. $D_{ij}$ is the best distance from $i$ to $j$ found so far.
{! (Floyd-Warshall) Mulai dengan $D_{ij}=w(i,j)$ dan $D_{ii}=0$. Untuk $k=1..n$: $D_{ij}\leftarrow\min(D_{ij},D_{ik}+D_{kj})$ untuk semua $i,j$. Hasilnya semua jarak terpendek, dalam $n^3$ langkah. ¦ (Floyd-Warshall) Start with $D_{ij}=w(i,j)$ and $D_{ii}=0$. For $k=1..n$: $D_{ij}\leftarrow\min(D_{ij},D_{ik}+D_{kj})$ for all $i,j$. The result is all shortest distances, in $n^3$ steps.
. **Asumsi:** tidak ada lingkaran negatif. $w(i,j)=\infty$ kalau tidak ada sisi dari $i$ ke $j$. ¦ **Assumption:** there is no negative loop. $w(i,j)=\infty$ if there is no edge from $i$ to $j$.
. **Langkah 1: invariannya.** Sesudah putaran $k$, $D_{ij}$ adalah panjang jalan terpendek yang titik antaranya hanya dari $1,\dots,k$. ¦ **Step 1: the invariant.** After round $k$, $D_{ij}$ is the length of the shortest path whose intermediate nodes are only from $1,\dots,k$.
. **Langkah 2: satu putaran.** Jalan terpendek seperti itu tidak melewati $k$, atau melewatinya tepat sekali. Di kasus kedua potonglah di $k$. Kedua bagian hanya memakai titik antara $1,\dots,k-1$, jadi panjangnya $D_{ik}+D_{kj}$. ¦ **Step 2: one round.** Such a shortest path does not pass $k$, or passes it exactly once. In the second case cut it at $k$. Both parts only use intermediate nodes $1,\dots,k-1$, so its length is $D_{ik}+D_{kj}$.
. **Langkah 3: menimpa nilai yang lama aman.** Di putaran $k$ nilai $D_{ik}$ dan $D_{kj}$ tidak berubah, karena $D_{kk}=0$. $\blacksquare$ ¦ **Step 3: overwriting the old values is safe.** In round $k$ the values $D_{ik}$ and $D_{kj}$ do not change, because $D_{kk}=0$. $\blacksquare$
. **Batas berlakunya:** $k$ harus loop yang **terluar**, karena invariannya berbicara tentang semua pasangan sekaligus. Untuk graf dengan sedikit sisi, Dijkstra dari setiap titik lebih murah. ¦ **Where it stops:** $k$ must be the **outermost** loop, because the invariant speaks about all pairs at once. For graphs with few edges, Dijkstra from every node is cheaper.
}
{= Sebuah graf punya $n=2000$ titik dan $m=8000$ sisi. Bandingkan kerja Floyd-Warshall, $n^3$, dengan Dijkstra dari setiap titik, $n\,m\log_2n$. ¦ A graph has $n=2000$ nodes and $m=8000$ edges. Compare the work of Floyd-Warshall, $n^3$, with Dijkstra from every node, $n\,m\log_2n$.
. **Hitung.** $n^3=8\cdot10^9$, dan $2000\cdot8000\cdot10.97=1.75\cdot10^8$. Dijkstra 46 kali lebih murah di sini. ¦ **Compute.** $n^3=8\cdot10^9$, and $2000\cdot8000\cdot10.97=1.75\cdot10^8$. Dijkstra is 46 times cheaper here.
. **Kalau ada bobot yang negatif,** bobotnya harus digeser dulu. Tantangan pertama di bab ini menunjukkan caranya. ¦ **If some weights are negative,** they must be shifted first. The first challenge of this chapter shows how.
}
# Kendala selisih ¦ Difference constraints
: Kendala selisih ¦ Difference constraint :: Sebuah pertidaksamaan berbentuk $x_v-x_u\le w_{uv}$, dengan $x_u$ dan $x_v$ dua bilangan yang dicari dan $w_{uv}$ sebuah bilangan yang diketahui. ¦ An inequality of the form $x_v-x_u\le w_{uv}$, with $x_u$ and $x_v$ two unknown numbers and $w_{uv}$ a known number.
. Bandingkan ini dengan sebuah sisi yang sudah dilonggarkan: $d(v)\le d(u)+w(u,v)$. Itu pertidaksamaan yang sama. Jadi kita membuat sebuah graf dengan satu titik untuk setiap bilangan yang dicari, dan sebuah sisi $u\to v$ dengan bobot $w_{uv}$ untuk setiap kendala. ¦ Compare this with an edge that has been relaxed: $d(v)\le d(u)+w(u,v)$. That is the same inequality. So we make a graph with one node for every unknown, and an edge $u\to v$ of weight $w_{uv}$ for every constraint.
{! (Kendala selisih) Sistem $x_v-x_u\le w_{uv}$ punya jawaban tepat kalau graf dengan sisi $u\to v$ berbobot $w_{uv}$ tidak punya lingkaran negatif. Jarak terpendek adalah jawabannya. ¦ (Difference constraints) A system $x_v-x_u\le w_{uv}$ has a solution exactly if the graph with edges $u\to v$ of weight $w_{uv}$ has no negative loop. Shortest distances are a solution.
. **Asumsi:** setiap kendala menyangkut selisih dari dua bilangan yang dicari. ¦ **Assumption:** every constraint is about the difference of two unknowns.
. **Langkah 1: kalau ada jawaban, tidak ada lingkaran negatif.** Jumlahkan semua kendala di sepanjang sebuah lingkaran. Di ruas kiri setiap $x$ muncul sekali dengan tanda plus dan sekali dengan tanda minus, jadi $0\le\sum w$. ¦ **Step 1: if there is a solution, there is no negative loop.** Add all constraints along a loop. On the left every $x$ appears once with a plus and once with a minus sign, so $0\le\sum w$.
. **Langkah 2: kalau tidak ada lingkaran negatif, ada jawaban.** Tambahkan sebuah titik $s$ dengan sisi berbobot 0 ke semua titik. Tidak ada sisi yang masuk ke $s$, jadi tidak ada lingkaran yang baru. Jarak terpendek $d$ dari $s$ ada, dan $d(v)\le d(u)+w_{uv}$ untuk setiap sisi. Itu tepat kendalanya, dengan $x=d$. $\blacksquare$ ¦ **Step 2: if there is no negative loop, there is a solution.** Add a node $s$ with edges of weight 0 to all nodes. No edge enters $s$, so there is no new loop. The shortest distances $d$ from $s$ exist, and $d(v)\le d(u)+w_{uv}$ for every edge. Those are exactly the constraints, with $x=d$. $\blacksquare$
. **Artinya.** [Bellman-Ford](#/math/lessons/ag-jalur) memberi sebuah jawaban, atau sebuah lingkaran negatif. Lingkaran itu sebuah bukti bahwa kendalanya bertentangan. Dan kalau semua $w$ bilangan bulat, jawabannya juga bulat. ¦ **What it means.** [Bellman-Ford](#/math/lessons/ag-jalur) gives either a solution or a negative loop. That loop is a proof that the constraints contradict each other. And if all $w$ are whole numbers, so is the solution.
. **Batas berlakunya:** sebuah kendala seperti $x_1+x_2\le4$ bukan sebuah selisih, dan tidak bisa menjadi sebuah sisi. ¦ **Where it stops:** a constraint like $x_1+x_2\le4$ is not a difference, and cannot become an edge.
}
{= Diberikan kendala $x_2-x_1\le3$, $x_3-x_2\le-2$, dan $x_1-x_3\le-2$. Adakah jawabannya? Bagaimana kalau yang terakhir menjadi $x_1-x_3\le0$? ¦ Given are the constraints $x_2-x_1\le3$, $x_3-x_2\le-2$ and $x_1-x_3\le-2$. Is there a solution? What if the last becomes $x_1-x_3\le0$?
. **Yang pertama.** Lingkaran $1\to2\to3\to1$ punya jumlah $3-2-2=-1<0$. Jadi tidak ada jawaban. ¦ **The first.** The loop $1\to2\to3\to1$ adds up to $3-2-2=-1<0$. So there is no solution.
. **Yang kedua.** Sekarang jumlahnya $3-2+0=1\ge0$, jadi ada jawaban. Mulai dari 0 untuk semua titik, dan longgarkan: $x_3\le0-2=-2$, lalu $x_1\le-2+0=-2$, lalu $x_2\le-2+3=1$, jadi $x_2$ tetap 0. ¦ **The second.** Now the sum is $3-2+0=1\ge0$, so there is a solution. Start from 0 for all nodes, and relax: $x_3\le0-2=-2$, then $x_1\le-2+0=-2$, then $x_2\le-2+3=1$, so $x_2$ stays 0.
. **Jawabannya** $(x_1,x_2,x_3)=(-2,0,-2)$, dan ketiga kendalanya dipenuhi. ¦ **The solution** is $(x_1,x_2,x_3)=(-2,0,-2)$, and all three constraints hold.
}
# Skew yang berguna ¦ Useful skew
: Skew ¦ Skew :: Selisih saat tiba clock di dua register. $s_u$ adalah saat clock tiba di register $u$, dihitung dari sebuah saat acuan. ¦ The difference between the arrival times of the clock at two registers. $s_u$ is the time at which the clock reaches register $u$, counted from a reference time.
. Lihat sebuah jalur data dari register $u$ ke register $v$. Data berangkat saat clock tiba di $u$. Tunda jalurnya paling lama $D$, dengan waktu setup sudah termasuk, dan paling singkat $d$, dengan waktu hold sudah dikurangkan. Dengan periode clock $T$ ada [dua syarat](#/chips/lessons/sk-sta). Data harus tiba **sebelum** clock berikutnya di $v$, dan data yang baru tidak boleh tiba **sebelum** clock yang sekarang selesai di $v$: ¦ Look at a data path from register $u$ to register $v$. The data leaves when the clock reaches $u$. The delay of the path is at most $D$, with the setup time included, and at least $d$, with the hold time subtracted. With the clock period $T$ there are [two conditions](#/chips/lessons/sk-sta). The data must arrive **before** the next clock at $v$, and new data must not arrive **before** the present clock at $v$ is over:
= s_u+D\le s_v+T\quad(\text{setup}),\qquad s_u+d\ge s_v\quad(\text{hold})
. Keduanya adalah kendala selisih: $s_u-s_v\le T-D$ dan $s_v-s_u\le d$. Jadi sebuah periode $T$ mungkin tepat kalau graf kendalanya tidak punya lingkaran negatif. ¦ Both are difference constraints: $s_u-s_v\le T-D$ and $s_v-s_u\le d$. So a period $T$ is possible exactly if the constraint graph has no negative loop.
{! (Batas periode) Periode terpendek dengan skew bebas adalah nilai terbesar dari $\frac{\sum D-\sum d}{a}$, atas semua lingkaran di graf kendala dengan $a\ge1$ sisi setup. ¦ (The limit on the period) The shortest period with free skew is the largest value of $\frac{\sum D-\sum d}{a}$, over all loops in the constraint graph with $a\ge1$ setup edges.
. **Asumsi:** skew boleh berapa saja, dan $d\ge0$ di setiap jalur. $\sum D$ adalah jumlah untuk sisi setup di lingkaran itu, dan $\sum d$ untuk sisi hold. ¦ **Assumption:** any skew is allowed, and $d\ge0$ on every path. $\sum D$ is the sum over the setup edges in that loop, and $\sum d$ over the hold edges.
. **Langkah 1: sisi-sisinya.** Sebuah syarat setup memberi sisi mundur $v\to u$ dengan bobot $T-D$. Sebuah syarat hold memberi sisi maju $u\to v$ dengan bobot $d$. ¦ **Step 1: the edges.** A setup condition gives a backward edge $v\to u$ of weight $T-D$. A hold condition gives a forward edge $u\to v$ of weight $d$.
. **Langkah 2: jumlah sebuah lingkaran.** Itu $aT-\sum D+\sum d$, dan harus $\ge0$. Jadi $T\ge\frac{\sum D-\sum d}a$. Lingkaran yang hanya punya sisi hold selalu $\ge0$. $\blacksquare$ ¦ **Step 2: the sum of a loop.** It is $aT-\sum D+\sum d$, and must be $\ge0$. So $T\ge\frac{\sum D-\sum d}a$. Loops with only hold edges are always $\ge0$. $\blacksquare$
. **Artinya.** Untuk lingkaran yang hanya punya sisi setup, batasnya adalah **rata-rata** tunda di sepanjang lingkaran register itu. Skew bisa meratakan tundanya, tetapi tidak bisa mengalahkan rata-ratanya. ¦ **What it means.** For a loop with only setup edges, the limit is the **average** delay around that loop of registers. Skew can level out the delays, but cannot beat the average.
. **Batas berlakunya:** alat yang nyata membatasi skew, karena clock yang ditunda dengan sengaja berubah dengan suhu dan dengan variasi pembuatan chip. ¦ **Where it stops:** real tools limit the skew, because a clock that is delayed on purpose varies with temperature and with manufacturing.
}
. Program berikut mencari periode terpendek untuk empat register, sekali dengan pencarian biner dan Bellman-Ford, dan sekali dari rumus lingkaran di atas. ¦ The following program finds the shortest period for four registers, once with binary search and Bellman-Ford, and once from the loop formula above.
$ selisih.py
> selisih
. Tanpa skew jalur yang terlambat, 950 ps, menentukan periodenya. Dengan skew yang menentukan adalah lingkaran $0\to1\to0$, dengan rata-rata $\frac{900+600}2=750$ ps. Jalur 950 ps mendapat waktu tambahan dari jalur tetangganya. ¦ Without skew the slowest path, 950 ps, decides the period. With skew the loop $0\to1\to0$ decides, with the average $\frac{900+600}2=750$ ps. The path of 950 ps borrows time from its neighbours.
& ag-skew Berapa paling cepat dua register yang saling menyambung, terhadap skewnya. Penggeser: tunda jalur kembali. ¦ How fast two registers feeding each other can run, against their skew. Slider: the delay of the path back.
# Ringkasan ¦ Summary
| Lambang atau rumus ¦ Symbol or formula | Artinya ¦ Meaning |
| $D_{ij}$ | Jarak terpendek dari $i$ ke $j$ ¦ Shortest distance from $i$ to $j$ |
| $x_v-x_u\le w$ | Sisi $u\to v$ dengan bobot $w$ ¦ Edge $u\to v$ of weight $w$ |
| Lingkaran negatif ¦ Negative loop | Bukti bahwa kendalanya bertentangan ¦ Proof that the constraints contradict |
| $s_u-s_v\le T-D$ | Syarat setup dengan skew ¦ Setup condition with skew |
| $s_v-s_u\le d$ | Syarat hold dengan skew ¦ Hold condition with skew |
# Tantangan ¦ Challenges
{ **Algoritma Johnson.** Sebuah graf dengan sedikit sisi punya beberapa bobot negatif, tetapi tidak punya lingkaran negatif. Cari jarak dari semua pasangan dalam $O(nm\log n)$ langkah. ¦ **Johnson’s algorithm.** A graph with few edges has some negative weights, but no negative loop. Find the distances of all pairs in $O(nm\log n)$ steps.
. **Cari sebuah pergeseran.** Tambahkan sebuah titik dengan sisi berbobot 0 ke semua titik, dan jalankan Bellman-Ford satu kali dari sana. Hasilnya $h(v)$, dengan $h(v)\le h(u)+w(u,v)$ untuk setiap sisi. ¦ **Find a shift.** Add a node with edges of weight 0 to all nodes, and run Bellman-Ford once from there. The result is $h(v)$, with $h(v)\le h(u)+w(u,v)$ for every edge.
. **Geser bobotnya.** $w'(u,v)=w(u,v)+h(u)-h(v)\ge0$. Semua jalan dari $u$ ke $v$ berubah sebesar konstanta yang sama, $h(u)-h(v)$. ¦ **Shift the weights.** $w'(u,v)=w(u,v)+h(u)-h(v)\ge0$. All paths from $u$ to $v$ change by the same constant, $h(u)-h(v)$.
. **Selesaikan.** Jalankan Dijkstra dari setiap titik dengan $w'$, dan hitung kembali: $\delta(u,v)=\delta'(u,v)-h(u)+h(v)$. $\blacksquare$ ¦ **Finish.** Run Dijkstra from every node with $w'$, and convert back: $\delta(u,v)=\delta'(u,v)-h(u)+h(v)$. $\blacksquare$
}
{ **Merapatkan sebuah tata letak.** Kabel $1,\dots,n$ ada dari kiri ke kanan. Untuk beberapa pasangan $i<j$ jaraknya harus paling sedikit $g_{ij}$, dan untuk beberapa pasangan paling banyak $L_{ij}$. Cari lebar terkecil dari seluruhnya, $x_n-x_1$. ¦ **Compacting a layout.** Wires $1,\dots,n$ lie from left to right. For some pairs $i<j$ the distance must be at least $g_{ij}$, and for some pairs at most $L_{ij}$. Find the smallest width of the whole, $x_n-x_1$.
. **Kendalanya.** $x_j-x_i\ge g_{ij}$ dan $x_i-x_j\ge-L_{ij}$. Buat sebuah graf dengan sisi maju $i\to j$ berbobot $g_{ij}$ dan sisi mundur $j\to i$ berbobot $-L_{ij}$. ¦ **The constraints.** $x_j-x_i\ge g_{ij}$ and $x_i-x_j\ge-L_{ij}$. Make a graph with forward edges $i\to j$ of weight $g_{ij}$ and backward edges $j\to i$ of weight $-L_{ij}$.
. **Batas bawahnya.** Jumlahkan kendala di sepanjang jalan mana pun dari 1 ke $n$. Jadi $x_n-x_1$ paling sedikit sebesar jalan yang **terpanjang** dari 1 ke $n$. Jalan terpanjang adalah jalan terpendek dengan semua tanda dibalik. ¦ **The lower bound.** Add the constraints along any path from 1 to $n$. So $x_n-x_1$ is at least the **longest** path from 1 to $n$. A longest path is a shortest path with all signs reversed.
. **Itu tercapai** kalau setiap kabel ditaruh di jarak terpanjangnya dari kabel 1. Sebuah lingkaran dengan jumlah positif berarti bahwa aturannya bertentangan. $\blacksquare$ ¦ **It is reached** if every wire is put at its longest distance from wire 1. A loop with a positive sum means that the rules contradict each other. $\blacksquare$
}
{ **Pangkat dengan minimum dan jumlah.** Definisikan sebuah hasil kali matriks yang baru, $(A\otimes B)_{ij}=\min_k(A_{ik}+B_{kj})$. $W$ adalah matriks bobot dengan $W_{ii}=0$. Tunjukkan bahwa pangkat ke-$k$ dari $W$ dengan hasil kali ini memberi jarak dengan paling banyak $k$ sisi. Berapa hasil kali yang dibutuhkan untuk semua jarak dengan $n=1000$? ¦ **Powers with minimum and sum.** Define a new matrix product, $(A\otimes B)_{ij}=\min_k(A_{ik}+B_{kj})$. $W$ is the matrix of weights with $W_{ii}=0$. Show that the $k$-th power of $W$ under this product gives the distances with at most $k$ edges. How many products are needed for all distances with $n=1000$?
. **Induksi.** Sebuah jalan dengan paling banyak $k+l$ sisi bisa dipotong menjadi satu dengan paling banyak $k$ dan satu dengan paling banyak $l$ sisi. Minimum untuk semua titik potong adalah tepat hasil kali itu. ¦ **Induction.** A path with at most $k+l$ edges can be cut into one with at most $k$ and one with at most $l$ edges. The minimum over all cutting points is exactly that product.
. **Kuadratkan berulang kali.** Hasil kali ini asosiatif, seperti hasil kali [matriks biasa](#/math/lessons/la-markov). Jadi kita boleh mengkuadratkan. Sesudah 10 kali didapat pangkat ke-1024, dan 999 sisi sudah cukup. ¦ **Square again and again.** This product is associative, like that of [ordinary matrices](#/math/lessons/la-markov). So we may square. After 10 times we have the 1024th power, and 999 edges are enough.
. **Artinya.** Setiap hasil kali butuh $n^3$ langkah, dan bisa dikerjakan secara paralel di sebuah [larik sistolik](#/chips/lessons/al-saraf). $\blacksquare$ ¦ **What it means.** Every product takes $n^3$ steps, and can be done in parallel on a [systolic array](#/chips/lessons/al-saraf). $\blacksquare$
}
? Mengapa $k$ harus menjadi loop yang terluar di Floyd-Warshall? ¦ Why must $k$ be the outermost loop in Floyd-Warshall?
+ Invariannya berbicara tentang titik antara $1,\dots,k$ untuk semua pasangan sekaligus ¦ The invariant speaks about the intermediate nodes $1,\dots,k$ for all pairs at once
- Supaya cache dipakai dengan lebih baik ¦ So that the cache is used better
- Supaya algoritmanya bisa berhenti lebih awal ¦ So that the algorithm can stop earlier
- Urutan ketiga loop itu tidak penting ¦ The order of the three loops does not matter
^ Di putaran $k$ nilai $D_{ik}$ dan $D_{kj}$ harus sudah lengkap untuk titik antara $1,\dots,k-1$. ¦ In round $k$ the values $D_{ik}$ and $D_{kj}$ must already be complete for the intermediate nodes $1,\dots,k-1$.
? Bagaimana sebuah lingkaran negatif terlihat sesudah Floyd-Warshall? ¦ How can a negative loop be seen after Floyd-Warshall?
+ Ada $i$ dengan $D_{ii}<0$ ¦ There is an $i$ with $D_{ii}<0$
- Ada $i\ne j$ dengan $D_{ij}<0$ ¦ There are $i\ne j$ with $D_{ij}<0$
- Matriks $D$ tidak simetris ¦ The matrix $D$ is not symmetric
- Itu tidak bisa dilihat ¦ It cannot be seen
^ Ada jalan dari $i$ kembali ke $i$ yang lebih pendek daripada diam di tempat. ¦ There is a path from $i$ back to $i$ that is shorter than staying in place.
? Tiga register membentuk sebuah lingkaran, dengan tunda setup 300, 500, dan 700 ps. Berapa batas bawah untuk periode clock kalau skew boleh dipakai? ¦ Three registers form a loop, with setup delays of 300, 500 and 700 ps. What is the lower bound on the clock period if skew may be used?
+ 500 ps
- 700 ps
- 300 ps
- 1500 ps
^ Batasnya rata-rata tunda di lingkaran itu. Syarat hold masih bisa menaikkannya. ¦ The limit is the average delay in that loop. The hold conditions may still raise it.
? Kendala $x_a-x_b\le5$ menjadi sisi yang mana di graf kendala? ¦ Which edge of the constraint graph does the constraint $x_a-x_b\le5$ become?
+ $b\to a$ dengan bobot 5 ¦ $b\to a$ with weight 5
- $a\to b$ dengan bobot 5 ¦ $a\to b$ with weight 5
- $a\to b$ dengan bobot $-5$ ¦ $a\to b$ with weight $-5$
- $b\to a$ dengan bobot $-5$ ¦ $b\to a$ with weight $-5$
^ $x_a\le x_b+5$ bisa dibaca sebagai "sampai di $a$ lewat $b$ dengan biaya 5". ¦ $x_a\le x_b+5$ can be read as "reach $a$ through $b$ at a cost of 5".
? Semua bilangan di sebuah jawaban dari sistem kendala selisih ditambah 7. Apa yang terjadi? ¦ All numbers in a solution of a system of difference constraints are raised by 7. What happens?
+ Hasilnya tetap sebuah jawaban ¦ The result is still a solution
- Semua kendala dilanggar ¦ All constraints are violated
- Hasilnya hanya sah kalau semua $w\ge0$ ¦ The result is valid only if all $w\ge0$
- Periode clocknya bertambah 7 ¦ The clock period grows by 7
^ Hanya selisihnya yang penting. Sebuah chip tidak bergantung pada kapan saat nol dipilih. ¦ Only the differences matter. A chip does not depend on when time zero was chosen.
? Bisakah kendala $x_1+x_2\le4$ langsung dimasukkan ke sistem seperti ini? ¦ Can the constraint $x_1+x_2\le4$ be entered directly into a system like this?
+ Tidak, karena itu sebuah jumlah dan bukan selisih ¦ No, because it is a sum and not a difference
- Ya, sebagai sebuah sisi dengan bobot 4 ¦ Yes, as an edge of weight 4
- Ya, sebagai sebuah sisi dengan bobot $-4$ ¦ Yes, as an edge of weight $-4$
- Ya, sebagai dua sisi dengan bobot 2 ¦ Yes, as two edges of weight 2
^ Di sepanjang sebuah lingkaran bilangan-bilangan yang dicari tidak akan saling menghapus. ¦ Along a loop the unknowns would not cancel.
`),


lesson('ag-dp', 'ag-jaringan', 'Pemrograman dinamis ¦ Dynamic programming', 'Lima pertanyaan untuk merancangnya, bukti dengan potong dan tempel, dan jawaban hampir terbaik dengan galat yang kamu pilih sendiri. ¦ Five questions for designing one, the cut-and-paste proof, and nearly best answers with an error you choose yourself.', String.raw`
. Kamu sudah melihatnya di [Viterbi](#/signals/lessons/kd-viterbi) dan di [larik bagian terbesar](#/math/lessons/py-cari). Pemrograman dinamis adalah jalur terpendek di graf **subsoal**, yang nggak punya lingkaran. Merancangnya selalu lima pertanyaan yang sama. ¦ You have seen it in [Viterbi](#/signals/lessons/kd-viterbi) and in [the largest run](#/math/lessons/py-cari). Dynamic programming is a shortest path in the graph of **subproblems**, which has no loops. Designing one always means the same five questions.
| Pertanyaan ¦ Question | Untuk jarak edit $a$, $b$ ¦ For the edit distance of $a$, $b$
| 1. Subsoalnya apa, berapa banyak? ¦ 1. Which subproblems, how many? | awalan $a[1..i]$ dan $b[1..j]$: $(m+1)(n+1)$ ¦ prefixes $a[1..i]$ and $b[1..j]$: $(m+1)(n+1)$
| 2. Apa yang ditebak? ¦ 2. What do you guess? | nasib huruf terakhir ¦ the fate of the last letter
| 3. Rekurensinya? ¦ 3. The recurrence? | minimum dari 3 pilihan ¦ a minimum of 3 choices
| 4. Urutannya? ¦ 4. The order? | $i$ naik, $j$ naik ¦ $i$ rising, $j$ rising
| 5. Jawabannya di mana? ¦ 5. Where is the answer? | $D(m,n)$, dan jalan mundurnya ¦ $D(m,n)$, and the way back
. Kerjanya: banyaknya subsoal kali banyaknya tebakan. ¦ The work: number of subproblems times number of guesses.
# Menyejajarkan ¦ Lining up
{! (Jarak edit) Misal $D(i,j)$ paling sedikit sisipan, hapusan, dan gantian untuk mengubah $a[1..i]$ jadi $b[1..j]$. Maka ¦ (Edit distance) Let $D(i,j)$ be the fewest insertions, deletions and replacements that turn $a[1..i]$ into $b[1..j]$. Then
= D(i,j)=\min\bigl(D(i-1,j-1)+[a_i\ne b_j],\;D(i-1,j)+1,\;D(i,j-1)+1\bigr)
. **Asumsi:** tiap perubahan berharga 1, dan urutan hurufnya tetap. ¦ **Assumptions:** each change costs 1, and the letters keep their order.
. Tiap perubahan bisa ditulis sebagai dua baris yang disejajarkan, seperti di keluaran program. Kolom terakhirnya cuma salah satu dari tiga: huruf lawan huruf, huruf lawan kosong, kosong lawan huruf. ¦ Every change can be written as two aligned rows, as in the program's output. Its last column is one of three: letter against letter, letter against gap, gap against letter.
. **Potong dan tempel:** buang kolom itu. Sisanya menyejajarkan awalan yang lebih pendek, dan harus yang terbaik: kalau ada yang lebih murah, tempelkan, dan seluruhnya jadi lebih murah. Jadi $D(i,j)$ adalah salah satu dari ketiganya, dan ketiganya bisa dicapai ✓. $\blacksquare$ ¦ **Cut and paste:** remove that column. The rest aligns shorter prefixes, and must be the best: if something cheaper existed, paste it in, and the whole gets cheaper. So $D(i,j)$ is one of the three, and all three can be reached ✓. $\blacksquare$
. **Batas berlakunya:** potong dan tempel butuh bagian yang **bebas** satu sama lain. Jalan **terpanjang** tanpa titik berulang nggak begitu: kedua potongannya bisa memakai titik yang sama. ¦ **Where it stops:** cut and paste needs parts that are **independent**. The **longest** path without repeated nodes is not like that: its two pieces may use the same node.
}
$ jajar.py
> jajar
{= Mencocokkan bacaan DNA 150 huruf ke potongan 150 huruf, dengan paling banyak 8 perubahan. Berapa sel yang perlu dihitung? ¦ Matching a DNA read of 150 letters to a piece of 150 letters, with at most 8 changes. How many cells need computing?
. Penuh: $151\cdot151=22\,801$. Tapi tiap langkah keluar dari diagonal berharga 1, jadi cukup pita $|i-j|\le8$. ¦ All: $151\cdot151=22\,801$. But each step away from the diagonal costs 1, so the band $|i-j|\le8$ is enough.
. $151\cdot17-2\cdot(1+\dots+8)=2567-72=2495$ sel: sembilan kali lebih sedikit. ¦ $151\cdot17-2\cdot(1+\dots+8)=2567-72=2495$ cells: nine times fewer.
. Sel di antidiagonal yang sama nggak saling bergantung. Dengan 17 unit di perangkat keras, satu antidiagonal selesai per clock. ¦ Cells on the same antidiagonal do not depend on each other. With 17 units in hardware, one antidiagonal finishes per clock.
}
# Ransel, tepat dan hampir tepat ¦ The knapsack, exact and nearly
. Pilih barang dengan nilai $v_i$ dan berat $w_i$, total berat paling banyak $W$, nilai sebesar mungkin. $K(i,r)=\max(K(i-1,r),\,K(i-1,r-w_i)+v_i)$ butuh $nW$ langkah. Cepat? $W$ ditulis dengan $\log_2W$ bit, jadi itu **eksponensial** dalam panjang masukannya: "polinom semu". ¦ Pick items of value $v_i$ and weight $w_i$, total weight at most $W$, value as large as possible. $K(i,r)=\max(K(i-1,r),\,K(i-1,r-w_i)+v_i)$ takes $nW$ steps. Fast? $W$ is written with $\log_2W$ bits, so this is **exponential** in the length of the input: "pseudo-polynomial".
{! (Hampir terbaik) Untuk $\varepsilon$ mana pun ada cara dengan $O(\frac{n^3}\varepsilon)$ langkah yang nilainya paling sedikit $(1-\varepsilon)$ kali yang terbaik. ¦ (Nearly the best) For any $\varepsilon$ there is a method of $O(\frac{n^3}\varepsilon)$ steps whose value is at least $(1-\varepsilon)$ times the best.
. **Asumsi:** tiap barang muat sendiri; $V$ nilai terbesar. ¦ **Assumption:** each item fits on its own; $V$ is the largest value.
. Bulatkan: $v_i'=\lfloor v_i/k\rfloor$ dengan $k=\frac{\varepsilon V}n$. Hitung $L(t)$ = berat paling kecil dengan nilai bulat tepat $t$. $t\le n\cdot\frac Vk=\frac{n^2}\varepsilon$, dan ada $n$ barang ✓. ¦ Round: $v_i'=\lfloor v_i/k\rfloor$ with $k=\frac{\varepsilon V}n$. Compute $L(t)$ = the least weight with rounded value exactly $t$. $t\le n\cdot\frac Vk=\frac{n^2}\varepsilon$, and there are $n$ items ✓.
. Misal $O$ pilihan terbaik dan $S$ pilihan kita. Tiap barang kehilangan kurang dari $k$: ¦ Let $O$ be the best choice and $S$ ours. Each item loses less than $k$:
= v(S)\ge k\,v'(S)\ge k\,v'(O)\ge v(O)-nk=v(O)-\varepsilon V\ge(1-\varepsilon)\,v(O)
. karena $v(O)\ge V$. $\blacksquare$ ¦ since $v(O)\ge V$. $\blacksquare$
. **Batas berlakunya:** ini ransel. Untuk banyak soal susah lain, pendekatan sebaik ini terbukti mustahil kecuali P = NP. ¦ **Where it stops:** this is the knapsack. For many other hard problems an approximation this good is provably impossible unless P = NP.
}
{= Kenapa program menulis 99.4% padahal cuma dijanjikan 50%? ¦ Why does the program say 99.4% when only 50% is promised?
. Buktinya menghitung kerugian terburuk: tiap barang kehilangan hampir $k$. Nyatanya rata-rata $\frac k2$, dan kerugian yang serupa di semua pilihan nggak mengubah siapa yang menang. ¦ The proof counts the worst loss: nearly $k$ per item. In fact it is $\frac k2$ on average, and losses that are alike in all choices do not change who wins.
. Kerjanya turun dari 4.9 juta ke 29 ribu langkah. ¦ The work falls from 4.9 million to 29 thousand steps.
}
& ag-ransel Kerja cara tepat dan cara hampir tepat terhadap $\log_{10}V$, $n=30$. Penggeser: galat yang dibolehkan. ¦ Work of the exact and the nearly exact method against $\log_{10}V$, $n=30$. Slider: the error allowed.
# Tantangan ¦ Challenges
{ (Urutan perkalian) Matriks berukuran $10\times100$, $100\times5$, $5\times50$. Dalam urutan apa dikalikan? Beri rekurensinya untuk $n$ matriks dan kerjanya. ¦ (Order of products) Matrices of sizes $10\times100$, $100\times5$, $5\times50$. In which order do you multiply? Give the recurrence for $n$ matrices and its work.
. $(AB)C$: $5000+2500=7500$. $A(BC)$: $25000+50000=75000$. Sepuluh kali. ¦ $(AB)C$: $5000+2500=7500$. $A(BC)$: $25000+50000=75000$. Tenfold.
. Tebak perkalian **terakhir**: $M(i,j)=\min_k M(i,k)+M(k+1,j)+p_{i-1}p_kp_j$. Subsoalnya $\frac{n(n+1)}2$ selang, paling banyak $n$ tebakan: $O(n^3)$, dari selang pendek ke panjang. $\blacksquare$ ¦ Guess the **last** product: $M(i,j)=\min_k M(i,k)+M(k+1,j)+p_{i-1}p_kp_j$. The subproblems are $\frac{n(n+1)}2$ intervals, with at most $n$ guesses: $O(n^3)$, from short intervals to long. $\blacksquare$
}
{ (Menutup rangkaian dengan sel) Rangkaiannya berbentuk pohon dari NAND2 dan INV. Pustakanya punya sel yang masing-masing menutup potongan pohon kecil dengan luas tertentu. Cari luas paling kecil, dan bilang apa yang berubah kalau rangkaiannya bukan pohon. ¦ (Covering a circuit with cells) The circuit is a tree of NAND2 and INV. The library has cells, each covering a small piece of tree at some area. Find the least area, and say what changes if the circuit is not a tree.
. Dari daun ke akar: $A(v)=\min$ atas sel yang cocok di $v$ dari luasnya + $\sum A$ atas titik yang jadi masukannya. Potong dan tempel berlaku karena subpohonnya terpisah. Kerjanya $O(n\cdot\text{sel})$. ¦ From leaves to root: $A(v)=\min$ over cells matching at $v$ of its area + $\sum A$ over the nodes that become its inputs. Cut and paste holds since the subtrees are separate. The work is $O(n\cdot\text{cells})$.
. Kalau satu titik dipakai dua kali, dua subsoal berbagi luasnya, dan soalnya jadi NP-susah. Alat sintesis memotong rangkaian jadi pohon. $\blacksquare$ ¦ If a node is used twice, two subproblems share its area, and the problem becomes NP-hard. Synthesis tools cut the circuit into trees. $\blacksquare$
}
{ (Naik terpanjang) Cari barisan bagian naik terpanjang dari $n$ bilangan dalam $O(n\log n)$. ¦ (The longest rise) Find the longest increasing subsequence of $n$ numbers in $O(n\log n)$.
. Simpan $e_k$ = akhir terkecil dari barisan naik sepanjang $k$ sejauh ini. $e_1<e_2<\dots$: buang yang terakhir dari barisan sepanjang $k+1$, akhirnya lebih kecil dari $e_{k+1}$. ¦ Keep $e_k$ = the smallest end of an increasing subsequence of length $k$ so far. $e_1<e_2<\dots$: drop the last one from a subsequence of length $k+1$, and its end is below $e_{k+1}$.
. $x$ baru memperpanjang yang terpanjang dengan $e_k<x$, jadi ia mengganti $e_{k+1}$. Yang lain nggak membaik. Karena $e$ terurut, tempatnya dicari dengan membelah dua. Jawabannya banyaknya $e$. $\blacksquare$ ¦ A new $x$ extends the longest with $e_k<x$, so it replaces $e_{k+1}$. No other improves. As $e$ is sorted, its place is found by bisection. The answer is the number of $e$. $\blacksquare$
}
? Kerja pemrograman dinamis = ? ¦ The work of a dynamic program = ?
+ Banyaknya subsoal × kerja per subsoal ¦ Number of subproblems × work per subproblem
- $2^{\text{banyaknya tebakan}}$ ¦ $2^{\text{number of guesses}}$
- Banyaknya subsoal + kedalamannya ¦ Number of subproblems + their depth
- Selalu $n^2$ ¦ Always $n^2$
^ Tiap subsoal dihitung sekali. ¦ Each subproblem is computed once.
? Jarak edit "jalan" ke "jalur"? ¦ The edit distance of "jalan" and "jalur"?
+ 2
- 1
- 3
- 5
^ Ganti dua huruf terakhir. ¦ Replace the last two letters.
? Kenapa $O(nW)$ untuk ransel nggak membuktikan P = NP? ¦ Why does $O(nW)$ for the knapsack not prove P = NP?
+ $W$ eksponensial dalam banyaknya bitnya ¦ $W$ is exponential in its number of bits
- Ransel nggak ada di NP ¦ The knapsack is not in NP
- Caranya cuma hampir tepat ¦ The method is only approximate
- $n$ harus kecil ¦ $n$ must be small
^ 60 bit lagi di $W$, dan mejanya nggak muat di bumi. ¦ 60 more bits in $W$, and the table does not fit on Earth.
? Kenapa jalan terpanjang tanpa titik berulang nggak bisa dipotong dan ditempel? ¦ Why can the longest path without repeated nodes not be cut and pasted?
+ Kedua potongan bisa berbagi titik ¦ The two pieces may share nodes
- Panjangnya negatif ¦ Its length is negative
- Subsoalnya cuma satu ¦ There is only one subproblem
- Ia nggak punya jawaban ¦ It has no answer
^ Menempel potongan yang lebih panjang bisa mengulang sebuah titik. ¦ Pasting a longer piece may repeat a node.
? $\varepsilon=0.1$, $n=100$. Paling banyak berapa nilai bulat $t$ yang berbeda, kira-kira? ¦ $\varepsilon=0.1$, $n=100$. At most about how many different rounded values $t$?
+ 100 000
- 1000
- 10 000
- 10 juta ¦ 10 million
^ $\frac{n^2}\varepsilon$. ¦ $\frac{n^2}\varepsilon$.
? Naik terpanjang dari 3, 1, 4, 1, 5, 9, 2, 6? ¦ The longest rise in 3, 1, 4, 1, 5, 9, 2, 6?
+ 4
- 3
- 5
- 8
^ 3, 4, 5, 9 atau 1, 4, 5, 6. ¦ 3, 4, 5, 9 or 1, 4, 5, 6.
`),

lesson('ag-sulit', 'ag-jaringan', 'Yang susah, dan cara hidup dengannya ¦ What is hard, and living with it', 'Dari rangkaian ke SAT ke graf, pendekatan yang terbukti, dan kenapa pemeriksa kesetaraan tetap memeriksa jutaan gerbang tiap hari. ¦ From circuits to SAT to graphs, approximations with proof, and why equivalence checkers still check millions of gates every day.', String.raw`
. **NP** adalah pertanyaan ya/tidak yang jawaban "ya"-nya bisa **diperiksa** dalam waktu polinom. **NP-lengkap** berarti: kalau yang ini mudah, semuanya mudah. Di perancangan chip hampir semuanya begini: penempatan, perutean, penjadwalan, pembagian register. ¦ **NP** are the yes/no questions whose "yes" can be **checked** in polynomial time. **NP-complete** means: if this one is easy, all are. In chip design almost everything is like this: placement, routing, scheduling, register allocation.
. **Arahnya penting.** Untuk membuktikan $B$ susah, ubah soal yang sudah diketahui susah **jadi** $B$. Banyak orang membuatnya terbalik. ¦ **The direction matters.** To prove $B$ hard, turn a problem known to be hard **into** $B$. Many people get it backwards.
# Rangkaian jadi klausa ¦ Circuits into clauses
. **SAT**: adakah nilai peubah yang membuat semua klausa benar? Sebuah klausa adalah "atau" dari beberapa peubah atau lawannya. Cook dan Levin (1971) membuktikan ia NP-lengkap: pemeriksa mana pun yang berjalan $T$ langkah bisa ditulis jadi rangkaian berukuran polinom dalam $T$. ¦ **SAT**: are there values that make all clauses true? A clause is an "or" of some variables or their negations. Cook and Levin (1971) proved it NP-complete: any checker that runs for $T$ steps can be written as a circuit of size polynomial in $T$.
{! (Tseitin) Tiap rangkaian dengan $G$ gerbang dua masukan bisa diubah jadi klausa, paling banyak 4 per gerbang dan 3 peubah per klausa, sehingga klausanya bisa dipenuhi tepat kalau keluaran rangkaian bisa jadi 1. ¦ (Tseitin) Any circuit of $G$ two-input gates can be turned into clauses, at most 4 per gate with 3 variables each, that can be satisfied exactly if the circuit's output can be 1.
. **Asumsi:** tanpa lingkaran kombinasional. ¦ **Assumption:** no combinational loops.
. Beri tiap kabel satu peubah. Gerbang $z=a\wedge b$ jadi ¦ Give each wire a variable. The gate $z=a\wedge b$ becomes
= (\bar z\vee a)(\bar z\vee b)(z\vee\bar a\vee\bar b)
. Klausa itu benar tepat kalau $z=ab$. Untuk XOR ada 4: satu untuk tiap kombinasi yang dilarang. Lalu tambahkan klausa $(\text{keluaran})$. ¦ These hold exactly if $z=ab$. XOR takes 4: one for each forbidden combination. Then add the clause $(\text{output})$.
. Masukan yang memberi 1 menentukan semua kabel dan memenuhi semuanya. Sebaliknya, nilai yang memenuhi semua klausa adalah simulasi yang sah dengan keluaran 1 ✓. $\blacksquare$ ¦ Inputs that give 1 fix all wires and satisfy everything. Conversely, values satisfying all clauses are a valid simulation with output 1 ✓. $\blacksquare$
. **Batas berlakunya:** mengalikan rumusnya langsung tanpa peubah baru bisa meledak jadi eksponensial. Peubah tambahan itulah triknya. ¦ **Where it stops:** multiplying the formula out without new variables can blow up exponentially. The extra variables are the trick.
}
{= Berapa kabel dan klausa untuk membandingkan dua penjumlah 2 bit seperti di program di bawah? ¦ How many wires and clauses to compare two 2-bit adders as in the program below?
. Masukan 4. Tiap bit punya XOR, AND, OR: 6 gerbang. Bit 1 lagi: 3 XOR untuk jumlah dan bandingannya, 4 gerbang untuk dua carry. Terakhir 1 XOR untuk carry keluar. $4+6+3+4+1=18$ ✓. ¦ 4 inputs. Each bit has XOR, AND, OR: 6 gates. Bit 1 adds 3 XORs for the sums and their comparison, and 4 gates for two carries. Last, 1 XOR for the carry out. $4+6+3+4+1=18$ ✓.
. XOR: 2 + 3 + 1 = 6, masing-masing 4 klausa. Yang lain 8, masing-masing 3. Ditambah satu klausa "ada yang berbeda": $24+24+1=49$ ✓. ¦ XORs: 2 + 3 + 1 = 6, with 4 clauses each. The others 8, with 3 each. Plus one clause "something differs": $24+24+1=49$ ✓.
}
# Dari klausa ke graf ¦ From clauses to graphs
@ ag-klausa $(x\vee y\vee z)(\bar x\vee y\vee\bar z)$ sebagai graf: satu segitiga per klausa, dan satu sisi untuk tiap pasangan yang berlawanan. ¦ $(x\vee y\vee z)(\bar x\vee y\vee\bar z)$ as a graph: one triangle per clause, and an edge for each contradicting pair.
{! (3-SAT ke himpunan bebas) Mencari $k$ titik tanpa sisi di antaranya itu NP-lengkap. ¦ (3-SAT to independent set) Finding $k$ nodes with no edges among them is NP-complete.
. **Asumsi:** 3-SAT NP-lengkap (tiap klausa punya tiga peubah). ¦ **Assumption:** 3-SAT is NP-complete (each clause has three variables).
. Di NP: $k$ titiknya sendiri buktinya. ¦ In NP: the $k$ nodes themselves are the proof.
. Dari $k$ klausa buat $k$ segitiga, satu titik per literal, dan sambungkan tiap $x$ dengan tiap $\bar x$. ¦ From $k$ clauses make $k$ triangles, one node per literal, and join every $x$ with every $\bar x$.
. ⇒ Dari nilai yang memenuhi, pilih satu literal benar per klausa: $k$ titik, tanpa dua dalam segitiga yang sama dan tanpa pasangan berlawanan. ¦ ⇒ From satisfying values, pick one true literal per clause: $k$ nodes, no two in the same triangle and no contradicting pair.
. ⇐ $k$ titik bebas berarti tepat satu per segitiga. Jadikan semua literal itu benar; nggak ada yang bertentangan. Peubah lain terserah. $\blacksquare$ ¦ ⇐ $k$ independent nodes mean exactly one per triangle. Make all those literals true; none contradict. Other variables are free. $\blacksquare$
. **Akibatnya:** sisa titiknya menutup semua sisi, jadi **penutup titik** paling kecil sama susahnya. ¦ **Consequence:** the remaining nodes cover all edges, so the smallest **vertex cover** is just as hard.
}
# Hidup dengannya ¦ Living with it
{! (Paling banyak dua kali) Ulangi: ambil sisi mana pun yang belum tertutup, dan masukkan **kedua** ujungnya. Hasilnya penutup titik berukuran paling banyak dua kali yang terkecil. ¦ (At most twice) Repeat: take any uncovered edge and add **both** its ends. The result is a vertex cover at most twice the smallest.
. **Asumsi:** graf apa pun. ¦ **Assumption:** any graph.
. Sisi yang diambil nggak berbagi ujung. Jadi penutup mana pun, juga yang terkecil, butuh satu titik berbeda untuk tiap sisi itu. Kita memakai dua. $\blacksquare$ ¦ The chosen edges share no ends. So any cover, the smallest too, needs a different node for each of them. We use two. $\blacksquare$
. **Perhatikan:** kita membandingkan dengan yang terbaik **tanpa mengetahuinya**, lewat batas bawah. Semua bukti pendekatan begitu. ¦ **Note:** we compare with the best **without knowing it**, through a lower bound. All proofs of approximation work this way.
. **Batas berlakunya:** pilihan yang kelihatannya lebih pintar, selalu ambil titik dengan sisi terbanyak, bisa $\ln n$ kali lebih buruk. ¦ **Where it stops:** a choice that looks smarter, always taking the node with most edges, can be $\ln n$ times worse.
}
. Dan sering kali contoh yang nyata nggak seburuk contoh terburuk. Program ini adalah pemeriksa kesetaraan kecil: dua penjumlah yang berbeda, dan pertanyaan "adakah masukan yang membedakannya?" ¦ And often real cases are not the worst cases. This program is a small equivalence checker: two different adders, and the question "does any input tell them apart?"
$ sat.py
> sat
{= Tebakannya $2^{2n+1}-2$ untuk $n$ bit. Berapa untuk 32 bit dengan $10^9$ tebakan per detik? Dan kenapa baris terakhir cuma 630? ¦ The guesses are $2^{2n+1}-2$ for $n$ bits. How long for 32 bits at $10^9$ guesses per second? And why is the last line only 630?
. $2^{65}=3.69\cdot10^{19}$: 1170 tahun. ¦ $2^{65}=3.69\cdot10^{19}$: 1170 years.
. Induksi: kalau carry **masuk** ke bit sama di keduanya, carry keluarnya juga sama. Itu soal dengan 3 masukan, berapa pun lebarnya. Alat nyata mencari sendiri titik-titik yang setara di tengah rangkaian, lalu membuktikannya satu per satu. ¦ Induction: if the carry **into** a bit is equal in both, so is the carry out. That is a problem of 3 inputs, whatever the width. Real tools find equivalent points inside the circuit themselves, then prove them one by one.
}
. Pemecah modern juga **belajar** klausa baru dari tiap kegagalan. Untuk pengali, yang nggak punya titik setara seperti itu, pemecah biasa menyerah di sekitar belasan bit, dan orang memakai cara aljabar. ¦ Modern solvers also **learn** a new clause from each failure. For multipliers, which lack such equivalent points, plain solvers give up at a dozen or so bits, and people use algebraic methods.
& ag-tebak $\log_{10}$ waktu pemeriksaan terhadap lebar penjumlah: mencoba semua masukan, dan satu bit tiap kali. Penggeser: $\log_{10}$ langkah per detik. ¦ $\log_{10}$ of the checking time against the adder's width: trying all inputs, and one bit at a time. Slider: $\log_{10}$ of steps per second.
# Tantangan ¦ Challenges
{ (Dua itu mudah) Tunjukkan bahwa 2-SAT, dengan dua literal per klausa, bisa dijawab dalam waktu linear. ¦ (Two is easy) Show that 2-SAT, with two literals per clause, can be answered in linear time.
. $(a\vee b)$ sama dengan $\bar a\Rightarrow b$ dan $\bar b\Rightarrow a$: dua sisi di graf atas literal. Kalau $x$ dan $\bar x$ saling mencapai, jelas mustahil. ¦ $(a\vee b)$ is the same as $\bar a\Rightarrow b$ and $\bar b\Rightarrow a$: two edges in a graph on literals. If $x$ and $\bar x$ reach each other, it is clearly impossible.
. Kalau nggak ada yang begitu: ambil literal $a$ yang belum bernilai dan yang nggak mencapai $\bar a$. Jadikan $a$ dan semua yang dicapainya benar. Nggak bentrok: kalau $a$ mencapai $b$ dan $\bar b$, maka karena kesetangkupan $b$ mencapai $\bar a$, jadi $a$ mencapai $\bar a$. Ulangi. ¦ If none does: take an unset literal $a$ that does not reach $\bar a$. Make $a$ and all it reaches true. No clash: if $a$ reached $b$ and $\bar b$, then by symmetry $b$ reaches $\bar a$, so $a$ reaches $\bar a$. Repeat.
. Komponen yang saling mencapai dicari dengan DFS dalam $O(n+m)$. Dari dua ke tiga literal, soalnya melompat dari mudah ke NP-lengkap. $\blacksquare$ ¦ Components of mutual reach are found by DFS in $O(n+m)$. From two literals to three, the problem jumps from easy to NP-complete. $\blacksquare$
}
{ (Rakus itu lumayan) Tutup $n$ benda dengan sesedikit mungkin himpunan dari daftar. Cara rakus: selalu ambil yang menutup paling banyak benda baru. Buktikan ia memakai paling banyak $k(\ln n+1)$ himpunan kalau yang terbaik $k$. ¦ (Greedy is not bad) Cover $n$ items with as few sets from a list as possible. Greedy: always take the set covering most new items. Prove it uses at most $k(\ln n+1)$ sets if the best is $k$.
. Kalau sisa $r$ benda, $k$ himpunan terbaik menutup semuanya, jadi salah satunya menutup $\ge\frac rk$. Rakus paling sedikit sebaik itu: $r\to r(1-\frac1k)$. ¦ With $r$ items left, the best $k$ sets cover them all, so one covers $\ge\frac rk$. Greedy does at least as well: $r\to r(1-\frac1k)$.
. Sesudah $t=\lceil k\ln n\rceil$ langkah sisanya $\le n\left(1-\frac1k\right)^t<ne^{-t/k}\le1$: kosong. Dan $\lceil k\ln n\rceil\le k\ln n+1$. Memilih tes paling sedikit yang menutup semua [titik cakupan](#/chips/lessons/coverage) adalah soal ini. $\blacksquare$ ¦ After $t=\lceil k\ln n\rceil$ steps at most $n\left(1-\frac1k\right)^t<ne^{-t/k}\le1$ remain: none. And $\lceil k\ln n\rceil\le k\ln n+1$. Choosing the fewest tests that hit all [coverage points](#/chips/lessons/coverage) is this problem. $\blacksquare$
}
{ (Parameter kecil) Adakah penutup titik berukuran $\le k$? Jawab dalam $O(2^k(n+m))$. Kapan itu berguna? ¦ (A small parameter) Is there a vertex cover of size $\le k$? Answer in $O(2^k(n+m))$. When is that useful?
. Ambil sisi $uv$ yang belum tertutup. Salah satu ujungnya harus masuk: coba $u$, coba $v$, dengan $k-1$. Kedalaman $k$, jadi $\le2^k$ daun, tiap langkah $O(n+m)$. ¦ Take an uncovered edge $uv$. One end must go in: try $u$, try $v$, with $k-1$. Depth $k$, so $\le2^k$ leaves, each step $O(n+m)$.
. Untuk sejuta titik dan $k=20$: sekitar $10^{12}$, masih mungkin. Mencoba semua himpunan 20 titik: $\binom{10^6}{20}\approx4\cdot10^{101}$. Yang eksponensial cuma parameternya, bukan ukurannya. $\blacksquare$ ¦ For a million nodes and $k=20$: about $10^{12}$, still possible. Trying all sets of 20 nodes: $\binom{10^6}{20}\approx4\cdot10^{101}$. Only the parameter is in the exponent, not the size. $\blacksquare$
}
? Untuk membuktikan soal $B$ NP-susah, kamu mengubah? ¦ To prove problem $B$ NP-hard, you turn?
+ Soal susah yang dikenal jadi $B$ ¦ A known hard problem into $B$
- $B$ jadi soal susah yang dikenal ¦ $B$ into a known hard problem
- $B$ jadi soal mudah ¦ $B$ into an easy problem
- Soal mudah jadi $B$ ¦ An easy problem into $B$
^ Kalau $B$ mudah, soal yang dikenal itu juga jadi mudah. ¦ If $B$ were easy, that known problem would be too.
? Apa yang membuat sebuah soal ada di NP? ¦ What puts a problem in NP?
+ Jawaban "ya" punya bukti yang bisa diperiksa dengan cepat ¦ A "yes" has a proof that can be checked quickly
- Nggak ada cara cepat untuknya ¦ No fast method exists for it
- Ia butuh waktu eksponensial ¦ It takes exponential time
- Ia nggak bisa dijawab komputer ¦ A computer cannot answer it
^ Mengurutkan pun, sebagai pertanyaan ya/tidak, ada di NP. ¦ Even sorting, as a yes/no question, is in NP.
? Berapa klausa untuk satu gerbang OR dua masukan? ¦ How many clauses for one two-input OR gate?
+ 3
- 4
- 2
- 8
^ $(z\vee\bar a)(z\vee\bar b)(\bar z\vee a\vee b)$. ¦ $(z\vee\bar a)(z\vee\bar b)(\bar z\vee a\vee b)$.
? Cara "dua kali" mengambil 14 titik. Penutup terkecil paling sedikit berapa? ¦ The "at most twice" method took 14 nodes. The smallest cover has at least how many?
+ 7
- 14
- 2
- 1
^ Tujuh sisi yang nggak berbagi ujung. ¦ Seven edges that share no ends.
? Dua penjumlah terbukti sama satu bit tiap kali. Kenapa itu sah untuk semua lebar? ¦ Two adders are proved equal one bit at a time. Why does this hold for all widths?
+ Induksi atas posisi carry ¦ Induction over the carry position
- Karena $2^n$ kecil ¦ Because $2^n$ is small
- Karena simulasinya acak ¦ Because the simulation is random
- Karena XOR itu komutatif ¦ Because XOR is commutative
^ Carry masuk sama ⇒ carry keluar sama. ¦ Equal carry in ⇒ equal carry out.
? Sebuah graf punya 100 titik, dan himpunan bebas terbesarnya 37. Penutup titik terkecil? ¦ A graph has 100 nodes and its largest independent set is 37. The smallest vertex cover?
+ 63
- 37
- 74
- 50
^ Yang satu selalu pelengkap yang lain. ¦ One is always the complement of the other.
`),
];
