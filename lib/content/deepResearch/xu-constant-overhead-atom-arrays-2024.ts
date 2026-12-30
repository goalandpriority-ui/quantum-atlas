import type { DeepProfile } from "../deepTypes";

export const xuConstantOverheadAtomArrays2024Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim, with the conditions attached to each part",
      body: [
        "The title promises constant-overhead fault-tolerant computation, but the paper actually makes several separate claims, each with its own support. Some are proved, some are simulated and some are extrapolated from fits. Keeping them apart avoids the most common overstatement, which is to read the title as a measured result.",
        "The table lists each claim as the arXiv full text states it, the kind of evidence behind it, and the condition it depends on. The right-hand column is this page’s reading.",
      ],
      table: {
        caption: "Claims of arXiv:2308.08648v1 (full text read on 30 December 2026). Numbers are the authors’ reported values; the last column is this page’s reading.",
        headers: ["Claim", "Evidence", "Condition", "This page’s reading"],
        rows: [
          ["Product-structure codes can be measured with row and column moves", "Algorithms 2 and 3 with Figure 2", "Crossed AODs that move whole rows or columns, plus static parking traps", "A schedule, checked by construction"],
          ["A single-shot threshold exists for codes with linear confinement", "Supplement, building on earlier theorems", "Single-ancilla circuits; a decoder the supplement calls inefficient in practice", "An existence proof, not a practical decoder"],
          ["Thresholds of 0.63% (hypergraph product) and 0.62% (lifted product)", "Stim simulations with BP+OSD", "Circuit-level depolarizing noise, idling errors left out", "Simulated, under a chosen noise model"],
          ["About 3 ms per layer and 24 ms per round at 10,000 qubits", "Equation 7 with quoted hardware parameters", "τ_t = 50 μs, a_p = 0.02 μm/μs², 5 μm spacing", "A model; recomputed on this page"],
          ["Savings over the surface code in Table I", "Fits to the simulations", "Physical error 10⁻³; surface code from a fitted formula", "Projections for a proposed machine"],
          ["No asymptotic threshold with idling, but practical sizes are fine", "Idling model p_i(n) with Figure 8", "Idling scales with gate error and rearrangement time", "A modelling choice, explored on this page below"],
          ["Teleportation threshold about 0.7%", "Simulations at distances 3, 5 and 7", "Noise only on the merge and split steps", "Simulated; smallest code has 225 qubits"],
        ],
      },
      after: [
        "Two of the seven rows rest on hardware parameters taken from earlier experiments. The rest are properties of codes, schedules and simulations. None is a measurement of the architecture itself.",
      ],
    },
    {
      heading: "What a crossed pair of acousto-optic deflectors can and cannot do",
      body: [
        "An acousto-optic deflector bends a laser beam by an angle set by the radio frequency driving it. Driving one deflector with several frequencies makes several beams in a line, and crossing two deflectors at right angles makes a rectangular grid of moving tweezers, one at each intersection of an x frequency and a y frequency. The paper cites Bluvstein and colleagues’ 2022 work for the ability to control rectangular grids of thousands of atoms this way.",
        "The geometry gives the hardware its parallelism and its limits at the same time. Changing one x frequency moves every atom in that column at once, so the natural operation is a shift applied to an entire column or row. The constraints the authors design around are these.",
      ],
      bullets: [
        "Whole rows and columns move together: the same operation must be applied across every atom sharing an AOD frequency.",
        "Rows and columns may not cross one another, because overlapping frequencies cause radio-frequency beating and atoms would collide.",
        "Atoms can be handed to static traps made by a spatial light modulator and parked while the rest of the grid moves, at the cost of a transfer time τ_t each time.",
        "Entangling gates are global: one laser pulse acts on every pair of atoms that happen to be close together at that moment.",
      ],
      after: [
        "A hypergraph-product code fits these rules because its checks never mix rows and columns. Each X or Z check acts on qubits in one row of the grid and qubits in one column, and the pattern within every row is the same classical Tanner graph. So a single row permutation, applied in parallel to all rows, brings every check’s ancilla next to its data qubit for one colour of the Tanner graph. A random sparse code with no product structure would need a different permutation in every row, which crossed AODs cannot apply at once.",
        "Arbitrary permutations of a line still need care, since rows cannot cross. The authors’ divide-and-conquer method sorts a line of L atoms in about log₂ L layers, each halving the problem, using about 3L/2 traps as workspace. For L = 100 that is 7 layers and 150 traps.",
      ],
    },
    {
      heading: "Worked example: how long one atom move takes, from first principles",
      body: [
        "The paper takes the time for a move over distance l to be √(6l/a_p), where a_p is the largest acceleration the atom can tolerate without being shaken out of its tweezer. Here is one way to see where the 6 comes from, worked for this page. Take the smooth cubic profile x(t) = l(3s² − 2s³), with s = t/T running from 0 to 1. It starts and ends at rest, since its velocity 6ls(1 − s)/T vanishes at both ends. Its acceleration is l(6 − 12s)/T², which is largest in size at the start and the end, where it equals 6l/T².",
        "Setting the peak acceleration equal to a_p gives 6l/T² = a_p, so T = √(6l/a_p). The peak speed, at the midpoint, is 1.5 l/T. A numerical check in Python on 30 December 2026 confirmed both the peak acceleration and the peak speed for the three distances in the table.",
        "With the authors’ quoted a_p = 0.02 μm/μs² and a 5 μm grid spacing, the numbers are below. Distances are this page’s illustration values, chosen as one site, ten sites and a hundred sites.",
      ],
      table: {
        caption: "Move time T = √(6l/a_p) at a_p = 0.02 μm/μs², computed for this page and checked in check.py on 30 December 2026. Distances are illustrations.",
        headers: ["Distance l", "Grid sites at 5 μm", "Move time T", "Average speed l/T", "Peak speed 1.5 l/T"],
        rows: [
          ["5 μm", "1", "38.7 μs", "0.129 m/s", "0.194 m/s"],
          ["50 μm", "10", "122.5 μs", "0.408 m/s", "0.612 m/s"],
          ["500 μm", "100", "387.3 μs", "1.29 m/s", "1.94 m/s"],
        ],
      },
      after: [
        "The key feature is the square root. A move a hundred times longer takes only ten times as long, because the atom spends most of a long move at high speed. This is why the rearrangement time of a whole code grows slowly with its size, and it is the physical root of the n^(1/4) scaling discussed below. It also shows that the 50 μs trap transfer time is comparable to a one-site move, so short moves are dominated by transfers rather than motion.",
      ],
    },
    {
      heading: "Worked example continued: one rearrangement layer and one stabilizer round",
      body: [
        "Equation 7 adds up the cost of the log-depth sort. At layer i of the divide-and-conquer method, atoms move across about 2^i grid sites, and the paper charges two moves per layer, taking √(6·2^i·d/a_p) and √(3·2^i·d/a_p), plus two trap transfers. Summing a geometric series in √2 gives the closed bound t_rearrange < 2τ_t log₂ L + (3 + 2√2)√(6Ld/a_p).",
        "The constant 3 + 2√2 comes out of that series. The sum of √(2^i) up to the largest layer is at most √L times √2/(√2 − 1) = 2 + √2, and (√6 + √3)(2 + √2) simplifies to √6(3 + 2√2). This page checked the identity numerically: both sides equal 14.2767. It also summed the series directly for L = 2⁶, 2¹⁰ and 2¹⁴ and found 1,646, 7,064 and 28,734 μs, each just under the closed bound of 1,806, 7,223 and 28,894 μs.",
        "Now put in the authors’ numbers for a 10,000-qubit code with L ≈ 100, step by step.",
      ],
      bullets: [
        "Transfers: 2 × 50 μs × log₂ 100 = 100 × 6.64 = 664 μs, which the paper rounds to 0.7 ms.",
        "Motion: 6 × 100 × 5 / 0.02 = 150,000 μs², whose square root is 387.3 μs; multiplied by 5.828 this gives 2,257 μs, the paper’s 2.3 ms.",
        "One layer: 664 + 2,257 = 2,921 μs, about 3 ms.",
        "One full stabilizer round: the pipelined schedule needs about 2Δ_C = 8 layers per round, so 8 × 2.92 ms = 23.4 ms, the paper’s 24 ms after rounding the layer to 3 ms.",
        "Against a 10 s coherence time, one round uses 0.23% of it, so about 400 rounds fit in one coherence time.",
      ],
      after: [
        "The pipelining matters. Without it, the product-colouring schedule needs 4Δ_C = 16 layers per round. With it, d rounds take (2d + 2)Δ_C layers, which this page computed as 10.7 layers per round at d = 3, 8.7 at d = 12 and 8.3 at d = 25, approaching 8 as the number of rounds grows.",
      ],
    },
    {
      heading: "From milliseconds to error rates: the idling term across code sizes",
      body: [
        "Atoms waiting while others move pick up errors. The paper models this as p_i(n) = t_rearrange(n)/T_c × p_g/0.005, with T_c = 10 s, and folds it into the simulation by replacing the gate error p_g with p_g + 3p_i. The factor p_g/0.005 assumes idling improves along with gates; 0.005 is the two-qubit error that Evered and colleagues reported in 2023, when they reported 99.5% fidelity. The paper’s text calls it a fidelity, but as a number it is the error rate.",
        "The listing below applies that model to hypergraph-product codes of growing size at p_g = 10⁻³. It assumes a square layout, L = √n, which matches the paper’s example of L ≈ 100 for 10,000 qubits, and evaluates the authors’ fitted failure rate, Equation 1, with and without idling. Sizes above the simulated range are extrapolations of the fit, made for this page.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (saved as listing.py; output below).",
        lines: [
          "import math",
          "import numpy as np",
          "",
          "tau, a, d, Tc, pg = 50.0, 0.02, 5.0, 10e6, 1e-3   # us, um/us^2, um, us, gate error",
          "",
          "def layer_time(L):                 # upper bound of Eq. (7), in microseconds",
          "    return 2*tau*math.log2(L) + (3 + 2*math.sqrt(2))*math.sqrt(6*L*d/a)",
          "",
          "def lfr_hgp(p, n):                 # the paper's fitted per-cycle LFR, Eq. (1)",
          "    return 0.07*(p/0.006)**(0.47*n**0.27)",
          "",
          "for n in np.array([1e3, 1e4, 1e5, 1e6, 1e7]):",
          "    t = layer_time(math.sqrt(n))   # square layout: L = sqrt(n)",
          "    p_idle = t/Tc*pg/0.005",
          "    p_eff = pg + 3*p_idle",
          "    print(f'n={n:8.0e}  layer {t/1e3:5.2f} ms  round {8*t/1e3:6.1f} ms  '",
          "          f'p_eff {p_eff:.2e}  LFR {lfr_hgp(pg, n):.1e} -> {lfr_hgp(p_eff, n):.1e}')",
        ],
      },
      table: {
        caption: "Output of the listing, laid out as a table. Layer and round times use the paper’s Equation 7; idling uses its p_i(n) model; LFR is its Equation 1 fit, extrapolated beyond the simulated sizes. Computed for this page on 30 December 2026.",
        headers: ["Code size n", "Layer time", "Round (8 layers)", "Effective error p_g + 3p_i", "LFR without idling", "LFR with idling"],
        rows: [
          ["1,000", "1.77 ms", "14.1 ms", "1.11 × 10⁻³", "3.0 × 10⁻⁴", "4.1 × 10⁻⁴"],
          ["10,000", "2.92 ms", "23.4 ms", "1.18 × 10⁻³", "2.8 × 10⁻⁶", "7.0 × 10⁻⁶"],
          ["100,000", "4.84 ms", "38.8 ms", "1.29 × 10⁻³", "4.5 × 10⁻¹⁰", "6.7 × 10⁻⁹"],
          ["1,000,000", "8.13 ms", "65.1 ms", "1.49 × 10⁻³", "4.0 × 10⁻¹⁷", "9.6 × 10⁻¹⁴"],
          ["10,000,000", "13.86 ms", "110.9 ms", "1.83 × 10⁻³", "2.9 × 10⁻³⁰", "1.1 × 10⁻²⁰"],
        ],
      },
      after: [
        "Three things stand out. Idling raises the effective error by 18% at 10,000 qubits and by 83% at ten million, yet the failure rate still falls steeply with size, because the fit’s exponent grows faster than the idling term. The cost of idling is real but modest across this range: at a million qubits it multiplies the failure rate by about 2,400 while leaving it near 10⁻¹³. And the term never stops growing. Searching on the same model, this page found that the effective error reaches the fit’s 0.6% scale near n ≈ 1.7 × 10¹⁰ qubits, where one layer would take about 83 ms. That is where the missing asymptotic threshold would bite, far beyond any planned machine.",
        "The paper states that idling errors are negligible up to about 10⁷ qubits with failure rates below 10⁻²⁴, referring to a curve in its Figure 8. At p_g = 10⁻³ this page’s reconstruction gives 1.1 × 10⁻²⁰ at 10⁷ qubits instead. The text read for this page does not say which gate error that curve uses; at p_g = 5 × 10⁻⁴ the same model gives 1.2 × 10⁻³¹. The difference is in the inputs, not a contradiction this page can settle. For lifted-product codes the authors set L = n/8, so idling grows faster: at 1,428 qubits this page’s calculation gives a 3.8 ms layer and raises the fitted failure rate from 2.1 × 10⁻⁷ to 1.2 × 10⁻⁶.",
      ],
    },
    {
      heading: "Table I unpacked: qubits per logical qubit and the implied surface-code bill",
      body: [
        "Table I gives totals and savings. Dividing them out shows what each column means per logical qubit, and multiplying back recovers the surface-code totals the authors compared against. Both derived columns are this page’s arithmetic on the authors’ figures.",
      ],
      table: {
        caption: "Table I of arXiv:2308.08648v1 at physical error 10⁻³ (authors’ reported values, data plus ancilla qubits), with per-logical counts and implied surface-code totals computed for this page in check.py on 30 December 2026.",
        headers: ["Logical qubits", "Target LFR", "Hypergraph product (saving)", "Per logical qubit", "Lifted product (saving)", "Per logical qubit", "Implied surface code"],
        rows: [
          ["25", "10⁻³", "1,235 (1×)", "49.4", "851 (1.4×)", "34.0", "about 1,200"],
          ["80", "10⁻⁴", "4,606 (2.8×)", "57.6", "1,367 (9.4×)", "17.1", "about 12,900"],
          ["180", "2 × 10⁻⁵", "10,760 (4.0×)", "59.8", "2,670 (16.2×)", "14.8", "about 43,000"],
          ["400", "6 × 10⁻⁶", "19,600 (6.9×)", "49.0", "not listed", "not listed", "about 135,000"],
        ],
      },
      after: [
        "The two code families tell consistent stories about the surface code: multiplying each total by its saving gives 12,897 and 12,850 for 80 logical qubits, and 43,040 and 43,254 for 180, agreeing to within 0.5%. The implied surface-code cost per logical qubit rises from about 49 to about 338 across the table, because tighter targets need larger patches. The hypergraph-product cost stays near 50 to 60 per logical qubit, close to the 49 per logical qubit that a rate-1/25 block with one ancilla per check would need (2N − K qubits with N = 25K). The constant overhead is visible in that column; the saving grows only because the surface code’s cost grows.",
        "The comparison is between memories. It does not include the surface-code processors that the architecture also needs for logical gates, or any magic-state factories.",
      ],
    },
    {
      heading: "Getting logical qubits out: teleportation into surface-code patches",
      body: [
        "A memory is only half a computer. The paper’s Figure 1 shows a qLDPC memory, a processor made of computational logical qubits in a topological code, and ancilla systems joining them. To act on a stored qubit, the architecture teleports it into a surface-code patch. Lattice surgery measures a joint XX operator between the memory block and the patch through an ancilla patch, here a small hypergraph-product code built from the classical codes that describe the two logical operators, and a final measurement completes the teleportation. The authors state that their ancilla is about half the size of the one in an earlier proposal they cite.",
        "The simulations used pairs of codes with distances (4, 3), (6, 5) and (8, 7), giving teleportation distances 3, 5 and 7, with noise applied only during the merge and split steps. They found a threshold of about 0.7% without idling and failure rates far below break-even at 10⁻³ for the smallest, 225-qubit case.",
        "In the supplement the authors extend this to many qubits at once: up to about the square root of k logical qubits in different columns of the grid can be teleported together, with total ancilla size of order k, so the space overhead stays constant. The cost is time. Each teleportation needs a number of syndrome rounds proportional to the distance, and the authors note that low encoding rates limit how much parallelism the scheme can reach. The outlook names this time overhead as the main open problem.",
      ],
    },
    {
      heading: "Follow-ups and related experiments, 2022 to 2025",
      body: [
        "The table collects the hardware results the paper leans on and the work that followed, as each source’s own abstract or record states it. None of these is a demonstration of the full architecture; each tests a piece of it or proposes an alternative.",
      ],
      table: {
        caption: "Related work, from the arXiv abstract pages and the NIST publication record opened on 30 December 2026. Numbers are as reported by each source’s authors.",
        headers: ["Year", "Authors", "What it did", "Reported numbers"],
        rows: [
          ["2022", "Bluvstein, Levine, Semeghini and others", "Coherent transport of entangled atom arrays", "Steane code state, 19-qubit surface code, 24-qubit toric code state"],
          ["2023", "Evered, Bluvstein, Kalinowski and others", "Parallel two-qubit gates on neutral atoms", "99.5% fidelity, up to 60 atoms in parallel"],
          ["2023", "Bravyi, Cross, Gambetta, Maslov, Rall, Yoder", "Bivariate bicycle qLDPC memory for fixed couplers", "12 logical qubits on 288 physical, threshold 0.8%; about 3,000 for the surface code"],
          ["2023", "Bluvstein, Evered, Geim and others", "Logical processor on reconfigurable atom arrays", "Up to 280 physical and 48 logical qubits, [[8, 3, 2]] blocks, 228 logical two-qubit gates"],
          ["2024", "Pecorari, Jandura, Brennen, Pupillo", "La-cross codes on static arrays with long-range Rydberg gates", "Beat surface codes below about 0.1% gate error, per the abstract"],
          ["2024", "Xu, Zhou, Zheng and others", "Logical computation with homological product codes", "k-qubit GHZ states in O(1) logical cycles at O(1) space overhead"],
          ["2025", "Bluvstein, Geim, Li and others", "Fault-tolerant neutral-atom architecture", "Up to 448 atoms; [[16, 6, 4]] code; 2.14(13)× below threshold"],
        ],
      },
      after: [
        "The direction of travel is clear from the dates. The ingredients the paper assumed, parallel transport and 99.5% gates, were in place before it. The 2023 and 2025 experiments by overlapping teams added logical qubits, small high-rate codes and repeated error correction on the same platform. A large hypergraph-product or lifted-product memory of the kind in Table I had not been reported in the sources this page opened.",
      ],
    },
    {
      heading: "Readings the paper does not support",
      body: [
        "Short summaries of the paper tend to drop its qualifiers. Checked against the full text, these readings go further than it does.",
      ],
      bullets: [
        "“It demonstrated constant-overhead fault tolerance.” It proposed and simulated it; nothing was built.",
        "“Constant overhead means the whole computation costs a constant factor more.” Only the qubit count is constant; the authors stress a substantial time overhead.",
        "“It always beats the surface code.” At 25 logical qubits the hypergraph-product codes save nothing in Table I; the large savings need more logical qubits or lifted-product codes.",
        "“It has a threshold of 0.63%.” That figure leaves out idling; with idling there is no asymptotic threshold in the authors’ model.",
        "“Fewer than 3,000 qubits for thousands of logical qubits.” The arXiv abstract ties 3,000 to an order-of-magnitude saving; the journal abstract’s separate claim is thousands of logical qubits on fewer than 10⁵ physical qubits.",
        "“The proof gives a practical decoder.” The supplement’s existence proof uses a decoder it calls inefficient in practice; the simulations use BP+OSD, whose real-time speed the paper does not discuss.",
      ],
    },
    {
      heading: "Open problems from the outlook, and where they stood by December 2026",
      body: [
        "The authors close with a list. First, time: fault-tolerant gates need a number of rounds proportional to the distance, and a full algorithm has not been compiled onto the architecture to measure its space-time cost. Xu and colleagues’ 2024 homological product codes address part of this with constant-depth Pauli product measurements, but in the abstract opened for this page the results are asymptotic, with no qubit counts.",
        "Second, better codes and gates: alternative qLDPC constructions, single-shot logical gates, and computational qubits with transversal non-Clifford gates or lower overhead than surface-code patches. Third, the paper points to links between qLDPC codes and highly entangled phases of matter as a direction for physics rather than engineering.",
        "Two practical questions the paper does not raise belong on the list too. Decoding must keep pace with rounds of tens of milliseconds on codes of thousands of qubits, and loss of atoms during repeated moves needs a place in the error model. Both are measurable on today’s machines, so they are likely to be settled by experiment rather than by further simulation.",
      ],
    },
  ],
  refs: [
    {
      title: "Constant-Overhead Fault-Tolerant Quantum Computation with Reconfigurable Atom Arrays (arXiv:2308.08648)",
      url: "https://arxiv.org/abs/2308.08648",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the title, the ten authors from Qian Xu to Hengyun Zhou, submission on 16 August 2023 (v1 only), and the abstract’s claims: overtaking the surface code with several hundred physical qubits at 10⁻³ error and more than a tenfold saving with fewer than 3,000 physical qubits.",
    },
    {
      title: "Constant-Overhead Fault-Tolerant Quantum Computation with Reconfigurable Atom Arrays (full text, v1)",
      url: "https://arxiv.org/pdf/2308.08648v1",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read, including the supplement: affiliations; (3,4)-regular seeds and rate at least 1/25; lifted-product codes from 3 × 5 base matrices with lifts 16 to 42 and rate at least 2/17; AOD constraints; product-colouring and pipelined schedules; Equation 7 with τ_t = 50 μs, a_p = 0.02 μm/μs², d = 5 μm, 3 ms per layer and 24 ms per round; thresholds 0.63 ± 0.01% and 0.62 ± 0.02%; Equation 1 fits; the idling model; Table I; teleportation at distances 3, 5 and 7 with threshold about 0.7%; the outlook.",
    },
    {
      title: "Constant-overhead fault-tolerant quantum computation with reconfigurable atom arrays (Nature Physics)",
      url: "https://dx.doi.org/10.1038/s41567-024-02479-z",
      publisher: "Nature Physics (Springer Nature), DOI 10.1038/s41567-024-02479-z",
      note: "Opened 30 December 2026. Checked the title, the 2024 Nature Physics publication, and the journal abstract’s statements that the architecture outperforms the surface code with as few as several hundred physical qubits and could run algorithms with thousands of logical qubits on fewer than 10⁵ physical qubits.",
    },
    {
      title: "Constant-overhead fault-tolerant quantum computation with reconfigurable atom arrays (University of Arizona research record)",
      url: "https://experts.arizona.edu/en/publications/constant-overhead-fault-tolerant-quantum-computation-with-reconfi/",
      publisher: "University of Arizona",
      note: "Opened 30 December 2026. Checked the author list including Bane Vasić, and the citation details: Nature Physics volume 20, issue 7, pages 1084–1090, July 2024.",
    },
    {
      title: "A quantum processor based on coherent transport of entangled atom arrays (arXiv:2112.03923)",
      url: "https://arxiv.org/abs/2112.03923",
      publisher: "arXiv; Nature 604, 451–456 (2022)",
      note: "Opened 30 December 2026. Checked the authors from Dolev Bluvstein to Mikhail D. Lukin, submission on 7 December 2021, the Nature reference, and the abstract’s Steane code state, 19-qubit surface code and 24-qubit toric code state on a torus.",
    },
    {
      title: "High-fidelity parallel entangling gates on a neutral atom quantum computer (arXiv:2304.05420)",
      url: "https://arxiv.org/abs/2304.05420",
      publisher: "arXiv; DOI 10.1038/s41586-023-06481-y",
      note: "Opened 30 December 2026. Checked the authors from Simon J. Evered to Mikhail D. Lukin, submission on 11 April 2023, and the abstract’s two-qubit gate fidelity of 99.5% on up to 60 atoms in parallel, the figure behind the 0.005 in the idling model.",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays (arXiv:2312.03982)",
      url: "https://arxiv.org/abs/2312.03982",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the first authors (Bluvstein, Evered, Geim, Li, Zhou, Manovitz), submission on 7 December 2023, and the abstract’s up to 280 physical qubits, up to 48 logical qubits, [[8, 3, 2]] blocks, 228 logical two-qubit gates and 48 logical CCZ gates.",
    },
    {
      title: "A fault-tolerant neutral-atom architecture for universal quantum computation",
      url: "https://www.nist.gov/publications/fault-tolerant-neutral-atom-architecture-universal-quantum-computation",
      publisher: "NIST publication record; Nature 649 (2025), DOI 10.1038/s41586-025-09848-5",
      note: "Opened 30 December 2026. Checked the authors from Dolev Bluvstein to Mikhail Lukin, publication on 10 November 2025, and the abstract’s up to 448 atoms, the [[7,1,3]], [[16,6,4]] and [[15,1,3]] codes, and 2.14(13)-fold below-threshold performance in a four-round circuit.",
    },
    {
      title: "High-threshold and low-overhead fault-tolerant quantum memory (arXiv:2308.07915)",
      url: "https://arxiv.org/abs/2308.07915",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the six IBM authors, submission on 15 August 2023, and the abstract’s 0.8% threshold, 12 logical qubits on 288 physical qubits for nearly a million cycles at 0.1% error, about 3,000 for the surface code, and a degree-6 connectivity graph of two edge-disjoint planar subgraphs.",
    },
    {
      title: "Fast and Parallelizable Logical Computation with Homological Product Codes (arXiv:2407.18490)",
      url: "https://arxiv.org/abs/2407.18490",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors (Qian Xu, Hengyun Zhou, Guo Zheng, Dolev Bluvstein, J. Pablo Bonilla Ataides, Mikhail D. Lukin, Liang Jiang), submission on 26 July 2024, and the abstract’s asymptotic claims: GHZ states in O(1) logical cycles at O(1) space overhead and constant-depth Pauli product measurements for 3D and 4D codes.",
    },
    {
      title: "High-rate quantum LDPC codes for long-range-connected neutral atom registers (arXiv:2404.13010v2)",
      url: "https://arxiv.org/html/2404.13010v2",
      publisher: "arXiv (HTML version)",
      note: "Opened 30 December 2026. Checked the authors Pecorari, Jandura, Brennen and Pupillo, the La-cross codes on static arrays with long-range Rydberg gates, and the abstract’s claim that they outperform surface codes when the nearest-neighbour gate error is below about 0.1%.",
    },
    {
      title: "Quantum Low-Density Parity-Check Codes (arXiv:2103.06309)",
      url: "https://arxiv.org/abs/2103.06309",
      publisher: "arXiv; PRX Quantum, DOI 10.1103/PRXQuantum.2.040101",
      note: "Opened 30 December 2026. Checked the authors Nikolas P. Breuckmann and Jens Niklas Eberhardt, submission on 10 March 2021 and v2 on 25 October 2021, the PRX Quantum DOI, and the abstract’s scope: qLDPC families as alternatives to the surface code, product constructions and open problems.",
    },
  ],
};
