import type { DeepProfile } from "../deepTypes";

export const quantumPca: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What the 2013 paper claims: O(R log d) against tomography, and the fine print attached",
      body: [
        "The arXiv version of Lloyd, Mohseni and Rebentrost (v2, 16 September 2013) builds everything on one identity, its Equation 1. Let S be the swap between a system register in state σ and a register holding a copy of ρ. Apply e^(−iSΔ) to the pair and take the partial trace over the copy. The paper expands the result as σ − iΔ[ρ, σ] + O(Δ²); written out exactly it is cos²Δ · σ + sin²Δ · ρ − i sinΔ cosΔ [ρ, σ], a form this page’s simulation reproduces to within 2 × 10⁻¹⁶ for Δ = 0.1. The first-order term is exactly one step of evolution under the Hamiltonian ρ.",
        "Repeating the step n times with Δ = t/n gives e^(−iρt) σ e^(iρt) up to an error that grows like n Δ² = t²/n. The paper states the copy count as n = O(t² ε⁻¹ |ρ − σ|²), at most O(t²/ε), to reach accuracy ε. The time cost per step is that of one swap between two log₂ d-qubit registers, which is where the log d in every later bound comes from.",
        "From there the paper states that the eigenvectors and eigenvalues of a state close to rank R (meaning ‖ρ − PρP‖₁ ≤ ε for a projector P onto R dimensions, with R much smaller than d) can be revealed in time O(R log d), and compares this with O(R d log d) for compressive tomography. Its Equation 2 gives the output of phase estimation when ρ itself is the input: Σ_i r_i |χ_i⟩⟨χ_i| ⊗ |r̃_i⟩⟨r̃_i|, a mixture in which each eigenvector |χ_i⟩ sits next to an estimate of its eigenvalue, weighted by that eigenvalue.",
      ],
      bullets: [
        "Large eigenvalues required: the paper says the method is most effective when some eigenvalues of ρ are large, and that if all eigenvalues are of order 1/d the evolution time must be of order d.",
        "Copies for phase estimation: with improved phase estimation the paper takes t = O(1/ε) for precision ε, so n = O(1/ε³) copies of ρ.",
        "Classical data: write the covariance as X = A†A with A = Σ_i |a_i| |e_i⟩⟨a_i| and assume qRAM access |i⟩|0⟩|0⟩ → |i⟩|a_i⟩|‖a_i‖⟩. That prepares Σ_i |a_i| |e_i⟩|a_i⟩, and the reduced state of one register is X up to normalisation.",
        "Proposed uses: quantum self-tomography, process tomography through the Choi–Jamiołkowski state, and assigning a state to one of two classes by the sign of eigenvalues of ρ − σ.",
      ],
      after: [
        "The comparison in that bullet list matters. The exponential gap is between O(R log d) and O(R d log d) for learning a quantum state that is handed over in copies. The paper does not claim, and could not, an exponential gap against classical PCA of a matrix that someone first has to load.",
      ],
    },
    {
      heading: "Building this page’s ρ: 50 samples, 4 features, two hidden factors",
      body: [
        "The Learning Centre lesson Density Matrices & Mixed States and the dictionary entries on density matrices and the partial trace use one- and two-qubit textbook states; the dequantization entry uses the vector (3, 1, 2, 1) and a 1,000 × 50 random matrix. This page builds a covariance matrix from data instead, so the eigenvalues have a statistical meaning.",
        "Recipe (illustration): draw two hidden factors z₁, z₂ from a standard normal distribution for each of 50 samples, using NumPy’s default generator with seed 24. Mix them into four features with the matrix whose rows are (2.0, 0.0), (1.5, 0.5), (0.0, 1.0) and (0.5, −0.8), then add independent noise of standard deviation 0.3. Features 1 and 2 follow mostly the first factor, feature 3 the second, and feature 4 a mixture with opposite signs. The sample covariance, with the mean removed and division by 49, is below.",
      ],
      table: {
        caption: "Sample covariance C of the 4-feature data set and its normalised version ρ = C/tr C (tr C = 9.2111). QuantumAtlas computation, NumPy 2.5.3, seed 24.",
        headers: ["Row", "C: col 1", "C: col 2", "C: col 3", "C: col 4", "ρ: diagonal entry"],
        rows: [
          ["Feature 1", "4.5315", "3.2705", "0.1500", "1.2206", "0.4920"],
          ["Feature 2", "3.2705", "2.7439", "0.5271", "0.5808", "0.2979"],
          ["Feature 3", "0.1500", "0.5271", "0.9538", "−0.6712", "0.1036"],
          ["Feature 4", "1.2206", "0.5808", "−0.6712", "0.9818", "0.1066"],
        ],
      },
      after: [
        "The eigenvalues of C are 7.3186, 1.7041, 0.1218 and 0.0666. Dividing by the trace gives the eigenvalues of ρ: 0.7945, 0.1850, 0.0132 and 0.0072, which sum to 1. They are the fractions of variance along each principal direction, so the first component explains 79.45% and the first two 97.95%, matching the two hidden factors. The top eigenvector, up to an overall sign, is (0.7815, 0.5893, 0.0462, 0.1996): mostly features 1 and 2, as the mixing matrix predicts.",
        "Two more numbers matter for the quantum algorithm. The purity tr ρ² is 0.6658, well above the 0.25 of the maximally mixed 4 × 4 state, so ρ is far from the all-eigenvalues-equal case the 2013 paper warns about. And ρ needs two qubits, because log₂ 4 = 2. A quantum device would hold ρ as a two-qubit mixed state; this page simulates that state exactly as a 4 × 4 matrix.",
      ],
    },
    {
      heading: "Partial swaps in NumPy: error of e^(−iρt) against copies at t = π",
      body: [
        "The first experiment tests density matrix exponentiation alone. The working register starts in |00⟩, the first basis state, and the target is the exactly rotated state e^(−iρπ) |00⟩⟨00| e^(iρπ), computed with SciPy’s matrix exponential. Each of the n steps forms σ ⊗ ρ, applies cos(Δ)·I − i sin(Δ)·S with Δ = π/n, and traces out the copy. The error is the trace distance, half the sum of the absolute eigenvalues of the difference.",
      ],
      table: {
        caption: "Density matrix exponentiation for this page’s ρ at t = π, input |00⟩. QuantumAtlas simulation run on 24 December 2026 with Python 3.13, NumPy 2.5.3, SciPy 1.18.1.",
        headers: ["Copies n", "Trace-distance error", "n × error"],
        rows: [
          ["5", "0.5282", "2.64"],
          ["10", "0.3610", "3.61"],
          ["20", "0.2159", "4.32"],
          ["50", "0.0971", "4.85"],
          ["100", "0.0505", "5.05"],
          ["200", "0.0258", "5.16"],
          ["500", "0.0105", "5.22"],
          ["1,000", "0.00525", "5.25"],
        ],
      },
      code: {
        caption: "Run on 24 December 2026 with Python 3.13, NumPy 2.5.3 (and SciPy 1.18.1 for expm). Output: 10 0.36097, 100 0.05053, 1000 0.00525, then the eigenvalues [0.7945 0.185 0.0132 0.0072].",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "rng = np.random.default_rng(24)",
          "z = rng.normal(size=(50, 2))",
          "A = np.array([[2.0, 0.0], [1.5, 0.5], [0.0, 1.0], [0.5, -0.8]])",
          "X = z @ A.T + 0.3 * rng.normal(size=(50, 4))",
          "C = np.cov(X, rowvar=False); rho = C / np.trace(C)",
          "S = np.eye(16)[[4 * (k % 4) + k // 4 for k in range(16)]]",
          "sigma = np.zeros((4, 4)); sigma[0, 0] = 1; t = np.pi",
          "U = expm(-1j * rho * t); target = U @ sigma @ U.conj().T",
          "for n in [10, 100, 1000]:",
          "    D = t / n; step = np.cos(D) * np.eye(16) - 1j * np.sin(D) * S",
          "    s = sigma.astype(complex)",
          "    for _ in range(n):  # one fresh copy of rho per step",
          "        big = step @ np.kron(s, rho) @ step.conj().T",
          "        s = np.einsum('ijkj->ik', big.reshape(4, 4, 4, 4))",
          "    err = 0.5 * np.abs(np.linalg.eigvalsh(s - target)).sum()",
          "    print(n, round(err, 5))",
          "print(np.round(np.linalg.eigvalsh(rho)[::-1], 4))",
        ],
      },
      after: [
        "Reading the table: past about 50 copies the product n × error levels off near 5.2, so the error falls as 1/n, the behaviour the t²/n bound predicts. Doubling the evolution time at a fixed 100 copies multiplies the error by 3.88 (from 0.0130 at t = π/2 to 0.0505 at t = π), close to the factor 4 of a t² law, and by 3.55 from t = π to t = 2π (error 0.179), where 100 copies are no longer many compared with t².",
        "The error depends on the input state, which is why the 2013 bound carries the factor |ρ − σ|². Across 200 random pure two-qubit inputs with 100 copies, the mean error was 0.070 and the worst 0.093. One input gives no error at all: feeding ρ itself leaves it unchanged to 8 × 10⁻¹⁶, because ρ commutes with itself. That is not a problem for PCA, since phase estimation uses the controlled version, which does act non-trivially.",
        "The controlled version, needed by phase estimation, was tested with a control qubit in |+⟩ and t = 2π. Errors were 0.215, 0.121, 0.0648, 0.0335, 0.0170, 0.00858 and 0.00431 for 50, 100, 200, 400, 800, 1,600 and 3,200 copies, again a 1/n law with n × error approaching 13.8. Over 30 random joint input states at 1,600 copies the worst error was 0.0173, giving an empirical constant of about 27.7 for error × n at t = 2π. That constant drives the copy table further down.",
      ],
    },
    {
      heading: "Three clock qubits on e^(2πiρ): reading 0.7945 from a copy-built unitary",
      body: [
        "Phase estimation needs U with eigenphases that encode the eigenvalues. This page uses U = e^(+2πiρ), so eigenvalue r appears as phase r in [0, 1). The positive sign comes from running the partial swaps with negative Δ. The clock has m = 3 qubits, the system register starts in ρ itself, and controlled-U^(2^j) for j = 0, 1, 2 is built from 1, 2 and 4 units of n₀ copies each, so the total is 7n₀ copies. An inverse quantum Fourier transform on the clock follows, then the clock is read.",
        "With 3 bits the clock can only show multiples of 1/8. The top eigenvalue 0.7945 lies between 0.75 and 0.875, so its peak lands mostly on 0.75 with leakage to neighbours, and the second eigenvalue 0.1850 lands mostly on 0.125 and 0.25. The exact column below uses SciPy’s matrix exponential for U; the other columns replace each controlled power by controlled partial swaps with fresh copies. The closed-form channel used for speed was checked against the full three-register simulation to within 2 × 10⁻¹⁷.",
      ],
      table: {
        caption: "3-bit phase estimation readout, input ρ, U = e^(2πiρ). Total copies = 7n₀. QuantumAtlas simulation run on 24 December 2026 with Python 3.13, NumPy 2.5.3, SciPy 1.18.1.",
        headers: ["Clock reading", "Exact U", "140 copies", "1,400 copies", "13,580 copies"],
        rows: [
          ["0.000", "0.0572", "0.1073", "0.0644", "0.0580"],
          ["0.125", "0.0958", "0.0828", "0.0881", "0.0948"],
          ["0.250", "0.0803", "0.0866", "0.0846", "0.0809"],
          ["0.375", "0.0199", "0.0711", "0.0261", "0.0205"],
          ["0.500", "0.0199", "0.0693", "0.0281", "0.0208"],
          ["0.625", "0.0420", "0.1037", "0.0538", "0.0433"],
          ["0.750", "0.5198", "0.2567", "0.4746", "0.5148"],
          ["0.875", "0.1651", "0.2224", "0.1802", "0.1669"],
          ["Total-variation distance from exact", "0", "0.2760", "0.0528", "0.0059"],
        ],
      },
      after: [
        "With 140 copies the readout is close to uniform noise and the principal component is hard to see. With 13,580 copies, the number the worst-case constant of 27.7 predicts for error 0.1, the readout matches the exact one to 0.006: the worst-case estimate is pessimistic for this input by more than a factor of ten.",
        "More clock bits sharpen the peak. With an exact U, the most likely reading and its probability are 0.8125 with 0.602 for 4 bits, 0.7969 with 0.738 for 6 bits, 0.7930 with 0.450 for 8 bits and 0.7949 with 0.477 for 10 bits. The probability of landing within one bin of 0.7945 stays between 0.69 and 0.77 in all these cases, never above the eigenvalue itself, because the top eigenvector is only present in the input with weight 0.7945. After a reading near 0.79 the system register holds approximately the top eigenvector (0.7815, 0.5893, 0.0462, 0.1996) as a two-qubit state.",
      ],
    },
    {
      heading: "The copy bill: clock bits against copies of ρ",
      body: [
        "For m clock bits the controlled powers U, U², …, U^(2^(m−1)) add up to a total evolution time T = 2π(2^m − 1). Spreading an error budget δ over them in proportion to their lengths is equivalent to one long evolution of time T, so the copy count is about 27.7 (2^m − 1)²/δ, using the empirical constant from the controlled simulation above. Two budgets are shown: a fixed δ = 0.1, and δ equal to the precision 2^(−m), which is the choice behind the 1/ε³ in the 2013 paper.",
      ],
      table: {
        caption: "Estimated copies of this page’s 2-qubit ρ for m-bit phase estimation, from the empirical constant 27.7 (worst of 30 random inputs). QuantumAtlas calculation; an illustration, not a hardware estimate.",
        headers: ["Clock bits m", "Precision 2^(−m)", "Total time T", "Copies at δ = 0.1", "Copies at δ = 2^(−m)"],
        rows: [
          ["3", "0.125", "44.0", "1.36 × 10⁴", "1.08 × 10⁴"],
          ["4", "0.0625", "94.2", "6.22 × 10⁴", "9.96 × 10⁴"],
          ["5", "0.0313", "194.8", "2.66 × 10⁵", "8.51 × 10⁵"],
          ["6", "0.0156", "395.8", "1.10 × 10⁶", "7.03 × 10⁶"],
          ["8", "0.00391", "1,602.2", "1.80 × 10⁷", "4.60 × 10⁸"],
          ["10", "0.000977", "6,427.7", "2.89 × 10⁸", "2.96 × 10¹⁰"],
          ["12", "0.000244", "25,729.6", "4.64 × 10⁹", "1.90 × 10¹²"],
        ],
      },
      after: [
        "Each extra bit multiplies the fixed-δ column by about 4 (the 1/ε² law) and the δ = ε column by about 8 (the 1/ε³ law). Kimmel and co-authors (2016) proved that Θ(t²/δ) copies are both sufficient and necessary for simulating e^(−iρt), so no cleverer swap schedule can remove the t² factor. Their Corollary 22 shows that Kitaev-style phase estimation, which uses repeated short runs instead of one coherent long run, reaches precision ε with O(1/ε²) copies at constant failure probability, a polynomial improvement over the 2013 count.",
        "What does not appear in the table is the dimension. Kimmel et al.’s Remark 2 says each partial swap can be built from O(log D) single-qubit and Fredkin gates, so the whole protocol takes O(log D · t²/δ) gates. For d = 2²⁰ the registers have 20 qubits instead of 2, and the copy count for the same t and δ is unchanged; only each swap gets longer. That is the genuine log d scaling, paid for in copies, each of which a classical-data version must load.",
      ],
    },
    {
      heading: "Hardware so far: an NV centre, an NMR processor, and a proof without a PCA run",
      body: [
        "Only small demonstrations exist, and both 2021 experiments changed the algorithm to fit the hardware. The table lists what each source reports; the values are the authors’ or the institution’s own.",
      ],
      table: {
        caption: "Reported quantum PCA experiments and the closest hardware-backed theory result. Values as reported by the sources listed.",
        headers: ["Year", "Group and source", "Platform and size", "What was done", "Reported numbers"],
        rows: [
          ["2021", "Li, Chai, Guo, Ji, Wang, Shi, Wang, Lloyd, Du (arXiv:2104.02476, Science Advances DOI 10.1126/sciadv.abg2589)", "NV centre in diamond at ambient conditions: electron spin as probe, ¹⁴N and ¹³C nuclear spins as a 2-qubit register (3 qubits)", "Resonant qPCA: a frequency-scanned probe qubit finds eigenvalues and distils the first principal component of a prepared 4 × 4 state", "Initialisation fidelity about 95%; distillation efficiency 86.0% and fidelity 0.90 with dynamical decoupling, against 48.1% and 0.73 without; eigenvalue precision 2^(−10)"],
          ["2021", "Xin, Che, Lu, Li, Dong and co-authors (Physical Review Letters, DOI 10.1103/PhysRevLett.126.110502), as described by SUSTech", "Four-qubit NMR quantum simulator", "Variational qPCA with parameterised circuits, trained by hybrid quantum-classical optimisation, applied to face recognition", "No figures given on the news page; its Figure 2 is described as comparing measured eigenvectors and eigenvalues with theory"],
          ["2021", "Huang and co-authors (arXiv:2112.00778)", "Superconducting processor, experiments on up to 40 qubits", "Theorem 2 proves a principal-component learning advantage; the hardware runs covered other learning tasks", "No PCA run; largest circuits 842 and 1,388 gates at 40 qubits for the dynamics tasks"],
        ],
      },
      after: [
        "The Li et al. state was ρ = 0.15σ_z ⊗ I + 0.09σ_x ⊗ I − 0.03 I ⊗ σ_z + I₄/4, chosen by the authors rather than taken from data; its eigenvalues, computed here, are 0.4549, 0.3949, 0.1051 and 0.0451. The 86.0% figure is the share of the principal-component population moved into the probe’s |1⟩ subspace, and 0.90 is the fidelity of the post-selected register with that component. The authors say the 2^(−10) precision is equivalent to ideal phase estimation with ten ancilla qubits, and that their method minimises ancilla qubits at the cost of more repetitions. They also state that both their method and standard qPCA need the conditional evolution e^(−iρt) and evolution time of order 1/ε.",
        "What these runs did not show: neither exponentiated an unknown ρ from a stream of fresh copies, neither went beyond a few qubits, and neither competed with a classical computer, which diagonalises a 4 × 4 matrix trivially. The Huang et al. paper is the strongest evidence that PCA-type processing of quantum data can pay off, but as a theorem, not a hardware PCA result. For the quantum-enhanced principal-component protocol they point to the 2013 phase-estimation route, which needs fault-tolerant hardware, or to near-term alternatives, virtual cooling and virtual distillation.",
      ],
    },
    {
      heading: "Tang’s classical rival: same sampling access, polynomial gap",
      body: [
        "Tang’s paper (arXiv:1811.00414, v3 of 6 August 2021; Physical Review Letters 127, 060503) asks what a classical algorithm can do if it gets the classical analogue of fast state preparation: sample and query access to the data matrix A, meaning it can read entries and draw a row with probability proportional to its squared norm. Her Problem 7 needs a threshold σ with the top k singular values at least σ, and a gap σ_i² − σ_(i+1)² ≥ η‖A‖_F² between them. Both are assumptions the quantum algorithm also needs, as the paper points out.",
        "Writing K = ‖A‖_F²/σ², Tang restates the qPCA cost as Õ(T K min(ε_σ, δ)^(−3)), with T the cost of preparing one copy, and proves (Theorem 9) a classical cost of order T K¹²/(ε_σ⁶ ε_v¹²) in the simplified non-degenerate case, for eigenvalue error ε_σ‖A‖_F² and eigenvector error ε_v. The output is estimates of the top eigenvalues and sample-and-query access to approximate eigenvectors, a classical stand-in for holding |χ_i⟩.",
      ],
      table: {
        caption: "Scaling comparison for finding the top-k principal components. Quantum and dequantized rows from Tang (arXiv:1811.00414, Theorems 8 and 9); K values for this page’s data computed by QuantumAtlas.",
        headers: ["Method", "Input model", "Dependence on dimension d", "Other parameters", "Output"],
        rows: [
          ["qPCA (Lloyd, Mohseni, Rebentrost)", "Copies of ρ, each costing T to prepare", "Through T and log d swaps", "K/ε³ (Tang’s restatement)", "Eigenvalue estimates and eigenvector states"],
          ["Dequantized PCA (Tang)", "ℓ² sampling and query access to A", "Polylogarithmic", "K¹²/(ε_σ⁶ ε_v¹²) in the simplified case", "Eigenvalue estimates and sampling access to eigenvectors"],
          ["Classical dense PCA", "Whole matrix in memory", "Polynomial, from reading all entries", "None beyond numerical precision", "Explicit eigenvectors"],
          ["This page’s data, k = 1", "σ² = 7.3186", "d = 4", "K = 1.2586, K¹² ≈ 15.8", "Illustration"],
          ["This page’s data, k = 2", "σ² = 1.7041", "d = 4", "K = 5.4054, K¹² ≈ 6.2 × 10⁸", "Illustration"],
        ],
      },
      after: [
        "The last two rows show why dequantization removes the exponential gap without making the classical algorithm practical. Asking for one dominant component gives K close to 1 and a mild K¹² of about 16. Asking for two components on the same data pushes the threshold down to the second eigenvalue, K rises to 5.4 and K¹² to about 6 × 10⁸, before any factor in 1/ε. A quantum algorithm with a cost linear in K keeps a large polynomial edge in such cases, assuming copies are cheap.",
        "Chia, Gilyén, Li, Lin, Tang and Wang (arXiv:1910.06151, posted 14 October 2019) generalised the idea: in the QRAM input model, quantum singular value transformation of low-rank matrices has a classical counterpart whose running time does not depend on the dimension, and they list principal component analysis among the results it recovers. Their framework does not reach algorithms whose input is a genuine quantum state, which is the setting the 2013 paper itself emphasised.",
      ],
    },
    {
      heading: "Quantum data, virtual distillation and the questions still open",
      body: [
        "Huang and co-authors (arXiv:2112.00778) compare two ways of learning from a physical system. In the conventional one, each experiment produces one copy of an unknown n-qubit state ρ, which is measured and processed classically. In the quantum-enhanced one, copies are kept in quantum memory and processed jointly. For predicting properties of the principal component of ρ, their Theorem 2 states that the conventional route needs at least order 2^(n/2) experiments, while a constant number suffice with quantum processing. Here the saving is in experiments, not in classical running time.",
        "Virtual distillation (Huggins and co-authors, arXiv:2011.07064, Physical Review X DOI 10.1103/PhysRevX.11.041036) is a near-term relative. Entangling and measuring M copies of a noisy state gives expectation values in ρ^M/tr ρ^M without preparing that state, and this state approaches the dominant eigenvector exponentially quickly in M. For this page’s ρ the weight on the top eigenvector is 0.7945 for M = 1, 0.9483 for M = 2, 0.9875 for M = 3 and 0.9971 for M = 4 (QuantumAtlas computation, λ₁^M divided by the sum of λ_i^M). It reaches a property of the first principal component without any phase estimation.",
      ],
      bullets: [
        "Is there a practical task where copies of a state really are cheap and the top eigenvector is the object of interest, such as a sensor network or the output of a quantum simulation?",
        "How large are the constant factors of controlled density matrix exponentiation on error-corrected hardware, once Fredkin gates are compiled into a fault-tolerant gate set?",
        "Can the polynomial gap with dequantized algorithms, K against K¹² in Tang’s bounds, survive for realistic data with known ε and k?",
        "Which near-term methods (resonant, variational, virtual distillation) keep a provable advantage when noise in the copies is included?",
      ],
      after: [
        "Biamonte, Wittek, Pancotti, Rebentrost, Wiebe and Lloyd (arXiv:1611.09347, DOI 10.1038/nature23474), a review that covers this family of algorithms, already noted in its abstract that hardware and software challenges remained considerable. The record since then, two toy experiments and one dequantization, has not changed that.",
      ],
    },
    {
      heading: "Reading a quantum PCA claim in the news",
      body: [
        "Most headlines about quantum PCA mix up three things: the copy-based algorithm from 2013, variational circuits that share the name, and theoretical advantages for quantum data. These questions separate them.",
      ],
      bullets: [
        "Where does ρ come from? If it is classical data, ask how each copy is loaded, how long that takes, and whether a dequantized classical method with the same access was compared.",
        "What is the output? A sample of eigenvalues and a quantum state is not a list of principal components; writing one out costs time growing with d.",
        "How big is the gap between the top eigenvalues, and how many components are wanted? Both set K and the precision, and therefore the copy count and the classical cost.",
        "Was e^(−iρt) built from copies, or applied directly as a designed pulse or circuit? Only the first tests the 2013 algorithm.",
        "How many qubits and copies were used, and what classical baseline was run on the same task? A 4 × 4 density matrix is instant classically.",
        "Is the claimed advantage in experiments or in running time? Huang et al.’s result is about experiments on quantum data.",
      ],
    },
  ],
  refs: [
    { title: "Quantum principal component analysis", url: "https://arxiv.org/pdf/1307.0401", publisher: "arXiv:1307.0401, S. Lloyd, M. Mohseni, P. Rebentrost; DOI 10.1038/nphys3029", note: "Opened 24 December 2026. Full-text PDF (v2, 16 September 2013); the abstract page, also opened, gives the 1 July 2013 submission date and the DOI. Checked Equation 1 for the partial-swap step and its O(Δt²) error, the copy count n = O(t²ε⁻¹|ρ − σ|²) ≤ O(t²/ε), the O(R log d) time against O(R d log d) for compressive tomography, the remark on eigenvalues of order 1/d needing t = O(d), the n = O(1/ε³) copies for phase estimation, Equation 2 for the output, the qRAM construction of X = A†A, and the proposed uses in tomography and state assignment. The Nature Physics (2014) publication is as given in the reference list of Kimmel et al." },
    { title: "Hamiltonian simulation with optimal sample complexity", url: "https://arxiv.org/pdf/1608.00281", publisher: "arXiv:1608.00281, S. Kimmel, C. Y.-Y. Lin, G. H. Low, M. Ozols, T. J. Yoder; DOI 10.1038/s41534-017-0013-7", note: "Opened 24 December 2026. Full-text PDF; the abstract page, also opened, gives the 31 July 2016 submission date and the DOI. Checked Theorem 5 (Θ(t²/δ) copies for δ ≤ 1/6 and δ/t ≤ 1/(6π)), Theorem 7 (Ω(1/δ) for pure states), Remark 2 (O(log D · t²/δ) single-qubit and Fredkin gates via the partial swap as a linear combination of 1 and S), and Corollary 22 (Kitaev phase estimation on e^(−iρ) to precision ε with O(1/ε²) samples, against the O(1/ε³) stated by Lloyd, Mohseni and Rebentrost)." },
    { title: "Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions", url: "https://arxiv.org/pdf/1811.00414", publisher: "arXiv:1811.00414, E. Tang; Physical Review Letters 127, 060503 (2021)", note: "Opened 24 December 2026. Full-text PDF; the abstract page, also opened, gives versions of 31 October 2018, 25 November 2019 and 6 August 2021, the journal reference and DOI 10.1103/PhysRevLett.127.060503. Checked Problem 7 (threshold σ and gap η), Theorem 8 (qPCA restated as Õ(TK min(ε_σ, δ)⁻³)), Theorem 9 with the simplified bound of order TK¹²/(ε_σ⁶ε_v¹²), the form of the output, and the conclusion that there is no exponential speedup in this input model." },
    { title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning", url: "https://arxiv.org/abs/1910.06151", publisher: "arXiv:1910.06151, N.-H. Chia, A. Gilyén, T. Li, H.-H. Lin, E. Tang, C. Wang; DOI 10.1145/3357713.3384314", note: "Opened 24 December 2026. Abstract page (v4). Checked the 14 October 2019 submission date, the claim of classical singular value transformation in time independent of the input dimension under quantum-inspired sampling assumptions, and that principal component analysis is among the listed dequantized problems." },
    { title: "Quantum advantage in learning from experiments", url: "https://arxiv.org/pdf/2112.00778", publisher: "arXiv:2112.00778, H.-Y. Huang and co-authors", note: "Opened 24 December 2026. Full-text PDF. Checked Theorem 2 on principal-component learning (at least order 2^(n/2) experiments conventionally, a constant number quantum-enhanced), that the hardware experiments covered other tasks and include no PCA run, the up-to-40-qubit experiments, and the Table I gate counts of 842 and 1,388 at 40 qubits." },
    { title: "Resonant quantum principal component analysis", url: "https://arxiv.org/pdf/2104.02476", publisher: "arXiv:2104.02476, Z. Li, Z. Chai, Y. Guo, W. Ji, M. Wang, F. Shi, Y. Wang, S. Lloyd, J. Du; DOI 10.1126/sciadv.abg2589", note: "Opened 24 December 2026. Full-text PDF; the abstract page, also opened, gives the 6 April 2021 submission date and the DOI. Checked the NV-centre platform with one electron-spin probe and two nuclear-spin register qubits, the prepared state 0.15σ_z¹ + 0.09σ_x¹ − 0.03σ_z² + I₄/4, the initialisation fidelity of about 95%, distillation efficiency 86.0% and fidelity 0.90 (48.1% and 0.73 without echo), and the 2⁻¹⁰ precision compared with ten-ancilla phase estimation." },
    { title: "SUSTech researchers realize Quantum Principal Component Analysis in experiments", url: "https://newshub.sustech.edu.cn/en/?p=31071", publisher: "Southern University of Science and Technology news", note: "Opened 24 December 2026. Institution news page about Xin et al., Physical Review Letters, DOI 10.1103/PhysRevLett.126.110502. Checked the author roles, the four-qubit NMR quantum simulator, the parameterised-circuit method with hybrid quantum-classical optimisation, the face-recognition application, and that no numerical results are stated on the page." },
    { title: "Virtual distillation for quantum error mitigation", url: "https://arxiv.org/abs/2011.07064", publisher: "arXiv:2011.07064, W. J. Huggins, S. McArdle, T. E. O’Brien, J. Lee, N. C. Rubin, S. Boixo, K. B. Whaley, R. Babbush, J. R. McClean; DOI 10.1103/PhysRevX.11.041036", note: "Opened 24 December 2026. Abstract page (v3). Checked the 16 November 2020 submission date, the use of M copies to estimate expectation values in ρ^M/tr(ρ^M), the convergence towards the closest pure state described as exponentially quick, and the role of the dominant eigenvector." },
    { title: "Quantum machine learning", url: "https://arxiv.org/abs/1611.09347", publisher: "arXiv:1611.09347, J. Biamonte, P. Wittek, N. Pancotti, P. Rebentrost, N. Wiebe, S. Lloyd; DOI 10.1038/nature23474", note: "Opened 24 December 2026. Abstract page (v2). Checked the 28 November 2016 submission date, the author list, and the abstract’s statement that hardware and software challenges for quantum machine learning are still considerable." },
  ],
};
