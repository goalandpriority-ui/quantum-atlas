import type { DeepProfile } from "../deepTypes";

export const decodedQuantumInterferometry: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The DQI identity: why a decoder appears inside an optimizer",
      body: [
        "Jordan and co-authors state DQI for a family they call max-LINSAT. There are m constraints on a vector x of n values from the field F_p. Constraint i is a row bᵢ of an m × n matrix B and a function fᵢ that returns +1 when bᵢ·x lands in an allowed set of size r and −1 otherwise. The objective is f(x) = Σᵢ fᵢ(x), so in the binary case the number of satisfied constraints is s(x) = (m + f(x))/2. Max-XORSAT is p = 2 and r = 1, with fᵢ(x) = (−1)^(vᵢ + bᵢ·x).",
        "The target is the state |P(f)⟩ ∝ Σₓ P(f(x))|x⟩ for a polynomial P of degree ℓ. Any such P can be rewritten as a combination of the elementary symmetric polynomials e₀, e₁, …, e_ℓ of the m signals fᵢ, where e_k is the sum of all products of k distinct signals. For p = 2 every product of k signals is a single Fourier character: the product over a set S of rows equals (−1)^(v·y) (−1)^((Bᵀy)·x), where y is the m-bit indicator of S. So e_k(x) is a sum over all weight-k patterns y, and its Hadamard transform puts amplitude on the strings Bᵀy, the syndromes of y.",
        "That gives the identity the method rests on: |P(f)⟩ is, up to normalization, the n-qubit Hadamard transform of Σₖ wₖ C(m, k)^(−1/2) Σ over |y| = k of (−1)^(v·y)|Bᵀy⟩. The weights wₖ encode P. The state on the right is easy to describe, but a circuit naturally produces it entangled with y, as Σ (…)|y⟩|Bᵀy⟩. The two registers must be disentangled, and the only way to clear |y⟩ is to compute y from Bᵀy. That is syndrome decoding for the code C⊥ = {d : Bᵀd = 0}.",
        "Two distinct patterns of weight at most ℓ share a syndrome exactly when their difference is a nonzero codeword of weight at most 2ℓ. So the map from patterns to syndromes is one-to-one when the minimum distance d⊥ of C⊥ exceeds 2ℓ. Jordan and co-authors prove their exact performance formula under the slightly stronger condition 2ℓ + 1 < d⊥, and they show that a decoder which fails on a fraction ε of random weight-ℓ patterns can still be used, with the postselection step succeeding with probability at least 1 − ε.",
      ],
    },
    {
      heading: "Choosing the weights: a tridiagonal eigenproblem",
      body: [
        "For max-XORSAT under the distance condition, the expected number of satisfied constraints of the measured x is m/2 + ½ wᵀAw, where w = (w₀, …, w_ℓ) is a unit vector and A is the (ℓ + 1) × (ℓ + 1) matrix with zero diagonal and off-diagonal entries aₖ = √(k(m − k + 1)) for k = 1, …, ℓ. The best choice of w is the top eigenvector of A, and the best expected score is m/2 + λ_max/2. This page derived that binary-case expression and checked it against a full statevector at m = 8 (next section); the paper treats general r and p.",
        "As m grows with ℓ/m fixed, λ_max/m tends to 2√((ℓ/m)(1 − ℓ/m)), which gives the semicircle law ⟨s⟩/m → ½ + √((ℓ/m)(1 − ℓ/m)). For general r and p the paper’s Theorem 4.1 gives (√((ℓ/m)(1 − r/p)) + √((r/p)(1 − ℓ/m)))², or 1 when r/p > 1 − ℓ/m. The table shows how slowly the finite value approaches the limit, which matters whenever someone quotes the semicircle value for a small instance.",
      ],
      table: {
        caption: "Expected satisfied fraction for max-XORSAT: exact finite value (top eigenvalue of A) against the semicircle limit. QuantumAtlas calculation with NumPy and SciPy, 29 December 2026; assumes a decoder that corrects ℓ errors and 2ℓ + 1 < d⊥.",
        headers: ["m", "ℓ", "ℓ/m", "Exact ⟨s⟩/m", "Semicircle limit"],
        rows: [
          ["8", "1", "0.125", "0.6768", "0.8307"],
          ["80", "10", "0.125", "0.7765", "0.8307"],
          ["800", "100", "0.125", "0.8167", "0.8307"],
          ["8,000", "1,000", "0.125", "0.8275", "0.8307"],
          ["800", "200", "0.25", "0.9229", "0.9330"],
          ["800", "400", "0.5", "0.9988", "1.0000"],
        ],
      },
      after: [
        "Even at m = 8,000 the exact value sits 0.003 below the limit. The other lesson of the table is that ℓ/m, the fraction of errors the decoder can remove, is the only lever: once the distance condition holds, the score depends on neither n nor the right-hand side v.",
      ],
    },
    {
      heading: "Tracing one run: eight parity checks on four bits",
      body: [
        "The instance is the one in the worked example above: n = 4 bits, m = 8 constraints, constraint a (a = 000 to 111) has row bₐ = (1, a₂, a₁, a₀), and the right-hand side is 1 for a = 110 and a = 111 and 0 otherwise. C⊥ is the [8, 4, 4] extended Hamming code (computed: 14 codewords of weight 4, one of weight 8, and the zero word). With d⊥ = 4 the paper’s condition allows ℓ = 1, so the weights are w₀ = w₁ = 1/√2. The table follows the state through the circuit; amplitudes are exact.",
      ],
      table: {
        caption: "Register-by-register trace of DQI with ℓ = 1 on this page’s instance. Hand derivation checked by NumPy statevector, 29 December 2026.",
        headers: ["Step", "State after the step", "Amplitudes"],
        rows: [
          ["1. Weight register", "(|0⟩ + |1⟩)/√2", "0.7071 each"],
          ["2. Dicke state on 8 error qubits", "|0⟩|00000000⟩/√2 + |1⟩ Σₐ|eₐ⟩/4", "0.7071 for y = 0; 0.25 for each of the 8 single-error patterns"],
          ["3. Uncompute weight", "weight register returns to |0⟩ (weight read from y)", "unchanged"],
          ["4. Phase (−1)^(v·y)", "Z on error qubits 110 and 111", "−0.25 on e₁₁₀ and e₁₁₁; others unchanged"],
          ["5. Syndrome Bᵀy", "y = 0 gives 0000; eₐ gives 1a₂a₁a₀", "8 distinct syndromes 1000 to 1111, plus 0000"],
          ["6. Decode and erase y", "lookup: 0000 means no error, 1abc means an error on constraint abc", "error register all zeros with probability 1"],
          ["7. Hadamard on 4 syndrome qubits", "amplitude of x = (1 + (2s − 8)/√8)/(4√2)", "0.4268 for s = 6; 0.1768 for s = 4; −0.0732 for s = 2"],
          ["8. Measure", "probability (1 + (2s − 8)/√8)²/32", "0.1821, 0.03125 and 0.0054 per assignment"],
        ],
      },
      after: [
        "Four assignments score 6, eight score 4 and four score 2, so a run returns score 6 with probability 4 × 0.1821 = 0.7286, score 4 with 8 × 0.03125 = 0.25 and score 2 with 4 × 0.0054 = 0.0214. A uniformly random assignment gives 0.25, 0.5 and 0.25. The negative amplitude on the worst assignments is the interference at work: the degree-1 polynomial 1 + (2s − 8)/√8 crosses zero between s = 2 and s = 4, so bad answers are suppressed rather than merely not boosted.",
        "Two further numbers from the same script show what the theory does and does not promise. Over all 256 right-hand sides the optimum varies (8 for 16 choices of v, 7 for 128, 6 for 112) while the DQI mean stays at 5.414 every time, so the gap to the optimum depends on the instance even though the score does not. And if ℓ = 2 were attempted, the 28 weight-2 patterns collapse onto only 7 syndromes, 4 patterns each. The ideal degree-2 state would have mean 5.975, but a minimum-weight decoder passes postselection with probability 0.7614 and the kept runs average 5.400, slightly worse than ℓ = 1.",
      ],
      code: {
        caption: "The ℓ = 1 circuit written as amplitude arithmetic on the syndrome register. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3. Output: norm 1.0; P(x) = 0.1821 for x = 0000, 0010, 0100 and 1110; ⟨s⟩ DQI = 5.4142 against formula 5.4142; P(optimum) = 0.7286 against random 0.25.",
        lines: [
          "import numpy as np, itertools",
          "m, n = 8, 4",
          "B = np.array([[1, a >> 2 & 1, a >> 1 & 1, a & 1] for a in range(8)])",
          "v = np.array([0, 0, 0, 0, 0, 0, 1, 1])",
          "X = np.array(list(itertools.product([0, 1], repeat=n)))",
          "s = ((X @ B.T) % 2 == v).sum(1)              # satisfied constraints per x",
          "w0 = w1 = 1 / np.sqrt(2)                      # top eigenvector of [[0, √8], [√8, 0]]",
          "syn = {(0,) * n: w0}                          # weight-0 error: syndrome 0000",
          "for i in range(m):                            # weight-1 errors: syndrome = row i",
          "    syn[tuple(B[i])] = w1 / np.sqrt(m) * (-1) ** v[i]",
          "amp = np.array([sum(a * (-1) ** (np.array(k) @ x) for k, a in syn.items())",
          "                for x in X]) / np.sqrt(2 ** n)  # Hadamard on syndrome register",
          "p = amp ** 2",
          "print(\"norm\", round(p.sum(), 12))",
          "print(\"satisfied s:\", s)",
          "print(\"P(x):\", np.round(p, 4))",
          "print(\"<s> DQI =\", round(p @ s, 4), \" formula m/2 + √8/2 =\", round(4 + np.sqrt(8) / 2, 4))",
          "print(\"P(optimum) =\", round(p[s == s.max()].sum(), 4), \" random =\", (s == s.max()).mean())",
        ],
      },
    },
    {
      heading: "Optimal polynomial intersection: where Reed–Solomon codes do the work",
      body: [
        "In OPI the rows of B are (1, y, y², …, y^(n−1)) for the p − 1 nonzero field elements y, so bᵧ·x is the value at y of the polynomial whose coefficients are x. The code C⊥ is then a generalized Reed–Solomon code of length p − 1 and distance n + 1; this page confirmed that distance by exhaustive search for (p, n) = (7, 2), (7, 3), (11, 3) and (11, 4). Reed–Solomon codes can be decoded in polynomial time up to half their distance, so about n/2 errors out of about p constraints can be removed, and ℓ/m ≈ n/(2p). Sparse codes offer no comparably large decodable fraction with a guarantee.",
        "With half-size target sets (r/p = ½), substituting ℓ/m = R/2 with R = n/p into the general semicircle formula simplifies to (1 + √(R(2 − R)))/2. Prange’s algorithm, which the paper treats as the best polynomial-time classical method in this regime, is an information-set method: it satisfies n constraints exactly and half of the rest on average, giving (1 + R)/2 (this description reproduces both Prange values the paper reports). The same two expressions appear as α_Q(R) and α_C(R) in the October 2026 paper by Kramer and co-authors.",
      ],
      table: {
        caption: "OPI with r/p = ½: DQI’s asymptotic satisfied fraction against Prange’s algorithm. Formulas from Jordan and co-authors (2024) and Kramer and co-authors (2026); values computed for this page, 29 December 2026.",
        headers: ["n/p", "Decodable ℓ/m", "DQI fraction", "Prange fraction", "Gap"],
        rows: [
          ["0.05", "0.025", "0.6561", "0.5250", "0.1311"],
          ["0.10", "0.05", "0.7179", "0.5500", "0.1679"],
          ["0.20", "0.10", "0.8000", "0.6000", "0.2000"],
          ["0.30", "0.15", "0.8571", "0.6500", "0.2071"],
          ["0.40", "0.20", "0.9000", "0.7000", "0.2000"],
          ["0.50", "0.25", "0.9330", "0.7500", "0.1830"],
        ],
      },
      after: [
        "Setting the derivative of the gap (√(R(2 − R)) − R)/2 to zero gives R = 1 − 1/√2 ≈ 0.293, where the gap peaks at (√2 − 1)/2 ≈ 0.2071, checked numerically. The rows at n/p = 0.1 and 0.5 reproduce the paper’s 0.7179 against 0.55 and 0.933 against 0.75. The claimed advantage is the statement that no known classical algorithm closes this gap at these parameters. The paper reports trying algebraic attacks based on list recovery, lattice heuristics and local search, and says that no result directly shows OPI to be classically intractable.",
      ],
    },
    {
      heading: "From 10⁸ Toffolis to 5.72 million: the resource estimates",
      body: [
        "The 2024 paper’s introduction gives a first cost: at p = 521, the dominant decoder step (finding the shortest linear feedback shift register inside Berlekamp–Massey) takes about 1 × 10⁸ logical Toffoli gates and 9 × 10³ logical qubits, by the authors’ estimate. The October 2025 paper by Khattar, Shutty, Gidney, Zalcman, Yosri, Maslov, Babbush and Jordan rebuilt the circuit over the binary field GF(2¹²), with m = 4,095 constraints and n = 70, and reports about 5.72 million Toffoli gates per shot and 1,885 logical qubits for instances that they say need more than 10²³ classical trials. The two instances differ, so the ratio of the two counts is not a like-for-like improvement.",
        "On scaling, Khattar and co-authors write in their first version that OPI needs Õ(N) quantum gates against 2^N classical cost for their instances, compared with Õ(N²) for elliptic-curve discrete logarithms and Õ(N⁶) for factoring at the same classical hardness, and that the decoder reaches the minimum of 2nb qubits at leading order (1,680 for n = 70 and b = 12). Their comparison with RSA-2048 changed between versions: the first version says roughly 1,000 times fewer Toffolis, the current abstract roughly 100 times fewer gates. This page uses the current figure.",
      ],
      table: {
        caption: "Published DQI cost estimates and complexity results for OPI. All are the authors’ estimates for error-corrected machines, not measurements.",
        headers: ["Source", "Instance or regime", "Quantum cost reported", "Notes"],
        rows: [
          ["Jordan et al., 2024 (introduction)", "p = 521", "about 1 × 10⁸ logical Toffolis, 9 × 10³ logical qubits", "decoder’s shift-register step only"],
          ["Khattar et al., 2025 (current abstract)", "GF(2¹²), m = 4,095, n = 70", "5.72 million Toffolis per shot, 1,885 logical qubits", "instances put above 10²³ classical trials"],
          ["Khattar et al., 2025 (first version)", "same", "about 800,000 physical qubits, about 11 hours", "0.1% gate error, 1 µs surface-code cycle, 10 µs reaction time assumed"],
          ["Rosmanis, 2026", "degree ⌊p/10⌋, r ≈ p/2", "O(p polylog p) time with quantum RAM; O(p² polylog p) gates without", "same 0.7179 expected fraction"],
        ],
      },
      after: [
        "Rosmanis replaces the original pipeline’s Õ(p³) Gaussian elimination and quadratic Dicke-state preparation with a syndrome computation by number-theoretic transform, a product-state preparation and a decoder built on the fast extended Euclidean algorithm. These are asymptotic results; the 5.72 million figure remains the only concrete gate count for a size its authors call classically hard.",
      ],
    },
    {
      heading: "The 50,000-constraint max-XORSAT test and its classical rivals",
      body: [
        "To probe sparse problems, Jordan and co-authors built a random max-XORSAT instance with 31,216 variables and 50,000 constraints, each constraint containing 53.973 variables on average and each variable appearing in 86.451 constraints on average. Both averages give about 2.70 million variable–constraint incidences, a consistency check done for this page. The authors report reaching these averages by tuning the instance’s degree distribution. The DQI figure is their predicted value, listed as at least 0.831, obtained with a classical run of the belief-propagation decoder that takes about 8 seconds on one core; no quantum computer was involved.",
      ],
      table: {
        caption: "Satisfied fraction on the paper’s 50,000-constraint instance, as reported in Table 1 of Jordan and co-authors (arXiv full text, version 5).",
        headers: ["Method", "Satisfied fraction", "Reported cost"],
        rows: [
          ["DQI with belief propagation (predicted)", "at least 0.831", "decoding about 8 s on one core"],
          ["Simulated annealing, short run", "0.764", "8 s on one core"],
          ["Simulated annealing, long run", "0.832", "73 hours on 5 cores"],
          ["Tailored classical heuristic", "0.880", "about 7 minutes on one core"],
          ["Prange’s algorithm", "0.812", "polynomial time"],
          ["Greedy", "0.666", "not given in this table"],
          ["AdvRand", "0.554", "not given in this table"],
        ],
      },
      after: [
        "Prange’s value follows from the instance size: satisfy n = 31,216 constraints exactly and half of the other 18,784 on average, giving (31,216 + 9,392)/50,000 = 0.812. The instance therefore shows DQI ahead of general-purpose annealing at equal time and behind a solver written for the instance. Google’s November 2025 blog post states the consequence plainly: the team has no max-k-XORSAT example that DQI solves and classical computers cannot.",
      ],
    },
    {
      heading: "Counterpoints from other groups, 2025–2026",
      body: [
        "Within a year of the preprint, several groups tested which parts of the claim survive. Their results narrow the target rather than refute the OPI claim, and they differ in strength: some are theorems, one is a conditional argument.",
      ],
      table: {
        caption: "Follow-up results on DQI, from the papers’ abstracts and full texts opened for this page.",
        headers: ["Paper", "Setting", "Result", "Kind of result"],
        rows: [
          ["Parekh (Sandia), September 2025", "max-Cut", "A cut of (½ + ε)m forces girth linear in m; such graphs have m − n + 1 constant and are solved exactly in classical polynomial time", "theorem"],
          ["Anschuetz, Gamarnik, Lu, September 2025", "random sparse local problems", "With decoders meeting known threshold bounds, DQI is blocked at a spin-glass transition (onset of the overlap gap property); approximate message passing beats DQI on some distributions", "conditional argument plus a proof for message passing"],
          ["Marwaha, Fefferman, Gheorghiu, Havlicek, September 2025", "sampling DQI’s output", "DQI sampling is in BPP^NP with multiplicative error; DQI realizes a 1990 linear-programming bound on covering radius", "theorem"],
          ["Kramer, Gil-Fuster, Jones, Eisert, Schreiber, October 2026", "folded OPI with membership oracles", "Beating (1 + R)/2 by a constant needs superpolynomially many classical queries; DQI reaches (1 + √(R(2 − R)))/2, about 0.857 at R = 0.3", "unconditional query separation"],
        ],
      },
      after: [
        "Marwaha and co-authors also say what their result does not do: placing the sampling problem low in the polynomial hierarchy weakens supremacy-style arguments but says nothing about whether the optimization task is classically hard. Kramer and co-authors likewise state that their oracle separation does not establish hardness for ordinary OPI under standard assumptions. Marwaha and co-authors add a physical reading, DQI as preparing low-energy states of a quantum harmonic oscillator, which they suggest as a route to generalizations.",
      ],
    },
    {
      heading: "The December 2026 hardware run and what it could not test",
      body: [
        "On 23 December 2026 Zhu, Ljubas, Tian, Jiang, Byrnes and Huang posted the first experimental DQI report (arXiv 2612.39102). Their abstract describes a two-variable, three-clause max-XORSAT problem and reports that the optimal configuration had the highest output probability for every instance tested, with high statistical confidence. The abstract gives no device name, qubit count or probability values, so this page reports none.",
        "At that size the decoder is a lookup over a handful of syndromes, every assignment can be listed by hand, and brute force solves the problem instantly. The run tests whether a device can carry out the Dicke preparation, phase, syndrome, uncompute and Hadamard stages coherently. It cannot test any speedup, and it does not involve Reed–Solomon decoding, the part on which the OPI claim depends. This page’s eight-constraint example needs 13 qubits before decoder workspace, already larger than a three-clause case, and it is still classically trivial.",
      ],
    },
    {
      heading: "Open questions and how to read DQI headlines",
      body: [
        "The open problems are concrete. Is there a classical algorithm for OPI that beats Prange’s (1 + R)/2 near R = 0.3 in the standard model? Can decoders that go beyond half the distance, such as list decoders, be made reversible and cheap enough to raise ℓ/m? Are there structured sparse instances, between random LDPC codes and Reed–Solomon codes, where belief-propagation DQI keeps a lead? And how does the 5.72 million Toffoli circuit behave once realistic logical error rates are included?",
      ],
      bullets: [
        "Check the problem. A claim about OPI does not transfer to max-Cut, scheduling or portfolio problems; for max-Cut, Parekh’s theorem rules it out.",
        "Check the comparison. “Faster than known classical algorithms” is not a proof of classical hardness, and an oracle separation is not a standard-model one.",
        "Check the qubits. 1,885 is a logical-qubit count; the first version of Khattar and co-authors put the physical count near 800,000 under stated assumptions.",
        "Check the scale of any experiment. Three clauses on two variables demonstrates circuit stages, not advantage.",
        "Check whether a score is asymptotic. The semicircle value overstates small instances: 0.831 against an exact 0.677 at m = 8 and ℓ = 1.",
      ],
    },
  ],
  refs: [
    { title: "Optimization by Decoded Quantum Interferometry (arXiv full text, version 5)", url: "https://arxiv.org/html/2408.08292v5", publisher: "arXiv (Jordan, Shutty, Wootters, Zalcman, Schmidhuber, King, Isakov, Khattar, Babbush)", note: "Opened 29 December 2026. Full text: Theorem 4.1 semicircle law with condition 2ℓ + 1 < d⊥ and the r/p formula; OPI fractions 0.7179 against Prange 0.55 and 0.933 against 0.75; Table 1 of the 50,000-constraint instance (31,216 variables, 0.831, 0.764, 0.832 after 73 h on 5 cores, 0.880, 0.812, 0.666, 0.554); p = 521 estimate of 1 × 10⁸ Toffolis and 9 × 10³ qubits; O(ℓm) Dicke preparation; postselection bound 1 − ε; statement that no result shows OPI classically intractable; syndrome decoding NP-hard in general." },
    { title: "A new quantum toolkit for optimization", url: "https://research.google/blog/a-new-quantum-toolkit-for-optimization/", publisher: "Google Research blog (Stephen Jordan and Noah Shutty)", note: "Opened 29 December 2026. Dated 13 November 2025; links the Nature paper; describes OPI as the team’s best result, with a few million quantum operations against over 10²³ classical operations; states that no max-k-XORSAT example is known that DQI solves and classical methods cannot." },
    { title: "Verifiable Quantum Advantage via Optimized DQI Circuits (abstract page)", url: "https://arxiv.org/abs/2510.10967", publisher: "arXiv (Khattar, Shutty, Gidney, Zalcman, Yosri, Maslov, Babbush, Jordan)", note: "Opened 29 December 2026. Submitted 14 October 2025, current version dated 20 November 2026; abstract gives about 5.72 million Toffoli gates per shot, 1,885 logical qubits, more than 10²³ classical trials and roughly 100 times fewer gates than factoring RSA-2048." },
    { title: "Verifiable Quantum Advantage via Optimized DQI Circuits (first version, full text)", url: "https://arxiv.org/html/2510.10967v1", publisher: "arXiv (Khattar and co-authors, Google Quantum AI)", note: "Opened 29 December 2026. Full text of version 1: instance m = 4,095, n = 70, b = 12 over GF(2¹²); 2nb-qubit leading-order space; Õ(N) gates against 2^N classical cost, with Õ(N²) for elliptic curves and Õ(N⁶) for factoring; about 800,000 physical qubits and 11 hours at 0.1% error, 1 µs cycle and 10 µs reaction time; that version’s 1,000-times RSA comparison." },
    { title: "A nearly linear-time Decoded Quantum Interferometry algorithm for the Optimal Polynomial Intersection problem", url: "https://arxiv.org/html/2601.15171v1", publisher: "arXiv (Ansis Rosmanis, Quantinuum)", note: "Opened 29 December 2026. Full text: Theorem 1.1, O(p polylog p) time with quantum RAM and O(p² polylog p) gates without; degree ⌊p/10⌋ achieving (1/2 + √19/20)p; fast extended Euclidean decoder; earlier pipeline’s Õ(p³) Gaussian elimination; Khattar et al. noted as concurrent nearly linear work." },
    { title: "No Quantum Advantage in Decoded Quantum Interferometry for MaxCut", url: "https://arxiv.org/html/2509.19966v2", publisher: "arXiv (Ojas Parekh, Sandia National Laboratories)", note: "Opened 29 December 2026. Full text, version 2: Theorem 2 (a (1/2 + ε)m cut forces girth linear in m) and Theorem 3 (then m − n + 1 is constant and max-Cut is solved exactly by classical algorithms)." },
    { title: "Spin Glass Transitions Obstruct Decoded Quantum Interferometry", url: "https://arxiv.org/abs/2509.14509v1", publisher: "arXiv (Anschuetz, Gamarnik, Lu)", note: "Opened 29 December 2026. Abstract: submitted 18 September 2025; spin-glass and overlap-gap barrier assuming decoding-threshold bounds that current decoders satisfy; approximate message passing proven to beat DQI on some distributions." },
    { title: "On the Complexity of Decoded Quantum Interferometry", url: "https://arxiv.org/html/2509.14443v1", publisher: "arXiv (Marwaha, Fefferman, Gheorghiu, Havlicek)", note: "Opened 29 December 2026. Full text: simulation of DQI sampling in BPP^NP with multiplicative error; Section 4 on a 1990 linear-programming bound and its match to the semicircle law; harmonic-oscillator view; no claim about hardness of the optimization task." },
    { title: "A provable quantum advantage for approximate optimization via decoded quantum interferometry", url: "https://arxiv.org/pdf/2610.02145", publisher: "arXiv (Kramer, Gil-Fuster, Jones, Eisert, Schreiber)", note: "Opened 29 December 2026. Full text (PDF): folded OPI with block-membership oracles; α_C(R) = (1 + R)/2 and α_Q(R) = (1 + √(R(2 − R)))/2, 0.65 against about 0.857 at R = 0.3; superpolynomial classical query lower bound; statement that it does not establish hardness for ordinary OPI." },
    { title: "Experimental Demonstration of Quantum Optimization by Decoded Quantum Interferometry", url: "https://arxiv.org/abs/2612.39102", publisher: "arXiv (Zhu, Ljubas, Tian, Jiang, Byrnes, Huang)", note: "Opened 29 December 2026. Abstract: submitted 23 December 2026; two-variable, three-clause max-XORSAT; optimal configuration has the highest output probability for all instances; no device, qubit count or numerical probabilities given in the abstract." },
  ],
};
