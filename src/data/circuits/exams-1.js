// Exam problems: networks and theorems, transients, AC.
import { dots, el, exam, gnd, part, r, w } from './exam.js';

const { PI, sqrt, exp, log, atan2 } = Math;

const cubeEls = (() => {
  const out = [[0, 0], [6, 0], [6, 6], [0, 6]];
  const inn = [[2, 2], [4, 2], [4, 4], [2, 4]];
  return [
    ...out.map((a, i) => el('R', a, out[(i + 1) % 4])), ...inn.map((a, i) => el('R', a, inn[(i + 1) % 4])), ...out.map((a, i) => el('R', a, inn[i])),
    ...['A', 'B', 'C', 'D'].map((t, i) => ({ k: 'dot', at: out[i], t, side: i > 1 ? -1 : 1 })), ...['E', 'F', 'G', 'H'].map((t, i) => ({ k: 'dot', at: inn[i], t, side: i > 1 ? -1 : 1 })),
  ];
})();
const gridEls = [0, 2, 4].flatMap((y) => [0, 2, 4].flatMap((x) => [
  ...(x < 4 ? [el('R', [x, y], [x + 2, y])] : w([4, y], [4.7, y])), ...(y < 4 ? [el('R', [x, y], [x, y + 2])] : w([x, 4], [x, 4.7])),
  ...(x ? [] : w([0, y], [-0.7, y])), ...(y ? [] : w([x, 0], [x, -0.7])), { k: 'dot', at: [x, y] },
]));

const par = (a, b) => (a * b) / (a + b);

export const NETWORKS = [
  exam('kubus', 'teorema', 35, ['Kubus dari dua belas resistor', 'A cube of twelve resistors'],
    [r`Dua belas resistor yang sama, masing-masing $R=12$ Ω, dipasang sebagai rusuk sebuah kubus. Di setiap titik sudut, ketiga resistor yang bertemu disambung menjadi satu simpul. Jadi ada 8 simpul.

Keempat sudut A, B, C, D adalah satu sisi kubus, berurutan mengelilinginya. Keempat sudut E, F, G, H adalah sisi di seberangnya, dan setiap sudut terhubung dengan pasangannya: A dengan E, B dengan F, C dengan G, D dengan H. Di gambar, kubusnya digepengkan: persegi luar adalah ABCD dan persegi dalam EFGH.

**Hambatan antara dua titik** berarti perbandingan tegangan dan arus kalau sumber dipasang di antara kedua titik itu, sedangkan titik lain tidak dihubungkan ke mana-mana.`,
    r`Twelve equal resistors, each $R=12$ Ω, are mounted as the edges of a cube. At every corner the three resistors that meet are joined into one node. So there are 8 nodes.

The corners A, B, C, D form one face of the cube, in order around it. The corners E, F, G, H form the opposite face, and each corner is connected to its partner: A to E, B to F, C to G, D to H. In the drawing the cube is flattened: the outer square is ABCD and the inner one EFGH.

The **resistance between two points** means the ratio of voltage to current when a source is connected between these two points, while all other points are left unconnected.`],
    { els: cubeEls, netlist: 'I1 0 A 1\nR1 A B 12\nR2 B C 12\nR3 C D 12\nR4 D A 12\nR5 E F 12\nR6 F 0 12\nR7 0 H 12\nR8 H E 12\nR9 A E 12\nR10 B F 12\nR11 C 0 12\nR12 D H 12' },
    [r`Carilah titik-titik yang pasti bertegangan sama karena simetri. Di antara titik seperti itu tidak ada arus, jadi mereka boleh disambung menjadi satu simpul tanpa mengubah apa pun. Untuk satu rusuk, pakai superposisi arus: masukkan arus di satu titik dan ambil merata dari semua titik.`, r`Look for points that must be at the same voltage by symmetry. No current flows between such points, so they may be joined into one node without changing anything. For a single edge, use superposition of currents: feed current into one point and take it out equally from all points.`],
    part([r`Berapa hambatan antara A dan G, yaitu dua ujung diagonal ruang?`, r`What is the resistance between A and G, the two ends of a space diagonal?`], 'Ω', (5 / 6) * 12, [r`**Langkah 1.** Masukkan arus $I$ di A dan ambil di G. Ketiga rusuk yang keluar dari A setara terhadap diagonal AG, jadi masing-masing membawa $\frac I3$.

**Langkah 2.** Di ujung rusuk itu arusnya bertemu dua rusuk yang juga setara, jadi terbagi menjadi $\frac I6$ dan $\frac I6$. Akhirnya ketiga rusuk yang masuk ke G masing-masing membawa $\frac I3$.

**Langkah 3.** Jumlahkan tegangan sepanjang satu jalan dari A ke G, yang melewati tiga rusuk:
$$V=IR\left(\tfrac13+\tfrac16+\tfrac13\right)=\tfrac56IR$$
Jadi $R_{AG}=\frac56\cdot12=10$ Ω.`, r`**Step 1.** Feed the current $I$ into A and take it out at G. The three edges leaving A are equivalent with respect to the diagonal AG, so each carries $\frac I3$.

**Step 2.** At the end of such an edge the current meets two edges that are again equivalent, so it divides into $\frac I6$ and $\frac I6$. Finally the three edges entering G each carry $\frac I3$.

**Step 3.** Add the voltages along one path from A to G, which passes three edges:
$$V=IR\left(\tfrac13+\tfrac16+\tfrac13\right)=\tfrac56IR$$
So $R_{AG}=\frac56\cdot12=10$ Ω.`]),
    part([r`Berapa hambatan antara A dan C, yaitu dua ujung diagonal sebuah sisi?`, r`What is the resistance between A and C, the two ends of a diagonal of a face?`], 'Ω', 0.75 * 12, [r`**Langkah 1.** Bidang yang melewati B, D, F, dan H menukar A dengan C seperti cermin. Kalau A bertegangan $V$ dan C bertegangan 0, maka karena simetri keempat titik di bidang itu tepat bertegangan $\frac V2$. Jadi keempatnya boleh disambung menjadi satu simpul.

**Langkah 2.** Hitung hambatan dari A ke simpul itu. Ada dua rusuk langsung, AB dan AD, yang paralel: $\frac R2$. Ada juga jalan lewat E: rusuk AE, lalu EF dan EH yang paralel, jadi $R+\frac R2=\frac32R$.
$$\tfrac12R\parallel\tfrac32R=\tfrac38R$$

**Langkah 3.** Dari simpul itu ke C keadaannya sama. Jadi $R_{AC}=2\cdot\frac38R=\frac34R=9$ Ω.`, r`**Step 1.** The plane through B, D, F and H exchanges A and C like a mirror. If A is at $V$ and C at 0, then by symmetry the four points in that plane are exactly at $\frac V2$. So these four may be joined into one node.

**Step 2.** Find the resistance from A to that node. There are two direct edges, AB and AD, in parallel: $\frac R2$. There is also a path through E: the edge AE, then EF and EH in parallel, so $R+\frac R2=\frac32R$.
$$\tfrac12R\parallel\tfrac32R=\tfrac38R$$

**Step 3.** From that node to C things are the same. So $R_{AC}=2\cdot\frac38R=\frac34R=9$ Ω.`]),
    part([r`Berapa hambatan antara A dan B, yaitu dua ujung satu rusuk?`, r`What is the resistance between A and B, the two ends of one edge?`], 'Ω', 7, [r`**Langkah 1.** Masukkan arus $I$ di A dan ambil $\frac I8$ dari **setiap** simpul, termasuk A sendiri. Arus bersih yang keluar dari A lewat ketiga rusuknya $\frac78I$, dan karena simetri setiap rusuk membawa $\frac7{24}I$. Jadi rusuk AB membawa $\frac7{24}I$ dari A ke B.

**Langkah 2.** Sekarang ambil arus $I$ di B dan masukkan $\frac I8$ di setiap simpul. Dengan alasan yang sama rusuk AB membawa $\frac7{24}I$, lagi-lagi dari A ke B.

**Langkah 3.** Jumlahkan kedua keadaan itu. Arus $\frac I8$ saling menghapus di setiap simpul, dan tinggal $I$ yang masuk di A dan keluar di B. Rusuk AB membawa $\frac7{12}I$, jadi
$$V_{AB}=\tfrac7{12}IR\quad\Rightarrow\quad R_{AB}=\tfrac7{12}\cdot12=7\ \Omega$$`, r`**Step 1.** Feed the current $I$ into A and take $\frac I8$ out of **every** node, including A itself. The net current leaving A through its three edges is $\frac78I$, and by symmetry each edge carries $\frac7{24}I$. So the edge AB carries $\frac7{24}I$ from A to B.

**Step 2.** Now take the current $I$ out at B and feed $\frac I8$ into every node. By the same argument the edge AB carries $\frac7{24}I$, again from A to B.

**Step 3.** Add the two situations. The currents $\frac I8$ cancel at every node, and what remains is $I$ entering at A and leaving at B. The edge AB carries $\frac7{12}I$, so
$$V_{AB}=\tfrac7{12}IR\quad\Rightarrow\quad R_{AB}=\tfrac7{12}\cdot12=7\ \Omega$$`]),
    part([r`Resistor di rusuk AB putus. Berapa hambatan antara A dan B sekarang?`, r`The resistor on the edge AB breaks. What is the resistance between A and B now?`], 'Ω', 1 / (1 / 7 - 1 / 12), [r`Sebelum putus, resistor AB terpasang paralel dengan seluruh sisa kubus. Sebut hambatan sisa itu $R'$. Maka
$$\frac17=\frac1{12}+\frac1{R'}\quad\Rightarrow\quad\frac1{R'}=\frac{12-7}{84}=\frac5{84}$$
Jadi $R'=16.8$ Ω. Analisisnya tidak perlu diulang dari awal.`, r`Before the break, the resistor AB was in parallel with the whole rest of the cube. Call the resistance of that rest $R'$. Then
$$\frac17=\frac1{12}+\frac1{R'}\quad\Rightarrow\quad\frac1{R'}=\frac{12-7}{84}=\frac5{84}$$
So $R'=16.8$ Ω. There is no need to start the analysis again.`])),

  exam('kisi', 'teorema', 50, ['Kisi resistor yang tak berhingga', 'An infinite grid of resistors'],
    [r`Bayangkan kertas kotak-kotak yang terbentang tanpa batas ke segala arah. Setiap ruas garis di antara dua titik potong yang bertetangga adalah resistor $R=1$ kΩ, dan setiap titik potong adalah simpul. Jadi setiap simpul terhubung ke empat tetangganya. Gambar menunjukkan sepotong kecilnya.

Simpul diberi nama dengan koordinat bilangan bulat $(m,n)$. Kita menulis $R(m,n)$ untuk hambatan antara simpul $(0,0)$ dan simpul $(m,n)$. Karena semua simpul setara, hambatan antara dua simpul mana pun hanya bergantung pada selisih koordinatnya.

Anggap bahwa kalau arus dimasukkan di satu simpul saja, arus itu menyebar ke segala arah dan keluar di tempat yang sangat jauh, dan bahwa tegangan semua titik yang sangat jauh itu sama.`,
    r`Imagine squared paper extending without limit in all directions. Every line segment between two neighbouring crossings is a resistor $R=1$ kΩ, and every crossing is a node. So each node is connected to four neighbours. The drawing shows a small piece.

The nodes are named by whole-number coordinates $(m,n)$. We write $R(m,n)$ for the resistance between node $(0,0)$ and node $(m,n)$. As all nodes are equivalent, the resistance between any two nodes depends only on the difference of their coordinates.

Assume that a current fed into a single node spreads out in all directions and leaves very far away, and that all these far points are at the same voltage.`],
    { els: gridEls },
    [r`Untuk simpul bertetangga, jumlahkan dua keadaan: arus $I$ masuk di satu simpul dan keluar di jauh, dan arus $I$ masuk dari jauh dan keluar di simpul lain. Untuk bagian terakhir, tulis KCL di simpul $(1,0)$.`, r`For neighbouring nodes, add two situations: a current $I$ entering at one node and leaving far away, and a current $I$ coming from far away and leaving at the other node. For the last part, write KCL at node $(1,0)$.`],
    part([r`Berapa $R(1,0)$, hambatan antara dua simpul yang bertetangga?`, r`What is $R(1,0)$, the resistance between two neighbouring nodes?`], 'Ω', 500, [r`**Langkah 1.** Masukkan $I$ di $(0,0)$ dan biarkan keluar di jauh. Karena simetri, arusnya terbagi rata ke empat resistor, jadi resistor menuju $(1,0)$ membawa $\frac I4$.

**Langkah 2.** Keadaan kedua: arus $I$ datang dari jauh dan diambil di $(1,0)$. Lewat keempat resistornya masing-masing masuk $\frac I4$, termasuk dari $(0,0)$ ke $(1,0)$.

**Langkah 3.** Jumlahkan. Sekarang $I$ masuk di $(0,0)$ dan keluar di $(1,0)$, dan di jauh tidak ada arus. Resistor di antaranya membawa $\frac I2$, jadi tegangannya $\frac{IR}2$ dan $R(1,0)=\frac R2=500$ Ω.`, r`**Step 1.** Feed $I$ into $(0,0)$ and let it leave far away. By symmetry the current divides equally among four resistors, so the one towards $(1,0)$ carries $\frac I4$.

**Step 2.** Second situation: a current $I$ comes from far away and is taken out at $(1,0)$. Through each of its four resistors $\frac I4$ arrives, including that from $(0,0)$ to $(1,0)$.

**Step 3.** Add them. Now $I$ enters at $(0,0)$ and leaves at $(1,0)$, and far away there is no current. The resistor between the two carries $\frac I2$, so its voltage is $\frac{IR}2$ and $R(1,0)=\frac R2=500$ Ω.`]),
    part([r`Resistor yang langsung menghubungkan $(0,0)$ dan $(1,0)$ dicabut. Berapa hambatan antara kedua simpul itu sekarang?`, r`The resistor that directly joins $(0,0)$ and $(1,0)$ is removed. What is the resistance between the two nodes now?`], 'Ω', 1000, [r`Sebelum dicabut, resistor $R$ itu paralel dengan sisa kisi, yang hambatannya kita sebut $R'$. Dari bagian (a):
$$\frac1R+\frac1{R'}=\frac2R\quad\Rightarrow\quad R'=R=1000\ \Omega$$`, r`Before removal, that resistor $R$ was in parallel with the rest of the grid, whose resistance we call $R'$. From part (a):
$$\frac1R+\frac1{R'}=\frac2R\quad\Rightarrow\quad R'=R=1000\ \Omega$$`]),
    part([r`Berapa $R(1,1)$, hambatan antara dua simpul yang bertetangga secara diagonal?`, r`What is $R(1,1)$, the resistance between two nodes that are diagonal neighbours?`], 'Ω', 2000 / PI, [r`Simetri saja tidak cukup, jadi kita selesaikan persamaan seluruh kisinya.

**Langkah 1.** Misalkan arus $I$ masuk di $(0,0)$. KCL di setiap simpul: $4V(m,n)$ dikurangi keempat tegangan tetangganya sama dengan $IR$ di $(0,0)$ dan 0 di tempat lain. Tulis $V(m,n)$ sebagai jumlah gelombang $\cos(mx+ny)$ dengan semua $x$ dan $y$ antara $-\pi$ dan $\pi$. Satu gelombang, kalau dimasukkan ke ruas kiri, hanya dikalikan dengan $4-2\cos x-2\cos y$. Jadi bobot setiap gelombang adalah kebalikannya, dan
$$R(m,n)=\frac{2\,[V(0,0)-V(m,n)]}I=\frac R{4\pi^2}\int_{-\pi}^{\pi}\!\int_{-\pi}^{\pi}\frac{1-\cos(mx+ny)}{2-\cos x-\cos y}\,dx\,dy$$
Faktor 2 datang dari arus yang diambil di $(m,n)$, seperti di bagian (a).

**Langkah 2.** Untuk $m=n=1$ ganti variabel $u=\frac{x+y}2$ dan $v=\frac{x-y}2$. Maka $\cos x+\cos y=2\cos u\cos v$ dan $1-\cos2u=2\sin^2u$. Rata-rata terhadap $x,y$ menjadi rata-rata terhadap $u,v$:
$$R(1,1)=R\cdot\frac1{4\pi^2}\int\!\!\int\frac{\sin^2u}{1-\cos u\cos v}\,du\,dv$$

**Langkah 3.** Integral terhadap $v$ adalah integral baku $\int_{-\pi}^{\pi}\frac{dv}{1-a\cos v}=\frac{2\pi}{\sqrt{1-a^2}}$ dengan $a=\cos u$, jadi $\frac{2\pi}{|\sin u|}$. Tersisa
$$R(1,1)=\frac R{2\pi}\int_{-\pi}^{\pi}|\sin u|\,du=\frac R{2\pi}\cdot4=\frac{2R}\pi=637\ \Omega$$`, r`Symmetry alone is not enough, so we solve the equations of the whole grid.

**Step 1.** Let the current $I$ enter at $(0,0)$. KCL at every node: $4V(m,n)$ minus the four neighbouring voltages equals $IR$ at $(0,0)$ and 0 elsewhere. Write $V(m,n)$ as a sum of waves $\cos(mx+ny)$ with all $x$ and $y$ between $-\pi$ and $\pi$. A single wave, put into the left side, is merely multiplied by $4-2\cos x-2\cos y$. So the weight of each wave is the inverse of this, and
$$R(m,n)=\frac{2\,[V(0,0)-V(m,n)]}I=\frac R{4\pi^2}\int_{-\pi}^{\pi}\!\int_{-\pi}^{\pi}\frac{1-\cos(mx+ny)}{2-\cos x-\cos y}\,dx\,dy$$
The factor 2 comes from the current taken out at $(m,n)$, as in part (a).

**Step 2.** For $m=n=1$ change variables to $u=\frac{x+y}2$ and $v=\frac{x-y}2$. Then $\cos x+\cos y=2\cos u\cos v$ and $1-\cos2u=2\sin^2u$. The average over $x,y$ becomes an average over $u,v$:
$$R(1,1)=R\cdot\frac1{4\pi^2}\int\!\!\int\frac{\sin^2u}{1-\cos u\cos v}\,du\,dv$$

**Step 3.** The integral over $v$ is the standard one $\int_{-\pi}^{\pi}\frac{dv}{1-a\cos v}=\frac{2\pi}{\sqrt{1-a^2}}$ with $a=\cos u$, so $\frac{2\pi}{|\sin u|}$. What remains is
$$R(1,1)=\frac R{2\pi}\int_{-\pi}^{\pi}|\sin u|\,du=\frac R{2\pi}\cdot4=\frac{2R}\pi=637\ \Omega$$`]),
    part([r`Berapa $R(2,0)$, hambatan antara dua simpul yang berjarak dua langkah lurus?`, r`What is $R(2,0)$, the resistance between two nodes two straight steps apart?`], 'Ω', (2 - 4 / PI) * 1000, [r`**Langkah 1.** Dengan arus hanya masuk di $(0,0)$, KCL di simpul lain mana pun mengatakan bahwa tegangannya sama dengan rata-rata keempat tetangganya. Karena $R(m,n)=\frac2I[V(0,0)-V(m,n)]$, hal yang sama berlaku untuk $R(m,n)$, kecuali di $(0,0)$.

**Langkah 2.** Pakai di simpul $(1,0)$, yang bertetangga dengan $(0,0)$, $(2,0)$, $(1,1)$, dan $(1,-1)$:
$$4R(1,0)=R(0,0)+R(2,0)+2R(1,1)$$

**Langkah 3.** Dengan $R(0,0)=0$:
$$R(2,0)=4\cdot\frac R2-2\cdot\frac{2R}\pi=\left(2-\frac4\pi\right)R=727\ \Omega$$`, r`**Step 1.** With current entering only at $(0,0)$, KCL at any other node says that its voltage equals the average of its four neighbours. As $R(m,n)=\frac2I[V(0,0)-V(m,n)]$, the same holds for $R(m,n)$, except at $(0,0)$.

**Step 2.** Use this at node $(1,0)$, whose neighbours are $(0,0)$, $(2,0)$, $(1,1)$ and $(1,-1)$:
$$4R(1,0)=R(0,0)+R(2,0)+2R(1,1)$$

**Step 3.** With $R(0,0)=0$:
$$R(2,0)=4\cdot\frac R2-2\cdot\frac{2R}\pi=\left(2-\frac4\pi\right)R=727\ \Omega$$`])),

  exam('tangga', 'teorema', 35, ['Tangga tak berhingga yang rusak', 'A damaged infinite ladder'],
    [r`Sebuah tangga resistor bersambung ke kanan tanpa akhir. Setiap ruasnya terdiri dari resistor seri $R_1=1$ kΩ di rel atas, lalu resistor $R_2=2$ kΩ dari ujungnya ke ground. Simpul-simpul di rel atas dinomori 1, 2, 3, dan seterusnya dari kiri, dan $V_n$ adalah tegangan simpul ke-$n$ terhadap ground.

Sumber tegangan 16 V tanpa hambatan dalam memberi tegangan pada ujung kiri tangga, sebelum $R_1$ yang pertama. **Hambatan masukan** adalah hambatan yang dirasakan sumber itu.

Pada bagian (a) dan (b) tangganya utuh. Pada bagian (c) dan (d) resistor $R_2$ di simpul 3 putus, sehingga tidak ada lagi jalan langsung dari simpul 3 ke ground. Semua resistor lain tetap utuh.`,
    r`A ladder of resistors continues to the right without end. Each section consists of a series resistor $R_1=1$ kΩ in the upper rail, then a resistor $R_2=2$ kΩ from its end to ground. The nodes in the upper rail are numbered 1, 2, 3 and so on from the left, and $V_n$ is the voltage of node $n$ relative to ground.

A 16 V voltage source without internal resistance drives the left end of the ladder, before the first $R_1$. The **input resistance** is the resistance felt by that source.

In parts (a) and (b) the ladder is intact. In parts (c) and (d) the resistor $R_2$ at node 3 is broken, so that there is no longer a direct path from node 3 to ground. All other resistors are intact.`],
    { els: [el('V', [0, 0], [0, 2], 'V_1', '16 V'), ...[0, 1, 2].flatMap((i) => [el('R', [i * 2.4, 0], [i * 2.4 + 2.4, 0], 'R_1'), el('R', [i * 2.4 + 2.4, 0], [i * 2.4 + 2.4, 2], 'R_2'), { k: 'dot', at: [i * 2.4 + 2.4, 0], t: String(i + 1) }]), ...w([0, 2], [8.4, 2]), ...w([7.2, 0], [8.4, 0]), { k: 'term', at: [8.4, 0], t: '…' }, { k: 'term', at: [8.4, 2], t: '…' }, ...gnd([1.2, 2])],
      netlist: 'V1 s 0 16\nR1 s n1 1k\nR2 n1 0 2k\nR3 n1 n2 1k\nR4 n2 0 2k\nR5 n2 n3 1k\nR7 n3 0 2k' },
    [r`Kalau satu ruas dilepas dari tangga yang tidak berakhir, sisanya adalah tangga yang sama. Setelah kerusakan, semua yang ada di sebelah kanan simpul 3 tetap berhambatan $R_\infty$, yaitu nilai dari bagian (a).`, r`If one section is taken off an endless ladder, what remains is the same ladder. After the damage, everything to the right of node 3 still has the resistance $R_\infty$, the value from part (a).`],
    part([r`Berapa hambatan masukan $R_\infty$ tangga yang utuh?`, r`What is the input resistance $R_\infty$ of the intact ladder?`], 'Ω', 2000, [r`Lepaskan ruas pertama. Sisanya tetap tangga yang sama dengan hambatan $R_\infty$, dan paralel dengan $R_2$:
$$R_\infty=R_1+\frac{R_2R_\infty}{R_2+R_\infty}\quad\Rightarrow\quad R_\infty^2-R_1R_\infty-R_1R_2=0$$

Penyelesaian positifnya $R_\infty=\frac{R_1+\sqrt{R_1^2+4R_1R_2}}2=\frac{1+\sqrt{1+8}}2=2$ kΩ. Yang negatif tidak punya arti untuk resistor.`, r`Take off the first section. What remains is still the same ladder with resistance $R_\infty$, in parallel with $R_2$:
$$R_\infty=R_1+\frac{R_2R_\infty}{R_2+R_\infty}\quad\Rightarrow\quad R_\infty^2-R_1R_\infty-R_1R_2=0$$

The positive solution is $R_\infty=\frac{R_1+\sqrt{R_1^2+4R_1R_2}}2=\frac{1+\sqrt{1+8}}2=2$ kΩ. The negative one has no meaning for a resistor.`]),
    part([r`Berapa $V_3$ ketika tangganya utuh?`, r`What is $V_3$ when the ladder is intact?`], 'V', 2, [r`Dari simpul mana pun, bagian di kanannya berhambatan $R_2\parallel R_\infty=2\parallel2=1$ kΩ. Bersama $R_1=1$ kΩ di depannya terbentuk pembagi tegangan, jadi setiap ruas mengalikan tegangan dengan $\frac1{1+1}=\frac12$. Setelah tiga ruas $V_3=\frac{16}{2^3}=2$ V.`, r`From any node, the part to its right has the resistance $R_2\parallel R_\infty=2\parallel2=1$ kΩ. Together with the $R_1=1$ kΩ in front this forms a voltage divider, so every section multiplies the voltage by $\frac1{1+1}=\frac12$. After three sections $V_3=\frac{16}{2^3}=2$ V.`]),
    part([r`Berapa $V_3$ setelah $R_2$ di simpul 3 putus?`, r`What is $V_3$ after the $R_2$ at node 3 has broken?`], 'V', 128 / 43, [r`**Langkah 1.** Simpul 3 sekarang hanya dibebani sisa tangga di kanannya, $R_\infty=2$ kΩ. Ganti semua yang di sebelah kiri simpul 3 dengan rangkaian Thévenin, ruas demi ruas (hambatan dalam kΩ).

**Langkah 2.** Di simpul 1: $V_{th}=16\cdot\frac2{1+2}=\frac{32}3$ V dan $R_{th}=1\parallel2=\frac23$.

**Langkah 3.** Tambahkan $R_1$, jadi $\frac53$, lalu bagi dengan $R_2$ di simpul 2: $V_{th}=\frac{32}3\cdot\frac2{2+5/3}=\frac{64}{11}$ V dan $R_{th}=2\parallel\frac53=\frac{10}{11}$.

**Langkah 4.** Tambahkan $R_1$ ketiga: $\frac{21}{11}$. Bebannya 2, jadi
$$V_3=\frac{64}{11}\cdot\frac2{2+21/11}=\frac{128}{43}=2.98\ \text{V}$$`, r`**Step 1.** Node 3 is now loaded only by the rest of the ladder to its right, $R_\infty=2$ kΩ. Replace everything to the left of node 3 by its Thévenin circuit, section by section (resistances in kΩ).

**Step 2.** At node 1: $V_{th}=16\cdot\frac2{1+2}=\frac{32}3$ V and $R_{th}=1\parallel2=\frac23$.

**Step 3.** Add $R_1$, giving $\frac53$, then divide with $R_2$ at node 2: $V_{th}=\frac{32}3\cdot\frac2{2+5/3}=\frac{64}{11}$ V and $R_{th}=2\parallel\frac53=\frac{10}{11}$.

**Step 4.** Add the third $R_1$: $\frac{21}{11}$. The load is 2, so
$$V_3=\frac{64}{11}\cdot\frac2{2+21/11}=\frac{128}{43}=2.98\ \text{V}$$`]),
    part([r`Berapa hambatan masukan tangga yang rusak itu?`, r`What is the input resistance of the damaged ladder?`], 'Ω', 1000 * (1 + par(2, 1 + par(2, 3))), [r`Gabungkan dari kanan (dalam kΩ). Dari simpul 2 ke kanan: $R_1$ dan $R_\infty$ seri, $1+2=3$. Dari simpul 1 ke kanan: $1+2\parallel3=2.2$. Dari sumber: $1+2\parallel2.2=1+\frac{4.4}{4.2}=\frac{43}{21}=2.048$.

Hambatannya naik hanya 2,4%. Kerusakan yang jauh dari sumber hampir tidak terasa di masukan.`, r`Combine from the right (in kΩ). From node 2 to the right: $R_1$ and $R_\infty$ in series, $1+2=3$. From node 1 to the right: $1+2\parallel3=2.2$. From the source: $1+2\parallel2.2=1+\frac{4.4}{4.2}=\frac{43}{21}=2.048$.

The resistance rises by only 2.4%. Damage far from the source is hardly felt at the input.`], 0.005)),

  exam('dua-dependen', 'sumber-dependen', 45, ['Rangkaian dengan dua sumber dependen', 'A circuit with two dependent sources'],
    [r`Sebuah sumber tegangan independen $V_1=20$ V terhubung lewat $R_1=5$ Ω ke simpul a. Dari simpul a ada resistor $R_2=20$ Ω ke ground. Arus yang mengalir turun di $R_2$ disebut $i_x$, dan tegangan simpul a terhadap ground disebut $v_a$.

Dari simpul a ke kanan terpasang **sumber tegangan dependen** dengan tegangan $5i_x$ volt, kalau $i_x$ dinyatakan dalam ampere. Kutub positifnya di kanan. Jadi simpul b di kanannya bertegangan $v_b=v_a+5i_x$. Dari b, resistor $R_3=4$ Ω menuju terminal keluaran o.

Di antara ground dan o terpasang **sumber arus dependen** yang mendorong arus $\frac{v_a}8$ ampere **ke dalam** simpul o, kalau $v_a$ dinyatakan dalam volt.

Kita ingin tahu seperti apa rangkaian ini terlihat dari luar, di antara terminal o dan ground.`,
    r`An independent voltage source $V_1=20$ V is connected through $R_1=5$ Ω to node a. From node a a resistor $R_2=20$ Ω goes to ground. The current flowing down in $R_2$ is called $i_x$, and the voltage of node a relative to ground $v_a$.

To the right of node a there is a **dependent voltage source** with a voltage of $5i_x$ volts, with $i_x$ in amperes. Its positive pole is on the right. So node b to its right is at $v_b=v_a+5i_x$. From b, a resistor $R_3=4$ Ω leads to the output terminal o.

Between ground and o there is a **dependent current source** that pushes a current of $\frac{v_a}8$ amperes **into** node o, with $v_a$ in volts.

We want to know what this circuit looks like from outside, between terminal o and ground.`],
    { els: [el('V', [0, 0], [0, 2.2], 'V_1', '20 V'), el('R', [0, 0], [2.4, 0], 'R_1', '5 Ω'), el('R', [2.4, 0], [2.4, 2.2], 'R_2', '20 Ω'), { k: 'i', at: [2.4, 0.4], dir: 'd', t: 'i_x' }, el('VD', [4.8, 0], [2.4, 0], '5i_x'), el('R', [4.8, 0], [7.2, 0], 'R_3', '4 Ω'), el('ID', [7.2, 2.2], [7.2, 0], 'v_a/8'), ...w([7.2, 0], [8.8, 0]), ...w([0, 2.2], [8.8, 2.2]), { k: 'dot', at: [2.4, 0], t: 'a' }, ...dots([2.4, 2.2], [7.2, 0], [7.2, 2.2]), { k: 'term', at: [8.8, 0], t: 'o' }, { k: 'term', at: [8.8, 2.2] }, ...gnd([1.2, 2.2])],
      netlist: 'V1 s 0 20\nR1 s a 5\nVx a x 0\nR2 x 0 20\nH1 b a Vx 5\nR3 b o 4\nG1 0 o a 0 125m' },
    [r`Nyatakan semuanya dengan $v_a$: $i_x=\frac{v_a}{20}$, jadi $v_b=1.25v_a$. Sumber dependen tidak boleh dimatikan ketika mencari $R_{th}$. Hitung tegangan saat terbuka dan arus saat dihubung singkat.`, r`Express everything through $v_a$: $i_x=\frac{v_a}{20}$, so $v_b=1.25v_a$. Dependent sources must not be turned off when looking for $R_{th}$. Find the open-circuit voltage and the short-circuit current.`],
    part([r`Berapa tegangan Thévenin $V_{th}$ di terminal o?`, r`What is the Thévenin voltage $V_{th}$ at terminal o?`], 'V', 56, [r`**Langkah 1.** Terminalnya terbuka, jadi seluruh arus $\frac{v_a}8$ dari sumber arus mengalir ke kiri lewat $R_3$ dan sumber dependen, sampai ke simpul a.

**Langkah 2.** KCL di a: arus dari $V_1$ ditambah arus itu sama dengan arus di $R_2$:
$$\frac{20-v_a}5+\frac{v_a}8=\frac{v_a}{20}$$
Kalikan dengan 40: $160-8v_a+5v_a=2v_a$, jadi $v_a=32$ V. Nilai ini lebih besar daripada $V_1$, karena sumber dependen juga memberi energi.

**Langkah 3.** $v_b=1.25\cdot32=40$ V. Arus $\frac{32}8=4$ A lewat $R_3$ dari o ke b, jadi $V_{th}=40+4\cdot4=56$ V.`, r`**Step 1.** The terminal is open, so all the current $\frac{v_a}8$ of the current source flows left through $R_3$ and the dependent source, into node a.

**Step 2.** KCL at a: the current from $V_1$ plus this current equals the current in $R_2$:
$$\frac{20-v_a}5+\frac{v_a}8=\frac{v_a}{20}$$
Multiply by 40: $160-8v_a+5v_a=2v_a$, so $v_a=32$ V. This is larger than $V_1$, because the dependent sources supply energy too.

**Step 3.** $v_b=1.25\cdot32=40$ V. The current $\frac{32}8=4$ A passes through $R_3$ from o to b, so $V_{th}=40+4\cdot4=56$ V.`]),
    part([r`Berapa hambatan Thévenin $R_{th}$?`, r`What is the Thévenin resistance $R_{th}$?`], 'Ω', 18, [r`**Langkah 1.** Hubung singkat o ke ground, jadi $v_o=0$. Arus di $R_3$ dari b ke o adalah $\frac{1.25v_a}4$.

**Langkah 2.** KCL di a: $\frac{20-v_a}5=\frac{v_a}{20}+\frac{1.25v_a}4$. Kalikan dengan 80: $320-16v_a=4v_a+25v_a$, jadi $v_a=\frac{320}{45}=\frac{64}9$ V.

**Langkah 3.** Arus hubung singkatnya jumlah arus $R_3$ dan sumber arus: $I_{sc}=\left(\frac{1.25}4+\frac18\right)\frac{64}9=\frac{28}9$ A. Jadi
$$R_{th}=\frac{V_{th}}{I_{sc}}=56\cdot\frac9{28}=18\ \Omega$$`, r`**Step 1.** Short o to ground, so $v_o=0$. The current in $R_3$ from b to o is $\frac{1.25v_a}4$.

**Step 2.** KCL at a: $\frac{20-v_a}5=\frac{v_a}{20}+\frac{1.25v_a}4$. Multiply by 80: $320-16v_a=4v_a+25v_a$, so $v_a=\frac{320}{45}=\frac{64}9$ V.

**Step 3.** The short-circuit current is the sum of the $R_3$ current and the current source: $I_{sc}=\left(\frac{1.25}4+\frac18\right)\frac{64}9=\frac{28}9$ A. So
$$R_{th}=\frac{V_{th}}{I_{sc}}=56\cdot\frac9{28}=18\ \Omega$$`]),
    part([r`Berapa daya terbesar yang bisa diterima sebuah resistor beban di antara o dan ground?`, r`What is the greatest power that a load resistor between o and ground can receive?`], 'W', (56 * 56) / 72, [r`Menurut teorema daya maksimum bebannya harus sama dengan $R_{th}=18$ Ω, dan dayanya $\frac{V_{th}^2}{4R_{th}}=\frac{3136}{72}=43.6$ W.`, r`By the maximum power theorem the load must equal $R_{th}=18$ Ω, and the power is $\frac{V_{th}^2}{4R_{th}}=\frac{3136}{72}=43.6$ W.`]),
    part([r`Dengan beban 18 Ω itu, berapa daya yang **diberikan** oleh sumber arus dependen?`, r`With that 18 Ω load, how much power does the dependent current source **deliver**?`], 'W', (176 / 9 / 8) * 28, [r`**Langkah 1.** Dengan beban yang cocok, $v_o=\frac{V_{th}}2=28$ V.

**Langkah 2.** KCL di a, dengan arus $R_3$ dari b ke o $\frac{1.25v_a-28}4$:
$$\frac{20-v_a}5=\frac{v_a}{20}+\frac{1.25v_a-28}4$$
Kalikan dengan 80: $320-16v_a=4v_a+25v_a-560$, jadi $v_a=\frac{880}{45}=\frac{176}9=19.56$ V.

**Langkah 3.** Sumber arus mendorong $\frac{v_a}8=2.444$ A ke simpul yang bertegangan 28 V, jadi dayanya $28\cdot2.444=68.4$ W. Ini lebih besar daripada daya beban, 43,6 W. Selisihnya mengalir ke kiri dan menjadi panas di resistor-resistor lain.`, r`**Step 1.** With the matched load, $v_o=\frac{V_{th}}2=28$ V.

**Step 2.** KCL at a, with the $R_3$ current from b to o equal to $\frac{1.25v_a-28}4$:
$$\frac{20-v_a}5=\frac{v_a}{20}+\frac{1.25v_a-28}4$$
Multiply by 80: $320-16v_a=4v_a+25v_a-560$, so $v_a=\frac{880}{45}=\frac{176}9=19.56$ V.

**Step 3.** The current source pushes $\frac{v_a}8=2.444$ A into a node at 28 V, so its power is $28\cdot2.444=68.4$ W. This is more than the load's 43.6 W. The difference flows to the left, where part of it becomes heat in the other resistors.`])),

  exam('kotak-hitam', 'dua-port', 40, ['Kotak hitam dan tiga pengukuran', 'A black box and three measurements'],
    [r`Sebuah kotak tertutup hanya berisi resistor, dan punya dua pasang terminal: port 1 dan port 2. Kita tidak tahu rangkaian di dalamnya, tetapi boleh mengukur dari luar. Tegangan port disebut $V_1$ dan $V_2$, dan arus yang **masuk** ke kotak lewat kutub positif setiap port disebut $I_1$ dan $I_2$.

**Pengukuran pertama.** Port 1 diberi 10 V dan port 2 dihubung singkat. Arus yang masuk di port 1 adalah 4 A. Lewat hubung singkat itu arus 2 A **keluar** dari port 2, jadi $I_2=-2$ A.

**Pengukuran kedua.** Port 1 diberi 10 V dan port 2 dibiarkan terbuka. Arus yang masuk di port 1 sekarang 3 A.

**Pemakaian.** Setelah itu sumber 20 V dipasang di port 2, dan resistor 5 Ω dipasang di port 1.

Kotak ini boleh digambarkan dengan parameter $Y$:
$$I_1=y_{11}V_1+y_{12}V_2\qquad I_2=y_{21}V_1+y_{22}V_2$$`,
    r`A sealed box contains only resistors and has two pairs of terminals: port 1 and port 2. We do not know the circuit inside, but may measure from outside. The port voltages are called $V_1$ and $V_2$, and the currents **entering** the box at the positive pole of each port $I_1$ and $I_2$.

**First measurement.** 10 V is applied to port 1 and port 2 is shorted. The current entering at port 1 is 4 A. Through the short a current of 2 A **leaves** port 2, so $I_2=-2$ A.

**Second measurement.** 10 V is applied to port 1 and port 2 is left open. The current entering at port 1 is now 3 A.

**Use.** After that a 20 V source is connected to port 2, and a 5 Ω resistor to port 1.

The box can be described by its $Y$ parameters:
$$I_1=y_{11}V_1+y_{12}V_2\qquad I_2=y_{21}V_1+y_{22}V_2$$`],
    { netlist: 'V2 b 0 20\nR12 a b 5\nR10 a 0 5\nR20 b 0 5\nRL a 0 5' },
    [r`Ada empat parameter tetapi hanya tiga bacaan. Yang keempat datang dari resiprositas: untuk rangkaian yang hanya berisi resistor, $y_{12}=y_{21}$.`, r`There are four parameters but only three readings. The fourth fact is reciprocity: for a circuit of resistors only, $y_{12}=y_{21}$.`],
    part([r`Berapa parameter $y_{22}$?`, r`What is the parameter $y_{22}$?`], 'S', 0.4, [r`**Langkah 1.** Pengukuran pertama punya $V_2=0$: $y_{11}=\frac4{10}=0.4$ S dan $y_{21}=\frac{-2}{10}=-0.2$ S. Karena resiprositas $y_{12}=-0.2$ S.

**Langkah 2.** Pengukuran kedua punya $I_2=0$: $0=y_{21}V_1+y_{22}V_2$, jadi $V_2=-\frac{y_{21}}{y_{22}}V_1$. Masukkan ke persamaan pertama:
$$\frac{I_1}{V_1}=y_{11}-\frac{y_{12}y_{21}}{y_{22}}\quad\Rightarrow\quad0.3=0.4-\frac{0.04}{y_{22}}$$

Jadi $y_{22}=0.4$ S.`, r`**Step 1.** The first measurement has $V_2=0$: $y_{11}=\frac4{10}=0.4$ S and $y_{21}=\frac{-2}{10}=-0.2$ S. By reciprocity $y_{12}=-0.2$ S.

**Step 2.** The second measurement has $I_2=0$: $0=y_{21}V_1+y_{22}V_2$, so $V_2=-\frac{y_{21}}{y_{22}}V_1$. Insert this into the first equation:
$$\frac{I_1}{V_1}=y_{11}-\frac{y_{12}y_{21}}{y_{22}}\quad\Rightarrow\quad0.3=0.4-\frac{0.04}{y_{22}}$$

So $y_{22}=0.4$ S.`]),
    part([r`Berapa daya yang diterima resistor 5 Ω di port 1, ketika port 2 diberi 20 V?`, r`How much power does the 5 Ω resistor at port 1 receive when port 2 is given 20 V?`], 'W', (20 / 3) ** 2 / 5, [r`Resistor di port 1 dilewati arus yang keluar dari kotak, jadi $I_1=-\frac{V_1}5=-0.2V_1$. Masukkan ke persamaan pertama dengan $V_2=20$ V:
$$-0.2V_1=0.4V_1-0.2\cdot20\quad\Rightarrow\quad V_1=\frac4{0.6}=6.67\ \text{V}$$
Dayanya $\frac{V_1^2}5=8.89$ W.`, r`The resistor at port 1 carries the current leaving the box, so $I_1=-\frac{V_1}5=-0.2V_1$. Insert this into the first equation with $V_2=20$ V:
$$-0.2V_1=0.4V_1-0.2\cdot20\quad\Rightarrow\quad V_1=\frac4{0.6}=6.67\ \text{V}$$
The power is $\frac{V_1^2}5=8.89$ W.`]),
    part([r`Berapa hambatan yang dirasakan sumber 20 V itu?`, r`What resistance does that 20 V source feel?`], 'Ω', 3, [r`Arus dari sumber adalah $I_2=y_{21}V_1+y_{22}V_2=-0.2\cdot\frac{20}3+0.4\cdot20=\frac{20}3$ A. Hambatannya $\frac{20}{20/3}=3$ Ω.

**Pemeriksaan.** Tiga resistor 5 Ω dalam bentuk segitiga, satu di setiap port dan satu di antara kedua port, punya parameter $Y$ yang sama. Dari port 2, dengan 5 Ω di port 1: $5\parallel(5+5\parallel5)=5\parallel7.5=3$ Ω.`, r`The current from the source is $I_2=y_{21}V_1+y_{22}V_2=-0.2\cdot\frac{20}3+0.4\cdot20=\frac{20}3$ A. The resistance is $\frac{20}{20/3}=3$ Ω.

**Check.** Three 5 Ω resistors in a triangle, one across each port and one between the ports, have the same $Y$ parameters. From port 2, with 5 Ω at port 1: $5\parallel(5+5\parallel5)=5\parallel7.5=3$ Ω.`])),
];

const E1 = exp(-0.8); const E2 = exp(-1.2);
const vMax = (12 * (1 - E1)) / (1 - E1 * E2); const vMin = E2 * vMax;
const vMean = (12 * 8e-3 - (12 - vMin) * 10e-3 * (1 - E1) + vMax * 5e-3 * (1 - E2)) / 14e-3;
const phiFault = atan2(1, 0.1); const iFault = (230 * sqrt(2)) / sqrt(1.01);

export const TRANSIENTS = [
  exam('dua-induktor', 'kondisi-awal', 35, ['Arus induktor yang dipaksa melompat', 'An inductor current forced to jump'],
    [r`Sumber 12 V, resistor $R_1=4$ Ω, dan induktor $L_1=2$ H dihubungkan seri. Dari ujung $L_1$ ada dua jalan ke ground: sebuah saklar, dan cabang yang terdiri dari induktor $L_2=1$ H seri dengan $R_2=8$ Ω.

Saklarnya sudah lama tertutup. Selama itu semua arus dari $L_1$ lewat saklar, dan $L_2$ tidak berarus. Pada $t=0$ saklarnya dibuka secara mendadak. Sejak saat itu kedua induktor terhubung seri dan harus dilewati arus yang sama, $i(t)$.

Anggap saklarnya ideal, jadi arusnya terputus seketika tanpa bunga api. Dalam kenyataan perubahan itu berlangsung sangat singkat dan disertai bunga api, tetapi hasil akhirnya sama.`,
    r`A 12 V source, a resistor $R_1=4$ Ω and an inductor $L_1=2$ H are connected in series. From the end of $L_1$ there are two paths to ground: a switch, and a branch made of an inductor $L_2=1$ H in series with $R_2=8$ Ω.

The switch has been closed for a long time. During that time all the current of $L_1$ passes through the switch, and $L_2$ carries none. At $t=0$ the switch is opened abruptly. From then on the two inductors are in series and must carry the same current $i(t)$.

Take the switch as ideal, so that its current stops at once without a spark. In reality the change takes a very short time and comes with a spark, but the final result is the same.`],
    { els: [el('V', [0, 0], [0, 2.2], 'V_1', '12 V'), el('R', [0, 0], [2.2, 0], 'R_1', '4 Ω'), el('L', [2.2, 0], [4.6, 0], 'L_1', '2 H'), el('S', [4.6, 0], [4.6, 2.2], 't = 0'), el('L', [4.6, 0], [7.4, 0], 'L_2', '1 H'), el('R', [7.4, 0], [7.4, 2.2], 'R_2', '8 Ω'), ...w([0, 2.2], [7.4, 2.2]), ...dots([4.6, 0], [4.6, 2.2])] },
    [r`Biasanya arus induktor tidak bisa melompat, tetapi di sini ia dipaksa. Tulis KVL untuk loop luar dan integralkan sepanjang selang yang sangat singkat di sekitar $t=0$. Suku yang berhingga hilang, dan yang tersisa adalah $L_1i_1+L_2i_2$.`, r`Normally the current of an inductor cannot jump, but here it is forced to. Write KVL for the outer loop and integrate it over a very short interval around $t=0$. The finite terms vanish, and what remains is $L_1i_1+L_2i_2$.`],
    part([r`Berapa arus $i(0^+)$ tepat setelah saklar dibuka?`, r`What is the current $i(0^+)$ just after the switch opens?`], 'A', 2, [r`**Langkah 1.** Sebelum $t=0$ arusnya tetap, jadi $L_1$ seperti kawat: $i_1=\frac{12}4=3$ A, dan $i_2=0$.

**Langkah 2.** KVL pada loop luar, yang tidak melewati saklar: $12=R_1i_1+L_1\frac{di_1}{dt}+L_2\frac{di_2}{dt}+R_2i_2$. Integralkan dari sesaat sebelum sampai sesaat sesudah $t=0$. Tegangan 12 V dan tegangan resistor berhingga, jadi integralnya nol. Tersisa
$$L_1\,\Delta i_1+L_2\,\Delta i_2=0$$
Artinya $L_1i_1+L_2i_2$, yaitu fluks total di loop itu, tidak berubah.

**Langkah 3.** $2\cdot3+1\cdot0=(2+1)\,i(0^+)$, jadi $i(0^+)=2$ A.`, r`**Step 1.** Before $t=0$ the current is constant, so $L_1$ is like a wire: $i_1=\frac{12}4=3$ A, and $i_2=0$.

**Step 2.** KVL around the outer loop, which does not pass through the switch: $12=R_1i_1+L_1\frac{di_1}{dt}+L_2\frac{di_2}{dt}+R_2i_2$. Integrate from just before to just after $t=0$. The 12 V and the resistor voltages are finite, so their integral is zero. What remains is
$$L_1\,\Delta i_1+L_2\,\Delta i_2=0$$
This means that $L_1i_1+L_2i_2$, the total flux in that loop, does not change.

**Step 3.** $2\cdot3+1\cdot0=(2+1)\,i(0^+)$, so $i(0^+)=2$ A.`]),
    part([r`Pada saat $t=0$ tegangan $L_2$ sangat besar tetapi sangat singkat. Berapa luas di bawah kurva tegangannya, $\int v_{L2}\,dt$, dalam volt-detik?`, r`At $t=0$ the voltage of $L_2$ is very large but very short. What is the area under its voltage curve, $\int v_{L2}\,dt$, in volt-seconds?`], 'V·s', 2, [r`Dari $v_{L2}=L_2\frac{di_2}{dt}$ diperoleh $\int v_{L2}\,dt=L_2\,\Delta i_2=1\cdot(2-0)=2$ V·s.

Untuk $L_1$ hasilnya $2\cdot(2-3)=-2$ V·s, sama besar dan berlawanan, seperti yang diharuskan KVL.`, r`From $v_{L2}=L_2\frac{di_2}{dt}$ follows $\int v_{L2}\,dt=L_2\,\Delta i_2=1\cdot(2-0)=2$ V·s.

For $L_1$ the result is $2\cdot(2-3)=-2$ V·s, equal and opposite, as KVL requires.`]),
    part([r`Berapa energi yang hilang dari kedua induktor secara mendadak pada $t=0$?`, r`How much energy do the two inductors lose suddenly at $t=0$?`], 'J', 3, [r`Sebelum: $\frac12\cdot2\cdot3^2=9$ J. Sesudah: $\frac12(2+1)\cdot2^2=6$ J. Jadi 3 J hilang.

Dalam kenyataan energi itu keluar sebagai bunga api di saklar. Keadaannya mirip tumbukan tak lenting dalam mekanika: di sana momentum tetap dan energi gerak berkurang, di sini fluks tetap dan energi magnetik berkurang.`, r`Before: $\frac12\cdot2\cdot3^2=9$ J. After: $\frac12(2+1)\cdot2^2=6$ J. So 3 J are lost.

In reality this energy comes out as a spark in the switch. The situation resembles an inelastic collision in mechanics: there momentum is conserved and kinetic energy falls, here flux is conserved and magnetic energy falls.`]),
    part([r`Berapa arusnya pada $t=250$ ms?`, r`What is the current at $t=250$ ms?`], 'A', 1 + exp(-1), [r`Setelah $t=0$ rangkaiannya satu loop dengan $L=3$ H dan $R=4+8=12$ Ω, jadi $\tau=\frac3{12}=0.25$ s. Nilai akhirnya $\frac{12}{12}=1$ A. Jadi
$$i(t)=1+(2-1)e^{-t/0.25}$$
Pada $t=0.25$ s: $1+e^{-1}=1.37$ A.`, r`After $t=0$ the circuit is a single loop with $L=3$ H and $R=4+8=12$ Ω, so $\tau=\frac3{12}=0.25$ s. The final value is $\frac{12}{12}=1$ A. So
$$i(t)=1+(2-1)e^{-t/0.25}$$
At $t=0.25$ s: $1+e^{-1}=1.37$ A.`])),

  exam('saklar-rlc', 'orde-dua', 50, ['Rangkaian RLC dengan energi awal', 'An RLC circuit with stored energy'],
    [r`Sumber 12 V dengan $R_1=1$ Ω terhubung lewat sebuah saklar ke simpul kiri. Dari simpul kiri ada resistor $R_2=2$ Ω ke ground, dan induktor $L=1$ mH menuju simpul kanan. Dari simpul kanan ke ground ada kapasitor $C=250$ µF yang paralel dengan resistor $R_3=2$ Ω.

Tegangan kapasitor disebut $v$, dan arus induktor dari kiri ke kanan disebut $i$.

Saklarnya sudah lama tertutup, jadi semua tegangan dan arus sudah tetap. Pada $t=0$ saklarnya dibuka, dan sumbernya tidak lagi berpengaruh. Energi yang tersimpan di induktor dan kapasitor kemudian habis di $R_2$ dan $R_3$.`,
    r`A 12 V source with $R_1=1$ Ω is connected through a switch to the left node. From the left node there is a resistor $R_2=2$ Ω to ground, and an inductor $L=1$ mH leading to the right node. From the right node to ground there is a capacitor $C=250$ µF in parallel with a resistor $R_3=2$ Ω.

The capacitor voltage is called $v$, and the inductor current from left to right $i$.

The switch has been closed for a long time, so all voltages and currents are constant. At $t=0$ the switch opens, and the source no longer has any effect. The energy stored in the inductor and the capacitor is then used up in $R_2$ and $R_3$.`],
    { els: [el('V', [0, 0], [0, 2.2], 'V_1', '12 V'), el('R', [0, 0], [2, 0], 'R_1', '1 Ω'), el('S', [2, 0], [3.6, 0], 't = 0'), el('R', [3.6, 0], [3.6, 2.2], 'R_2', '2 Ω'), el('L', [3.6, 0], [6.2, 0], 'L_1', '1 mH'), el('C', [6.2, 0], [6.2, 2.2], 'C_1', '250 µF'), ...w([6.2, 0], [8.4, 0]), el('R', [8.4, 0], [8.4, 2.2], 'R_3', '2 Ω'), ...w([0, 2.2], [8.4, 2.2]), ...dots([3.6, 0], [3.6, 2.2], [6.2, 0], [6.2, 2.2])] },
    [r`Setelah saklar dibuka, arus induktor hanya bisa kembali lewat $R_2$, dari ground ke atas. Kerjakan dalam milidetik, milihenry, dan ampere, supaya angkanya sederhana. Energi yang terbuang bisa diperiksa terhadap energi awal.`, r`After the switch opens, the inductor current can only return through $R_2$, upward from ground. Work in milliseconds, millihenries and amperes to keep the numbers simple. The energy dissipated can be checked against the initial energy.`],
    part([r`Berapa $\dfrac{di}{dt}$ tepat setelah saklar dibuka?`, r`What is $\dfrac{di}{dt}$ just after the switch opens?`], 'A/s', -12000, [r`**Langkah 1.** Sebelum dibuka, induktor seperti kawat dan kapasitor seperti rangkaian terbuka. $R_2\parallel R_3=1$ Ω seri dengan $R_1=1$ Ω, jadi $v(0)=6$ V dan $i(0)=\frac62=3$ A. Kedua nilai itu tidak bisa melompat.

**Langkah 2.** Setelah dibuka, arus 3 A harus naik lewat $R_2$ dari ground, jadi simpul kiri bertegangan $-2\cdot3=-6$ V.

**Langkah 3.** Tegangan induktor dari kiri ke kanan $-6-6=-12$ V, jadi $\frac{di}{dt}=\frac{-12}{10^{-3}}=-12\,000$ A/s.`, r`**Step 1.** Before opening, the inductor is like a wire and the capacitor like an open circuit. $R_2\parallel R_3=1$ Ω in series with $R_1=1$ Ω, so $v(0)=6$ V and $i(0)=\frac62=3$ A. Neither value can jump.

**Step 2.** After opening, the 3 A must come up through $R_2$ from ground, so the left node is at $-2\cdot3=-6$ V.

**Step 3.** The inductor voltage from left to right is $-6-6=-12$ V, so $\frac{di}{dt}=\frac{-12}{10^{-3}}=-12\,000$ A/s.`]),
    part([r`Kapan $v$ untuk pertama kali menjadi nol?`, r`When does $v$ become zero for the first time?`], 's', (3 * PI) / 8000, [r`**Langkah 1.** Dua persamaannya, dengan $t$ dalam ms, $L=1$, dan $C=0.25$:
$$L\frac{di}{dt}=-R_2i-v\qquad C\frac{dv}{dt}=i-\frac v{R_3}$$

**Langkah 2.** Hilangkan $i$. Persamaan karakteristiknya
$$s^2+\left(\frac{R_2}L+\frac1{R_3C}\right)s+\frac{1+R_2/R_3}{LC}=s^2+4s+8=0$$
dengan akar $s=-2\pm2j$. Jadi $v=e^{-2t}(A\cos2t+B\sin2t)$.

**Langkah 3.** $v(0)=6$ memberi $A=6$. $\dot v(0)=\frac1C\left(3-\frac62\right)=0$ memberi $-2A+2B=0$, jadi $B=6$:
$$v=6e^{-2t}(\cos2t+\sin2t)$$

**Langkah 4.** Nol kalau $\tan2t=-1$, yaitu $2t=\frac{3\pi}4$. Jadi $t=\frac{3\pi}8$ ms = 1,18 ms.`, r`**Step 1.** The two equations, with $t$ in ms, $L=1$ and $C=0.25$:
$$L\frac{di}{dt}=-R_2i-v\qquad C\frac{dv}{dt}=i-\frac v{R_3}$$

**Step 2.** Eliminate $i$. The characteristic equation is
$$s^2+\left(\frac{R_2}L+\frac1{R_3C}\right)s+\frac{1+R_2/R_3}{LC}=s^2+4s+8=0$$
with roots $s=-2\pm2j$. So $v=e^{-2t}(A\cos2t+B\sin2t)$.

**Step 3.** $v(0)=6$ gives $A=6$. $\dot v(0)=\frac1C\left(3-\frac62\right)=0$ gives $-2A+2B=0$, so $B=6$:
$$v=6e^{-2t}(\cos2t+\sin2t)$$

**Step 4.** It is zero when $\tan2t=-1$, that is $2t=\frac{3\pi}4$. So $t=\frac{3\pi}8$ ms = 1.18 ms.`]),
    part([r`Berapa nilai $v$ yang paling negatif?`, r`What is the most negative value of $v$?`], 'V', -6 * exp(-PI), [r`Turunkan hasil bagian (b): $\dot v=-24e^{-2t}\sin2t$. Setelah $t=0$ nilainya nol lagi untuk pertama kali pada $2t=\pi$. Di sana
$$v=6e^{-\pi}(\cos\pi+\sin\pi)=-6e^{-\pi}=-0.259\ \text{V}$$`, r`Differentiate the result of part (b): $\dot v=-24e^{-2t}\sin2t$. After $t=0$ it is zero again for the first time at $2t=\pi$. There
$$v=6e^{-\pi}(\cos\pi+\sin\pi)=-6e^{-\pi}=-0.259\ \text{V}$$`]),
    part([r`Berapa energi total yang menjadi panas di $R_3$ sejak $t=0$?`, r`How much energy in total becomes heat in $R_3$ from $t=0$ on?`], 'J', 6.75e-3, [r`Daya di $R_3$ adalah $\frac{v^2}2$, dan $(\cos2t+\sin2t)^2=1+\sin4t$. Jadi, dengan $t$ dalam ms,
$$\int_0^\infty\frac{v^2}2dt=18\int_0^\infty e^{-4t}(1+\sin4t)\,dt=18\left(\tfrac14+\tfrac18\right)=6.75\ \text{mJ}$$

**Pemeriksaan.** Energi awalnya $\frac12Li^2+\frac12Cv^2=4.5+4.5=9$ mJ. Sisanya, 2,25 mJ, menjadi panas di $R_2$.`, r`The power in $R_3$ is $\frac{v^2}2$, and $(\cos2t+\sin2t)^2=1+\sin4t$. So, with $t$ in ms,
$$\int_0^\infty\frac{v^2}2dt=18\int_0^\infty e^{-4t}(1+\sin4t)\,dt=18\left(\tfrac14+\tfrac18\right)=6.75\ \text{mJ}$$

**Check.** The initial energy is $\frac12Li^2+\frac12Cv^2=4.5+4.5=9$ mJ. The rest, 2.25 mJ, becomes heat in $R_2$.`])),

  exam('periodik', 'transien', 40, ['Kapasitor yang diisi dan dikosongkan bergantian', 'A capacitor charged and discharged in turn'],
    [r`Sebuah kapasitor $C=10$ µF bisa dihubungkan ke dua rangkaian lewat dua saklar.

Kalau saklar $S_1$ tertutup, kapasitor diisi dari sumber 12 V lewat $R_1=1$ kΩ. Kalau saklar $S_2$ tertutup, kapasitor dikosongkan lewat $R_2=500$ Ω. Kedua saklar tidak pernah tertutup bersamaan.

Polanya berulang terus: $S_1$ tertutup selama 8 ms, lalu langsung $S_2$ tertutup selama 6 ms, lalu $S_1$ lagi, dan seterusnya. Satu periode berlangsung 14 ms.

Setelah banyak periode, tegangan kapasitor mencapai **keadaan periodik**: setiap periode sama persis dengan yang sebelumnya. Semua pertanyaan menyangkut keadaan itu. Tegangannya naik selama $S_1$ tertutup sampai nilai tertinggi $V_H$, dan turun selama $S_2$ tertutup sampai nilai terendah $V_L$.`,
    r`A capacitor $C=10$ µF can be connected to two circuits through two switches.

When switch $S_1$ is closed, the capacitor is charged from a 12 V source through $R_1=1$ kΩ. When switch $S_2$ is closed, it is discharged through $R_2=500$ Ω. The two switches are never closed at the same time.

The pattern repeats for ever: $S_1$ is closed for 8 ms, then at once $S_2$ for 6 ms, then $S_1$ again, and so on. One period lasts 14 ms.

After many periods the capacitor voltage reaches a **periodic state**: every period is exactly like the one before. All questions concern this state. The voltage rises while $S_1$ is closed, up to a highest value $V_H$, and falls while $S_2$ is closed, down to a lowest value $V_L$.`],
    { els: [el('V', [0, 0], [0, 2.2], 'V_1', '12 V'), el('S', [0, 0], [1.7, 0], 'S_1'), el('R', [1.7, 0], [4, 0], 'R_1', '1 kΩ'), el('C', [4, 0], [4, 2.2], 'C_1', '10 µF'), el('S', [4, 0], [5.8, 0], 'S_2'), el('R', [5.8, 0], [5.8, 2.2], 'R_2', '500 Ω'), ...w([0, 2.2], [5.8, 2.2]), ...dots([4, 0], [4, 2.2])] },
    [r`Tulis $V_H$ dengan $V_L$ untuk waktu pengisian, dan $V_L$ dengan $V_H$ untuk waktu pengosongan. Itu dua persamaan untuk dua besaran. Untuk daya, hitung muatan yang keluar dari sumber dalam satu periode.`, r`Write $V_H$ in terms of $V_L$ for the charging time, and $V_L$ in terms of $V_H$ for the discharging time. That is two equations for two unknowns. For the power, count the charge that leaves the source in one period.`],
    part([r`Berapa tegangan tertinggi $V_H$?`, r`What is the highest voltage $V_H$?`], 'V', vMax, [r`Konstanta waktunya $\tau_1=R_1C=10$ ms untuk mengisi dan $\tau_2=R_2C=5$ ms untuk mengosongkan.

**Mengisi** selama 8 ms, dari $V_L$ menuju 12 V: $V_H=12-(12-V_L)e^{-0.8}$. **Mengosongkan** selama 6 ms: $V_L=V_He^{-1.2}$.

Masukkan yang kedua ke yang pertama: $V_H\left(1-e^{-0.8}e^{-1.2}\right)=12\left(1-e^{-0.8}\right)$. Jadi
$$V_H=12\,\frac{1-e^{-0.8}}{1-e^{-2}}=7.64\ \text{V}$$`, r`The time constants are $\tau_1=R_1C=10$ ms for charging and $\tau_2=R_2C=5$ ms for discharging.

**Charging** for 8 ms, from $V_L$ towards 12 V: $V_H=12-(12-V_L)e^{-0.8}$. **Discharging** for 6 ms: $V_L=V_He^{-1.2}$.

Insert the second into the first: $V_H\left(1-e^{-0.8}e^{-1.2}\right)=12\left(1-e^{-0.8}\right)$. So
$$V_H=12\,\frac{1-e^{-0.8}}{1-e^{-2}}=7.64\ \text{V}$$`]),
    part([r`Berapa tegangan terendah $V_L$?`, r`What is the lowest voltage $V_L$?`], 'V', vMin, [r`$V_L=V_He^{-1.2}=7.64\cdot0.301=2.30$ V.`, r`$V_L=V_He^{-1.2}=7.64\cdot0.301=2.30$ V.`]),
    part([r`Berapa daya rata-rata yang diberikan sumber 12 V?`, r`What average power does the 12 V source supply?`], 'W', (12 * 1e-5 * (vMax - vMin)) / 14e-3, [r`Selama pengisian, muatan yang keluar dari sumber sama dengan muatan yang masuk ke kapasitor, $C(V_H-V_L)$. Setiap coulomb membawa 12 J. Jadi energi per periode $12\,C(V_H-V_L)$, dan
$$P=\frac{12\cdot10^{-5}\cdot(7.64-2.30)}{14\times10^{-3}}=45.8\ \text{mW}$$`, r`While charging, the charge leaving the source equals the charge entering the capacitor, $C(V_H-V_L)$. Each coulomb carries 12 J. So the energy per period is $12\,C(V_H-V_L)$, and
$$P=\frac{12\cdot10^{-5}\cdot(7.64-2.30)}{14\times10^{-3}}=45.8\ \text{mW}$$`]),
    part([r`Berapa tegangan rata-rata kapasitor?`, r`What is the average capacitor voltage?`], 'V', vMean, [r`Integralkan kedua potongan kurvanya dan bagi dengan 14 ms.

**Mengisi**, $v=12-(12-V_L)e^{-t/\tau_1}$: luasnya $12\cdot8-(12-V_L)\,\tau_1\left(1-e^{-0.8}\right)$ dalam V·ms.

**Mengosongkan**, $v=V_He^{-t/\tau_2}$: luasnya $V_H\,\tau_2\left(1-e^{-1.2}\right)$.
$$\bar v=\frac{96-9.70\cdot10\cdot0.5507+7.64\cdot5\cdot0.6988}{14}=4.95\ \text{V}$$`, r`Integrate the two pieces of the curve and divide by 14 ms.

**Charging**, $v=12-(12-V_L)e^{-t/\tau_1}$: the area is $12\cdot8-(12-V_L)\,\tau_1\left(1-e^{-0.8}\right)$ in V·ms.

**Discharging**, $v=V_He^{-t/\tau_2}$: the area is $V_H\,\tau_2\left(1-e^{-1.2}\right)$.
$$\bar v=\frac{96-9.70\cdot10\cdot0.5507+7.64\cdot5\cdot0.6988}{14}=4.95\ \text{V}$$`])),

  exam('arus-gangguan', 'kondisi-awal', 45, ['Hubung singkat pada jaringan listrik', 'A short circuit on the mains'],
    [r`Sebuah gedung mendapat listrik 230 V (nilai efektif), 50 Hz. Kabel dan trafo di depannya punya impedansi yang bisa digambarkan sebagai resistor $R=0.1$ Ω seri dengan induktor yang reaktansinya $X=\omega L=1$ Ω pada 50 Hz.

Sebelum $t=0$ tidak ada arus. Pada $t=0$ terjadi hubung singkat di dalam gedung, jadi hanya impedansi itu yang masih membatasi arus. Tegangan sumbernya
$$v(t)=230\sqrt2\,\sin(\omega t+\alpha)$$
Sudut $\alpha$ menyatakan pada bagian mana dari gelombang sinus gangguan itu terjadi. Untuk $\alpha=0$ gangguannya tepat saat tegangan melewati nol.

Arus sesudahnya terdiri dari dua bagian: arus sinus yang tetap ada, dan **bagian DC** yang meluruh secara eksponensial. Bagian DC itu muncul karena arus induktor harus mulai dari nol. Pemutus arus di gedung harus sanggup menahan puncak arus tertinggi.`,
    r`A building is supplied with 230 V (effective value) at 50 Hz. The cable and transformer in front of it have an impedance that can be described by a resistor $R=0.1$ Ω in series with an inductor of reactance $X=\omega L=1$ Ω at 50 Hz.

Before $t=0$ there is no current. At $t=0$ a short circuit occurs in the building, so that only this impedance still limits the current. The source voltage is
$$v(t)=230\sqrt2\,\sin(\omega t+\alpha)$$
The angle $\alpha$ says at which point of the sine wave the fault occurs. For $\alpha=0$ it happens exactly as the voltage passes zero.

The current afterwards has two parts: a sinusoidal current that stays, and a **DC part** that decays exponentially. The DC part appears because the inductor current must start from zero. The circuit breaker of the building must withstand the highest peak of the current.`],
    { els: [el('AC', [0, 0], [0, 2], 'V_1', '230 V'), el('R', [0, 0], [2.4, 0], 'R', '0.1 Ω'), el('L', [2.4, 0], [4.8, 0], 'X', '1 Ω'), el('S', [4.8, 0], [4.8, 2], 't = 0'), ...w([0, 2], [4.8, 2])], netlist: 'V1 s 0 325.269 -95.71\nR1 s a 0.1\nL1 a 0 3.1831m', omega: 100 * PI },
    [r`Tulis arus tetapnya sebagai $I_m\sin(\omega t+\alpha-\varphi)$ dengan $\varphi=\arctan\frac XR$. Tambahkan $Ke^{-t/\tau}$, dan pilih $K$ supaya $i(0)=0$.`, r`Write the steady current as $I_m\sin(\omega t+\alpha-\varphi)$ with $\varphi=\arctan\frac XR$. Add $Ke^{-t/\tau}$, and choose $K$ so that $i(0)=0$.`],
    part([r`Berapa amplitudo arus sinus yang tetap ada?`, r`What is the amplitude of the sinusoidal current that stays?`], 'A', iFault, [r`Amplitudo tegangan dibagi besar impedansinya:
$$I_m=\frac{230\sqrt2}{\sqrt{0.1^2+1^2}}=\frac{325.3}{1.005}=324\ \text{A}$$`, r`The voltage amplitude divided by the magnitude of the impedance:
$$I_m=\frac{230\sqrt2}{\sqrt{0.1^2+1^2}}=\frac{325.3}{1.005}=324\ \text{A}$$`]),
    part([r`Untuk sudut $\alpha$ berapa (antara 0° dan 180°) bagian DC-nya tidak muncul sama sekali?`, r`For which angle $\alpha$ (between 0° and 180°) does the DC part not appear at all?`], '°', (phiFault * 180) / PI, [r`Arus lengkapnya $i=I_m\sin(\omega t+\alpha-\varphi)+Ke^{-t/\tau}$. Dari $i(0)=0$ diperoleh $K=-I_m\sin(\alpha-\varphi)$.

$K=0$ kalau $\alpha=\varphi=\arctan\frac1{0.1}=84.3°$. Saat itu arus sinusnya kebetulan memang mulai dari nol.`, r`The full current is $i=I_m\sin(\omega t+\alpha-\varphi)+Ke^{-t/\tau}$. From $i(0)=0$ follows $K=-I_m\sin(\alpha-\varphi)$.

$K=0$ when $\alpha=\varphi=\arctan\frac1{0.1}=84.3°$. The sinusoidal current then happens to start from zero by itself.`]),
    part([r`Keadaan terburuk adalah $\alpha=\varphi-90°$. Berapa arusnya setengah periode setelah gangguan?`, r`The worst case is $\alpha=\varphi-90°$. What is the current half a period after the fault?`], 'A', iFault * (1 + exp(-PI / 10)), [r`Untuk $\alpha-\varphi=-90°$, $\sin(\omega t-90°)=-\cos\omega t$ dan $K=I_m$. Jadi
$$i=I_m\left(e^{-t/\tau}-\cos\omega t\right)$$

$\tau=\frac LR$, jadi $\omega\tau=\frac XR=10$. Setengah periode berarti $\omega t=\pi$, dan $e^{-t/\tau}=e^{-\pi/10}=0.730$:
$$i=324\,(0.730+1)=560\ \text{A}$$
Pemutus arusnya harus tahan 1,73 kali puncak arus yang tetap.`, r`For $\alpha-\varphi=-90°$, $\sin(\omega t-90°)=-\cos\omega t$ and $K=I_m$. So
$$i=I_m\left(e^{-t/\tau}-\cos\omega t\right)$$

$\tau=\frac LR$, so $\omega\tau=\frac XR=10$. Half a period means $\omega t=\pi$, and $e^{-t/\tau}=e^{-\pi/10}=0.730$:
$$i=324\,(0.730+1)=560\ \text{A}$$
The breaker must withstand 1.73 times the peak of the steady current.`]),
    part([r`Berapa lama sampai bagian DC-nya tinggal 5% dari nilai awalnya?`, r`How long until the DC part has fallen to 5% of its initial value?`], 's', (10 / (100 * PI)) * log(20), [r`$\tau=\frac{10}\omega=\frac{10}{314.2}=31.8$ ms. Dari $e^{-t/\tau}=0.05$: $t=\tau\ln20=95.4$ ms, hampir lima periode.`, r`$\tau=\frac{10}\omega=\frac{10}{314.2}=31.8$ ms. From $e^{-t/\tau}=0.05$: $t=\tau\ln20=95.4$ ms, almost five periods.`])),
];

const sq = (n) => 40 / (n * PI); // Fourier amplitude of a ±10 V square wave
const trip = (n) => sq(n) * 10 / sqrt(100 + ((100 * n) / 3 - 300 / n) ** 2);

export const AC = [
  exam('urutan-fase', 'fasor', 40, ['Alat penunjuk urutan fase', 'A phase sequence indicator'],
    [r`Listrik tiga fase terdiri dari tiga sumber sinus dengan amplitudo dan frekuensi yang sama. Fase B tertinggal 120° dari A, dan fase C tertinggal 120° dari B. Urutan A, B, C ini penting: kalau dua fase tertukar, motor berputar ke arah yang salah.

Alat sederhana berikut menunjukkan urutannya tanpa alat ukur. Ketiga sumber punya satu titik bersama, **netral**, yang kita jadikan ground. Tegangan setiap fase terhadap netral 220 V (nilai efektif). Fase A dihubungkan ke sebuah kapasitor, sedangkan fase B dan C masing-masing ke sebuah lampu yang sama, berhambatan $R=100$ Ω. Ujung lain dari ketiga komponen itu disambung di titik N′. Titik N′ **tidak** dihubungkan ke netral.

Kapasitornya dipilih supaya $\frac1{\omega C}=R=100$ Ω. Hambatan lampu dianggap tetap, walaupun dalam kenyataan berubah dengan suhu. Semua tegangan dinyatakan sebagai nilai efektif.`,
    r`Three-phase electricity consists of three sine sources of equal amplitude and frequency. Phase B lags A by 120°, and phase C lags B by 120°. This order A, B, C matters: if two phases are swapped, a motor turns the wrong way.

The following simple device shows the order without a meter. The three sources share one common point, the **neutral**, which we take as ground. Each phase is at 220 V (effective value) relative to the neutral. Phase A is connected to a capacitor, while phases B and C are each connected to one of two equal lamps of resistance $R=100$ Ω. The other ends of these three components are joined at the point N′. N′ is **not** connected to the neutral.

The capacitor is chosen so that $\frac1{\omega C}=R=100$ Ω. The resistance of the lamps is taken as constant, although in reality it changes with temperature. All voltages are given as effective values.`],
    { els: [...['A', 'B', 'C'].flatMap((x, i) => [el('AC', [2, i * 1.7], [0, i * 1.7], `V_${x}`), el(i ? 'R' : 'C', [2, i * 1.7], [5, i * 1.7], i ? 'R' : 'C')]), ...w([0, 0], [0, 3.4]), ...w([5, 0], [5, 3.4]), ...gnd([0, 3.4]), { k: 'dot', at: [0, 1.7] }, ...w([5, 1.7], [5.8, 1.7]), { k: 'dot', at: [5, 1.7] }, { k: 'term', at: [5.8, 1.7], t: 'N′' }],
      netlist: 'V1 a 0 220 0\nV2 b 0 220 -120\nV3 c 0 220 120\nC1 a n 31.831u\nR1 b n 100\nR2 c n 100', omega: 100 * PI },
    [r`Tulis KCL di N′ dengan fasor. Ambil $V_A$ sebagai fasor acuan. Karena ketiga fase simetris, $V_A+V_B+V_C=0$.`, r`Write KCL at N′ with phasors. Take $V_A$ as the reference phasor. As the three phases are symmetric, $V_A+V_B+V_C=0$.`],
    part([r`Berapa tegangan N′ terhadap netral?`, r`What is the voltage of N′ relative to the neutral?`], 'V', 220 * sqrt(0.4), [r`**Langkah 1.** Admitansi lampu $G=\frac1R$, dan admitansi kapasitor $j\omega C=jG$. KCL di N′: $jG(V_A-V_N)+G(V_B-V_N)+G(V_C-V_N)=0$. Jadi
$$V_N=\frac{jV_A+V_B+V_C}{2+j}$$

**Langkah 2.** $V_B+V_C=-V_A$, jadi $V_N=V_A\frac{j-1}{2+j}$. Kalikan pembilang dan penyebut dengan $2-j$: $V_N=V_A\frac{(j-1)(2-j)}5=V_A(-0.2+0.6j)$.

**Langkah 3.** Besarnya $220\sqrt{0.04+0.36}=139$ V.`, r`**Step 1.** The admittance of a lamp is $G=\frac1R$ and that of the capacitor $j\omega C=jG$. KCL at N′: $jG(V_A-V_N)+G(V_B-V_N)+G(V_C-V_N)=0$. So
$$V_N=\frac{jV_A+V_B+V_C}{2+j}$$

**Step 2.** $V_B+V_C=-V_A$, so $V_N=V_A\frac{j-1}{2+j}$. Multiply numerator and denominator by $2-j$: $V_N=V_A\frac{(j-1)(2-j)}5=V_A(-0.2+0.6j)$.

**Step 3.** Its magnitude is $220\sqrt{0.04+0.36}=139$ V.`]),
    part([r`Berapa tegangan pada lampu B?`, r`What is the voltage across lamp B?`], 'V', 220 * Math.hypot(0.3, 0.6 + sqrt(3) / 2), [r`$V_B=V_A\angle-120°=V_A(-0.5-0.866j)$. Jadi
$$V_B-V_N=V_A\left[(-0.5-0.866j)-(-0.2+0.6j)\right]=V_A(-0.3-1.466j)$$
Besarnya $220\cdot1.496=329$ V.`, r`$V_B=V_A\angle-120°=V_A(-0.5-0.866j)$. So
$$V_B-V_N=V_A\left[(-0.5-0.866j)-(-0.2+0.6j)\right]=V_A(-0.3-1.466j)$$
Its magnitude is $220\cdot1.496=329$ V.`]),
    part([r`Berapa tegangan pada lampu C?`, r`What is the voltage across lamp C?`], 'V', 220 * Math.hypot(0.3, sqrt(3) / 2 - 0.6), [r`$V_C=V_A(-0.5+0.866j)$, jadi $V_C-V_N=V_A(-0.3+0.266j)$, dan besarnya $220\cdot0.401=88.2$ V.

Lampu B jauh lebih terang. Jadi fase yang datang **sesudah** fase kapasitor adalah fase lampu yang terang. Dengan aturan itu urutannya terbaca.`, r`$V_C=V_A(-0.5+0.866j)$, so $V_C-V_N=V_A(-0.3+0.266j)$, with magnitude $220\cdot0.401=88.2$ V.

Lamp B is much brighter. So the phase that comes **after** that of the capacitor is the one with the bright lamp. This rule lets you read off the order.`]),
    part([r`Berapa kali lebih besar daya lampu B daripada daya lampu C?`, r`How many times larger is the power of lamp B than that of lamp C?`], '', (0.09 + (0.6 + sqrt(3) / 2) ** 2) / (0.09 + (sqrt(3) / 2 - 0.6) ** 2), [r`Dengan hambatan yang sama, dayanya sebanding dengan kuadrat tegangan: $\left(\frac{1.496}{0.401}\right)^2=13.9$.`, r`With equal resistance the power is proportional to the square of the voltage: $\left(\frac{1.496}{0.401}\right)^2=13.9$.`])),

  exam('kopling-kritis', 'kopling-magnet', 50, ['Dua resonator yang saling dikopel', 'Two coupled resonators'],
    [r`Pengisi daya nirkabel dan penerima radio memakai dua rangkaian resonansi yang saling memengaruhi lewat medan magnet, tanpa kabel di antaranya.

**Sisi primer** terdiri dari sumber $10\cos\omega t$ V, resistor $R_1=10$ Ω, kapasitor $C=100$ pF, dan kumparan $L=100$ µH, semuanya seri. **Sisi sekunder** terdiri dari kumparan $L$ yang sama, kapasitor $C$ yang sama, dan resistor beban $R_2=10$ Ω, juga seri.

Kedua kumparan punya induktansi bersama $M=kL$. **Koefisien kopling** $k$ bisa diatur dengan mengubah jarak kedua kumparan. Frekuensi resonansi masing-masing sisi, kalau berdiri sendiri, adalah $\omega_0=\frac1{\sqrt{LC}}$. Semua arus dan tegangan dinyatakan dengan amplitudonya.

Kita ingin memindahkan daya sebanyak mungkin ke $R_2$. Apakah kumparannya harus sedekat mungkin?`,
    r`Wireless chargers and radio receivers use two resonant circuits that act on each other through the magnetic field, with no wire between them.

The **primary side** consists of a source $10\cos\omega t$ V, a resistor $R_1=10$ Ω, a capacitor $C=100$ pF and a coil $L=100$ µH, all in series. The **secondary side** consists of an equal coil $L$, an equal capacitor $C$ and a load resistor $R_2=10$ Ω, also in series.

The two coils have the mutual inductance $M=kL$. The **coupling coefficient** $k$ can be set by changing the distance between the coils. The resonant frequency of each side, standing alone, is $\omega_0=\frac1{\sqrt{LC}}$. All currents and voltages are given by their amplitudes.

We want to transfer as much power as possible to $R_2$. Should the coils be as close as possible?`],
    { els: [el('AC', [0, 0], [0, 2.2], 'V_1', '10 V'), el('R', [0, 0], [2, 0], 'R_1', '10 Ω'), el('C', [2, 0], [4, 0], 'C_1', '100 pF'), el('L', [4, 0], [4, 2.2], 'L_1', null, { side: -1 }), ...w([0, 2.2], [4, 2.2]), el('L', [5.2, 0], [5.2, 2.2], 'L_2'), el('C', [5.2, 0], [7.4, 0], 'C_2', '100 pF'), ...w([7.4, 0], [8, 0]), el('R', [8, 0], [8, 2.2], 'R_2', '10 Ω'), ...w([5.2, 2.2], [8, 2.2]), { k: 'pol', at: [4.35, 0.35] }, { k: 'pol', at: [4.85, 0.35] }],
      netlist: 'V1 s 0 10\nR1 s a 10\nC1 a b 100p\nL1 b 0 100u\nL2 c 0 100u\nC2 c d 100p\nR2 d 0 10\nK1 L1 L2 0.01', omega: 1e7 },
    [r`Sisi sekunder terlihat dari primer sebagai impedansi pantulan $\frac{(\omega M)^2}{Z_2}$, dengan $Z_2$ impedansi total loop sekunder. Pada $\omega_0$ semua reaktansi saling menghapus, jadi hanya resistor yang tersisa.`, r`Seen from the primary, the secondary side appears as a reflected impedance $\frac{(\omega M)^2}{Z_2}$, with $Z_2$ the total impedance of the secondary loop. At $\omega_0$ all reactances cancel, so only resistors remain.`],
    part([r`Untuk $k$ berapa daya di $R_2$ paling besar pada $\omega_0$? (Ini disebut **kopling kritis**.)`, r`For which $k$ is the power in $R_2$ greatest at $\omega_0$? (This is called **critical coupling**.)`], '', 0.01, [r`**Langkah 1.** $\omega_0=\frac1{\sqrt{10^{-4}\cdot10^{-10}}}=10^7$ rad/s.

**Langkah 2.** Pada $\omega_0$, $Z_2=R_2$, jadi sumber melihat $R_1$ seri dengan hambatan pantulan $\frac{(\omega_0M)^2}{R_2}$. Semua daya di hambatan pantulan itu sebenarnya sampai di $R_2$. Menurut teorema daya maksimum ia harus sama dengan $R_1$:
$$\omega_0M=\sqrt{R_1R_2}=10\ \Omega$$

**Langkah 3.** $\omega_0L=1000$ Ω, jadi $k=\frac{10}{1000}=0.01$. Ini sama dengan $\frac1Q$, dengan $Q=\frac{\omega_0L}R$ faktor kualitas setiap sisi.`, r`**Step 1.** $\omega_0=\frac1{\sqrt{10^{-4}\cdot10^{-10}}}=10^7$ rad/s.

**Step 2.** At $\omega_0$, $Z_2=R_2$, so the source sees $R_1$ in series with the reflected resistance $\frac{(\omega_0M)^2}{R_2}$. All the power in that reflected resistance really arrives at $R_2$. By the maximum power theorem it must equal $R_1$:
$$\omega_0M=\sqrt{R_1R_2}=10\ \Omega$$

**Step 3.** $\omega_0L=1000$ Ω, so $k=\frac{10}{1000}=0.01$. This equals $\frac1Q$, with $Q=\frac{\omega_0L}R$ the quality factor of each side.`]),
    part([r`Berapa daya rata-rata di $R_2$ pada kopling kritis?`, r`What is the average power in $R_2$ at critical coupling?`], 'W', 1.25, [r`Sumber melihat $10+10=20$ Ω, jadi amplitudo arusnya 0,5 A. Daya rata-rata di hambatan pantulan 10 Ω adalah $\frac12\cdot0.5^2\cdot10=1.25$ W, dan semuanya sampai di $R_2$. Ini daya terbesar yang bisa diberikan sumber dengan hambatan 10 Ω.`, r`The source sees $10+10=20$ Ω, so the current amplitude is 0.5 A. The average power in the reflected 10 Ω is $\frac12\cdot0.5^2\cdot10=1.25$ W, and all of it arrives at $R_2$. This is the greatest power that a source with 10 Ω can give.`]),
    part([r`Kumparannya didekatkan sampai $k=0.03$. Berapa amplitudo arus sekunder pada $\omega_0$?`, r`The coils are moved closer, to $k=0.03$. What is the amplitude of the secondary current at $\omega_0$?`], 'A', 0.3, [r`$\omega_0M=30$ Ω, jadi hambatan pantulannya $\frac{900}{10}=90$ Ω dan $I_1=\frac{10}{10+90}=0.1$ A. Tegangan yang diinduksikan di sekunder $\omega_0MI_1=3$ V, jadi $I_2=\frac3{10}=0.3$ A.

Pada kopling kritis arusnya $\frac{10\cdot0.5}{10}=0.5$ A. Jadi mendekatkan kumparan lebih jauh malah mengurangi daya pada frekuensi ini.`, r`$\omega_0M=30$ Ω, so the reflected resistance is $\frac{900}{10}=90$ Ω and $I_1=\frac{10}{10+90}=0.1$ A. The voltage induced in the secondary is $\omega_0MI_1=3$ V, so $I_2=\frac3{10}=0.3$ A.

At critical coupling the current is $\frac{10\cdot0.5}{10}=0.5$ A. So moving the coils closer still reduces the power at this frequency.`]),
    part([r`Dengan $k=0.03$ arus sekunder punya **dua** puncak terhadap frekuensi, satu di bawah dan satu di atas $\omega_0$. Berapa jarak kedua puncak itu, dalam Hz?`, r`With $k=0.03$ the secondary current has **two** peaks as a function of frequency, one below and one above $\omega_0$. How far apart are they, in Hz?`], 'Hz', (1e7 * sqrt(0.0009 - 0.0001)) / (2 * PI), [r`**Langkah 1.** Tulis $X=\omega L-\frac1{\omega C}$ untuk reaktansi setiap loop. Dekat $\omega_0$, $X\approx2L\delta$ dengan $\delta=\omega-\omega_0$.

**Langkah 2.** Kedua persamaan loop memberi $|I_2|=\frac{\omega MV}{|(R+jX)^2+(\omega M)^2|}$. Kuadrat penyebutnya
$$\left[R^2-X^2+(\omega M)^2\right]^2+4R^2X^2$$
Turunkan terhadap $X^2$ dan samakan dengan nol: $X^2=(\omega M)^2-R^2$.

**Langkah 3.** $4L^2\delta^2=\omega_0^2L^2k^2-R^2$, jadi $\delta=\pm\frac{\omega_0}2\sqrt{k^2-k_c^2}$ dengan $k_c=\frac R{\omega_0L}=0.01$. Jaraknya
$$\frac{\omega_0}{2\pi}\sqrt{k^2-k_c^2}=1.59\ \text{MHz}\cdot\sqrt{0.0008}=45.0\ \text{kHz}$$`, r`**Step 1.** Write $X=\omega L-\frac1{\omega C}$ for the reactance of each loop. Near $\omega_0$, $X\approx2L\delta$ with $\delta=\omega-\omega_0$.

**Step 2.** The two loop equations give $|I_2|=\frac{\omega MV}{|(R+jX)^2+(\omega M)^2|}$. The square of the denominator is
$$\left[R^2-X^2+(\omega M)^2\right]^2+4R^2X^2$$
Differentiate with respect to $X^2$ and set it to zero: $X^2=(\omega M)^2-R^2$.

**Step 3.** $4L^2\delta^2=\omega_0^2L^2k^2-R^2$, so $\delta=\pm\frac{\omega_0}2\sqrt{k^2-k_c^2}$ with $k_c=\frac R{\omega_0L}=0.01$. The distance is
$$\frac{\omega_0}{2\pi}\sqrt{k^2-k_c^2}=1.59\ \text{MHz}\cdot\sqrt{0.0008}=45.0\ \text{kHz}$$`], 0.03)),

  exam('pengali-frekuensi', 'fasor', 35, ['Mengambil frekuensi tiga kali dari gelombang kotak', 'Taking three times the frequency from a square wave'],
    [r`Sebuah sumber menghasilkan gelombang kotak yang berpindah-pindah antara $+10$ V dan $-10$ V, sama lama di keduanya, dengan frekuensi sudut $\omega_1=10^4$ rad/s. Kita membutuhkan sinus dengan frekuensi sudut $3\omega_1$, dan memperolehnya dengan sebuah filter.

Setiap gelombang periodik bisa ditulis sebagai jumlah sinus. Untuk gelombang kotak ini
$$v_s(t)=\frac{40}\pi\left(\sin\omega_1t+\frac13\sin3\omega_1t+\frac15\sin5\omega_1t+\dots\right)$$
Suku pertama disebut **komponen dasar**, dan suku dengan $n\omega_1$ disebut **harmonik ke-$n$**. Rumus ini boleh kamu pakai tanpa membuktikannya.

Filternya rangkaian seri: induktor $L=\frac{10}3$ mH, kapasitor $C=\frac13$ µF, dan resistor $R=10$ Ω. Keluarannya tegangan pada $R$. Rangkaiannya linear, jadi menurut superposisi setiap harmonik boleh dihitung sendiri dengan fasor.`,
    r`A source produces a square wave that switches between $+10$ V and $-10$ V, spending equal times at both, with angular frequency $\omega_1=10^4$ rad/s. We need a sine of angular frequency $3\omega_1$, and obtain it with a filter.

Every periodic wave can be written as a sum of sines. For this square wave
$$v_s(t)=\frac{40}\pi\left(\sin\omega_1t+\frac13\sin3\omega_1t+\frac15\sin5\omega_1t+\dots\right)$$
The first term is called the **fundamental**, and the term with $n\omega_1$ the **$n$-th harmonic**. You may use this formula without proving it.

The filter is a series circuit: an inductor $L=\frac{10}3$ mH, a capacitor $C=\frac13$ µF and a resistor $R=10$ Ω. The output is the voltage across $R$. The circuit is linear, so by superposition each harmonic may be computed on its own with phasors.`],
    { els: [el('V', [0, 0], [0, 2], 'v_s'), el('L', [0, 0], [2.4, 0], 'L'), el('C', [2.4, 0], [4.6, 0], 'C'), el('R', [4.6, 0], [4.6, 2], 'R', '10 Ω'), ...w([0, 2], [4.6, 2]), ...dots([4.6, 0])], netlist: 'V1 s 0 4.24413\nL1 s a 3.33333m\nC1 a out 0.333333u\nR1 out 0 10', omega: 3e4 },
    [r`Untuk harmonik ke-$n$, hitung reaktansi $X_n=n\omega_1L-\frac1{n\omega_1C}$. Amplitudo keluarannya adalah amplitudo masukannya dikali $\frac R{\sqrt{R^2+X_n^2}}$.`, r`For the $n$-th harmonic, compute the reactance $X_n=n\omega_1L-\frac1{n\omega_1C}$. Its output amplitude is the input amplitude times $\frac R{\sqrt{R^2+X_n^2}}$.`],
    part([r`Berapa amplitudo harmonik ketiga di keluaran?`, r`What is the amplitude of the third harmonic at the output?`], 'V', trip(3), [r`Frekuensi resonansinya $\omega_0=\frac1{\sqrt{LC}}=3\times10^4$ rad/s, tepat $3\omega_1$. Di sana reaktansi induktor dan kapasitor, masing-masing 100 Ω, saling menghapus. Jadi seluruh harmonik ketiga muncul di $R$: $\frac{40}{3\pi}=4.24$ V.`, r`The resonant frequency is $\omega_0=\frac1{\sqrt{LC}}=3\times10^4$ rad/s, exactly $3\omega_1$. There the reactances of inductor and capacitor, 100 Ω each, cancel. So the whole third harmonic appears across $R$: $\frac{40}{3\pi}=4.24$ V.`]),
    part([r`Berapa amplitudo komponen dasar yang masih lolos ke keluaran?`, r`What amplitude of the fundamental still gets through to the output?`], 'V', trip(1), [r`$X_1=10^4\cdot\frac{10^{-2}}3-\frac{3\times10^6}{10^4}=33.3-300=-266.7$ Ω. Jadi
$$\frac{40}\pi\cdot\frac{10}{\sqrt{10^2+266.7^2}}=12.73\cdot0.0375=0.477\ \text{V}$$`, r`$X_1=10^4\cdot\frac{10^{-2}}3-\frac{3\times10^6}{10^4}=33.3-300=-266.7$ Ω. So
$$\frac{40}\pi\cdot\frac{10}{\sqrt{10^2+266.7^2}}=12.73\cdot0.0375=0.477\ \text{V}$$`]),
    part([r`Berapa amplitudo harmonik kelima di keluaran?`, r`What is the amplitude of the fifth harmonic at the output?`], 'V', trip(5), [r`$X_5=166.7-60=106.7$ Ω, jadi
$$\frac{40}{5\pi}\cdot\frac{10}{\sqrt{10^2+106.7^2}}=2.546\cdot0.0933=0.238\ \text{V}$$`, r`$X_5=166.7-60=106.7$ Ω, so
$$\frac{40}{5\pi}\cdot\frac{10}{\sqrt{10^2+106.7^2}}=2.546\cdot0.0933=0.238\ \text{V}$$`]),
    part([r`**Distorsi** keluaran adalah nilai efektif gabungan komponen yang tidak diinginkan, dibagi nilai efektif harmonik ketiga. Berapa persen distorsinya, kalau hanya harmonik ke-1 dan ke-5 yang dihitung?`, r`The **distortion** of the output is the combined effective value of the unwanted components, divided by the effective value of the third harmonic. What percentage is it, counting only harmonics 1 and 5?`], '%', (100 * Math.hypot(trip(1), trip(5))) / trip(3), [r`Sinus dengan frekuensi yang berbeda tidak saling memengaruhi dalam rata-rata, jadi kuadrat nilai efektifnya dijumlahkan. Faktor $\frac1{\sqrt2}$ muncul di atas dan di bawah, jadi amplitudonya boleh langsung dipakai:
$$\frac{\sqrt{0.477^2+0.238^2}}{4.24}=12.6\%$$`, r`Sines of different frequencies do not affect each other on average, so the squares of their effective values add. The factor $\frac1{\sqrt2}$ appears above and below, so the amplitudes may be used directly:
$$\frac{\sqrt{0.477^2+0.238^2}}{4.24}=12.6\%$$`])),

  exam('sintesis-lc', 'laplace', 55, ['Merancang rangkaian dari impedansinya', 'Designing a circuit from its impedance'],
    [r`Biasanya rangkaiannya diketahui dan impedansinya dicari. Di sini kebalikannya: impedansinya ditentukan, dan kita mencari rangkaian yang memilikinya. Masalah ini disebut **sintesis**. Rangkaiannya hanya boleh berisi induktor dan kapasitor. Impedansi yang diminta, sebagai fungsi frekuensi kompleks $s$, adalah
$$Z(s)=\frac{(s^2+1)(s^2+9)}{s(s^2+4)}$$

Angka-angkanya **ternormalisasi**: impedansi diukur dalam 1 Ω dan frekuensi sudut dalam 1 rad/s, jadi induktansi dalam henry dan kapasitansi dalam farad. Nilai yang bisa dibuat diperoleh dengan penskalaan di bagian (d).

Ada dua cara menyusunnya.

**Bentuk Foster:** sebuah induktor, sebuah kapasitor, dan satu tangki (induktor paralel dengan kapasitor), semuanya seri.

**Bentuk Cauer:** tangga seperti di gambar, dengan induktor $L_1$ dan $L_3$ di lengan seri dan kapasitor $C_2$ dan $C_4$ ke ground.`,
    r`Usually the circuit is known and its impedance is sought. Here it is the other way round: the impedance is prescribed, and we look for a circuit that has it. This problem is called **synthesis**. The circuit may contain only inductors and capacitors. The required impedance, as a function of the complex frequency $s$, is
$$Z(s)=\frac{(s^2+1)(s^2+9)}{s(s^2+4)}$$

The numbers are **normalised**: impedance is measured in units of 1 Ω and angular frequency in units of 1 rad/s, so inductances are in henries and capacitances in farads. Values that can be built are obtained by the scaling in part (d).

There are two ways to arrange it.

**Foster form:** an inductor, a capacitor and one tank (an inductor in parallel with a capacitor), all in series.

**Cauer form:** a ladder as in the drawing, with inductors $L_1$ and $L_3$ in the series arms and capacitors $C_2$ and $C_4$ to ground.`],
    { els: [{ k: 'term', at: [0, 0] }, { k: 'term', at: [0, 2.2] }, el('L', [0, 0], [2.6, 0], 'L_1'), el('C', [2.6, 0], [2.6, 2.2], 'C_2'), el('L', [2.6, 0], [5.4, 0], 'L_3'), el('C', [5.4, 0], [5.4, 2.2], 'C_4'), ...w([0, 2.2], [5.4, 2.2]), ...dots([2.6, 0], [2.6, 2.2])],
      netlist: 'I1 0 in 1\nL1 in a 1\nC2 a 0 0.1666667\nL3 a b 2.4\nC4 b 0 0.2777778', omega: 0.5 },
    [r`Untuk Foster, uraikan $Z(s)$ menjadi pecahan parsial: setiap suku adalah impedansi satu bagian. Untuk Cauer, lakukan pembagian polinom, balik sisanya, dan ulangi. Setiap hasil bagi berbentuk konstanta kali $s$, dan konstanta itu adalah nilai elemennya.`, r`For Foster, split $Z(s)$ into partial fractions: every term is the impedance of one part. For Cauer, divide the polynomials, invert the remainder, and repeat. Every quotient is a constant times $s$, and that constant is the value of an element.`],
    part([r`**Foster.** Berapa induktansi di dalam tangki paralelnya?`, r`**Foster.** What is the inductance in the parallel tank?`], 'H', 0.9375, [r`**Langkah 1.** Tulis $Z=s+\frac As+\frac{Bs}{s^2+4}$. Suku $s$ adalah induktor 1 H, dan $\frac As$ kapasitor seri.

**Langkah 2.** $A$ diperoleh dengan mengalikan $Z$ dengan $s$ dan mengambil $s=0$: $A=\frac{1\cdot9}4=2.25$. $B$ diperoleh dengan mengalikan dengan $\frac{s^2+4}s$ dan mengambil $s^2=-4$:
$$B=\left.\frac{(s^2+1)(s^2+9)}{s^2}\right|_{s^2=-4}=\frac{(-3)(5)}{-4}=3.75$$

**Langkah 3.** Tangki dengan $L$ dan $C$ punya impedansi $\frac{sL}{1+s^2LC}=\frac{s/C}{s^2+1/(LC)}$. Bandingkan: $\frac1C=3.75$ dan $\frac1{LC}=4$, jadi $L=\frac{3.75}4=0.9375$ H.`, r`**Step 1.** Write $Z=s+\frac As+\frac{Bs}{s^2+4}$. The term $s$ is an inductor of 1 H, and $\frac As$ a series capacitor.

**Step 2.** $A$ is found by multiplying $Z$ by $s$ and setting $s=0$: $A=\frac{1\cdot9}4=2.25$. $B$ is found by multiplying by $\frac{s^2+4}s$ and setting $s^2=-4$:
$$B=\left.\frac{(s^2+1)(s^2+9)}{s^2}\right|_{s^2=-4}=\frac{(-3)(5)}{-4}=3.75$$

**Step 3.** A tank of $L$ and $C$ has the impedance $\frac{sL}{1+s^2LC}=\frac{s/C}{s^2+1/(LC)}$. Compare: $\frac1C=3.75$ and $\frac1{LC}=4$, so $L=\frac{3.75}4=0.9375$ H.`]),
    part([r`**Cauer.** Berapa $C_2$?`, r`**Cauer.** What is $C_2$?`], 'F', 1 / 6, [r`**Langkah 1.** Kalikan pembilangnya: $Z=\frac{s^4+10s^2+9}{s^3+4s}$. Bagi: hasilnya $s$, dengan sisa $\frac{6s^2+9}{s^3+4s}$. Jadi $L_1=1$ H, dan sisanya impedansi rangkaian di belakang $L_1$.

**Langkah 2.** Di belakangnya ada kapasitor paralel, jadi pakai admitansi, yaitu kebalikan sisa itu:
$$\frac{s^3+4s}{6s^2+9}=\frac s6+\frac{2.5s}{6s^2+9}$$

**Langkah 3.** Suku pertama adalah admitansi $sC_2$, jadi $C_2=\frac16=0.167$ F.`, r`**Step 1.** Multiply out the numerator: $Z=\frac{s^4+10s^2+9}{s^3+4s}$. Divide: the result is $s$, with remainder $\frac{6s^2+9}{s^3+4s}$. So $L_1=1$ H, and the remainder is the impedance of the circuit behind $L_1$.

**Step 2.** Behind it there is a shunt capacitor, so use the admittance, the inverse of that remainder:
$$\frac{s^3+4s}{6s^2+9}=\frac s6+\frac{2.5s}{6s^2+9}$$

**Step 3.** The first term is the admittance $sC_2$, so $C_2=\frac16=0.167$ F.`]),
    part([r`**Cauer.** Berapa $C_4$?`, r`**Cauer.** What is $C_4$?`], 'F', 1 / 3.6, [r`Balik lagi sisanya, sekarang sebagai impedansi:
$$\frac{6s^2+9}{2.5s}=2.4s+\frac{3.6}s$$
Suku pertama adalah $sL_3$, jadi $L_3=2.4$ H. Suku kedua adalah $\frac1{sC_4}$, jadi $C_4=\frac1{3.6}=0.278$ F.`, r`Invert the remainder again, now as an impedance:
$$\frac{6s^2+9}{2.5s}=2.4s+\frac{3.6}s$$
The first term is $sL_3$, so $L_3=2.4$ H. The second is $\frac1{sC_4}$, so $C_4=\frac1{3.6}=0.278$ F.`]),
    part([r`Rangkaian Cauer itu harus dipakai pada tingkat impedansi 600 Ω dan frekuensi sudut $10^5$ rad/s, sebagai pengganti 1 Ω dan 1 rad/s. Berapa $L_3$ yang sebenarnya?`, r`The Cauer circuit is to be used at an impedance level of 600 Ω and an angular frequency of $10^5$ rad/s, instead of 1 Ω and 1 rad/s. What is the actual $L_3$?`], 'H', (2.4 * 600) / 1e5, [r`Impedansi induktor pada frekuensi baru, $10^5L'$, harus 600 kali impedansi lamanya pada 1 rad/s, yaitu $600\cdot2.4$:
$$L'=2.4\cdot\frac{600}{10^5}=14.4\ \text{mH}$$

Untuk kapasitor aturannya $C'=\frac C{600\cdot10^5}$, karena impedansinya berbanding terbalik dengan $C$.`, r`The impedance of the inductor at the new frequency, $10^5L'$, must be 600 times its old impedance at 1 rad/s, that is $600\cdot2.4$:
$$L'=2.4\cdot\frac{600}{10^5}=14.4\ \text{mH}$$

For capacitors the rule is $C'=\frac C{600\cdot10^5}$, as their impedance is inversely proportional to $C$.`])),
];
