# Herakliv Learning

A static site for learning Japanese, circuit analysis, electronics, signals and systems, advanced mathematics, physics, quantum physics, and chip design verification, in Indonesian and English.

**Nihongo:** kana chart and drill, travel phrases (with a full-screen "show this to staff" view),
about 3,400 words (levels from [Jonathan Waller's JLPT lists](http://www.tanos.co.uk/jlpt/), CC BY), 613 kanji, a conjugation drill, JLPT-style practice, a searchable grammar index, and 51 lessons
grouped as Beginner, N5, N4 and N3. Audio uses the browser's Japanese voice.

**Chips:** 102 lessons. The first 29 are for moving from Computer Science into chip design verification: the industry, digital logic, Verilog, SystemVerilog, UVM, FPGA and RISC-V projects, job postings and interview problems. The next 8 are C and assembly: bits, loops with proof, pointers, structs, stack and heap, RISC-V instructions, function calls and compiled code. The next 6 are computation structures: complete sets of gates, shortest forms, the smallest state machine, deadlines, semaphores and sorting networks. The next 8 are a digital systems lab: what is inside an FPGA, SPI and I2C, DRAM, power, LFSRs and CRCs, HDMI, image filters and cameras. The next 10 are signal processing in hardware: fixed point, FIR and IIR filters, CORDIC, two FFT engines, a radio and numerical checking. The next 10 are complex digital systems: microarchitecture, synthesis, static timing, clock gating, AXI, networks on a chip, placement and tape-out. The next 4 are the final project: a spectrum analyser from microphone to screen, verified completely and laid out as a 130 nm chip. The next 12 are constructive computer architecture: a pipelined RISC-V processor with bypassing, branch prediction and precise traps, caches, virtual memory, MSI coherence and memory models. The last 15 are advanced computer architecture: out-of-order execution, speculation, VLIW, vectors, GPUs, the memory hierarchy, locks, snooping coherence, reliability and neural network accelerators. All eight parts come with proofs, plots with a slider, practice and exam problems including olympiad ones. The example code is in [`hdl/`](hdl) and runs with free tools (`cd hdl && make icarus`).

**Circuits:** 42 university-level and olympiad exam problems in several parts with full solutions, and 28 lessons in three levels, from Ohm's law to transmission lines and noise, with proofs
and challenges you can unfold. Random practice problems with worked steps, and a lab that solves any
netlist: DC, AC, diodes, coupled coils, transients and Bode plots.

**Mathematics:** six university courses and two short ones, 94 lessons: single-variable Calculus, from the definition of a limit to Taylor series; Multivariable Calculus, from the dot product to Stokes' theorem and Maxwell's equations; Linear Algebra, from elimination to the SVD and numerical linear algebra; Differential Equations, from direction fields to resonance, Laplace and limit cycles; Complex Variables, from Cauchy's theorem to residues, conformal maps and the argument principle; and Probability, from the axioms and Bayes to Markov chains, the central limit theorem and inference. The short ones are Python for simulation and Algorithms, from amortised cost and hashing to shortest paths, dynamic programming and NP-complete problems in chip design. All have proofs, worked examples, practice problems with fresh numbers and exam problems (123 in all), 29 of them based on the Putnam, IMC, IOI and USAPhO competitions.

**Electronics:** digital circuits at transistor level, from noise margins to gates, memory and power, then semiconductor devices, from doping and junctions to the BJT, the MOSFET, amplifiers and their bandwidth, analogue electronics from power supplies to oscillators, regulators and sensors, solid-state circuit design (cascodes, the 741, compensation, bandgap references, noise), nanoelectronics (tunnelling, Coulomb blockade, quantised conductance, the ballistic FET, limits of scaling, band structure), chip fabrication (yield, oxidation, diffusion, implantation, thin films, lithography, etching, the FinFET, wiring), digital IC design (delay and energy, logical effort, adders, multipliers, registers, metastability, clocks, SRAM, low power, test), and analogue and mixed-signal ICs (gm/Id, CMOS op-amps, noise, mismatch, switched capacitors, SAR and sigma-delta converters, PLLs, layout), 96 lessons in all, with proofs, worked examples, plots with a slider, practice problems with fresh numbers, and exam problems including olympiad ones.

**Physics:** 43 lessons at the level of three calculus-based university courses, mechanics, electricity and magnetism, and electromagnetics, from Newton's laws to antennas and optical fibre, with proofs, worked examples, plots with a slider, practice problems with fresh numbers, and 56 exam problems, 13 of them from physics olympiads.

**Quantum:** 70 lessons at the level of five university courses, Quantum Physics I (from the two-slit experiment to tunnelling, resonances and the hydrogen atom), Quantum Physics II (variation, spin, Dirac notation, uncertainty, coherent states, identical particles, the Bell test, angular momentum), quantum systems engineering (qubits and gates, the transmon, readout, pulses, noise, entanglement, benchmarking, BB84, Grover, error correction), quantum computing (universal gates, Simon, the quantum Fourier transform, Shor, amplitude amplification, adiabatic and measurement-based computing, channels, stabilizer codes, fault tolerance, security proofs) and quantum platforms (single and paired photons, limits of sensing, NV centres, transmon design, trapped ions, cryogenic readout, error mitigation), with proofs, worked examples, plots with a slider, practice problems with fresh numbers, and 76 exam problems, six of them from physics olympiads.

**Signals:** 79 lessons at the level of five university courses, Signals and Systems, Digital Signal Processing (filter design, the FFT, spectral analysis), Modelling and Control (PID, stability, state space, LQR, observers, digital control), Digital Communication (entropy and compression, modulation, detection, capacity, error-correcting codes, wireless channels) and Signals, Systems and Inference (random processes, Wiener and Kalman filters, linear prediction, spectral estimation, hypothesis tests, radar), with proofs, worked examples, plots you can move with a slider, and 86 exam problems, seven of them from mathematics, physics and informatics olympiads. The example programs in [`dsp/`](dsp) are plain Python.

**Levels:** every lesson is listed in a sidebar, grouped as basic, intermediate and advanced. Nothing is locked.

**Review:** spaced repetition cards. Progress stays in the browser; back it up from the review page.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

## Deploy

Every push to `main` goes to `https://azzam2912.github.io/herakliv-learning/`.

GitHub Actions tests, builds and publishes to the `gh-pages` branch. One-time setup after the first
run: **Settings → Pages → Deploy from a branch → `gh-pages`, `/ (root)`**.
