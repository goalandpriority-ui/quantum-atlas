import type { DeepProfile } from "../deepTypes";

export const rebentrostQuantumSvm2014Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Five steps of the letter, each tied to an equation",
      body: [
        "The letter has no theorem statement, so it is easiest to check as a chain of five steps. Each step is a separate claim with its own assumption, and the headline scaling holds only if all five hold together. The list below follows the order of the paper and names the equation or passage where each step is made.",
      ],
      bullets: [
        "Reformulation (equations 4 and 5): training becomes F(b, α) = (0, y) with F = [[0, 1ᵀ], [1, K + γ⁻¹I]]. Exact and classical.",
        "Loading (the training state |χ⟩): the index register’s reduced state is K/tr K. Assumption: a quantum RAM answers in superposition in O(log MN) steps.",
        "Exponentiation (equation 3): a short partial swap with a fresh copy of K/tr K applies e^(−iK̂Δt) with error O(Δt²); time t to accuracy ε uses O(t²/ε) copies.",
        "Inversion (equations 6 to 8): HHL produces |b, α⟩ from eigenvalues with ε_K ≤ |λ| ≤ 1. Assumption: the discarded eigenvalues carry little of the label vector, or the low-rank answer is acceptable.",
        "Classification (equation 9 onward): an interference test gives P = ½(1 − ⟨ũ|x̃⟩). Assumption: ⟨ũ|x̃⟩ is not too small; the paper says it is O(1) in the usual non-sparse case.",
      ],
      after: [
        "The sections below put numbers on steps 1, 3, 4 and 5 with a four-point training set computed for this page, then look at what happened to steps 2 and 4 in later work. The site’s Quantum Support Vector Machine algorithm page works a separate twelve-point XOR example with a quantum feature map; this page uses the paper’s own choice, the plain linear kernel K = xᵢ·xⱼ, so that every number can be traced by hand.",
      ],
    },
    {
      heading: "Four training points, solved by hand: the system HHL would receive",
      body: [
        "Take four points in the plane: x₁ = (1, 3) and x₂ = (2, 4) labelled +1, and x₃ = (3, 1) and x₄ = (5, 2) labelled −1. These are illustrations chosen for this page. The linear kernel is the table of dot products: K₁₁ = 1 + 9 = 10, K₁₂ = 2 + 12 = 14, K₁₃ = 3 + 3 = 6, K₁₄ = 5 + 6 = 11, and so on, giving rows (10, 14, 6, 11), (14, 20, 10, 18), (6, 10, 10, 17) and (11, 18, 17, 29). Because every vector has only two components, K has rank 2: its eigenvalues are 58.918, 10.082, 0 and 0.",
        "With γ = 1 the matrix F is 5 × 5. Its first row is (0, 1, 1, 1, 1) and the lower block is K with 1 added on the diagonal, so the diagonal reads 0, 11, 21, 11, 30 and tr F = 73. Solving F(b, α) = (0, 1, 1, −1, −1) in NumPy gives b = −0.2108 and α = (0.1622, 0.0432, −0.2162, 0.0108). The first row of the system forces Σαⱼ = 0, and indeed 0.1622 + 0.0432 − 0.2162 + 0.0108 = 0.",
        "The hyperplane is w = Σαⱼxⱼ = (−0.3459, 0.4649), so the classifier is f(x) = −0.3459x₁ + 0.4649x₂ − 0.2108. On the training points it returns 0.8378, 0.9568, −0.7838 and −1.0108, all with the right sign. The least-squares form does not insist on yⱼf(xⱼ) ≥ 1; it pulls every value towards exactly ±1 and pays γeⱼ²/2 for each miss, where eⱼ = 1 − yⱼf(xⱼ).",
        "Two features of the solution surprise readers used to the standard SVM. First, every point has a non-zero weight: least-squares SVMs are not sparse, so there are no special support vectors. Second, the sign of αⱼ need not match the label. Point 4 is labelled −1 but has α₄ = +0.0108, because it overshoots (f = −1.0108, e₄ = −0.0108) and the optimality condition is αⱼ = γyⱼeⱼ = 1 × (−1) × (−0.0108). The table checks that condition for all four points.",
      ],
      table: {
        caption: "Least-squares SVM on four points with the linear kernel and γ = 1, computed for this page. The last column should equal αⱼ.",
        headers: ["Point", "Label yⱼ", "αⱼ", "f(xⱼ)", "eⱼ = 1 − yⱼf(xⱼ)", "γyⱼeⱼ"],
        rows: [
          ["(1, 3)", "+1", "0.1622", "0.8378", "0.1622", "0.1622"],
          ["(2, 4)", "+1", "0.0432", "0.9568", "0.0432", "0.0432"],
          ["(3, 1)", "−1", "−0.2162", "−0.7838", "0.2162", "−0.2162"],
          ["(5, 2)", "−1", "0.0108", "−1.0108", "−0.0108", "0.0108"],
        ],
      },
      code: {
        caption: "The four-point system, its condition number and one swap-test readout. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3; the output is shown below the listing.",
        lines: [
          "X = np.array([[1, 3], [2, 4], [3, 1], [5, 2]], dtype=float)",
          "y = np.array([1, 1, -1, -1], dtype=float)",
          "M, gamma = len(y), 1.0",
          "K = X @ X.T                                  # linear kernel",
          "F = np.zeros((M + 1, M + 1)); F[0, 1:] = F[1:, 0] = 1",
          "F[1:, 1:] = K + np.eye(M) / gamma",
          "b, *alpha = np.linalg.solve(F, np.r_[0, y]); alpha = np.array(alpha)",
          "lam = np.linalg.eigvalsh(F / np.trace(F))",
          "x = np.array([1.5, 2.5])                     # query point",
          "f = b + alpha @ (X @ x)",
          "Nu = b**2 + np.sum(alpha**2 * (X**2).sum(1)); Nx = M * (x @ x) + 1",
          "P = 0.5 * (1 - f / np.sqrt(Nu * Nx))         # swap-test probability",
          "# b = -0.2108  alpha = [ 0.1622  0.0432 -0.2162  0.0108]",
          "# cond(F) = 252.5",
          "# eig(F/trF) = [-0.0033  0.0137  0.016   0.1519  0.8217]  kappa_eff = 307.3",
          "# f(x) = 0.4324  P = 0.4595  label +1",
          "# runs to resolve P from 1/2: 152",
        ],
      },
      after: [
        "The listing is a condensed copy of the script that was run; the saved script has the same statements on separate lines plus the print calls whose output appears in the comment lines.",
      ],
    },
    {
      heading: "The same data as a density matrix, and one swap step checked numerically",
      body: [
        "Step 2 of the letter says the kernel can be loaded without computing any dot product. For the four points, the norms are √10 = 3.162, √20 = 4.472, √10 and √29 = 5.385, so N_χ = 10 + 20 + 10 + 29 = 69, which equals tr K. Writing out |χ⟩ as a 4 × 2 array of amplitudes (row i is xᵢ/√69) and tracing out the column index gives exactly K/69, checked to machine precision. The result has eigenvalues 0.8539 and 0.1461 and two zeros, and purity tr ρ² = 0.750: it is a mixed state of two qubits, and its two non-zero eigenvalues are the two principal components of the data.",
        "Step 3 replaces the hard problem of simulating a dense matrix with a sequence of partial swaps. To check the error term, the swap Hamiltonian S on two four-dimensional registers was exponentiated exactly with SciPy, applied to K/69 ⊗ σ with σ a pure test state (the label vector restricted to the four weight entries), and the first register was traced out. The table compares the result with the ideal e^(−iK̂Δt)σe^(iK̂Δt) in trace distance.",
      ],
      table: {
        caption: "Density-matrix exponentiation for the four-point kernel K/69, computed for this page with exact matrix exponentials. Error is trace distance to the ideal evolution.",
        headers: ["Step size Δt", "Error after one step", "Error ÷ Δt²", "Copies used for t = 1", "Error after reaching t = 1"],
        rows: [
          ["0.1", "0.00849", "0.849", "10", "0.0812"],
          ["0.05", "0.00213", "0.851", "20", "0.0416"],
          ["0.025", "0.00053", "0.852", "40", "0.0210"],
        ],
      },
      after: [
        "The error per step is very close to 0.85Δt², so halving the step quarters the error, and the total error for a fixed time t falls as 1/n with the number of copies n. That is the paper’s statement that T = O(t²/ε) copies reach accuracy ε. The catch is the size of t. HHL needs t of order κ_eff/ε to resolve eigenvalues near ε_K, so the copy count is of order κ_eff²/ε³: with κ_eff = 10 and ε = 0.1 that is about 10⁵ copies of K/tr K, and with κ_eff = 100 and ε = 0.01 about 10¹⁰, each one a fresh call to the quantum memory (orders of magnitude computed for this page, constants dropped).",
      ],
    },
    {
      heading: "Where κ_eff comes from: the regulariser, the border row and the cutoff",
      body: [
        "The four-point matrix F has eigenvalues −0.2376, 1, 1.1712, 11.0858 and 59.9806, so its condition number is 59.98/0.2376 = 252.5. Each eigenvalue has a source that can be read off. The two large ones are the kernel’s principal components, shifted by 1/γ. Because K has rank 2, its null space is two-dimensional and K + γ⁻¹I has the eigenvalue 1/γ = 1 there twice; bordering by the row of ones leaves one of these at exactly 1 and mixes the other with the border, producing 1.1712 and the single negative eigenvalue −0.2376 that the paper says is tied to the offset b.",
        "The quantum routine works with F̂ = F/73, whose eigenvalue magnitudes run from 0.0033 to 0.8217. To invert every component the cutoff must sit below 0.0033, so κ_eff ≥ 307. Changing γ moves the floor in both directions, which the table shows: a small γ lifts the null-space eigenvalues to 1/γ but inflates the trace; a large γ drives them down to 1/γ. For these four points γ = 1 happens to be near the best value.",
      ],
      table: {
        caption: "Effect of the least-squares penalty γ on the four-point system, computed for this page.",
        headers: ["γ", "Eigenvalues of F", "Condition number of F", "tr F", "Smallest |eigenvalue| of F/tr F", "κ_eff to keep all"],
        rows: [
          ["0.1", "−0.078, 10, 10.02, 20.08, 68.97", "889.8", "109.0", "0.00071", "1,406"],
          ["1", "−0.238, 1, 1.171, 11.09, 59.98", "252.5", "73.0", "0.00325", "307"],
          ["10", "−0.452, 0.1, 0.484, 10.19, 59.08", "590.8", "69.4", "0.00144", "694"],
          ["100", "−0.491, 0.01, 0.433, 10.10, 58.99", "5,899", "69.04", "0.00014", "6,904"],
        ],
      },
      after: [
        "The cutoff is the paper’s way out. Setting ε_K = 0.01 on the γ = 1 system drops only the eigenvalue −0.0033, which carries 0.04% of the weight of the normalised label vector, yet the computed solution’s overlap with the exact one falls to 0.8775, because that small eigenvalue would have been multiplied by 1/0.0033 ≈ 307. Setting ε_K = 0.05 keeps just the two principal components, drops 1.8% of the weight, and leaves an overlap of only 0.5154 with the exact least-squares answer. All four training points are still classified correctly in both cases. The cutoff does not approximate the least-squares SVM so much as replace it with a different, lower-rank classifier.",
      ],
    },
    {
      heading: "Reading out a label: how many runs the interference test needs",
      body: [
        "The trained state |b, α⟩ is not a list of numbers, so each query is answered statistically. The paper’s normalisations are N_ũ = b² + Σₖαₖ²|xₖ|² and N_x̃ = M|x|² + 1, and the overlap is (b + Σₖαₖ xₖ·x)/√(N_ũN_x̃), the classifier output divided by a normalisation. For the four-point solution N_ũ = 0.8157. To decide the label one needs to know whether P is above or below ½, which takes roughly P(1 − P)/(P − ½)² runs for a one-standard-error separation.",
        "For the query (1.5, 2.5), N_x̃ = 4 × 8.5 + 1 = 35, the classifier output is f = 0.4324, the overlap is 0.4324/√(0.8157 × 35) = 0.0809, and P = 0.4595. That needs about 152 runs. An explicit construction of the two 15-dimensional states |ũ⟩ and |x̃⟩ and the ancilla projection gave the same P to 15 digits. Points near the boundary cost far more, as the table shows, because the run count grows as the inverse square of the classifier output.",
      ],
      table: {
        caption: "Swap-test readout for four query points on the four-point model with γ = 1, computed for this page. Runs means P(1 − P)/(P − ½)², a one-standard-error separation.",
        headers: ["Query x", "Classifier output f(x)", "N_x̃", "Overlap ⟨ũ|x̃⟩", "P", "Label", "Runs"],
        rows: [
          ["(1.5, 2.5)", "0.4324", "35.0", "0.0809", "0.4595", "+1", "152"],
          ["(3.5, 1.5)", "−0.7243", "59.0", "−0.1044", "0.5522", "−1", "91"],
          ["(2.0, 2.2)", "0.1200", "36.4", "0.0220", "0.4890", "+1", "2,059"],
          ["(2.5, 2.5)", "0.0865", "51.0", "0.0134", "0.4933", "+1", "5,561"],
        ],
      },
      after: [
        "Each of those runs consumes a fresh copy of |b, α⟩, which in turn means re-running training, because a quantum state cannot be copied. The paper’s cost for one classification therefore multiplies the training cost by the run count. That multiplication is not hidden in the letter, but it is absent from the headline.",
      ],
    },
    {
      heading: "Growing M: the overlap and the condition number pull in opposite directions",
      body: [
        "To see how steps 4 and 5 behave as the data grow, this page made larger training sets from the same four points: 10, 100 and 1,000 noisy copies of each (Gaussian noise of standard deviation 0.3, random seed 7), giving M = 40, 400 and 4,000. The query stayed at (1.5, 2.5), and 200 further noisy points served as a test set. Three settings were compared.",
        "With γ fixed at 1 and no cutoff, the smallest eigenvalue of F stays at 1/γ = 1 while tr F grows in proportion to M, so κ_eff equals tr F: 715, 7,252 and 73,647 for M = 40, 400 and 4,000. That is the O(M) condition number the paper warns about. Worse, the overlap collapses: 0.0809, 0.0052, 0.0005 and 0.000045. The reason is that the weights αⱼ = γyⱼeⱼ do not shrink, because the noisy points cannot all be fitted to exactly ±1, so N_ũ grows like M alongside N_x̃ and their product grows like M². Resolving the label at M = 4,000 would take about 5 × 10⁸ runs.",
        "Shrinking γ as 4/M keeps the weights small and the overlap healthier (0.044, 0.036 and 0.013), but the floor 1/γ now rises while the trace grows faster, and κ_eff climbs to 3,422, 151,221 and about 1.3 × 10⁷. Only the cutoff escapes both problems. With γ = 1 and ε_K = 0.01, so κ_eff = 100 at every size, the algorithm keeps 2 of the M + 1 eigenvalues for M ≥ 40, the overlap stays near 0.11, about 70 to 81 runs label the query, and all 200 test points are classified correctly.",
      ],
      table: {
        caption: "Noisy copies of the four points, query (1.5, 2.5), computed for this page. Runs as defined in the previous table.",
        headers: ["M", "γ = 1, no cutoff: κ_eff", "γ = 1, no cutoff: overlap", "γ = 4/M: κ_eff", "γ = 4/M: overlap", "Cutoff ε_K = 0.01: eigenvalues kept", "Cutoff: overlap with exact α", "Cutoff: runs"],
        rows: [
          ["4", "307", "0.0809", "307", "0.0809", "4 of 5", "0.8775", "147"],
          ["40", "715", "0.0052", "3,422", "0.0440", "2 of 41", "0.0523", "70"],
          ["400", "7,252", "0.0005", "151,221", "0.0363", "2 of 401", "0.0044", "77"],
          ["4,000", "73,647", "0.000045", "1.3 × 10⁷", "0.0128", "2 of 4,001", "0.0004", "81"],
        ],
      },
      after: [
        "The cutoff column shows exactly what the paper’s condition means. The truncated weight vector α has almost no overlap with the exact least-squares one (0.0004 at M = 4,000), yet the classifier is nearly unchanged: at M = 40 the hyperplane is w = (−0.4026, 0.4733) with the cutoff against (−0.3783, 0.5041) exactly. The discarded components of α lie in the null space of the data matrix, where they change nothing in w = Σαⱼxⱼ. The kept part is a two-parameter linear classifier, because a linear kernel on two features has rank 2. A classical computer finds such a classifier by solving a 2 × 2 or 3 × 3 system, and the quantum-inspired algorithms of 2018 and 2019 exploit the same low-rank structure without solving the full system at all.",
        "The post-selection step adds its own cost. With the rotation constant set to ε_K, the ancilla succeeds with probability about 0.0047 in the cutoff runs, so roughly 200 attempts, or about 15 with amplitude amplification, are needed per copy of |b, α⟩ (computed for this page). This is the O(κ_eff) repetition factor in the paper’s κ_eff³ estimate.",
      ],
    },
    {
      heading: "The paper’s cost formulas at three data sizes",
      body: [
        "The table evaluates the cost expressions the paper prints, with every constant set to 1, for three illustrative data sizes. It shows why the claim attracted attention and also why the factors that do not depend on M and N matter. The classical figures use the paper’s own expressions, with ε = 0.01 in the logarithm of the dual SVM; the quantum figures use O(κ_eff³ε⁻³ log₂ MN) for two choices of κ_eff and ε.",
      ],
      table: {
        caption: "Paper’s cost expressions evaluated with constants set to 1, computed for this page. These are step counts for comparing growth rates, not run times, and the quantum column assumes a quantum RAM.",
        headers: ["M (training points)", "N (features)", "Classical least-squares, M³", "Classical dual, ln(100) M²(N + M)", "log₂ MN", "Quantum, κ_eff = 10, ε = 0.1", "Quantum, κ_eff = 100, ε = 0.01"],
        rows: [
          ["10³", "10²", "1.0 × 10⁹", "5.1 × 10⁹", "16.6", "1.7 × 10⁷", "1.7 × 10¹³"],
          ["10⁶", "10³", "1.0 × 10¹⁸", "4.6 × 10¹⁸", "29.9", "3.0 × 10⁷", "3.0 × 10¹³"],
          ["10⁹", "10⁴", "1.0 × 10²⁷", "4.6 × 10²⁷", "43.2", "4.3 × 10⁷", "4.3 × 10¹³"],
        ],
      },
      after: [
        "Read the rows down, not across. The quantum columns grow by less than a factor of 3 while M grows a millionfold, which is the logarithmic scaling. But the move from κ_eff = 10, ε = 0.1 to κ_eff = 100, ε = 0.01 multiplies the quantum count by a million, and at a thousand training points the more demanding quantum setting is four orders of magnitude above the classical cubic count. Three further costs sit outside these expressions: each quantum step is a fault-tolerant logical operation, much slower than a classical floating-point step; each step needs fresh copies of the kernel state from the memory; and each classification needs many repetitions, as the previous section showed.",
      ],
    },
    {
      heading: "Experiments and classical rivals since 2014",
      body: [
        "Later work went in three directions: a small experiment that followed the paper step by step, classical algorithms that matched its scaling under the same kind of data access, and a near-term reinterpretation of the quantum SVM as a kernel estimator. The table lists the main items with what each source reports.",
      ],
      table: {
        caption: "Follow-up work on the 2014 quantum SVM, as reported by each source on the page opened for this summary.",
        headers: ["Year", "Authors", "What they did", "Reported numbers or conclusion"],
        rows: [
          ["2015 (preprint 2014)", "Li, Liu, Xu, Du (USTC)", "Four-qubit NMR run of the least-squares QSVM in ¹³C-iodotrifluoroethylene, with b = 0, γ = 2 and a 2 × 2 kernel", "2 training images (printed 6 and 9), 8 handwritten test digits, results reported to accord with human reading; matrix inversion compiled into a 20 ms GRAPE pulse"],
          ["2015", "Aaronson", "Commentary in Nature Physics on HHL-based machine learning", "Lists loading, exponentiation, condition number and output as the fine print; says SVMs inherit HHL’s caveats"],
          ["2019 (preprint 2018)", "Tang", "Classical ℓ²-sampling algorithm for low-rank recommendation", "Time O(poly(k) log mn), only polynomially slower than the quantum algorithm"],
          ["2019 (preprint 2018)", "Havlíček et al. (IBM)", "Quantum circuit estimates kernel entries; SVM trained classically", "Proposes a variational classifier and a kernel estimator for noisy devices"],
          ["2021 (preprint 2019)", "Ding, Bao, Huang", "Quantum-inspired classical least-squares SVM using indirect sampling", "Polylogarithmic in data size for low-rank, low-κ data; on 10,000-dimensional data with 6,000 training and 5,000 test vectors, 91.45% test accuracy against 86.46% for LIBSVM in the rank-1 case"],
          ["2020 (preprint 2019)", "Chia, Gilyén, Li, Lin, Tang, Wang", "General sampling framework for close-to-low-rank matrices", "Lists support vector machines among the dequantized tasks; time independent of input dimension"],
          ["2021", "Schuld", "Analysis of supervised quantum models", "Many such models can be rewritten as SVMs with quantum kernels; kernel training should match or beat variational training"],
          ["2025 (preprint 2023)", "Jaques, Rattew", "Survey and critique of quantum RAM", "Most asymptotic quantum linear-algebra advantage disappears with active QRAM; passive QRAM rests on dubious physical assumptions"],
        ],
      },
      after: [
        "Two cautions on reading the table. Ding, Bao and Huang’s accuracy comparison is their own experiment on synthetic low-rank data with parameters far smaller than their theorem requires (they report theoretical subsample sizes of 1,656 rows and 259,973 columns for a 10,000 × 10,000 dataset at κ = 1, but used practical values much smaller); it shows the method works in practice, not that it beats standard SVMs in general. And the NMR experiment shows that the circuit structure can be run with high-fidelity pulses on a 2 × 2 problem; its kernel was obtained by tomography, so it says nothing about scaling.",
        "The review by Cerezo, Verdon, Huang, Cincio and Coles frames the open question that remains, where quantum machine learning can offer an advantage, and points mainly to quantum data in materials, biochemistry and high-energy physics, a different target from the classical big-data classification this letter addressed.",
      ],
    },
    {
      heading: "What the letter is often taken to say, and what it does say",
      body: [
        "The title and abstract are short, and several readings of them circulate that the body does not support. Each item below pairs a common reading with the text.",
      ],
      bullets: [
        "“Quantum computers train SVMs exponentially faster.” The letter gives a running time conditional on a quantum RAM, a bounded κ_eff and a fixed ε, and its abstract limits the exponential gain to cases where classical sampling needs polynomial time. Since 2019 classical sampling algorithms with polylogarithmic time are known for the low-rank case that the cutoff selects.",
                        "“The data must be sparse.” The opposite: the swap-based exponentiation is designed for dense kernel matrices, which is what separates this paper from earlier HHL applications. What it needs instead is low rank.",
        "“The SVM finds support vectors.” The least-squares SVM gives nearly every training point a weight; in the four-point example all four weights are non-zero and one has the opposite sign to its label.",
        "“It protects the privacy of the training data.” The letter only remarks that features stay hidden from the user; it offers no proof.",
      ],
      after: [
        "Open questions that later work has not closed: whether any useful classical dataset has a kernel that is far from low rank yet well conditioned after regularisation, which is what a genuine quantum advantage for this algorithm would need; whether a quantum RAM with O(log MN) access can be built at a cost that does not erase the gain; and how the run count for classification behaves on real data, which the four-point and noisy-copy experiments on this page suggest depends strongly on γ and the cutoff.",
      ],
    },
  ],
  refs: [
    { title: "Quantum support vector machine for big data classification", url: "https://arxiv.org/abs/1307.0471", publisher: "arXiv:1307.0471, P. Rebentrost, M. Mohseni, S. Lloyd; Physical Review Letters 113, 130503 (2014), DOI 10.1103/PhysRevLett.113.130503", note: "Opened 30 December 2026. Checked the title, the three authors, submission on 1 July 2013, version 3 of 10 July 2014, the DOI and the abstract. The full text at arxiv.org/pdf/1307.0471 was also opened: checked the affiliations, equation 3 (swap-based exponentiation, O(Δt²) error, T = O(t₀²/ε)), equations 4 and 5 (least-squares system and F), the training state |χ⟩ with N_χ and the partial trace K/tr K, the cutoff ε_K with κ_eff = 1/ε_K and the O(1/M) smallest eigenvalue, the training cost O(κ_eff³ε⁻³ log MN), the classical costs O(M³) and O(log(1/ε)M²(N + M)), the inner-product route O(log(1/ε)M³ + M² log N/ε), the Ω(M) lower bound, the swap-test probability and normalisations N_ũ and N_x̃, the QRAM assumption, the polynomial kernel O(d log N/ε), the privacy remark, Appendix A on the trace and Appendix C’s O(1/√M) error." },
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "arXiv:0811.3171, A. W. Harrow, A. Hassidim, S. Lloyd; DOI 10.1103/PhysRevLett.103.150502", note: "Opened 30 December 2026. Checked the authors, submission on 19 November 2008, the DOI and the abstract: poly(log N, κ) quantum time against O(N√κ) for the best classical method on sparse systems, and the restriction to estimating expectation values of the solution." },
    { title: "Quantum principal component analysis", url: "https://arxiv.org/abs/1307.0401", publisher: "arXiv:1307.0401, S. Lloyd, M. Mohseni, P. Rebentrost; DOI 10.1038/nphys3029", note: "Opened 30 December 2026. Checked the authors, submission on 1 July 2013 (the same day as the SVM paper), the DOI and the abstract: applying e^(−iρt) using multiple copies of ρ, and its use to find eigenvectors with the largest eigenvalues." },
    { title: "Experimental Realization of Quantum Artificial Intelligence", url: "https://arxiv.org/abs/1410.1054", publisher: "arXiv:1410.1054, Z. Li, X. Liu, N. Xu, J. Du; DOI 10.1103/PhysRevLett.114.140504", note: "Opened 30 December 2026. Checked the authors, submission on 4 October 2014, the DOI and the abstract. The full text at arxiv.org/pdf/1410.1054 was also opened: checked the ¹³C-iodotrifluoroethylene sample on a Bruker AV-400, the four qubit roles, M = 2 training images and 8 handwritten test digits, the two pixel-ratio features, b = 0 and γ = 2, the printed 6 as the +1 class, the 20 ms and 25 ms GRAPE pulses, kernel readout by tomography, and the USTC affiliations." },
    { title: "Read the fine print", url: "https://scottaaronson.com/papers/qml.pdf", publisher: "S. Aaronson, Nature Physics 11, 291–293 (2015), DOI 10.1038/nphys3272 (author’s copy)", note: "Opened 30 December 2026. Checked the four caveats (loading the input, applying e^(−iAt), the condition number, reading the output), the HHL running time of roughly log(n)κs/ε, the statement that the SVM algorithm and others inherit HHL’s caveats, and the citation of this paper as PRL 113, 130503. The Nature Physics article page was also opened to confirm volume 11, pages 291–293 and the DOI." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv:1807.04271, E. Tang; DOI 10.1145/3313276.3316310", note: "Opened 30 December 2026. Checked submission on 10 July 2018, the DOI and the abstract: ℓ²-norm sampling access, O(poly(k) log(mn)) time for sampling from a rank-k approximation, only polynomially slower than the quantum algorithm, and the conclusion that the Kerenidis–Prakash algorithm does not give an exponential speed-up." },
    { title: "Quantum-Inspired Support Vector Machine", url: "https://arxiv.org/abs/1906.08902", publisher: "arXiv:1906.08902, C. Ding, T.-Y. Bao, H.-L. Huang; DOI 10.1109/TNNLS.2021.3084467", note: "Opened 30 December 2026. Checked submission on 21 June 2019, version 5 of 16 March 2021, the DOI and the abstract. The full text at arxiv.org/pdf/1906.08902v5 was also opened: checked the low-rank, low-κ assumptions, the tree-based length-square sampling in place of qRAM, the b = 0 main analysis with an extension to b ≠ 0, the 10,000-dimensional experiments with 6,000 training and 5,000 test vectors, accuracies of 91.45% against 86.46% (LIBSVM) for rank 1 and 89.82% against 84.90% for the approximated high-rank case, and the theoretical subsample sizes 1,656 and 259,973." },
    { title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning", url: "https://arxiv.org/abs/1910.06151", publisher: "arXiv:1910.06151, N.-H. Chia, A. Gilyén, T. Li, H.-H. Lin, E. Tang, C. Wang; DOI 10.1145/3357713.3384314", note: "Opened 30 December 2026. Checked submission on 14 October 2019, the DOI and the abstract: support vector machines listed among the dequantized tasks, the close-to-low-rank condition, ℓ²-norm sampling assumptions and run time independent of input dimension." },
    { title: "Supervised learning with quantum enhanced feature spaces", url: "https://arxiv.org/abs/1804.11326", publisher: "arXiv:1804.11326, V. Havlíček, A. D. Córcoles, K. Temme, A. W. Harrow, A. Kandala, J. M. Chow, J. M. Gambetta; DOI 10.1038/s41586-019-0980-2", note: "Opened 30 December 2026. Checked the seven authors, submission on 30 April 2018, the DOI and the abstract: a variational quantum classifier and a quantum kernel estimator on a superconducting processor. The full text at arxiv.org/pdf/1804.11326 was also opened: checked the supplementary statement that the quantum computer is used only to estimate the kernel matrix, with the SVM dual solved classically, and the use of two qubits of a five-transmon device." },
    { title: "Supervised quantum machine learning models are kernel methods", url: "https://arxiv.org/abs/2101.11020", publisher: "arXiv:2101.11020, M. Schuld", note: "Opened 30 December 2026. Checked submission on 26 January 2021 and the abstract: many near-term and fault-tolerant quantum models can be recast as support vector machines with kernels that compare quantum states, and kernel-based training is argued to match or beat variational training." },
    { title: "Challenges and Opportunities in Quantum Machine Learning", url: "https://arxiv.org/abs/2303.09491", publisher: "arXiv:2303.09491, M. Cerezo, G. Verdon, H.-Y. Huang, L. Cincio, P. J. Coles; DOI 10.1038/s43588-022-00311-3", note: "Opened 30 December 2026. Checked the five authors, the DOI and the abstract: a review of quantum machine learning that names quantum data in materials, biochemistry and high-energy physics as likely applications and treats trainability and quantum advantage as open questions." },
    { title: "QRAM: A Survey and Critique", url: "https://quantum-journal.org/papers/q-2025-12-02-1922/", publisher: "S. Jaques, A. G. Rattew, Quantum 9, 1922 (2025), DOI 10.22331/q-2025-12-02-1922", note: "Opened 30 December 2026. Checked the authors and affiliations (Waterloo, Oxford), publication on 2 December 2025, the DOI and the abstract: the active versus passive QRAM distinction, the opportunity-cost argument that most asymptotic quantum linear-algebra advantage disappears with active QRAM, and the conclusion that cheap, scalable passive QRAM is unlikely with existing proposals." },
  ],
};
