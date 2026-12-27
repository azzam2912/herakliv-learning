// Algorithms, part 2: graphs, shortest paths, difference constraints, dynamic programming, hard problems. Notation: ../notation.js; programs in dsp/.
import { lesson } from '../notation.js';

export const ALGO_GRAPH = [
lesson('ag-graf', 'ag-jaringan', 'Menjelajahi graf ¦ Exploring graphs', 'Melebar untuk jarak, mendalam untuk urutan dan lingkaran. Netlist adalah graf, jadi keduanya bekerja di tiap alat perancangan chip. ¦ Breadth first for distances, depth first for orders and loops. A netlist is a graph, so both are at work in every chip design tool.', String.raw`
. Sebuah **graf** cuma titik dan sisi. Gerbang dan kabel, keadaan dan perpindahan, register dan jalur waktu: semuanya graf. Dua cara menjelajahinya sama-sama $O(n+m)$ untuk $n$ titik dan $m$ sisi, tapi menjawab pertanyaan yang berbeda. ¦ A **graph** is just nodes and edges. Gates and wires, states and transitions, registers and timing paths: all graphs. The two ways to explore one both take $O(n+m)$ for $n$ nodes and $m$ edges, but they answer different questions.
| Cara ¦ Way | Yang disimpan ¦ What it keeps | Menjawab ¦ Answers
| **Melebar** (BFS) ¦ **Breadth first** (BFS) | antrean ¦ a queue | paling sedikit berapa langkah? ¦ the fewest steps?
| **Mendalam** (DFS) ¦ **Depth first** (DFS) | tumpukan ¦ a stack | urutan yang sah? ada lingkaran? ¦ a valid order? any loop?
# Melebar: langkah paling sedikit ¦ Breadth first: the fewest steps
{! (BFS benar) Kalau titik diambil dari antrean menurut urutan masuk, tiap titik mendapat jarak terpendeknya dari $s$, dihitung dalam sisi. ¦ (BFS is right) If nodes leave the queue in the order they entered, every node gets its shortest distance from $s$, counted in edges.
. **Asumsi:** tiap sisi berharga sama. ¦ **Assumption:** every edge costs the same.
. Misal $\delta(v)$ jarak yang sebenarnya dan $d(v)$ yang dicatat. $d(v)\ge\delta(v)$ jelas, karena $d$ adalah panjang jalan yang nyata. ¦ Let $\delta(v)$ be the true distance and $d(v)$ the recorded one. $d(v)\ge\delta(v)$ is clear, since $d$ is the length of a real path.
. Invarian: nilai $d$ di antrean nggak pernah turun dari depan ke belakang, dan berbeda paling banyak 1. Mengambil $u$ cuma menambah $d(u)+1$ di belakang ✓. Jadi titik diambil menurut urutan $d$. ¦ Invariant: the values $d$ in the queue never fall from front to back, and differ by at most 1. Taking $u$ only adds $d(u)+1$ at the back ✓. So nodes are taken in order of $d$.
. Andaikan ada titik dengan $d>\delta$, dan ambil $v$ yang $\delta$-nya terkecil. Misal $u$ tepat sebelum $v$ di jalan terpendek: $d(u)=\delta(u)=\delta(v)-1$. ¦ Suppose some node has $d>\delta$, and take $v$ with the least $\delta$. Let $u$ be just before $v$ on a shortest path: $d(u)=\delta(u)=\delta(v)-1$.
. Waktu $u$ diambil, entah $v$ belum dicatat dan mendapat $d(u)+1=\delta(v)$, entah $v$ sudah dicatat dari titik yang diambil lebih dulu, dengan $d(v)\le d(u)+1$. Keduanya bertentangan dengan $d(v)>\delta(v)$. $\blacksquare$ ¦ When $u$ is taken, either $v$ is not recorded and gets $d(u)+1=\delta(v)$, or $v$ was recorded from a node taken earlier, with $d(v)\le d(u)+1$. Both contradict $d(v)>\delta(v)$. $\blacksquare$
. **Batas berlakunya:** kalau sisinya punya panjang yang berbeda, kamu butuh [Dijkstra](#/math/lessons/ag-jalur). ¦ **Where it stops:** if edges have different lengths, you need [Dijkstra](#/math/lessons/ag-jalur).
}
{= Dua teko, 9 dan 4 liter, dan keran. Berapa langkah paling sedikit untuk mendapat 6 liter? Apa titiknya? ¦ Two jugs of 9 and 4 litres, and a tap. The fewest steps to get 6 litres? What are the nodes?
. Titiknya **keadaan** $(x,y)$, bukan benda. Paling banyak $10\cdot5=50$, dan yang bisa dicapai cuma yang salah satu tekonya kosong atau penuh. ¦ The nodes are **states** $(x,y)$, not objects. At most $10\cdot5=50$, and only those with one jug empty or full can be reached.
. BFS memberi 8 langkah: $(9,0),(5,4),(5,0),(1,4)$, $(1,0),(0,1),(9,1),(6,4)$ ✓. ¦ BFS gives 8 steps: $(9,0),(5,4),(5,0),(1,4),(1,0),(0,1),(9,1),(6,4)$ ✓.
. Pemeriksa formal untuk [mesin keadaan](#/chips/lessons/fsm) melakukan hal yang sama, dan karena BFS, contoh pelanggaran yang ia temukan adalah yang terpendek. ¦ A formal checker for [state machines](#/chips/lessons/fsm) does the same, and thanks to BFS the counterexample it finds is a shortest one.
}
# Mendalam: urutan dan lingkaran ¦ Depth first: orders and loops
. Simulator harus menghitung gerbang **sesudah** semua masukannya. Itu **urutan topologis**. ¦ A simulator must evaluate a gate **after** all its inputs. That is a **topological order**.
{! (Lingkaran atau urutan) Kunjungi semua titik secara mendalam, dan catat tiap titik waktu ia **selesai**. Kalau kita pernah bertemu titik yang masih terbuka, ada lingkaran. Kalau nggak pernah, urutan selesainya menaruh tiap titik sesudah semua yang ditunjuknya. ¦ (A loop or an order) Visit all nodes depth first, and note each node when it **finishes**. If we ever meet a node that is still open, there is a loop. If never, the finishing order puts each node after everything it points to.
. **Asumsi:** sisi $u\to v$ berarti "$u$ membaca $v$". ¦ **Assumption:** an edge $u\to v$ means "$u$ reads $v$".
. Titik yang terbuka adalah jalan dari titik awal ke titik sekarang. Bertemu salah satunya menutup lingkaran ✓. ¦ The open nodes form a path from the start to the current node. Meeting one of them closes a loop ✓.
. Sekarang misal itu nggak pernah terjadi. Ambil sisi $u\to v$. Waktu $u$ melihat $v$, $v$ entah sudah selesai, entah belum dikunjungi dan akan selesai sebelum $u$ ✓. ¦ Now suppose it never happens. Take an edge $u\to v$. When $u$ looks at $v$, $v$ is either finished, or unvisited and will finish before $u$ ✓.
. Dan kalau ada lingkaran, urutan seperti itu mustahil, jadi kita pasti bertemu titik terbuka. $\blacksquare$ ¦ And if a loop exists, no such order can, so we surely meet an open node. $\blacksquare$
. **Batas berlakunya:** lingkaran di netlist belum tentu salah: flip-flop memutusnya. Potong graf di tiap flip-flop dulu. ¦ **Where it stops:** a loop in a netlist is not always wrong: flip-flops break it. Cut the graph at each flip-flop first.
}
$ jaring.py
> jaring
. Rangkaian kedua adalah lingkaran kombinasional yang asli: dua modul saling menunggu ‹busy›. Tiap modul sendiri baik-baik saja; graf gabungannya yang salah. ¦ The second circuit is a genuine combinational loop: two modules wait for each other's ‹busy›. Each module is fine alone; the joined graph is wrong.
{= Berapa urutan topologis yang dimiliki penjumlah penuh itu ($p,g\to sum,t\to cout$, dengan $sum,t$ membaca $p$, dan $cout$ membaca $g,t$)? ¦ How many topological orders does that full adder have ($p,g\to sum,t\to cout$, with $sum,t$ reading $p$, and $cout$ reading $g,t$)?
. Tanpa $sum$: $cout$ terakhir, dan $p$ sebelum $t$: urutan $p,g,t$ ada 3. ¦ Without $sum$: $cout$ is last, and $p$ comes before $t$: $p,g,t$ have 3 orders.
. Sisipkan $sum$ di mana saja sesudah $p$. Untuk $pgt\,cout$ dan $ptg\,cout$ ada 4 tempat, untuk $gpt\,cout$ ada 3: $4+4+3=11$. ¦ Insert $sum$ anywhere after $p$. For $pgt\,cout$ and $ptg\,cout$ there are 4 places, for $gpt\,cout$ there are 3: $4+4+3=11$.
}
# Dua warna ¦ Two colours
. Kalau dua kabel terlalu dekat untuk satu masker, pabrik membaginya ke **dua** masker. Titik: kabel. Sisi: "terlalu dekat". Bisakah dibagi? ¦ If two wires are too close for one mask, a fab splits them over **two** masks. Nodes: wires. Edges: "too close". Can they be split?
@ ag-masker Kiri: rantai empat kabel, dua warna cukup. Kanan: tiga kabel yang saling dekat, sebuah lingkaran ganjil. ¦ Left: a chain of four wires, two colours suffice. Right: three wires all close to each other, an odd loop.
{! (Dua warna) Graf bisa diberi dua warna tepat kalau ia nggak punya lingkaran dengan panjang ganjil. ¦ (Two colours) A graph can be coloured with two colours exactly if it has no loop of odd length.
. **Asumsi:** graf tak berarah; tiap sisi menghubungkan warna yang berbeda. ¦ **Assumptions:** the graph is undirected; each edge joins different colours.
. ⇒ Sepanjang lingkaran warnanya berselang-seling, dan sesudah satu putaran harus kembali: panjangnya genap ✓. ¦ ⇒ Along a loop the colours alternate, and must return after one round: its length is even ✓.
. ⇐ Warnai tiap titik menurut jarak BFS-nya, genap atau ganjil. Kalau sisi $uv$ warnanya sama, $d(u)$ dan $d(v)$ sama-sama genap atau ganjil, dan berbeda paling banyak 1, jadi $d(u)=d(v)$. ¦ ⇐ Colour each node by its BFS distance, even or odd. If an edge $uv$ has equal colours, $d(u)$ and $d(v)$ have the same parity and differ by at most 1, so $d(u)=d(v)$.
. Ikuti jalan BFS keduanya ke belakang sampai bertemu di $w$. Kedua jalan sama panjang, $k$ sisi, jadi bersama $uv$ ada lingkaran sepanjang $2k+1$: ganjil. $\blacksquare$ ¦ Follow both BFS paths back until they meet at $w$. Both have the same length, $k$ edges, so together with $uv$ there is a loop of length $2k+1$: odd. $\blacksquare$
. **Batas berlakunya:** untuk **tiga** masker pertanyaan ini NP-lengkap. Satu masker tambahan membuatnya jauh lebih susah diperiksa. ¦ **Where it stops:** for **three** masks this question is NP-complete. One more mask makes it far harder to check.
}
& ag-lebar Berapa titik di tiap jarak dari pusat, untuk kisi dan untuk graf bercabang. Penggeser: cabang tiap titik. ¦ How many nodes at each distance from the centre, for a grid and for a branching graph. Slider: the branches of each node.
# Tantangan ¦ Challenges
{ (Dari dua ujung) Di graf tempat tiap titik punya $b$ tetangga baru, sasarannya $d$ langkah jauhnya. Bandingkan BFS dari satu ujung dengan BFS dari kedua ujung. ¦ (From both ends) In a graph where each node has $b$ new neighbours, the goal is $d$ steps away. Compare BFS from one end with BFS from both.
. Satu ujung: sekitar $b^d$. Dua ujung bertemu di tengah: $2b^{d/2}$. $b=10,d=6$: sejuta lawan 2000. ¦ One end: about $b^d$. Two ends meet in the middle: $2b^{d/2}$. $b=10,d=6$: a million against 2000.
. Syaratnya: sisinya bisa dilalui mundur, dan kamu tahu persis sasarannya. Berhenti sesudah satu lapis penuh yang menyentuh sisi lain. $\blacksquare$ ¦ The conditions: edges can be walked backwards, and you know the goal exactly. Stop after a full layer that touches the other side. $\blacksquare$
}
{ (Simulasi tanpa urutan?) Sebuah rangkaian kombinasional punya lingkaran, tapi alat sintesis menolaknya walau perancangnya bersumpah keluarannya selalu pasti. Beri contoh yang benar begitu, dan jelaskan kenapa alat tetap menolak. ¦ (Simulating without an order?) A combinational circuit has a loop, and the tool rejects it although the designer swears its output is always settled. Give such an example, and explain why tools still reject it.
. $y=s?\,f(z):a$ dan $z=s?\,b:g(y)$. Ada lingkaran $y\to z\to y$, tapi untuk $s=0$: $y=a$, lalu $z=g(a)$. Untuk $s=1$: $z=b$, lalu $y=f(b)$. Selalu pasti, dan ia berbagi $f$ dan $g$. ¦ $y=s?\,f(z):a$ and $z=s?\,b:g(y)$. There is a loop $y\to z\to y$, but for $s=0$: $y=a$, then $z=g(a)$. For $s=1$: $z=b$, then $y=f(b)$. Always settled, and it shares $f$ and $g$.
. Alat tetap menolak karena analisis waktu mencari jalan **terpanjang**, yang di graf berlingkaran nggak ada. Memeriksa apakah lingkarannya palsu butuh [SAT](#/math/lessons/ag-sulit). $\blacksquare$ ¦ Tools still reject it since timing analysis looks for a **longest** path, which does not exist with a loop. Checking that the loop is false needs [SAT](#/math/lessons/ag-sulit). $\blacksquare$
}
{ (Jembatan) Sebuah sisi disebut jembatan kalau membuangnya memutus graf. Temukan semuanya dalam $O(n+m)$ dengan satu DFS. ¦ (Bridges) An edge is a bridge if removing it disconnects the graph. Find all of them in $O(n+m)$ with one DFS.
. Beri nomor $t(v)$ menurut urutan kunjungan. Di graf tak berarah tiap sisi yang bukan sisi pohon DFS menghubungkan titik dengan **leluhurnya**. ¦ Number nodes $t(v)$ in order of visiting. In an undirected graph every edge outside the DFS tree joins a node to its **ancestor**.
. $low(v)$ = nomor terkecil yang bisa dicapai dari subpohon $v$ dengan satu sisi bukan pohon, atau $t(v)$ sendiri. Sisi pohon $u\to v$ adalah jembatan tepat kalau $low(v)>t(u)$: nggak ada yang keluar dari subpohon $v$ selain sisi itu. ¦ $low(v)$ = the least number reachable from the subtree of $v$ by one non-tree edge, or $t(v)$ itself. A tree edge $u\to v$ is a bridge exactly if $low(v)>t(u)$: nothing leaves the subtree of $v$ except that edge.
. Di jaring daya chip, jembatan adalah kabel yang nggak punya cadangan. $\blacksquare$ ¦ In a chip's power grid, a bridge is a wire without a backup. $\blacksquare$
}
? Apa yang menjamin BFS memberi jarak terpendek? ¦ What guarantees that BFS gives shortest distances?
+ Titik diambil menurut urutan jarak ¦ Nodes are taken in order of distance
- Ia mengunjungi tiap titik dua kali ¦ It visits each node twice
- Ia memakai tumpukan ¦ It uses a stack
- Grafnya nggak punya lingkaran ¦ The graph has no loops
^ Antrean menjaga itu selama tiap sisi berharga sama. ¦ The queue ensures this as long as all edges cost the same.
? Netlist dengan flip-flop punya lingkaran. Apa artinya? ¦ A netlist with flip-flops contains a loop. That means?
+ Belum tentu salah; cuma lingkaran tanpa flip-flop yang bermasalah ¦ Not necessarily wrong; only loops without flip-flops are a problem
- Selalu salah ¦ Always wrong
- Simulasinya nggak akan pernah selesai ¦ Its simulation never ends
- Flip-flopnya kurang ¦ There are too few flip-flops
^ Penghitung biasa pun sebuah lingkaran. ¦ Even a plain counter is a loop.
? Tujuh kabel membentuk lingkaran "terlalu dekat". Berapa masker paling sedikit? ¦ Seven wires form a loop of "too close". The fewest masks?
+ 3
- 2
- 7
- 4
^ Tujuh ganjil, dan tiga selalu cukup untuk satu lingkaran. ¦ Seven is odd, and three always suffice for a single loop.
? Berapa urutan topologis yang dimiliki $n$ titik tanpa sisi? ¦ How many topological orders do $n$ nodes without edges have?
+ $n!$
- 1
- $n$
- $2^n$
^ Nggak ada yang harus didahulukan. ¦ Nothing needs to come first.
? Pohon DFS di graf **tak berarah**. Ke mana sisi yang bukan pohon menunjuk? ¦ A DFS tree of an **undirected** graph. Where do non-tree edges lead?
+ Ke leluhur ¦ To an ancestor
- Ke saudara ¦ To a sibling
- Ke cabang lain ¦ To another branch
- Selalu ke akar ¦ Always to the root
^ Kalau ke cabang lain, titik itu sudah dikunjungi dari sini. ¦ To another branch, that node would have been visited from here.
? $b=4$, $d=10$. Berapa kali lebih sedikit titik dengan BFS dari kedua ujung, kira-kira? ¦ $b=4$, $d=10$. Roughly how many times fewer nodes with BFS from both ends?
+ 512
- 2
- 1024
- 32
^ $\frac{4^{10}}{2\cdot4^5}$. ¦ $\frac{4^{10}}{2\cdot4^5}$.
`),

lesson('ag-jalur', 'ag-jaringan', 'Jalur terpendek ¦ Shortest paths', 'Dijkstra dengan buktinya, Bellman-Ford untuk bobot negatif, jalur kritis, dan A* yang menebak arah tanpa kehilangan jaminan. ¦ Dijkstra with its proof, Bellman-Ford for negative weights, critical paths, and A*, which guesses a direction without losing the guarantee.', String.raw`
. Semua cara di sini mengulang satu gerakan, **melonggarkan** sisi: kalau $d(u)+w(u,v)<d(v)$, perbaiki $d(v)$. Nilainya selalu panjang jalan yang nyata, jadi nggak pernah terlalu kecil. Yang membedakan cuma **urutannya**. ¦ All methods here repeat one move, **relaxing** an edge: if $d(u)+w(u,v)<d(v)$, improve $d(v)$. The value is always the length of a real path, so never too small. They differ only in the **order**.
| Graf ¦ Graph | Urutan ¦ Order | Biaya ¦ Cost
| tanpa lingkaran ¦ no loops | topologis ¦ topological | $O(n+m)$
| bobot $\ge0$ ¦ weights $\ge0$ | Dijkstra: yang terdekat dulu ¦ Dijkstra: nearest first | $O(m\log n)$
| bobot apa pun ¦ any weights | Bellman-Ford: semuanya, $n-1$ kali ¦ Bellman-Ford: all of them, $n-1$ times | $O(nm)$
# Dijkstra
{! (Dijkstra benar) Kalau semua bobot $\ge0$, tiap titik yang diambil dari heap sudah punya jarak yang benar. ¦ (Dijkstra is right) If all weights are $\ge0$, every node taken from the heap already has its true distance.
. **Asumsi:** $w\ge0$. ¦ **Assumption:** $w\ge0$.
. Induksi atas urutan pengambilan. Misal $v$ diambil sekarang, dan $P$ jalan mana pun dari $s$ ke $v$. Sisi pertama yang keluar dari himpunan yang sudah diambil: $x\to y$. ¦ Induction over the order of taking. Say $v$ is taken now, and $P$ is any path from $s$ to $v$. The first edge leaving the set already taken: $x\to y$.
. $d(x)$ sudah benar, dan $x\to y$ sudah dilonggarkan, jadi $d(y)\le$ panjang $P$ sampai $y$. Sisanya $\ge0$: panjang $P\ge d(y)$. ¦ $d(x)$ is right, and $x\to y$ has been relaxed, so $d(y)\le$ the length of $P$ up to $y$. The rest is $\ge0$: the length of $P$ is $\ge d(y)$.
. Heap memilih $v$, bukan $y$, jadi $d(y)\ge d(v)$. Nggak ada jalan yang lebih pendek dari $d(v)$ ✓. $\blacksquare$ ¦ The heap chose $v$, not $y$, so $d(y)\ge d(v)$. No path is shorter than $d(v)$ ✓. $\blacksquare$
. **Batas berlakunya:** satu bobot negatif cukup untuk merusaknya, karena "sisanya $\ge0$" jadi salah. Menambah tetapan ke semua bobot nggak menolong: jalan dengan banyak sisi dihukum lebih berat. ¦ **Where it stops:** one negative weight is enough to break it, as "the rest is $\ge0$" fails. Adding a constant to all weights does not help: paths of many edges are punished more.
}
{= Sisi $0\to1:4$, $0\to2:5$, $2\to1:-3$, $1\to3:2$. Apa jawaban Dijkstra yang nggak pernah membuka lagi titik yang sudah diambil, dan apa yang benar? ¦ Edges $0\to1:4$, $0\to2:5$, $2\to1:-3$, $1\to3:2$. What does a Dijkstra that never reopens a taken node answer, and what is right?
. Ia mengambil 1 dengan jarak 4, lalu memberi 3 jarak 6. Baru kemudian 2 memberi jalan ke 1 sepanjang 2, terlambat. ¦ It takes 1 at distance 4, then gives 3 distance 6. Only then does 2 offer a path to 1 of length 2, too late.
. Yang benar: $d(1)=2$ dan $d(3)=4$. ¦ Right is $d(1)=2$ and $d(3)=4$.
}
# Bellman-Ford
{! (Bellman-Ford) Longgarkan semua sisi $n-1$ kali. Kalau dari $s$ nggak ada lingkaran negatif yang bisa dicapai, semua jarak benar. Kalau ada, putaran ke-$n$ masih memperbaiki sesuatu. ¦ (Bellman-Ford) Relax all edges $n-1$ times. If no negative loop can be reached from $s$, all distances are right. If one can, round $n$ still improves something.
. **Asumsi:** bobotnya bilangan apa pun, $n$ titik. ¦ **Assumption:** the weights are any numbers, $n$ nodes.
. Tanpa lingkaran negatif ada jalan terpendek tanpa titik berulang: paling banyak $n-1$ sisi. Sesudah putaran ke-$k$, $k$ sisi pertamanya sudah dilonggarkan berurutan, jadi titik ke-$k$-nya benar ✓. ¦ Without a negative loop some shortest path repeats no node: at most $n-1$ edges. After round $k$ its first $k$ edges have been relaxed in order, so its $k$-th node is right ✓.
. Sebaliknya, andaikan putaran ke-$n$ nggak memperbaiki apa pun: $d(v)\le d(u)+w(u,v)$ untuk tiap sisi. Jumlahkan sepanjang lingkaran yang bisa dicapai: $d$ saling menghapus, dan tersisa $0\le\sum w$. Jadi lingkarannya nggak negatif. $\blacksquare$ ¦ Conversely, suppose round $n$ improves nothing: $d(v)\le d(u)+w(u,v)$ for every edge. Add this along any reachable loop: the $d$ cancel, leaving $0\le\sum w$. So the loop is not negative. $\blacksquare$
}
{= Kurs: 1 USD → 0.9 EUR, 1 EUR → 160 JPY, 1 JPY → 0.007 USD. Bagaimana Bellman-Ford menemukan bahwa ini memberi untung? ¦ Exchange rates: 1 USD → 0.9 EUR, 1 EUR → 160 JPY, 1 JPY → 0.007 USD. How does Bellman-Ford find that this earns money?
. Bobot $-\ln(\text{kurs})$ mengubah hasil kali jadi jumlah. $0.9\cdot160\cdot0.007=1.008$, jadi jumlahnya $-\ln1.008=-0.00797$: lingkaran negatif. ¦ Weights $-\ln(\text{rate})$ turn products into sums. $0.9\cdot160\cdot0.007=1.008$, so the sum is $-\ln1.008=-0.00797$: a negative loop.
}
# Jalur kritis dan A* ¦ Critical paths and A*
. Di graf tanpa lingkaran cukup satu putaran menurut urutan topologis, dan jalan **terpanjang** sama mudahnya: ganti $\min$ dengan $\max$. Itulah [analisis waktu statis](#/chips/lessons/sk-sta): saat tiba tiap gerbang adalah $\max$ atas masukannya ditambah tundanya. Di graf berlingkaran, jalan terpanjang tanpa titik berulang justru NP-susah. ¦ In a graph without loops one round in topological order suffices, and the **longest** path is just as easy: replace $\min$ by $\max$. That is [static timing analysis](#/chips/lessons/sk-sta): a gate's arrival time is the $\max$ over its inputs plus its delay. With loops, the longest path without repeated nodes is NP-hard.
. Router mencari jalan kabel di kisi berisi jutaan kotak. Dijkstra menyebar ke segala arah. **A\*** mengambil titik dengan $d(v)+h(v)$ terkecil, dengan $h$ tebakan sisa jarak. ¦ A router seeks a wire's path in a grid of millions of cells. Dijkstra spreads in all directions. **A\*** takes the node with the least $d(v)+h(v)$, with $h$ a guess of the remaining distance.
{! (A* tetap benar) Kalau tebakannya **konsisten**, $h(u)\le w(u,v)+h(v)$ dan $h(\text{sasaran})=0$, A* menemukan jalan terpendek, dan cuma mengambil titik dengan $\delta(v)+h(v)\le\delta(\text{sasaran})$. ¦ (A* stays right) If the guess is **consistent**, $h(u)\le w(u,v)+h(v)$ and $h(\text{goal})=0$, A* finds a shortest path, and only takes nodes with $\delta(v)+h(v)\le\delta(\text{goal})$.
. **Asumsi:** $w\ge0$. ¦ **Assumption:** $w\ge0$.
. Ganti bobot jadi $w'(u,v)=w(u,v)-h(u)+h(v)\ge0$. Panjang jalan dari $s$ ke $v$ berubah sebanyak $h(v)-h(s)$, sama untuk **semua** jalan ke $v$. Jadi yang terpendek tetap terpendek. ¦ Replace the weights by $w'(u,v)=w(u,v)-h(u)+h(v)\ge0$. The length of a path from $s$ to $v$ changes by $h(v)-h(s)$, the same for **all** paths to $v$. So the shortest stays shortest.
. Dijkstra dengan $w'$ mengurutkan menurut $d(v)+h(v)-h(s)$: persis urutan A* ✓. Dan ia mengambil titik menurut urutan itu sampai sasaran, tempat $h=0$. $\blacksquare$ ¦ Dijkstra with $w'$ orders by $d(v)+h(v)-h(s)$: exactly the order of A* ✓. And it takes nodes in that order until the goal, where $h=0$. $\blacksquare$
. **Batas berlakunya:** tebakan yang terlalu besar bisa memberi jalan yang salah. $h=0$ mengembalikan Dijkstra. ¦ **Where it stops:** a guess that is too large can give a wrong path. $h=0$ brings back Dijkstra.
}
$ jalur.py
> jalur
. Panjangnya selalu sama. Dengan tebakan jarak Manhattan ia mengunjungi 200 kotak, bukan 2575. Makin banyak halangan, makin sedikit gunanya. ¦ The length is always the same. With the Manhattan distance as a guess it visits 200 cells, not 2575. The more obstacles, the less it helps.
& ag-duga Kotak yang diambil di kisi kosong tanpa batas, sasaran di jarak $L$ pada satu garis dan sasaran di diagonal. Penggeser: tebakan dikali $\alpha$. ¦ Cells taken in an empty endless grid, with the goal at distance $L$ along a line and along the diagonal. Slider: the guess multiplied by $\alpha$.
# Tantangan ¦ Challenges
{ (Pipa tersempit) Tiap sisi punya kapasitas. Cari jalan dari $s$ ke $t$ yang kapasitas **terkecilnya** sebesar mungkin. ¦ (The widest path) Each edge has a capacity. Find a path from $s$ to $t$ whose **smallest** capacity is as large as possible.
. Dijkstra dengan $b(v)=\max\min(b(u),c(u,v))$, dan selalu ambil yang terbesar. Buktinya sama: memperpanjang jalan nggak pernah menaikkan nilainya, dan cuma itu yang dipakai dari "$w\ge0$". $\blacksquare$ ¦ Dijkstra with $b(v)=\max\min(b(u),c(u,v))$, always taking the largest. The proof is the same: extending a path never raises its value, and that is all "$w\ge0$" was used for. $\blacksquare$
}
{ (Berapa jalan terpendek?) Hitung banyaknya jalan terpendek dari $s$ ke tiap titik, semua bobot $>0$. Berapa untuk pojok ke pojok kisi $8\times8$ kotak titik ($7$ langkah tiap arah)? ¦ (How many shortest paths?) Count the shortest paths from $s$ to every node, all weights $>0$. How many from corner to corner of an $8\times8$ grid of nodes ($7$ steps each way)?
. Sesudah Dijkstra, sisi dengan $d(u)+w=d(v)$ membentuk graf tanpa lingkaran, karena $d$ naik di tiap sisi. Menurut urutan $d$: $N(v)=\sum N(u)$ atas sisi itu. ¦ After Dijkstra, the edges with $d(u)+w=d(v)$ form a graph without loops, as $d$ rises along each. In order of $d$: $N(v)=\sum N(u)$ over those edges.
. Di kisi: $\binom{14}7=3432$. Router punya sebanyak itu pilihan yang sama pendek, dan memakainya untuk menghindari kemacetan. $\blacksquare$ ¦ In the grid: $\binom{14}7=3432$. A router has that many equally short choices, and uses them to avoid congestion. $\blacksquare$
}
{ (Belokan itu mahal) Tiap via (ganti arah) di router berharga 3 langkah. Bagaimana memasukkannya tanpa algoritma baru? Berapa titik di kisi $k\times k$? ¦ (Turns are costly) Each via (change of direction) in a router costs 3 steps. How do you include it without a new algorithm? How many nodes for a $k\times k$ grid?
. Biaya belokan bergantung pada arah datang, jadi arah itu harus masuk ke **keadaan**: titik $(x,y,\text{mendatar/tegak})$, dengan sisi berharga 3 di antara keduanya. $2k^2$ titik. ¦ A turn's cost depends on the direction you came from, so that direction must join the **state**: nodes $(x,y,\text{horizontal/vertical})$, with an edge of cost 3 between the two. $2k^2$ nodes.
. Itu juga gambaran nyatanya: dua lapis logam, masing-masing satu arah, dan via di antaranya. $\blacksquare$ ¦ That is also the real picture: two metal layers, each with one direction, and vias between. $\blacksquare$
}
? Kenapa Dijkstra gagal dengan bobot negatif? ¦ Why does Dijkstra fail with negative weights?
+ Jalan yang lebih panjang sekarang bisa jadi lebih pendek nanti ¦ A path that is longer now may become shorter later
- Heap nggak bisa menyimpan bilangan negatif ¦ A heap cannot store negative numbers
- Jaraknya jadi pecahan ¦ Distances become fractions
- Ia jadi terlalu lambat ¦ It becomes too slow
^ Titik diambil terlalu cepat. ¦ A node is taken too early.
? Putaran ke-$n$ Bellman-Ford masih memperbaiki sebuah jarak. Artinya? ¦ Round $n$ of Bellman-Ford still improves a distance. That means?
+ Ada lingkaran negatif yang bisa dicapai ¦ A negative loop can be reached
- Butuh satu putaran lagi ¦ One more round is needed
- Grafnya nggak terhubung ¦ The graph is not connected
- Semua bobotnya positif ¦ All weights are positive
^ Jalan terpendek tanpa pengulangan selesai sesudah $n-1$. ¦ Shortest paths without repeats are done after $n-1$.
? Saat tiba sebuah gerbang dalam analisis waktu statis? ¦ A gate's arrival time in static timing analysis?
+ Maksimum atas masukannya, ditambah tundanya ¦ The maximum over its inputs, plus its delay
- Minimum atas masukannya, ditambah tundanya ¦ The minimum over its inputs, plus its delay
- Jumlah semua masukannya ¦ The sum of all its inputs
- Banyaknya gerbang sebelum ia ¦ The number of gates before it
^ Untuk setup. Untuk hold, minimumnya yang dipakai. ¦ For setup. For hold it is the minimum.
? Kisi dengan empat arah. Tebakan mana yang konsisten dan terkuat? ¦ A grid with four directions. Which guess is consistent and strongest?
+ $|\Delta x|+|\Delta y|$
- $\sqrt{\Delta x^2+\Delta y^2}$
- $2(|\Delta x|+|\Delta y|)$
- 0
^ Yang ketiga terlalu besar; yang kedua dan keempat sah tapi lebih lemah. ¦ The third is too large; the second and fourth are valid but weaker.
? Jarak antara **semua** pasangan di graf tanpa bobot, $n$ titik dan $m$ sisi. Cara yang baik? ¦ Distances between **all** pairs in an unweighted graph of $n$ nodes and $m$ edges. A good way?
+ BFS dari tiap titik, $O(n(n+m))$ ¦ BFS from every node, $O(n(n+m))$
- Bellman-Ford dari tiap titik, $O(n^2m)$ ¦ Bellman-Ford from every node, $O(n^2m)$
- Satu DFS ¦ One DFS
- Urutan topologis ¦ A topological order
^ Untuk graf jarang itu jauh di bawah $n^3$. ¦ For sparse graphs that is far below $n^3$.
? Ke semua bobot ditambahkan 10 supaya nggak negatif. Apa yang salah? ¦ 10 is added to all weights to remove negatives. What is wrong?
+ Jalan dengan sisi lebih banyak bertambah lebih banyak ¦ Paths with more edges grow by more
- Nggak ada ¦ Nothing
- Jaraknya cuma bergeser 10 ¦ Distances just shift by 10
- Heapnya meluap ¦ The heap overflows
^ Pergeseran yang benar memakai beda potensial: $w-h(u)+h(v)$. ¦ The right shift uses a potential difference: $w-h(u)+h(v)$.
`),

lesson('ag-selisih', 'ag-jaringan', 'Semua pasangan dan kendala selisih ¦ All pairs and difference constraints', 'Floyd-Warshall, bobot yang digeser tanpa mengubah jawabannya, dan sistem pertidaksamaan yang ternyata soal jalur terpendek: skew clock yang berguna. ¦ Floyd-Warshall, weights shifted without changing the answer, and a system of inequalities that turns out to be a shortest path problem: useful clock skew.', String.raw`
. Pilih saat tiba clock $s_1,\dots,s_n$ supaya chip secepat mungkin. Syaratnya pertidaksamaan seperti $s_u-s_v\le T-900$. Kelihatannya butuh pemrograman linear. Ternyata cuma jalur terpendek. ¦ Choose clock arrival times $s_1,\dots,s_n$ to make a chip as fast as possible. The conditions are inequalities like $s_u-s_v\le T-900$. It looks like linear programming. It turns out to be just shortest paths.
# Semua pasangan ¦ All pairs
{! (Floyd-Warshall) Mulai dengan $D_{ij}=w(i,j)$ dan $D_{ii}=0$. Untuk $k=1..n$: $D_{ij}\leftarrow\min(D_{ij},D_{ik}+D_{kj})$. Hasilnya semua jarak terpendek, dalam $n^3$ langkah. ¦ (Floyd-Warshall) Start with $D_{ij}=w(i,j)$ and $D_{ii}=0$. For $k=1..n$: $D_{ij}\leftarrow\min(D_{ij},D_{ik}+D_{kj})$. The result is all shortest distances, in $n^3$ steps.
. **Asumsi:** nggak ada lingkaran negatif. ¦ **Assumption:** no negative loops.
. Invarian: sesudah putaran $k$, $D_{ij}$ adalah jarak terpendek yang titik antaranya cuma dari $1..k$. ¦ Invariant: after round $k$, $D_{ij}$ is the shortest distance using only $1..k$ as intermediate nodes.
. Jalan terpendek seperti itu entah nggak melewati $k$, entah melewatinya sekali: potong di $k$, dan kedua bagiannya cuma memakai $1..k-1$ ✓. ¦ Such a shortest path either avoids $k$, or passes it once: cut at $k$, and both parts use only $1..k-1$ ✓.
. Menimpa di tempat aman: $D_{ik}$ dan $D_{kj}$ nggak berubah di putaran $k$, karena $D_{kk}=0$. $\blacksquare$ ¦ Overwriting in place is safe: $D_{ik}$ and $D_{kj}$ do not change in round $k$, since $D_{kk}=0$. $\blacksquare$
. **Batas berlakunya:** $k$ harus loop **terluar**. Untuk graf jarang, Dijkstra dari tiap titik lebih murah. ¦ **Where it stops:** $k$ must be the **outermost** loop. For sparse graphs, Dijkstra from every node is cheaper.
}
{= $n=2000$ titik, $m=8000$ sisi. Bandingkan $n^3$ dengan $n\,m\log_2n$. ¦ $n=2000$ nodes, $m=8000$ edges. Compare $n^3$ with $n\,m\log_2n$.
. $8\cdot10^9$ lawan $2000\cdot8000\cdot10.97=1.75\cdot10^8$: 46 kali. Kalau bobotnya ada yang negatif, geser dulu (tantangan pertama). ¦ $8\cdot10^9$ against $2000\cdot8000\cdot10.97=1.75\cdot10^8$: 46 times. If some weights are negative, shift them first (the first challenge).
}
# Kendala selisih ¦ Difference constraints
{! (Kendala selisih) Sistem $x_v-x_u\le w_{uv}$ punya jawaban tepat kalau graf dengan sisi $u\to v$ berbobot $w_{uv}$ nggak punya lingkaran negatif. Jarak terpendek adalah jawabannya. ¦ (Difference constraints) A system $x_v-x_u\le w_{uv}$ has a solution exactly if the graph with edges $u\to v$ of weight $w_{uv}$ has no negative loop. Shortest distances are a solution.
. **Asumsi:** tiap kendala menyangkut selisih dua peubah. ¦ **Assumption:** each constraint is about a difference of two variables.
. ⇒ Jumlahkan kendalanya sepanjang lingkaran: ruas kiri jadi 0, jadi $0\le\sum w$ ✓. ¦ ⇒ Add the constraints along a loop: the left side becomes 0, so $0\le\sum w$ ✓.
. ⇐ Tambahkan titik $s$ dengan sisi 0 ke semua titik. Itu nggak membuat lingkaran baru. Jarak $d$ dari $s$ ada, dan $d(v)\le d(u)+w_{uv}$ untuk tiap sisi: itulah kendalanya. $\blacksquare$ ¦ ⇐ Add a node $s$ with edges of 0 to all nodes. That creates no new loop. Distances $d$ from $s$ exist, and $d(v)\le d(u)+w_{uv}$ for each edge: exactly the constraints. $\blacksquare$
. **Bonusnya:** kalau semua $w$ bulat, jawabannya bulat. Dan lingkaran negatif adalah **sertifikat** bahwa jawabannya nggak ada. ¦ **A bonus:** if all $w$ are integers, so is the solution. And a negative loop is a **certificate** that no solution exists.
}
{= $x_2-x_1\le3$, $x_3-x_2\le-2$, $x_1-x_3\le-2$. Ada jawabannya? Kalau yang terakhir jadi $\le0$? ¦ $x_2-x_1\le3$, $x_3-x_2\le-2$, $x_1-x_3\le-2$. Is there a solution? And if the last becomes $\le0$?
. Lingkaran $1\to2\to3\to1$: $3-2-2=-1<0$. Nggak ada. ¦ The loop $1\to2\to3\to1$: $3-2-2=-1<0$. None.
. Dengan 0 jumlahnya $1\ge0$. Dari $s$: $d_1=0$, $d_2=0$, $d_3=-2$. Tapi $x_1\le x_3+0=-2$, lalu $x_2\le1$ (tetap 0), dan $x_3\le-2$ ✓: $(-2,0,-2)$. ¦ With 0 the sum is $1\ge0$. From $s$: $d_1=0$, $d_2=0$, $d_3=-2$. But $x_1\le x_3+0=-2$, then $x_2\le1$ (stays 0), and $x_3\le-2$ ✓: $(-2,0,-2)$.
}
# Skew yang berguna ¦ Useful skew
. Clock tiba di flip-flop $u$ pada saat $s_u$. Untuk jalur $u\to v$ dengan tunda terlama $D$ (termasuk setup) dan tersingkat $d$ (dikurangi hold): ¦ The clock reaches flip-flop $u$ at time $s_u$. For a path $u\to v$ with longest delay $D$ (setup included) and shortest $d$ (less hold):
= s_u+D\le s_v+T\quad(\text{setup}),\qquad s_u+d\ge s_v\quad(\text{hold})
. Dua-duanya kendala selisih. Jadi periode $T$ mungkin tepat kalau grafnya nggak punya lingkaran negatif. ¦ Both are difference constraints. So a period $T$ is possible exactly if the graph has no negative loop.
{! (Batas periode) Periode terpendek dengan skew bebas adalah yang terbesar, atas semua lingkaran di graf kendala dengan $a\ge1$ sisi setup, dari $\frac{\sum D-\sum d}{a}$. ¦ (The limit on the period) The shortest period with free skew is the largest, over all loops in the constraint graph with $a\ge1$ setup edges, of $\frac{\sum D-\sum d}{a}$.
. **Asumsi:** skew boleh berapa saja, dan $d\ge0$. ¦ **Assumption:** any skew is allowed, and $d\ge0$.
. Sisi setup berjalan mundur, $v\to u$, dengan bobot $T-D$. Sisi hold maju, $u\to v$, dengan bobot $d$. Jumlah sebuah lingkaran $aT-\sum D+\sum d$, dan harus $\ge0$. Lingkaran yang cuma berisi hold jumlahnya $\ge0$ sendiri ✓. $\blacksquare$ ¦ Setup edges run backwards, $v\to u$, with weight $T-D$. Hold edges run forwards, $u\to v$, with weight $d$. A loop adds up to $aT-\sum D+\sum d$, which must be $\ge0$. Loops of hold edges alone are $\ge0$ anyway ✓. $\blacksquare$
. **Khususnya:** lingkaran yang cuma berisi setup memberi **rata-rata** tunda sepanjang lingkaran register. Skew bisa meratakan, tapi nggak bisa mengalahkan rata-rata. ¦ **In particular:** a loop of setup edges alone gives the **average** delay around a loop of registers. Skew can level things out, but cannot beat the average.
. **Batas berlakunya:** alat nyata membatasi skew, karena clock yang sengaja ditunda ikut berubah bersama suhu dan proses. ¦ **Where it stops:** real tools limit skew, since a clock delayed on purpose varies with temperature and process.
}
$ selisih.py
> selisih
. Tanpa skew jalur 950 ps yang menentukan. Dengan skew: lingkaran $0\to1\to0$ dengan rata-rata $\frac{900+600}2=750$. Yang 950 ps mendapat waktunya dari tetangganya. ¦ Without skew the path of 950 ps decides. With skew: the loop $0\to1\to0$ with average $\frac{900+600}2=750$. The 950 ps path borrows time from its neighbours.
& ag-skew Berapa paling cepat dua register yang saling menyambung, terhadap skewnya. Penggeser: tunda jalur kembali. ¦ How fast two registers feeding each other can run, against their skew. Slider: the delay of the path back.
# Tantangan ¦ Challenges
{ (Johnson) Graf jarang dengan bobot negatif tapi tanpa lingkaran negatif. Cari jarak semua pasangan dalam $O(nm\log n)$. ¦ (Johnson) A sparse graph with negative weights but no negative loop. Find all pairs' distances in $O(nm\log n)$.
. Satu kali Bellman-Ford dari titik tambahan memberi $h(v)$ dengan $h(v)\le h(u)+w(u,v)$. Bobot $w'=w+h(u)-h(v)\ge0$ mengubah semua jalan $u\leadsto v$ sebesar tetapan yang sama. ¦ One Bellman-Ford from an extra node gives $h(v)$ with $h(v)\le h(u)+w(u,v)$. Weights $w'=w+h(u)-h(v)\ge0$ change all paths $u\leadsto v$ by the same constant.
. Dijkstra $n$ kali dengan $w'$, lalu $\delta(u,v)=\delta'(u,v)-h(u)+h(v)$. $\blacksquare$ ¦ Dijkstra $n$ times with $w'$, then $\delta(u,v)=\delta'(u,v)-h(u)+h(v)$. $\blacksquare$
}
{ (Rapatkan tata letak) Kabel $1..n$ dari kiri ke kanan. Beberapa pasangan harus berjarak $\ge g_{ij}$, dan beberapa $\le L_{ij}$. Cari lebar paling kecil. ¦ (Compact a layout) Wires $1..n$ from left to right. Some pairs must be $\ge g_{ij}$ apart, and some $\le L_{ij}$. Find the smallest width.
. $x_j-x_i\ge g$ berarti $x_i-x_j\le-g$. $x_j-x_i\le L$ sudah berbentuk kendala. Nilai terkecil dari $x_n-x_1$ adalah **jalan terpanjang** dari 1 ke $n$ dengan sisi $g$ maju dan $-L$ mundur, yaitu jarak terpendek dengan tanda dibalik. ¦ $x_j-x_i\ge g$ means $x_i-x_j\le-g$. $x_j-x_i\le L$ already has the form. The least $x_n-x_1$ is the **longest path** from 1 to $n$ with edges $g$ forwards and $-L$ backwards, a shortest distance with signs reversed.
. Batas bawahnya: jumlahkan kendala sepanjang jalan itu. Tercapai: taruh tiap kabel di jarak terpanjangnya dari 1. Lingkaran positif berarti aturannya saling bertentangan. $\blacksquare$ ¦ The lower bound: add the constraints along that path. It is reached: put each wire at its longest distance from 1. A positive loop means the rules contradict each other. $\blacksquare$
}
{ (Pangkat min-plus) Definisikan $(A\otimes B)_{ij}=\min_k(A_{ik}+B_{kj})$. Tunjukkan $W^{\otimes k}$ (dengan $W_{ii}=0$) memberi jarak dengan paling banyak $k$ sisi. Berapa perkalian untuk semua jarak dengan $n=1000$? ¦ (Min-plus powers) Define $(A\otimes B)_{ij}=\min_k(A_{ik}+B_{kj})$. Show that $W^{\otimes k}$ (with $W_{ii}=0$) gives distances with at most $k$ edges. How many products for all distances with $n=1000$?
. Induksi: jalan dengan $\le k+l$ sisi terpotong jadi $\le k$ dan $\le l$. Perkaliannya asosiatif karena $+$ tersebar atas $\min$, seperti $\times$ atas $+$ di [matriks biasa](#/math/lessons/la-markov). ¦ Induction: a path of $\le k+l$ edges splits into $\le k$ and $\le l$. The product is associative since $+$ distributes over $\min$, as $\times$ over $+$ for [ordinary matrices](#/math/lessons/la-markov).
. Kuadratkan 10 kali: $2^{10}\ge999$. Tiap perkalian $n^3$, dan bisa seluruhnya paralel di [larik sistolik](#/chips/lessons/al-saraf). $\blacksquare$ ¦ Square 10 times: $2^{10}\ge999$. Each product takes $n^3$, and can run entirely in parallel on a [systolic array](#/chips/lessons/al-saraf). $\blacksquare$
}
? Kenapa $k$ harus loop terluar di Floyd-Warshall? ¦ Why must $k$ be the outermost loop in Floyd-Warshall?
+ Invariannya tentang titik antara $1..k$ untuk semua pasangan sekaligus ¦ The invariant is about intermediates $1..k$ for all pairs at once
- Supaya cache lebih baik ¦ For better caching
- Supaya bisa berhenti lebih awal ¦ To stop earlier
- Urutannya nggak penting ¦ The order does not matter
^ $D_{ik}$ harus sudah lengkap untuk $1..k-1$. ¦ $D_{ik}$ must be complete for $1..k-1$ already.
? Bagaimana melihat lingkaran negatif sesudah Floyd-Warshall? ¦ How do you see a negative loop after Floyd-Warshall?
+ Suatu $D_{ii}<0$ ¦ Some $D_{ii}<0$
- Suatu $D_{ij}<0$ ¦ Some $D_{ij}<0$
- $D$ nggak simetris ¦ $D$ is not symmetric
- Nggak bisa ¦ You cannot
^ Jalan dari $i$ kembali ke $i$ yang lebih pendek dari diam. ¦ A path from $i$ back to $i$ shorter than staying.
? Tiga register dalam lingkaran, tunda setup 300, 500, 700 ps. Batas bawah periode dengan skew? ¦ Three registers in a loop, setup delays 300, 500, 700 ps. The lower bound on the period with skew?
+ 500 ps
- 700 ps
- 300 ps
- 1500 ps
^ Rata-ratanya. Hold bisa menaikkannya. ¦ The average. Hold may raise it.
? $x_a-x_b\le5$ menjadi sisi? ¦ $x_a-x_b\le5$ becomes which edge?
+ $b\to a$ berbobot 5 ¦ $b\to a$ with weight 5
- $a\to b$ berbobot 5 ¦ $a\to b$ with weight 5
- $a\to b$ berbobot $-5$ ¦ $a\to b$ with weight $-5$
- $b\to a$ berbobot $-5$ ¦ $b\to a$ with weight $-5$
^ $x_a\le x_b+5$ dibaca "sampai di $a$ lewat $b$". ¦ $x_a\le x_b+5$ reads "reach $a$ through $b$".
? Semua $x$ di jawaban ditambah 7. Apa yang terjadi? ¦ All $x$ in a solution are raised by 7. What happens?
+ Tetap jawaban ¦ It is still a solution
- Semua kendala dilanggar ¦ All constraints are broken
- Cuma sah kalau $w\ge0$ ¦ Only valid if $w\ge0$
- Periodenya bertambah 7 ¦ The period grows by 7
^ Cuma selisihnya yang penting: chip nggak peduli kapan jam nolnya. ¦ Only differences matter: a chip does not care when time zero is.
? Kendala $x_1+x_2\le4$ bisakah masuk ke sistem ini langsung? ¦ Can the constraint $x_1+x_2\le4$ enter this system directly?
+ Nggak, itu jumlah, bukan selisih ¦ No, it is a sum, not a difference
- Ya, sisi berbobot 4 ¦ Yes, an edge of weight 4
- Ya, sisi berbobot $-4$ ¦ Yes, an edge of weight $-4$
- Ya, dua sisi berbobot 2 ¦ Yes, two edges of weight 2
^ Di sepanjang lingkaran peubahnya nggak akan saling menghapus. ¦ Along a loop the variables would not cancel.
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
