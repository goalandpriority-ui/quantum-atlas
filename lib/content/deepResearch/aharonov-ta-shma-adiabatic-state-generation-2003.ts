import type { DeepProfile } from "../deepTypes";

export const aharonovTaShmaAdiabaticStateGeneration2003Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Three theorems, two lemmas and what each one assumes",
      body: [
        "The paper’s results are easy to merge in memory, but they rest on different assumptions and do different jobs. Theorem 1 is a reduction in complexity theory. Theorem 2 is an equivalence between two ways of making states. Theorem 3 is a construction. Lemma 1 and Lemma 2 are the tools that make Theorems 2 and 3 work, and Lemma 1 is the one most later papers cite.",
        "All of them use the word “efficient” in the complexity theorist’s sense: polynomial in the number of qubits n, the time t and the inverse accuracy. None comes with explicit constants, and the paper never estimates gate counts for a concrete instance. The table restates each result in plain words, from the arXiv full text.",
      ],
      table: {
        caption: "The paper’s main statements, paraphrased from arXiv:quant-ph/0301023 (full text opened 29 December 2026).",
        headers: ["Result", "Assumes", "Concludes"],
        rows: [
          ["Theorem 1", "A language in SZK", "It reduces to Circuit Quantum Sampling: preparing |C⟩ = Σ √D_C(z)|z⟩ for given classical circuits C"],
          ["Lemma 1 (sparse Hamiltonian)", "Polynomially many non-zeros per row, rows listable efficiently, polynomial norm", "e^(−iHt) has a circuit of size polynomial in n, t and the inverse accuracy"],
          ["Lemma 2 (jagged adiabatic path)", "Polynomially many simulatable H_j with non-negligible gaps, ground energy 0, non-negligible neighbour overlaps", "An efficient algorithm takes the first ground state close to the last"],
          ["Theorem 2", "A state family", "Efficient circuit generation is possible if and only if efficient adiabatic generation is"],
          ["Corollary 1", "A strongly samplable Markov chain", "Its Hamiltonian H_M is simulatable"],
          ["Theorem 3", "A slowly varying sequence of strongly samplable, rapidly mixing chains", "An efficient quantum sampler for the last chain’s limiting distribution"],
        ],
      },
    },
    {
      heading: "How the colouring turns a sparse row rule into 2×2 blocks",
      body: [
        "Lemma 1 starts from a matrix that can be huge (2^n rows) but has at most D non-zero entries per row, and from a routine that lists those entries for any row i. The goal is to write H as a sum of pieces H_m, each of which, after reordering basis states, is a direct sum of 1×1 and 2×2 blocks. A piece of that shape is easy: from a basis state |i⟩ one computes the single partner j, applies a rotation on the two-dimensional space spanned by |i⟩ and |j⟩, and uncomputes j. Claim 5 of the paper does exactly this.",
        "The difficulty is that the colour of the entry (i, j) must be computable from row i alone and also from row j alone, because a circuit acting on |i⟩ has no global view of the graph. Claim 3 builds the colour from local data: the first integer k between 2 and n² for which i and j differ modulo k, the residues i mod k and j mod k, and the positions of j in row i’s list and of i in row j’s list. Positions alone are not enough, since a vertex could then sit in the middle of a chain of same-coloured edges. On this page’s reading of the proof, the residues are what rule that out: they let each endpoint tell, consistently, which role it plays in the edge.",
        "Why is k ≤ n² always available? If two different n-bit integers agreed modulo every k up to some K, their difference would be a multiple of lcm(2, …, K), which is impossible once that lcm reaches 2^n. The check script for this page found that the smallest such K is far below n², and a brute-force test over all pairs of 6-bit integers found that k never had to exceed 7. The paper simply uses the safe range up to n², which is what produces the n⁶ factor (n² choices of k and fewer than n² choices for each residue).",
      ],
      table: {
        caption: "Computed for this page on 29 December 2026. K is the smallest integer with lcm(2, …, K) ≥ 2^n. Palette sizes use the paper’s (D+1)²n⁶ and the 6d² of Berry, Ahokas, Cleve and Sanders.",
        headers: ["Qubits n", "n² (paper’s range for k)", "K actually needed", "Degree D", "(D+1)²n⁶ colours", "6d² colours"],
        rows: [
          ["3", "9", "4", "3", "11,664", "54"],
          ["10", "100", "9", "3", "16,000,000", "54"],
          ["20", "400", "17", "4", "1,600,000,000", "96"],
          ["50", "2,500", "not computed", "10", "1,890,625,000,000", "600"],
          ["64", "4,096", "47", "not used", "not used", "not used"],
        ],
      },
      after: [
        "A colouring with the same ingredients, written for this page, was tested on 200 random graphs with 64 vertices and degree at most 4. Every colour class came out as a set of disjoint edges, and only 48 to 74 of the 1,166,400 available colours were ever used. The palette is huge, but the number of non-empty classes is modest; the cost in the paper’s bound comes from the palette size M, because the Trotter product runs over every colour.",
      ],
    },
    {
      heading: "Worked example: an eight-vertex cubic graph split into three matchings",
      body: [
        "Take the 8-cycle 0–1–2–…–7–0 and add the chords 0–3, 1–5, 2–7 and 4–6. Every vertex now has degree 3, there are 12 edges, and the adjacency matrix H is an 8×8 symmetric matrix, the Hamiltonian of a continuous-time quantum walk on 3 qubits. The edges fall into three perfect matchings: A = {01, 23, 45, 67}, B = {12, 34, 56, 70} and C = {03, 15, 27, 46}. Each matching gives a matrix with exactly one non-zero entry per row, which is the 1-sparse case that the paper calls 2×2 combinatorially block diagonal.",
        "Step 1, one piece by hand. A acts on the pair {0, 1} like the Pauli X matrix, so e^(−iδA)|0⟩ = cos δ|0⟩ − i sin δ|1⟩. At δ = 0.25 this is 0.968912|0⟩ − 0.247404i|1⟩, which the script matched to six decimals. Every piece is four such rotations side by side, so each has norm exactly 1.",
        "Step 2, the pieces do not commute. The script found ‖[A, B]‖ = ‖[A, C]‖ = ‖[B, C]‖ = 2, so a product of their exponentials is not e^(−iHt). The exact walk at t = 2 returns to vertex 0 with probability 0.358956 and reaches vertex 4 with probability 0.093648.",
        "Step 3, the paper’s symmetric product. With δ = t/r, one step is e^(−iδA/2) e^(−iδB/2) e^(−iδC) e^(−iδB/2) e^(−iδA/2), the forward-then-backward order of Lemma 3. Neighbouring half steps of A merge, so r steps cost 4r + 1 exponentials. The table compares it with the plain first-order product e^(−iδC) e^(−iδB) e^(−iδA).",
      ],
      table: {
        caption: "Operator-norm error against exact e^(−iHt) at t = 2 for the graph above. Computed for this page on 29 December 2026 with NumPy 2.5.3 and SciPy 1.18.1.",
        headers: ["Steps r", "First-order error", "Symmetric error", "Symmetric P(return to 0)", "Exponentials (symmetric)"],
        rows: [
          ["1", "2.000", "1.947", "0.263562", "5"],
          ["2", "1.396", "0.8433", "0.443067", "9"],
          ["4", "0.6652", "0.2123", "0.379680", "17"],
          ["8", "0.3153", "0.05236", "0.363891", "33"],
          ["16", "0.1531", "0.01303", "0.360172", "65"],
          ["32", "0.07540", "0.003255", "0.359259", "129"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (and SciPy 1.18.1). Output: 1 2.000e+00 1.947e+00 / 2 1.396e+00 8.433e-01 / 4 6.652e-01 2.123e-01 / 8 3.153e-01 5.236e-02 / 16 1.531e-01 1.303e-02 / 32 7.540e-02 3.255e-03.",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "def matching(pairs):",
          "    P = np.zeros((8, 8))",
          "    for a, b in pairs: P[a, b] = P[b, a] = 1",
          "    return P",
          "A = matching([(0, 1), (2, 3), (4, 5), (6, 7)])   # colour 1",
          "B = matching([(1, 2), (3, 4), (5, 6), (7, 0)])   # colour 2",
          "C = matching([(0, 3), (1, 5), (2, 7), (4, 6)])   # colour 3",
          "H, t = A + B + C, 2.0",
          "U = expm(-1j * t * H)",
          "for r in [1, 2, 4, 8, 16, 32]:",
          "    d = t / r",
          "    S1 = expm(-1j*d*C) @ expm(-1j*d*B) @ expm(-1j*d*A)",
          "    S2 = (expm(-0.5j*d*A) @ expm(-0.5j*d*B) @ expm(-1j*d*C)",
          "          @ expm(-0.5j*d*B) @ expm(-0.5j*d*A))",
          "    e1 = np.linalg.norm(np.linalg.matrix_power(S1, r) - U, 2)",
          "    e2 = np.linalg.norm(np.linalg.matrix_power(S2, r) - U, 2)",
          "    print(r, f\"{e1:.3e}\", f\"{e2:.3e}\")",
        ],
      },
      after: [
        "Step 4, read the table. Each doubling of r halves the first-order error (ratio 2.03 from r = 16 to 32) and quarters the symmetric error (ratio 4.00), the 1/r and 1/r² behaviour that the O(M(δΛ)³) per-step bound predicts for the symmetric product. To reach error 0.01 the first-order product needs r = 239, or 717 exponentials; the symmetric product needs r = 19, or 77 exponentials.",
        "Step 5, the colouring matters, not only its size. Swap the chords for the four long diagonals 0–4, 1–5, 2–6, 3–7 (a Möbius ladder) and the third matching commutes with both others. Only [A, B] is non-zero, and the symmetric error at r = 8 drops to 0.01570; r = 11 already reaches 0.01. Colour the 3-cube by bit direction instead and all three pieces commute, so a single step is exact to 1.2 × 10⁻¹⁵. The paper’s lemma makes no use of such structure: it guarantees a polynomial bound for every sparse matrix, which is why it pays for a palette in the thousands where three colours would do.",
      ],
    },
    {
      heading: "Where t^(3/2) and n^9 come from, and how far later methods moved",
      body: [
        "The symmetric Trotter bound fixes the scaling. With M pieces of norm at most Λ and step δ, one step errs by about M(δΛ)³, and t/δ steps err by about M t δ² Λ³. Asking this to be at most α gives δ ≈ √(α/(M t Λ³)), so the number of steps is t^(3/2)(MΛ³/α)^(1/2), and the number of piece exponentials is M times that, or M^(3/2) t^(3/2) Λ^(3/2) α^(−1/2) with constants dropped. The check script confirmed both exponents numerically: multiplying t by 10 multiplied the step count by 10^(3/2), and multiplying M by 4 multiplied the exponential count by exactly 8.",
        "Substituting the palette size M = (D+1)²n⁶ gives M^(3/2) = (D+1)³n⁹. This is the derivation behind the summary by Berry, Ahokas, Cleve and Sanders, who write that their method reduces the temporal scaling from t^(3/2) in Aharonov and Ta-Shma and the decomposition cost from n^9 to log* n. (Elsewhere in the same paper they write n^10; the text does not say which count each figure refers to.)",
      ],
      table: {
        caption: "Sparse Hamiltonian simulation bounds from the sources opened for this page. τ combines evolution time with a norm; ε or α is the accuracy. Exact forms differ between papers.",
        headers: ["Work (year)", "Pieces or method", "Time dependence", "Accuracy dependence", "Source of the figures"],
        rows: [
          ["Childs, Cleve, Deotto, Farhi, Gutmann, Spielman (2002 preprint)", "Edge colours supplied by the oracle", "Polynomial", "Polynomial", "Their arXiv abstract; Berry et al. note a 1-sparse piece costs two queries"],
          ["Aharonov and Ta-Shma (2003)", "(D+1)²n⁶ colours, symmetric Trotter", "t^(3/2)", "α^(−1/2) per this page’s derivation", "Paper’s Claim 3 and Lemma 3; t^(3/2) and n^9 as described by Berry et al."],
          ["Berry, Ahokas, Cleve, Sanders (2007)", "6d² one-sparse pieces, O(log* n) queries per piece", "t^(1+1/2k) for any integer k", "ε^(−1/2k)", "Their Theorem 2; lower bound of τ/2π queries in their Theorem 3"],
          ["Berry, Childs, Kothari (2015)", "Linear combination of quantum walk steps, Bessel coefficients", "Nearly linear in τ", "Logarithmic in 1/ε", "Their arXiv abstract"],
          ["Low and Chuang (2019)", "Qubitization of a block encoding", "O(t)", "O(log(1/ε)), added to t", "Their arXiv abstract; at most two extra ancilla qubits"],
        ],
      },
    },
    {
      heading: "The jagged path, traced on a five-state Metropolis chain",
      body: [
        "Section 8 turns a reversible Markov chain M with stationary distribution π into the Hamiltonian H_M = I − Diag(√π) M Diag(1/√π). To see the pieces work, this page uses a lazy Metropolis chain on five states in a row with energies E = (2, 1, 0, 1, 2): from each state propose a neighbour with probability 1/2 each, accept with probability min(1, e^(−β ΔE)), and then average with the identity so the chain is lazy. The target is the Gibbs distribution π ∝ e^(−βE), and β runs from 0 (uniform) to 2.",
        "For β = 0, 1 and 2 the script confirmed each claim of the paper’s Claim 9: H_M is symmetric, its ground state is exactly (√π_i), its gap equals 1 minus the second eigenvalue of M (0.095492, 0.137533 and 0.173404), and its norm stays below 1 (0.9045, 0.5464 and 0.3943). The probability of the middle state rises from 0.2 to 0.764934.",
        "Now the jagged path. Between two ground states α and β, the line H(η) = (1 − η)Π_α + ηΠ_β uses the projections onto their complements. For α at β = 0 and β at β = 2 the overlap is c = 0.784785. Scanning η in steps of 0.001 gave a minimum gap of 0.784785, equal to c: Claim 7’s bound is met with equality at the midpoint for two states. The derivative has norm 0.619768 = √(1 − c²), so the paper’s condition Tε ≥ ‖dH/dη‖/Δ² asks for T ≥ 100.6 at ε = 0.01.",
      ],
      table: {
        caption: "Simulated adiabatic runs along jagged-path segments, five-state chain above. Fidelity is |⟨target|ψ(T)⟩|². Computed for this page on 29 December 2026 (4,000 or 1,000 time slices per run).",
        headers: ["Segment", "Overlap c", "Bound on T for ε = 0.01", "T", "Final fidelity"],
        rows: [
          ["β = 0 to 2, one jump", "0.784785", "100.6", "1", "0.635185"],
          ["β = 0 to 2, one jump", "0.784785", "100.6", "4", "0.841536"],
          ["β = 0 to 2, one jump", "0.784785", "100.6", "16", "0.999099"],
          ["β = 0 to 2, one jump", "0.784785", "100.6", "64", "0.999886"],
          ["β = 0 to 0.25", "0.995522", "9.54", "1", "0.991778"],
          ["β = 0 to 0.25", "0.995522", "9.54", "16", "0.999863"],
          ["Eight segments, β = 0, 0.25, …, 2", "0.995440 or more each", "not used", "16 per segment", "0.999934"],
        ],
      },
      after: [
        "Two lessons follow. First, the adiabatic bound is loose: the single jump reached fidelity 0.9991 at T = 16, far below the bound of 100.6. Second, in a five-state toy the direct jump is already fine, because the end-to-end overlap 0.78 is large. The construction matters when that overlap is exponentially small. Ten independent copies of this chain have end-to-end overlap 0.0886, and fifty have 5.5 × 10⁻⁶, while a schedule with more, finer steps keeps every neighbouring overlap close to 1. That is the regime of approximate counting, where the state space is all matchings of a graph and the paper relies on the Jerrum–Sinclair–Vigoda schedule.",
      ],
    },
    {
      heading: "Why the graph isomorphism state is the one nobody can make",
      body: [
        "Theorem 1 needs only the overlap of two quantum samples. For two distributions p = (0.4, 0.3, 0.2, 0.1) and q = (0.1, 0.2, 0.3, 0.4), chosen for this page, the fidelity is F = Σ √(p_i q_i) = 0.889898 and the statistical distance is 0.4. The paper’s Fact 1 brackets the distance between 1 − F = 0.110102 and √(1 − F²) = 0.456160, and the Hadamard test returns 0 with probability (1 + F)/2 = 0.944949. Repeating the test estimates F, and that is enough to decide the statistical difference problem once its promise gap is wide.",
        "The trouble is preparing the states. For graph isomorphism the natural sampler picks a random permutation σ and outputs the relabelled graph σ(G). Running it in superposition gives |β_G⟩ = Σ_σ |σ⟩|σ(G)⟩. The script built these states for small graphs. Two different labellings of the 3-vertex path have |β⟩ overlap exactly 0, because the permutation register records which relabelling was used. The states without that register, |α_G⟩ = Σ_σ |σ(G)⟩, behave as Theorem 1 needs: the two labellings give overlap 1, and the path against the triangle gives 0. For the 4-vertex path |α⟩ is spread over 12 labelled paths and |β⟩ over all 24 permutations; isomorphic copies again give 1 and 0, and the path against the star gives 0.",
        "Turning |β_G⟩ into |α_G⟩ means erasing σ given only σ(G), a task now called index erasure. Ambainis, Magnin, Roetteler and Roland proved in 2011 that index erasure in the query model needs Ω(√N) queries, matching a Grover-search upper bound. So a generic black-box route to |α_G⟩ is ruled out, and any efficient method would have to use the structure of graphs. The paper itself notes the broader barrier: relative to an oracle based on Aaronson’s collision lower bound, SZK is not contained in BQP.",
      ],
    },
    {
      heading: "What the paper is credited with, and what it actually claims",
      bullets: [
        "“The first sparse Hamiltonian simulation.” Partly. Childs and colleagues’ quantum walk paper, posted in September 2002, already simulated walks on graphs given by an oracle that takes a vertex and an edge colour, writing the Hamiltonian as a sum over colours joined by the Lie product formula; its Appendix B derives colours from neighbour order for bipartite graphs. Aharonov and Ta-Shma’s contribution is the general lemma for any sparse, row-computable matrix, and they write that it simplifies the implementation in that paper.",
        "“Adiabatic computation equals circuits.” Not this paper. Theorem 2 is about generating states with simulatable, possibly non-local Hamiltonians. The equivalence for computation with local Hamiltonians is the 2004 paper by Aharonov, van Dam, Kempe, Landau, Lloyd and Regev, which also extends to nearest-neighbour interactions on a two-dimensional grid.",
        "“A quantum algorithm for graph isomorphism.” No. The paper reduces SZK problems to state generation and states that nobody knows how to generate |α_G⟩ efficiently.",
        "“SZK ⊆ BQP if adiabatic methods work.” Only conditionally, and only if quantum samples of general circuits can be made. The oracle separation shows such a proof cannot relativise.",
        "“The lemma is an oracle query bound.” The paper counts circuit size given an efficient algorithm for a row’s entries. Query-count versions, with oracles for entries and positions, were the form used from Berry, Ahokas, Cleve and Sanders onward.",
      ],
      body: [
        "Several shorthand descriptions circulate. The paper’s own text is more careful than most of them.",
      ],
    },
    {
      heading: "Open questions from 2003, and where they stand in December 2026",
      body: [
        "The authors list a short agenda: understand adiabatic evolution well enough to design new algorithms, rewrite known algorithms such as Shor’s discrete logarithm algorithm in adiabatic language “in an insightful way”, develop physics tools for lower-bounding spectral gaps, and explore the links between SZK, adiabatic evolution, rapidly mixing Markov chains, quantum walks and ground states.",
        "The state generation side moved through quantum walks rather than adiabatic paths. Somma, Boixo, Barnum and Knill in 2008 showed that simulated annealing can be run with about 1/√δ steps instead of 1/δ, where δ is the minimum spectral gap of the chains, using quantum walks and a randomised Zeno effect; Appendix A of this paper already sketched a Zeno-effect way to run adiabatic generators. The simulation side moved further: Berry, Childs and Kothari’s 2015 algorithm and Low and Chuang’s qubitization made sparse access the standard input model, and the 2023 survey by Dalzell and colleagues treats such oracles as basic primitives whose cost must be counted end to end.",
        "Experiments have run product formulas, not this paper’s constructions. Lanyon and colleagues reported in 2011 digital simulations of spin models with up to 6 trapped-ion qubits and sequences of up to 100 gates. Efficient generation of the graph isomorphism state, and a quantum algorithm for any SZK problem not already known to be in BQP, remain open as of this page’s check date.",
      ],
    },
  ],
  refs: [
    {
      title: "Adiabatic Quantum State Generation and Statistical Zero Knowledge (arXiv:quant-ph/0301023)",
      url: "https://arxiv.org/abs/quant-ph/0301023",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the title, the two authors, the 7 January 2003 submission and v2 of the same day, the 35-page length and the abstract’s themes (state generation, SZK, adiabatic evolution, spectral gaps, Markov chains). Also opened the full text at arxiv.org/pdf/quant-ph/0301023: read the affiliations, Definitions 1, 2, 4 and 6, Theorems 1 to 4, Lemma 1 with Claims 3 to 5 and the (D+1)²n⁶ colour count, Lemma 3’s O(M(δΛ)³) error, Lemma 2 with Claims 6 and 7, Claim 9, Section 8.5, the Aaronson oracle remark, the remark on simplifying Childs et al., the reference list and the open problems.",
    },
    {
      title: "Adiabatic quantum state generation (SIAM Journal on Computing record)",
      url: "https://cris.huji.ac.il/en/publications/adiabatic-quantum-state-generation/",
      publisher: "Hebrew University of Jerusalem research portal",
      note: "Opened 29 December 2026. Checked the journal title, SIAM Journal on Computing volume 37, issue 1, pages 47–82, the 2007 date and the abstract, which calls the framework a design tool rather than a stronger model.",
    },
    {
      title: "Adiabatic quantum state generation and statistical zero knowledge (STOC 2003 record)",
      url: "https://cris.huji.ac.il/en/publications/adiabatic-quantum-state-generation-and-statistical-zero-knowledge/",
      publisher: "Hebrew University of Jerusalem research portal",
      note: "Opened 29 December 2026. Checked the authors, the 35th ACM Symposium on Theory of Computing (San Diego, 9 to 11 June 2003), pages 20–29 and DOI 10.1145/780542.780546.",
    },
    {
      title: "Efficient quantum algorithms for simulating sparse Hamiltonians",
      url: "https://arxiv.org/abs/quant-ph/0508139",
      publisher: "arXiv (Communications in Mathematical Physics 270, 359, 2007)",
      note: "Opened 29 December 2026. Checked the authors, the journal reference and the abstract’s O((log* n)t^(1+1/2k)) bound. Also opened the full text at arxiv.org/pdf/quant-ph/0508139: checked the description of Aharonov and Ta-Shma’s t^(3/2) and n^9 (and n^10) scaling, the 6d² colours, the log* n origin, Theorem 2 and the τ/2π lower bound of Theorem 3.",
    },
    {
      title: "Exponential algorithmic speedup by quantum walk",
      url: "https://arxiv.org/abs/quant-ph/0209131",
      publisher: "arXiv (STOC 2003)",
      note: "Opened 29 December 2026. Checked the six authors, the 24 September 2002 submission, DOI 10.1145/780542.780552 and the abstract’s efficient implementation of the walk in the black-box setting. Also opened the full text at arxiv.org/pdf/quant-ph/0209131: checked the colour oracle, the sum over colours simulated with the Lie product formula, the nine colours for the hard graphs and Appendix B’s colouring from neighbour order for bipartite graphs.",
    },
    {
      title: "Hamiltonian simulation with nearly optimal dependence on all parameters",
      url: "https://arxiv.org/abs/1501.01715",
      publisher: "arXiv (FOCS 2015)",
      note: "Opened 29 December 2026. Checked the authors Berry, Childs and Kothari, the DOI 10.1109/FOCS.2015.54 and the abstract’s logarithmic dependence on 1/ε, nearly linear dependence on τ and matching lower bound.",
    },
    {
      title: "Hamiltonian Simulation by Qubitization",
      url: "https://arxiv.org/abs/1610.06546",
      publisher: "arXiv (Quantum 3, 163, 2019)",
      note: "Opened 29 December 2026. Checked the authors Low and Chuang, the DOI 10.22331/q-2019-07-12-163 and the abstract’s O(t + log(1/ε)) query count, at most two ancilla qubits and generalisation of d-sparse methods.",
    },
    {
      title: "Symmetry-assisted adversaries for quantum state generation",
      url: "https://arxiv.org/abs/1012.2112",
      publisher: "arXiv (CCC 2011)",
      note: "Opened 29 December 2026. Checked the authors Ambainis, Magnin, Roetteler and Roland, DOI 10.1109/CCC.2011.24, the Ω(√N) index erasure bound matching search, and the abstract’s mention of graph isomorphism as a motivation for state generation.",
    },
    {
      title: "Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation",
      url: "https://arxiv.org/abs/quant-ph/0405098",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the six authors, the 18 May 2004 submission and the abstract’s polynomial equivalence, the two-dimensional nearest-neighbour extension and the framing in terms of spectral gaps of sparse matrices.",
    },
    {
      title: "Quantum Simulations of Classical Annealing Processes",
      url: "https://arxiv.org/abs/0804.1571",
      publisher: "arXiv (Physical Review Letters 101, 130504, 2008)",
      note: "Opened 29 December 2026. Checked the authors Somma, Boixo, Barnum and Knill, the journal reference, and the abstract’s 1/√δ steps against 1/δ classically using quantum walks and a randomised Zeno effect.",
    },
    {
      title: "Universal digital quantum simulation with trapped ions",
      url: "https://arxiv.org/abs/1109.1512",
      publisher: "arXiv (Science, DOI 10.1126/science.1208001)",
      note: "Opened 29 December 2026. Checked the lead authors, the 2011 dates and the abstract’s sequences of up to 100 gates on up to 6 qubits for digital spin-model simulation.",
    },
    {
      title: "Quantum algorithms: A survey of applications and end-to-end complexities",
      url: "https://arxiv.org/abs/2310.03011",
      publisher: "arXiv (Cambridge University Press, DOI 10.1017/9781009639651)",
      note: "Opened 29 December 2026. Checked the lead authors, the October 2023 submission and August 2025 revision, and the abstract’s focus on primitives, oracles and end-to-end costs.",
    },
  ],
};
