import type { DeepProfile } from "../deepTypes";

export const iqpSampling: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "X-programs, post-IQP = PP and the √2 threshold: what the 2008 and 2010 papers established",
      body: [
        "Shepherd and Bremner’s 2008 paper (arXiv 0809.0847, read in full) defines an X-program as a list of pairs (θₚ, p) with p an n-bit string; each pair is the term θₚ times the product of Pauli X operators where p has a 1. The terms commute, so exp(i Σ θₚ X^p) is applied to |0ⁿ⟩ in one go and the qubits are measured. With one common angle the program is a binary matrix, one row per term, and a device returning one sample per program is an IQP oracle.",
        "Conjugating by Hadamards turns every X into a Z, which gives the form used on the rest of this page: Hadamards, a diagonal unitary, Hadamards. A row p with angle θ becomes the phase e^(iθ(−1)^(p·x)) on basis state |x⟩. With θ = π/4 per row the phases are powers of i and the circuit is Clifford; θ = π/8 is the first angle that is not.",
        "Bremner, Jozsa and Shepherd (arXiv 1005.1407, posted 9 May 2010, PDF read) turned this into a hardness statement. Their Definition 2 calls a circuit IQP if each gate is diagonal in the X basis, or equivalently if each line starts and ends with a Hadamard and every gate in between is diagonal in the Z basis. Post-IQP is the class of languages decided with bounded error by IQP circuits when one may condition on a postselection register reading 00…0.",
      ],
      bullets: [
        "Theorem 1: post-IQP = PostBQP = PP. The proof uses the gate set H, Z, CZ and P = e^(iπ/8 Z), universal with postselection, and a “Hadamard gadget” that replaces each Hadamard in the middle of a circuit by an extra qubit, a CZ and a postselected measurement.",
        "Theorem 2: if IQP output distributions could be sampled classically within multiplicative error 1 ≤ c < √2, meaning every probability is reproduced to within a factor c, then post-BPP = PP. The abstract rounds the tolerance to 41%.",
        "Corollary 1: the polynomial hierarchy would then collapse to its third level, PH = Δ₃.",
        "Theorem 3: with only O(log n) output lines measured, exact classical sampling takes polynomial time.",
      ],
      after: [
        "Multiplicative error is a far stronger demand than any real device meets, since it must hold even for probabilities near 2⁻ⁿ, and the argument is worst case: it needs only that some IQP circuits are hard.",
      ],
    },
    {
      heading: "An 8-qubit degree-3 instance, amplitude by amplitude",
      body: [
        "The example on this page follows the degree-3 family of Bremner, Montanaro and Shepherd: every monomial of a polynomial f over GF(2) is present with probability 1/2. For n = 8 there are 8 linear, C(8, 2) = 28 quadratic and C(8, 3) = 56 cubic monomials. NumPy’s generator with seed 29122026 kept 1, 11 and 24 of them: a Z on qubit 4; CZ gates on the pairs (0,4), (0,5), (0,7), (1,2), (1,4), (1,7), (2,3), (2,4), (3,4), (3,7), (4,6); and 24 CCZ gates, the first five on (0,1,4), (0,1,6), (0,2,3), (0,2,4) and (0,2,6).",
        "Step 1, the amplitude of 00000000. With y = 0 the formula is 2⁻⁸ Σₓ (−1)^f(x). Counting the 256 inputs, f(x) = 0 for 132 of them and f(x) = 1 for 124, so the sum is 132 − 124 = 8, the amplitude 8/256 = 0.03125 and the probability 1/1024 ≈ 0.000977., a quarter of the uniform 1/256.",
        "Step 2, every other amplitude. Folding in (−1)^(x·y), all 256 sums at once are the Walsh–Hadamard transform of the signs (−1)^f(x), 8 × 256 = 2,048 additions. Qiskit’s Statevector for the same circuit, 16 Hadamards plus the 36 diagonal gates at depth 31, agrees with this transform to 2.2 × 10⁻¹⁶ in every entry, and its imaginary parts are exactly zero, because Z, CZ and CCZ have real entries.",
        "Step 3, the shape of the distribution. Only three magnitudes occur, listed in the table. The ten most likely strings, for example 00010010 and 01100000 (qubit 7 written first), each have probability 1600/65536 ≈ 0.0244, about 6.25 times uniform. The Shannon entropy is 7.03 bits, against 8 for the uniform distribution.",
      ],
      table: {
        caption: "Output probabilities of this page’s 8-qubit instance, grouped by the size of the gap Σₓ (−1)^(f(x) + x·y), computed 29 December 2026",
        headers: ["|gap|", "Amplitude magnitude", "p(y)", "N·p(y) with N = 256", "Number of strings y", "Total probability"],
        rows: [
          ["8", "8/256 = 0.03125", "64/65536 ≈ 0.000977", "0.25", "180", "0.1758"],
          ["24", "24/256 = 0.09375", "576/65536 ≈ 0.00879", "2.25", "66", "0.5801"],
          ["40", "40/256 = 0.15625", "1600/65536 ≈ 0.0244", "6.25", "10", "0.2441"],
          ["All", "", "", "", "256", "1.0000 (180·64 + 66·576 + 10·1600 = 65,536)"],
        ],
      },
      code: {
        caption: "The instance and its check against Qiskit. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3 and Qiskit 2.6.3; the output follows the listing.",
        lines: [
          "import itertools, numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit.quantum_info import Statevector",
          "n, N = 8, 256",
          "rng = np.random.default_rng(29122026)",
          "terms = [list(itertools.combinations(range(n), d)) for d in (1, 2, 3)]",
          "picked = [[t for t in T if rng.integers(0, 2)] for T in terms]",
          "X = (np.arange(N)[:, None] >> np.arange(n)) & 1       # row x, column = qubit",
          "f = np.zeros(N, dtype=int)",
          "for T in picked:",
          "    for t in T: f ^= np.bitwise_and.reduce(X[:, list(t)], axis=1)",
          "H = np.array([[1]])",
          "for _ in range(n): H = np.kron(H, [[1, 1], [1, -1]])  # Walsh-Hadamard matrix",
          "amp = H @ (-1.0) ** f / N                          # amp[y] = Gauss sum",
          "qc = QuantumCircuit(n); qc.h(range(n))",
          "for (i,) in picked[0]: qc.z(i)",
          "for i, j in picked[1]: qc.cz(i, j)",
          "for i, j, k in picked[2]: qc.ccz(i, j, k)",
          "qc.h(range(n))",
          "p = amp ** 2",
          "print('gates Z, CZ, CCZ:', [len(T) for T in picked])",
          "print('max |formula - Qiskit|:', np.abs(Statevector(qc).data - amp).max())",
          "print('p(00000000) =', p[0], ' max p =', p.max())",
          "print('N * sum p^2 =', N * (p ** 2).sum())",
        ],
      },
      after: [
        "Output: gates Z, CZ, CCZ: [1, 11, 24]; max |formula − Qiskit|: 2.220446049250313e-16; p(00000000) = 0.0009765625, max p = 0.0244140625; N · sum p² = 2.875.",
        "Every gap in this instance is a multiple of 8, and the same held in all 2,000 further random instances we drew. The amplitudes of degree-3 circuits are therefore multiples of 8/256 here, which is why so few distinct values appear. Removing the 24 CCZ gates leaves a degree-2 polynomial and a Clifford circuit: its output is exactly uniform on 64 of the 256 strings, 1/64 each, and zero elsewhere, the affine-subspace pattern the Gottesman–Knill theorem predicts.",
      ],
    },
    {
      heading: "Anticoncentration measured: real amplitudes, complex amplitudes and the Clifford case",
      body: [
        "Additive-error hardness needs anticoncentration: a constant fraction of the probabilities must be at least a constant times 2⁻ⁿ, so that a sampler which is only close in ℓ1 distance cannot hide all its errors in the important outputs. Bremner, Montanaro and Shepherd prove it for both their families (PDF of arXiv 1504.07999 read). For random degree-3 polynomials their Lemma 12 bounds the normalised gap: E[ngap(f)⁴] ≤ 3 · 2⁻²ⁿ. The Paley–Zygmund inequality then gives Pr[ngap(f)² ≥ α/2ⁿ] ≥ (1 − α)²/3, which is 1/12 at α = 1/2.",
        "Random circuit sampling papers usually quote the Porter–Thomas value N·Σp² ≈ 2N/(N + 1), which is right for complex Gaussian amplitudes. Circuits built from Z, CZ and CCZ have real amplitudes, and for real Gaussian amplitudes the expected value is 3N/(N + 2). The bound 3 in Lemma 12 is the same number. The table compares the cases, each computed for this page.",
      ],
      table: {
        caption: "Collision statistics N·Σp(y)² and anticoncentration, n = 8 (N = 256), computed 29 December 2026",
        headers: ["Case", "N·Σp²", "Fraction of y with p(y) ≥ 1/(2N)", "Reference value"],
        rows: [
          ["This page’s degree-3 instance", "2.875", "76 of 256 = 0.297", "Real Gaussian: 3N/(N + 2) = 2.977; Pr[N·p ≥ 1/2] ≈ 0.617"],
          ["2,000 random degree-3 instances (seed 7)", "2.99 mean (spread 0.30); 2²ⁿ·E[ngap⁴] at y = 0 is 2.90", "0.447 on average; at y = 0, 44.1% of instances have ngap² ≥ 1/(2N)", "Proved: 2²ⁿ·E[ngap⁴] ≤ 3 and Pr[ngap² ≥ 1/(2N)] ≥ 1/12"],
          ["500 random Ising instances, ω = e^(iπ/8), weights 0 to 7 (seed 11)", "2.007 (mean)", "not computed", "Complex Porter–Thomas: 2N/(N + 1) = 1.992"],
          ["The example with its 24 CCZ gates removed (Clifford)", "4.000", "64 of 256 = 0.25", "Uniform on 2ᵏ strings gives N/2ᵏ = 4 for k = 6"],
          ["Uniform distribution", "1.000", "1.0", "Lower limit"],
        ],
      },
      after: [
        "The discrete values explain the low fraction for the single instance: the smallest class sits at N·p = 0.25, just under the 0.5 cut, so 180 strings fall below it even though none is zero. Averaged over instances it is 0.447, far above the proved 1/12 but below the real-Gaussian 0.617: every gap we saw was a multiple of 8, so N·p = (gap/16)² is 0, 0.25, 2.25, 6.25 and so on, and the whole 0.25 class falls under the cut.",
        "Sampling the circuit 4,000 times on Qiskit Aer 0.18.4 (seed 29) produced 255 distinct strings. The empirical distribution was 0.160 from the exact one in ℓ1 distance, in line with the 0.169 ± 0.010 expected from 4,000 exact draws by direct simulation. The unbiased collision estimate from the counts was 2.94 (exact 2.875), and the linear cross-entropy score N·mean p(y) − 1 was 1.91 against an expected 1.875 for a perfect sampler and 0 for a uniform one. For real-amplitude circuits the ideal score is N·Σp² − 1, about 2, not the 1 familiar from complex random circuits.",
      ],
    },
    {
      heading: "Hardness assumptions, paper by paper",
      body: [
        "The claims about IQP differ mainly in which error model they allow and which conjectures they add. The table lists each result as the paper states it; the last column says what would be needed to turn it into an unconditional statement.",
      ],
      table: {
        caption: "What each IQP hardness or easiness result assumes and concludes (from the papers opened on 29 December 2026)",
        headers: ["Paper", "Circuits", "Error allowed", "Assumption", "Conclusion"],
        rows: [
          ["Bremner, Jozsa, Shepherd (2010)", "IQP with H, Z, CZ, e^(iπ/8 Z)", "Multiplicative, factor c < √2", "Polynomial hierarchy does not collapse", "No efficient classical sampler; but O(log n) measured lines are easy"],
          ["Bremner, Montanaro, Shepherd (2015; PRL 2016)", "Random Ising with ω = e^(iπ/8), or random degree-3 f", "Additive, ℓ1 ≤ 1/192", "Non-collapse plus Conjecture 2 or 3: approximating |Z|² or ngap(f)² to multiplicative error 1/4 + o(1) is #P-hard on a 1/24 fraction of instances", "No efficient classical sampler; anticoncentration proved, not assumed"],
          ["Fujii, Morimae (arXiv 1311.2128)", "IQP mapped to Ising partition functions with imaginary couplings", "Multiplicative approximation of partition functions", "None for the easy cases", "Planar nearest-neighbour IQP and some sparse bipartite layouts are classically simulable; multiplicative approximation is #P-hard for almost all imaginary couplings, even on planar bounded-degree lattices"],
          ["Bremner, Montanaro, Shepherd (Quantum 2017), sparse", "Each pair gets a gate with probability γ·ln n / n", "Additive", "Conjecture 8, a sparse analogue of the 2015 conjectures", "O(n log n) gates, depth O(√n log n) on a 2D lattice, believed hard"],
          ["Bremner, Montanaro, Shepherd (Quantum 2017), noise", "Anticoncentrated IQP with depolarising rate ε per qubit at the end", "Additive, ℓ1 ≤ δ", "Σp² ≤ α·2⁻ⁿ", "Classical sampler in time n^O(log(α/δ)/ε): easy for constant ε"],
          ["Same paper, error-corrected", "IQP encoded with a classical repetition code, r = O(log n) copies", "Additive", "The 2015 conjectures", "Hard again for any ε < 1"],
        ],
      },
      after: [
        "Read a whole row before quoting one cell: the second row’s circuits stop being hard once the fifth row’s noise is added, and the sixth row’s encoding brings the hardness back at a cost in qubits.",
      ],
    },
    {
      heading: "Why end-of-circuit noise lets a classical computer catch up",
      body: [
        "The 2017 noise model (PDF of arXiv 1610.01808 read) applies D_ε(ρ) = (1 − ε)ρ + ε·I/2 to each qubit at the end. Because the measurement is in the computational basis, this is the same as sampling y from the ideal distribution and then flipping each bit independently with probability ε/2. Write the Fourier coefficients of a distribution as P(s) = Σ_y p(y)(−1)^(s·y). Independent flips multiply P(s) by (1 − ε)^|s|, where |s| is the number of ones in s. For this page’s instance the direct convolution with bit-flip noise at ε = 0.2 matched the damped-Fourier formula to 7 × 10⁻¹⁷.",
        "The classical handle is that each coefficient is easy. Moving Z^s through the final Hadamards turns it into X^s, and conjugating by the diagonal block gives P(s) = 2⁻ⁿ Σₓ (−1)^(f(x) + f(x ⊕ s)). For a degree-3 f the sum f(x) + f(x ⊕ s) has degree at most 2, a Clifford quantity computable in polynomial time; for general IQP circuits the paper writes each coefficient as a correlation between phases at shifted points and notes that it can be estimated efficiently. For our instance the formula matched the transform of p exactly for all 256 values of s, and the highest degree of f(x) + f(x ⊕ s) over all s was 2, while f itself has degree 3.",
        "Parseval’s identity gives Σ_s P(s)² = N·Σp² = 2.875 here. The coefficient P(0) = 1 carries 34.8% of that total, weight 1 carries 2.2%, weight 2 carries 8.2%, weight 3 carries 12.0%, weight 4 carries 15.8%, weight 5 carries 18.5% and weights 6 to 8 the remaining 8.7%. Noise shrinks high weights first, so a classical sampler can keep weights up to some ℓ and drop the rest.",
      ],
      table: {
        caption: "This page’s 8-qubit instance under end-of-circuit depolarising noise of rate ε; ℓ1 distances, computed 29 December 2026",
        headers: ["ε", "ℓ1 to the ideal distribution", "ℓ1 to uniform", "ℓ1 error keeping weight ≤ 2", "ℓ1 error keeping weight ≤ 4", "Expected linear XEB"],
        rows: [
          ["0", "0", "1.055", "0.947", "0.684", "1.875"],
          ["0.05", "0.203", "0.852", "0.753", "0.520", "1.526"],
          ["0.1", "0.371", "0.684", "0.593", "0.391", "1.236"],
          ["0.2", "0.623", "0.448", "0.361", "0.210", "0.797"],
          ["0.3", "0.789", "0.303", "0.214", "0.105", "0.501"],
          ["0.5", "0.965", "0.147", "0.065", "0.018", "0.181"],
        ],
      },
      after: [
        "Two things show at once. Noise pulls the distribution towards uniform, but at ε = 0.1 it is still 0.68 from uniform, so “noisy means uniform” is wrong at this size. And the truncated approximation improves quickly with ε: with 1 + 8 + 28 + 56 + 70 = 163 of the 256 coefficients (weight ≤ 4) it is within 0.105 at ε = 0.3. The truncated function can in general take small negative values; at ε = 0.2 and weight ≤ 2 its minimum was 0.00094, so none occurred here, and the paper’s Lemma 10 handles the general case with an error bound 4δ/(1 − δ).",
        "How fast must ℓ grow? A short bound worked out for this page (not the paper’s own constants): the ℓ1 error of truncation is at most √N times its ℓ2 error, and Parseval turns that into at most (1 − ε)^(ℓ+1)·√α, where α = N·Σp². For our instance this gives 1.09 at ε = 0.2 and ℓ = 1, a loose ceiling over the measured 0.42; the bound is tight only in its rate. Solving (1 − ε)^(ℓ+1)·√3 ≤ 0.1 gives the ℓ in the next table, and the number of coefficients up to that weight is the classical work, each coefficient costing polynomial time. The shape, n raised to a power proportional to log(α/δ)/ε, is the paper’s Theorem 4.",
      ],
    },
    {
      heading: "What the noise theorem costs at 100 and 1,000 qubits",
      body: [
        "The table applies the bound above with α = 3, the anticoncentration constant of the degree-3 family, and target ℓ1 error δ = 0.1. These are illustrations of scaling, not run times of the published algorithm, whose constants differ.",
      ],
      table: {
        caption: "Weight cut-off ℓ and number of Fourier coefficients Σ_(k≤ℓ) C(n, k) needed for ℓ1 error 0.1 under the bound (1 − ε)^(ℓ+1)·√3, computed 29 December 2026",
        headers: ["Noise rate ε", "Cut-off ℓ", "Coefficients, n = 100", "Coefficients, n = 1,000"],
        rows: [
          ["0.01", "283", "1.27 × 10³⁰ (all 2¹⁰⁰: no saving)", "2.5 × 10²⁵⁷"],
          ["0.05", "55", "1.10 × 10³⁰", "1.8 × 10⁹¹"],
          ["0.1", "27", "3.0 × 10²⁴", "6.6 × 10⁵²"],
          ["0.2", "12", "1.2 × 10¹⁵", "2.0 × 10²⁷"],
          ["0.3", "7", "1.7 × 10¹⁰", "2.0 × 10¹⁷"],
        ],
      },
      after: [
        "The algorithm is polynomial for each fixed ε, yet at ε = 0.01 the exponent is so large that it saves nothing at 100 qubits, which matches the authors’ remark that the run time is not practical near that noise level. The theorem is an asymptotic warning, not a practical attack on today’s experiments.",
        "The same paper’s fix is classical coding. Each logical bit becomes r physical copies, the IQP structure is preserved, and majority decoding fails per bit with probability at most (ε(2 − ε))^(r/2). Plugging numbers into that bound for illustration, n = 100 logical bits with total decoding failure below 1% needs r = 8 at ε = 0.05 (800 qubits), r = 12 at ε = 0.1 (1,200 qubits) and r = 28 at ε = 0.3 (2,800 qubits). The paper stresses that this works for any ε < 1, but it covers only end-of-circuit noise.",
      ],
    },
    {
      heading: "From the 2008 hidden-code test to secret extraction and the stabilizer scheme",
      body: [
        "The verification idea in the 2008 paper is that a classical verifier can check a statistical property without computing any probability. Alice picks a quadratic-residue code of prime length q with q + 1 a multiple of 8; it has rank (q + 1)/2. She builds a matrix P_s whose columns generate the code and a secret s with p·s = 1 for every row p of P_s, adds about q further random rows orthogonal to s, shuffles the rows and column-reduces the result so that s is hidden. Bob runs the public matrix as an X-program with θ = π/8; Alice checks how often his samples x satisfy x·s = 0. The paper gives cos²(π/8) ≈ 0.854 for an honest quantum prover and 3/4 for the best classical strategy it knew, estimated that the simplest version needs about 200 qubits, suggested q of about 500, and posted a $25 challenge with q = 487.",
        "The smallest valid code length is q = 7, where the quadratic-residue code is the [7,4] Hamming code, spanned by the cyclic shifts of the word with ones at positions 1, 2 and 4. We built P_s as 7 rows by 4 columns with the all-ones word as first column, took s = (1, 0, 0, 0), added 7 random rows with first entry 0, and simulated the 4-qubit X-program at θ = π/8. Pr[x·s = 0] came out as 0.853553, equal to cos²(π/8) to 15 digits, with or without the added rows. Bremner, Cheng and Ji’s 2023 formula explains why: the correlation is 2^(−g/2) with g the rank of P_sᵀP_s over GF(2), and here g = 1, so Pr = (1 + 1/√2)/2.",
        "Kahanamoku-Meyer’s attack (PDF of arXiv 1912.05547 read; Quantum 7, 1107, 2023) never touches the quantum side. Fix a random vector d, and for each round pick a random e; add to the sum of all rows of P the rows p with p·d = p·e = 1. His Theorem 3.1 shows that the resulting vectors all satisfy m·s = 1 with probability 1/2, so a linear solve gives a candidate s, which is checked by testing whether the rows it selects have the quadratic-residue code’s properties. With s known, passing samples are trivial to produce. He reports extracting the secret from every one of 1,000 programs per size, up to hundreds of qubits, at an average O(n³) cost by his claim, and published the $25 challenge’s secret.",
        "Bremner, Cheng and Ji (arXiv 2308.07152, August 2023, PDF read) replaced the quadratic-residue code with random doubly-even codes in a “stabilizer scheme” whose correlation 2^(−g/2) is tunable, introduced column redundancy to hide the code’s dimension, and conjectured that a Hidden Structured Code problem is classically hard. They attribute the 2019 attack’s success to the original parameter choices and show that their generalised Linearity Attack fails once n − m/2 exceeds the security parameter. They also report that attacks by Gross and Hangleiter, the Radical Attack and Hamming’s Razor, recovered the secret of their own challenge instance, which led them to impose sparsity on part of the matrix. Its security rests on a young conjecture that has already needed one repair.",
      ],
    },
    {
      heading: "IQP circuits on hardware and as trainable generative models",
      body: [
        "The largest IQP-type run in the sources for this page is by Bluvstein and 20 co-authors from Harvard, MIT, QuEra and NIST/University of Maryland (arXiv 2312.03982, PDF read; Nature 626, issue 7997, published 6 December 2023). They encoded qubits in [[8,3,2]] codes, three logical qubits per eight atoms, in which CCZ, CZ and Z are transversal inside a block, connected blocks with logical CNOTs on hypercube graphs, and mapped the result to IQP circuits. The values below are the authors’ reported numbers.",
      ],
      table: {
        caption: "Logical IQP-type sampling on neutral atoms as reported by Bluvstein et al. (2023)",
        headers: ["Logical qubits", "Physical qubits in the circuit", "Logical gates reported", "Cross-entropy (XEB) reported", "Note"],
        rows: [
          ["12", "32 (four [[8,3,2]] blocks)", "8 CZ, 12 CNOT, 8 CCZ (28 entangling)", "0.156(2) raw, 0.616(7) with error detection", "Detailed example in the paper"],
          ["48", "128", "Up to 228 two-qubit gates and 48 CCZ; 384 physical T gates", "About 0.1", "7D hypercube physical connectivity"],
          ["3 to 48", "Up to 280 atoms in the system", "Hypercubes up to 4D between logical triplets", "Finite at every size", "Purity 0.74(3) from a two-copy check"],
        ],
      },
      after: [
        "The authors say the 48-logical XEB is up to roughly an order of magnitude above previous physical-qubit implementations of similar complexity, and that the circuits approach the edge of exact simulation methods (about 2 seconds per probability). The 32 physical qubits for 12 logical ones is our arithmetic. The run shows logical sampling with error detection at a size where classical checks still work; it does not show a sampling advantage, and its postselection discards runs, which the hardness theorems do not cover.",
        "On the learning side, Recio-Armengol, Ahmed and Bowles (arXiv 2503.02934, version 2 dated 6 February 2026, PDF read) train parameterised IQP circuits as generative models. The squared maximum mean discrepancy loss, following Rudolph and co-authors (2024), is a mixture of expectation values of Z-type Pauli strings, and for IQP circuits those can be estimated classically with an algorithm by Van den Nest (2010). They report models with up to 1,000 qubits and hundreds of thousands of parameters, for example 500,500 parameters for a 1,000-qubit scale-free Ising data set and 307,720 for binarised MNIST on 784 qubits, trained on CPUs with their JAX package IQPopt. They ran nothing on quantum hardware, say that classical sampling from the MNIST model is not possible, and state that the model is not a universal approximator without ancillas and that better classical baselines may exist.",
      ],
    },
    {
      heading: "Open problems and a checklist for IQP claims",
      body: [
        "The central open problem is the one Bremner, Montanaro and Shepherd named in 2015: proving that approximating degree-3 gaps or complex Ising partition functions is #P-hard on average, not only in the worst case. Without it, additive-error hardness stays conditional. A second is how noise inside the diagonal block, not only at the end, changes the 2017 picture. A third is verification: no IQP-based test today combines efficient classical checking with a hardness assumption that has survived years of attack. Hangleiter and Eisert’s 2023 review in Reviews of Modern Physics covers the wider field of quantum random sampling.",
      ],
      bullets: [
        "Which error model does the claim use? Multiplicative-error hardness (2010) is proved relative to the hierarchy; additive-error hardness (2015) needs Conjecture 2 or 3.",
        "Which family? Degree ≤ 2 phases are Clifford, planar nearest-neighbour layouts are simulable by Fujii and Morimae’s results, and sparse or lattice layouts rely on their own conjecture.",
        "What is the noise per qubit, and is there encoding? Constant noise without coding falls to the 2017 algorithm in principle.",
        "Is the run postselected? Error detection that discards runs improves scores but changes the task.",
        "How was the output checked? Cross-entropy needs ideal probabilities; at sizes where they can be computed, classical simulation is by definition possible.",
        "For a verification protocol, what hides the secret, and has it faced published attacks?",
      ],
    },
  ],
  refs: [
    { title: "Instantaneous Quantum Computation", url: "https://arxiv.org/pdf/0809.0847", publisher: "arXiv:0809.0847; D. Shepherd and M. J. Bremner, University of Bristol; Royal Society DOI 10.1098/rspa.2008.0443", note: "Opened 29 December 2026. Full text: definition of X-programs and IQP oracles, the probability formula, the quadratic-residue hidden-code protocol with θ = π/8, cos²(π/8) ≈ 0.854 against 3/4, the estimate of about 200 qubits, q of about 500, and the $25 challenge with q = 487. The abstract page (version 3, 4 January 2009; submitted 4 September 2008) gave the dates and DOI." },
    { title: "Classical simulation of commuting quantum computations implies collapse of the polynomial hierarchy", url: "https://arxiv.org/pdf/1005.1407", publisher: "arXiv:1005.1407; M. J. Bremner, R. Jozsa and D. J. Shepherd; DOI 10.1098/rspa.2010.0301", note: "Opened 29 December 2026. Full text: Definition 2 of IQP circuits, post-IQP, Theorem 1 (post-IQP = PostBQP = PP) with the gate set H, Z, CZ, e^(iπ/8 Z) and the Hadamard gadget, Theorem 2 (multiplicative error c < √2), Corollary 1 (PH = Δ₃), Theorem 3 on O(log n) output lines, and author affiliations. The abstract page gave the 9 May 2010 date and DOI." },
    { title: "Average-case complexity versus approximate simulation of commuting quantum computations", url: "https://arxiv.org/pdf/1504.07999v2", publisher: "arXiv:1504.07999; M. J. Bremner, A. Montanaro and D. J. Shepherd; Physical Review Letters 117, 080501 (2016)", note: "Opened 29 December 2026. Full text: the Ising family with ω = e^(iπ/8) and weights 0 to 7, the degree-3 family with Z, CZ and CCZ, Theorem 1 with ℓ1 error 1/192, Conjectures 2 and 3 (multiplicative error 1/4 + o(1) on a 1/24 fraction), Lemma 12 (E[ngap⁴] ≤ 3·2⁻²ⁿ) and the Paley–Zygmund bound (1 − α)²/3. The abstract page gave the April and September 2015 dates and the PRL DOI." },
    { title: "Achieving quantum supremacy with sparse and noisy commuting quantum computations", url: "https://arxiv.org/pdf/1610.01808", publisher: "arXiv:1610.01808; M. J. Bremner, A. Montanaro and D. J. Shepherd; Quantum 1, 8 (2017)", note: "Opened 29 December 2026. Full text: the depolarising model D_ε and its bit-flip equivalent with probability ε/2, damping (1 − ε)^|s| of Fourier coefficients, Theorem 4 run time n^O(log(α/δ)/ε) under Σp² ≤ α·2⁻ⁿ, Lemma 10, the remark that ε ≈ 0.01 is impractical, the sparse family with depth O(√n log n), and Theorem 5 with repetition-code decoding error (ε(2 − ε))^(r/2). The Quantum journal page (published 25 April 2017, DOI 10.22331/q-2017-04-25-8) was opened the same day for the publication details." },
    { title: "Commuting Quantum Circuits and Complexity of Ising Partition Functions", url: "https://arxiv.org/pdf/1311.2128", publisher: "arXiv:1311.2128; K. Fujii (Kyoto University) and T. Morimae (Gunma University)", note: "Opened 29 December 2026. Full text (version dated 31 August 2016, first 100,000 characters): Theorems 1 and 2 mapping IQP probabilities to Ising partition functions with imaginary couplings, Theorem 3 (sparse bipartite cases strongly simulable), Theorem 4 (planar nearest-neighbour IQP simulable), Theorem 5 (#P-hardness of multiplicative approximation for almost all imaginary couplings on planar bounded-degree lattices)." },
    { title: "Forging quantum data: classically defeating an IQP-based quantum test", url: "https://quantum-journal.org/papers/q-2023-09-11-1107/", publisher: "Quantum 7, 1107 (2023); G. D. Kahanamoku-Meyer, University of California, Berkeley; arXiv:1912.05547", note: "Opened 29 December 2026. Journal page: publication date 11 September 2023, DOI, and the abstract’s statement that the secret behind the $25 challenge was recovered. The arXiv PDF was also read the same day for Algorithm 1, Theorem 3.1 (success probability 1/2 per round), the O(n³) average-cost claim and the tests on 1,000 programs per size." },
    { title: "Instantaneous Quantum Polynomial-Time Sampling and Verifiable Quantum Advantage: Stabilizer Scheme and Classical Security", url: "https://arxiv.org/pdf/2308.07152", publisher: "arXiv:2308.07152; M. J. Bremner, B. Cheng and Z. Ji (University of Technology Sydney, National University of Singapore, Tsinghua University)", note: "Opened 29 December 2026. Full text (first 100,000 characters): the stabilizer scheme with random doubly-even codes, the correlation 2^(−g/2) and its value 1/√2 for the quadratic-residue scheme, column redundancy, the Hidden Structured Code conjecture, the Linearity Attack and the condition n − m/2 ≥ λ, and the report that Gross and Hangleiter’s Radical Attack and Hamming’s Razor recovered their challenge secret." },
    { title: "Logical quantum processor based on reconfigurable atom arrays", url: "https://arxiv.org/pdf/2312.03982", publisher: "arXiv:2312.03982; D. Bluvstein et al. (Harvard, MIT, QuEra, NIST/UMD); Nature 626 (2024)", note: "Opened 29 December 2026. Full text (first 100,000 characters): [[8,3,2]] codes with transversal CCZ, CZ and Z, logical sizes 3 to 48, gate counts for 12 and 48 logical qubits, 128 physical qubits and 384 T gates for 48 logical, XEB 0.156(2) to 0.616(7) at 12 and about 0.1 at 48, purity 0.74(3), about 2 seconds per probability, and the authors’ wording on classical simulation. The NIST publication page gave Nature volume 626, issue 7997, date 6 December 2023 and the DOI." },
    { title: "Train on classical, deploy on quantum: scaling generative quantum machine learning to a thousand qubits", url: "https://arxiv.org/pdf/2503.02934", publisher: "arXiv:2503.02934; E. Recio-Armengol, S. Ahmed and J. Bowles (ICFO, Eurecat, Xanadu)", note: "Opened 29 December 2026. Full text of version 2 (first 100,000 characters): MMD loss as Z-type expectation values estimated with Van den Nest’s algorithm, models up to 1,000 qubits, parameter counts in Table 4, the data sets, the IQPopt package, the statement that all calculations ran on CPU (one on GPU), and the authors’ stated limitations." },
    { title: "Computational advantage of quantum random sampling", url: "https://arxiv.org/abs/2206.04079v4", publisher: "arXiv:2206.04079; D. Hangleiter and J. Eisert; Reviews of Modern Physics 95, 035001 (2023)", note: "Opened 29 December 2026. Abstract page only: authors, version dates (8 June 2022 to 10 March 2023), journal reference and DOI, and the abstract’s scope (complexity foundations, verification, experiments and classical simulation of quantum random sampling); no details from the full review are used on this page." },
  ],
};
