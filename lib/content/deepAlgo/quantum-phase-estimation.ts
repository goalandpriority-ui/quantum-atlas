import type { DeepProfile } from "../deepTypes";

export const quantumPhaseEstimation: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What Kitaev proved in 1995 and what the 1997 circuit added",
      body: [
        "Kitaev’s paper, posted to arXiv on 20 November 1995, frames phase estimation as a measurement. Section 3 of the full text defines an operator built from one extra control bit: a Hadamard-type matrix on the control, then a controlled-U, then the Hadamard again. If the target is an eigenvector with phase φ, the control reads 0 with probability ½(1 + cos 2πφ) and 1 with probability ½(1 − cos 2πφ). Repeating this s times on fresh control bits and counting the 1s estimates the cosine, and replacing U by iU turns the cosine into −sin 2πφ, so both are available and φ is determined. A single power of U only gives φ to a constant accuracy at reasonable cost, which the paper says is expensive to push further.",
        "The precision comes from powers. Kitaev’s Lemma 10 localises each 2ʲφ (mod 1), for j = 0 to l − 1, to one of eight overlapping intervals of width ¼, each with error at most ε/l, and stitches the coarse answers into φ with precision 2^(−l−2) and total error at most ε. The cost is O(l log(l/ε)) uses of the operator that applies U^a for a register value a, plus poly(l) other operations. For permutations of n-bit strings, whose phases are fractions with denominator at most 2ⁿ, measuring to precision 2^(−2n−1) and applying continued fractions recovers φ exactly; this is the route to factoring and discrete logarithms through the Abelian stabilizer problem.",
        "Cleve, Ekert, Macchiavello and Mosca’s Quantum Algorithms Revisited (arXiv, August 1997) keeps the idea but removes the per-power repetitions. One preparation of the eigenvector feeds m controlled-U^(2ᵏ) operations, the register becomes Σ_y e^(2πiφy)|y⟩ up to normalisation, and an inverse Fourier transform gives an m-bit estimate. The paper counts m controlled-U^(2ᵏ) operations and O(m²) other operations, and notes that the same network, run on the modular-exponentiation unitary, is Shor’s circuit. Its two quantitative results are the ones this page leans on: the best m-bit approximation appears with probability at least 4/π² ≈ 0.405, and an error larger than k/2^m has probability at most 1/(2k − 1), which leads to the rule of m = n + ⌈log₂(1/(2ε) + 1/2)⌉ qubits for an estimate within 2^(−(n+1)) with probability at least 1 − ε.",
      ],
    },
    {
      heading: "Phase 0.59 on four counting qubits, traced qubit by qubit",
      body: [
        "This example is an illustration chosen for this page. The site’s lesson uses exact phases such as 3/8 and 5/16 and the inexact 1/3 and 0.3, the project lesson uses 1/8, 0.3 and a two-qubit Hamiltonian, the dictionary entry uses 0.7, and the QFT lab guides use 0.34. Here U is the phase gate P(1.18π), whose eigenvector |1⟩ has φ = 0.59, and the counting register has t = 4 qubits, so the grid is 0, 1/16, …, 15/16 and φ × 16 = 9.44.",
        "After the four Hadamards and the controlled powers, counting qubit j (weight 2ʲ) holds (|0⟩ + e^(2πi·θⱼ)|1⟩)/√2 with θⱼ the fractional part of 2ʲ × 0.59: 0.59, 0.18, 0.36 and 0.72 for j = 0, 1, 2, 3. The inverse QFT asks a yes-or-no question for each outcome m: does every qubit hold exactly the phase that the QFT of |m⟩ would put there, namely the fractional part of m·2ʲ/16? The answer splits into a product. Writing dⱼ for the mismatch on qubit j, the probability of m is the product of cos²(π dⱼ) over the four qubits, which is the closed form sin²(16πδ)/(16² sin²(πδ)) in factored form.",
        "The table shows the trace for the two most likely outcomes. The mismatch doubles from one qubit to the next because each qubit sees twice the phase of the one before. For m = 9 the mismatch starts at 0.0275 turns and reaches 0.22 on the most significant qubit, whose factor 0.5937 does most of the damage. For m = 10 the mismatch starts larger and opposite in sign, ending at −0.28 with factor 0.4063.",
      ],
      table: {
        caption: "Trace for φ = 0.59, t = 4: kicked phase on each counting qubit, the phase outcome m would need, the mismatch and its factor cos²(π × mismatch). Computed in NumPy 2.5.3 for this page.",
        headers: ["Counting qubit j (weight 2ʲ)", "Kicked phase (turns)", "Needed for m = 9", "Mismatch, factor", "Needed for m = 10", "Mismatch, factor"],
        rows: [
          ["0 (1)", "0.59", "0.5625", "+0.0275, 0.9926", "0.6250", "−0.0350, 0.9880"],
          ["1 (2)", "0.18", "0.1250", "+0.0550, 0.9704", "0.2500", "−0.0700, 0.9524"],
          ["2 (4)", "0.36", "0.2500", "+0.1100, 0.8853", "0.5000", "−0.1400, 0.8187"],
          ["3 (8)", "0.72", "0.5000", "+0.2200, 0.5937", "0.0000", "−0.2800, 0.4063"],
          ["Product = P(m)", "", "", "0.5062", "", "0.3130"],
        ],
      },
      after: [
        "The full distribution, from most to least likely: m = 9 (1001, estimate 0.5625) 0.5062; m = 10 (1010, 0.6250) 0.3130; m = 8 (1000, 0.5000) 0.0484; m = 11 (1011, 0.6875) 0.0415; m = 7 0.0177; m = 12 0.0162; m = 6 0.0096; m = 13 0.0091; m = 5 0.0064; m = 14 0.0062; m = 4 0.0049; m = 15 0.0048; m = 3 and m = 0 0.0041 each; m = 2 and m = 1 0.0038 each. The sixteen values sum to 1.",
        "Three readings follow. The nearest grid value, 9, has 0.5062, comfortably above the 4/π² floor because 9.44 is not exactly halfway. The two neighbours together have 0.8192, above the 8/π² ≈ 0.8106 guarantee. And the outcomes two or more steps away carry 0.0909, so roughly one run in eleven is off by at least 0.09. The distribution is also lopsided, with more weight below 9.44 than above, because 9.44 is closer to 9.",
        "Running the gates instead of the formula gives the same answer. A Qiskit 2.6.3 circuit with Hadamards on counting qubits q0 to q3, controlled phase gates of angle 2π × 0.59 × 2ʲ from qubit j to the target, and the inverse of QFTGate(4) reproduces all sixteen probabilities to within 7 × 10⁻¹⁶. The circuit uses 15 applications of U in power terms, 4 Hadamards for preparation, and an inverse QFT of 4 Hadamards, 6 controlled rotations and 2 swaps.",
      ],
      code: {
        caption: "The four-qubit distribution in NumPy. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3; output shown below the listing.",
        lines: [
          "import numpy as np",
          "",
          "def qpe_distribution(phi, t):",
          "    N = 2 ** t",
          "    k = np.arange(N)",
          "    reg = np.exp(2j * np.pi * phi * k) / np.sqrt(N)       # after controlled powers",
          "    iqft = np.exp(-2j * np.pi * np.outer(k, k) / N) / np.sqrt(N)",
          "    return np.abs(iqft @ reg) ** 2                         # P(m) for m = 0..N-1",
          "",
          "P = qpe_distribution(0.59, 4)",
          "for m in np.argsort(-P)[:4]:",
          "    print(f\"{m:2d}  {m:04b}  {m / 16:.4f}  {P[m]:.4f}\")",
          "print(f\"sum of all 16 = {P.sum():.6f}\")",
          "# output:",
          "#  9  1001  0.5625  0.5062",
          "# 10  1010  0.6250  0.3130",
          "#  8  1000  0.5000  0.0484",
          "# 11  1011  0.6875  0.0415",
          "# sum of all 16 = 1.000000",
        ],
      },
    },
    {
      heading: "Same circuit, imperfect input: 80% on the right eigenvector",
      body: [
        "Real inputs are rarely exact eigenvectors. To see the effect, keep t = 4 and let U have a second eigenvector with phase 0.21 (an illustration for this page). Prepare the target so that its weight is 0.8 on the φ = 0.59 eigenvector and 0.2 on the φ = 0.21 one. Because the two eigenvectors are orthogonal, the output distribution is the weighted sum of the two single-eigenvector distributions; no interference term survives once the counting register is measured.",
        "The φ = 0.21 eigenvector alone gives 0.21 × 16 = 3.36, with outcome 3 at 0.6411, outcome 4 at 0.2036 and outcome 2 at 0.0459. Mixed 80:20, the top outcomes become 9 at 0.4058, 10 at 0.2511, 3 at 0.1315, 4 at 0.0446, 8 at 0.0398 and 11 at 0.0338. Outcomes 9 and 10 together fall from 0.8192 to 0.6569 and outcomes 3 and 4 rise to 0.1762. A single run cannot tell you which eigenvector it landed on; only the histogram over many runs, or prior knowledge of the spectrum, separates them.",
        "If the wanted eigenvector has weight p₀, the wanted peak appears in a fraction p₀ of runs (times the usual within-peak spread). The number of runs then grows as 1/p₀, and the table shows what that means for a target of at least one hit with 99% confidence, from ⌈ln 0.01 / ln(1 − p₀)⌉.",
      ],
      table: {
        caption: "Runs needed when the wanted eigenvector has weight p₀ in the input. Computed for this page; the 10⁻⁷ row matches the order of the single-Slater-determinant weight that Lee et al. (2023) report for FeMoco.",
        headers: ["Weight p₀", "Average runs per hit (1/p₀)", "Runs for a 99% chance of at least one hit"],
        rows: [
          ["0.9", "1.1", "2"],
          ["0.5", "2", "7"],
          ["0.1", "10", "44"],
          ["0.01", "100", "459"],
          ["10⁻⁴", "10,000", "46,050"],
          ["10⁻⁷", "10,000,000", "46,051,700"],
        ],
      },
    },
    {
      heading: "How many extra counting qubits buy a given failure rate",
      body: [
        "Precision and confidence are separate dials. To get n correct bits you need at least n counting qubits, and every extra qubit beyond that lowers the chance of a large error. The table below fixes the target as an estimate within 2^(−(n+1)) of φ, the definition Cleve et al. use, and computes the exact worst-case failure probability over all φ for n = 6 and p extra qubits (t = n + p), by scanning φ across one grid step in 400 points with the closed-form distribution. The same calculation for n = 3 and n = 10 changes the numbers only in the third significant figure.",
        "Two patterns stand out. The exact worst case roughly halves with each extra qubit, from 0.189 at p = 1 to 0.0063 at p = 6. And Cleve et al.’s bound 1/(2^p − 1), obtained from their tail bound with k = 2^(p−1), is safe but 2.5 to 2.8 times too pessimistic once p ≥ 3. Their qubit rule nevertheless lands on the exact minimum or one above it: for ε = 0.01 the rule asks for p = 6, and the exact worst case needs p = 6 too, because p = 5 still fails 1.27% of the time.",
      ],
      table: {
        caption: "Worst-case probability that the estimate misses φ by more than 2^(−(n+1)), with t = n + p counting qubits, n = 6. Exact values computed for this page; bound from Cleve et al. (1997).",
        headers: ["Extra qubits p", "Exact worst-case failure", "Cleve et al. bound 1/(2^p − 1)", "An ε that their rule maps to this p"],
        rows: [
          ["1", "0.1894", "1.0000", "ε = 0.4"],
          ["2", "0.0994", "0.3333", "ε = 0.2"],
          ["3", "0.0504", "0.1429", "ε = 0.1"],
          ["4", "0.0253", "0.0667", "ε = 0.05"],
          ["5", "0.0127", "0.0323", "ε = 0.025"],
          ["6", "0.0063", "0.0159", "ε = 0.01"],
          ["7", "0.0032", "0.0079", "ε = 0.005"],
          ["9", "0.00079", "0.0020", "ε = 0.001"],
        ],
      },
      after: [
        "The 4/π² floor itself depends slightly on t. When φ sits exactly halfway between grid points, the nearest-value probability is 1/(N² sin²(π/(2N))) with N = 2ᵗ: 0.5 for t = 1, 0.4268 for t = 2, 0.4105 for t = 3, 0.4066 for t = 4, 0.4054 for t = 6 and 0.40528 for t = 10, approaching 4/π² = 0.40528 from above. So the textbook floor is the large-register limit, and small registers do slightly better.",
        "Extra qubits are not the only way to buy confidence. Running the n-qubit circuit several times and taking the median also drives the failure down exponentially in the number of runs, and it keeps the deepest controlled power at U^(2^(n−1)) instead of U^(2^(n+p−1)). Which is cheaper depends on whether qubits or circuit depth are scarcer.",
      ],
    },
    {
      heading: "Precision against controlled-U cost: the Heisenberg scaling in numbers",
      body: [
        "The resource that matters is the number of times U is applied, because for Hamiltonian problems each application is a long circuit. Phase estimation reaches an error ε with a number of applications proportional to 1/ε. Estimating the same phase by repeating one controlled-U many times and averaging, the standard quantum limit, needs a number of repetitions proportional to 1/ε².",
        "The table puts numbers on this in an illustrative model built for this page. Sampling: a Hadamard test on U alone, with half the shots measuring the cosine and half the sine, gives a standard deviation of at most √(2/M) radians on 2πφ after M shots (a Monte Carlo run with M = 20,000 at 2πφ = π/4 gave 0.00697 against the predicted 0.00707); a 95% interval of half-width ε then needs M = 2(1.96/(2πε))². Phase estimation: n = log₂(1/ε) − 1 bits plus the 4 extra qubits that bring the exact worst-case failure under 5%, costing 2ᵗ − 1 applications.",
      ],
      table: {
        caption: "Applications of U needed for an error of at most ε with 95% confidence. Illustrative model computed for this page; constants matter less than the growth of the ratio.",
        headers: ["Target error ε", "Sampling one controlled-U (shots)", "Phase estimation counting qubits t", "Phase estimation applications 2ᵗ − 1", "Ratio"],
        rows: [
          ["2⁻⁶ ≈ 0.0156", "797", "9", "511", "1.6"],
          ["2⁻¹⁰ ≈ 9.8 × 10⁻⁴", "2.04 × 10⁵", "13", "8,191", "25"],
          ["2⁻¹⁴ ≈ 6.1 × 10⁻⁵", "5.22 × 10⁷", "17", "131,071", "399"],
          ["2⁻²⁰ ≈ 9.5 × 10⁻⁷", "2.14 × 10¹¹", "23", "8,388,607", "2.6 × 10⁴"],
        ],
      },
      after: [
        "At coarse precision the two are comparable, and sampling has the advantage that each circuit is short. The gap grows in proportion to 1/ε, so for the 20-bit precision that chemistry estimates assume, phase estimation needs about 26,000 times fewer applications of U in this model. The price is coherence: the phase-estimation circuit must hold its state through about 4 million sequential applications of U for the largest power, while each sampling circuit holds it through one.",
        "The same scaling has been shown in an optics experiment. Higgins, Berry, Bartlett, Wiseman and Pryde (Nature, 2007) generalised Kitaev’s procedure with adaptive measurements and applied a phase shift many times to single, unentangled photons. They report that their largest run used N = 378 resources, estimated the phase with a variance more than 10 dB below the standard quantum limit, and that standard interferometry would need more than 4,000 resources for the same variance. That is a metrology result, not a computation, but it is the same mathematics: multiple passes through the phase replace entanglement.",
      ],
    },
    {
      heading: "Single-ancilla and statistical estimators for early fault-tolerant machines",
      body: [
        "Machines with a few hundred logical qubits and limited depth, often called early fault-tolerant, change the priorities. Counting qubits and the inverse QFT are cheap; what hurts is the depth of the longest controlled power and its dependence on how good the initial state is. A family of methods keeps one ancilla, runs many short Hadamard-test circuits at chosen evolution times, and does the estimation classically. The iterative phase estimation page on this site covers the bit-by-bit version that reproduces the textbook statistics.",
        "Lin and Tong (PRX Quantum, 2022) target ground-state energies with one ancilla. In the full text, their Corollary 3 assumes the initial state has ground-state overlap p₀ at least a known bound η. The maximal evolution time, which sets circuit depth, is O(ε⁻¹ polylog(ε⁻¹τ⁻¹η⁻¹)), linear in 1/ε and only polylogarithmic in 1/η, and the expected total evolution time is Õ(ε⁻¹η⁻²). They contrast this with standard single-ancilla phase estimation, whose maximal evolution time must grow as Õ(ε⁻¹p₀⁻¹) to stop the error from growing as p₀ shrinks. The total cost is the same in η; the depth is exponentially better in its dependence on the overlap. The method also produces an approximate cumulative distribution of the spectral measure, and it needs controlled time evolution, with a control-free variant under extra assumptions in an appendix.",
        "Ding and Lin (PRX Quantum, 2023) go further with quantum complex exponential least squares, QCELS. Their abstract states a maximal runtime of δ/ε, where δ can approach 0 as the initial state approaches the target eigenstate, and a total cost of Õ(ε⁻¹), still Heisenberg-limited. For small overlaps they combine QCELS with Lin and Tong’s Fourier filtering, which reduces depth when the relative overlap, a quantity they compare to a spectral gap, is large compared with ε. In their numerical experiments they report circuit-depth reductions of roughly two orders of magnitude; that is the authors’ simulation result, not a hardware run.",
      ],
      bullets: [
        "Textbook QPE: t ancillas, depth about 2ᵗ applications of U, one coherent pass, output statistics fixed by the circuit.",
        "Iterative QPE: one ancilla, same depth, mid-circuit measurement and feedback, same statistics.",
        "Lin and Tong 2022: one ancilla, depth about 1/ε with polylog dependence on overlap, total time about 1/(εη²).",
        "Ding and Lin 2023 (QCELS): one ancilla, depth δ/ε with δ shrinking as overlap improves, total about 1/ε.",
        "Bayesian and likelihood-based variants: one ancilla with powers chosen run by run; used in the Quantinuum experiments below.",
      ],
    },
    {
      heading: "Chemistry energies: published cost estimates and the overlap caveat",
      body: [
        "In chemistry the unitary is either time evolution e^(−iHτ) or a walk operator that encodes H through a block encoding, and the phase is converted back to an energy. Aspuru-Guzik, Dutoi, Love and Head-Gordon’s 2005 Science paper set this programme out: qubits grow linearly with the number of basis functions and gates polynomially, and their recursive phase-estimation variant, tested on a classical simulator for water and lithium hydride, cut the readout register from about 20 qubits to 4. They also proposed adiabatic preparation of the starting state, shown on a stretched hydrogen molecule.",
        "The cost of the controlled unitaries has fallen sharply since then. Lee, Berry, Gidney, Huggins, McClean, Wiebe and Babbush (PRX Quantum, 2021) use tensor hypercontraction to block-encode chemistry Hamiltonians with Õ(N) Toffoli gates per step and run phase estimation with O(λ/ε) repetitions, where λ is a norm of the Hamiltonian. Their Table III compares methods on the FeMoco cofactor of nitrogenase.",
      ],
      table: {
        caption: "Fault-tolerant resources for phase estimation on FeMoco (Reiher et al. active space), as reported in Table III of Lee et al., PRX Quantum 2021. Authors’ estimates, not measurements.",
        headers: ["Method (as labelled by the authors)", "Logical qubits", "Toffoli gates"],
        rows: [
          ["Reiher et al. (Trotter)", "111", "5.0 × 10¹³"],
          ["Berry et al. (single factorization)", "3,320", "9.5 × 10¹⁰"],
          ["Berry et al. (sparse)", "2,190", "8.8 × 10¹⁰"],
          ["von Burg et al. (double factorization)", "3,725", "1.0 × 10¹⁰"],
          ["Lee et al. (tensor hypercontraction)", "2,142", "5.3 × 10⁹"],
        ],
      },
      after: [
        "In the same paper the authors translate the THC estimate into about 4 million physical qubits and under 4 days of runtime, assuming a 1 μs surface-code cycle and physical gate error rates no worse than 0.1%. The four orders of magnitude between the Trotter row and the THC row are all in the cost of the controlled unitary; the phase estimation wrapper is the same.",
        "These estimates assume a starting state with good overlap, and that is where Lee, Lee, Zhai, Tong and co-workers (Nature Communications, 2023) push back. They model the cost of quantum energy estimation as a repetition factor poly(1/S) times the cost of one run, where S is the overlap and the factor is 1/S² for phase estimation. For non-interacting subsystems the global overlap is a product of local overlaps and decays exponentially with size, an argument they note does not by itself rule out good state preparation. Their numerics show Slater-determinant weights falling exponentially over a few metal centres, reaching about 10⁻⁷ for FeMoco, and adiabatic preparation times varying over eight orders of magnitude with the choice of starting Hamiltonian. On the classical side they find polynomial cost for heuristics such as coupled cluster and tensor networks at fixed energy-density error in the systems studied, and conclude that evidence for exponential quantum advantage across chemical space has yet to be found, while quantum computers may still be useful.",
      ],
    },
    {
      heading: "Phase estimation runs on real hardware, 2007 to 2025",
      body: [
        "Hardware runs so far fall into three groups: optics experiments on the scaling, small chemistry demonstrations in which the classical computer supplied the eigenstate, and runs on encoded logical qubits. None of the three below used a register of many counting qubits; each used a single control, reused over time. The values below are the authors’ reported values.",
      ],
      table: {
        caption: "Selected phase-estimation experiments, with the values reported in each paper.",
        headers: ["Year, group", "Platform", "What was estimated", "Reported result", "What it did not show"],
        rows: [
          ["2007, Higgins et al., Nature 450", "Single photons, adaptive measurement", "An optical phase shift", "N = 378 resources; variance more than 10 dB below the standard quantum limit", "Not a computation; no Hamiltonian or unitary circuit"],
          ["2010, Lanyon et al., Nature Chemistry", "Two photonic qubits, iterative phase estimation", "H₂ energies in a minimal basis", "20 bits per energy, 31 samples per bit, target precision about 10⁻⁵ hartree met at every point", "Eigenstates computed classically and encoded; powers of U re-encoded rather than built by repetition"],
          ["2025, Yamamoto et al. (Quantinuum), arXiv:2505.09133", "Quantinuum H2-2, [[7,1,3]] color code, one ancilla", "H₂ ground-state energy", "E = −1.136(13) hartree against exact −1.13731; up to 1,585 fixed and 7,202 conditional two-qubit gates", "Uncertainty 0.013 hartree, above chemical precision of about 0.0016 hartree; problem reduced to one system qubit"],
        ],
      },
      after: [
        "Lanyon and co-workers say plainly that their shortcut will not scale: in the general case U² takes twice the gates of U, so the gate count doubles for each extra bit, and they report that a 20-bit run took about 3 minutes, about 95% of it spent rotating waveplates. Their appendix counts 522 gates for one application of a Trotterised H₂ propagator with 5 qubits (precision about 10⁻⁴ hartree) and about 8.5 × 10⁶ gates for a full 13-bit iterative estimate, both with perfect gates, no error correction and no cost for preparing the eigenstate.",
        "Yamamoto and co-workers describe their 2025 run as an end-to-end error-corrected pipeline for molecular energies. They used a single-ancilla, information-theoretic version of phase estimation with powers up to 12 and maximum-likelihood estimation over 2,186 samples. They state that the error is still larger than chemical precision, and their simulations point to idle memory noise during the long conditional sections as the dominant error source. The H₂ Hamiltonian was reduced to a single system qubit by symmetry tapering, so the experiment tests the error-correction machinery around phase estimation, not its scaling to large molecules.",
      ],
    },
    {
      heading: "Reading a news claim that mentions phase estimation",
      body: [
        "Phase estimation appears in many announcements because it is the step that turns a quantum computation into a number. A few questions separate a meaningful result from a demonstration of plumbing.",
      ],
      bullets: [
        "How many bits, and with what confidence? Twenty bits of a phase is a strong claim only if the controlled powers were really applied 2²⁰ times or by an equivalent cost; ask how U^(2ʲ) was built.",
        "Who prepared the input state? If the eigenvector was computed classically and loaded, the hard part of a chemistry problem was done before the quantum run.",
        "How big is the system register? One or two system qubits after symmetry reduction can be diagonalised by hand; the interesting regime is tens to hundreds of logical qubits.",
        "Is the error compared with the exact answer and with chemical precision (about 1.6 millihartree)? An error bar of 13 millihartree is a useful engineering milestone but not a chemistry result.",
        "Is a resource estimate presented as a result? Logical-qubit and Toffoli counts, such as the FeMoco tables, are projections under stated assumptions about error rates and cycle times, not measurements.",
        "Is the classical baseline named? Claims of advantage need the best classical method for that molecule or material, not exact diagonalisation.",
      ],
      after: [
        "Still open: whether good initial states can be prepared efficiently for the strongly correlated systems where classical methods struggle, how far single-ancilla estimators can cut depth on real error-corrected hardware, and which problem will be the first where a phase-estimation result is both verified and beyond classical reach.",
      ],
    },
  ],
  refs: [
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/pdf/quant-ph/9511026", publisher: "arXiv quant-ph/9511026, A. Yu. Kitaev (1995)", note: "Opened 23 December 2026. Full-text PDF; abstract page also opened. Checked the 20 November 1995 submission date, the Section 3 measurement operator with outcome probabilities ½(1 ± cos 2πφ), the use of iU to obtain the sine, Lemma 10’s localisation of each 2ʲφ to intervals of width ¼ giving precision 2^(−l−2) with O(l log(l/ε)) uses, and Theorem 1’s exact measurement for permutations." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/pdf/quant-ph/9708016", publisher: "arXiv quant-ph/9708016, R. Cleve, A. Ekert, C. Macchiavello, M. Mosca (1997)", note: "Opened 23 December 2026. Full-text PDF. Checked the statement that the approach was motivated by Kitaev’s 1995 method, the cost of m controlled-U^(2ᵏ) and O(m²) other operations, the 4/π² ≈ 0.405 bound for the best m-bit estimate, the tail bound 1/(2k − 1) in Appendix C, the rule m = n + ⌈log₂(1/(2ε) + 1/2)⌉, and the 8 August 1997 arXiv date." },
    { title: "Simulated Quantum Computation of Molecular Energies", url: "https://arxiv.org/abs/quant-ph/0604193", publisher: "arXiv quant-ph/0604193, A. Aspuru-Guzik, A. D. Dutoi, P. J. Love, M. Head-Gordon; Science 309, 1704 (2005)", note: "Opened 23 December 2026. Abstract page. Checked the journal reference, the recursive phase-estimation algorithm run on a simulator for water and lithium hydride, the reduction of the readout register from about 20 qubits to 4, and the adiabatic state preparation shown for stretched H₂." },
    { title: "Entanglement-free Heisenberg-limited phase estimation", url: "https://arxiv.org/abs/0709.2996", publisher: "arXiv:0709.2996, B. L. Higgins, D. W. Berry, S. D. Bartlett, H. M. Wiseman, G. J. Pryde; Nature 450, 393 (2007)", note: "Opened 23 December 2026. Abstract page. Checked the journal reference, the generalisation of Kitaev’s algorithm with adaptive measurement on unentangled single photons, N = 378 resources in the largest experiment, variance more than 10 dB below the standard quantum limit, and the statement that standard interferometry would need more than 4,000 resources." },
    { title: "Towards Quantum Chemistry on a Quantum Computer", url: "https://arxiv.org/pdf/0905.0887", publisher: "arXiv:0905.0887, B. P. Lanyon et al.; Nature Chemistry (2010), DOI 10.1038/nchem.483", note: "Opened 23 December 2026. Full-text PDF. Checked the two-qubit photonic iterative phase estimation, 20 bits per energy with 31 samples per bit, the target precision of about 10⁻⁵ hartree, the classically computed eigenstates, the re-encoding of powers of U and the authors’ note that this does not scale, the 3-minute runs with about 95% of time on waveplates, and the 522-gate and 8.5 × 10⁶-gate counts." },
    { title: "Heisenberg-limited ground state energy estimation for early fault-tolerant quantum computers", url: "https://arxiv.org/pdf/2102.11340", publisher: "arXiv:2102.11340, L. Lin, Y. Tong; PRX Quantum 3, 010318 (2022)", note: "Opened 23 December 2026. Full-text PDF; abstract page also opened. Checked the one-ancilla circuit, Corollary 3’s maximal evolution time O(ε⁻¹ polylog(ε⁻¹τ⁻¹η⁻¹)) and expected total time Õ(ε⁻¹η⁻²), the comparison with standard single-ancilla QPE needing Õ(ε⁻¹p₀⁻¹) maximal time, the cumulative distribution output, and the control-free variant in Appendix E." },
    { title: "Even shorter quantum circuit for phase estimation on early fault-tolerant quantum computers with applications to ground-state energy estimation", url: "https://arxiv.org/abs/2211.11973", publisher: "arXiv:2211.11973, Z. Ding, L. Lin; PRX Quantum 4, 020331 (2023)", note: "Opened 23 December 2026. Abstract page. Checked the QCELS method, maximal runtime δ/ε with δ approaching 0 as the initial state approaches the eigenstate, total cost Õ(ε⁻¹), the combination with Fourier filtering for small overlap, and the reported depth reductions of roughly two orders of magnitude in numerical experiments." },
    { title: "Even more efficient quantum computations of chemistry through tensor hypercontraction", url: "https://arxiv.org/pdf/2011.03494", publisher: "arXiv:2011.03494, J. Lee, D. W. Berry, C. Gidney, W. J. Huggins, J. R. McClean, N. Wiebe, R. Babbush; PRX Quantum 2, 030305 (2021)", note: "Opened 23 December 2026. Full-text PDF; abstract page also opened. Checked Table III’s FeMoco rows (Reiher Trotter 111 qubits and 5.0 × 10¹³ Toffolis, single factorization 3,320 and 9.5 × 10¹⁰, sparse 2,190 and 8.8 × 10¹⁰, double factorization 3,725 and 1.0 × 10¹⁰, THC 2,142 and 5.3 × 10⁹), O(λ/ε) phase-estimation repetitions, and about 4 million physical qubits and under 4 days at 1 μs cycle and 0.1% error." },
    { title: "Is there evidence for exponential quantum advantage in quantum chemistry?", url: "https://arxiv.org/pdf/2208.02199", publisher: "arXiv:2208.02199, S. Lee, J. Lee, H. Zhai, Y. Tong et al.; Nature Communications 14, 1952 (2023)", note: "Opened 23 December 2026. Full-text PDF; abstract page also opened. Checked the cost model with repetition factor poly(1/S) and 1/S² for QPE in Section 2.2, the orthogonality-catastrophe argument and its qualification in Section 2.3.1, Slater-determinant weights near 10⁻⁷ for FeMoco, adiabatic times varying over eight orders of magnitude, and the conclusion on classical heuristics and exponential advantage." },
    { title: "Quantum Error-Corrected Computation of Molecular Energies", url: "https://arxiv.org/pdf/2505.09133", publisher: "arXiv:2505.09133, K. Yamamoto, Y. Kikuchi, D. Amaro, B. Criger et al. (Quantinuum), DOI 10.1103/m7j3-5sk6", note: "Opened 23 December 2026. Full-text PDF; abstract page also opened. Checked the H2-2 device, the [[7,1,3]] color code, single-ancilla phase estimation with k_max = 12 and 2,186 samples, up to 1,585 fixed and 7,202 conditional two-qubit gates, E = −1.136(13) hartree against E_FCI = −1.13731, the statement that the error exceeds chemical precision, and memory noise as the dominant error source." },
  ],
};
