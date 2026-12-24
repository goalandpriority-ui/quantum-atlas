import type { DeepProfile } from "../deepTypes";

export const quantumSupportVectorMachine: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What the 2013 least-squares QSVM paper actually claims",
      body: [
        "Rebentrost, Mohseni and Lloyd start from the least-squares SVM, a variant in which every training point is asked to satisfy yᵢ(wᵀφ(xᵢ) + b) = 1 − eᵢ and the squared slacks eᵢ² are penalised with weight γ/2. The inequality constraints of the ordinary SVM disappear, and the optimum is the solution of one linear system, their Eq. (5): F (b, α)ᵀ = (0, y)ᵀ with F = [[0, 1ᵀ], [1, K + γ⁻¹I]], an (M + 1) × (M + 1) matrix. The first row enforces Σαᵢ = 0, and the decision function is f(x) = Σαᵢk(xᵢ, x) + b, with the labels absorbed into α.",
        "Their quantum algorithm needs three oracles: one returning each training vector as a normalised state |xⱼ⟩, one returning its norm |xⱼ|, and one returning the labels. Calling them on a uniform superposition gives a state whose reduced density matrix, after the training register is traced out, is the normalised linear kernel K/tr K. The paper says a QRAM would use O(MN) hardware resources but only O(log MN) operations per access, and it says plainly that its quantum performance is “relative to these oracles”, a lower bound for the true complexity.",
        "The matrix F is dense, so the sparse Hamiltonian simulation used by HHL does not apply. Instead the paper simulates e^(−iF̂Δt) for F̂ = (J + K + γ⁻¹I)/tr F, with J the ones-border part of F, by letting the system interact with a fresh copy of the kernel density matrix through a small swap rotation: tracing out the copy leaves ρ − iΔt[K̂, ρ] + O(Δt²). Repeating this many times and wrapping it in phase estimation gives the eigenvalues of F̂; a controlled rotation by 1/λ and post-selection then leave the state |b, α⟩.",
        "The paper keeps only eigenvalues with ε_K ≤ |λ| ≤ 1 and defines κ_eff = 1/ε_K. It explains why: without a cutoff the smallest eigenvalue of F̂ is O(1/M), so the condition number is O(M) and the cost would no longer be logarithmic in M. With the cutoff, one run costs Õ(ε_K⁻² ε⁻³ log MN) and O(κ_eff) repetitions give the stated training cost O(κ_eff³ ε⁻³ log MN). For comparison the paper quotes O(M³) for the classical least-squares SVM and O(log(1/ε) M²(N + M)) for the classical dual SVM.",
        "Classification uses one more interference test. From |b, α⟩ and the training oracle one builds |ũ⟩, from the query one builds |x̃⟩, and an ancilla prepared in (|0⟩|ũ⟩ + |1⟩|x̃⟩)/√2 is measured in the state (|0⟩ − |1⟩)/√2. That outcome has probability P = ½(1 − ⟨ũ|x̃⟩); P below ½ means label +1. Estimating P to accuracy ε takes of order P(1 − P)/ε² repetitions, so 2,475 repetitions for P = 0.45 and ε = 0.01. The paper’s headline is logarithmic scaling in M and N; its own body keeps the factors κ_eff³ and ε⁻³ that the headline leaves out.",
      ],
    },
    {
      heading: "Twelve XOR points trained with a two-qubit kernel, point by point",
      body: [
        "The data set was made for this page so that its numbers can be checked. Twelve training points lie in [0, 2π]² and carry label +1 when (x₁ − π)(x₂ − π) > 0, so the lower-left and upper-right corners are +1 and the other two corners −1. The eight test points are (1.6, 1.9), (0.4, 0.5), (5.0, 4.6), (3.8, 5.9) with label +1 and (1.7, 3.6), (0.9, 5.8), (3.7, 2.2), (5.9, 1.3) with label −1. A further 500 test points were drawn uniformly with a fixed seed, keeping those with |(x₁ − π)(x₂ − π)| > 0.5; 49% carry label +1.",
        "The quantum kernel is Havlíček and co-authors’ two-qubit map with two layers, k(x, x′) = |⟨Φ(x)|Φ(x′)⟩|², computed from exact state vectors. Three entries were recomputed with Qiskit 2.6.3’s zz_feature_map with reps = 2 and agreed to six decimal places; Qiskit’s gates use the opposite sign of phase, which conjugates every state and leaves |⟨Φ|Φ′⟩|² unchanged. Two versions were trained: the raw map, and the map applied to x/4. For training points 1 and 4, which are about 4.33 apart, the raw kernel is 0.6403, the scaled kernel 0.0209 and the Gaussian kernel exp(−0.5 d²) 0.0001.",
        "Each SVM was trained by solving the dual problem with C = 10 using SciPy’s SLSQP routine, the bias was averaged over the support vectors with 0 < αᵢ < C, and the Karush–Kuhn–Tucker conditions were checked: Σαᵢyᵢ = 0 to eight decimals, and every free support vector sat at yᵢf(xᵢ) = 1.0000. The table lists the weights.",
      ],
      table: {
        caption: "Dual weights αᵢ for the twelve training points at C = 10. A blank weight (0) means the point is not a support vector; 10 means it is stuck at the bound. QuantumAtlas calculation, 24 December 2026, NumPy and SciPy.",
        headers: ["Point", "x = (x₁, x₂)", "Label", "α, raw quantum map", "α, quantum map on x/4", "α, Gaussian γ = 0.5"],
        rows: [
          ["1", "(1.0, 1.2)", "+1", "10 (bound)", "1.364", "0"],
          ["2", "(2.0, 0.6)", "+1", "1.242", "0.548", "0.954"],
          ["3", "(0.7, 2.3)", "+1", "1.828", "0.806", "1.259"],
          ["4", "(4.3, 4.0)", "+1", "8.759", "6.567", "0.332"],
          ["5", "(5.2, 3.8)", "+1", "9.244", "0", "0.881"],
          ["6", "(4.6, 5.5)", "+1", "1.396", "0", "0.789"],
          ["7", "(1.1, 4.4)", "−1", "10 (bound)", "2.660", "0"],
          ["8", "(2.2, 5.3)", "−1", "7.624", "0.424", "0.945"],
          ["9", "(0.5, 3.9)", "−1", "0", "1.212", "1.250"],
          ["10", "(4.1, 1.0)", "−1", "9.295", "3.553", "0.583"],
          ["11", "(5.4, 2.1)", "−1", "0", "1.436", "1.004"],
          ["12", "(4.8, 0.4)", "−1", "5.549", "0", "0.432"],
        ],
      },
      after: [
        "Read the scaled column as a check. The +1 weights add up to 9.285 and so do the −1 weights, as Σαᵢyᵢ = 0 demands. Their total, 18.57, equals ‖w‖² = 4.3093², which is what the optimality conditions give when no weight sits at the bound; the margin is 1/‖w‖ = 0.2321 and the full gap between the two margin lines is 0.4641 in feature-space units. Point 4 carries the largest weight, 6.567, because it is the +1 point closest to the centre (π, π) where the classes meet.",
        "The raw map tells a different story. Two points, 1 and 7, hit the bound C; point 1 is even on the wrong side (f = −1.132), so training accuracy is 11 of 12. The margin shrinks to 0.1546 and the dual objective rises to 44.02 against 9.285 for the scaled map, a sign that the optimiser is fighting the kernel. The off-diagonal kernel values of the raw map range from 0.018 to 0.977 with mean 0.496, almost unrelated to distance, so the SVM cannot tell near from far.",
        "On the eight test points the scaled quantum model gives scores 1.229, 1.119, 2.001, 0.871, −0.484, −1.814, 0.142 and −1.904. Only (3.7, 2.2), a −1 point near the centre, is misclassified, at +0.142. The Gaussian model gets all eight right, with correctly signed scores between 0.346 and 1.263 in size.",
      ],
    },
    {
      heading: "Scorecard: raw map, scaled map and a Gaussian kernel on the same data",
      body: [
        "The table puts the three kernels side by side, for the hinge-loss SVM and for the least-squares SVM with γ = 10 that the 2013 quantum algorithm would solve. Because every kernel here has k(x, x) = 1, each feature vector has unit length and the margins can be compared directly. On the 500-point set an accuracy near 95% has a standard error of about 1 percentage point.",
      ],
      table: {
        caption: "Twelve-point XOR data, C = 10 for the SVM and γ = 10 for the least-squares SVM. QuantumAtlas calculation, 24 December 2026; these numbers describe this data set and these kernels only.",
        headers: ["Quantity", "Quantum map, raw x", "Quantum map, x/4", "Gaussian, γ = 0.5"],
        rows: [
          ["Mean off-diagonal kernel value", "0.496", "0.361", "0.084"],
          ["Support vectors (at bound C)", "10 (2)", "9 (0)", "10 (0)"],
          ["Margin 1/‖w‖", "0.1546", "0.2321", "0.3444"],
          ["Training accuracy", "11/12", "12/12", "12/12"],
          ["Test accuracy, 8 points", "3/8", "7/8", "8/8"],
          ["Test accuracy, 500 points", "50.8%", "95.0%", "100%"],
          ["Least-squares SVM, 500 points", "48.8%", "95.4%", "100%"],
          ["Condition number of F", "81.7", "62.4", "16.3"],
        ],
      },
      code: {
        caption: "The scaled-map SVM of this section in 23 lines. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1; the two output lines follow the code.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import minimize",
          "H = np.kron([[1, 1], [1, -1]], [[1, 1], [1, -1]]) / 2",
          "z1, z2 = np.array([1, 1, -1, -1]), np.array([1, -1, 1, -1])",
          "def state(x):  # Havlicek et al. two-qubit map, two layers",
          "    D = np.diag(np.exp(1j*(x[0]*z1 + x[1]*z2 + (np.pi-x[0])*(np.pi-x[1])*z1*z2)))",
          "    return D @ H @ D @ H @ np.array([1, 0, 0, 0])",
          "def kernel(A, B, s=0.25):",
          "    SA = np.array([state(s*a) for a in A]); SB = np.array([state(s*b) for b in B])",
          "    return np.abs(SA.conj() @ SB.T)**2",
          "X = np.array([[1.0,1.2],[2.0,0.6],[0.7,2.3],[4.3,4.0],[5.2,3.8],[4.6,5.5],",
          "              [1.1,4.4],[2.2,5.3],[0.5,3.9],[4.1,1.0],[5.4,2.1],[4.8,0.4]])",
          "y = np.array([1.0]*6 + [-1.0]*6); C = 10.0",
          "Q = np.outer(y, y) * kernel(X, X)",
          "r = minimize(lambda a: 0.5*a@Q@a - a.sum(), np.zeros(12), jac=lambda a: Q@a - 1,",
          "             method='SLSQP', bounds=[(0, C)]*12, options={'ftol': 1e-14},",
          "             constraints=[{'type': 'eq', 'fun': lambda a: a@y, 'jac': lambda a: y}])",
          "a = np.where(r.x > 1e-7, r.x, 0); sv = a > 1e-6",
          "b = np.mean(y[sv] - (a*y) @ kernel(X, X[sv]))",
          "T = np.array([[1.6,1.9],[0.4,0.5],[5.0,4.6],[3.8,5.9],[1.7,3.6],[0.9,5.8],[3.7,2.2],[5.9,1.3]])",
          "f = (a*y) @ kernel(X, T) + b",
          "print('support vectors:', np.flatnonzero(sv), ' margin 1/|w|:', round(1/np.sqrt(a@Q@a), 4))",
          "print('b:', round(b, 4), ' test scores:', np.round(f, 3))",
          "# support vectors: [ 0  1  2  3  6  7  8  9 10]  margin 1/|w|: 0.2321",
          "# b: -0.3463  test scores: [ 1.229  1.119  2.001  0.871 -0.484 -1.814  0.142 -1.904]",
        ],
      },
      after: [
        "On this data the classical kernel wins on every row. That is not a verdict on quantum kernels in general: the data follow a simple smooth rule, which is exactly what a Gaussian kernel is built for. It does show two things a reader should expect from any QSVM paper: a quantum feature map has hyperparameters, here the input scale, that matter more than the circuit itself, and a well-tuned classical kernel is the baseline to beat.",
      ],
    },
    {
      heading: "The same twelve points as a linear system: what HHL would be handed",
      body: [
        "For the scaled quantum kernel, the least-squares matrix F is 13 × 13. Only its corner entry is zero, so 168 of its 169 entries are non-zero: the matrix is as dense as a matrix can be. Its eigenvalues run from −1.809 to 6.915; the one negative eigenvalue comes from the border row of ones, which makes F indefinite even though K is positive semidefinite. The smallest eigenvalue magnitude is 0.111, just above the regulariser 1/γ = 0.1, and the condition number is 62.4. The trace of F is 12 × 1.1 = 13.2 for all three kernels, because every diagonal kernel entry is 1.",
        "The quantum algorithm works with F̂ = F/tr F, whose eigenvalue magnitudes therefore lie between 0.0084 and 0.524. To keep every eigen-component, the cutoff ε_K must be below 0.0084, so κ_eff is at least 119. With the Gaussian kernel the corresponding numbers are a condition number of 16.3 and a smallest normalised eigenvalue of 0.0215.",
      ],
      table: {
        caption: "What the least-squares QSVM route would need for this 12-point problem, set against the 2013 paper’s assumptions. Example values are QuantumAtlas calculations; runtime products use ε = 0.01 as an illustration and drop constants.",
        headers: ["Requirement", "This example (quantum map on x/4)", "What Rebentrost et al. assume", "Consequence"],
        rows: [
          ["Condition number", "κ(F) = 62.4; κ_eff ≥ 119 to keep all components of F̂", "Eigenvalues of F̂ in [ε_K, 1], κ_eff = 1/ε_K", "κ_eff³/ε³ ≈ 1.7 × 10¹² at κ_eff = 119, ε = 0.01"],
          ["Sparsity", "168 of 169 entries non-zero", "No sparsity; density-matrix exponentiation instead", "Cost needs many copies of the kernel state, each from QRAM"],
          ["Input", "24 numbers, typed in by hand", "QRAM with O(MN) hardware and O(log MN) access", "Loading classically already takes time of order MN"],
          ["Kernel", "Two-qubit quantum kernel, rank ≤ 16", "Linear kernel from the data oracles; other kernels via extensions", "The quantum kernel would itself need a circuit inside the oracle"],
          ["Output", "13 amplitudes of |b, α⟩", "Quantum state, used only through the interference test", "Each label costs about P(1 − P)/ε² runs; listing α needs at least 13 runs times the precision cost"],
        ],
      },
      after: [
        "The product in the first row is 119³ × 10⁶ ≈ 1.7 × 10¹², a step count before constant factors, for a system NumPy solves instantly. The row shows which quantity, κ_eff, controls the bill.",
      ],
    },
    {
      heading: "Growing M: why κ grows with the data, why the rank stops at 16, and what the cutoff throws away",
      body: [
        "To see the scaling, training sets of M = 12 to 384 points were drawn at random from the same XOR rule (one seed per M), and the least-squares system was built for the scaled quantum kernel and for the Gaussian kernel with γ = 10. Two patterns appear. First, once M exceeds the kernel’s rank the smallest normalised eigenvalue is 1/(11M) to three figures: the regulariser puts an eigenvalue floor of 1/γ = 0.1 under K, and dividing by tr F = 1.1M gives 0.1/(1.1M). For M = 384 that is 2.37 × 10⁻⁴, matching the computed value, so κ_eff grows linearly in M unless the cutoff throws components away, exactly as the 2013 paper warns.",
        "Second, the quantum kernel matrix has rank 16 from M = 24 on. That is forced: |⟨Φ(x)|Φ(x′)⟩|² = tr(ρρ′) with ρ = |Φ(x)⟩⟨Φ(x)|, and 4 × 4 Hermitian matrices form a 16-dimensional real space, so no Gram matrix of a two-qubit kernel can have rank above 16. The Gaussian kernel’s numerical rank keeps growing, to 149 at M = 384.",
      ],
      table: {
        caption: "Least-squares SVM with γ = 10 on random XOR training sets. Rank is numerical rank with tolerance 10⁻⁸M; accuracy is on the fixed 500-point test set. QuantumAtlas calculation, 24 December 2026.",
        headers: ["M", "Quantum x/4: rank K", "Quantum x/4: κ(F)", "Quantum x/4: min |λ(F̂)|", "Quantum x/4: accuracy", "Gaussian: rank K", "Gaussian: κ(F)", "Gaussian: accuracy"],
        rows: [
          ["12", "12", "64.5", "8.04 × 10⁻³", "70.4%", "12", "42.8", "94.8%"],
          ["24", "16", "139.3", "3.79 × 10⁻³", "88.0%", "24", "68.1", "98.6%"],
          ["48", "16", "226.4", "1.89 × 10⁻³", "99.2%", "48", "107.9", "100%"],
          ["96", "16", "426.9", "9.47 × 10⁻⁴", "95.6%", "92", "180.3", "98.4%"],
          ["192", "16", "770.6", "4.73 × 10⁻⁴", "98.4%", "132", "313.4", "100%"],
          ["384", "16", "1,530.9", "2.37 × 10⁻⁴", "99.2%", "149", "518.8", "100%"],
        ],
      },
      after: [
        "A rank-16 kernel means that most of the eigenvalues of F̂ sit at the floor 1/(11M), and the eigenvectors there lie in the null space of K: adding any of them to α changes no prediction, because Σαᵢk(xᵢ, x) only sees the part of α that K can see. Yet the exact least-squares solution puts a lot of its length there. At M = 96, 97.9% of ‖(b, α)‖² lies in the null space of K; at M = 384, 99.8%. A quantum state |b, α⟩ prepared without a cutoff would spend almost all its amplitude on directions that carry no information about labels.",
        "The cutoff ε_K removes those directions. The second table applies it to the exact eigen-decomposition: components of |y⟩ along eigenvalues below ε_K are dropped, and the rest are divided by λ as HHL would. The truncated state is almost orthogonal to the exact solution at large M, yet it classifies as well or better. So the cutoff is not only a cost saving: for low-rank kernels it is what makes the output useful, and it is also exactly the low-rank regime that classical sampling algorithms handle well.",
      ],
    },
    {
      heading: "The eigenvalue cutoff on 12, 96 and 384 points",
      body: [
        "The numbers below use the scaled quantum kernel and γ = 10. “Kept” counts eigenvalues of F̂ with |λ| ≥ ε_K; “weight dropped” is the squared length of the normalised right-hand side |y⟩ along the discarded eigenvectors; “overlap” is |⟨truncated|exact⟩| for the normalised solution vectors; accuracy is on the fixed 500-point test set.",
      ],
      table: {
        caption: "Effect of the cutoff ε_K on the least-squares solution. QuantumAtlas calculation, 24 December 2026, exact linear algebra standing in for an ideal HHL run.",
        headers: ["M", "ε_K (κ_eff)", "Eigenvalues kept", "Weight of |y⟩ dropped", "Overlap with exact solution", "Accuracy, 500 points"],
        rows: [
          ["12", "0.05 (20)", "6 of 13", "0.157", "0.361", "87.0%"],
          ["12", "0.01 (100)", "11 of 13", "0.028", "0.662", "94.8%"],
          ["12", "0.001 (1,000)", "13 of 13", "0", "1.000", "95.4%"],
          ["96", "0.05 (20)", "5 of 97", "0.268", "0.020", "90.2%"],
          ["96", "0.01 (100)", "12 of 97", "0.175", "0.033", "96.4%"],
          ["96", "0.001 (1,000)", "17 of 97", "0.142", "0.145", "95.6%"],
          ["384", "0.05 (20)", "6 of 385", "0.412", "0.004", "89.6%"],
          ["384", "0.01 (100)", "11 of 385", "0.199", "0.007", "100%"],
          ["384", "0.001 (1,000)", "17 of 385", "0.175", "0.044", "99.2%"],
        ],
      },
      after: [
        "Two readings follow. With ε_K = 0.01 the cost factor κ_eff³/ε³ is 10⁶ × 10⁶ = 10¹² at ε = 0.01, whatever M is, which is the sense in which the quantum cost is logarithmic in M. But the model it produces is a rank-limited least-squares fit with about 11 effective directions, which a classical computer can also find cheaply once it knows the data are low rank. And in this example the 17 eigenvalues kept at ε_K = 0.001 match the 16-dimensional kernel plus the border row, so the cutoff recovers the rank-16 structure that the tr(ρρ′) argument predicts.",
      ],
    },
    {
      heading: "Hardware runs: NMR in 2014, IBM transmons in 2018, Sycamore in 2021",
      body: [
        "Every hardware QSVM checked for this page is small and designed to show the pipeline working. The table gives the authors’ own reported values.",
      ],
      table: {
        caption: "QSVM hardware runs as reported by their authors. Sources: arXiv:1410.1054, arXiv:1804.11326 and arXiv:2101.09581, each opened 24 December 2026.",
        headers: ["Year (arXiv)", "Group", "Device and qubits", "Task and data", "Reported result", "What it shows"],
        rows: [
          ["2014", "Li, Liu, Xu, Du (USTC)", "NMR, 4 qubits: one ¹³C and three ¹⁹F spins of iodotrifluoroethylene", "Least-squares QSVM, linear kernel, 2 training digits (6, 9), 2 features, 8 handwritten test digits", "Classifications agree with human observation; no error rate given", "The least-squares pipeline on a 2 × 2 kernel"],
          ["2018", "Havlíček et al. (IBM)", "5 transmons, 2 used", "Kernel estimator and variational classifier; 20 points per label for training and for each test set, labels built from the feature map, gap Δ = 0.3", "Kernel method 100%, 100% and 94.75% on three data sets; 50,000 shots per kernel entry; zero-noise extrapolation", "Kernel QSVM works on noisy hardware for data built to suit it"],
          ["2021", "Peters et al. (Waterloo, Fermilab, Google)", "Sycamore, 23 active qubits; runs on 10, 14 and 17", "Kernel SVM on 67-feature simulated supernova data (types II and Ia), 210 training and 70 test points", "Competitive with noiseless simulation and comparable classical methods; one 14-qubit case 64.3% with readout correction, 61.4% without; 5,000 repetitions per circuit", "Larger kernels can be estimated; authors say the circuits are not candidates for advantage"],
        ],
      },
      after: [
        "The NMR numbers can be checked by hand. Li and co-authors give the features of the printed 6 as (0.9872, 0.1595) and of the 9 as (0.3544, 0.9351); both vectors have length 1.000 to four decimals and their dot product is 0.499, so the exact normalised kernel is K/tr K = [[0.5, 0.2495], [0.2495, 0.5]]. The paper reports the tomographically measured matrix [[0.5065, 0.2425], [0.2425, 0.4935]], within 0.007 of the exact values in every entry. With γ = 2 and no offset the matrix to invert, K + I/2, has eigenvalues 1.001 and 1.999, a condition number of 2.",
        "Havlíček and co-authors state that their labels were generated from the same kind of circuit as the feature map, with a gap of Δ = 0.3 between classes. Peters and co-authors add an honest cost figure: about 50,000 repetitions per kernel element are typically needed to match noiseless cross-validated accuracy, against the 5,000 they used. At 50,000 shots, a kernel value near 0.5 has standard error √(0.25/50,000) ≈ 0.0022; building the 66 training entries and 72 support-vector–test entries of this page’s example would take 6.9 million shots.",
      ],
    },
    {
      heading: "Dequantization: classical algorithms with the same scaling for low-rank data",
      body: [
        "Ding, Bao and Huang (arXiv:1906.08902) take the least-squares QSVM head on. Their abstract describes a quantum-inspired classical least-squares SVM that classifies in time logarithmic in both the dimension and the number of points, matching the quantum algorithm, for data matrices that are low rank, low condition number and high dimensional. The key tool is a way to sample from the kernel matrix indirectly, first for the linear kernel and then for non-linear ones.",
        "Chia, Gilyén, Li, Lin, Tang and Wang (arXiv:1910.06151) give the general picture. With ℓ²-norm sampling access to a matrix, the classical analogue of the QRAM data structure, matrix products and smooth functions of singular values can be approximated in time independent of the dimension. Their abstract lists support vector machines among the tasks this covers and concludes that quantum singular value transformation does not give exponential speedups in the QRAM input model for close-to-low-rank matrices.",
        "The previous two sections show why this bites the QSVM in particular. The cutoff that makes its runtime logarithmic in M keeps only eigenvalues above ε_K, and since the eigenvalues of F̂ have total size of order 1, at most of order 1/ε_K survive: the quantum algorithm in effect fits a low-rank model. Dequantization says a classical computer with comparable data access can fit that model with comparable scaling. Exponential separations, if they exist for SVMs, have to come from somewhere else: from data that arrive as quantum states, or from kernels that no classical sampler can reach.",
      ],
    },
    {
      heading: "Kernels versus trained circuits, and where a quantum kernel could still matter",
      body: [
        "Maria Schuld’s 2021 paper (arXiv:2101.11020) argues that the supervised quantum models usually called quantum neural networks are closer to kernel methods: they analyse data in a high-dimensional Hilbert space reachable only through inner products revealed by measurement. Her abstract states that many near-term and fault-tolerant quantum models can be replaced by a general SVM whose kernel compares data-encoding states, and that kernel-based training is guaranteed to find models at least as good as variational training. On this view Havlíček’s two methods are one method trained in two ways, and the part that can distinguish a quantum model from a classical one is the data encoding.",
        "Three later results mark the boundaries. Liu, Arunachalam and Temme (arXiv:2010.02174) build data whose labels depend on the discrete logarithm; a standard SVM fed kernel entries from a fault-tolerant quantum computer classifies it with high accuracy and tolerates additive sampling error, while, under the discrete-log hardness assumption, no classical learner beats random guessing by an inverse-polynomial margin. Huang and co-authors (arXiv:2011.01938) show that classical models given data can predict many functions that are hard to compute, which explains why classical learners are often competitive; they report numerics up to 30 qubits and propose a projected quantum model with a proven speedup in the fault-tolerant regime. Thanasilp, Wang, Cerezo and Holmes (arXiv:2208.11060) show that kernel values can concentrate exponentially in the number of qubits, from expressive embeddings, global measurements, entanglement or noise, so that with polynomially many shots the trained model ignores its input.",
        "This page’s raw-map result is a small cousin of the last point: kernel values that barely depend on distance give a model at chance. Rescaling fixed it here; for wide circuits the concentration results say no such fix may exist.",
      ],
    },
    {
      heading: "How to read a QSVM headline",
      body: [
        "Questions to put to any claim that a QSVM “outperforms” or “speeds up” classification:",
      ],
      bullets: [
        "Which QSVM? A least-squares result is a fault-tolerant asymptotic statement; a kernel result is an experiment on today’s devices.",
        "Where do the data come from? A logarithmic runtime that assumes QRAM says nothing about the cost of building and filling the QRAM.",
        "What is κ_eff, and what was cut off? If the cutoff keeps only a few eigenvalues, the model is low rank and a quantum-inspired classical algorithm is the right competitor.",
        "What is read out? A state |b, α⟩ is not a list of weights; each classification costs repeated interference tests.",
        "Which baseline? A Gaussian or polynomial kernel with tuned hyperparameters, cross-validated on the same split, is the minimum. In this page’s example it beat the quantum kernel on every measure.",
        "Were the labels made from the feature map? Then the quantum kernel is expected to fit them; that shows the pipeline works, not that it helps on natural data.",
        "How many test points and shots? Eight test points move accuracy by 12.5 points per mistake; a kernel value near 0.5 estimated from 5,000 shots has standard error about 0.007.",
      ],
    },
  ],
  refs: [
    { title: "Quantum support vector machine for big data classification", url: "https://arxiv.org/pdf/1307.0471", publisher: "arXiv:1307.0471, P. Rebentrost, M. Mohseni, S. Lloyd (v3, 10 July 2014)", note: "Opened 24 December 2026. Full text: checked the least-squares system F(b, α) = (0, y) with F = [[0, 1ᵀ], [1, K + γ⁻¹I]] in Eq. (5), the normalisation F̂ = F/tr F, the swap-based exponentiation, the cutoff ε_K with κ_eff = 1/ε_K and the O(1/M) smallest eigenvalue without it, the training cost O(κ_eff³ ε⁻³ log MN), the quoted classical costs O(M³) and O(log(1/ε) M²(N + M)), the classification probability P = ½(1 − ⟨ũ|x̃⟩), and the QRAM assumption with O(MN) hardware and O(log MN) access." },
    { title: "Experimental Realization of Quantum Artificial Intelligence", url: "https://arxiv.org/pdf/1410.1054", publisher: "arXiv:1410.1054, Z. Li, X. Liu, N. Xu, J. Du (University of Science and Technology of China)", note: "Opened 24 December 2026. Full text: checked the 4-qubit NMR sample (one ¹³C and three ¹⁹F spins of iodotrifluoroethylene), the two training feature vectors (0.9872, 0.1595) and (0.3544, 0.9351), γ = 2 with zero offset, the measured normalised kernel [[0.5065, 0.2425], [0.2425, 0.4935]], the eight handwritten test digits and the authors’ statement on limited qubit control." },
    { title: "Supervised learning with quantum enhanced feature spaces", url: "https://arxiv.org/pdf/1804.11326", publisher: "arXiv:1804.11326, V. Havlíček, A. D. Córcoles, K. Temme, A. W. Harrow, A. Kandala, J. M. Chow, J. M. Gambetta; DOI 10.1038/s41586-019-0980-2", note: "Opened 24 December 2026. Abstract page and full text: checked the two methods (variational classifier and kernel estimator), the five-transmon device with two qubits used, the feature map with φᵢ(x) = xᵢ and φ₁₂(x) = (π − x₁)(π − x₂), labels built with gap Δ = 0.3, 20 points per label, 50,000 shots per kernel entry, zero-noise extrapolation, success rates of 100%, 100% and 94.75% for the kernel method, the classical dual solver, and the conjecture (not proof) of classical hardness." },
    { title: "Supervised quantum machine learning models are kernel methods", url: "https://arxiv.org/abs/2101.11020", publisher: "arXiv:2101.11020, M. Schuld (v2, 17 April 2021)", note: "Opened 24 December 2026. Abstract only: checked the claims that supervised quantum models are structurally kernel methods, that many can be replaced by an SVM with a quantum kernel, that kernel-based training finds models at least as good as variational training, and that data encoding is the main ingredient that can set quantum models apart." },
    { title: "Quantum-Inspired Support Vector Machine", url: "https://arxiv.org/abs/1906.08902", publisher: "arXiv:1906.08902, C. Ding, T.-Y. Bao, H.-L. Huang; DOI 10.1109/TNNLS.2021.3084467", note: "Opened 24 December 2026. Abstract only: checked that it gives a classical least-squares SVM that classifies in time logarithmic in dimension and number of points for low-rank, low-condition-number data, using indirect sampling of the kernel matrix, first for linear and then for non-linear kernels." },
    { title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning", url: "https://arxiv.org/abs/1910.06151", publisher: "arXiv:1910.06151, N.-H. Chia, A. Gilyén, T. Li, H.-H. Lin, E. Tang, C. Wang; DOI 10.1145/3357713.3384314", note: "Opened 24 December 2026. Abstract only: checked that support vector machines are in its list of dequantized tasks, the ℓ²-norm sampling access assumption, the close-to-low-rank condition and the conclusion about quantum singular value transformation in the QRAM input model." },
    { title: "A rigorous and robust quantum speed-up in supervised machine learning", url: "https://arxiv.org/abs/2010.02174v2", publisher: "arXiv:2010.02174, Y. Liu, S. Arunachalam, K. Temme; DOI 10.1038/s41567-021-01287-z", note: "Opened 24 December 2026. Abstract only: checked the discrete-logarithm-based data, the SVM using kernel entries from a fault-tolerant quantum computer with classical data access, robustness to additive sampling error, and the statement that no classical learner beats random guessing by an inverse-polynomial margin." },
    { title: "Power of data in quantum machine learning", url: "https://arxiv.org/abs/2011.01938", publisher: "arXiv:2011.01938, H.-Y. Huang, M. Broughton, M. Mohseni, R. Babbush, S. Boixo, H. Neven, J. R. McClean; DOI 10.1038/s41467-021-22539-9", note: "Opened 24 December 2026. Abstract only: checked the claim that classical models with data can predict some hard-to-compute functions, the method for assessing advantage from prediction-error bounds, the projected quantum model with a fault-tolerant speedup, and numerics up to 30 qubits on engineered data sets." },
    { title: "Machine learning of high dimensional data on a noisy quantum processor", url: "https://arxiv.org/pdf/2101.09581", publisher: "arXiv:2101.09581, E. Peters, J. Caldeira, A. Ho, S. Leichenauer, M. Mohseni, H. Neven, P. Spentzouris, D. Strain, G. N. Perdue", note: "Opened 24 December 2026. Full text: checked the Sycamore device with 23 active qubits and runs on 10, 14 and 17, the 67-feature PLAsTiCC supernova data with 210 training and 70 test points, 5,000 repetitions per circuit, the remark that about 50,000 per kernel element are typically needed, the 14-qubit example at 64.3% and 61.4%, and the authors’ statement that the circuits are not candidates for quantum advantage." },
    { title: "Exponential concentration in quantum kernel methods", url: "https://arxiv.org/abs/2208.11060v2", publisher: "arXiv:2208.11060, S. Thanasilp, S. Wang, M. Cerezo, Z. Holmes (v2, 14 April 2024)", note: "Opened 24 December 2026. Abstract only: checked the definition of exponential concentration, its four sources (expressive embedding, global measurement, entanglement, noise), the consequence that polynomially many shots give a model independent of its input, and that trained embeddings with kernel alignment are also affected." },
  ],
};
