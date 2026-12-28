import type { DeepProfile } from "../deepTypes";

export const magicStateDistillation: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "What Bravyi and Kitaev’s paper proved, and the gap it left",
      body: [
        "The paper is Universal quantum computation with ideal Clifford gates and noisy ancillas by Sergei Bravyi and Alexei Kitaev, arXiv quant-ph/0403025, submitted on 3 March 2004 and published as Physical Review A 71, 022316 (2005). Its model: Clifford unitaries, preparation of |0⟩ and Pauli measurements are perfect, and the only other resource is a supply of copies of one noisy single-qubit state ρ. Which ρ make the model universal?",
        "The paper names two families of target states by their Bloch vectors. A T-type state has ρ = ½(I + (σx + σy + σz)/√3), pointing along (1,1,1)/√3; there are eight such directions. An H-type state has ρ = ½(I + (σx + σz)/√2), pointing along (1,0,1)/√2; there are twelve. These are symmetry axes of the octahedron whose corners are the six Pauli eigenstates; every state inside it is a mixture of stabilizer states, so a Clifford machine fed with it can be simulated classically.",
        "The main results are two thresholds, each proved with an explicit routine. For T-type states the paper’s 5-qubit routine converges to a pure magic state whenever the input error ε = 1 − ⟨T|ρ|T⟩ is below ε₀ = (1 − √(3/7))/2 ≈ 0.173, which the paper also states as a fidelity of about 0.910 (the square root of 1 − ε₀; I get 0.9096). For H-type states the 15-qubit routine works for ε below about 0.141, a fidelity of about 0.927. The abstract rounds the T-type condition to a polarisation along the magic direction above about 65%, which is √(3/7) = 0.655.",
        "The paper flags a gap. A T-type state stops being magic only at the octahedron’s face, where the polarisation drops to 1/√3. In error terms that face sits at ε = (1 − 1/√3)/2 = 0.211, against the threshold 0.173. In the coordinates of the Bloch vector, the unresolved region is 1 < |x| + |y| + |z| ≤ 3/√7 ≈ 1.134. For H-type states the gap is narrower: the face is at ε = (1 − 1/√2)/2 = 0.146, against 0.141. Whether every state outside the octahedron can be distilled, or whether some non-stabilizer states are useless to a Clifford machine, was posed as an open problem.",
      ],
      bullets: [
        "Proved: universality from perfect Clifford operations plus noisy states above the two thresholds, with explicit routines and closed-form error maps.",
        "Proved: output error of the 5-qubit routine ≈ 5ε², with success probability 1/6 at ε = 0 and a yield the paper gives as 1/30.",
        "Proved: output error of the 15-qubit routine ≈ 35ε³, success probability (1 + 15(1 − 2ε)⁸)/16 and a yield near 1/15 at small ε.",
        "Not proved: that the thresholds are tight, that the 5-qubit code is the best code for T-type states (the paper suggests it may be among GF(4)-linear codes), or anything about noisy Clifford gates. Those assumptions are where later engineering work begins.",
      ],
    },
    {
      heading: "The 5-to-1 routine, simulated as a density matrix",
      body: [
        "The lesson and dictionary entry count 15-to-1 error patterns; the 5-to-1 routine gets its own check here because the first logical-qubit experiment used it. Its code is the [[5,1,3]] five-qubit code, with the four stabilizers XZZXI, IXZZX, XIXZZ and ZXIXZ listed in the paper. Five copies of the twirled input ρ(ε) = (1 − ε)|T⟩⟨T| + ε|T⊥⟩⟨T⊥| are put side by side, projected onto the code space (all four checks reading +1), and read out through the logical operators X̄ = XXXXX and Z̄ = ZZZZZ.",
        "The program below does exactly that with 32 × 32 matrices, no sampling. The acceptance is the trace of the projected state; the output error comes from the length of the logical Bloch vector, since a twirled state with error ε has Bloch length 1 − 2ε.",
      ],
      code: {
        caption: "Exact 5-to-1 distillation of T-type states. Run on 28 December 2026 with Python 3.13, NumPy 2.5.3. Output: eps=0.010 accept=0.1586 eps_out=5.099e-04 r/|r|=[-0.577 -0.577 -0.577]; eps=0.049 accept=0.1315 eps_out=1.309e-02 (same direction); eps=0.100 accept=0.1052 eps_out=5.778e-02 (same direction).",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1]); I = np.eye(2)",
          "Y = 1j * X @ Z",
          "P = {\"I\": I, \"X\": X, \"Z\": Z}",
          "kron = lambda ops: reduce(np.kron, ops)",
          "proj = np.eye(32)",
          "for s in [\"XZZXI\", \"IXZZX\", \"XIXZZ\", \"ZXIXZ\"]:   # [[5,1,3]] checks",
          "    proj = proj @ (np.eye(32) + kron([P[c] for c in s])) / 2",
          "XL, ZL = kron([X] * 5), kron([Z] * 5)",
          "YL = 1j * XL @ ZL",
          "n = np.ones(3) / np.sqrt(3)                       # T-type direction",
          "for eps in [0.01, 0.049, 0.10]:",
          "    one = (I + (1 - 2 * eps) * (n[0] * X + n[1] * Y + n[2] * Z)) / 2",
          "    rho = proj @ kron([one] * 5) @ proj",
          "    ps = np.trace(rho).real                          # acceptance",
          "    r = [np.trace(rho @ L).real / ps for L in (XL, YL, ZL)]",
          "    eps_out = (1 - np.linalg.norm(r)) / 2",
          "    print(f\"eps={eps:.3f} accept={ps:.4f} eps_out={eps_out:.3e} \"",
          "          f\"r/|r|={np.round(r / np.linalg.norm(r), 3)}\")",
        ],
      },
      table: {
        caption: "One round of 5-to-1 with twirled inputs and perfect Clifford gates. Exact columns from the density-matrix simulation; the closed form is Bravyi and Kitaev’s, with t = ε/(1 − ε): ε_out = (5t² + t⁵)/(1 + 5t² + 5t³ + t⁵). Inputs per output is 5 divided by the acceptance. QuantumAtlas calculation in NumPy, 28 December 2026.",
        headers: ["Input error ε", "Acceptance", "Output error (simulation)", "Closed form", "5ε²", "Inputs per output"],
        rows: [
          ["0", "0.1667", "0", "0", "0", "30.0"],
          ["0.010", "0.1586", "5.099 × 10⁻⁴", "5.099 × 10⁻⁴", "5.00 × 10⁻⁴", "31.5"],
          ["0.049", "0.1315", "1.309 × 10⁻²", "1.309 × 10⁻²", "1.20 × 10⁻²", "38.0"],
          ["0.075", "0.1169", "3.175 × 10⁻²", "3.175 × 10⁻²", "2.81 × 10⁻²", "42.8"],
          ["0.100", "0.1052", "5.778 × 10⁻²", "5.778 × 10⁻²", "5.00 × 10⁻²", "47.5"],
          ["0.170", "0.0823", "0.1677", "0.1677", "0.1445", "60.8"],
        ],
      },
      after: [
        "Three things come out of the trace. First, the simulation and the closed form agree to every printed digit, and the acceptance matches the paper’s formula [ε⁵ + 5ε²(1 − ε)³ + 5ε³(1 − ε)² + (1 − ε)⁵]/6. Second, the logical Bloch vector points along −(1,1,1)/√3, the opposite T-type direction, so the routine outputs the orthogonal magic state; a fixed Clifford (for example, swap the x and y axes and reverse all three) turns it back. Third, the point where output equals input, found by bisection, is ε = 0.17267, identical to (1 − √(3/7))/2. At ε = 0.170 the round improves the state by less than 2%.",
        "The cost is the weak point. Even with perfect inputs five out of six batches are discarded, so one round costs at least 30 raw states per output for only quadratic suppression. Starting from ε = 0.049, two rounds reach 8.79 × 10⁻⁴ at 1,218 raw states per output. For comparison, two 15-to-1 rounds from ε = 10⁻³ reach about 1.5 × 10⁻²¹ for 228 raw states. That is why 5-to-1 is rarely chosen in resource estimates, and why it suits a first experiment: it needs only five logical qubits.",
      ],
    },
    {
      heading: "Triorthogonal codes: the 14-to-2 matrix checked pattern by pattern",
      body: [
        "Bravyi and Haah’s 2012 paper Magic state distillation with low overhead recasts 15-to-1 as one member of a larger family. A binary matrix G is triorthogonal if every pair and every triple of its rows overlaps on an even number of columns. Its first k rows (G₁) have odd weight and become logical operators; the remaining rows (G₀) have even weight and become the X-type checks. Triorthogonality is exactly the condition under which applying T to every physical qubit acts as a logical T (up to Clifford corrections) on all k encoded qubits at once.",
        "Errors are then pure bookkeeping. A noisy T gate on qubit j is a Z error there with probability p. A pattern f of Z errors passes the checks when f is orthogonal to every row of G₀. The paper’s Lemma 1 splits such patterns into two kinds: those also orthogonal to G₁, which are stabilizers and do no harm, and those that overlap a row of G₁ oddly, which flip the corresponding output. Counting the second kind by weight gives the output error.",
        "The paper’s Eq. 3 gives a 5 × 14 example with k = 2. As rendered in the arXiv HTML version, its rows are 11111110000000 and 00000001111111 (the two outputs, weight 7) and 10101011010101, 01100110110011 and 00011110001111 (the checks, weight 8). I confirmed that all 10 pairs and 10 triples of rows overlap evenly, then listed all 2¹⁴ = 16,384 error patterns.",
      ],
      table: {
        caption: "Undetected Z-error patterns of Bravyi and Haah’s 14-to-2 code, by weight. QuantumAtlas enumeration in NumPy, 28 December 2026.",
        headers: ["Error weight", "Patterns passing all 3 checks", "Flip output 1", "Flip output 2", "Flip at least one"],
        rows: [
          ["0", "1", "0", "0", "0"],
          ["1", "0", "0", "0", "0"],
          ["2", "7", "7", "7", "7"],
          ["3", "56", "28", "28", "56"],
        ],
      },
      after: [
        "Seven weight-2 patterns flip output 1, which is the paper’s leading coefficient 1 + 3k = 7. The same seven flip output 2. So at small p the two outputs almost always fail together: at p = 10⁻², the exact per-output error is 7.431 × 10⁻⁴, the chance that at least one output is wrong is 7.719 × 10⁻⁴, and the chance that both are wrong is 7.142 × 10⁻⁴. The acceptance is 0.8694 (the paper’s first-order 1 − 14p gives 0.860), and the cost is 14 ÷ (2 × 0.8694) = 8.05 raw states per output. At p = 10⁻³ the per-output error is 7.042 × 10⁻⁶ and the cost 7.10.",
        "Treating the two outputs as independent would predict about 1.5 × 10⁻³ for at least one failure, twice the true value, and almost no double failures, which are in fact the common case.",
        "The paper estimates the threshold of the family as about 1/(3k + 1), which is where the leading term (1 + 3k)p² equals p. For k = 2 that is 0.143; the exact crossing of my enumeration is lower, 0.090, because the higher-order terms and the discards both grow quickly once p is a few per cent.",
      ],
    },
    {
      heading: "Rebuilding Bravyi and Haah’s cost table",
      body: [
        "Table 1 of the 2012 paper lists, for targets from 10⁻³ to 10⁻³⁰, the cheapest chain of at most five rounds starting from raw error 0.01, and its cost C in raw states per output. A chain such as 15-24-36 means a 15-to-1 round, then an 80-to-24 round, then a 116-to-36 round; 5 stands for the 10-to-2 routine of Meier, Eastin and Knill, which costs 5 states per output before discards.",
        "To check it I built the general matrix G(k) of the paper’s Eq. 25: k + 3 rows and 3k + 8 columns, made of a 2 × 4 all-ones block L, a 2 × 6 block M = [111000; 000111], a 3 × 4 block S₁ = [0101; 0011; 1111] and a 3 × 6 block S₂ = [101101; 011011; 000000]. Output pairs share L and each has its own M; the check rows carry S₁ twice and S₂ once per pair. I confirmed triorthogonality for k = 2, 4, 10, 24, 36 and 40. For codes with up to 128 qubits enumerating every pattern is impossible, so I used a character sum: the probability that a pattern passes the checks and flips output a equals the average over the eight check combinations g of [(1 − 2p)^|g| − (1 − 2p)^|g + f_a|]/2. It reproduces the 14-qubit enumeration exactly and gives the leading coefficients 7, 31 and 121 for k = 2, 10 and 40, as 1 + 3k predicts. The 10-to-2 rounds use the acceptance and error polynomials printed by Meier, Eastin and Knill.",
      ],
      table: {
        caption: "Chains from raw error 0.01. Paper columns from Bravyi and Haah (2012), Table 1; recomputed columns are QuantumAtlas calculations in NumPy, 28 December 2026. The 15-15 row matches the paper’s comparison cost C_MEK for targets 10⁻¹⁰ and 10⁻¹¹; the 5-5-15 row matches its C_MEK for 10⁻¹² and 10⁻¹³.",
        headers: ["Chain", "−log₁₀ ε, recomputed", "−log₁₀ ε, paper", "C, recomputed", "C, paper"],
        rows: [
          ["5", "3.030", "3.030", "5.521", "5.521"],
          ["15", "4.443", "4.443", "17.44", "17.44"],
          ["5-5", "5.104", "5.104", "27.86", "27.86"],
          ["15-40", "6.802", "6.802", "56.07", "56.07"],
          ["15-24", "7.022", "7.022", "58.30", "58.30"],
          ["5-5-5", "9.253", "9.253", "139.33", "139.3"],
          ["15-40-40", "11.521", "11.52", "179.42", "179.4"],
          ["15-24-36", "12.006", "12.01", "187.86", "187.9"],
          ["15-15", "11.784", "C_MEK only", "261.74", "261.7"],
          ["5-5-15", "13.767", "C_MEK only", "418.02", "418.0"],
        ],
      },
      after: [
        "Every published value is reproduced to its printed precision, which also confirms the reading of the Eq. 25 layout. The per-round trace of the 15-40-40 chain shows where the saving comes from: 15-to-1 takes 0.01 to 3.609 × 10⁻⁵ at 17.44 states per output; the first 128-to-40 round takes that to 1.578 × 10⁻⁷ at 3.215; the second reaches 3.014 × 10⁻¹² at 3.200. Once the inputs are clean, a triorthogonal round costs little more than its bare ratio 128/40 = 3.2, while a second 15-to-1 round costs 15.",
      ],
    },
    {
      heading: "Thresholds and cost exponents side by side",
      body: [
        "Asymptotic comparisons use γ in a cost of O(log^γ(1/δ)) raw states per output. For a routine that turns n inputs into k outputs with error suppressed to order d, γ = log(n/k)/log d. Bravyi and Haah quote log₃15 ≈ 2.47 for 15-to-1, log₂5 ≈ 2.32 for 10-to-2, and log₂((3k + 8)/k), approaching log₂3 ≈ 1.585, for their family. The table adds exact thresholds and one-round costs at 1% raw error, which decide the first round in practice.",
      ],
      table: {
        caption: "Exponents from the formula γ = log(n/k)/log d; thresholds and one-round costs at p = 0.01 are QuantumAtlas calculations (28 December 2026) except where a paper is named. A dash means the routine makes 1% states worse.",
        headers: ["Routine", "Suppression", "γ", "Exact threshold", "Raw states per output at p = 0.01"],
        rows: [
          ["15-to-1 (Bravyi–Kitaev)", "35p³", "2.46", "0.141 (paper)", "17.44"],
          ["5-to-1 (Bravyi–Kitaev)", "5p²", "2.32 nominal, 4.91 with 1/6 acceptance", "0.173 (paper)", "31.5"],
          ["10-to-2 (Meier–Eastin–Knill)", "9p²", "2.32", "0.089 (paper), 0.0892", "5.52"],
          ["14-to-2 (k = 2)", "7p²", "2.81", "0.090", "8.05"],
          ["38-to-10 (k = 10)", "31p²", "1.93", "0.0245", "5.48"],
          ["80-to-24 (k = 24)", "73p²", "1.74", "0.0109", "–"],
          ["128-to-40 (k = 40)", "121p²", "1.68", "0.0067", "–"],
        ],
      },
      after: [
        "The exponent hides two things. It ignores discards, which is why the 5-to-1 routine looks as good as 10-to-2 on paper but costs six times more per output. And it is a statement about very small targets: at 1% input, 38-to-10 accepts only 69% of batches and leaves an output error of 3.5 × 10⁻³, barely better than 10-to-2’s 9.3 × 10⁻⁴ at a similar cost. Large codes earn their place only after a first round has cleaned the inputs.",
      ],
    },
    {
      heading: "From state counts to qubits and code cycles",
      body: [
        "Counting raw states assumes perfect Clifford gates; real factories run their checks on surface-code patches that cost qubits and time. Litinski’s 2019 paper (arXiv 1905.06903, accepted in Quantum) models circuit-level noise in which every gate, preparation and measurement suffers a Pauli error with probability p, and approximates the surface code’s logical error per code cycle as 0.1(100p)^((d + 1)/2). Under this model he also notes that random Pauli faults on the inputs give 35 × (8/27)p³ ≈ 10.37p³ rather than 35p³.",
        "His central point is that qubits carrying only error-detected information can sit at a much smaller distance than the output. The lessons already quote his single-level rows and the CCZ rows; the rows below are others, including older designs his table lists for comparison.",
      ],
      table: {
        caption: "Selected rows of Litinski (2019), Table 1, as reported by the author; subscripts give the three code distances of each level. The author’s simulation-based estimates, not hardware measurements.",
        headers: ["Protocol", "p", "Output error", "Qubits", "Code cycles", "Qubit-cycles"],
        rows: [
          ["(15-to-1)⁴ 9,3,3 × (20-to-4) 15,7,9", "10⁻⁴", "2.4 × 10⁻¹⁵", "16,400", "90.3", "371,000"],
          ["(15-to-1)⁴ 9,3,3 × (15-to-1) 25,9,9", "10⁻⁴", "6.3 × 10⁻²⁵", "18,600", "67.8", "1,260,000"],
          ["(15-to-1) 9,3,3, small footprint", "10⁻⁴", "1.5 × 10⁻⁹", "762", "36.2", "27,600"],
          ["(15-to-1)⁶ 13,5,5 × (20-to-4) 23,11,13", "10⁻³", "1.4 × 10⁻¹⁰", "43,300", "130", "1,410,000"],
          ["(15-to-1)⁶ 17,7,7 × (15-to-1) 41,17,17", "10⁻³", "4.5 × 10⁻²⁰", "73,400", "128", "9,370,000"],
          ["Earlier (15-to-1) × (15-to-1), his Ref. 8", "10⁻³", "1.0 × 10⁻¹⁴", "177,000", "202", "35,700,000"],
          ["Earlier (15-to-1) × (15-to-1), his Ref. 5", "10⁻³", "3.0 × 10⁻¹⁵", "800,000", "250", "200,000,000"],
        ],
      },
      after: [
        "Multiplying qubits by cycles reproduces the last column for the 15-to-1 rows (for example 73,400 × 128 = 9.40 million). For the 20-to-4 rows the product is about four times the listed value (16,400 × 90.3 = 1.48 million, divided by 4 gives 370,000), so those entries are per output state of a protocol that makes four at once; that is my reading of the arithmetic. Against the oldest design in the table, his 4.5 × 10⁻²⁰ factory uses 21 times fewer qubit-cycles while reaching a five-orders-lower error.",
        "Gidney and Fowler’s 2019 paper (Quantum, DOI 10.22331/q-2019-04-30-135) attacks the same cost from the Toffoli side. Their CCZ factory has a footprint of 12d × 6d and emits one |CCZ⟩ state every 5.5d code cycles, a space-time volume of 12 × 6 × 5.5 = 396 d³ per state in units of the code distance (my arithmetic). With one |T⟩ held as a catalyst, each |CCZ⟩ converts exactly into two |T⟩ states, about 198 d³ each; their abstract describes the resulting T factory as 25% smaller than the earlier 12d × 8d × 6.5d design and twice as fast. They report about 10¹⁰ states on average before a failure at 10⁻³ physical error, and about 10¹² with a footprint some 20% larger.",
      ],
    },
    {
      heading: "What hardware has shown, and what it has not",
      body: [
        "Three kinds of experiment matter: preparing a logical magic state good enough to distil, running a distillation round on logical qubits, and running cultivation. Each has been reported on small codes with heavy post-selection.",
      ],
      table: {
        caption: "Hardware reports, as stated by the authors. Fidelities are of logical magic states; acceptance and post-selection details are in each paper.",
        headers: ["Year, source", "Platform", "What was done", "Reported numbers", "Main caveat"],
        rows: [
          ["2023, Ye et al., arXiv 2305.15972", "Zuchongzhi 2.1, superconducting", "Logical magic states in a distance-3 rotated surface code", "0.8771, 0.9090 and 0.8890 for three magic states", "Above the 0.859 and 0.827 thresholds, but no distillation was run"],
          ["2025, Rodriguez et al., Nature 645", "QuEra neutral atoms, 35 atoms per d = 3 factory", "5-to-1 distillation on five logical qubits, d = 3 colour code", "Input 95.1% (error-corrected), output 99.4% with full post-selection", "Output worse than input without stabilizer post-selection; injection not fault-tolerant"],
          ["2025, Rodriguez et al., Nature 645", "Same, 85 atoms per d = 5 factory", "Same routine, d = 5 colour code", "Injected 92.5%, output 98.6%", "Large uncertainty on the suppression factor (6, −3/+10)"],
          ["2025, Rosenfeld et al., arXiv 2512.13908", "Google Willow, 105-qubit chip", "Cultivation of |T⟩ in a d = 3 colour code; grafting into a d = 5 code", "Error 4.4 × 10⁻³ after injection, about 1 × 10⁻⁴ after cultivation; 8% of attempts kept", "Grafted code not matchable; gain not shown to persist after grafting"],
        ],
      },
      after: [
        "The 5-to-1 simulation above gives a useful yardstick for the neutral-atom result, with a warning attached. If the input error is taken as 1 − 0.951 = 0.049, an ideal round would output 1.31 × 10⁻² error, worse than the reported 0.6%. If it is taken as the error-detected 1 − 0.983 = 0.017, an ideal round would output 1.49 × 10⁻³, better than reported. The reported output sits between the two because it is conditioned on post-selection that the 95.1% input figure is not, exactly the caveat the authors state. The headline ratio of about 8 is (1 − 0.951)/(1 − 0.994) = 8.2. What it did show is a complete distillation round with syndromes measured on encoded qubits.",
        "Google’s ratio 4.4 × 10⁻³ ÷ 1 × 10⁻⁴ = 44 is their reported factor of 40. Keeping 8% of attempts means about 12.5 attempts per kept state. The authors project, from simulation, that the infidelity scales roughly as p³; that is a projection, not a measurement. No experiment so far has produced a logical magic state with error near 10⁻⁸ or below, or run a factory continuously alongside a computation.",
      ],
    },
    {
      heading: "Cultivation and the future of factories",
      body: [
        "Gidney, Shutty and Jones’s 2024 paper (arXiv 2409.17595) replaces the factory by a single growing state. The full text describes three stages: injection of |T⟩ into a distance-3 colour code, cultivation (repeated double-checks of the state while the code grows), and escape, in which the colour code is grafted into a larger surface-code-like patch. The infidelity is estimated from injection to idling at distance 15 with state-vector and stabilizer simulation, error enumeration and Monte Carlo sampling.",
        "The price of cultivation is discards rather than qubits. The paper’s Figure 2 table, at 10⁻³ circuit noise, gives an end-to-end error of 3 × 10⁻⁶ with 80% of attempts discarded when aiming for fault distance 3, and 2 × 10⁻⁹ with 99% discarded for fault distance 5; at 5 × 10⁻⁴ noise, 4 × 10⁻¹¹ with 90% discarded. In attempts per kept state those are 5, 100 and 10. Each attempt fits in one patch, which is why the authors can still report an order of magnitude fewer qubit-rounds than earlier factories.",
      ],
      bullets: [
        "Budget check (my arithmetic): a 1% failure budget allows at most 0.01/ε T gates. At 3 × 10⁻⁶ that is about 3,300 T gates; at 2 × 10⁻⁹, 5 × 10⁶; at 4 × 10⁻¹¹, 2.5 × 10⁸.",
        "Programs beyond those sizes would need either lower physical noise or a distillation round on top. Fed with 2 × 10⁻⁹ states, a single 10-to-2 round would give 9 × (2 × 10⁻⁹)² = 3.6 × 10⁻¹⁷ at about 5 states per output, an illustration from the leading-order formula, not a published design.",
      ],
    },
    {
      heading: "How to read a claim about magic states",
      body: [
        "A factor of ten can appear or vanish depending on which quantity is quoted. The checklist below is the one used to build this page.",
      ],
      bullets: [
        "Which error is meant: infidelity of the logical state, probability of a Z flip after twirling, or error per T gate in a circuit? Bravyi and Kitaev use 1 − ⟨T|ρ|T⟩; some hardware papers quote fidelity, whose complement is the same number only for twirled states.",
        "Which noise model: Z-only inputs (35p³), random Pauli inputs (about 10.37p³ in Litinski’s model) or full circuit-level noise. Formulas from different models are not comparable.",
        "Is the output post-selected, and on what? A distillation or cultivation result always discards some runs by design; an experiment may discard more for other reasons, which flatters the fidelity.",
        "What is the cost per kept state: raw states, qubits, code cycles, or attempts? Acceptance of 1/6 or 8% changes the throughput by a large factor even when the fidelity is excellent.",
        "Is the number measured, simulated or estimated? The 10⁻¹⁰ to 10⁻²⁰ figures in factory papers are estimates; the two experiments on this page report logical magic-state errors of about 10⁻⁴ (Google, with 8% retention) and 6 × 10⁻³ (QuEra, with full post-selection).",
        "Does the number refer to T states or CCZ states? One |CCZ⟩ performs a whole Toffoli gate, which costs several T gates in Clifford+T (the T-Count dictionary entry lists the usual conversions), so per-state costs must be converted before comparing factories.",
      ],
    },
  ],
  refs: [
    {
      title: "Universal quantum computation with ideal Clifford gates and noisy ancillas",
      url: "https://www.arxiv.org/pdf/quant-ph/0403025",
      publisher: "arXiv (S. Bravyi and A. Kitaev; Physical Review A 71, 022316, 2005)",
      note: "Opened 28 December 2026. Full text PDF, plus the abstract page for authors, dates (3 March 2004, revised 16 December 2004) and the journal reference. Checked: definitions of T-type and H-type magic states; the 5-qubit routine’s four stabilizers, success probability, output-error formula, ε_out ≈ 5ε² and threshold (1 − √(3/7))/2 ≈ 0.173; the 15-qubit routine’s acceptance (1 + 15(1 − 2ε)⁸)/16, ε_out ≈ 35ε³ and threshold 0.141; threshold fidelities 0.910 and 0.927; the open region between the octahedron and the thresholds.",
    },
    {
      title: "Magic-state distillation with the four-qubit code",
      url: "https://arxiv.org/pdf/1204.4221",
      publisher: "arXiv (A. M. Meier, B. Eastin and E. Knill, 2012)",
      note: "Opened 28 December 2026. Full text PDF and abstract page (submitted 18 April 2012). Checked: the 10-to-2 routine for the Hadamard eigenstate; the acceptance polynomial a(p) = 1 − 10p + 58p² − … and the undetected-error polynomial u(p) = 9p² − 56p³ + …, which I used for the 10-to-2 rounds; threshold about 0.089; the comparison at p = 0.01 of 5.5 against 17.4 raw states per output.",
    },
    {
      title: "Magic state distillation with low overhead",
      url: "https://ar5iv.labs.arxiv.org/html/1209.2426",
      publisher: "arXiv, HTML rendering (S. Bravyi and J. Haah, 2012)",
      note: "Opened 28 December 2026. Full text, both the arxiv.org PDF and this HTML rendering. Checked: the definition of triorthogonal matrices and Lemma 1; the (3k + 8)-to-k family with output error (1 + 3k)p², acceptance 1 − (3k + 8)p and threshold estimate 1/(3k + 1); exponents log₂3, log₃15 and log₂5; the 5 × 14 matrix of Eq. 3 and the block layout of Eq. 25; Table 1 (costs C and C_MEK at p = 0.01), whose rows I reproduced.",
    },
    {
      title: "Efficient magic state factories with a catalyzed |CCZ⟩ to 2|T⟩ transformation",
      url: "https://arxiv.org/abs/1812.01238v3",
      publisher: "arXiv (C. Gidney and A. G. Fowler; Quantum, 2019)",
      note: "Opened 28 December 2026. Abstract page. Checked: CCZ factory footprint 12d × 6d with one state every 5.5d cycles; catalysed conversion of one |CCZ⟩ into two |T⟩; T factory 25% smaller and twice as fast as the 12d × 8d × 6.5d design; extension to arbitrary angles and |√T⟩; about 10¹⁰ states before an error at 10⁻³ physical error, 10¹² with about 20% more footprint; DOI 10.22331/q-2019-04-30-135.",
    },
    {
      title: "Magic State Distillation: Not as Costly as You Think",
      url: "https://arxiv.org/pdf/1905.06903",
      publisher: "arXiv (D. Litinski, 2019; accepted in Quantum)",
      note: "Opened 28 December 2026. Full text PDF (version 3). Checked: the circuit-level noise model and logical error approximation 0.1(100p)^((d + 1)/2); the remark that random Pauli faults give 35 × (8/27)p³ ≈ 10.37p³; all rows of Table 1 including the two-level, 20-to-4, small-footprint and historical rows quoted here; the argument that the surface code’s low encoding rate drives most of the overhead.",
    },
    {
      title: "Magic state cultivation: growing T states as cheap as CNOT gates",
      url: "https://arxiv.org/html/2409.17595v1",
      publisher: "arXiv (C. Gidney, N. Shutty and C. Jones, 2024)",
      note: "Opened 28 December 2026. Abstract page and the HTML full text (first part). Checked: the stages injection, cultivation and escape; the distance-3 colour code start and grafting; 2 × 10⁻⁹ at 10⁻³ noise and 4 × 10⁻¹¹ at 5 × 10⁻⁴; the Figure 2 table of errors and discard rates (80% and 99% at 10⁻³, 90% at 5 × 10⁻⁴); the authors’ view that further distillation may never be needed.",
    },
    {
      title: "Experimental demonstration of logical magic state distillation",
      url: "https://arxiv.org/html/2412.15165v1",
      publisher: "arXiv (P. Sales Rodriguez et al., QuEra Computing, Harvard and MIT, 2024)",
      note: "Opened 28 December 2026. HTML full text (first part) and abstract page. Checked: the 5-to-1 routine on the [[5,1,3]] code with five logical qubits; d = 3 and d = 5 colour codes, 35 and 85 atoms per factory; input fidelities 94.1%, 95.1% and 98.3% (raw, error-corrected, error-detected); output 99.4% at d = 3 and 98.6% at d = 5 with full post-selection; ideal acceptance 1/6; the statement that without stabilizer post-selection the output is worse than the input; non-fault-tolerant encoding.",
    },
    {
      title: "Experimental demonstration of logical magic state distillation (journal record)",
      url: "https://ideas.repec.org/a/nat/nature/v645y2025i8081d10.1038_s41586-025-09367-3.html",
      publisher: "RePEc IDEAS record of Nature 645, 620–625 (2025)",
      note: "Opened 28 December 2026. Checked the journal, volume 645, issue 8081, pages 620–625, DOI 10.1038/s41586-025-09367-3, the author list led by Pedro Sales Rodriguez, and the published abstract (distillation in d = 3 and d = 5 colour codes with output fidelity above input).",
    },
    {
      title: "Magic state cultivation on a superconducting quantum processor",
      url: "https://arxiv.org/html/2512.13908v1",
      publisher: "arXiv (E. Rosenfeld et al., Google Quantum AI, December 2025)",
      note: "Opened 28 December 2026. Abstract page and HTML full text. Checked: the Willow processor with 105 qubits; cultivation in a distance-3 colour code; injection-only error 4.4 × 10⁻³ and post-cultivation error about 1 × 10⁻⁴ (fidelity 0.9999(1)); 8% retention; grafting into a 54-qubit distance-5 code that is not matchable; the authors’ caveats on coherent noise, leakage and the projected p³ scaling.",
    },
    {
      title: "Logical Magic State Preparation with Fidelity Beyond the Distillation Threshold on a Superconducting Quantum Processor",
      url: "https://arxiv.org/abs/2305.15972",
      publisher: "arXiv (Y. Ye et al., 2023)",
      note: "Opened 28 December 2026. Abstract page. Checked: the Zuchongzhi 2.1 processor; distance-3 rotated surface code with average logical fidelity 0.8983; magic-state fidelities 0.8771, 0.9090 and 0.8890; the quoted distillation thresholds 0.859 (H-type) and 0.827 (T-type).",
    },
  ],
};
