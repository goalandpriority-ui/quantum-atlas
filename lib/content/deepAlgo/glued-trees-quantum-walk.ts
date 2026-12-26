import type { DeepProfile } from "../deepTypes";

export const gluedTreesQuantumWalk: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "What the 2002 paper defines, and its three key results",
      body: [
        "Childs, Cleve, Deotto, Farhi, Gutmann and Spielman define the graph G′ₙ in Section II of their paper: two balanced binary trees of height n, with the leaves of the left tree and the leaves of the right tree joined by a cycle that alternates between the two sides. Each leaf therefore has one parent and two neighbours in the other tree, every internal vertex has degree 3, and the two roots have degree 2. Vertices get random 2n-bit names, so the 2ⁿ⁺² − 2 real names are hidden among 2²ⁿ possible strings; at n = 10 that is 4,094 vertices among 1,048,576 strings.",
        "The oracle is defined through edge colours. Given a name a and a colour c, it returns the name of the neighbour joined to a by the edge of colour c, or the string 11…1 if there is no such edge. The colouring must be consistent, meaning no vertex has two edges of the same colour. Section I frames this as an oracular problem: a property of a black-box function is to be found with as few queries as possible. The task is to output the name of EXIT, the right root, given the name of ENTRANCE.",
        "The three results that carry the paper are listed below as the authors state them. Section V adds that the algorithm finds the name of EXIT but not a particular path to it, and asks whether non-oracular problems exist that quantum walks solve exponentially faster.",
      ],
      table: {
        caption: "Statements in Childs et al., arXiv quant-ph/0209131 (full text checked 26 December 2026). Wording is ours; symbols follow the paper.",
        headers: ["Result", "What it states", "Role"],
        rows: [
          ["Theorem 3", "Run the walk for a time t chosen uniformly in [0, n⁴/(2ε)] and measure: EXIT appears with probability greater than (1 − ε)/(2n) for large n", "Quantum upper bound: poly(n) time, about 1/(2n) success per run"],
          ["Lemma 2", "The smallest eigenvalue gap of the reduced line exceeds 2π²/((1 + √2)n³) + O(1/n⁴)", "Lets time averaging spread the state, so EXIT gets its share"],
          ["Theorem 9", "Any classical algorithm making at most 2^(n/6) queries finds EXIT with probability at most 4 · 2^(−n/6)", "Classical lower bound against every strategy"],
          ["Section III B", "The walk on a graph given by a coloured-edge oracle can be simulated with poly(n) oracle calls and gates", "Makes the walk an algorithm and not only a physics fact"],
          ["Appendix B", "For bipartite graphs the colouring can be replaced by a parity bit and a neighbour ordering", "Removes one assumption on the oracle"],
        ],
      },
    },
    {
      heading: "From 2ⁿ⁺² − 2 vertices to a line of 2n + 2 columns",
      body: [
        "The reduction is the step that makes the walk fast, so it is worth doing once by hand. Call column j the set of vertices at distance j from ENTRANCE. Column j holds N_j = 2^j vertices for 0 ≤ j ≤ n and N_j = 2^(2n+1−j) for n + 1 ≤ j ≤ 2n + 1. Define |col j⟩ as the equal superposition of the N_j vertices in column j, each with amplitude 1/√N_j.",
        "Apply the adjacency matrix A to |col j⟩. Every edge between column j and column j + 1 carries amplitude from one side to the other, so ⟨col j+1|A|col j⟩ equals the number of such edges divided by √(N_j N_{j+1}). In the left tree each vertex of column j has 2 children, giving 2^(j+1) edges and a matrix element 2^(j+1)/√(2^j · 2^(j+1)) = √2. Between the two sets of leaves there are 2 · 2ⁿ cycle edges, giving 2^(n+1)/√(2ⁿ · 2ⁿ) = 2. The right tree mirrors the left. There are no edges inside a column, so A maps the column space into itself, and a walk that starts at ENTRANCE never leaves it.",
        "With H = γA and the paper’s choice γ = 1/√2, the line has hopping 1 on every bond except the middle one, where it is √2. Our script repeated the calculation for n = 6 by counting edges in a generated graph; the table shows the result. The same reduction explains why the random cycle does not matter to the quantum walk: any alternating cycle gives each leaf exactly two cross edges, which is all the column picture uses. We checked this directly by evolving two different random cycles at n = 4, 5 and 6 and getting identical EXIT probabilities to ten decimal places.",
      ],
      table: {
        caption: "Columns of G′₆ (254 vertices), computed for this page by counting edges in a generated graph. Hopping is the matrix element of A; multiply by γ = 1/√2 for the paper’s units.",
        headers: ["Column j", "Vertices N_j", "Edges to column j + 1", "⟨col j+1|A|col j⟩"],
        rows: [
          ["0 (ENTRANCE)", "1", "2", "√2 ≈ 1.414"],
          ["1", "2", "4", "√2"],
          ["2 to 5", "4, 8, 16, 32", "8, 16, 32, 64", "√2"],
          ["6 (left leaves)", "64", "128 (cycle edges)", "2"],
          ["7 (right leaves)", "64", "64", "√2"],
          ["8 to 11", "32, 16, 8, 4", "32, 16, 8, 4", "√2"],
          ["12", "2", "2", "√2"],
          ["13 (EXIT)", "1", "none", "none"],
        ],
      },
    },
    {
      heading: "Tracing the walk on G′₆, step by step in time",
      body: [
        "Take n = 6: 254 vertices, 14 columns, γ = 1/√2. We diagonalised the 14 × 14 line Hamiltonian (its eigenvalues run symmetrically from −2.1184 to 2.1184) and evolved the ENTRANCE state. Nothing reaches EXIT before the front arrives: the probability stays below 0.0001 up to t = 4, by which time 38% of the amplitude has crossed into the right tree but only 0.15% is in the last three columns.",
        "Between t = 5 and t = 8 the front sweeps into the narrow end. At the first peak, t = 8.04, EXIT holds 64.56% of the probability, the last three columns together 69.05%, and the left tree still 17.55%, which is the part reflected at the middle bond. After that the wave bounces off the end of the line; by t = 12 the EXIT probability is about 0.0001, and a second, smaller arrival brings it back to 0.28 at t = 15.",
      ],
      table: {
        caption: "EXIT and column probabilities on G′₆ against walk time, computed on 26 December 2026 with NumPy and SciPy (illustrative example chosen for this page).",
        headers: ["Time t", "P(EXIT)", "P(left tree, columns 0–6)", "P(columns 11–13)"],
        rows: [
          ["4", "below 0.0001", "0.6184", "0.0015"],
          ["5", "0.0023", "not tabulated", "not tabulated"],
          ["6", "0.0492", "not tabulated", "not tabulated"],
          ["7", "0.3194", "0.1738", "0.6874"],
          ["8.04 (first peak)", "0.6456", "0.1755", "0.6905"],
          ["10", "0.0091", "not tabulated", "not tabulated"],
          ["12", "0.0001", "not tabulated", "not tabulated"],
          ["15", "0.2825", "not tabulated", "not tabulated"],
        ],
      },
      after: [
        "Measuring at t = 8 instead of drawing t at random from the proof’s window is what makes the practical success rate so much higher than the theorem’s. The theorem cannot assume a known peak time because it must hold for every n with a clean argument; the numerics show the peak sits close to where a wave moving 2 columns per unit time would arrive, (2n + 1)/2 = 6.5, plus a delay from the slow start in the first columns.",
      ],
    },
    {
      heading: "Peak exit probability from n = 4 to n = 50",
      body: [
        "Repeating the computation over sizes gives the scaling. The first peak moves out in proportion to n (t/n falls from 1.16 at n = 15 to 1.06 at n = 50, approaching the wave-speed limit (2n + 1)/2) and its height falls slowly, from 0.72 at n = 4 to 0.25 at n = 50. The infinite-time average of the EXIT probability, computed exactly from the eigenvectors, stays above 1/(2n + 2), which is the flavour of bound Theorem 3 proves.",
      ],
      table: {
        caption: "Quantum walk on G′ₙ reduced to its column line, γ = 1/√2, time step 0.01, computed for this page on 26 December 2026. Time average is the exact long-time mean of P(EXIT).",
        headers: ["n", "Vertices", "First peak time", "Peak P(EXIT)", "Time-averaged P(EXIT)", "1/(2n + 2)"],
        rows: [
          ["4", "62", "5.90", "0.7221", "0.1421", "0.1000"],
          ["5", "126", "6.97", "0.6811", "0.1194", "0.0833"],
          ["6", "254", "8.04", "0.6456", "0.1029", "0.0714"],
          ["7", "510", "9.09", "0.6147", "0.0905", "0.0625"],
          ["8", "1,022", "10.15", "0.5874", "0.0807", "0.0556"],
          ["9", "2,046", "11.19", "0.5632", "0.0729", "0.0500"],
          ["10", "4,094", "12.24", "0.5415", "0.0664", "0.0455"],
          ["15", "about 1.3 × 10⁵", "17.42", "0.4589", "0.0460", "0.0313"],
          ["20", "about 4.2 × 10⁶", "22.56", "0.4030", "0.0352", "0.0238"],
          ["30", "about 4.3 × 10⁹", "32.77", "0.3304", "0.0240", "0.0161"],
          ["50", "about 4.5 × 10¹⁵", "53.09", "0.2519", "0.0146", "0.0098"],
        ],
      },
      code: {
        caption: "Core of the computation (column line and classical random walk). Run on 26 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: 4 62 5.9 0.7221 4.14e-01 / 6 254 8.04 0.6456 1.00e-01 / 8 1022 10.15 0.5874 2.14e-02 / 10 4094 12.24 0.5415 4.40e-03 (n, vertices, peak time, peak probability, classical hit within 100 steps).",
        lines: [
          "import numpy as np",
          "from scipy.linalg import eigh",
          "def chain(n):                      # column chain of G'_n, gamma = 1/sqrt(2)",
          "    off = np.ones(2*n + 1); off[n] = np.sqrt(2)",
          "    return np.diag(off, 1) + np.diag(off, -1)",
          "def first_peak(n, dt=0.01):",
          "    w, U = eigh(chain(n))",
          "    ts = np.arange(0, 4*n, dt)",
          "    amp = np.exp(-1j*np.outer(ts, w)) @ (U[0]*U[-1])",
          "    p = abs(amp)**2",
          "    k = next(i for i in range(1, len(p)-1) if p[i-1] <= p[i] >= p[i+1] and p[i] > 0.05)",
          "    return ts[k], p[k]",
          "def classical_hit(n, T):           # random walk, absorbed at EXIT",
          "    L = 2*n + 2; P = np.zeros((L, L)); P[0, 1] = 1; P[-1, -1] = 1",
          "    for j in range(1, L-1):",
          "        f = 2/3 if j <= n else 1/3",
          "        P[j, j+1], P[j, j-1] = f, 1 - f",
          "    x = np.zeros(L); x[0] = 1",
          "    for _ in range(T): x = x @ P",
          "    return x[-1]",
          "for n in (4, 6, 8, 10):",
          "    t, p = first_peak(n)",
          "    print(n, 2**(n+2) - 2, round(t, 2), round(p, 4), f\"{classical_hit(n, 100):.2e}\")",
        ],
      },
      after: [
        "For a near-certain answer, repeat the walk. At the first peak, five runs reach 99% for n = 5 to 7 and six runs for n = 8 to 10; at n = 10 six runs give 1 − (1 − 0.5415)⁶ = 0.9907 for a total walk time of about 73. Compare the proof’s window at n = 10 with ε = ½: t drawn from [0, 10,000] with a guaranteed success above 0.025 per run.",
      ],
    },
    {
      heading: "The classical side: drift, degree tricks and Theorem 9",
      body: [
        "A classical random walk lumps onto the same columns, because every vertex in a column has the same number of edges forward and back. In columns 1 to n it steps forward with probability 2/3; in columns n + 1 to 2n with probability 1/3; ENTRANCE always steps forward and EXIT always steps back. We confirmed the lumping on a generated G′₅ graph: after 61 steps the full 126-vertex walk and the 12-site chain agreed to within 6 × 10⁻¹⁷ in every column. The quickest route to EXIT at n = 6 takes 13 steps and has probability (2/3)⁶ × (1/3)⁶ = (2/9)⁶ ≈ 1.2 × 10⁻⁴, which matches the computed value at step 13.",
        "The trap shows in the hitting times. Our exact linear solve gives an expected hitting time of 175 steps at n = 4, 751 at n = 6, 3,055 at n = 8 and 12,271 at n = 10, roughly doubling per level, then about 1.26 × 10⁷ at n = 20 and 1.29 × 10¹⁰ at n = 30. The quantum walk at n = 30 peaks at t = 32.77 with probability 0.33.",
      ],
      table: {
        caption: "Classical random walk on G′ₙ, absorbed at EXIT: probability of having reached EXIT within T steps, and the exact expected hitting time. Computed for this page on 26 December 2026.",
        headers: ["n", "Hit within 4n steps", "Hit within 100 steps", "Hit within 1,000 steps", "Expected hitting time (steps)"],
        rows: [
          ["4", "0.0237", "0.414", "0.998", "175"],
          ["6", "0.0050", "0.100", "0.739", "751"],
          ["8", "0.0011", "0.0215", "0.274", "3,055"],
          ["10", "0.00023", "0.0044", "0.075", "12,271"],
          ["20", "not tabulated", "not tabulated", "0.000071", "about 1.26 × 10⁷"],
          ["30", "not tabulated", "not tabulated", "6.5 × 10⁻⁸", "about 1.29 × 10¹⁰"],
        ],
      },
      after: [
        "A random walk is only one classical strategy. On the 2001 graph that glues leaves directly, the 2002 paper notes that checking degrees finds EXIT in O(n²) steps. Theorem 9 rules out every such trick on G′ₙ: with at most 2^(n/6) queries, success is at most 4 · 2^(−n/6). The bound is vacuous at n = 12 (4 queries, bound 1) and becomes sharp quickly, as the list shows. Carolan and coauthors state in their November 2026 paper that the classical query complexity of exit finding is in fact Θ̃(2^(n/2)), about 1.07 × 10⁹ queries at n = 60.",
      ],
      bullets: [
        "n = 24: 16 queries, success at most 0.25.",
        "n = 60: 1,024 queries, success at most 0.0039.",
        "n = 120: 1,048,576 queries, success at most 3.8 × 10⁻⁶.",
        "n = 180: about 1.07 × 10⁹ queries, success at most 3.7 × 10⁻⁹.",
      ],
    },
    {
      heading: "Why the middle bond lets the wave through, and how the proof uses the gap",
      body: [
        "In Section III C the paper treats the middle bond as a defect of strength α on an infinite line with hopping 1 and computes the transmission probability for a plane wave of momentum p. For α = √2 it gets |T(p)|² = 8 sin²p/(1 + 8 sin²p). We solved the two scattering equations at the defect numerically and recovered the formula: 2/3 at p = π/6, 0.8 at p = π/4, 6/7 at p = π/3 and 8/9 at p = π/2, with reflection and transmission summing to 1 each time. Momentum π/2 is also where the group velocity 2 sin p is largest, so the fastest part of the packet is also the part best transmitted.",
        "The rigorous proof does not follow the packet. It uses time averaging: if t is drawn uniformly from a long window, the averaged probability of EXIT approaches Σ_k |⟨EXIT|k⟩|² |⟨ENTRANCE|k⟩|² over eigenvectors k, provided the window is long compared with the inverse of the smallest gap between eigenvalues. Lemma 2 supplies that gap. The proof is written for G′ₙ₋₁, whose line has 2n sites; our computed smallest gaps for those lines sit well above the lemma’s bound and fall like n⁻³, as the bound does.",
      ],
      table: {
        caption: "Smallest eigenvalue gap of the 2n-site line (γ = 1/√2) against Lemma 2’s leading term 2π²/((1 + √2)n³). Computed for this page on 26 December 2026.",
        headers: ["n", "Computed smallest gap", "Lemma 2 leading term", "Ratio"],
        rows: [
          ["10", "0.0519", "0.00818", "6.3"],
          ["20", "0.00742", "0.00102", "7.3"],
          ["40", "0.000923", "0.000128", "7.2"],
          ["80", "0.000113", "0.0000160", "7.1"],
        ],
      },
    },
    {
      heading: "Simulating the walk from an edge-colouring oracle",
      body: [
        "A physical Hamiltonian cannot be written down for a graph you can only query, so Section III B builds e^(−iHt) from oracle calls. For each colour c the oracle is extended to a unitary V_c that acts on a register a holding a 2n-bit name, a register b of 2n bits and one extra qubit r, 4n + 1 qubits in all; it writes the colour-c neighbour of a into b. A swap operator T exchanges a and b using O(n) one- and two-qubit gates. Then the adjacency matrix restricted to valid names equals Σ_c V_c† T V_c, and each term can be exponentiated with two oracle calls around a swap evolution. A product formula stitches the colours together.",
        "The paper does not give a total gate or query count, only that both are polynomial. Its lower-bound construction uses nine colours, named A1 to C3, formed from a letter tied to even columns and a digit tied to odd ones. Two later developments sharpen the cost. Appendix B of the same paper drops the colouring for bipartite graphs. Jeffery and Zur (arXiv 2022; revised March 2023) solve the welded trees problem in their multidimensional quantum walk framework with O(n) queries and O(n²) time: their walk learns any single bit of the EXIT name in O(n) queries, and composing it with the Bernstein–Vazirani algorithm recovers the whole name.",
      ],
    },
    {
      heading: "Photonic experiments: what was built and what it shows",
      body: [
        "Two experiments from Xian-Min Jin’s group at Shanghai Jiao Tong University are the nearest thing to a hardware run. Both use waveguides written into glass with a femtosecond laser, where light hopping between neighbouring waveguides plays the role of the walk and distance along the chip plays the role of time.",
      ],
      table: {
        caption: "Photonic glued-trees-style experiments, values as reported by the authors.",
        headers: ["Paper", "What was built", "Reported result", "What it does not show"],
        rows: [
          ["Tang, Di Franco, Shi and coauthors, Nature Photonics 12, 754–758 (2018); arXiv July 2018", "Hexagonal graphs that glue two tree-like halves but grow polynomially: 2n² + 4n waveguides, depths 2 to 8, up to 160 waveguides", "About 90% optimal quantum hitting efficiency at depth 2 against 6.25% classically; optimal hitting time linear in depth; described as a quadratic speedup", "Not the glued-trees graph; no exponential separation; no oracle"],
          ["Shi, Tang, Feng and coauthors, arXiv July 2019", "The (2n + 2)-site column chain with hopping √B·γ and B·γ in the middle, for depth up to 16 and branching rate B from 2 to 5, probed with heralded single photons", "Depth 2, B = 2: measured optimal hitting efficiency 0.76 at 15.5 mm against 0.82 in theory and 0.044 for the classical walk; classical efficiency falls like B⁻ⁿ", "The exponential tree itself was never built; the chain is the already-reduced problem"],
        ],
      },
      after: [
        "Our line model at n = 2 gives a first peak of 0.8245, which agrees with the 0.82 theory value Shi and coauthors quote. That agreement is a useful check of both calculations, and it also makes the limitation plain: a chip that implements the 6-site chain is solving the problem after the exponential part has already been removed by symmetry. A demonstration of the algorithm would need a quantum oracle for random names and a walk simulated from it.",
      ],
    },
    {
      heading: "Reaching the exit versus writing down a path",
      body: [
        "Childs, Coudron and Gilani (arXiv November 2022; ITCS 2023) showed that a natural class of efficient quantum algorithms cannot find a path from ENTRANCE to EXIT: algorithms whose every branch stores a connected set of vertex labels containing ENTRANCE and queries only those labels. They noted that this left open algorithms that behave differently, and drew the lesson that some quantum speedups require the algorithm to forget how it got to the answer.",
        "In November 2026 Carolan, Childs, Coudron, Gilani, Miloschewsky and Podder closed the question in the query model, combining two preliminary works. They prove that a q-query quantum algorithm outputs a root-to-root path with probability O(q/2^(n/3) + n·q³/2ⁿ), so constant success needs Ω̃(2^(n/3)) queries, and they match it within logarithmic factors with an O(n·2^(n/3)) algorithm that finds collisions between paths grown from each root. At n = 60 that is about 1.05 × 10⁶ queries for paths, against poly(n) for the exit. Their graphs come from a distribution with a single cycle that differs from the 2002 one, so the authors present it as a worst-case bound for their distribution rather than an average-case bound for the original.",
      ],
    },
    {
      heading: "Descendants, open questions and how to read claims",
      body: [
        "Childs’s “Universal computation by quantum walk” (arXiv 0806.1972) turned the scattering picture into a full model of computation: qubits become wires on a graph of maximum degree 3, gates become widgets that transmit perfectly at momentum −π/4, and an m-gate circuit runs in time O(m⁴) with success probability Ω(1/m⁴). Balasubramanian, Li and Harrow (arXiv 2023) extended exponential and superpolynomial traversal speedups to random hierarchical graphs built from supervertices on a d-dimensional lattice, linking hitting times to localisation of zero modes. Babbush, Berry, Kothari, Somma and Wiebe (Physical Review X, 2023) placed unit masses on the glued-trees vertices, unit springs on its edges and wall springs at both roots, proving that their oscillator problem needs 2^(Ω(n)) classical queries; with efficient circuits as oracles the problem is BQP-complete, and the authors say finding applications that meet their conditions is a next step.",
      ],
      bullets: [
        "Is the speedup in queries to a black box, or in time for a stated input? Glued trees is the first kind.",
        "Is the comparison against all classical algorithms (Theorem 9) or only a random walk? The random walk is far weaker than the bound.",
        "Did a device query an oracle, or simulate an already-reduced chain or a polynomial-size look-alike?",
        "Does the claim need the exit or a path? The 2026 result separates them exponentially.",
        "Open: a natural, non-oracle problem with a glued-trees-style speedup, which the 2002 authors asked for and which Babbush and coauthors’ oscillators approach without yet supplying a concrete application.",
      ],
    },
  ],
  refs: [
    { title: "Exponential algorithmic speedup by quantum walk (full text)", url: "https://arxiv.org/pdf/quant-ph/0209131", publisher: "arXiv quant-ph/0209131, A. M. Childs, R. Cleve, E. Deotto, E. Farhi, S. Gutmann, D. A. Spielman (v1 24 September 2002, v2 25 October 2002); STOC 2003", note: "Opened 26 December 2026. Read the full text: Section II graph G′ₙ and random alternating cycle, Section I oracular framing, the colour oracle with output 11…1, Section III B simulation with registers of 2n, 2n and 1 qubits, swap T in O(n) gates and H = Σ V_c† T V_c, Section III C column states with N_j and matrix elements √2γ and 2γ, transmission 8 sin²p/(1 + 8 sin²p), Theorem 3, Lemma 2, Theorem 9 and Lemma 8, nine colours in Section IV, Appendix B, the O(n²) degree-checking remark on the earlier graph, and the Section V open questions. Also opened the arXiv abstract page v2 for authors, dates and DOI 10.1145/780542.780552, and the QuICS publication page, which lists the venue as STOC 2003." },
    { title: "An example of the difference between quantum and classical random walks", url: "https://arxiv.org/abs/quant-ph/0103020", publisher: "arXiv quant-ph/0103020, A. M. Childs, E. Farhi, S. Gutmann (submitted 6 March 2001)", note: "Opened 26 December 2026. Abstract page: general definition of quantum walks on graphs and one simple graph on which propagation between a particular pair of nodes is exponentially faster in the quantum case; journal DOI 10.1023/A:1019609420309." },
    { title: "Universal computation by quantum walk (full text)", url: "https://arxiv.org/pdf/0806.1972", publisher: "arXiv 0806.1972, A. M. Childs", note: "Opened 26 December 2026. Full text: continuous-time walk universal with a 0/1 adjacency Hamiltonian, maximum degree 3, gate widgets transmitting perfectly at momentum −π/4, evolution time O(m⁴) and success Ω(1/m⁴) for an m-gate circuit, 2ⁿ wires for n qubits; scattering builds on the tree and NAND-tree algorithms." },
    { title: "Exponential quantum speedup in simulating coupled classical oscillators (full text)", url: "https://arxiv.org/pdf/2303.13012", publisher: "arXiv 2303.13012, R. Babbush, D. W. Berry, R. Kothari, R. D. Somma, N. Wiebe; Physical Review X 13, 041041 (2023)", note: "Opened 26 December 2026. Full text and abstract page v3: 2ⁿ coupled oscillators, cost polynomial in n, BQP-completeness with efficient circuit oracles, Section VI.A and Appendix B mapping of the glued-trees graph to unit masses, unit springs and wall springs at both roots, classical lower bound 2^(Ω(n)) via Childs et al., and the statement that identifying applications is a next step." },
    { title: "Experimental quantum fast hitting on hexagonal graphs (full text)", url: "https://arxiv.org/pdf/1807.06625", publisher: "arXiv 1807.06625, H. Tang, C. Di Franco, Z.-Y. Shi and coauthors; Nature Photonics 12, 754–758 (2018)", note: "Opened 26 December 2026. Full text: hexagonal graphs as a polynomially growing alternative to glued trees, 2n² + 4n sites, depths 2 to 8, up to 160 waveguides, femtosecond-laser writing, about 90% quantum against 6.25% classical hitting efficiency at depth 2, linear optimal hitting time, quadratic speedup. Also opened the arXiv abstract page (v1 17 July 2018, v2 4 December 2018) and the Nature Photonics article page for volume, pages and year." },
    { title: "Quantum fast hitting on glued trees mapped on a photonic chip (full text)", url: "https://arxiv.org/pdf/1907.12539", publisher: "arXiv 1907.12539, Z.-Y. Shi, H. Tang, Z. Feng and coauthors (submitted 29 July 2019)", note: "Opened 26 December 2026. Full text and abstract page: heralded single photons in laser-written waveguides simulating the (2n + 2)-node chain with hopping √B·γ and B·γ in the middle, depth up to 16, branching rate 2 to 5, measured 0.76 at 15.5 mm against 0.82 theory and 0.044 classical for n = 2, B = 2, classical efficiency scaling as B⁻ⁿ." },
    { title: "Multidimensional quantum walks, with application to k-distinctness (full text)", url: "https://arxiv.org/pdf/2208.13492", publisher: "arXiv 2208.13492, S. Jeffery, S. Zur (version dated 31 March 2023)", note: "Opened 26 December 2026. Full text introduction: welded trees solved in O(n) queries and O(n²) time, exponential speedup over the 2^(Ω(n)) classical bound of Childs et al., learning one bit of the EXIT name in O(n) queries and composing with Bernstein–Vazirani; the welded trees application uses alternative neighbourhoods only." },
    { title: "Quantum algorithms and the power of forgetting", url: "https://arxiv.org/abs/2211.12447", publisher: "arXiv 2211.12447, A. M. Childs, M. Coudron, A. S. Gilani (submitted 22 November 2022); ITCS 2023", note: "Opened 26 December 2026. Abstract page: path finding open for twenty years; algorithms that store a connected set of labels including ENTRANCE provably cannot find a path; does not rule out all quantum algorithms; lesson that some algorithms must forget the path; DOI 10.4230/LIPIcs.ITCS.2023.37." },
    { title: "Algorithmic wave-particle duality: pathfinding in welded trees is hard (full text)", url: "https://arxiv.org/pdf/2611.05912", publisher: "arXiv 2611.05912, J. Carolan, A. M. Childs, M. Coudron, A. S. Gilani, D. Miloschewsky, S. Podder (submitted 5 November 2026)", note: "Opened 26 December 2026. Full text and abstract page: quantum query complexity of path finding Θ̃(2^(n/3)); Theorem 1.1 success O(q/2^(n/3) + n·q³/2ⁿ); upper bound O(n·2^(n/3)) via collision finding; single-cycle sampling distribution differing from the 2002 one; statement that classical exit finding and path finding need Θ̃(2^(n/2)) queries; combines two preliminary works." },
    { title: "Exponential speedups for quantum walks in random hierarchical graphs", url: "https://arxiv.org/abs/2307.15062", publisher: "arXiv 2307.15062, S. Balasubramanian, T. Li, A. Harrow (v1 27 July 2023, v2 2 August 2024)", note: "Opened 26 December 2026. Abstract page: extends the welded-tree speedup to hierarchical graphs with supervertices on a d-dimensional lattice, speedups from superpolynomial to exponential depending on dimension and random model, hitting times linked to localisation of zero modes; DOI 10.1007/s00220-025-05370-x." },
  ],
};
