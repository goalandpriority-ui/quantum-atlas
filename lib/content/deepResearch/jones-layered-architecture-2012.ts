import type { DeepProfile } from "../deepTypes";

export const jonesLayeredArchitecture2012Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Five layers, five clocks: the stack as the paper defines it",
      body: [
        "The central claim of the paper is organisational rather than a theorem: a quantum computer can be designed as a stack in which each layer takes the unreliable, fast operations of the layer below and offers slower, more reliable ones to the layer above. Each layer has a single job, its own error budget and its own clock. A designer working on surface-code layouts need not know how a laser pulse is shaped, only that the virtual gates handed up have error about 10⁻³ and take 32 ns.",
        "The table below lists the layers with the clock periods from the paper’s Table VI and the Toffoli time from its Section VI. The ratio column is QuantumAtlas arithmetic and shows how much each layer stretches time. The steps are uneven: the virtual and error-correction layers multiply the clock by 4 and 8, while the logical layer multiplies it by about 117, because a logical CNOT is a long sequence of surface-code cycles.",
      ],
      table: {
        caption: "Clock periods by layer as reported by Jones et al. (2012), Table VI and Section VI. Ratios computed for this page.",
        headers: ["Layer", "Main job", "Clock period", "Set by", "Ratio to layer below"],
        rows: [
          ["1 Physical", "Spins, laser pulses, readout", "8 ns", "Laser repetition rate", "—"],
          ["2 Virtual", "Decoupling and pulse compensation", "32 ns", "Virtual single-qubit gate", "4"],
          ["3 Error correction", "Surface-code check cycle", "256 ns", "Lattice refresh", "8"],
          ["4 Logical", "Logical gates and distillation", "30 µs", "Logical CNOT", "about 117"],
          ["5 Application", "Algorithm built from Toffolis", "930 µs per Toffoli", "31 logical cycles", "31"],
        ],
      },
      after: [
        "Two checks on the logical row can be done by hand. The paper gives the CNOT cost as 13⌈d/4⌉ lattice steps; at d = 31 that is 13 × 8 = 104 steps, or 104 × 256 ns = 26.6 µs. The listed 30 µs is therefore a little above the bare braid time, which reads as a rounded-up clock with some margin; the paper does not spell out the difference. A Hadamard, at 13⌈d/8⌉ = 52 steps, fits inside one logical cycle with room to spare.",
        "From an 8 ns pulse to a 930 µs Toffoli is a factor of about 116,000; over the whole 1.81-day factoring run the laser period repeats about 2 × 10¹³ times.",
      ],
    },
    {
      heading: "QuDOS: what the quantum-dot layer assumes",
      body: [
        "The physical layer is a specific proposal rather than a placeholder. Each qubit is the spin of one electron trapped in a self-assembled InGaAs quantum dot, a nanometre-scale island of semiconductor that confines charge. The dots are placed 1 µm apart in a square array inside a planar optical microcavity: two stacks of distributed Bragg reflector mirrors with a half-wavelength layer between them, grown by molecular beam epitaxy, with quality factor above 10⁵. The trion transition that the lasers drive lies near 900 nm; Appendix A uses 920 nm for the laser.",
        "Table I of the paper gives four operations. Spin precession about the Z axis in an applied magnetic field is listed at 40 ps. A broadband optical pulse, detuned from the trion transition, rotates the spin in 14 ps. An entangling gate between two dots, through a nonlinear phase shift from the shared cavity mode, is put at 32 ns. A quantum non-demolition readout using the dispersive phase shift of the cavity takes about 1 ns. The paper marks the last two as simulation estimates, not measured values.",
        "The fast single-qubit control rests on experiments by the same Stanford group. Press, Ladd, Zhang and Yamamoto reported in Nature in 2008 complete control of a single quantum-dot electron spin with ultrafast optical pulses, combining optical initialisation and detection with a single-qubit gate built from two pulses. The two-qubit gate rests on a proposal by Ladd and Yamamoto, posted in 2009 and published in Physical Review B in 2011, for a measurement-free controlled-phase gate driven by a single laser pulse in a modest-Q planar cavity. Its arXiv version describes pulse lengths of ten to hundreds of nanoseconds and treats a cooperativity of about 100 as reasonable for large-area dots.",
        "The coherence numbers explain why the second layer exists. The paper quotes T₂* ≈ 2 ns for the inhomogeneous dephasing of the spin and T₂ ≈ 3 µs for the intrinsic coherence. A 32 ns two-qubit gate is 16 times longer than T₂*, so without echo techniques the spin would lose phase during every entangling gate. With decoupling, the relevant scale becomes T₂, about 94 times the 32 ns virtual clock, which is still a thin margin and is the reason the virtual layer is designed so carefully.",
      ],
    },
    {
      heading: "From picosecond pulses to 32 ns virtual gates",
      body: [
        "The virtual layer turns raw pulses into gates that behave as if the qubit were much cleaner. Its first tool is 8H, a train of eight Hadamard pulses separated by τ = 1 ns. Repeated inversions refocus the slow magnetic noise from the nuclear spins in the dot, the same idea as a spin echo, so one 8H iteration lasts 8 ns and sets the physical clock. Its second tool is BB1, a compensating pulse sequence that makes systematic rotation-angle errors cancel; it needs four arbitrary rotations, so a virtual gate embedded in the decoupling train takes 32 ns.",
        "The third tool is not physical at all. Pauli corrections from error correction, and Pauli gates requested by the algorithm, are never applied as pulses. They are stored as a Pauli frame, a classical record of which of I, X, Y or Z should be applied to each virtual qubit; Clifford gates update the record, and final measurement results are reinterpreted through it. Since the Pauli group up to phase has four elements, the frame needs two bits per virtual qubit, about 908 million bits, or roughly 113 MB, for the 4.54 × 10⁸ qubits of the factoring machine. That figure is QuantumAtlas arithmetic, not a number from the paper.",
        "The design choice is that each layer may be clever only within itself. Making the virtual gate a fixed 32 ns object with one quoted error rate lets Layer 3 treat the hardware as a grid of identical qubits. The price is lost efficiency, since an optimisation that crosses layers, such as tailoring decoupling to the check circuit, is ruled out by design.",
      ],
    },
    {
      heading: "Worked example: choosing distance 31 against a 1% failure budget",
      body: [
        "The error-correction layer has one main decision, the code distance d. Here it is traced from the paper’s inputs. The fitted formula is ε_L ≈ C₁ (C₂ ε_V / ε_thresh)^⌊(d+1)/2⌋, with C₁ = 0.13, C₂ = 0.61, ε_thresh = 9 × 10⁻³ and ε_V = 1 × 10⁻³. The base of the power is 0.61 × (10⁻³ / 9 × 10⁻³) = 0.0678, so each increase of d by 2 divides the logical error by about 14.8.",
        "The budget is ε_L ≤ 10⁻²/KQ. With the Table II values K = 1.6 × 10¹¹ lattice cycles and Q = 72,708 logical qubits, KQ = 1.16 × 10¹⁶ and the target is 8.6 × 10⁻¹⁹ per qubit per cycle. At d = 29 the exponent is 15 and ε_L = 0.13 × 0.0678¹⁵ = 3.8 × 10⁻¹⁹, which already passes. At d = 31 the exponent is 16 and ε_L = 2.58 × 10⁻²⁰, the value in Table II. The probability that the whole run fails from logical errors is then KQ ε_L ≈ 0.03%.",
        "The paper’s depth figure is where care is needed. The run lasts 5.21 × 10⁹ logical cycles of 30 µs, which is 1.56 × 10⁵ s. Divided by the 256 ns lattice cycle this gives K ≈ 6.1 × 10¹¹, nearly four times the Table II value. With that K the target tightens to 2.25 × 10⁻¹⁹, d = 29 fails, and d = 31 becomes the smallest odd distance that passes, with an overall failure probability near 0.11%. Either reading supports d = 31; only the second makes it the minimum.",
      ],
      table: {
        caption: "Logical error per lattice cycle from the paper’s Eq. 2 at ε_V = 10⁻³, against the two budgets discussed in the text. Computed for this page; d = 31 matches the paper’s Table II.",
        headers: ["Distance d", "Exponent ⌊(d+1)/2⌋", "ε_L per cycle", "Passes 8.6 × 10⁻¹⁹ (Table II K)", "Passes 2.25 × 10⁻¹⁹ (K from run time)"],
        rows: [
          ["25", "13", "8.3 × 10⁻¹⁷", "no", "no"],
          ["27", "14", "5.6 × 10⁻¹⁸", "no", "no"],
          ["29", "15", "3.8 × 10⁻¹⁹", "yes", "no"],
          ["31", "16", "2.6 × 10⁻²⁰", "yes", "yes"],
          ["33", "17", "1.7 × 10⁻²¹", "yes", "yes"],
        ],
      },
      code: {
        caption: "Distance search and factory demand from the paper’s own rules. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: target eL = 8.60e-19; eV = 1e-03: d = 29, eL = 3.80e-19; eV = 2e-03: d = 39, eL = 5.71e-19; eV = 3e-03: d = 49, eL = 6.59e-19; |A> per cycle = 57.8, factory qubits = 66593.",
        lines: [
          "import math",
          "C1, C2, eth = 0.13, 0.61, 9e-3        # Jones et al., Eq. 2 fit",
          "def eL(d, eV): return C1 * (C2 * eV / eth) ** ((d + 1) // 2)",
          "K, Q = 1.6e11, 72708                  # Table II, 1024-bit Shor",
          "target = 1e-2 / (K * Q)               # 1% failure budget",
          "print(f'target eL = {target:.2e}')",
          "for eV in (1e-3, 2e-3, 3e-3):",
          "    d = next(d for d in range(3, 201, 2) if eL(d, eV) <= target)",
          "    print(f'eV = {eV:.0e}: d = {d}, eL = {eL(d, eV):.2e}')",
          "N = 1024                              # factory demand at speed of data",
          "rate = 7 * 10 * N / (124 * math.log2(N))",
          "print(f'|A> per cycle = {rate:.1f}, factory qubits = {rate * 1152:.0f}')",
        ],
      },
      after: [
        "The second and third lines of output show why the paper warns that ε_V should stay below about 0.2 ε_thresh. Doubling the virtual error to 0.2% pushes the distance from 29 to 39 under the same budget, and tripling it pushes it to 49. Since the qubit count per logical qubit grows roughly with d², a factor of three in gate error costs close to a factor of three in machine size: (49/29)² ≈ 2.9. The paper does not give a formula for its 6,240 virtual qubits per logical qubit, but 6,240 / 31² ≈ 6.5, so the tile is about 6.5 d² qubits for a pair of defects.",
      ],
    },
    {
      heading: "Why the factories hold 92% of the logical qubits",
      body: [
        "The most quoted result of the paper is that distillation dominates, and Appendix B gives enough to rebuild it. Two rules are needed. First, the carry-lookahead adder uses about 10N Toffoli gates spread over a depth of about 4 log₂N Toffoli times, which is 124 log₂N logical cycles since each Toffoli takes 31. Second, each Toffoli consumes 7 distilled |A⟩ states. At full speed the algorithm therefore wants 7 × 10N / (124 log₂N) states per logical cycle. For N = 1024 that is 71,680 / 1,240 = 57.8.",
        "On the supply side, two levels of 15-to-1 distillation cost 16 circuits of 12 logical qubits for 6 cycles each, a volume of 16 × 12 × 6 = 1,152 qubit-cycles per finished |A⟩. A factory region of F logical qubits thus delivers F / 1,152 states per cycle. Setting supply equal to demand gives F = 57.8 × 1,152 ≈ 66,600 logical qubits; the paper’s Table V lists 66,564, which corresponds to 57.78 states per cycle. Adding the 6N = 6,144 data qubits gives the 72,708 of Table II, and 66,564 / 72,708 = 91.5% of the logical machine is factory.",
        "Appendix B’s Table VII then fixes the machine at 10⁵ logical qubits and varies N. Every factory column entry equals 10⁵ − 6N, every generation rate equals that column divided by 1,152, and every maximal consumption rate equals 70N / (124 log₂N). The table below adds a slowdown column, computed for this page as consumption divided by generation where that ratio exceeds 1.",
      ],
      table: {
        caption: "Ancilla generation and maximal consumption per logical cycle for a 10⁵-logical-qubit machine, as reported in Jones et al. (2012), Table VII. The recomputed demand and slowdown columns are QuantumAtlas arithmetic.",
        headers: ["Bits N", "Data qubits 6N", "Factory qubits", "Generation (paper)", "Consumption (paper)", "70N/(124 log₂N)", "Slowdown"],
        rows: [
          ["512", "3,072", "96,928", "84.1", "32.1", "32.1", "none"],
          ["1024", "6,144", "93,856", "81.5", "57.8", "57.8", "none"],
          ["2048", "12,288", "87,712", "76.1", "105.1", "105.1", "1.38×"],
          ["4096", "24,576", "75,424", "65.5", "192.7", "192.7", "2.94×"],
          ["8192", "49,152", "50,848", "44.1", "355.7", "355.7", "8.1×"],
          ["16384", "98,304", "1,696", "1.5", "660.6", "660.6", "about 450×"],
        ],
      },
      after: [
        "Two things follow. Demand grows roughly as N / log₂N while the space left for factories shrinks as 10⁵ − 6N, so a fixed machine meets a wall: by 16,384 bits the data fill 98% of it and the run is limited almost entirely by distillation. And the 1024-bit design in Table V is not the 10⁵-qubit machine of Table VII but a smaller one sized exactly to demand, which is why its factory count matches the consumption column rather than the generation column.",
      ],
    },
    {
      heading: "Rebuilding the 1.81-day factoring headline",
      body: [
        "With the distance and factory size fixed, the physical totals follow by multiplication. The chain below is the full 1024-bit estimate rebuilt from the paper’s stated rules. One step is an inference made for this page and is marked as such: the paper reports a Toffoli depth of 1.68 × 10⁸ but the extracted text does not give its formula, and 4N² sequential adder calls of depth 4 log₂N Toffolis each reproduce it, since 4 × 1024² × 40 = 1.678 × 10⁸.",
      ],
      table: {
        caption: "The 1024-bit Shor estimate traced step by step. Inputs from Jones et al. (2012), Tables II, IV, V and VI and Appendix B; arithmetic computed for this page.",
        headers: ["Step", "Rule", "Result", "Paper’s value"],
        rows: [
          ["Data logical qubits", "6N", "6,144", "6,144"],
          ["Ancilla demand", "70N / (124 log₂N)", "57.8 per logical cycle", "57.8 (Table VII)"],
          ["Factory logical qubits", "demand × 1,152", "about 66,600", "66,564"],
          ["All logical qubits", "data + factories", "72,708", "72,708"],
          ["Quantum dots", "× 6,240 per logical qubit", "453.7 million", "4.54 × 10⁸"],
          ["Chip area", "one dot per µm² at 1 µm pitch", "4.54 cm²", "4.54 cm²"],
          ["Toffoli depth", "4N² × 4 log₂N (inferred here)", "1.678 × 10⁸", "1.68 × 10⁸"],
          ["Logical cycles", "× 31 per Toffoli", "5.21 × 10⁹", "5.21 × 10⁹"],
          ["Run time", "× 30 µs", "156,240 s = 1.81 days", "1.81 days"],
        ],
      },
      after: [
        "Every row matches the paper to the precision printed, which says that the headline is internally consistent and that its inputs are the ones listed. Multiplying qubits by days gives a spacetime volume of about 454 × 1.81 ≈ 822 megaqubit-days for 1024 bits.",
        "The same rules give a rough idea of the 2048-bit case on the paper’s 10⁵-qubit machine. As an illustration only: the inferred depth becomes 4 × 2048² × 44 = 7.38 × 10⁸ Toffolis, or 7.95 days at full speed, and the 1.38× slowdown from Table VII stretches that to about 11 days. With 10⁵ logical qubits at 6,240 each the machine holds 624 million dots. Gidney and Ekerå’s 2019 Table 2 lists this paper at 620 million qubits and 10 days for 2048-bit RSA, close to this rescaling, though the paper itself gives no 2048-bit run time and this page has not seen how they derived theirs.",
      ],
    },
    {
      heading: "The alanine simulation, unpacked",
      body: [
        "The second workload is a first-quantized simulation: every particle has its own register holding its position on a three-dimensional grid with 12 bits per axis, 36 qubits in all. Each time step computes the potential energy in the position basis, applies a quantum Fourier transform to reach the momentum basis for the kinetic energy, and transforms back. The method belongs to the split-operator family; the paper runs 2¹⁰ = 1,024 steps.",
        "Appendix B says that factories need about 260B logical qubits for B particles. Table V lists 15,860 distillation qubits for alanine, and 15,860 / 260 = 61 exactly. Alanine, C₃H₇NO₂, has 13 atoms and 3 × 6 + 7 × 1 + 7 + 2 × 8 = 48 electrons, so 48 electrons plus 13 nuclei is 61 particles. The paper’s text as read for this page does not state B for alanine; that it treats all electrons and nuclei as quantum particles is QuantumAtlas’s reading of the numbers. The 6,650 application qubits then come to about 109 per particle, the 36 position qubits plus arithmetic workspace.",
        "Table VIII gives per-step depths in logical cycles: 1.55 × 10⁵ for the kinetic operator, 6.26 × 10⁵ × B for the potential and 2.57 × 10⁴ for each Fourier transform. With B = 61 and two transforms per step, one step costs 1.55 × 10⁵ + 3.82 × 10⁷ + 5.1 × 10⁴ = 3.84 × 10⁷ cycles, of which the pairwise potential is 99.5%. Times 1,024 steps that is 3.93 × 10¹⁰ cycles, within 0.15% of the 3.94 × 10¹⁰ in Table V, and 3.94 × 10¹⁰ × 30 µs = 13.7 days.",
        "Factories take 15,860 of 22,510 logical qubits, 70.5%, matching the paper’s ‘about 70%’. The run uses fewer dots than factoring but lasts longer, because its Toffoli depth of 1.27 × 10⁹ is about 7.6 times larger.",
      ],
    },
    {
      heading: "Against later factoring estimates",
      body: [
        "Resource estimates for Shor’s algorithm have fallen steeply since 2010. The table puts this paper’s 1024-bit result next to Gidney and Ekerå’s 2048-bit listing of it, their own 2019 estimate and Gidney’s 2025 estimate. The later rows assume a superconducting-style grid with 0.1% gate error, a 1 µs surface-code cycle and a 10 µs reaction time, set out in their abstracts; this paper assumes the same 0.1% for virtual gates but a 256 ns cycle. The rows are therefore not a like-for-like comparison, as Gidney and Ekerå’s own caption warns.",
      ],
      table: {
        caption: "Published factoring estimates. Values as reported in each source; volumes for the last two rows computed for this page from rounded headline figures.",
        headers: ["Source", "Key size", "Cycle time", "Physical qubits", "Time", "Volume (megaqubit-days)"],
        rows: [
          ["Jones et al. 2012, Table V", "1024 bits", "256 ns", "454 million", "1.81 days", "about 822 (computed)"],
          ["Jones et al. as listed by Gidney and Ekerå, Table 2", "2048 bits", "0.25 µs", "620 million", "10 days", "6,200"],
          ["Gidney and Ekerå 2019, title", "2048 bits", "1 µs", "20 million", "about 8 hours", "about 6.7 (computed)"],
          ["Gidney 2025, abstract", "2048 bits", "1 µs", "under 1 million", "under a week", "under 7 (computed)"],
        ],
      },
      after: [
        "The qubit count for the same 2048-bit task fell from 620 million to under one million, a factor above 600, in about fifteen years of published work. Much of that came from the algorithm and logical layers this paper defined: better arithmetic, cheaper non-Clifford gates and denser storage. Gidney’s 2025 abstract names approximate residue arithmetic, yoked surface codes and magic state cultivation as the sources of saving. The hardware assumptions moved the other way, with a slower 1 µs cycle replacing the 256 ns that QuDOS promised.",
        "Hardware has moved too, but more slowly. Google Quantum AI reported in 2024 a distance-7 surface-code memory on 101 superconducting qubits with 0.143% logical error per cycle and an error suppression factor Λ = 2.14 for each step of 2 in distance. In the paper’s model each step of distance divides the error by about 14.8. Since Λ is roughly the ratio of threshold to physical error, a device at 2.14 sits much closer to threshold than the factor of nine that Jones and colleagues assumed, and the distances in their table would have to be much larger on such hardware.",
      ],
    },
    {
      heading: "Common misreadings, and what is still open",
      body: [
        "The headline numbers are easy to quote without their conditions. Some corrections:",
      ],
      bullets: [
        "It did not say RSA could be broken in two days. The 1.81-day figure is for a 1024-bit number on a hypothetical quantum-dot machine that has never been built.",
        "The 0.9% threshold is an input taken from earlier surface-code work, not a result of this paper.",
        "The 2.6 × 10⁻²⁰ logical error is an extrapolation of a fitted formula far below anything measured; no experiment has checked the formula at that level.",
        "The 620 million qubits and 10 days often attributed to the paper come from Gidney and Ekerå’s 2048-bit listing; the paper’s own Table V gives 454 million and 1.81 days for 1024 bits.",
        "The factory share, over 90%, is specific to two-level 15-to-1 distillation and the arithmetic of 2010; later methods cut it sharply, so it is not a law of fault-tolerant machines.",
      ],
      after: [
        "Several questions the paper raised are still open. Optically controlled quantum-dot spins have not yet been run as a surface code with cavity-mediated two-qubit gates. Fast decoding remains an engineering problem: Fowler, Whiteside and Hollenberg showed in 2012 that surface-code error-correction processing can be parallelised to constant average time per round using local hardware, but the 63 µs latency Google reported in 2024 at distance 5 is still above the roughly 10 µs the paper suggested. And whether strict layering costs too much efficiency is debated, since many later savings, such as tailoring the factory layout to the code, come from crossing layer boundaries the paper drew.",
        "An older thread of work by one of the authors runs through the application layer. Van Meter and Itoh’s 2005 study of fast modular exponentiation had already shown that architecture and the choice of adder change running time by large factors, reporting 200 to 700 times faster modular exponentiation at n = 128 with 100n qubits of storage. Jones and colleagues turned that lesson into a full stack in which the adder choice, the factory count and the hardware clock are all visible in one table.",
      ],
    },
  ],
  refs: [
    { title: "Layered architecture for quantum computing (arXiv:1010.5022)", url: "https://arxiv.org/abs/1010.5022", publisher: "arXiv", note: "Opened 30 December 2026. Checked the title, the seven authors, submission on 24 October 2010, version 3 dated 27 September 2012, the DOI 10.1103/PhysRevX.2.031007 and the abstract’s claim that factoring and simulation could run on a timescale of days." },
    { title: "Layered architecture for quantum computing, full text v3", url: "https://arxiv.org/pdf/1010.5022v3", publisher: "arXiv", note: "Opened 30 December 2026. Read the full text and checked the affiliations, Tables I, II, V and VI, Eq. 2 with C₁ ≈ 0.13 and C₂ ≈ 0.61, the gate costs in Table III, the distillation volume of 1,152, the 31-cycle Toffoli, Appendix B Tables VII and VIII, the 260B factory rule, the 10 µs decoding remark and the stated limitations." },
    { title: "Distributed quantum computation architecture using semiconductor nanophotonics", url: "https://arxiv.org/abs/0906.2686", publisher: "arXiv (International Journal of Quantum Information)", note: "Opened 30 December 2026. Checked authors Van Meter, Ladd, Fowler and Yamamoto, the 2009 dates, the DOI and the abstract’s argument that communication costs dominate and its use of topological cluster-state error correction." },
    { title: "A simple, robust, and scalable quantum logic gate with quantum dot cavity QED systems", url: "https://ar5iv.arxiv.org/html/0910.4988", publisher: "ar5iv (arXiv:0910.4988)", note: "Opened 30 December 2026. Checked authors Ladd and Yamamoto, the single-pulse controlled-phase gate in a planar cavity, pulse lengths of ten to hundreds of nanoseconds and cooperativity of about 100 described as reasonable." },
    { title: "Complete quantum control of a single quantum dot spin using ultrafast optical pulses", url: "https://ideas.repec.org/a/nat/nature/v456y2008i7219d10.1038_nature07530.html", publisher: "IDEAS/RePEc record of Nature 456, 218–221 (2008)", note: "Opened 30 December 2026. Checked authors Press, Ladd, Zhang and Yamamoto, the journal details, and the summary of optical initialisation, detection and a two-pulse single-qubit gate with the suggestion of gigahertz clock speeds." },
    { title: "Surface codes: Towards practical large-scale quantum computation", url: "https://arxiv.org/abs/1208.0928", publisher: "arXiv (Physical Review A 86, 032324)", note: "Opened 30 December 2026. Checked authors Fowler, Mariantoni, Martinis and Cleland, the 2012 dates, the journal reference and the abstract’s coverage of braided CNOTs and the Hadamard, S and T operations." },
    { title: "Towards practical classical processing for the surface code", url: "https://arxiv.org/abs/1110.5133v2", publisher: "arXiv (Physical Review Letters 108, 180501)", note: "Opened 30 December 2026. Checked authors Fowler, Whiteside and Hollenberg, the quoted threshold of about 1%, and the claims of O(n²) average processing per round and O(1) with parallel local hardware." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", url: "https://arxiv.org/pdf/1905.09749", publisher: "arXiv (Quantum 5, 433)", note: "Opened 30 December 2026. Read the full text and checked the Jones et al. row of Table 2 (0.1% error, 0.25 µs cycle, 620 million qubits, 10 days, 6,200 megaqubit-days), the caption’s warning on differing assumptions, and Section 1.1 naming this paper among works with the same basic cost model." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv", note: "Opened 30 December 2026. Checked the 21 May 2025 submission, the claim of under a week with fewer than one million noisy qubits, the unchanged 0.1%, 1 µs and 10 µs assumptions, and the three named sources of savings." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv (Google Quantum AI and collaborators, Nature)", note: "Opened 30 December 2026. Checked the distance-7 memory on 101 qubits, 0.143% logical error per cycle, Λ = 2.14, 63 µs decoder latency at distance 5 with a 1.1 µs cycle, and the remark on rare correlated errors in long repetition codes." },
    { title: "Roads towards fault-tolerant universal quantum computation", url: "https://arxiv.org/abs/1612.07330", publisher: "arXiv (Nature)", note: "Opened 30 December 2026. Checked authors Campbell, Terhal and Vuillot, the 2016 and 2018 dates, the DOI and the abstract’s review of magic state distillation and its alternatives with attention to resource costs." },
    { title: "Fast quantum modular exponentiation", url: "https://arxiv.org/abs/quant-ph/0408006", publisher: "arXiv (Physical Review A)", note: "Opened 30 December 2026. Checked authors Van Meter and Itoh, the 2004 and 2005 dates, and the abstract’s report of 200 to 700 times faster modular exponentiation at n = 128 with 100n storage, and O(n) versus O(log n) addition by architecture." },
  ],
};
