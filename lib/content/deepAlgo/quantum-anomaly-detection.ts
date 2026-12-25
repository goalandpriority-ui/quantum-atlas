import type { DeepProfile } from "../deepTypes";

export const quantumAnomalyDetection: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What Liu and Rebentrost proved for quantum states, and what they assumed",
      body: [
        "The 2017 paper by Nana Liu and Patrick Rebentrost (full text opened on arXiv) starts from M normal quantum states |ψ₁⟩ … |ψ_M⟩ of dimension d and asks whether a new state |ψ₀⟩ is an outlier. It quantises two classical detectors. For kernel PCA the pure-state score (their equation 9) is f(ψ₀) = 1 − (1/(M − 1)) Σᵢ |⟨zᵢ|z₀⟩|²/|𝒩ᵢ|², a number between 0 and 1 built from overlaps of centred states. For a least-squares one-class SVM the score (their equation 20) is f(ψ₀) = |Σᵢ αᵢ |⟨ψᵢ|ψ₀⟩|² − 1|, with the weights αᵢ found from the kernel matrix of squared overlaps. A larger score means a more anomalous state in both cases.",
        "The paper is careful about access. It assumes unitaries Uᵢ that prepare each training state from |0⟩ and a controlled version U_C = Σᵢ |i⟩⟨i| ⊗ Uᵢ that prepares superpositions over the index. It does not need QRAM for classical data, because the data are states that devices produce. It notes that needing many identical copies is a purely quantum feature that follows from no-cloning. Measurement counts scale as 1/ε² for additive error ε; the authors observe that about 1/(4ε²) measurements suffice, which is 100 for ε = 0.05 (this page’s arithmetic).",
      ],
      table: {
        caption: "Resource claims in Liu and Rebentrost (arXiv:1710.07405, full text opened 25 December 2026). Scalings are the authors’ analysis, not measured costs.",
        headers: ["Version", "Method inside", "Stated resources", "Extra assumptions"],
        rows: [
          ["Pure states, kernel PCA", "Modified swap tests on pairs", "O(poly(M log d))", "Controlled preparation of each training state"],
          ["Pure states, kernel PCA", "Superposition of centred states", "O(log M), logarithmic in d", "Low-rank kernel; density-matrix exponentiation needing O(t²/ε) copies"],
          ["Pure states, one-class SVM", "Swap tests plus classical inversion", "O(poly(M log d)) quantum, O(M³) classical", "Least-squares SVM form"],
          ["Pure states, one-class SVM", "HHL-type inversion", "O(log M), logarithmic in d", "Bounded condition number, low rank"],
          ["Mixed states, kernel PCA", "Superfidelity between mixed states", "O(log d) per quantity, poly(M log d) total", "Kraus-operator access to the states"],
          ["Mixed states, one-class SVM", "Superfidelity kernel", "O(log d) per quantity, not efficient in M", "As above"],
        ],
      },
      after: [
        "Two points follow. The logarithmic scalings compare against a classical method that would have to write out d-dimensional states, which is a fair comparison when the alternative really is tomography of an unknown device output. They are not a claim about classical tables of numbers, and the authors do not make one. And the fastest versions lean on the same density-matrix exponentiation and HHL machinery whose costs and caveats are set out on the Quantum PCA and HHL pages.",
      ],
    },
    {
      heading: "Three scores from one set of overlaps: mean overlap, principal subspace and one-class SVM",
      body: [
        "Every kernel detector on this page uses the same raw material, the fidelity kernel k(x, y) = |⟨φ(x)|φ(y)⟩|². Writing ρ̄ = (1/M) Σᵢ |φ(xᵢ)⟩⟨φ(xᵢ)| for the average training state gives three scores of rising sophistication.",
      ],
      bullets: [
        "Mean overlap: s₁(x) = 1 − ⟨φ(x)|ρ̄|φ(x)⟩ = 1 − (1/M) Σᵢ k(xᵢ, x). Classically this is a kernel density estimate turned upside down.",
        "Principal subspace: s₂(x) = 1 − ⟨φ(x)|P|φ(x)⟩, where P projects onto the top eigenvectors of ρ̄. This is the uncentred cousin of kernel PCA and the form quantum PCA would compute.",
        "One-class SVM: s₃(x) = ρ − Σᵢ αᵢ k(xᵢ, x), which only uses the support vectors, the training points on the edge of the normal region.",
      ],
      after: [
        "For this page’s 20 training points with the s = 2 product encoding, ρ̄ is a 4 × 4 density matrix with eigenvalues 0.9008, 0.0534, 0.0405 and 0.0054 and purity tr ρ̄² = 0.8159. Its top eigenvector alone captures 90% of the weight, and scoring the 120 test points with s₂ using only that one direction gives AUC 1.0. The mean-overlap score s₁ gives AUC 0.9995 and the one-class SVM with ν = 0.1 gives 0.9975, so on easy data the simplest score is already enough.",
        "The mean-overlap score has a property worth knowing. To estimate ⟨φ(x)|ρ̄|φ(x)⟩ on hardware you do not need M separate overlap estimates: on each shot pick a training index i at random, run the compute-uncompute circuit U(xᵢ)†U(x), and record whether all qubits return 0. The success rate is exactly the mean overlap, so the shot count for a given precision does not depend on M. For P = (1.25, 1.75) the exact mean overlap with the 20 training points is 0.8976; one simulated run of 1,000 such shots returned 0.900 with standard error 0.0096.",
        "The SWAP test estimates the same overlap with one ancilla, accepting with probability (1 + k)/2, but its estimate of k has variance (1 − k²)/N against k(1 − k)/N for compute-uncompute. For standard error 0.01 that is 1,900 against 900 shots at k = 0.9, 7,500 against 2,500 at k = 0.5, and 9,900 against 900 at k = 0.1 (this page’s arithmetic). The Ngairangbam study met the practical side of this on IBM’s belem device: their SWAP-test version of the autoencoder gave fidelities “smeared toward 0.5”, while a direct measurement of the trash qubit tracked the simulator.",
      ],
    },
    {
      heading: "Four training points and two test points, traced by hand",
      body: [
        "The trace uses the s = 2 product encoding RY(2x₁)|0⟩ ⊗ RY(2x₂)|0⟩, for which k(x, y) = cos²(x₁ − y₁) · cos²(x₂ − y₂). For A = (1.2885, 1.7988) and B = (1.0671, 1.2309) the differences are 0.2214 and 0.5679, the two factors are 0.9518 and 0.7107, and the product is 0.6764. The other five pairs are computed the same way and give the matrix below. The one-class SVM with ν = 0.25 has upper bound C = 1/(νM) = 1 on each weight, so the bound is inactive and the problem becomes: find the point of the convex hull of the four feature vectors closest to the origin.",
        "The quadratic program, solved with SciPy’s SLSQP routine, puts α_B = α_C = 0.5 and α_A = α_D = 0. B and C are the two points farthest apart along the long axis of the cluster, so they bound the region. The offset is ρ = 0.7377, which equals αᵀKα, the squared length of the weight vector, a standard identity when the support vectors sit exactly on the boundary.",
      ],
      table: {
        caption: "Step-by-step one-class SVM on four training points, s = 2, ν = 0.25. QuantumAtlas calculation in NumPy 2.5.3 and SciPy 1.18.1, 25 December 2026; all values rounded to four places.",
        headers: ["Point", "Coordinates", "k with A, B, C, D", "Weight α", "Σ αᵢ k(xᵢ, ·)", "Score f = Σ αk − ρ"],
        rows: [
          ["A", "(1.2885, 1.7988)", "1, 0.6764, 0.9400, 0.9536", "0", "0.8082", "+0.0705 (inside)"],
          ["B", "(1.0671, 1.2309)", "0.6764, 1, 0.4753, 0.7013", "0.5", "0.7377", "0 (on boundary)"],
          ["C", "(1.2047, 2.0318)", "0.9400, 0.4753, 1, 0.8160", "0.5", "0.7377", "0 (on boundary)"],
          ["D", "(1.4608, 1.6660)", "0.9536, 0.7013, 0.8160, 1", "0", "0.7587", "+0.0210 (inside)"],
          ["Test P", "(1.25, 1.75)", "0.9961, 0.7289, 0.9208, 0.9495", "–", "0.8248", "+0.0872 (normal)"],
          ["Test Q", "(2.6, 0.6)", "0.0087, 0.0009, 0.0006, 0.0409", "–", "0.0008", "−0.7369 (anomaly)"],
        ],
      },
      after: [
        "Only the B and C columns matter at test time, so scoring a new input costs two overlap estimates here, not four. With ν = 0.5 the bound C = 0.5 becomes active, the same weights come out, and the offset moves to 0.7729 by the usual midpoint rule; P then scores +0.0519 and Q −0.7722, so the decisions are unchanged. On hardware each of the numbers in the k column would be a shot estimate; P’s margin of 0.0872 survives a standard error of 0.01, which needs about 2,500 shots per overlap at worst (this page’s arithmetic).",
      ],
    },
    {
      heading: "Twenty training points, ten kernels: bandwidth matters more than quantumness",
      body: [
        "The full experiment uses all 20 training points and the 120-point test set described on the main page (100 normal, 20 anomalies; seed 25). Each kernel feeds the same ν = 0.1 one-class SVM. The ZZ-type map is two repetitions of Hadamards, phase gates P(2x₁) and P(2x₂), and a CX–P(2(π − x₁)(π − x₂))–CX block, a ZZ-type map of the kind discussed on the Quantum Kernel Estimation page; its NumPy states were checked against Qiskit 2.6.3 statevectors to an infidelity below 3 × 10⁻¹⁵. AUC is the probability that a random anomaly scores higher than a random normal point.",
      ],
      table: {
        caption: "One-class SVM (ν = 0.1) on this page’s toy data. TPR = share of the 20 anomalies flagged, FPR = share of the 100 normal test points flagged. QuantumAtlas simulation, NumPy 2.5.3, SciPy 1.18.1, Qiskit 2.6.3, 25 December 2026. These numbers describe this data set only.",
        headers: ["Kernel", "Mean training overlap", "Support vectors", "AUC", "TPR", "FPR", "AUC of mean-overlap score"],
        rows: [
          ["Product RY, s = 0.5", "0.9855", "2", "1.0000", "1.00", "0.18", "0.9995"],
          ["Product RY, s = 1", "0.9443", "3", "0.9990", "1.00", "0.07", "0.9995"],
          ["Product RY, s = 2", "0.8062", "4", "0.9975", "1.00", "0.12", "0.9995"],
          ["Product RY, s = 4", "0.5086", "6", "0.6600", "0.55", "0.32", "0.8340"],
          ["ZZ-type map, 2 reps", "0.5660", "5", "0.8345", "0.65", "0.19", "0.8340"],
          ["ZZ map without entangling phase", "–", "5", "0.8960", "0.90", "0.12", "0.9870"],
          ["Classical RBF, γ = 0.5", "–", "3", "0.9980", "1.00", "0.09", "0.9995"],
          ["Classical RBF, γ = 1", "–", "4", "0.9980", "1.00", "0.12", "0.9995"],
          ["Classical RBF, γ = 2", "–", "5", "0.9980", "1.00", "0.12", "0.9995"],
          ["Classical RBF, γ = 8", "–", "10", "0.9985", "1.00", "0.58", "0.9990"],
        ],
      },
      code: {
        caption: "Mean-overlap scores for three kernels on the toy data, 24 lines. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Output: product s=2 AUC of 1 - mean overlap: 0.9995; ZZ map AUC of 1 - mean overlap: 0.834; RBF g=1 AUC of 1 - mean overlap: 0.9995.",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(25); c = np.array([1.2, 1.8])",
          "tr = c + 0.25 * rng.standard_normal((20, 2)); tn = c + 0.25 * rng.standard_normal((100, 2))",
          "an = []",
          "while len(an) < 20:",
          "    p = rng.uniform(0, np.pi, 2)",
          "    if np.linalg.norm(p - c) > 0.9: an.append(p)",
          "te = np.vstack([tn, an]); y = np.r_[np.zeros(100), np.ones(20)]",
          "def k_prod(a, b, s=2.0):   # fidelity kernel of RY(s*x1) ⊗ RY(s*x2)|00>",
          "    return np.prod(np.cos(s * (a[:, None] - b[None]) / 2) ** 2, -1)",
          "def zz(x):                 # two reps of H, P(2x), CX-P(2(π-x1)(π-x2))-CX",
          "    psi = np.zeros(4, complex); psi[0] = 1; Hd = np.array([[1, 1], [1, -1]]) / np.sqrt(2)",
          "    for _ in range(2):",
          "        psi = np.kron(Hd, Hd) @ psi",
          "        ph = [2*x[0]*(b&1) + 2*x[1]*(b>>1) + 2*(np.pi-x[0])*(np.pi-x[1])*((b&1)^(b>>1)) for b in range(4)]",
          "        psi = np.exp(1j * np.array(ph)) * psi",
          "    return psi",
          "def k_zz(a, b):",
          "    A = np.array([zz(x) for x in a]); B = np.array([zz(x) for x in b])",
          "    return np.abs(A.conj() @ B.T) ** 2",
          "def k_rbf(a, b, g=1.0): return np.exp(-g * ((a[:, None] - b[None]) ** 2).sum(-1))",
          "def auc(s): p, n = s[y == 1], s[y == 0]; return (p[:, None] > n[None]).mean()",
          "for name, k in [('product s=2', k_prod), ('ZZ map', k_zz), ('RBF g=1', k_rbf)]:",
          "    print(name, 'AUC of 1 - mean overlap:', round(auc(1 - k(tr, te).mean(0)), 4))",
        ],
      },
      after: [
        "Three readings. First, the product encoding at s = 1 or 2 and the RBF kernel at γ = 0.5 to 2 are practically the same detector, as the small-angle identity cos²(sd/2) ≈ exp(−s²d²/4) predicts: at s = 2 and a difference of 0.5 the two give 0.7702 and 0.7788. Second, the failures come from the wrong width, not from being classical or quantum: s = 4 makes the kernel periodic on the scale of the data, so far-away anomalies can look close, and the ZZ map’s phase 2(π − x₁)(π − x₂) changes by several radians across the square. Third, false alarms track ν rather than the kernel, as Schölkopf and coauthors’ analysis of ν leads one to expect, except at the extremes (γ = 8 is so narrow that over half the normal test points fall outside).",
      ],
    },
    {
      heading: "Shot noise on a kernel matrix that is singular by construction",
      body: [
        "On hardware every kernel entry is a frequency from N shots. The run below replaces each exact entry k by a binomial draw with N trials divided by N, 200 times for each N, and retrains the ν = 0.1 detector each time.",
      ],
      table: {
        caption: "Effect of shots per kernel entry on the one-class SVM, 200 simulated repetitions per row. QuantumAtlas simulation, NumPy 2.5.3, SciPy 1.18.1, 25 December 2026.",
        headers: ["Shots per entry", "Product s = 2: mean AUC", "Product s = 2: worst AUC", "ZZ map: mean AUC", "ZZ map: worst AUC", "Matrices with a negative eigenvalue"],
        rows: [
          ["10", "0.9928", "0.9625", "0.7319", "0.5310", "200 of 200 for both"],
          ["100", "0.9967", "0.9905", "0.8046", "0.6765", "200 of 200 for both"],
          ["1,000", "0.9971", "0.9955", "0.8318", "0.7645", "200 of 200 for both"],
          ["Exact", "0.9975", "–", "0.8345", "–", "0 (smallest eigenvalue 0 to rounding)"],
        ],
      },
      after: [
        "Every noisy matrix was indefinite, even at 1,000 shots, and the reason is structural. A fidelity kernel is an ordinary inner product between the vectors φ(x) ⊗ φ(x)*, which live in a space of dimension 4ⁿ. For two qubits that is 16, and for real-amplitude product states it shrinks to 3 × 3 = 9. The exact 20 × 20 matrices therefore have rank 9 (product map) and 16 (ZZ map), with zero eigenvalues that any shot noise pushes negative. The detector still works because the quadratic program only needs the matrix near the support vectors, but solvers that assume a valid kernel can fail, which is why Belis and coauthors projected their hardware matrices to the nearest positive semi-definite matrix.",
        "The other lesson is that a good kernel tolerates noise and a poor one does not: the s = 2 detector loses 0.005 of AUC at 10 shots, while the ZZ detector’s worst run at 10 shots is close to a coin toss.",
      ],
    },
    {
      heading: "Published simulations and hardware runs, side by side",
      body: [
        "The table lists what each opened paper reports, in the authors’ own metrics. Belis and coauthors quote 1/ε_b, the inverse of the background acceptance at a fixed signal efficiency ε_s; higher means fewer false alarms. Average precision (AP), used by Kyriienko and Magnusson, summarises the precision–recall curve and suits very rare positives.",
      ],
      table: {
        caption: "Quantum anomaly-detection studies as reported by their authors (arXiv 2112.04958, 2208.01203, 2301.10780 and 2412.16867, each opened 25 December 2026). Ratios are this page’s arithmetic.",
        headers: ["Study", "Detector", "Data", "Where run", "Reported result", "Classical baseline as reported"],
        rows: [
          ["Ngairangbam, Spannowsky, Takeuchi (arXiv 2021)", "Quantum autoencoder, trash fidelity", "Simulated top-pair background, heavy Higgs signals, 4 features", "Simulator, 7 qubits; 2- and 4-feature versions on IBM belem and lagos", "ROC better than classical autoencoder at every latent size and mass; hardware agreed with simulation (no figures given)", "Dense autoencoder, O(1,000) parameters against O(10)"],
          ["Kyriienko and Magnusson (2022)", "One-class SVM, IQP-type kernel, 3 re-uploading layers", "Kaggle card data subsample: 500 samples, 25 frauds", "State-vector simulation on a GPU, up to 20 qubits", "AP up to 0.7 at 20 qubits", "RBF one-class SVM, AP saturating near 0.55"],
          ["Belis and 9 coauthors (2024)", "One-class kernel machine, ν = 0.01, 8 latent features", "Simulated 13 TeV dijet events; graviton and A → HZ signals", "Simulation; ibm_toronto, 8 qubits, 10⁴ shots, 100 train and 100 test events", "1/ε_b 45.16 at ε_s = 0.8, N = 6,000 (about 2.05 times the baseline); hardware AUC 0.997 at L = 3", "RBF kernel: 1/ε_b 22.01; AUC 0.998 on the hardware test set"],
          ["Wang, Jiang, Coveney (arXiv 2024)", "Variational hypersphere detector, 16 parameters", "MNIST and FashionMNIST reduced to 16 dimensions", "4 of 12 qubits on the oneD12 processor, no error mitigation", "AUC 81.2% (MNIST), 83.4% (FashionMNIST) on the processor", "Deep SVDD 81.2–83.6% and 83.4–85.3% with 300 to 800+ parameters"],
        ],
      },
      after: [
        "What these runs show: the pipelines execute on today’s devices and give sensible scores, and in noiseless simulation some quantum kernels beat the specific classical kernel each team chose. What they do not show: any hardware result above the classical one (the best hardware AUC, 0.997, sits just under the classical 0.998 on the same test set), any comparison against the strongest classical detectors at full data size, or any gain that survives realistic shot budgets. Belis and coauthors state their simulated gain needs kernel uncertainty near 10⁻³ and fades at 10⁻² or worse. Kyriienko and Magnusson tuned hyperparameters using validation labels, note that this is awkward in an unsupervised setting, and estimate that a strong advantage would need roughly 50 to 100 qubits and deeper kernels.",
      ],
    },
    {
      heading: "Dequantization, concentration and fair baselines",
      body: [
        "Three results from outside anomaly detection decide how much of the field’s promise survives contact with classical data.",
        "Tang’s paper, now titled “Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions” (Physical Review Letters 127, 060503, 2021), gives classical algorithms that draw samples with probability proportional to squared entries, the classical analogue of loading a vector into amplitudes. Under that access they match quantum PCA and nearest-centroid clustering up to polynomial factors. Since the kernel-PCA anomaly score is built from the same principal components, its exponential advantage on classical low-rank data goes the same way.",
        "Thanasilp, Wang, Cerezo and Holmes show that quantum kernel values between different inputs can concentrate exponentially in qubit number around a fixed value, from four causes: expressive embeddings, global measurements, entanglement and noise. With polynomially many shots the trained model then gives predictions that do not depend on the input. For a detector this means normal and anomalous points become indistinguishable. Even this page’s gentle product map shows the effect once features fill a whole period: with inputs uniform on [0, π]ⁿ and s = 2, the exact mean kernel between unrelated points is 2⁻ⁿ.",
      ],
      table: {
        caption: "Product RY map with s = 2 on random inputs uniform in [0, π]ⁿ. Exact mean derived (each qubit averages 1/2); medians and zero-count probabilities from 2,000 random pairs. QuantumAtlas simulation, NumPy 2.5.3, 25 December 2026.",
        headers: ["Qubits n", "Exact mean kernel", "Sampled median kernel", "Shots for 10% relative error at the median", "Chance an entry reads 0 in 1,000 shots (mean)"],
        rows: [
          ["2", "0.25", "0.135", "about 640", "0.056"],
          ["4", "0.0625", "0.00647", "about 15,000", "0.274"],
          ["8", "0.0039", "2.6 × 10⁻⁵", "about 3.8 million", "0.743"],
          ["16", "1.5 × 10⁻⁵", "5.9 × 10⁻¹⁰", "about 1.7 × 10¹¹", "0.994"],
        ],
      },
      after: [
        "Bowles, Ahmed and Schuld tested 12 popular quantum models on 160 data sets from 6 binary classification tasks and found that out-of-the-box classical models outperformed them overall, and that removing entanglement often gave equal or better results. Their study is about classification, not one-class detection, but its method transfers directly: compare against several tuned classical models, vary the data set, and check whether the quantum part is doing the work.",
      ],
    },
    {
      heading: "Shot and circuit budgets at the sizes in the literature",
      body: [
        "A fidelity-kernel detector needs M(M − 1)/2 training overlaps, one overlap per support vector and test input, and N shots per overlap. The table turns published sizes into circuit runs, assuming each overlap is its own circuit. Shot counts marked as illustrations are this page’s choice, not the authors’.",
      ],
      table: {
        caption: "Circuit runs for kernel matrices (this page’s arithmetic, checked in check.py).",
        headers: ["Setting", "Training points", "Overlaps", "Shots per overlap", "Circuit runs"],
        rows: [
          ["This page’s toy example", "20", "190", "1,000 (illustration)", "190,000"],
          ["Belis et al. hardware run", "100 (plus 100 test)", "4,950 training + 10,000 test", "10,000 (reported)", "about 1.5 × 10⁸"],
          ["Kyriienko and Magnusson subsample", "500", "124,750", "1,000 (illustration)", "about 1.25 × 10⁸"],
          ["Belis et al. largest simulated set", "6,000", "17,997,000", "250,000 (for ±10⁻³ at k = 0.5)", "about 4.5 × 10¹²"],
        ],
      },
      after: [
        "For scale, the full Kaggle data set that Kyriienko and Magnusson subsampled holds 284,807 transactions with 492 frauds, a fraud rate of 0.17%, while their subsample raised the rate to 5% (this page’s arithmetic from their reported counts). A classical one-class SVM or isolation forest handles the full set on a laptop. The mean-overlap trick from the second section removes the M² training cost for the simplest score, but not the per-input shot cost or the concentration problem.",
      ],
    },
    {
      heading: "Where a quantum detector could still matter, and how to read the next claim",
      body: [
        "The strongest case is the original one. If the objects to be checked are quantum states, such as the outputs of chips coming off a production line, states sent over a quantum network, or readouts of a quantum sensor, a classical detector must first estimate each state, and full tomography costs grow with the dimension d. Liu and Rebentrost’s swap-test versions estimate the needed overlaps directly, and Romero and coauthors’ autoencoder can be trained on the states themselves. Here the open questions are engineering ones: how many copies are needed in practice, how noise in the test circuit compares with the faults being hunted, and whether simpler classical checks on a few measured statistics already suffice.",
        "For classical data, a convincing result would need all of the following, and no source this page opened provides them together.",
      ],
      bullets: [
        "A real or realistically sized data set, not a subsample chosen to raise the anomaly rate, with the same splits given to every method.",
        "Strong classical baselines tuned with the same effort: several kernels and bandwidths, isolation forests, deep autoencoders.",
        "Hyperparameters chosen without anomaly labels, or the label use stated and applied equally to the baselines.",
        "Results computed with finite shots and a stated noise level, not only exact statevectors.",
        "An ablation showing the quantum part matters: the same model without entanglement, and a classical kernel of matched width.",
        "A cost count in circuit runs and wall-clock time next to the classical runtime.",
      ],
      after: [
        "Read headlines with that list in hand. “Quantum model detects fraud better” usually means a simulated kernel beat one classical kernel on a few hundred points. “Runs on a quantum computer” usually means a few qubits and about a hundred test points. Neither is a reason to expect quantum hardware in fraud or monitoring pipelines soon, and neither rules out a future niche in checking quantum devices themselves.",
      ],
    },
  ],
  refs: [
    { title: "Quantum machine learning for quantum anomaly detection", url: "https://arxiv.org/pdf/1710.07405", publisher: "arXiv (N. Liu, P. Rebentrost); Physical Review A 97, 042315 (2018)", note: "Opened 25 December 2026. Full text: checked the quantum kernel PCA score (equation 9) and least-squares one-class SVM score (equation 20), the access assumptions (state-preparation unitaries and a controlled version, no QRAM), the pure-state and mixed-state resource claims, the 1/(4ε²) measurement remark and the suggested uses such as faulty devices and manufactured circuits." },
    { title: "Estimating the Support of a High-Dimensional Distribution (MSR-TR-99-87)", url: "https://www.microsoft.com/en-us/research/?p=152409", publisher: "Microsoft Research (Platt, Schölkopf, Shawe-Taylor, Smola, Williamson)", note: "Opened 25 December 2026. Checked the abstract: estimating a region holding most of the probability mass, the a-priori parameter between 0 and 1 (ν), the kernel expansion over a subset of training points and the quadratic program solved by pairwise sequential optimisation." },
    { title: "Quantum autoencoders for efficient compression of quantum data", url: "https://arxiv.org/abs/1612.02806v1", publisher: "arXiv (J. Romero, J. P. Olson, A. Aspuru-Guzik)", note: "Opened 25 December 2026. Abstract page: checked the December 2016 submission, training of circuit parameters by classical optimisation, and the compression examples of Hubbard-model and molecular ground states." },
    { title: "Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions", url: "https://www.arxiv.org/abs/1811.00414", publisher: "arXiv (E. Tang); Physical Review Letters 127, 060503 (2021)", note: "Opened 25 December 2026. Abstract page: checked the current title and former title, the ℓ²-norm sampling input model, classical analogues of quantum PCA and nearest-centroid clustering that are only polynomially slower, and the journal reference." },
    { title: "Unsupervised quantum machine learning for fraud detection", url: "https://arxiv.org/pdf/2208.01203", publisher: "arXiv (O. Kyriienko, E. B. Magnusson; University of Exeter and HSBC)", note: "Opened 25 December 2026. Full text: checked the IQP-type kernel with three re-uploading layers, the Kaggle data set size (284,807 transactions, 492 frauds) and the 500-sample subsample with 25 frauds, average precision near 0.55 (RBF) against up to 0.7 (quantum) at 20 qubits, simulation-only status, the label-tuning caveat and the 50 to 100 qubit remark." },
    { title: "Quantum anomaly detection in the latent space of proton collision events at the LHC", url: "https://arxiv.org/html/2301.10780v3", publisher: "arXiv (V. Belis and 9 coauthors); Communications Physics 7 (2024)", note: "Opened 25 December 2026. Full HTML text: checked the 8-qubit kernel machine with ν = 0.01 on autoencoder latent features, the signal models, Table I values (45.16 against 22.01 at ε_s = 0.8, N = 6,000), the ibm_toronto run (10⁴ shots, 100 training and 100 test events, AUC 0.997 against classical 0.998 at L = 3), the 10⁻³ kernel-precision condition and the PSD projection. Journal details checked on the DOAJ record." },
    { title: "Anomaly detection in high-energy physics using a quantum autoencoder", url: "https://arxiv.org/pdf/2112.04958v1", publisher: "arXiv (V. S. Ngairangbam, M. Spannowsky, M. Takeuchi); Physical Review D 105, 095004", note: "Opened 25 December 2026. Full text: checked the circuit (Rx embedding, trainable Ry, CNOTs, SWAP-test trash fidelity), 7 qubits for the 4-feature model, O(10) against O(1,000) parameters, training sizes from 10 to 10,000, the IBM belem and lagos runs and the SWAP-test fidelities smeared toward 0.5." },
    { title: "A Parameter-Efficient Quantum Anomaly Detection Method on a Superconducting Quantum Processor", url: "https://arxiv.org/pdf/2412.16867", publisher: "arXiv (M. Wang, J. Jiang, P. V. Coveney)", note: "Opened 25 December 2026. Full text: checked the 16-parameter detector on 4 qubits of the 12-qubit oneD12 processor without error mitigation, 100 training and 100 test samples, processor AUC 81.2% (MNIST) and 83.4% (FashionMNIST) and the Deep SVDD figures in Table II." },
    { title: "Better than classical? The subtle art of benchmarking quantum machine learning models", url: "https://arxiv.org/abs/2403.07059v2", publisher: "arXiv (J. Bowles, S. Ahmed, M. Schuld)", note: "Opened 25 December 2026. Abstract page: checked 12 models, 6 binary classification tasks and 160 data sets, the finding that out-of-the-box classical models outperform the quantum classifiers, and that removing entanglement often gives equal or better results." },
    { title: "Exponential concentration in quantum kernel methods", url: "https://arxiv.org/abs/2208.11060v2", publisher: "arXiv (S. Thanasilp, S. Wang, M. Cerezo, Z. Holmes)", note: "Opened 25 December 2026. Abstract page: checked exponential concentration of kernel values in qubit number, the four sources (expressivity, global measurements, entanglement, noise) and the trivial, input-independent model with polynomially many shots." },
  ],
};
