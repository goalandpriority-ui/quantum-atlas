import type { DeepProfile } from "../deepTypes";

export const aaronsonGottesmanStabilizerSimulation2004Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Four upgrades to Gottesman–Knill, and where each one stands now",
      body: [
        "The paper is often remembered only for the tableau, but its abstract lists four contributions of different kinds: a faster simulation algorithm with a working program, a complexity classification, new algorithms for related tasks, and extensions beyond pure stabilizer circuits.",
        "The table puts each task next to the cost the paper gives and the best-known later change found in the sources opened for this page. The “before” column is what the paper says about the original approach; where the paper gives no earlier figure, the cell says so.",
      ],
      table: {
        caption: "Costs as stated in the arXiv full text (version 5) and in the later papers named, all opened on 30 December 2026. n is the number of qubits.",
        headers: ["Task", "Before (as the paper describes)", "Aaronson–Gottesman 2004", "Later change (source)"],
        rows: [
          ["Apply one H, P or CNOT", "O(n)", "O(n)", "Same order; SIMD layout in Stim (Gidney 2021)"],
          ["Measurement with a certain outcome", "O(n³), Gaussian elimination", "O(n²)", "Linear in n by tracking the inverse tableau (Gidney 2021)"],
          ["Measurement with a random outcome", "Not stated separately", "O(n²)", "Whether O(n) is possible was listed as open by the paper"],
          ["Memory per state", "Generators only, about half as many bits", "2n(2n + 1) ≈ 4n² bits", "Graph-state representation (Anders and Briegel 2006)"],
          ["Canonical circuit", "None given", "11 rounds, O(n²/log n) gates", "7 and 9 stages (Maslov and Roetteler, published 2018)"],
          ["Inner product of two states", "None given", "O(n³)", "O(n³) worst case, quadratic on many inputs (Garcia, Markov and Cross)"],
          ["d non-Clifford gates on b qubits", "None given", "O(4^(2bd)·n + n²)", "2^(0.5t)·t³ for t T gates, probabilities only (Bravyi and Gosset 2016)"],
        ],
      },
    },
    {
      heading: "How a row of bits stands for a signed Pauli product",
      body: [
        "Each tableau row describes one Pauli product on n qubits, such as −XIY, using 2n + 1 bits. For qubit j there is an x bit and a z bit: x alone means X, z alone means Z, both mean Y, neither means I. The extra bit r is the sign, with r = 1 for a minus sign. Stabilizer rows never carry a factor i, because a generator must square to the identity.",
        "Multiplying two rows is where care is needed. The bits of the product are just the XOR of the two rows, because single-qubit Paulis multiply like bit vectors up to a phase. The phase is the hard part: XY = iZ but YX = −iZ. The paper’s rowsum(h, i) replaces row h with row i times row h and handles the phase with a function g that returns the power of i produced by each single-qubit product. Summing g over the qubits, adding 2r for each sign, and reducing mod 4 gives 0 (sign +) or 2 (sign −) whenever the two rows commute, which is always the case for the stabilizer rows the algorithm multiplies.",
        "The table lists g for every pair of non-identity Paulis. Each entry was checked for this page against the 2 × 2 matrix product; whenever either factor is I, g is 0.",
      ],
      table: {
        caption: "The phase function g from Section III of the paper, with the first factor taken from row i and the second from row h. Matrix products computed with NumPy on 30 December 2026.",
        headers: ["First factor", "Second X", "Second Y", "Second Z"],
        rows: [
          ["X (x = 1, z = 0)", "g = 0, XX = I", "g = 1, XY = iZ", "g = −1, XZ = −iY"],
          ["Y (x = 1, z = 1)", "g = −1, YX = −iZ", "g = 0, YY = I", "g = 1, YZ = iX"],
          ["Z (x = 0, z = 1)", "g = 1, ZX = iY", "g = −1, ZY = −iX", "g = 0, ZZ = I"],
        ],
      },
      after: [
        "The signs of destabilizer rows never influence any result, so a rowsum into a destabilizer row may produce an odd power of i without anything breaking.",
      ],
    },
    {
      heading: "A three-qubit circuit traced through the tableau",
      body: [
        "Computed for this page on 30 December 2026. The circuit below was chosen so that one measurement gets its minus sign purely from powers of i, which is the case that the function g exists to handle. Qubits are numbered 0, 1, 2 (the paper counts from 1), and in each Pauli label the leftmost letter acts on qubit 0. The circuit is: H on 0, P on 0, CNOT from 0 to 1, P on 1, H on 0, H on 1, CNOT from 0 to 2, CNOT from 1 to 2.",
        "In words, the first four gates make (|00⟩ − |11⟩)/√2: H and P give (|0⟩ + i|1⟩)/√2, CNOT gives (|00⟩ + i|11⟩)/√2, and the second phase gate turns i into −1. The two Hadamards give (|01⟩ + |10⟩)/√2, whose qubits always disagree, and the last two CNOTs write their parity onto qubit 2, which therefore ends in |1⟩. A state-vector run confirms the final state is (|011⟩ + |101⟩)/√2.",
      ],
      table: {
        caption: "Tableau after each gate, from a Python implementation of the paper’s rules run on 30 December 2026 (destabilizers D, stabilizers S). Each stabilizer set was checked against a state vector: every listed stabilizer has expectation value +1.",
        headers: ["Step", "Gate", "Destabilizers D", "Stabilizers S"],
        rows: [
          ["0", "start |000⟩", "+XII, +IXI, +IIX", "+ZII, +IZI, +IIZ"],
          ["1", "H on 0", "+ZII, +IXI, +IIX", "+XII, +IZI, +IIZ"],
          ["2", "P on 0", "+ZII, +IXI, +IIX", "+YII, +IZI, +IIZ"],
          ["3", "CNOT 0→1", "+ZII, +IXI, +IIX", "+YXI, +ZZI, +IIZ"],
          ["4", "P on 1", "+ZII, +IYI, +IIX", "+YYI, +ZZI, +IIZ"],
          ["5", "H on 0", "+XII, +IYI, +IIX", "−YYI, +XZI, +IIZ"],
          ["6", "H on 1", "+XII, −IYI, +IIX", "+YYI, +XXI, +IIZ"],
          ["7", "CNOT 0→2", "+XIX, −IYI, +IIX", "+YYX, +XXX, +ZIZ"],
          ["8", "CNOT 1→2", "+XIX, −IYX, +IIX", "+YYI, +XXI, +ZZZ"],
        ],
      },
      after: [
        "At step 5, Hadamard on qubit 0 turns Y into −Y, so +YYI becomes −YYI; at step 6 the Hadamard on qubit 1 does the same to the other Y and the sign returns to +. The whole run uses 7 rows of 7 bits, 49 bits in all, and never stores an amplitude.",
        "The final stabilizers say the state has YY = +1 and XX = +1 on the first two qubits, and ZZZ = +1 on all three. Neither of the first two rows mentions Z on qubit 2, so it is not obvious from the rows alone that qubit 2 is fixed. Finding that out is the job of the measurement rule.",
      ],
    },
    {
      heading: "Two measurements, two different sources of a minus sign",
      body: [
        "Measure qubit 2 first. The rule looks at column 2 of the stabilizer x bits: YYI, XXI and ZZZ all have x = 0 there, so no stabilizer anticommutes with Z on qubit 2 and the outcome is certain. To find it, the rule reads column 2 of the destabilizer x bits: +XIX, −IYX and +IIX all have x = 1 there, so all three stabilizers must be multiplied together in the scratch row. The second step is the interesting one: XXI times YYI gives (iZ)(iZ) = −ZZ on the first two qubits, so the g values sum to 2 and the sign flips although both rows have a + sign. Multiplying by +ZZZ leaves −IIZ, which says qubit 2 reads 1.",
        "Now measure qubit 0, choosing outcome 0. Column 0 of the stabilizer x bits has ones in YYI and XXI, so the outcome is random. The pivot YYI is multiplied into XXI, giving (−iZ)(−iZ) = −ZZI, is copied into its partner’s destabilizer slot, and is replaced by +ZII. The new tableau is D = +YYI, −IYX, +IIX and S = +ZII, −ZZI, +ZZZ.",
        "Finally measure qubit 1. No stabilizer has an x bit in column 1, so the outcome is certain. The destabilizers +YYI and −IYX have x = 1 in column 1, so the scratch row collects +ZII and then −ZZI. This time all g values are 0 and the minus sign comes from the stored sign bit r of −ZZI. The result −IZI means qubit 1 reads 1, the opposite of qubit 0, as the state (|011⟩ + |101⟩)/√2 requires.",
      ],
      table: {
        caption: "Scratch-row arithmetic for the two certain-outcome measurements, from the same run on 30 December 2026. The total is 2r(scratch) + 2r(row) + Σg, taken mod 4.",
        headers: ["Measurement", "Row added", "Σg", "Total mod 4", "Scratch row after"],
        rows: [
          ["Qubit 2 (first)", "+YYI", "0", "0", "+YYI"],
          ["Qubit 2 (first)", "+XXI", "2", "2", "−ZZI"],
          ["Qubit 2 (first)", "+ZZZ", "0", "2", "−IIZ, outcome 1"],
          ["Qubit 1 (after qubit 0 gave 0)", "+ZII", "0", "0", "+ZII"],
          ["Qubit 1 (after qubit 0 gave 0)", "−ZZI", "0", "2", "−IZI, outcome 1"],
        ],
      },
      after: [
        "As a wider check, the implementation was run on 300 random stabilizer circuits on 2 to 6 qubits with up to 19 gates, comparing each measurement verdict with the exact state-vector probability. There were no mismatches.",
      ],
    },
    {
      heading: "Why the partner rows make elimination unnecessary",
      body: [
        "The argument in the paper is short. Suppose Z on qubit a commutes with every stabilizer, so it belongs to the stabilizer group up to sign and equals a product of some of the generators. The question is which ones. Write Zₐ = ± the product of the stabilizers Sᵢ with cᵢ = 1. Now compare with the destabilizer Dᵢ, which anticommutes with Sᵢ and commutes with every other Sⱼ. The product anticommutes with Dᵢ exactly when cᵢ = 1. And Zₐ anticommutes with Dᵢ exactly when Dᵢ has an X or Y on qubit a, that is, when its x bit in column a is 1. So cᵢ is just that x bit, read off directly. No system of equations is solved.",
        "Without destabilizers, the same question is a linear system over GF(2) in n unknowns, solved by Gaussian elimination in order n³ steps. With them, the work is at most n rowsums of length n, or 2n in the random case: order n², paid for by doubling the table. Gates update destabilizers by the same rules as stabilizers, and after a random measurement the old pivot becomes the new destabilizer, so the pairing survives every step.",
        "The numbers in the paper’s implementation section can be checked by simple arithmetic, which is done in the table. The memory claims follow from one observation: with a fixed budget of M bits, a table of c·n² bits fits n = √(M/c) qubits, so cutting c by a factor k multiplies n by √k.",
      ],
      table: {
        caption: "Memory figures from Section IV of the paper next to arithmetic done for this page on 30 December 2026.",
        headers: ["Quantity", "Paper’s statement", "Computed for this page"],
        rows: [
          ["Bits for the tableau (2n rows of 2n + 1 bits)", "About 4n²", "36,006,000 bits = 4.5 MB at n = 3,000"],
          ["Largest size before thrashing on 256 MB", "About 20,000 qubits", "1,600,040,000 bits = 200.0 MB (190.7 MiB) at n = 20,000"],
          ["From 8n² to 4n² bits", "41% more qubits in fixed memory", "√2 − 1 = 0.414"],
          ["From one byte per bit to 8 bits per byte", "183% more qubits", "√8 − 1 = 1.828"],
        ],
      },
    },
    {
      heading: "Repeating the 2004 timing study as an operation count",
      body: [
        "The paper’s timing figure measured seconds on one machine. Seconds depend on the hardware and the programming language, so this page repeats the experiment in a form that does not: it counts how many rowsum operations each measurement needs, since each rowsum costs order n bit operations. The circuit recipe is the paper’s: ⌊βn log₂ n⌋ gates, each a CNOT, H or P with probability 1/3 on random qubits, followed by measuring every qubit in turn. Sizes stop at 1,600 qubits and one circuit was run per setting, so this is an illustration, not a statistical study.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. The Tab class, which implements the paper’s gate, rowsum and measurement rules, is in a separate file and is the same code used for the three-qubit trace above.",
        lines: [
          "import sys, math, time, numpy as np",
          "sys.path.insert(0, sys.argv[1])",
          "from chp import Tab",
          "rng = np.random.default_rng(2026)",
          "print(\"n  beta  gates  rowsums/measurement  random-share  sec/measurement\")",
          "for beta in (0.6, 1.2):",
          "    for n in (100, 200, 400, 800, 1600):",
          "        t = Tab(n); G = math.floor(beta * n * math.log2(n))",
          "        for _ in range(G):",
          "            k = rng.integers(3)",
          "            if k == 0:",
          "                a, b = rng.choice(n, 2, replace=False); t.c(int(a), int(b))",
          "            elif k == 1: t.h(int(rng.integers(n)))",
          "            else: t.p(int(rng.integers(n)))",
          "        t.rowsums = 0; rnd = 0; t0 = time.perf_counter()",
          "        for a in range(n):",
          "            out, kind = t.measure(a, rng=rng); rnd += kind == \"random\"",
          "        dt = (time.perf_counter() - t0) / n",
          "        print(f\"{n:4d} {beta:4.1f} {G:6d} {t.rowsums/n:10.1f} {rnd/n:8.2f} {dt:.5f}\")",
        ],
      },
      table: {
        caption: "Output of the listing (seed 2026), with bit operations estimated as rowsums × 2n. Seconds are for this Python run and are not comparable with the paper’s C timings.",
        headers: ["n", "β", "Gates", "Rowsums per measurement", "Share random", "Bit operations per measurement", "Seconds per measurement"],
        rows: [
          ["100", "0.6", "398", "3.8", "0.56", "760", "0.00010"],
          ["400", "0.6", "2,074", "8.6", "0.75", "6,880", "0.00021"],
          ["1,600", "0.6", "10,218", "31.6", "0.77", "101,120", "0.00104"],
          ["100", "1.2", "797", "26.2", "0.85", "5,240", "0.00036"],
          ["400", "1.2", "4,149", "177.8", "0.95", "142,240", "0.00273"],
          ["1,600", "1.2", "20,436", "984.2", "0.98", "3,149,440", "0.02330"],
        ],
      },
      after: [
        "The counts fit the paper’s qualitative picture. At β = 0.6 a measurement needs only a few dozen row multiplications even at 1,600 qubits, so the linear cost of scanning a column is a large share of the work, a plausible reading of why the paper saw near-linear time there. At β = 1.2 the count is about 0.6n and still rising, so the work is close to quadratic. The full run, including 200 and 800 qubits, shows the β = 0.6 count settling near 0.02n, which suggests quadratic growth with a small constant; one seed at these sizes cannot decide it, as the paper’s own footnote cautions.",
      ],
    },
    {
      heading: "What ⊕L-completeness says, step by step",
      body: [
        "The class ⊕L (parity-L) has several equivalent definitions; the paper uses the one most natural here: the problems that logarithmic-space computations reduce to simulating a polynomial-size circuit of CNOT gates on |0…0⟩. A CNOT circuit is a classical reversible circuit that only XORs bits together, so it computes a linear map over GF(2).",
        "The decision problem is: given a stabilizer circuit, is qubit 1 in state |1⟩ with certainty at the end? (If not, its outcome is 0 with certainty or a fair coin.) The paper shows this problem is ⊕L-complete. One direction is free: CNOT circuits are stabilizer circuits, so anything about CNOT circuits is a special case. The other direction is the theorem, and its idea is that everything in the tableau except the signs is linear.",
      ],
      bullets: [
        "Linearity of the bits: H swaps an x and a z bit, P adds an x bit into a z bit, CNOT adds one column into another. All are XORs, so the final bits are a fixed GF(2)-linear function of the starting bits. For the circuit above, this page computed that 6 × 6 binary matrix and confirmed it is symplectic and linear on 200 random pairs of rows.",
        "Deciding whether the outcome is random: this needs only the x bits of the stabilizer rows in one column at the end, which are linear functions and so can be read off with one call to a CNOT-circuit simulator.",
        "Finding the outcome when it is certain: the sign is the one non-linear piece. The paper’s logarithmic-space machine keeps a single phase, a power of i stored in 2 bits, and updates it gate by gate, asking the oracle for the x and z bits it needs at each step.",
        "One call suffices: a result of Hertrampf, Reith and Vollmer, cited in the paper, shows that a logarithmic-space machine with a ⊕L oracle is no stronger than ⊕L itself, so the whole procedure stays in the class.",
      ],
      after: [
        "The interpretation the authors give is that stabilizer circuits are probably not universal even for classical computation. The paper’s reasoning is that ⊕L is contained in P and is conjectured not to equal it; if a stabilizer circuit could carry out any polynomial-time classical computation, the two classes would coincide. It concerns decision power under weak reductions, not usefulness: the same circuits run error-correcting codes and teleportation.",
      ],
    },
    {
      heading: "Counting stabilizer states, and why about n²/log n gates is the floor",
      body: [
        "Proposition 2 counts the pure stabilizer states on n qubits as N = 2ⁿ ∏ (2^(n−k) + 1) for k from 0 to n − 1, which the paper notes is 2^((1/2 + o(1))n²). The site’s Stabilizer Formalism Lab lists exact counts for one to four qubits, so this page looks at large n and at what the count implies for circuit length.",
        "The counting argument the paper alludes to runs like this. A circuit step chosen from H, P and CNOT, or “do nothing” so that shorter circuits count, has n + n + n(n − 1) + 1 = n² + n + 1 choices. To reach all N stabilizer states from |0…0⟩, (n² + n + 1)^G must be at least N, so G ≥ log₂ N / log₂(n² + n + 1). Since log₂ N is about n²/2 and log₂(n² + n + 1) is about 2 log₂ n, G must be at least roughly n²/(4 log₂ n). A circuit for every Clifford operation must be at least as long, so the O(n²/log n) canonical form cannot be shortened by more than a constant factor.",
      ],
      table: {
        caption: "Computed for this page on 30 December 2026 from Proposition 2. “Minimum gates” is the smallest G with (n² + n + 1)^G ≥ N.",
        headers: ["n", "log₂ N", "n²/2", "log₂ N ÷ n²", "Choices per gate", "Minimum gates", "n²/log₂ n"],
        rows: [
          ["10", "66.25", "50", "0.6625", "111", "10", "30.1"],
          ["100", "5,151.25", "5,000", "0.5151", "10,101", "388", "1,505.1"],
          ["1,000", "501,501.25", "500,000", "0.5015", "1,001,001", "25,160", "100,343.3"],
        ],
      },
      after: [
        "The lower bound stays about a quarter of n²/log₂ n, the factor 4 coming from the 1/2 in the exponent and the 2 in log₂(n²). Counting gives only this lower bound; the matching upper bound is the real content of the canonical form, and it borrows Patel, Markov and Hayes’s 2003 method, which synthesises any CNOT circuit with O(n²/log n) gates and which they describe as optimal up to a constant factor.",
      ],
    },
    {
      heading: "Beyond Clifford gates: the 2004 extension against later methods",
      body: [
        "Section VII.C expands each of d non-stabilizer gates, on at most b qubits each, in the Pauli basis, so each such gate multiplies the number of tracked terms by up to 4^(2b). The total cost the paper gives is O(4^(2bd)·n + n²). For one-qubit gates such as T, b = 1 and the factor per gate is 16.",
        "Later methods write the non-stabilizer part as a sum of stabilizer states with as few terms as possible, the stabilizer rank. Bravyi and Gosset (2016) reported time poly(n, m) + 2^(0.5t)·t³ to compute an output probability of a circuit with t T gates and m gates in all, and poly(n, m) + 2^(0.23t)·t³·w³ to sample w measured qubits. The table compares the leading factors only, with every constant and the polynomial parts dropped, so it shows growth, not running times.",
      ],
      table: {
        caption: "Illustrative leading factors computed for this page on 30 December 2026. The w³ factor of the sampling bound is omitted.",
        headers: ["T gates t", "16^t (paper’s bound, b = 1)", "2^(0.5t)·t³ (probability)", "2^(0.23t)·t³ (sampling)"],
        rows: [
          ["10", "1.1 × 10¹²", "3.2 × 10⁴", "4.9 × 10³"],
          ["20", "1.2 × 10²⁴", "8.2 × 10⁶", "1.9 × 10⁵"],
          ["50", "1.6 × 10⁶⁰", "4.2 × 10¹²", "3.6 × 10⁸"],
        ],
      },
      after: [
        "At 50 T gates the 2004 factor is about 4 × 10⁴⁷ times the probability factor, which is why the stabilizer-rank papers, including the 2019 follow-up by Bravyi, Browne, Calpin, Campbell, Gosset and Howard with hidden-shift instances of up to 64 T gates or 16 CCZ gates and a QAOA case of stabilizer rank about 10⁶, replaced the Pauli expansion while keeping the paper’s view that non-Clifford gates are the resource to count.",
      ],
    },
    {
      heading: "Common misreadings, and what is still open",
      body: [
        "Shortened versions of the paper’s claims circulate. The points below separate what it says from what it is said to say, then list its open problems and their status in the sources opened for this page.",
      ],
      bullets: [
        "Misreading: the paper proved the Gottesman–Knill theorem. It improved and extended a theorem already in Gottesman’s 1998 paper and earlier work.",
        "Misreading: CHP handles any circuit with thousands of qubits. It handles stabilizer circuits only.",
        "Misreading: ⊕L-completeness means stabilizer circuits are weak in every sense. It concerns deciding outcomes under logarithmic-space reductions, and depends on the belief that ⊕L is smaller than P.",
        "Misreading: entanglement alone makes simulation hard. Highly entangled stabilizer states are easy; hardness needs non-Clifford resources.",
        "Open in 2004, since improved: measuring in O(n) time. Gidney’s Stim reports linear-time deterministic measurements by tracking the inverse tableau.",
        "Open in 2004, since improved: whether 11 rounds are needed. Maslov and Roetteler reduced the form to 7 stages, C–CZ–P–H–P–CZ–C, and gave a two-qubit gate depth of 14n − 4 on a nearest-neighbour line.",
        "Listed as open and not settled in the sources opened here: whether a gate set exists that is neither universal nor classically simulable, and the power of stabilizer circuits on arbitrary product inputs with delayed measurements.",
      ],
      after: [
        "A 2023 survey by Young, Scese and Ebnenasir, which reviews more than 150 simulators and files stabilizer methods under what it calls the Heisenberg approach, still gives O(n³) for inner products between stabilizer states, the same order as in 2004.",
      ],
    },
  ],
  refs: [
    {
      title: "Improved Simulation of Stabilizer Circuits (arXiv abstract page)",
      url: "https://arxiv.org/abs/quant-ph/0406196",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the title, the two authors, first submission 25 June 2004, version 5 dated 18 June 2008, DOI 10.1103/PhysRevA.70.052328, and the four contributions in the abstract: no Gaussian elimination at a factor-2 cost in bits, CHP, ⊕L-completeness, inner products and the O(n²/log n) canonical form, and the three extensions.",
    },
    {
      title: "Improved Simulation of Stabilizer Circuits (full text, version 5)",
      url: "https://arxiv.org/pdf/quant-ph/0406196",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text: affiliations (MIT, Perimeter Institute), the tableau with destabilizers and scratch row, rowsum and the function g, gate and measurement rules and their O(n) and O(n²) costs, CHP on a 650 MHz Pentium III with 256 MB, about 3,000 and 20,000 qubits, the β experiment (n = 200 to 3,200, β = 0.6 to 1.2, 4 hours) and footnote, the memory percentages, Theorem 4 and the Hertrampf–Reith–Vollmer step, Theorem 8 and Corollary 9, Proposition 2, inner products, Section VII costs and the open problems.",
    },
    {
      title: "The Heisenberg Representation of Quantum Computers",
      url: "https://arxiv.org/abs/quant-ph/9807006",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: Daniel Gottesman, submitted 1 July 1998; the abstract’s description of tracking operators rather than states, stabilizer states built from tensor products of Pauli matrices, and the remark that this class shows many quantum effects but not full quantum power.",
    },
    {
      title: "CHP: CNOT-Hadamard-Phase",
      url: "https://www.scottaaronson.com/chp/",
      publisher: "Scott Aaronson (personal website)",
      note: "Opened 30 December 2026. Checked the description of CHP as a stabilizer-circuit simulator, the listed files (chp.c, sample circuits for EPR, GHZ, teleportation, Simon’s algorithm, dense coding and the 9-qubit code, random 10,000-gate circuits on 100, 200 and 300 qubits), the citation to Phys. Rev. A 70, 052328, and the last-modified date of 6 February 2005.",
    },
    {
      title: "Fast simulation of stabilizer circuits using a graph state representation",
      url: "https://arxiv.org/abs/quant-ph/0504117",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: Anders and Briegel, submitted April 2005, version 2 January 2006, DOI 10.1103/PhysRevA.73.022334; the claim of a significant improvement in speed and number of qubits over the Aaronson–Gottesman algorithm, and the existence of an implementation.",
    },
    {
      title: "Stim: a fast stabilizer circuit simulator",
      url: "https://arxiv.org/abs/2103.02202",
      publisher: "arXiv / Quantum",
      note: "Opened 30 December 2026. Abstract page: Craig Gidney, March 2021, DOI 10.22331/q-2021-07-06-497; the distance-100 surface-code benchmark (20 thousand qubits, 8 million gates, 1 million measurements, 15 seconds, about 1 kHz sampling) and the three changes from CHP: inverse tableau for linear-time deterministic measurement, 256-bit SIMD layout, Pauli-frame sampling.",
    },
    {
      title: "Improved classical simulation of quantum circuits dominated by Clifford gates",
      url: "https://arxiv.org/abs/1601.07601",
      publisher: "arXiv / Physical Review Letters",
      note: "Opened 30 December 2026. Abstract page: Bravyi and Gosset, Phys. Rev. Lett. 116, 250501 (2016); running times poly(n, m) + 2^(0.5t)·t³ for probabilities and poly(n, m) + 2^(0.23t)·t³·w³ for sampling, the χ·n³·ε⁻² norm-estimation subroutine, and the 40-qubit hidden-shift demonstration with nearly 50 T gates.",
    },
    {
      title: "Simulation of quantum circuits by low-rank stabilizer decompositions",
      url: "https://arxiv.org/abs/1808.00128",
      publisher: "arXiv / Quantum",
      note: "Opened 30 December 2026. Abstract page: Bravyi, Browne, Calpin, Campbell, Gosset and Howard, DOI 10.22331/q-2019-09-02-181; 40 to 50 qubit circuits with more than 60 non-Clifford gates, hidden shift with up to 64 T or 16 CCZ gates, QAOA with stabilizer rank about 10⁶, no high-performance computers.",
    },
    {
      title: "Shorter stabilizer circuits via Bruhat decomposition and quantum circuit transformations",
      url: "https://arxiv.org/abs/1705.09176",
      publisher: "arXiv / IEEE",
      note: "Opened 30 December 2026. Abstract page: Maslov and Roetteler, submitted May 2017, version 2 June 2018, DOI 10.1109/TIT.2018.2825602; reduction of the 11-stage form to 7 stages C–CZ–P–H–P–CZ–C and to 9 stages via the Bruhat decomposition, two-qubit gate depth 14n − 4 against the earlier 25n on a nearest-neighbour line.",
    },
    {
      title: "Efficient Inner-product Algorithm for Stabilizer States",
      url: "https://arxiv.org/abs/1210.6646",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: Garcia, Markov and Cross, submitted October 2012, version 3 August 2013; Ω(n²) bits to store a state, O(n³) worst-case inner products with quadratic behaviour on many practical cases such as GHZ states, and 4(2ⁿ − 1) nearest-neighbour stabilizer states.",
    },
    {
      title: "Efficient Synthesis of Linear Reversible Circuits",
      url: "https://arxiv.org/abs/quant-ph/0302002",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: Patel, Markov and Hayes, February 2003; O(n²) gates for Gaussian-elimination methods, the information-theoretic O(n²/log n) bound, an algorithm Θ(log n) times better that is optimal up to a constant factor.",
    },
    {
      title: "Simulating Quantum Computations on Classical Machines: A Survey",
      url: "https://arxiv.org/pdf/2311.16505",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text (first part): Young, Scese and Ebnenasir, November 2023; review of more than 150 simulators narrowed to about 45 maintained ones, stabilizer simulation under the Heisenberg method, Cirq’s Clifford simulator described as built on Aaronson–Gottesman, CHP tested on 200 to 3,200 qubits, Stim’s three changes and benchmark, and O(n³) inner products.",
    },
  ],
};
