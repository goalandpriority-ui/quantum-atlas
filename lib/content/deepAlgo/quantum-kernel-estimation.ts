import type { DeepProfile } from "../deepTypes";

export const quantumKernelEstimation: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What the 2018 IBM kernel estimator measured, and on what",
      body: [
        "The full text of Havlíček, Córcoles, Temme, Harrow, Kandala, Chow and Gambetta (arXiv 1804.11326, version 2 dated June 2018) defines the feature state as |Φ(x)⟩ = U_Φ(x) H⊗ⁿ U_Φ(x) H⊗ⁿ |0ⁿ⟩, where U_Φ(x) = exp(i Σ_S φ_S(x) Π_{i∈S} Zᵢ) is diagonal in the computational basis. For two qubits the coefficients are φ₁ = x₁, φ₂ = x₂ and φ₁₂ = (π − x₁)(π − x₂), with inputs in (0, 2π]. The two Hadamard layers are the “two basis changes” in their hardness conjecture; the paper notes that a version with a single layer can be estimated classically by sampling.",
        "Their kernel circuit is the one this page calls compute-uncompute: apply U_Φ(x), then the inverse of U_Φ(z), measure in the Z basis, and take the frequency of the all-zeros string as the estimate of |⟨Φ(x)|Φ(z)⟩|². Each entry was sampled 50,000 times, and each circuit was also run with gate times stretched by a factor of 1.5 so that a first-order zero-noise extrapolation could be applied to every entry.",
        "The data were artificial and built to suit the map. Labels came from the parity Z₁Z₂ after a random unitary V in SU(4), with a separation gap of 0.3, and each training set had 20 points per label. The authors report 100% success on two data sets and an average of 94.75% on the third for the kernel method. They state plainly that the work does not show an advantage: a necessary condition is that the kernel cannot be estimated classically, and that condition is a conjecture.",
        "The scale of the shot budget is worth seeing. Forty training points give 40 × 39 / 2 = 780 distinct off-diagonal entries. At 50,000 shots each that is 39,000,000 circuit runs for one training matrix, and twice that with the stretched copies used for extrapolation. That is this page’s arithmetic from the paper’s reported values; the paper does not state a total.",
      ],
      table: {
        caption: "Quantum kernel estimation runs on hardware, as reported by the authors (values copied from the opened papers; totals marked as this page’s arithmetic).",
        headers: ["Paper (year posted)", "Device and qubits", "Data", "Shots per circuit", "Mitigation", "Reported result"],
        rows: [
          ["Havlíček et al. (2018)", "2 qubits of a five-transmon IBM processor", "Synthetic, 20 training points per label", "50,000", "First-order zero-noise extrapolation, stretch 1.5", "100%, 100% and 94.75% average success on three sets; no advantage claimed"],
          ["Peters et al. (2021)", "Google Sycamore, 17 qubits", "Supernova classification, 67 features, no dimensionality reduction", "Not given in the abstract", "Not given in the abstract", "Accuracy described as competitive with noiseless simulation and comparable to classical techniques"],
          ["Glick et al. (2021, v2 2022)", "IBM ibmq_kolkata, 27 qubits, heavy-hexagon layout", "Labelling cosets with error; 20 training and 100 test points", "8,192", "Zero-noise extrapolation with stretch 1 and 1.3; no readout mitigation", "100% test success after SPSA step 13, mitigated and unmitigated; circuit shallow enough for classical simulation methods"],
        ],
      },
      after: [
        "For the Glick experiment the training matrix has 20 × 19 / 2 = 190 entries, so one evaluation at 8,192 shots is 1,556,480 circuit runs, and the 100 × 20 test kernel is 2,000 entries or 16,384,000 runs, again this page’s arithmetic. Their kernel also had trainable parameters, a layer of RY rotations and CZ entanglers optimised by kernel alignment over 21 SPSA steps, so the device evaluated many matrices, not one.",
      ],
    },
    {
      heading: "Three circuits for one overlap: compute-uncompute, SWAP test and projected kernels",
      body: [
        "The fidelity kernel k(x, y) = |⟨φ(x)|φ(y)⟩|² can be read off a device in more than one way, and the choice changes both the hardware and the shot bill. Thanasilp and coauthors write it in density-matrix form as Tr[ρ(x)ρ(y)], which also covers mixed states produced by noise.",
        "Compute-uncompute, the method used by Havlíček and by Glick, runs U(y)†U(x) on n qubits. The number of all-zeros outcomes in N shots is binomial with success probability k, so the estimate k̂ = c/N has variance k(1 − k)/N. When U† cannot be implemented, for instance because the states come from an experiment, the SWAP test compares two registers through an ancilla that reads 0 with probability p = ½(1 + k). Then k̂ = 2p̂ − 1, and its variance is 4p(1 − p)/N = (1 − k²)/N. Glick and coauthors mention the SWAP test as an alternative; the SWAP Test page on this site derives its circuit and costs.",
        "The two variances agree at k = 1 and differ most where kernels live for wide maps: near zero. The ratio of shots for equal error is (1 + k)/k, so for k = 0.01 the SWAP test needs about 101 times more shots. The table below gives the shots N for a 10% relative error, from N = (1 − k)/(0.01k) for compute-uncompute and N = (1 − k²)/(0.01k²) for the SWAP test, computed for this page.",
      ],
      table: {
        caption: "Shots needed for a 10% relative standard error on one kernel entry (this page’s arithmetic, checked in check.py).",
        headers: ["Kernel value k", "Compute-uncompute shots", "SWAP-test shots", "Ratio"],
        rows: [
          ["0.9", "11", "23", "about 2.1"],
          ["0.5", "100", "300", "3"],
          ["0.1", "900", "9,900", "11"],
          ["0.01", "9,900", "999,900", "101"],
          ["2⁻¹⁰ ≈ 0.00098", "102,300", "104,857,500", "1,025"],
        ],
      },
      after: [
        "A projected kernel, proposed in the projected quantum model of Huang and coauthors and defined by Thanasilp and coauthors as exp(−γ Σₖ ‖ρₖ(x) − ρₖ(y)‖₂²), compares only the one-qubit reduced states ρₖ. Those can be estimated from local measurements, so the global all-zeros event is not needed. It is not a free fix: in the numerical study of Thanasilp and coauthors, the projected kernel reached the regime of exponential decay at a shallower circuit depth (about L ≥ 16 layers) than the fidelity kernel (about L ≥ 75), for their hardware-efficient embedding.",
      ],
    },
    {
      heading: "Worked example: a six-point, three-qubit kernel matrix computed exactly",
      body: [
        "The Learning Centre lesson on quantum machine learning works with a one-qubit Y-rotation kernel and a two-qubit pair, and the Quantum Kernel Lab guides use the ZZ map. This example uses a different map and data, chosen for this page as an illustration. Each layer applies RY(x₁), RY(x₂) and RY(x₃) to qubits 1, 2 and 3, then CZ on the pairs (1, 2), (2, 3) and (3, 1). The feature state is |φ(x)⟩ = L(x)L(x)|000⟩. Because the second layer re-applies the inputs after the entanglers, this is a small instance of data re-uploading, and the overlap no longer factorises over qubits.",
        "The labelled data set has three points per class. Class +1: x₁ = (0.2, 0.5, 0.9), x₂ = (0.4, 0.3, 1.2), x₃ = (0.1, 0.8, 1.0). Class −1: x₄ = (2.1, 1.9, 0.4), x₅ = (2.5, 2.2, 0.7), x₆ = (1.8, 2.4, 0.2). The kernel was computed from the 8-amplitude statevectors in NumPy. As an independent check, the circuit for x₁ followed by the inverse circuit for x₄ was built in Qiskit 2.6.3 and its all-zeros probability, 0.116946227578, matches the NumPy value to better than 10⁻¹⁵; the pair (x₁, x₂) matches likewise.",
      ],
      table: {
        caption: "Exact fidelity kernel for the six points (QuantumAtlas simulation, NumPy 2.5.3, checked with Qiskit 2.6.3, 24 December 2026).",
        headers: ["", "x₁ (+1)", "x₂ (+1)", "x₃ (+1)", "x₄ (−1)", "x₅ (−1)", "x₆ (−1)"],
        rows: [
          ["x₁", "1", "0.8686", "0.9105", "0.1169", "0.4248", "0.1367"],
          ["x₂", "0.8686", "1", "0.7725", "0.0331", "0.2690", "0.0434"],
          ["x₃", "0.9105", "0.7725", "1", "0.0243", "0.2206", "0.0239"],
          ["x₄", "0.1169", "0.0331", "0.0243", "1", "0.8073", "0.9407"],
          ["x₅", "0.4248", "0.2690", "0.2206", "0.8073", "1", "0.7541"],
          ["x₆", "0.1367", "0.0434", "0.0239", "0.9407", "0.7541", "1"],
        ],
      },
      after: [
        "Reading the matrix step by step. The six same-class pairs average 0.842 and the nine cross-class pairs average 0.144, so the kernel does separate the classes. The weakest same-class link is x₅ with x₆ at 0.754, and the strongest cross-class link is x₁ with x₅ at 0.425, the one place where the two clusters come close. The kernel-target alignment, the normalised inner product of K with the label matrix yyᵀ, is 0.577.",
        "The eigenvalues are 0.0228, 0.0674, 0.2222, 0.2512, 2.2981 and 3.1381, and they sum to 6, the trace, as they must. Two large eigenvalues carry the two clusters; the smallest, 0.0228, is the margin by which the matrix is positive definite. Weyl’s inequality says any symmetric perturbation with spectral norm above 0.0228 can make it indefinite, which is the number to keep in mind for the shot-noise section.",
        "A deliberately simple classifier shows the labels are recoverable. For each point, leave it out and compare its mean kernel with the remaining points of each class. The score differences are +0.663, +0.705 and +0.752 for x₁, x₂ and x₃ and −0.816, −0.476 and −0.779 for x₄, x₅ and x₆, so all six are labelled correctly. Training a full SVM on such a matrix is covered on the Quantum Support Vector Machine page.",
      ],
    },
    {
      heading: "How finite shots damage the six-point matrix",
      body: [
        "On a device each of the 15 off-diagonal entries is a binomial count divided by N, independently of the others; the diagonal is fixed at 1. To see the effect, the experiment was repeated 20,000 times for each N in a NumPy simulation. For each estimated matrix the smallest eigenvalue, the spectral norm of the error K̂ − K, and whether any entry read exactly zero were recorded. For the first 3,000 matrices the negative eigenvalues were also clipped to zero and the Frobenius distance to the exact K compared before and after.",
        "The expected Frobenius error has a closed form: √(2 Σ_{i<j} kᵢⱼ(1 − kᵢⱼ)/N). It falls as 1/√N, from 0.587 at 10 shots to 0.0186 at 10,000. The simulated mean distances of 0.572 and 0.0181 agree with it, which is a check on the simulation.",
      ],
      table: {
        caption: "Shot noise on the six-point kernel, 20,000 simulated matrices per row (QuantumAtlas simulation, 24 December 2026). The exact smallest eigenvalue is 0.0228.",
        headers: ["Shots N", "Largest entry SE", "Mean spectral norm of error", "Mean smallest eigenvalue", "Share of matrices not PSD", "Share with an entry read as 0", "Frobenius error raw → clipped"],
        rows: [
          ["10", "0.156", "0.386", "−0.143", "97.2%", "99.8%", "0.572 → 0.521"],
          ["30", "0.090", "0.223", "−0.049", "83.1%", "87.6%", "0.333 → 0.315"],
          ["100", "0.049", "0.122", "−0.003", "50.9%", "20.7%", "0.182 → 0.177"],
          ["1,000", "0.016", "0.039", "0.020", "5.2%", "0%", "0.0572 → 0.0571"],
          ["10,000", "0.0049", "0.012", "0.023", "0%", "0%", "0.0181 → 0.0181"],
        ],
      },
      after: [
        "Three things stand out. First, positive semi-definiteness is lost long before the entries look badly wrong: at 100 shots the worst entry has a standard error under 0.05, yet about half the matrices are not valid kernels, because the margin was only 0.0228. Second, Weyl’s bound is pessimistic: at 1,000 shots the mean error norm, 0.039, exceeds the margin, but only 5.2% of matrices turn negative, since the random error rarely lines up with the weakest eigenvector. Third, clipping negative eigenvalues makes the matrix valid but barely moves it closer to the truth, a 9% improvement at 10 shots and none at 1,000.",
        "Classification is a separate matter. The leave-one-out rule above labelled all six points correctly in 99.98% of 5,000 matrices at 10 shots and in every matrix at 30 shots or more. These clusters are far apart; data with a small margin would need far more shots. The Quantum Kernel Lab guide on shot noise and regularisation studies the accuracy side on a larger data set, with the regularisation constant as the main repair.",
      ],
      code: {
        caption: "Exact and shot-estimated kernel for the six points. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3. Output: k(x1,x4) exact 0.1169, estimate 0.08; smallest eigenvalue exact 0.0228; smallest eigenvalue estimate −0.0352.",
        lines: [
          "import numpy as np",
          "def ry(t): c, s = np.cos(t/2), np.sin(t/2); return np.array([[c, -s], [s, c]])",
          "CZ_RING = np.array([1, 1, 1, -1, 1, -1, -1, -1.0])  # CZ(0,1)CZ(1,2)CZ(2,0) diagonal",
          "def feature_state(x, layers=2):",
          "    psi = np.zeros(8); psi[0] = 1.0",
          "    for _ in range(layers):",
          "        psi = CZ_RING * (np.kron(np.kron(ry(x[0]), ry(x[1])), ry(x[2])) @ psi)",
          "    return psi",
          "X = np.array([[0.2, 0.5, 0.9], [0.4, 0.3, 1.2], [0.1, 0.8, 1.0],",
          "              [2.1, 1.9, 0.4], [2.5, 2.2, 0.7], [1.8, 2.4, 0.2]])",
          "S = np.array([feature_state(x) for x in X])",
          "K = (S @ S.T) ** 2                      # exact fidelity kernel",
          "rng = np.random.default_rng(1)",
          "N = 100                                  # shots per off-diagonal entry",
          "K_hat = np.eye(6)",
          "for i in range(6):",
          "    for j in range(i + 1, 6):",
          "        K_hat[i, j] = K_hat[j, i] = rng.binomial(N, K[i, j]) / N",
          "print(\"k(x1,x4) exact\", round(K[0, 3], 4), \" estimate\", K_hat[0, 3])",
          "print(\"smallest eigenvalue exact\", round(np.linalg.eigvalsh(K)[0], 4))",
          "print(\"smallest eigenvalue estimate\", round(np.linalg.eigvalsh(K_hat)[0], 4))",
        ],
      },
    },
    {
      heading: "Exponential concentration measured on the same feature map",
      body: [
        "Thanasilp, Wang, Cerezo and Holmes (arXiv 2208.11060, version 2 dated April 2024) show that, under certain conditions, kernel values over different inputs concentrate exponentially in n toward a fixed value. If the spread is exponentially small, a polynomial number of shots cannot tell the estimated Gram matrix from a fixed matrix with ones on the diagonal and a constant off the diagonal, the convex solver then returns parameters set by sampling noise, and the trained model’s predictions on new inputs do not depend on the input. They name four sources: the expressivity of the embedding, global measurement, entanglement and noise. Their expressivity result measures how far the ensemble of embedded states is from a 2-design, a set that reproduces the first two moments of Haar-random states.",
        "For Haar-random pure states in dimension d = 2ⁿ the fidelity kernel has mean 1/d, second moment 2/(d(d + 1)) and variance (d − 1)/(d²(d + 1)). The second moment equals 1/(2ⁿ⁻¹(2ⁿ + 1)), the Haar constant that appears in the paper’s expressivity theorem. A sampling check for this page confirmed these: for n = 3, 20,000 random pairs gave a mean of 0.1253 against 0.125 and a second moment of 0.0279 against 0.0278. The median of the Haar distribution is 1 − 2^(−1/(d − 1)), about ln 2/d for large d.",
        "To see the effect on a concrete circuit, the two-layer RY and CZ-ring map from the worked example was extended to n qubits (a CZ ring on all n, a single CZ for n = 2) and evaluated on 2,000 random input pairs per row (600 at 12 qubits), each feature uniform on [0, 2π]. A second set of rows multiplies every input by a bandwidth c = 0.1 before encoding, the hyperparameter studied by Shaydulin and Wild.",
      ],
      table: {
        caption: "Kernel values between random inputs for the two-layer RY–CZ ring map (QuantumAtlas simulation, NumPy 2.5.3, 24 December 2026). P(0 at 1,000 shots) is the mean of (1 − k)¹⁰⁰⁰ over the sampled pairs. Shots for the median use N = (1 − k)/(0.01k).",
        headers: ["Qubits n", "Mean k", "Median k", "Haar mean 2⁻ⁿ", "P(entry reads 0 at 1,000 shots)", "Shots for 10% error on the median", "Mean k with bandwidth 0.1"],
        rows: [
          ["2", "0.393", "0.342", "0.25", "2.6%", "192", "0.885"],
          ["4", "0.186", "0.107", "0.0625", "4.8%", "837", "0.783"],
          ["6", "0.0574", "0.0170", "0.0156", "13.9%", "5,780", "0.691"],
          ["8", "0.0224", "0.00419", "0.00391", "26.5%", "23,800", "0.612"],
          ["10", "0.00924", "0.000923", "0.000977", "45.2%", "108,000", "0.540"],
          ["12", "0.00362", "0.000265", "0.000244", "59.5%", "377,000", "0.473"],
        ],
      },
      after: [
        "The median falls by a factor of about 1,300 from 2 to 12 qubits and, from 6 qubits on, sits close to the Haar mean 2⁻ⁿ; at 12 qubits it is within a factor of 1.6 of the Haar median 1.69 × 10⁻⁴. The mean is larger, 15 times the Haar mean at 12 qubits, because a minority of pairs keep large overlaps: this shallow, real-valued map is not a 2-design, so it is a random-like map rather than a random one. For the typical pair, though, the shot cost of resolving one entry grows by a factor of 3.5 to 7 for every two qubits added, and at 12 qubits most entries are recorded as exactly zero with a 1,000-shot budget.",
        "The bandwidth rows show the standard repair. With inputs scaled by 0.1 every rotation is small, the states stay near |0ⁿ⟩ and near each other, and the mean kernel decays only from 0.885 to 0.473 over the same range. Shaydulin and Wild report that tuning the bandwidth mitigates the decay and, in their experiments, lets performance improve with qubit count. The price is that a map squeezed close to the starting state is also closer to something classically easy, which is the tension the Quantum Kernel Lab guide on concentration discusses for the ZZ map.",
      ],
    },
    {
      heading: "Hardware noise flattens kernels in a way shots cannot fix",
      body: [
        "Gate and readout errors bias each entry rather than adding zero-mean scatter. A simple model makes the direction clear. If the whole compute-uncompute circuit suffers a global depolarising channel of strength p, the output state becomes (1 − p)ρ + p I/2ⁿ, so the probability of all zeros is (1 − p)k + p/2ⁿ. Every entry moves toward 2⁻ⁿ by the same fraction, and the diagonal, if measured instead of set to 1, drops to 1 − p + p/2ⁿ.",
        "Thanasilp and coauthors analyse a more realistic case, unital Pauli noise before and after each embedding layer. For the fidelity kernel they bound the distance of the noisy value from 1/2ⁿ by q^(2L+1) times a constant depending on the initial state, where q < 1 characterises the noise and L is the number of layers, so the kernel flattens exponentially with depth. They state that the exponential concentration cannot be resolved with current common error mitigation techniques. Both IBM experiments in the hardware table used first-order zero-noise extrapolation, which reduces the bias for shallow circuits but cannot recover signal that has decayed below the shot noise.",
      ],
      table: {
        caption: "Global depolarising model, observed all-zeros probability (1 − p)k + p/2ⁿ (this page’s arithmetic; p values are illustrations, not device figures).",
        headers: ["Qubits n", "Noise p", "True k = 0", "True k = 0.5", "True k = 1"],
        rows: [
          ["3", "0.1", "0.0125", "0.4625", "0.9125"],
          ["3", "0.3", "0.0375", "0.3875", "0.7375"],
          ["10", "0.3", "0.00029", "0.3503", "0.7003"],
        ],
      },
      after: [
        "Under this model the contrast between the most and least similar pairs shrinks from 1 to 1 − p, and a classical solver sees a uniformly compressed matrix. Uniform compression is the easy case, because rescaling undoes it; real devices add qubit-dependent and readout-dependent errors that change the matrix’s shape. The Learning Centre lesson on readout and measurement errors covers how the all-zeros outcome itself can be misread.",
      ],
    },
    {
      heading: "What the theory papers prove and argue about usefulness",
      body: [
        "Schuld and Killoran’s 2018 paper frames the encoding as a feature map into a Hilbert space and the device as a way to compute inner products that are classically intractable. It proposes kernel estimation and variational classification as two routes, and illustrates them on two-dimensional benchmark data with a squeezing feature map. It does not claim an advantage on any data set.",
        "Liu, Arunachalam and Temme (arXiv 2010.02174) give the one rigorous separation. They build a family of data sets on which a standard SVM with a quantum-estimated kernel, run on a fault-tolerant computer, classifies well, while no classical learner does better than random guessing by more than an inverse polynomial, assuming the discrete logarithm problem is hard. The abstract stresses that the quantum classifier tolerates additive errors in the kernel entries from finite sampling and needs only classical access to the data. Glick and coauthors note that covariant kernels can give provable separations for specific problems and cite this discrete-logarithm case.",
        "Huang, Broughton, Mohseni, Babbush, Boixo, Neven and McClean (“Power of data”, arXiv 2011.01938) argue that some functions hard to compute classically become easy to predict once a classical model is given training data. They propose prediction-error bounds as a test for potential advantage, introduce a projected quantum model with a rigorous speedup in the fault-tolerant regime, and report numerics up to 30 qubits in which a prediction advantage over some classical models appears on data sets engineered for it. Their message for kernels on classical data is caution: with enough data, classical models can be competitive.",
        "Kübler, Buchholz and Schölkopf (arXiv 2106.03747) study the function classes that quantum kernels define. They argue that an exponentially large feature space makes generalisation hard, that efficient evaluation of an inner product is no guarantee of advantage because classical kernels can also have infinite-dimensional feature spaces, and that advantage is plausible only when problem knowledge is built into the circuit in a way classical methods cannot copy, most likely for data from quantum processes.",
      ],
      bullets: [
        "Proven: a separation for a constructed discrete-logarithm task, robust to sampling error, on fault-tolerant hardware (Liu, Arunachalam and Temme).",
        "Proven: exponential concentration bounds for expressive, global, highly entangling or noisy embeddings (Thanasilp and coauthors).",
        "Argued with numerics: classical models with data often match quantum kernels (Huang and coauthors); bandwidth tuning restores useful kernels (Shaydulin and Wild).",
        "Not shown: an advantage on natural classical data on any device.",
      ],
    },
    {
      heading: "Budgeting a quantum kernel workflow",
      body: [
        "Because the cost of one entry is shots times circuit time, and the number of entries is quadratic, the budget is easy to write down before any experiment. The table uses the compute-uncompute circuit and counts only the training matrix; prediction adds M entries per test point. The shot levels are 1,000, a common default, and 50,000, the level Havlíček and coauthors used. The totals are this page’s arithmetic.",
      ],
      table: {
        caption: "Circuit runs for one training kernel matrix (this page’s arithmetic).",
        headers: ["Training points M", "Distinct entries M(M − 1)/2", "Runs at 1,000 shots", "Runs at 50,000 shots"],
        rows: [
          ["6 (worked example)", "15", "15,000", "750,000"],
          ["40 (Havlíček et al. training set size)", "780", "780,000", "39,000,000"],
          ["100", "4,950", "4,950,000", "247,500,000"],
          ["500", "124,750", "124,750,000", "6,237,500,000"],
        ],
      },
      after: [
        "Two adjustments matter more than raw shot counts. If entries have concentrated, the shots per entry must rise with n, as in the concentration table, so the 1,000-shot column becomes meaningless above about 8 qubits for that map. If the kernel has trainable parameters, as in Glick and coauthors’ kernel alignment, every optimiser step needs a fresh matrix, multiplying the total by the number of steps. Thanasilp and coauthors show kernel-target alignment can itself concentrate for parametrised embeddings.",
        "Prediction cost is often forgotten. A support vector machine needs the kernel between a new point and each support vector, so a model with 100 support vectors costs 100 entries per prediction, each with its own shot budget. Classical kernels pay nothing comparable.",
      ],
    },
    {
      heading: "Reading a quantum kernel result critically",
      body: [
        "Results in this area are easy to overstate, because a small demonstration can look like a large claim. These questions, drawn from the papers above, separate a pipeline test from evidence of advantage.",
      ],
      bullets: [
        "Is the data synthetic and generated to match the feature map? Havlíček and coauthors and Glick and coauthors both used constructed data, which is legitimate for testing hardware but says nothing about natural data.",
        "Is the circuit classically simulable at the reported size? Glick and coauthors say theirs is. If it is, the same kernel can be computed exactly on a laptop or cluster.",
        "What classical baseline was used? Huang and coauthors argue that the right comparison is a classical model trained on the same data, not a fixed classical kernel chosen to lose.",
        "How large are the off-diagonal entries, and how many shots were used? Peters and coauthors note that attention to shot statistics and the mean size of kernel elements was needed for good results.",
        "Was the matrix repaired, mitigated or regularised, and were hyperparameters such as bandwidth tuned on noisy estimates?",
        "Does the claimed advantage rest on a proof, and under what assumption? The only proof so far is the discrete-logarithm construction, on fault-tolerant hardware.",
      ],
    },
  ],
  refs: [
    { title: "Supervised learning with quantum enhanced feature spaces (Havlíček, Córcoles, Temme, Harrow, Kandala, Chow, Gambetta)", url: "https://arxiv.org/pdf/1804.11326", publisher: "arXiv", note: "Opened 24 December 2026. Read the full text (v2, dated June 2018): feature map U_Φ(x) with φᵢ = xᵢ and φ₁₂ = (π − x₁)(π − x₂), 2 qubits of a five-transmon processor, 20 training points per label, 50,000 shots per kernel entry, zero-noise extrapolation with stretch 1.5, 100%, 100% and 94.75% success, unproven hardness conjecture and no advantage claimed." },
    { title: "Quantum machine learning in feature Hilbert spaces (Schuld, Killoran)", url: "https://arxiv.org/abs/1803.07128", publisher: "arXiv", note: "Opened 24 December 2026. Abstract page: submitted 19 March 2018, DOI 10.1103/PhysRevLett.122.040504; kernel and variational approaches; squeezing feature map on two-dimensional benchmark data." },
    { title: "Exponential concentration in quantum kernel methods (Thanasilp, Wang, Cerezo, Holmes)", url: "https://arxiv.org/pdf/2208.11060", publisher: "arXiv", note: "Opened 24 December 2026. Read the full text (v2, April 2024): fidelity and projected kernel definitions, four sources of concentration, Haar constant 1/(2ⁿ⁻¹(2ⁿ + 1)), noise bound decaying as q^(2L+1), statement that common error mitigation cannot resolve it, projected kernel decay at about L ≥ 16 against L ≥ 75." },
    { title: "Power of data in quantum machine learning (Huang, Broughton, Mohseni, Babbush, Boixo, Neven, McClean)", url: "https://arxiv.org/abs/2011.01938", publisher: "arXiv", note: "Opened 24 December 2026. Abstract page: classical models with data can be competitive; prediction-error methodology; projected quantum model with a fault-tolerant speedup; numerics up to 30 qubits; DOI 10.1038/s41467-021-22539-9." },
    { title: "A rigorous and robust quantum speed-up in supervised machine learning (Liu, Arunachalam, Temme)", url: "https://arxiv.org/abs/2010.02174", publisher: "arXiv", note: "Opened 24 December 2026. Abstract page: SVM with kernel estimated on a fault-tolerant computer, discrete-logarithm assumption, no classical learner inverse-polynomially better than guessing, robustness to additive sampling error, classical data access." },
    { title: "The Inductive Bias of Quantum Kernels (Kübler, Buchholz, Schölkopf)", url: "https://arxiv.org/abs/2106.03747", publisher: "arXiv", note: "Opened 24 December 2026. Abstract page: exponentially large feature spaces generalise poorly, efficient inner products do not guarantee advantage, advantage needs problem knowledge in the circuit, likelier for quantum data." },
    { title: "Importance of Kernel Bandwidth in Quantum Machine Learning (Shaydulin, Wild)", url: "https://arxiv.org/abs/2111.05451", publisher: "arXiv", note: "Opened 24 December 2026. Abstract page: bandwidth hyperparameter controls expressivity, optimised bandwidth mitigates exponential decay of kernel values and improves performance with qubit count; DOI 10.1103/PhysRevA.106.042407." },
    { title: "Covariant quantum kernels for data with group structure (Glick, Gujarati, Córcoles, Kim, Kandala, Gambetta, Temme)", url: "https://arxiv.org/pdf/2105.03406", publisher: "arXiv", note: "Opened 24 December 2026. Read the full text (v2, March 2022): ibmq_kolkata 27 qubits, 20 training and 100 test points, 8,192 shots, zero-noise extrapolation with stretch 1 and 1.3, no readout mitigation, 100% test success after SPSA step 13, compute-uncompute estimation, circuit classically simulable, no advantage claimed." },
    { title: "Machine learning of high dimensional data on a noisy quantum processor (Peters et al.)", url: "https://arxiv.org/abs/2101.09581", publisher: "arXiv", note: "Opened 24 December 2026. Abstract page: quantum kernel method on Google Sycamore with 17 qubits, supernova data with 67 features, attention to shot statistics and kernel size, accuracy comparable to classical techniques, no advantage claimed." },
  ],
};
