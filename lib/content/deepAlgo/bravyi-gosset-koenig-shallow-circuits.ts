import type { DeepProfile } from "../deepTypes";

export const bravyiGossetKoenigShallowCircuits: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What the 2017 paper proves, lemma by lemma",
      body: [
        "The arXiv full text (version 1, 3 April 2017) sets up the problem for any n-bit quadratic form q(x) = 2·Σ A_αβ x_α x_β + Σ b_α x_α, with arithmetic mod 4, and then specialises to the grid. For an N × N grid the input is one bit A_e per edge and one bit b_v per vertex. The grid has 2N(N − 1) edges and N² vertices, so the input has 3N² − 2N bits; for N = 2, 3 and 10 that is 8, 21 and 280 bits, which we checked by counting.",
        "The results fit together in four pieces. Lemma 1 says the set L_q is a linear subspace on which q is linear and takes only the values 0 and 2. Lemma 2 says the Hadamard–diagonal–Hadamard circuit outputs only solutions, all with equal probability. Theorem 1 turns that into a constant-depth circuit on a grid. Theorem 2 is the classical lower bound, proved with light cones and a GHZ-style argument on rings cut out of the grid.",
      ],
      table: {
        caption: "Main statements of Bravyi, Gosset and König, from the arXiv full text (version 1). Paraphrased; the numbering is the paper’s.",
        headers: ["Statement", "What it says", "Assumption"],
        rows: [
          ["Lemma 1", "L_q = {x : q(x ⊕ y) = q(x) + q(y) for all y} is a subspace; on it q(x) ∈ {0, 2} and q(x) = 2zᵀx for some z", "None"],
          ["Lemma 2", "p(z) = |⟨z|H⊗ⁿ U_q H⊗ⁿ|0ⁿ⟩|² is positive exactly on solutions and uniform over them", "U_q|x⟩ = i^q(x)|x⟩"],
          ["Theorem 1", "For every N ≥ 2 a quantum circuit of depth O(1) solves every size-N instance with certainty", "Noiseless gates, nearest-neighbour on the grid"],
          ["Theorem 2", "A classical probabilistic circuit of fan-in at most K that solves all size-N instances with probability above 7/8 has depth at least (1/8)·log N / log K", "Bounded fan-in; random bits from any input-independent source allowed"],
          ["Status", "The separation does not rely on conjectures about complexity classes", "Holds for a relation problem, not a sampling or decision problem"],
        ],
      },
      after: [
        "Two remarks in the paper matter: the problem is solvable in polynomial time on a classical computer by Gottesman–Knill simulation, and the constant 7/8 is unlikely to be optimal; the authors ask whether it can be replaced by a function of N that tends to zero.",
      ],
    },
    {
      heading: "Why L_q is the kernel of a binary matrix, and why the circuit outputs only answers",
      body: [
        "The paper defines L_q through the condition q(x ⊕ y) = q(x) + q(y). A short calculation turns this into linear algebra over F₂, and it is the step that makes both the quantum circuit and the classical solver easy to understand. For single bits, x ⊕ y = x + y − 2xy. The linear term therefore changes as b(x ⊕ y) = bx + by − 2bxy. The quadratic term carries a factor 2, so modulo 4 only the parity of each product matters, and 2A(x ⊕ y)_v(x ⊕ y)_w = 2A(x_v + y_v)(x_w + y_w).",
        "Subtracting q(x) + q(y) and using −2 ≡ 2 modulo 4 leaves q(x ⊕ y) − q(x) − q(y) = 2·yᵀMx mod 4, where M is the symmetric 0–1 matrix with the edge bits A off the diagonal and the vertex bits b on the diagonal. The left side vanishes for every y exactly when Mx = 0 over F₂. So L_q is the kernel of M, which is why Qiskit’s hidden_linear_function takes a single symmetric matrix with b on its diagonal. We checked L_q = ker M by brute force on 150 random instances of the 2 × 3 grid with no failures.",
        "Lemma 1 then follows in two lines. On L_q the condition says q is additive, so q is a group homomorphism from L_q into the integers mod 4. Taking y = x gives q(0) = 0 = 2q(x), so q(x) is 0 or 2, and q(x)/2 is a linear function over F₂, written zᵀx. The solutions are one particular z plus anything orthogonal to L_q, so there are 2^(n − dim L_q) of them.",
        "For Lemma 2, the amplitude of outcome z is 2^(−n)·Σₓ i^q(x)(−1)^(zᵀx). Grouping the strings x into cosets of L_q, the sum over each coset is a sum of (−1)^((z′)ᵀl) over l in L_q times a common phase, where z′ measures how z differs from a solution; it cancels unless z is a solution. The surviving amplitudes all have modulus 2^((dim L_q − n)/2), so each solution has probability 2^(dim L_q − n). On the same 150 random instances, the computed distribution matched this rule exactly.",
      ],
      bullets: [
        "Gate conventions. CZ multiplies |x⟩ by (−1)^(x_v x_w) = i^(2x_v x_w), and S = diag(1, i) multiplies it by i^(x_v), so the product of the gates is U_q with U_q|x⟩ = i^q(x)|x⟩. This page uses that standard S, as Qiskit does.",
        "The paper notes that its own S gate has −i in place of +i. With S† in place of S, q changes by 2bᵀx mod 4 and every answer shifts by b; on this page’s instance we confirmed that the S† circuit outputs exactly the eight answers each XORed with b.",
        "A fixed instance gives a plain Clifford circuit. In the paper’s model A and b are part of the input, so the gates become CCZ and controlled-S gates driven by input qubits; their decomposition keeps the depth constant.",
      ],
    },
    {
      heading: "Worked example: a five-edge instance on a 2 × 3 grid",
      body: [
        "Computed for this page on 29 December 2026. Number the qubits 0, 1, 2 along the top row and 3, 4, 5 below. Of the seven grid edges we keep five: {0,1}, {1,2}, {3,4}, {0,3} and the middle rung {1,4}; the edges {2,5} and {4,5} are off, which leaves qubit 5 isolated. The vertex bits are b = (1, 1, 1, 0, 1, 0). This instance is chosen to have a three-dimensional L_q with q equal to 2 on half of it, so the answer set is neither everything nor a single string.",
        "Gaussian elimination on M gives a kernel basis of 011100, 111010 and 000001 (bits x₀ to x₅). Their q values are 0, 2 and 0. Each basis vector gives one constraint on the answer: zᵀ(011100) = 0, zᵀ(111010) = 1 and zᵀ(000001) = 0, that is z₁ ⊕ z₂ ⊕ z₃ = 0, z₀ ⊕ z₁ ⊕ z₂ ⊕ z₄ = 1 and z₅ = 0. The isolated qubit 5 sees a Hadamard, nothing, and a Hadamard, so it always reads 0, which is the third constraint seen from the circuit side.",
      ],
      table: {
        caption: "Step-by-step trace of the six-qubit instance, computed with NumPy and Qiskit Statevector on 29 December 2026. Amplitudes are exact up to rounding.",
        headers: ["Step", "Operation", "State after the step", "Numbers"],
        rows: [
          ["0", "Start", "|000000⟩", "1 basis string"],
          ["1", "H on all 6 qubits", "Equal superposition", "64 strings, amplitude 1/8 = 0.125 each"],
          ["2", "CZ on {0,1}, {3,4} | {1,2}, {0,3} | {1,4}", "Sign (−1) on strings with an odd number of set edges", "3 CZ layers for this edge set"],
          ["3", "S on qubits 0, 1, 2, 4", "Each |x⟩ carries i^q(x)", "q = 0, 1, 2, 3 on 16 strings each"],
          ["4", "H on all 6 qubits", "Interference over each coset of L_q", "8 amplitudes of modulus 0.3536, phases ±45° or ±135°; 56 exactly zero"],
          ["5", "Measure", "One of the 8 answers", "Probability 1/8 = 0.125 each"],
          ["Check", "4,000 shots on Qiskit Aer, seed 29", "All outcomes valid", "Counts 465 to 529; 0 invalid"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4: build the instance, list L_q, sample the circuit and test every outcome.",
        lines: [
          "import itertools",
          "import numpy as np",
          "from qiskit import transpile",
          "from qiskit.circuit.library import hidden_linear_function",
          "from qiskit_aer import AerSimulator",
          "# 2 x 3 grid, qubits 0 1 2 / 3 4 5; b sits on the diagonal",
          "M = np.zeros((6, 6), dtype=int)",
          "for i, j in [(0, 1), (1, 2), (3, 4), (0, 3), (1, 4)]:",
          "    M[i, j] = M[j, i] = 1",
          "np.fill_diagonal(M, [1, 1, 1, 0, 1, 0])",
          "def q(x):  # 2·(sum over edges of x_i x_j) + sum of b_i x_i, mod 4",
          "    return int(x @ np.triu(M, 1) @ x * 2 + np.diag(M) @ x) % 4",
          "xs = [np.array(v) for v in itertools.product([0, 1], repeat=6)]",
          "L = [x for x in xs if not (M @ x % 2).any()]          # L_q = ker M over F2",
          "ok = lambda z: all(q(x) == 2 * (z @ x) % 4 for x in L)",
          "qc = hidden_linear_function(M.tolist()); qc.measure_all()",
          "sim = AerSimulator(seed_simulator=29)",
          "counts = sim.run(transpile(qc, sim), shots=4000).result().get_counts()",
          "for k, v in sorted(counts.items(), key=lambda t: t[0][::-1]):",
          "    z = np.array([int(c) for c in k[::-1]])       # z0..z5",
          "    print(k[::-1], v, ok(z))",
          "print(\"dim L =\", int(np.log2(len(L))), \" outcomes:\", len(counts))",
        ],
      },
      after: [
        "Output: 000010 465 True, 001100 487 True, 010100 509 True, 011010 499 True, 100000 518 True, 101110 507 True, 110110 486 True, 111000 529 True, then dim L = 3, outcomes: 8.",
        "Qiskit’s own circuit for this instance has 12 Hadamards, 5 CZ gates and 4 S gates and a reported depth of 7, because it places the CZ gates in input order. Scheduling the CZ gates by hand in the three layers shown in the table gives depth 6 and, by a state-vector comparison, the same output state. On a full N × N grid the CZ part needs four layers whatever N is, which is the source of the constant depth.",
      ],
    },
    {
      heading: "A six-vertex ring: where the 7/8 comes from",
      body: [
        "The lower bound is proved on rings cut out of the grid. On a ring of even length M, the authors choose three vertices u, v and w whose pairwise distances are even, put the input bits b on them and set the ring’s edge bits to 1. Valid answers then satisfy a parity relation among output bits near all three vertices, of the same shape as the GHZ relation i^(b₁+b₂+b₃)·m₁m₂m₃ = 1 that the paper writes down for three qubits. Their Lemma 3 says that if a classical circuit succeeds with probability above 7/8, the light cone of some input bit b_i must contain an output bit at ring distance at least D/2, where D is the smallest distance among u, v and w.",
        "The smallest case fits on the same 2 × 3 grid. Turn on the six perimeter edges and leave the middle rung off, which gives the ring 0–1–2–5–4–3–0. Put u, v and w on qubits 0, 2 and 4, at ring positions 0, 2 and 4, so all pairwise distances are 2. For the four inputs with b_u ⊕ b_v ⊕ b_w = 0, L_q has dimension 2 and 16 of the 64 strings are valid answers; for the four with odd parity, dimension 1 and 32 answers. Qiskit’s circuit for each of the eight inputs (depth 6 or 7 as Qiskit lays it out) puts all its probability on valid answers, which we checked by state-vector simulation.",
        "We then searched every deterministic classical rule in which each output bit depends only on the special input bits within ring distance r of its vertex, a model of nearest-neighbour classical gates, where each layer widens an output’s reach by at most one site. Randomised rules are averages of these and cannot do better on average.",
      ],
      table: {
        caption: "Best classical local rule on this page’s six-vertex ring, found by exhaustive search on 29 December 2026 (262,144 rules at radius 1). Wins are counted over the 8 settings of (b_u, b_v, b_w) and over the 4 even-parity settings.",
        headers: ["Reach r of each output", "Inputs each output can see", "Best wins of 8", "Best wins of 4 even-parity", "Quantum circuit"],
        rows: [
          ["0", "Its own vertex only", "7", "3", "8 of 8"],
          ["1", "Own vertex and neighbours: up to 2 of u, v, w", "7", "4", "8 of 8"],
          ["2", "All three of u, v, w", "8", "4", "8 of 8"],
        ],
      },
      after: [
        "Three readings follow. With no reach at all, the best rule is right on 7 of 8 inputs, which is exactly the paper’s threshold: an average success of at most 7/8 means some input fails with probability at least 1/8. Restricted to even-parity inputs, the no-reach case wins 3 of 4, the same as the classical value of the three-player GHZ game. And once outputs can see all three special inputs, a classical rule wins everything, so the ring only forces a reach of about D.",
        "On a six-vertex ring D is 2, so a depth of one or two classical layers already suffices; nothing here is a quantum advantage, only a picture of the mechanism. In the paper’s grid construction the rings, and the distances between their special vertices, grow with N, so some outputs must see inputs many steps away. A fan-in-K circuit of depth d has light cones of at most K^d bits: 2, 4, 8, 16 and 32 for K = 2 at depths 1 to 5, or 3, 9, 27, 81 and 243 for K = 3. Making K^d grow with N forces d to grow like log N, which is Theorem 2.",
      ],
    },
    {
      heading: "How large the proven gap is at real sizes",
      body: [
        "Theorem 2’s bound, (1/8)·log N / log K, is a ratio of logarithms, so the base does not matter. Because depth is a whole number, the bound says something only once it exceeds 1. The table evaluates it for several grid sizes; all values are our arithmetic from the formula in the paper.",
      ],
      table: {
        caption: "Theorem 2’s classical depth bound for bounded fan-in K, computed for this page. A value at or below 1 rules out nothing beyond depth 1.",
        headers: ["Grid side N", "Qubits n = N²", "Input bits 3N² − 2N", "Bound, K = 2", "Bound, K = 3", "Bound, K = 4"],
        rows: [
          ["3", "9", "21", "0.198", "0.125", "0.099"],
          ["16", "256", "736", "0.500", "0.315", "0.250"],
          ["100", "10,000", "29,800", "0.830", "0.524", "0.415"],
          ["257", "66,049", "197,633", "1.001", "0.631", "0.500"],
          ["1,000", "1,000,000", "2,998,000", "1.246", "0.786", "0.623"],
          ["4,096", "16,777,216", "50,323,456", "1.500", "0.946", "0.750"],
          ["65,536", "4,294,967,296", "12,884,770,816", "2.000", "1.262", "1.000"],
        ],
      },
      after: [
        "For fan-in 2 the bound first rules out depth-1 classical circuits at N = 257, a grid of 66,049 qubits, and first rules out depth 2 just above N = 65,536, more than four billion qubits. For fan-in 4 even a billion-qubit grid gives a bound below 1. These numbers come from the proven constant 1/8, which the authors expect is not tight, but they explain why Google Quantum AI’s 2025 paper says the proven separation needs tens of thousands of qubits and why every experiment so far has compared against smaller, specific classical depths.",
        "The quantum side needs one data qubit per vertex for a hard-wired instance, or at most four per vertex in the paper’s layout, and a fixed number of layers. The gap is between a constant and a logarithm, and it holds only for perfect gates.",
      ],
    },
    {
      heading: "Follow-up theorems: average case, AC⁰ and noise",
      body: [
        "The open questions at the end of the 2017 paper were taken up quickly. The table lists the results opened for this page, with the classical model each one defeats and the price paid.",
      ],
      table: {
        caption: "Results that extend Bravyi, Gosset and König, as stated in the opened arXiv pages and full texts. Bounds are the authors’ statements.",
        headers: ["Paper (first posted)", "What changed", "Classical model ruled out", "Key statement"],
        rows: [
          ["Coudron, Stark, Vidick (Oct 2018)", "Average case; certified randomness", "Devices of sub-logarithmic depth, classical or quantum", "Constant-depth 2D circuit, output checkable in linear time; tolerates small constant error in total variation distance"],
          ["Le Gall (Oct 2018; CCC 2019)", "Average case via an extended-graph construction", "Bounded fan-in classical circuits", "Solving a non-negligible fraction of inputs needs logarithmic depth"],
          ["Bene Watts, Kothari, Schaeffer, Tal (Jun 2019; STOC 2019)", "Unbounded fan-in AND/OR gates", "AC⁰ of depth d and size up to exp(n^(1/(10d)))", "2D HLF success at most exp(−n^α) on a sampleable distribution; parity halving solved by a depth-2 quantum circuit given a cat state"],
          ["Bravyi, Gosset, König, Tomamichel (Apr 2019; Nature Physics 16, 1040–1045, 2020)", "Local stochastic noise", "Bounded fan-in K; polylog fan-in also treated", "1D magic square relation; noisy 3D quantum circuit succeeds with probability above 0.99; classical depth at least log(0.00001n)/(2 log K) at success 9/10 in the 1D noise-free case"],
        ],
      },
      after: [
        "The AC⁰ result answers the first open question of 2017. Bene Watts and co-authors note that their size bound is essentially optimal, since parity itself has depth-d AC⁰ circuits of size exp(n^(1/(d−1))). The constants are asymptotic: taken literally, exp(n^(1/(10d))) at n = 10⁶ and d = 2 is about 7.4 (our arithmetic), so like the 7/8 bound it says little at practical sizes.",
        "The noise result changes the setting more than the others. The relation in the noisy version is built from the magic square game, whose classical winning probability is 8/9; the quantum circuit holds surface-code blocks of m = d² + (d − 1)² physical qubits each (25 qubits at distance 4, 41 at distance 5), and decoding is done afterwards by classical post-processing that the authors fold into the definition of the problem. They give the noise threshold only as roughly 2^(−2^O(D)) and call their bounds rather pessimistic. In the Nature Physics abstract the authors also present a streamlined one-dimensional version that they say may be within reach of current devices.",
      ],
    },
    {
      heading: "Hardware experiments and what each did and did not show",
      body: [
        "Two experiments test the idea directly; the values below are the authors’ reported values.",
        "Daniel, Zhu, Huerta Alderete, Buchemmavari, Green, Nguyen, Thurtell, Zhao, Linke and Miyake (arXiv 2110.04277, version dated 27 July 2022) prepared a six-qubit cyclic cluster state on a chain of ytterbium ions and played two families of games. Their stabilizer-submeasurement games are, in their words, the smallest instance of the 2D hidden linear function game. They base claims on raw, not readout-corrected, values.",
        "Kumar, Rosenberg, Grajales Dau and a large Google Quantum AI team (arXiv 2512.02284, posted December 2025; the arXiv listing gives a Science DOI) ran contextuality tasks on Willow processors: the magic square game, an N-player GHZ game on up to 71 qubits, and 2D hidden linear function instances on up to 105 qubits, averaging 1,000 random instances with 100 shots each per size.",
      ],
      table: {
        caption: "Reported results, from the full texts of arXiv 2110.04277 and arXiv 2512.02284. “Bound” is the classical value the authors compare with.",
        headers: ["Experiment", "Qubits", "Classical bound used", "Reported quantum value (raw)", "Beats a proven shallow-circuit bound?"],
        rows: [
          ["Trapped ions, cubic Boolean function game, all 64 inputs (2022)", "6", "23/32 = 71.875% at depth 0; 100% at depth 1", "80.30(8)%", "Beats depth 0 only; depth-1 bound is trivial"],
          ["Trapped ions, stabilizer game HLF-8 (2022)", "6", "7/8 = 87.5% at depths 0 and 1", "81.35(59)%", "No, below the depth-1 bound"],
          ["Trapped ions, stabilizer game HLF-5 (2022)", "6", "4/5 = 80% at depths 0 and 1", "79.42(25)%", "No, just under; authors call it on the cusp"],
          ["Willow, magic square game (2025)", "A few", "8/9 ≈ 0.889", "0.9830 ± 0.0001 (main text)", "A contextuality test, not a depth bound"],
          ["Willow, N-player GHZ game (2025)", "Up to 71", "1/2 + 1/2^⌈N/2⌉", "Above the classical value at every size, margin narrowing", "Depth not the comparison"],
          ["Willow, 2D HLF (2025)", "9 to 105", "Conjectured log₂(s) layers, s = grid edges plus nodes", "Success above 0.5 up to 105 qubits", "No; the authors state there is no provable lower bound for their sizes"],
        ],
      },
      after: [
        "The magic square figure has a footnote: the Google supplement lists 0.9773 ± 0.0005 for the same variation, and the paper does not explain the difference. For the GHZ game the classical value 1/2 + 1/2^⌈N/2⌉ is within 2 × 10⁻¹¹ of one half at N = 71 (our arithmetic).",
        "Taken together, these runs show that current devices produce the long-range correlations the theorem relies on, on six qubits with trapped ions and on about a hundred qubits on a superconducting chip. They do not show a proven advantage over shallow classical circuits: the trapped-ion test fell short of its depth-1 bound, and the 105-qubit test compared with a classical depth that the authors conjecture rather than prove. The Google authors also note that they target exact solutions rather than the theorem’s 7/8.",
      ],
    },
    {
      heading: "Solving and checking the problem classically",
      body: [
        "An unrestricted classical computer needs no quantum help. The recipe, which is ordinary linear algebra over F₂, is: build M with the edge bits off the diagonal and the vertex bits on it; find a basis of its kernel by Gaussian elimination; evaluate q on each basis vector; and solve the small linear system zᵀxₖ = q(xₖ)/2 for any z. Each step takes O(n³) bit operations or less. On this page’s instance the elimination returns the basis 011100, 111010, 000001 with right-hand sides 0, 1, 0 and the particular answer 100000, which is one of the eight the quantum circuit outputs; every other answer is 100000 plus a vector orthogonal to L_q.",
        "Checking a claimed answer is just as easy: compute a kernel basis and test the same linear equations. This is a real difference from random circuit sampling, where checking samples needs a classical simulation whose cost grows exponentially. It is also why the hidden linear function problem is a fair benchmark only within a depth-limited model. The theorem says that a bounded fan-in classical circuit for it needs depth growing at least like log N, while the quantum circuit gets by with a constant.",
      ],
      bullets: [
        "Classical randomness does not help a shallow classical circuit; Theorem 2 allows random bits from any distribution that does not depend on the input.",
        "The quantum circuit returns a uniformly random answer, a property used by the certified-randomness protocol of Coudron, Stark and Vidick; a deterministic classical solver returns the same answer every time.",
      ],
    },
    {
      heading: "Open questions and how to read shallow-circuit advantage claims",
      body: [
        "AC⁰ circuits are now ruled out, and average-case and noise-tolerant versions exist; other 2017 questions remain open. The paper asks whether 7/8 can be lowered to a vanishing function of N for its own problem, and whether a separation can be proved for sampling tasks. The noise-tolerant construction needs a threshold with no stated value and a 3D layout, and no experiment found here has run it. Google Quantum AI’s paper states that its 105-qubit comparison rests on a conjectured classical depth, so a demonstration that beats a proven shallow-circuit bound with raw data has not been reported in the sources opened for this page.",
      ],
      bullets: [
        "Ask which classical model is being beaten. A result against depth-limited circuits with bounded fan-in, or AC⁰, is not a result against a laptop, which solves this problem in polynomial time.",
        "Ask whether the classical bound is proven or conjectured. Daniel and co-authors compared with proven depth-0 and depth-1 values; the 2025 Willow runs compared with a conjectured depth.",
        "Ask whether the numbers are raw. In a shot-by-shot game, readout correction changes what the device actually produced; the trapped-ion team based its claims on raw values for that reason.",
        "Check the size against the proven bound. With fan-in 2, Theorem 2 rules out depth-1 classical circuits only from 66,049 qubits; below that, any claim of beating it must use a sharper, problem-specific bound and should say which.",
        "Check whether the instances are worst case or random. The original theorem is about worst-case inputs; the Bene Watts and Le Gall results are about inputs drawn from a distribution.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum advantage with shallow circuits (full text, version 1)",
      url: "https://arxiv.org/pdf/1704.00690",
      publisher: "arXiv:1704.00690 (S. Bravyi, D. Gosset, R. König, 3 April 2017); DOI 10.1126/science.aar3106",
      note: "Opened 29 December 2026. Full text: definition of q(x) mod 4 and L_q, Lemma 1 and Lemma 2, Theorem 1 (constant depth) and Theorem 2 (depth at least (1/8)·log N / log K at success above 7/8), the 3N² − 2N input bits, the light-cone bound K^d, Lemma 3 on rings, the S = diag(1, −i) remark, the Gottesman–Knill remark and the open problems.",
    },
    {
      title: "Quantum advantage with shallow circuits (news release)",
      url: "https://uwaterloo.ca/institute-for-quantum-computing/news/quantum-advantage-shallow-circuits",
      publisher: "Institute for Quantum Computing, University of Waterloo, 18 October 2018",
      note: "Opened 29 December 2026. Checked the publication in Science (volume 362, issue 6412, page 308, DOI 10.1126/science.aar3106), the authors’ affiliations (IBM, Waterloo, Technical University of Munich) and that the work is theoretical with no hardware run.",
    },
    {
      title: "Quantum advantage with noisy shallow circuits in 3D (full text, version 1)",
      url: "https://arxiv.org/pdf/1904.01502",
      publisher: "arXiv:1904.01502 (S. Bravyi, D. Gosset, R. König, M. Tomamichel, April 2019)",
      note: "Opened 29 December 2026. Full text: local stochastic noise model, threshold of roughly 2^(−2^O(D)), the 1D magic square relation and its depth-4 controlled-Clifford circuit, success above 0.99 under noise, classical depth bound log(0.00001n)/(2 log K) at success 9/10, surface-code blocks of d² + (d − 1)² qubits and classical post-processing.",
    },
    {
      title: "Quantum advantage with noisy shallow circuits",
      url: "https://www.nature.com/articles/s41567-020-0948-z",
      publisher: "Nature Physics 16, 1040–1045 (2020)",
      note: "Opened 29 December 2026. Journal page: volume and pages, the claim that the separation survives noise for geometrically local gates in three dimensions, and the streamlined one-dimensional version the authors say may suit current devices.",
    },
    {
      title: "Exponential separation between shallow quantum circuits and unbounded fan-in shallow classical circuits (full text)",
      url: "https://arxiv.org/pdf/1906.08890",
      publisher: "arXiv:1906.08890 (A. Bene Watts, R. Kothari, L. Schaeffer, A. Tal, June 2019)",
      note: "Opened 29 December 2026. Full text: the parity halving problem and its depth-2 circuit from a cat state, Theorem 1 that 2D HLF is not in AC⁰ of depth d and size exp(n^(1/(10d))) with success at most exp(−n^α) on a sampleable distribution, the optimality remark about parity, and the comparison with Bravyi, Gosset and König.",
    },
    {
      title: "Average-Case Quantum Advantage with Shallow Circuits",
      url: "https://arxiv.org/abs/1810.12792",
      publisher: "arXiv:1810.12792 (F. Le Gall, October 2018); DOI 10.4230/LIPIcs.CCC.2019.21",
      note: "Opened 29 December 2026. Abstract page: average-case extension, logarithmic classical depth needed to solve a non-negligible fraction of inputs, the extended-graph technique, and the note that Coudron–Stark–Vidick and Bene Watts–Kothari–Schaeffer–Tal (STOC 2019) found similar results independently.",
    },
    {
      title: "Trading locality for time: certifiable randomness from low-depth circuits",
      url: "https://www.arxiv.org/abs/1810.04233",
      publisher: "arXiv:1810.04233 (M. Coudron, J. Stark, T. Vidick, October 2018, revised January 2019)",
      note: "Opened 29 December 2026. Abstract page: single-device randomness expansion from a constant-depth 2D circuit, linear-time classical checking, the assumption that the device has sub-logarithmic depth, tolerance of small constant error in total variation distance, and the stated basis in Bravyi and co-authors’ result.",
    },
    {
      title: "Quantum computational advantage attested by nonlocal games with the cyclic cluster state (full text)",
      url: "https://arxiv.org/pdf/2110.04277",
      publisher: "arXiv:2110.04277 (A. K. Daniel, Y. Zhu, C. Huerta Alderete, V. Buchemmavari, A. M. Green, N. H. Nguyen, T. G. Thurtell, A. Zhao, N. M. Linke, A. Miyake; version dated 27 July 2022)",
      note: "Opened 29 December 2026. Full text: six-qubit cyclic cluster state on ytterbium ions, the cubic Boolean function and stabilizer games, classical bounds 23/32, 37/55, 7/8 and 4/5 at depth 0 and 1, raw results 80.30(8)%, 79.51(9)%, 81.35(59)% and 79.42(25)%, and the authors’ reasons for using raw data.",
    },
    {
      title: "Quantum-Classical Separation in Bounded-Resource Tasks Arising from Measurement Contextuality (full text)",
      url: "https://arxiv.org/pdf/2512.02284",
      publisher: "arXiv:2512.02284 (S. Kumar, E. Rosenberg, A. Grajales Dau and co-authors, Google Quantum AI, December 2025); DOI 10.1126/science.aec3042",
      note: "Opened 29 December 2026. Full text and listing page: 2D HLF on 9 to 105 qubits with 1,000 instances × 100 shots, success above 0.5, conjectured classical depth log₂(s) and no provable bound, the statement that the proven separation needs tens of thousands of qubits, the GHZ game on up to 71 qubits with classical value 1/2 + 1/2^⌈N/2⌉, and magic square 0.9830 ± 0.0001 against 8/9.",
    },
    {
      title: "HiddenLinearFunction (Qiskit API documentation)",
      url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.circuit.library.HiddenLinearFunction",
      publisher: "IBM Quantum documentation",
      note: "Opened 29 December 2026. Checked the problem statement used by Qiskit (quadratic form restricted to the kernel of a symmetric adjacency matrix), the error raised for non-symmetric input, the reference to arXiv:1704.00690, and the deprecation of the class from Qiskit 2.1 in favour of hidden_linear_function.",
    },
  ],
};
