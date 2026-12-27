// The learning order on the home page, from the basics to the harder courses. A course is a group of levels of one
// track (lib/levels.js); tests/path.test.js checks that every level appears once and after what it needs.
const T = (id, en = id) => ({ id, en });
const course = (id, track, levels, title, text, needs = []) => ({ id, track, levels, title, text, needs });

export const PATH = [
  {
    title: T('Fondasi', 'Foundations'),
    courses: [
      course('calculus', '/math', ['ka-turunan', 'ka-terapan', 'ka-integral', 'ka-takhingga'], T('Kalkulus satu variabel', 'Single-variable calculus'), T('Limit, turunan, integral, deret.', 'Limits, derivatives, integrals, series.')),
      course('mechanics', '/physics', ['fi-gerak', 'fi-kekal', 'fi-putar'], T('Mekanika', 'Mechanics'), T('Gaya, energi, momentum, rotasi, osilasi.', 'Forces, energy, momentum, rotation, oscillation.'), ['calculus']),
      course('circuits', '/circuits', ['basic'], T('Rangkaian dasar', 'Basic circuits'), T('Hukum Ohm dan Kirchhoff, analisis simpul, transien, AC, op-amp.', "Ohm's and Kirchhoff's laws, nodal analysis, transients, AC, op-amps."), ['calculus']),
      course('python', '/math', ['py-alat'], T('Python untuk simulasi', 'Python for simulation'), T('Alat hitung untuk mengecek hasil di materi lain.', 'A tool for checking results in the other courses.')),
    ],
  },
  {
    title: T('Menengah', 'Intermediate'),
    courses: [
      course('multivariable', '/math', ['mv-vektor', 'mv-turunan', 'mv-luas', 'mv-medan'], T('Kalkulus multivariabel', 'Multivariable calculus'), T('Vektor, turunan parsial, integral garis dan permukaan.', 'Vectors, partial derivatives, line and surface integrals.'), ['calculus']),
      course('linear', '/math', ['la-ruang', 'la-ortogonal', 'la-nilai-eigen', 'la-lanjut'], T('Aljabar linear', 'Linear algebra'), T('Ruang vektor, nilai eigen, SVD.', 'Vector spaces, eigenvalues, the SVD.'), ['calculus']),
      course('ode', '/math', ['pd-satu', 'pd-dua', 'pd-sistem'], T('Persamaan diferensial', 'Differential equations'), T('Orde satu dan dua, resonansi, Fourier, Laplace, sistem linear dan nonlinear.', 'First and second order, resonance, Fourier, Laplace, linear and nonlinear systems.'), ['linear']),
      course('complexvars', '/math', ['vk-analitik', 'vk-residu'], T('Variabel kompleks', 'Complex variables'), T('Fungsi analitik, teorema Cauchy, residu, pemetaan konformal, prinsip argumen.', "Analytic functions, Cauchy's theorem, residues, conformal maps, the argument principle."), ['multivariable', 'ode']),
      course('probability', '/math', ['pr-awal', 'pr-sinambung', 'pr-jangka'], T('Probabilitas', 'Probability'), T('Aksioma, Bayes, peubah acak, Poisson, Markov, hukum bilangan besar, limit pusat, inferensi.', 'Axioms, Bayes, random variables, Poisson, Markov, laws of large numbers, the central limit, inference.'), ['multivariable']),
      course('algorithms', '/math', ['ag-data', 'ag-jaringan'], T('Algoritma', 'Algorithms'), T('Biaya teramortisasi, hash, pohon, heap, jalur terpendek, program dinamis, dan soal NP-lengkap di perancangan chip.', 'Amortised cost, hashing, trees, heaps, shortest paths, dynamic programming, and NP-complete problems in chip design.'), ['probability']),
      course('clang', '/chips', ['ca-bahasa', 'ca-mesin'], T('C dan assembly', 'C and assembly'), T('Bit, pointer, struct, stack dan heap, instruksi RISC-V, pemanggilan fungsi, hasil kompilator.', 'Bits, pointers, structs, stack and heap, RISC-V instructions, function calls, compiled code.'), ['python']),
      course('em', '/physics', ['em-muatan', 'em-bahan', 'em-magnet', 'em-maxwell'], T('Listrik dan magnet', 'Electricity and magnetism'), T('Dari hukum Coulomb sampai persamaan Maxwell.', "From Coulomb's law to Maxwell's equations."), ['mechanics', 'multivariable']),
      course('network', '/circuits', ['deep', 'advanced'], T('Rangkaian lanjut', 'Advanced circuits'), T('Teorema, Laplace, filter, umpan balik, saluran transmisi, derau.', 'Theorems, Laplace, filters, feedback, transmission lines, noise.'), ['circuits', 'linear']),
    ],
  },
  {
    title: T('Lanjut', 'Advanced'),
    courses: [
      course('signals', '/signals', ['waktu', 'fourier', 'terapan', 'laplacez'], T('Sinyal dan sistem', 'Signals and systems'), T('Konvolusi, Fourier, sampling, Laplace, Z.', 'Convolution, Fourier, sampling, Laplace, Z.'), ['calculus', 'circuits']),
      course('dsp', '/signals', ['dsp', 'fft', 'spektrum'], T('Pengolahan sinyal digital', 'Digital signal processing'), T('Filter digital, FFT, spektrum.', 'Digital filters, the FFT, spectra.'), ['signals']),
      course('control', '/signals', ['ko-model', 'ko-loop', 'ko-keadaan', 'ko-nyata'], T('Pemodelan dan kontrol', 'Modelling and control'), T('PID, kestabilan, ruang keadaan, LQR, pengamat, kontrol digital.', 'PID, stability, state space, LQR, observers, digital control.'), ['signals', 'linear', 'em']),
      course('electronics', '/electronics', ['el-digital', 'dv-fisika', 'dv-piranti', 'dv-rangkaian', 'an-dasar', 'an-tahap', 'an-sistem'], T('Elektronika', 'Electronics'), T('Rangkaian digital, semikonduktor, BJT, MOSFET, penguat, elektronika analog.', 'Digital circuits, semiconductors, the BJT, the MOSFET, amplifiers, analogue electronics.'), ['circuits', 'em']),
    ],
  },
  {
    title: T('Paling susah', 'Hardest'),
    courses: [
      course('waves', '/physics', ['eg-medan', 'eg-gelombang', 'eg-saluran', 'eg-antena'], T('Elektromagnetika', 'Electromagnetics'), T('Gelombang di bahan, saluran transmisi, pandu gelombang, antena, serat optik.', 'Waves in matter, transmission lines, waveguides, antennas, optical fibre.'), ['em', 'network', 'signals']),
      course('comm', '/signals', ['kd-sumber', 'kd-gelombang', 'kd-deteksi', 'kd-kode'], T('Komunikasi digital', 'Digital communication'), T('Entropi, modulasi, deteksi dalam derau, kapasitas Shannon, kode koreksi galat, kanal nirkabel.', "Entropy, modulation, detection in noise, Shannon's capacity, error-correcting codes, wireless channels."), ['signals', 'linear', 'python']),
      course('inference', '/signals', ['in-tebak', 'in-acak', 'in-saring', 'in-putus'], T('Sinyal, sistem, dan inferensi', 'Signals, systems and inference'), T('Tebakan terbaik, proses acak, spektrum daya, filter Wiener dan Kalman, prediksi linear, uji hipotesis, radar.', 'Best guesses, random processes, power spectra, Wiener and Kalman filters, linear prediction, hypothesis tests, radar.'), ['signals', 'linear', 'python']),
      course('solid', '/electronics', ['ss-inti', 'ss-opamp', 'ss-khusus'], T('Rangkaian solid-state', 'Solid-state circuits'), T('Merancang op-amp, acuan tegangan, dan penguat cahaya sampai ke transistornya.', 'Designing op-amps, voltage references and light amplifiers down to the transistor.'), ['electronics', 'control']),
      course('chips', '/chips', ['map', 'digital', 'verilog', 'sv', 'uvm', 'project'], T('Desain dan verifikasi chip', 'Chip design and verification'), T('Logika digital, Verilog, SystemVerilog, UVM, proyek.', 'Digital logic, Verilog, SystemVerilog, UVM, projects.'), ['electronics']),
      course('compstructures', '/chips', ['st-logika', 'st-sistem'], T('Struktur komputasi', 'Computation structures'), T('Gerbang yang cukup, bentuk terpendek, mesin state terkecil, tenggat, semaphore, jaringan pengurut.', 'Gates that suffice, shortest forms, the smallest state machine, deadlines, semaphores, sorting networks.'), ['chips']),
      course('digitallab', '/chips', ['lb-papan', 'lb-gambar'], T('Lab sistem digital', 'Digital systems lab'), T('Isi FPGA, SPI, I2C, DRAM, daya, LFSR, HDMI, filter gambar, kamera.', 'Inside an FPGA, SPI, I2C, DRAM, power, LFSRs, HDMI, image filters, cameras.'), ['chips']),
      course('dsphardware', '/chips', ['dh-angka', 'dh-mesin'], T('DSP di perangkat keras', 'DSP in hardware'), T('Titik tetap, FIR, IIR, CORDIC, dua mesin FFT, radio di FPGA, verifikasi numerik.', 'Fixed point, FIR, IIR, CORDIC, two FFT engines, a radio in an FPGA, numerical checking.'), ['dsp', 'digitallab']),
      course('quantum', '/quantum', ['ku-gelombang', 'ku-formal', 'ku-terikat', 'ku-hamburan'], T('Fisika kuantum', 'Quantum physics'), T('Fungsi gelombang, sumur, penerowongan, atom hidrogen.', 'Wave functions, wells, tunnelling, the hydrogen atom.'), ['mechanics', 'multivariable', 'linear']),
      course('nano', '/electronics', ['na-gelombang', 'na-balistik', 'na-batas'], T('Nanoelektronika', 'Nanoelectronics'), T('Penerowongan, blokade Coulomb, konduktansi kuantum, FET balistik, batas penskalaan.', 'Tunnelling, Coulomb blockade, quantised conductance, the ballistic FET, the limits of scaling.'), ['electronics', 'quantum']),
      course('fab', '/electronics', ['fb-panas', 'fb-film', 'fb-pola', 'fb-chip'], T('Fabrikasi chip', 'Chip fabrication'), T('Oksidasi, difusi, implantasi, vakum dan film tipis, litografi, etsa, FinFET, kawat.', 'Oxidation, diffusion, implantation, vacuum and thin films, lithography, etching, the FinFET, wires.'), ['electronics']),
      course('icdesign', '/electronics', ['ic-gerbang', 'ic-blok', 'ic-waktu', 'ic-sistem'], T('Desain IC digital', 'Digital IC design'), T('Inverter, usaha logis, penjumlah dan pengali, register, clock, SRAM, hemat daya, pengujian.', 'Inverters, logical effort, adders and multipliers, registers, clocks, SRAM, saving power, testing.'), ['electronics', 'chips']),
      course('complexdigital', '/chips', ['sk-alur', 'sk-susun'], T('Sistem digital kompleks', 'Complex digital systems'), T('Mikroarsitektur, sintesis, timing statis, clock gating, AXI, jaringan dalam chip, placement, tape-out.', 'Microarchitecture, synthesis, static timing, clock gating, AXI, networks on a chip, placement, tape-out.'), ['digitallab', 'icdesign']),
      course('finalproject', '/chips', ['pa-proyek'], T('Proyek akhir', 'Final project'), T('Penganalisis spektrum dari mikrofon ke layar: spesifikasi, mesin FFT, verifikasi, dan tata letak chip.', 'A spectrum analyser from microphone to screen: specification, FFT engine, verification and chip layout.'), ['dsphardware', 'complexdigital']),
      course('constructarch', '/chips', ['ak-prosesor', 'ak-memori'], T('Arsitektur komputer konstruktif', 'Constructive computer architecture'), T('Prosesor RISC-V dengan pipeline, bypass, dan tebakan cabang, cache, trap, memori virtual, koherensi, model memori.', 'A RISC-V processor with a pipeline, bypassing and branch prediction, caches, traps, virtual memory, coherence, memory models.'), ['digitallab']),
      course('modernarch', '/chips', ['al-eksekusi', 'al-data'], T('Arsitektur komputer lanjut', 'Advanced computer architecture'), T('Eksekusi tak berurutan, spekulasi, superskalar, VLIW, vektor dan GPU, hierarki memori, kunci, koherensi snoopy, keandalan, akselerator jaringan saraf.', 'Out-of-order execution, speculation, superscalar, VLIW, vectors and GPUs, the memory hierarchy, locks, snooping coherence, reliability, neural network accelerators.'), ['constructarch']),
      course('mixed', '/electronics', ['ms-rancang', 'ms-teliti', 'ms-ubah'], T('IC analog dan sinyal campuran', 'Analogue and mixed-signal ICs'), T('Metode gm/Id, op-amp CMOS, derau, ketidakcocokan, kapasitor tersaklar, ADC, PLL.', 'The gm/Id method, CMOS op-amps, noise, mismatch, switched capacitors, ADCs, PLLs.'), ['solid', 'signals']),
      course('quantum2', '/quantum', ['sp-keadaan', 'sp-gerak', 'sp-gabung'], T('Fisika kuantum 2: spin dan formalisme', 'Quantum physics 2: spin and formalism'), T('Spin, notasi Dirac, ketidakpastian umum, keadaan koheren, uji Bell, momentum sudut.', 'Spin, Dirac notation, general uncertainty, coherent states, the Bell test, angular momentum.'), ['linear', 'quantum']),
      course('qsystems', '/quantum', ['qs-qubit', 'qs-kendali', 'qs-derau', 'qs-guna'], T('Rekayasa sistem kuantum', 'Quantum systems engineering'), T('Qubit, gerbang, pulsa, pembacaan, derau, keterbelitan, BB84, Grover, koreksi galat.', 'Qubits, gates, pulses, readout, noise, entanglement, BB84, Grover, error correction.'), ['linear', 'quantum']),
      course('qcomputing', '/quantum', ['qc-dasar', 'qc-periode', 'qc-cari', 'qc-kode'], T('Komputasi kuantum', 'Quantum computing'), T('Gerbang universal, Simon, transformasi Fourier, Shor, penguatan amplitudo, saluran, kode stabilizer, toleransi galat.', 'Universal gates, Simon, the Fourier transform, Shor, amplitude amplification, channels, stabilizer codes, fault tolerance.'), ['linear', 'qsystems']),
      course('qplatforms', '/quantum', ['pk-cahaya', 'pk-benda', 'pk-mesin'], T('Platform kuantum', 'Quantum platforms'), T('Foton tunggal dan kembar, batas pengukuran, BB84 di laboratorium, pusat NV, transmon, ion terjebak, kulkas pengencer, mitigasi galat.', 'Single and paired photons, limits of measurement, BB84 in the laboratory, NV centres, transmons, trapped ions, dilution refrigerators, error mitigation.'), ['qsystems', 'qcomputing']),
    ],
  },
];

/** Japanese stands on its own and can run next to the rest. */
export const JAPANESE = {
  title: T('Bahasa Jepang', 'Japanese'),
  courses: [
    course('pemula', '/nihongo', ['pemula'], T('Pemula', 'Beginner'), T('Kana dan kalimat pertama.', 'Kana and first sentences.')),
    course('n5', '/nihongo', ['n5'], T('N5'), T('Pola dan kanji dasar.', 'Basic patterns and kanji.'), ['pemula']),
    course('n4', '/nihongo', ['n4'], T('N4'), T('Bentuk kata kerja dan kalimat majemuk.', 'Verb forms and compound sentences.'), ['n5']),
    course('n3', '/nihongo', ['n3'], T('N3'), T('Nuansa, bahasa sopan, bacaan yang lebih panjang.', 'Nuance, polite language, longer reading.'), ['n4']),
  ],
};
