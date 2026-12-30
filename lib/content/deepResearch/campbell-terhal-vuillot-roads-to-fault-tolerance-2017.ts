import type { DeepProfile } from "../deepTypes";

export const campbellTerhalVuillotRoadsToFaultTolerance2017Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The routes the review compares, on one page",
      body: [
        "Campbell, Terhal and Vuillot never put all their routes into a single table; the facts are spread across Sections II and III, Box 2 and Table I. The table below gathers them, as read for this page from the arXiv full text, so that each route can be judged on the same four questions: where the non-Clifford gate comes from, how the qubit count per logical qubit scales with distance d, what threshold the review quotes, and how the review rates it.",
        "Two notes before reading it. Thresholds marked phenomenological and circuit-model come from different noise models and must not be compared across that line; the review’s caption warns that the phenomenological figure is always the higher one, most of all for codes with heavy checks. And the scaling column is the review’s, with constants left out, so O(d²) against O(d³) says how the count grows, not which code is smaller at a given size.",
      ],
      table: {
        caption: "Routes to a universal gate set as described by Campbell, Terhal and Vuillot (arXiv:1612.07330, read 30 December 2026). Thresholds are from the review’s Table I and Section II D; “phen.” is the phenomenological model, “circ.” the circuit model.",
        headers: ["Route", "Source of the non-Clifford gate", "Qubits per logical qubit", "Threshold quoted", "Review’s verdict"],
        rows: [
          ["2D surface code + magic state distillation", "Distilled TH|0⟩ states consumed by a gadget", "O(d²) plus factories", "2.9% phen.; 0.6–1% circ.", "Most practical; T costs C_T d³, C_T ≈ 160–310"],
          ["2D colour code + 3D gauge colour code T-stations", "Transversal T in 3D, injected by lattice surgery", "O(d²) for data, O(d³) per station", "2D 6.6.6: 2.8% phen., 0.3% circ.", "Promising; decoding harder than for the surface code"],
          ["3D gauge colour code with gauge fixing", "Transversal T after fixing to the 3D colour code", "O(d³)", "0.31% phen.; circuit unknown", "Single-shot, but costly in qubits"],
          ["Concatenated codes (Golay; Steane over Reed–Muller)", "Transversal gates of the other level", "Grows by a factor of n per level", "At least 0.13% (Golay); 0.28% lower bound ([[105,1,9]])", "At least 10⁷ qubits per logical qubit in the cited estimate"],
          ["Pieceable fault tolerance", "Non-transversal circuit cut into corrected pieces", "No distillation factory", "Probably lower than distillation’s", "Worth analysing for concatenated codes"],
          ["4D surface code and other LDPC codes", "Constant-depth 4-qubit-controlled-Z in 4D", "Depends on the code", "1.59% phen.", "Long-term option for modular hardware"],
        ],
      },
      after: [
        "The table makes the review’s argument visible. The surface-code row is the only one that combines a circuit-noise threshold near 1%, a flat layout and a known decoder. Every other row buys a cheaper non-Clifford gate with something the surface code has: a known threshold, low-weight checks or small qubit counts. The review’s verdict follows from that trade, not from any single number.",
      ],
    },
    {
      heading: "Pricing the T gate: a ten-Clifford-per-T circuit worked through",
      body: [
        "The most quoted number in the review is the space-time price of a T gate. On distance-d surface codes, the authors write that a T gate made with Bravyi–Haah distillation costs C_T d³, with C_T ≈ 160–310, while a Clifford gate costs about d³ with a constant of order one. A price only means something when it is applied to a bill, so this page applies it to an illustrative circuit chosen for the purpose: 10⁶ T gates and 10⁷ Clifford gates, all at distance d = 25. These counts are illustrations, not taken from any algorithm.",
        "Treat one Clifford gate as one unit of d³ qubit-rounds and keep every other constant at one, as the review’s comparison does. The steps are below; every number was computed in this page’s check script.",
      ],
      bullets: [
        "Step 1. One Clifford unit at d = 25 is 25³ = 15,625 qubit-rounds.",
        "Step 2. One T gate costs 160 × 15,625 = 2,500,000 qubit-rounds at the low end of the review’s range and 310 × 15,625 = 4,843,750 at the high end.",
        "Step 3. The 10⁷ Clifford gates together cost 1.5625 × 10¹¹ qubit-rounds.",
        "Step 4. The 10⁶ T gates together cost 2.5 × 10¹² qubit-rounds (C_T = 160) or 4.84 × 10¹² (C_T = 310).",
        "Step 5. The T gates’ share of the whole bill is 2.5 / 2.656 ≈ 94.1% at C_T = 160 and 96.9% at C_T = 310, although they are only one gate in eleven.",
        "Step 6. If a T gate cost about one Clifford unit, which is roughly what Gidney, Shutty and Jones reported for cultivation in 2024, the total would fall to 1.72 × 10¹¹, a factor of 15.5 (or 29.1) below the distillation bill, and the T share would drop to 9.1%.",
      ],
      after: [
        "Two lessons come out of the arithmetic. First, the break-even point is simply C_T: until a circuit has more than 160 to 310 Clifford gates per T gate, the T gates dominate its cost, which is why resource papers after 2017 report T counts (or Toffoli counts) as their headline. Second, the total cost is almost proportional to C_T when T gates are common, so any method that lowers C_T shrinks the size or the running time of the whole machine by nearly the same factor. That is the sense in which the review’s price set the agenda for the next decade.",
        "This example uses different numbers from the factory-layout examples on this site’s pages for Litinski’s “Game of Surface Codes” and for Fowler and Gidney’s lattice surgery paper, which count tiles; here only the ratio C_T matters.",
      ],
    },
    {
      heading: "What the d/2 exponent does to qubit counts",
      body: [
        "The review gives the surface code’s logical error per round of checks as P_L ∝ (p/p_c)^(d/2), with p the physical error per gate and p_c the threshold, and it counts d² data qubits plus d² − 1 measurement qubits, 2d² − 1 in all, per logical qubit. It then quotes numerical studies for the statement that, with p below 10⁻³ and a target P_L below 10⁻¹⁵, a logical qubit needs more than 10⁴ physical qubits.",
        "It is worth seeing how far the bare scaling law gets on its own. Setting the unknown constant of proportionality to one, the distance needed for P_L = 10⁻¹⁵ is d = 30 / log₁₀(p_c/p). The table rounds that up to the next odd distance and counts 2d² − 1 qubits. These are this page’s illustrations, not the review’s figures.",
      ],
      table: {
        caption: "Distance and qubit count for P_L = 10⁻¹⁵ from P_L = (p/p_c)^(d/2) with the constant set to 1, computed for this page. The review’s threshold range p_c = 0.6–1% is used.",
        headers: ["Threshold p_c", "Physical error p", "d from the formula", "Odd d used", "Qubits 2d² − 1"],
        rows: [
          ["1%", "10⁻³", "30.0", "31", "1,921"],
          ["1%", "5 × 10⁻⁴", "23.1", "25", "1,249"],
          ["1%", "10⁻⁴", "15.0", "15", "449"],
          ["0.6%", "10⁻³", "38.6", "39", "3,041"],
          ["0.6%", "5 × 10⁻⁴", "27.8", "29", "1,681"],
          ["0.6%", "10⁻⁴", "16.9", "17", "577"],
        ],
      },
      after: [
        "The bare formula lands between about 1,900 and 3,000 qubits at p = 10⁻³, a few times below the review’s quoted figure of more than 10⁴. The gap is not a contradiction: the studies the review cites include the constant in front of the scaling law, the detailed circuit and a safety margin, and that constant is not small. What the formula does show correctly is the leverage of hardware quality. Going from p = 10⁻³ to 10⁻⁴ cuts the qubit count by a factor of about 4 to 5 in the table, because d enters squared and each tenfold fall in p/p_c buys d/2 more powers of ten.",
      ],
    },
    {
      heading: "Box 2 recomputed: what the exponent γ means at 10⁻¹⁵",
      body: [
        "Box 2 sorts distillation protocols by γ = log_d(n/k). A protocol built on an [[n,k,d]] distillation code turns n noisy inputs into k outputs whose error is suppressed to the d-th power, so repeated rounds need about (log 1/ε)^γ inputs per output to reach error ε. The exponents can be checked by hand: log₃15 = 2.465, log₂5 = 2.322, log₂3 = 1.585 and log₄5 = 1.161, matching the review’s 2.464, 2.322, 1.585 and 1.160 to rounding. For Jones’s r-th level, the logarithm of 2^r + 1 in base 2^r is 1.057 at r = 3, 1.022 at r = 4 and 1.0001 at r = 10, which is the approach to 1 that the table reports.",
        "The table below evaluates (ln 1/ε)^γ at ε = 10⁻¹⁵ for each exponent, the review’s and the two that came after it. Constants are left out, so the column shows how the scaling behaves, not real counts.",
      ],
      table: {
        caption: "Distillation exponents from Box 2 of the review and from later papers, with (ln 10¹⁵)^γ computed for this page (ln 10¹⁵ ≈ 34.5). Constant factors omitted.",
        headers: ["Protocol", "Code", "γ", "(ln 10¹⁵)^γ", "Source of γ"],
        rows: [
          ["Reed–Muller (15-to-1)", "[[15,1,3]]", "2.464", "about 6,170", "Review, Box 2"],
          ["Meier–Eastin–Knill", "[[10,2,2]]", "2.322", "about 3,730", "Review, Box 2"],
          ["Bravyi–Haah family", "[[3k+8,k,2]]", "1.585 (limit)", "about 274", "Review, Box 2"],
          ["Jones, 2nd level", "[[5k+O(1),k,4]]", "1.160", "about 61", "Review, Box 2"],
          ["Jones, r-th level", "[[(2^r+1)k+O(1),k,2^r]]", "1 (limit)", "about 34.5", "Review, Box 2"],
          ["Hastings–Haah", "Families of codes with tuned parameters", "below 0.678", "below about 11", "Hastings and Haah, 2017"],
          ["Wills–Hsieh–Yamasaki", "Algebraic-geometry codes on qudits", "0", "1 (constant)", "Wills, Hsieh and Yamasaki, 2024"],
        ],
      },
      after: [
        "The exponent alone exaggerates real differences. Between the 15-to-1 protocol and the Bravyi–Haah family the scaling column differs by a factor of about 22.5, yet the review itself reports only a threefold space-time saving for Bravyi–Haah codes in an actual surface-code layout. Constants, yields and the need to run early rounds at a smaller distance absorb most of the asymptotic gain at realistic target errors. A reader should use γ to see which way a protocol scales, and the review’s C_T, or a later factory paper, to see what it costs.",
      ],
    },
    {
      heading: "Dimension and the Clifford hierarchy, checked in code",
      body: [
        "Section III of the review rests on the Bravyi–König theorem. In Bravyi and König’s 2012 paper, Theorem 1 states that for a topological stabilizer code in D ≥ 2 dimensions with local checks and large enough distance, any constant-depth circuit that preserves the code implements a logical gate in the set they call P_D, the D-th level of the Clifford hierarchy. The hierarchy is defined level by level: level 1 is the Pauli group, and a gate is in level m if it maps every Pauli operator, by conjugation, into level m − 1. Level 2 is the Clifford group; level 3 contains T and Toffoli.",
        "So a 2D code is limited to Clifford gates at constant depth, a 3D code can reach T, and the review notes that D-dimensional colour and surface codes reach the bound. The listing below tests the definition directly for the single-qubit phase gates diag(1, e^(2πi/2^m)), whose angles are 180°, 90°, 45° and 22.5° for m = 1 to 4, for the Hadamard gate and for the three-qubit CCZ.",
      ],
      code: {
        caption: "Finding the lowest level of the Clifford hierarchy that contains a gate, by the recursive definition. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import itertools as it",
          "from functools import reduce",
          "import numpy as np",
          "I, X = np.eye(2), np.array([[0, 1], [1, 0]])",
          "Y, Z = np.array([[0, -1j], [1j, 0]]), np.diag([1, -1])",
          "def paulis(n):",
          "    return [reduce(np.kron, ps) for ps in it.product([I, X, Y, Z], repeat=n)]",
          "def is_pauli(U, P):  # U equals some Pauli times a phase",
          "    return any(abs(abs(np.trace(Q.conj().T @ U)) - len(U)) < 1e-9 for Q in P)",
          "def level(U, n, top=4):",
          "    P = paulis(n)",
          "    def inC(V, k):  # level k: V Q V† lies in level k-1 for every Pauli Q",
          "        if k == 1:",
          "            return is_pauli(V, P)",
          "        return all(inC(V @ Q @ V.conj().T, k - 1) for Q in P)",
          "    return next(k for k in range(1, top + 1) if inC(U, k))",
          "for m in range(1, 5):",
          "    g = np.diag([1, np.exp(2j * np.pi / 2**m)])",
          "    print(\"diag(1, e^(2πi/2^%d)) is in level\" % m, level(g, 1))",
          "H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)",
          "print(\"Hadamard is in level\", level(H, 1))",
          "print(\"CCZ is in level\", level(np.diag([1] * 7 + [-1]), 3, top=3))",
        ],
      },
      after: [
        "The output was: diag(1, e^(2πi/2^1)) is in level 1; diag(1, e^(2πi/2^2)) is in level 2; diag(1, e^(2πi/2^3)) is in level 3; diag(1, e^(2πi/2^4)) is in level 4; Hadamard is in level 2; CCZ is in level 3. In words: Z is a Pauli, S is Clifford, T and CCZ sit in level 3, and the 22.5° phase needs level 4.",
        "Matched to the theorem, the output reads as a ladder of dimensions. A 2D code’s constant-depth gates stop at gates like S and H; a 3D code, such as the 15-qubit Reed–Muller code that the review draws as a tetrahedron, can hold T or CCZ; and the 4D surface code’s constant-depth 4-qubit-controlled-Z, which the review footnotes in Table I, is a level-4 gate. The theorem limits gates, not storage, and only gates done by one constant-depth circuit. Brown’s 2019 proposal for a non-Clifford gate on a 2D surface code works outside that case, combining transversal gates with code deformations and a just-in-time decoder, as his abstract describes.",
      ],
    },
    {
      heading: "Gauge fixing, single-shot checks and the price of a third dimension",
      body: [
        "The colour-code route is the review’s main alternative to distillation, and its Figure 4 shows why. The 15-qubit tetrahedral code has weight-8 X-type checks on its cells and weight-4 Z-type checks on its faces; the caption explains that applying T to every physical qubit implements the logical T†, a transversal non-Clifford gate. What the code lacks is a transversal Hadamard, because its X and Z checks are not symmetric. Its 2D cousins (Steane’s code and the 31-qubit triangular code on a 4.8.8 lattice) have the symmetry and the Hadamard but not the T.",
        "Bombín’s gauge colour code joins the two. It is a subsystem code: some of its checks, the gauge checks, carry no protected information. Measuring one set of gauge operators and correcting their outcomes to fixed values leaves the 3D colour code with its transversal T; working with the other set gives transversal Clifford gates. Bombín’s 2013 abstract adds that the error-detecting measurements touch only 4 or 6 qubits, against the 24-qubit checks the review lists for the plain 3D colour code. Box 3 of the review explains when these choices exist in general dimension, in terms of the sizes of the X and Z checks on a (D + 1)-colourable simplicial lattice.",
        "The third dimension is paid for in qubits: O(d³) per logical qubit against O(d²) in 2D. The review’s point is that space-time, not space, is the fair measure, and here the gauge colour code recovers ground through single-shot error correction. A 2D code must repeat its checks about d times during a gate to tell measurement errors from data errors, so a gate takes O(d²) qubits for O(d) rounds, which is O(d³). In the 3D gauge colour code, stabilizer values are products of several lower-weight gauge outcomes, and that redundancy gives a reliable record in O(1) rounds, so O(d³) qubits for O(1) rounds is again O(d³). The scalings tie; the decision comes down to constants and thresholds, where the 3D code’s 0.31% phenomenological threshold sits well below the surface code’s 2.9%.",
      ],
      bullets: [
        "Code sizes from Figure 4 and Box 1: the 2D triangular colour codes on a 4.8.8 lattice have 7 qubits at d = 3 and 31 at d = 7. The count n = (d² − 1)/2 + d fits both printed sizes and gives 17 at d = 5 (computed for this page).",
        "Concatenation, the review’s non-topological alternative, multiplies sizes: Steane’s [[7,1,3]] over the Reed–Muller [[15,1,3]] gives 7 × 15 = 105 qubits and distance 3 × 3 = 9, the [[105,1,9]] code with a threshold lower bound of 0.28%.",
        "Hybrid layout: the review describes a 2D colour code processor that receives T gates from 3D gauge colour code T-stations through a lattice-surgery CNOT, so only the stations pay the O(d³) cost.",
      ],
    },
    {
      heading: "After 2017: four ways the price of a T gate fell",
      body: [
        "Each later development in the table below attacks the review’s C_T from a different side: a smaller exponent for distillation, a non-Clifford gate on the 2D surface code itself, cultivation instead of distillation, or switching between codes. Dates are those of the arXiv submissions opened for this page; all figures are the authors’ reported values.",
      ],
      table: {
        caption: "Selected work after the review on the cost of non-Clifford gates, from the arXiv pages and Google Research page opened on 30 December 2026.",
        headers: ["Year", "Authors", "What was shown", "Reported figure"],
        rows: [
          ["2017", "Hastings and Haah", "Distillation with sublogarithmic overhead", "γ below 0.678, disproving the conjectured bound"],
          ["2019", "Brown", "Non-Clifford gate on a 2D surface code without distillation", "Checks of weight four or less; just-in-time decoder"],
          ["2024", "Pogorelov, Butt, Postler and co-workers", "Fault-tolerant code switching on trapped ions", "7-qubit colour code and 10-qubit code; 12 logical states"],
          ["2024", "Wills, Hsieh and Yamasaki", "Constant-overhead distillation", "γ = 0, using qudits of dimension 2¹⁰ built from 10 qubits"],
          ["2024", "Gidney, Shutty and Jones", "Magic state cultivation on the surface code", "2·10⁻⁹ at 10⁻³ noise; 4·10⁻¹¹ at 5·10⁻⁴"],
          ["2024", "Sales Rodriguez and co-workers", "Logical magic state distillation on neutral atoms", "Outputs better than inputs in d = 3 and d = 5 colour codes"],
          ["2025", "Rosenfeld, Gidney and co-workers (Google Quantum AI)", "Cultivation on a superconducting processor", "Fidelity 0.9999(1); error cut 40 times; about 8% kept"],
          ["2026", "Gao, Yuan and Yao", "Comparison of published T-state sources", "Distillation alone far below 10⁻¹²; cultivation near 250 qubits at 10⁻⁶ to 10⁻⁹"],
        ],
      },
      after: [
        "Two numbers in the table are worth working out. Gidney, Shutty and Jones report that halving the circuit noise from 10⁻³ to 5·10⁻⁴ lowers the cultivated error from 2·10⁻⁹ to 4·10⁻¹¹, a factor of 50; since 2^5.64 ≈ 50, the error falls roughly like the 5.6th power of the noise over that range (computed for this page). In the Google experiment, keeping about 8% of attempts means about 1 / 0.08 = 12.5 attempts per kept state on average, a cost in time that the review’s d³ accounting would charge to the factory.",
        "Where this leaves the review’s verdict: the surface code is still the default substrate, as the review argued, but the expensive factory it priced is no longer the only way to feed it. The 2026 comparison by Gao, Yuan and Yao reports code switching with the lowest single-attempt cost among the sources it could compare, at output errors around 10⁻⁵ to 10⁻⁷, and warns that differing assumptions across papers rule out a single ranking.",
      ],
    },
    {
      heading: "What the review is taken to say, and what is still open",
      body: [
        "Because the review is often cited for one line, a few corrections are useful. Each is checked against the full text as read for this page.",
      ],
      bullets: [
        "Taken to say: 3D codes are impractical. It says: they offer a transversal T and, in the gauge version, single-shot correction, but their qubit counts, heavy checks and unknown circuit thresholds put them behind the surface code in 2016.",
        "Taken to say: no 2D code can do a non-Clifford gate fault-tolerantly. It says: the Bravyi–König bound covers transversal and constant-depth gates of topological stabilizer codes, and it does not rule out good 2D alternatives to distillation. Brown’s 2019 gate is one.",
        "Taken to say: a T gate costs 160 to 310 Clifford gates. It says: that is the space-time constant for Bravyi–Haah factories in the studies it cites. Later layouts and cultivation report much lower costs.",
        "Taken to say: γ = 1 is the limit for distillation. It records that as a conjecture; Hastings and Haah disproved it within a year of the preprint.",
        "Taken to say: 10⁴ physical qubits per logical qubit is a design figure. It is an estimate for p below 10⁻³ and P_L below 10⁻¹⁵ quoted from numerical studies, and it moves strongly with p, as the qubit-count table above shows.",
      ],
      after: [
        "Open questions the review raised remain partly open. Circuit-noise thresholds for 3D gauge colour codes and 4D surface codes are marked unknown in its Table I. Decoders fast enough for colour codes and high-dimensional codes at scale are an active topic. The review’s outlook, that LDPC codes with long-range connections on modular hardware could beat the surface code, has moved from proposal to small demonstrations, but no route has yet run a universal logical gate set at the error rates its own estimates target. The constant-overhead distillation result of 2024 is asymptotic and uses large qudit codes; how it compares with cultivation at practical sizes is not settled in the papers opened for this page.",
      ],
    },
  ],
  refs: [
    { title: "Roads towards fault-tolerant universal quantum computation (arXiv:1612.07330)", url: "https://arxiv.org/abs/1612.07330", publisher: "arXiv; published in Nature 549, 172 (2017)", note: "Opened 30 December 2026. Checked the title, the three authors, the submission date of 21 December 2016, the v2 date of 12 November 2018, the DOI 10.1038/nature23460 and the abstract. Also opened the full text at arxiv.org/pdf/1612.07330 and checked the affiliations, the surface-code scaling P_L ∝ (p/p_c)^(d/2) and the 10⁴-qubit estimate, the C_T ≈ 160–310 sentence and the threefold Bravyi–Haah saving, Table I with its caption, the Box 2 table and its conjecture, the 10⁷-qubit concatenation estimate, the 0.13% and 0.28% thresholds, the Bravyi–König statement, the {5,4} rate of 1/10 and Figure 4." },
    { title: "Classification of topologically protected gates for local stabilizer codes", url: "https://arxiv.org/abs/1206.1609", publisher: "arXiv; Physical Review Letters 110, 170503", note: "Opened 30 December 2026. Checked the authors (Bravyi, König), the 7 June 2012 date, the DOI 10.1103/PhysRevLett.110.170503 and the abstract’s 2D (Clifford group) and 3D statements. Also opened the full text at arxiv.org/pdf/1206.1609 and checked Theorem 1, which places constant-depth logical gates of D-dimensional codes in the set P_D." },
    { title: "Magic state distillation with low overhead", url: "https://arxiv.org/abs/1209.2426", publisher: "arXiv; DOI 10.1103/PhysRevA.86.052329", note: "Opened 30 December 2026. Checked the authors (Bravyi, Haah), the 11 September 2012 date, the DOI, the rate-1/3 code family with transversal T, triorthogonal matrices, the exponent log₂3 ≈ 1.6 and the two-fold saving at output error 10⁻¹² against the best earlier protocol." },
    { title: "Gauge Color Codes: Optimal Transversal Gates and Gauge Fixing in Topological Stabilizer Codes", url: "https://arxiv.org/abs/1311.0879", publisher: "arXiv", note: "Opened 30 December 2026. Checked the author (Bombín), the 4 November 2013 submission and the v6 date of 6 August 2015, and the abstract’s claims that gauge fixing gives a transversal universal set in 3D and that the error-detecting measurements involve only 4 or 6 qubits." },
    { title: "Distillation with sublogarithmic overhead", url: "https://arxiv.org/abs/1709.03543", publisher: "arXiv; Physical Review Letters 120, 050504 (2018)", note: "Opened 30 December 2026. Checked the authors (Hastings, Haah), the 11 September 2017 submission, the journal reference and DOI, and the abstract’s γ = log(n/k)/log(d) below 0.678, presented as disproving the conjectured lower bound." },
    { title: "A fault-tolerant non-Clifford gate for the surface code in two dimensions", url: "https://arxiv.org/abs/1903.11634", publisher: "arXiv; DOI 10.1126/sciadv.aay4929", note: "Opened 30 December 2026. Checked the author (Brown), the 27 March 2019 submission, the DOI, and the abstract’s claim of a non-Clifford gate on a 2D surface code without distillation, using transversal gates, code deformation and a just-in-time decoder with checks of weight four or less." },
    { title: "Constant-Overhead Magic State Distillation", url: "https://arxiv.org/abs/2408.07764", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors (Wills, Hsieh, Yamasaki), the 14 August 2024 submission, and the abstract’s γ = 0 with polynomial-time decoding, its use of algebraic-geometry codes on qudits of dimension 2¹⁰ represented by 10 qubits, and its comparison with the earlier 0.678." },
    { title: "Magic state cultivation: growing T states as cheap as CNOT gates", url: "https://arxiv.org/abs/2409.17595", publisher: "arXiv", note: "Opened 30 December 2026. Checked the authors (Gidney, Shutty, Jones), the 26 September 2024 date, and the abstract’s 2·10⁻⁹ at 10⁻³ noise, 4·10⁻¹¹ at 5·10⁻⁴, the order-of-magnitude saving in qubit-rounds and the comparison with a lattice-surgery CNOT." },
    { title: "Experimental fault-tolerant code switching", url: "https://arxiv.org/abs/2403.13732", publisher: "arXiv", note: "Opened 30 December 2026. Checked the seven authors (Pogorelov, Butt, Postler, Marciniak, Schindler, Müller, Monz), the 20 March 2024 date, and the abstract’s switch between a seven-qubit colour code and a 10-qubit code with fault-tolerant T, and the 12 logical states prepared." },
    { title: "Experimental Demonstration of Logical Magic State Distillation", url: "https://arxiv.org/abs/2412.15165", publisher: "arXiv; DOI 10.1038/s41586-025-09367-3", note: "Opened 30 December 2026. Checked the first authors (Sales Rodriguez, Robinson, Jepsen, He), the 19 December 2024 date, the DOI, and the abstract’s distillation of magic states in d = 3 and d = 5 colour codes on a neutral-atom machine with outputs of higher fidelity than inputs." },
    { title: "Magic state cultivation on a superconducting quantum processor", url: "https://arxiv.org/abs/2512.13908", publisher: "arXiv; also listed by Google Research", note: "Opened 30 December 2026. Checked the 15 December 2025 date, the first authors (Rosenfeld, Gidney, Roberts), and the abstract’s fidelity of 0.9999(1), the 40-fold error reduction and the 8% retention, with code switching into a surface code. Also opened the Google Research publication page, which gives the same figures." },
    { title: "A Resource Comparison of Logical T-State Preparation", url: "https://arxiv.org/html/2605.26522", publisher: "arXiv (HTML version)", note: "Opened 30 December 2026. Checked the authors (Gao, Yuan, Yao, Peking University), the scope (distillation, cultivation and code switching compared without a single score), and the summary findings on output-error ranges, the roughly 250-qubit cultivation footprints and the lowest single-attempt cost for code switching." },
  ],
};
