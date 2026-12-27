import type { DeepProfile } from "../deepTypes";

export const quantumKrylovMethods: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "The projected eigenproblem, the Toeplitz shortcut and the 2019 proposals",
      body: [
        "Write the Krylov states as |ψₖ⟩ = Uᵏ|ψ₀⟩ with U = e^(−iHΔt), k = 0, …, D − 1. Any trial state in their span is |φ⟩ = Σₖ aₖ|ψₖ⟩, and the Rayleigh quotient ⟨φ|H|φ⟩/⟨φ|φ⟩ equals a†Ha/a†Sa with the D × D matrices Sⱼₖ = ⟨ψⱼ|ψₖ⟩ and Hⱼₖ = ⟨ψⱼ|H|ψₖ⟩. Minimising it is the generalized eigenvalue problem Ha = ESa. In exact arithmetic its lowest eigenvalue is an upper bound on E₀, because it is the minimum of the energy over a subset of states. That guarantee is the reason the method is attractive, and it is exactly the guarantee that noise destroys.",
        "Since H commutes with U, ⟨ψⱼ|H|ψₖ⟩ = ⟨ψ₀|U^(−j) H Uᵏ|ψ₀⟩ = ⟨ψ₀|H U^(k−j)|ψ₀⟩, which depends only on k − j. The same holds for S. Both matrices are therefore Hermitian Toeplitz, fixed by the sequences sₘ = ⟨ψ₀|Uᵐ|ψ₀⟩ and hₘ = ⟨ψ₀|HUᵐ|ψ₀⟩ for m = 0, …, D − 1, with s₀ = 1 known in advance. In eigenstate language sₘ = Σⱼ |cⱼ|² e^(−iEⱼmΔt) and hₘ = Σⱼ |cⱼ|² Eⱼ e^(−iEⱼmΔt): the quantum computer is sampling the Fourier transform of the reference state’s energy distribution at D points, and the classical solve extracts the lowest frequency from those samples. That is why Klymko and co-authors call the method variational quantum phase estimation and relate it to classical filter diagonalisation from signal processing.",
        "Parrish and McMahon’s paper, posted 19 September 2019, used a symmetric time grid e^(−i2πkH/κ) for k from −k_max to +k_max, with κ chosen so that the spectrum fits one period; they estimated it with Gershgorin disks and report that this overestimated the true spectral range by roughly 30 % to 50 %. They measured matrix elements with a one-ancilla circuit they call an extended swap test, built the off-diagonal blocks between different guess states from interfering combinations, and handled the badly conditioned metric by canonical orthogonalisation with a spectral cut-off. Their test was a classical simulation of an 8-qubit ab initio exciton model of a stack of eight bacteriochlorophyll chromophores, with 9 configuration-interaction-singles guess states and 9 target states. At k_max = 3 they report excitation-energy errors at or below 10⁻³ eV, and with one first-order Trotter step per time point the results were, in their words, essentially quantitatively converged. They also note the number of matrix elements grows quadratically with k_max, and that accuracy with short time expansions relies on spectral structure such as nonvanishing average gaps.",
      ],
    },
    {
      heading: "Eight-spin Ising chain: error against Krylov dimension",
      body: [
        "The worked example uses H = −Σᵢ₌₁⁷ ZᵢZᵢ₊₁ − Σᵢ₌₁⁸ Xᵢ on an open chain. Its lowest energies are −9.837951, −9.468878, −8.743299, −8.374226 and −8.054998, the largest is +9.837951, and the reference |++++++++⟩ has energy −8 and overlaps 0.565256 with the ground state, 0 with the next two states and 0.097255 with the fourth. Seventy eigenstates carry weight, and the overlaps sum to 1 to machine precision.",
        "The first matrix elements at Δt = π/30 are s₁ = 0.640421 + 0.718950i, s₂ = −0.126688 + 0.855344i and s₃ = −0.652102 + 0.346909i, with h₀ = −8, h₁ = −4.707886 − 6.318748i and h₂ = 2.208740 − 7.190077i. At D = 2 the solve already gives E = −9.305513, recovering 71 % of the gap between the reference energy (−8) and E₀. The table compares three time steps, a poorer reference and classical Lanczos, all with exact evolution and a 10⁻¹² threshold.",
      ],
      table: {
        caption: "Ground-energy error E − E₀ for the 8-spin transverse-field Ising chain (J = h = 1). QuantumAtlas NumPy 2.5.3 and SciPy 1.18.1 simulation, exact time evolution, run 26 December 2026.",
        headers: ["D", "Δt = π/30", "Δt = π/19.676", "Δt = 0.5", "|00000000⟩, Δt = π/30", "Classical Lanczos", "cond(S), Δt = π/30"],
        rows: [
          ["1", "1.838", "1.838", "1.838", "2.838", "1.838", "1"],
          ["2", "0.532", "0.547", "0.763", "1.281", "0.521", "53"],
          ["4", "0.0848", "0.0938", "0.286", "0.478", "0.0784", "3.8 × 10⁴"],
          ["6", "0.0166", "0.0209", "0.155", "0.252", "0.0139", "8.2 × 10⁶"],
          ["8", "2.23 × 10⁻³", "3.49 × 10⁻³", "0.0984", "0.148", "1.61 × 10⁻³", "1.7 × 10⁹"],
          ["10", "1.45 × 10⁻⁴", "3.36 × 10⁻⁴", "0.0626", "0.102", "7.8 × 10⁻⁵", "4.7 × 10¹¹"],
          ["12", "2.6 × 10⁻⁵", "1.0 × 10⁻⁵", "0.0550", "0.0680", "1.4 × 10⁻⁶", "3.4 × 10¹⁴"],
        ],
      },
      code: {
        caption: "Noiseless Krylov solve for the 8-spin chain. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "L, h, dt = 8, 1.0, np.pi / 30",
          "I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1.0, -1.0])",
          "op = lambda o, i: reduce(np.kron, [o if j == i else I for j in range(L)])",
          "H = -sum(op(Z, i) @ op(Z, i + 1) for i in range(L - 1)) - h * sum(op(X, i) for i in range(L))",
          "w, v = np.linalg.eigh(H)",
          "psi = np.ones(2**L) / 2 ** (L / 2)                  # |++++++++>",
          "c = v.T @ psi                                       # overlaps with eigenstates",
          "s = [np.sum(c**2 * np.exp(-1j * w * k * dt)) for k in range(10)]      # <psi|U^k|psi>",
          "hk = [np.sum(c**2 * w * np.exp(-1j * w * k * dt)) for k in range(10)]  # <psi|H U^k|psi>",
          "toep = lambda a, D: np.array([[a[k - j] if k >= j else np.conj(a[j - k]) for k in range(D)] for j in range(D)])",
          "for D in (2, 4, 6, 8, 10):",
          "    S, Hm = toep(s, D), toep(hk, D)",
          "    lam, Q = np.linalg.eigh(S)",
          "    V = Q[:, lam > 1e-12] / np.sqrt(lam[lam > 1e-12])   # canonical orthogonalisation",
          "    E = np.linalg.eigvalsh(V.conj().T @ Hm @ V)[0]",
          "    print(f\"D={D:2d}  E={E:.6f}  error={E - w[0]:.2e}  cond(S)={np.linalg.cond(S):.1e}\")",
          "# output:",
          "# D= 2  E=-9.305513  error=5.32e-01  cond(S)=5.3e+01",
          "# D= 4  E=-9.753127  error=8.48e-02  cond(S)=3.8e+04",
          "# D= 6  E=-9.821392  error=1.66e-02  cond(S)=8.2e+06",
          "# D= 8  E=-9.835719  error=2.23e-03  cond(S)=1.7e+09",
          "# D=10  E=-9.837807  error=1.45e-04  cond(S)=4.7e+11",
        ],
      },
      after: [
        "Three things stand out. First, the error ratio between successive dimensions at Δt = π/30 runs between 0.22 and 0.45, so each extra vector cuts the error by a factor of between 2.2 and 4.5. Second, Δt = 0.5 stalls: the spectral width times Δt is 9.84 radians, more than 2π, so energies near the top of the spectrum produce the same phases as energies near the bottom and the filter cannot tell them apart. Third, the poor reference |00000000⟩ is symmetric under reflection but not under global spin flip, so it carries weight 0.211 on E₁, only 0.369 above E₀. Separating two energies that close needs a time window of order π/0.369 ≈ 8.5, while ten vectors at Δt = π/30 cover only 9Δt ≈ 0.94. Choosing a reference with the right symmetry did more than doubling D would have.",
      ],
    },
    {
      heading: "What shot noise and thresholding do to the eight-spin estimate",
      body: [
        "To model a real measurement, each complex number sₘ (m ≥ 1) and each Pauli-term contribution to hₘ was estimated as a Hadamard test would estimate it: the real and imaginary parts each from M binomial samples with mean (1 + value)/2. With 15 Pauli terms and D = 10 that is 18 circuits for S and 300 for H, 318 in all, so M = 10⁶ means 3.18 × 10⁸ shots in total. Each setting was repeated 1,000 times with a fixed random seed. Thresholding discards eigenvectors of the noisy S with eigenvalue at or below ε before solving.",
      ],
      table: {
        caption: "D = 10, Δt = π/30: median error, [10th, 90th percentile], and share of runs with error below −0.05 (energy too low). QuantumAtlas simulation of Hadamard-test shot noise, 1,000 repetitions per cell, run 26 December 2026.",
        headers: ["Shots per circuit M", "No threshold", "ε = 10⁻³", "ε = 10⁻²", "ε = 10⁻¹", "ε = 10/√M"],
        rows: [
          ["10³", "−0.366 [−35.1, 0.404]; 57 %", "−0.253 [−19.7, 0.314]; 58 %", "−0.055 [−7.25, 0.332]; 51 %", "0.195 [−0.101, 0.424]; 13 %", "0.251 [0.005, 0.453]; 6 %"],
          ["10⁴", "−0.201 [−39.3, 0.236]; 55 %", "−0.048 [−10.3, 0.202]; 50 %", "0.072 [−0.518, 0.229]; 28 %", "0.221 [0.140, 0.298]; 0.1 %", "0.221 [0.140, 0.298]; 0.1 %"],
          ["10⁵", "−0.032 [−36.1, 0.150]; 49 %", "0.022 [−5.21, 0.127]; 36 %", "0.093 [0.020, 0.151]; 2 %", "0.224 [0.199, 0.248]; 0 %", "0.108 [0.056, 0.156]; 0 %"],
          ["10⁶", "0.000 [−39.6, 0.101]; 46 %", "0.047 [−0.121, 0.090]; 15 %", "0.105 [0.087, 0.122]; 0 %", "0.223 [0.216, 0.231]; 0 %", "0.105 [0.087, 0.122]; 0 %"],
        ],
      },
      after: [
        "The unthresholded column is the warning. Its medians look harmless and even improve with M, but in about half of all runs the solve returns an energy below the true ground state, and one run in ten is off by 35 units or more, more than three times |E₀|. A median close to zero here is luck, not accuracy.",
        "Thresholding converts this into a stable but biased estimate. The bias is visible without any noise: on exact data, thresholds of 10⁻⁴, 10⁻³, 10⁻² and 10⁻¹ keep 6, 5, 4 and 3 of the 10 directions and give errors of 0.0233, 0.0508, 0.105 and 0.223. In the noisy table each thresholded column settles on that noiseless value as M grows. The 10/√M rule (0.316, 0.1, 0.0316 and 0.01 for the four M values) tracks the noise and so loosens as shots increase, but at M = 10⁶ it is still limited to an error of 0.105, about 1.1 % of |E₀|, against 1.45 × 10⁻⁴ for exact data. The noise in H, which adds up over 15 separately measured Pauli terms, is what forces the threshold up.",
        "A scan over D at M = 10⁵ shows the same trade. With ε = 10/√M the median error is 0.525 at D = 2, 0.531 at D = 4, 0.222 at D = 6, 0.223 at D = 8, 0.113 at D = 10 and 0.107 at D = 12, with no run more than 0.05 too low at any D. Without a threshold the share of such runs grows from 0 % at D = 2 to 29 %, 33 %, 41 %, 53 % and 54 %. Extra vectors help a thresholded solve only once their S-eigenvalues rise above ε, which is why the curve moves in steps.",
      ],
    },
    {
      heading: "Circuit budget: Hadamard tests, controlled Trotter steps and Trotter error",
      body: [
        "A Hadamard test for ⟨ψ₀|P Uᵐ|ψ₀⟩ prepares |ψ₀⟩, puts an ancilla in |+⟩, applies Uᵐ and then the Pauli P controlled on the ancilla, and measures the ancilla in the X basis (real part) or Y basis (imaginary part). Every gate of Uᵐ must be controlled. For the Ising chain a controlled exp(−iθZZ/2) is a CNOT between the two spins, a controlled Z-rotation from the ancilla, and the CNOT again, which is 4 CNOTs; a controlled X-rotation is 2. One controlled first-order Trotter step therefore costs 7 × 4 + 8 × 2 = 44 CNOTs against 14 for the uncontrolled step. Qiskit 2.6.3 confirmed that this hand-built circuit equals the controlled step as an operator and transpiles to 44 CNOTs; letting the transpiler control the step generically gave 100. The deepest circuit at D = 10 (m = 9) thus needs about 396 CNOTs even with the hand construction.",
        "Klymko and co-authors’ unitary formulation reduces the number of distinct quantities: they report that it cuts the measured matrix elements from 2(N_T + 1)² to N_T + 2, which for N_T = 9 (ten basis states) is 200 against 11. IBM’s KQD tutorial removes the control altogether for a particle-number-conserving Heisenberg chain, because the vacuum state only picks up a phase that one ancilla phase gate can cancel.",
      ],
      table: {
        caption: "Trotterized Krylov bases for the 8-spin chain, Δt = π/30, noiseless, full (non-Toeplitz) matrices. Step error is the spectral norm of the difference from e^(−iHΔt). QuantumAtlas NumPy simulation, run 26 December 2026.",
        headers: ["Formula", "Steps per Δt", "Step error", "Energy error, D = 6", "Energy error, D = 10"],
        rows: [
          ["Exact evolution", "—", "0", "0.0166", "1.45 × 10⁻⁴"],
          ["First order", "1", "0.103", "0.0271", "1.03 × 10⁻²"],
          ["First order", "2", "0.0515", "0.0193", "2.76 × 10⁻³"],
          ["First order", "4", "0.0257", "0.0173", "8.38 × 10⁻⁴"],
          ["Second order", "1", "7.77 × 10⁻³", "0.0160", "2.45 × 10⁻⁴"],
          ["Second order", "2", "1.93 × 10⁻³", "0.0164", "1.55 × 10⁻⁴"],
        ],
      },
      after: [
        "At D = 6 the Krylov truncation dominates, so Trotter error barely matters; at D = 10 a single first-order step per Δt costs a factor of 70 in accuracy, while one second-order step comes within a factor of 1.7 of exact evolution. Notice that the Trotterized results stay above E₀: the basis is still a set of valid states, just not the intended ones, which is the sense in which Parrish and McMahon call the Trotterized basis variational. Their Appendix A reports that applying Trotterization after simplifying the matrix elements algebraically, which breaks this property, needed 100 to 1,000 Trotter steps for accuracy.",
      ],
    },
    {
      heading: "Variants: several references, imaginary time and sampled subspaces",
      body: [
        "Multireference selected quantum Krylov (Stair, Huang and Evangelista, arXiv November 2019) attaches a short time series to each of several reference determinants chosen from an initial calculation. For linear H₆ in a minimal basis, 8 Krylov states gave −3.019301 hartree against the full configuration interaction value −3.020198, an error of 0.9 millihartree, inside the conventional chemical-accuracy target of about 1.6 millihartree. Their Table 1 shows why several references help: at 12 states a single-reference time series had an overlap-matrix condition number near 1.6 × 10¹⁷, while the multireference basis stayed near 9.4 × 10⁵, about 1.7 × 10¹¹ times better. For H₆ with 20 states and one Trotter step they report errors of 8.5 millihartree, against 58.4 for selected configuration interaction and 11.4 for ADAPT-VQE in the comparison the paper reports at that size.",
        "Klymko and co-authors applied the single-reference real-time version to the chromium dimer Cr₂ and report chemical accuracy with roughly 50 time steps, a variational expansion of about 50 parameters against 10⁵ to 10⁶ determinants for the adaptive sampling configuration interaction method they compared with. They also found the convergence step-like when Δt is too small, with plateaus that end when a new vector becomes linearly independent of the earlier ones.",
        "Quantum Lanczos (Motta and co-authors, Nature Physics 2020) builds the basis from imaginary-time-evolved states instead, which are produced by the quantum imaginary time evolution update; its matrix elements can be recovered from norms and energies recorded along the path. Its strengths and costs are covered on the quantum imaginary time evolution page.",
        "Sample-based quantum diagonalization changes what the quantum computer is asked for. Instead of estimating S and H, it samples bitstrings, uses them to define a subspace of computational-basis configurations, and diagonalises H classically in that subspace, which yields an upper bound on the energy and a sparse wavefunction. Robledo-Moreno and co-authors (arXiv May 2024; Science Advances) ran it on a Heron processor with the Fugaku supercomputer for N₂ dissociation and the [2Fe-2S] and [4Fe-4S] iron–sulfur clusters, with circuits of up to 77 qubits and 10,570 gates. Yu and co-authors (arXiv January 2025, revised September 2025) take the samples from Krylov time-evolution circuits instead, study impurity models with up to 41 bath sites on Heron processors with the Frontier supercomputer, and claim polynomial-time convergence under the working assumptions of Krylov diagonalization plus a sparse ground state.",
      ],
    },
    {
      heading: "Convergence and noise theorems, and how tight they are",
      body: [
        "Epperly, Lin and Nakatsukasa (SIAM Journal on Matrix Analysis and Applications, 2022) analyse the subspace as a trigonometric polynomial filter, following Saad’s classical analysis of Lanczos. With time step π/ΔE and 2k + 1 time points, their simplest noiseless bound is about 8ΔE · ((1 − |γ₀|²)/|γ₀|²) · (1 + πΔE₁/ΔE)^(−2k), where |γ₀|² is the initial overlap, ΔE₁ the gap above the ground state and ΔE the spectral width. The error therefore shrinks exponentially in the number of time points. For noise of size η in S and H they show that thresholding at ε of order η^(1/(1+α)) gives an eigenvalue error of order η^(1/(1+α)), under an assumption with a parameter α between 0 and 1/2; α = 1/2 gives the exponent 2/3, and α = 1/4, which they say matches their experiments without proving it, gives 4/5.",
        "Kirby’s later analysis (Quantum, 2024) bounds the error with a noise measure χ = ‖H′ − H‖ + ‖S′ − S‖‖H‖ and proves an upper bound linear in the input error rates when the threshold equals the error in S. In his numerical test on a 3 × 3 Heisenberg lattice with initial overlap about 0.275, the observed errors scaled as σ^0.979 with the noise width σ, and the bound showed nearly identical scaling but sat about six orders of magnitude above the actual errors. The lower bound is weaker, scaling as 1/ε, which is consistent with the long negative tails in the unthresholded simulations above.",
      ],
      table: {
        caption: "Bounds against the 8-spin example. Rates computed by QuantumAtlas from the formulas quoted above with the example’s spectrum, 26 December 2026.",
        headers: ["Quantity", "Value", "How obtained"],
        rows: [
          ["Effective gap ΔE₁ (states with weight)", "1.463725", "Exact diagonalisation"],
          ["Spectral width ΔE", "19.675903", "Exact diagonalisation"],
          ["Bound’s factor per added pair of vectors", "0.657", "(1 + π × 1.4637/19.676)^(−2)"],
          ["Bound’s factor per added vector", "0.811", "Square root of the line above"],
          ["Observed factor per added vector, D = 2 to 10", "0.22 to 0.45", "Ratios of successive errors at Δt = π/30"],
          ["Noisy-error exponent, α = 1/4 and α = 1/2", "0.8 and 0.667", "1/(1 + α)"],
        ],
      },
      after: [
        "Using the gap to the nearest state that the reference actually contains is legitimate here, because the Krylov space never leaves the symmetric sector, so the theorem can be applied to H restricted to that sector. Even so, the bound predicts a factor of about 0.81 per vector where the simulation shows 0.22 to 0.45, which agrees with the authors’ own remark that their simplest bound often grossly overestimates the error.",
      ],
    },
    {
      heading: "Hardware runs: what each one showed",
      body: [
        "Every published hardware run so far targets a problem whose answer can be checked classically, which is the right design for a validation experiment and also means none of them is evidence of advantage. The table lists the runs whose papers or tutorials were opened for this page; numbers are the authors’ reported values.",
      ],
      table: {
        caption: "Quantum Krylov and sample-based diagonalization on hardware, as reported by the authors.",
        headers: ["Work (posted)", "Hardware", "Problem and size", "Krylov dimension and circuits", "Reported outcome"],
        rows: [
          ["Klymko et al. (arXiv 2021; PRX Quantum 2022)", "IBM Paris", "Open transverse-field Ising chain, J = 1, h = 2; 2 qubits plus ancilla", "Δt = 0.05, first-order Trotter, 6 CNOTs, 8,192 shots per element", "Convergence toward the exact ground energy on simulator and hardware, with a saw-tooth pattern from linear dependence"],
          ["Yoshioka et al. (arXiv July 2024; Nature Communications 2025)", "IBM Heron R1 ibm_montecarlo, 133 qubits", "Heisenberg antiferromagnet on heavy-hex subsets: 56 sites (57 qubits), 44 and 42 sites", "D = 10; second-order Trotter steps; 300 twirled instances × 500 shots for the one-particle sector", "Three- and five-particle sectors agree with noiseless simulation of the same circuits; one-particle energies fall below the true value, attributed to leakage out of the sector"],
          ["IBM KQD tutorial (current documentation page)", "ibm_boston", "Heisenberg chain, single-excitation sector, 30 qubits", "Krylov dimension 7, 3 second-order Trotter steps, 728 two-qubit gates, 8,192 shots", "21.548331 against exact 21.021912 in the tutorial’s convention, 2.5 % high, with 5 of 7 directions kept"],
          ["Robledo-Moreno et al. (arXiv May 2024; Science Advances)", "IBM Heron with Fugaku", "N₂ dissociation, [2Fe-2S] and [4Fe-4S] clusters", "Sample-based, up to 77 qubits and 10,570 gates", "Energy upper bounds for problems the authors describe as beyond exact diagonalisation"],
          ["Yu et al. (arXiv January 2025)", "IBM Heron with Frontier", "Single-impurity Anderson model with 41 bath sites; 4 impurities with 7 bath sites each", "Sample-based Krylov", "Reported good agreement with DMRG"],
        ],
      },
      after: [
        "Yoshioka et al. used D = 10 in every experiment, time steps of 0.5, 0.022 and 0.1 for the three sectors, and error suppression by Pauli twirling, dynamical decoupling, twirled readout error extinction and probabilistic error amplification; the supplement lists median two-qubit errors of 0.24 %, 0.22 % and 0.25 % for the three runs. They note that the full-space ground state of this bipartite lattice is efficiently simulable by path-integral Monte Carlo, which is why they targeted particle-number sectors whose excited states have a sign problem, and that tensor-network methods remain feasible. Their paper argues there is no structural barrier to scaling in particle number, only noise.",
        "The IBM tutorial’s 12-qubit simulator run, with Krylov dimension 10 and 8 directions kept, gives 3.223648 against an exact 3.136297, 2.8 % high, and the tutorial reports the filtered ground-state weight rising from 0.1638 in the reference to 0.9638. IBM’s page estimates the hardware run at 70 minutes of processor time; that is the company’s estimate, not a measured figure.",
      ],
    },
    {
      heading: "Classical competition and open problems",
      body: [
        "Every quantum Krylov estimate has a classical twin: Lanczos with the same start vector, run on the full Hamiltonian, which is always at least as good when it can be run, as the Lanczos column in the convergence table shows. The quantum method can only matter when the 2ⁿ-dimensional vectors cannot be stored, and then it must compete with methods that never store them: the density matrix renormalisation group and other tensor networks for one- and quasi-two-dimensional systems, quantum Monte Carlo where there is no sign problem, and selected configuration interaction in chemistry. For the heavy-hex Heisenberg model, the IBM authors themselves say precise tensor-network approximations remain feasible, and the sample-based impurity results were judged against DMRG.",
        "Several questions are open in the sources opened for this page. How to choose the threshold without knowing the answer is settled only heuristically. Excited states lack the guarantees proven for the ground state. The bounds that exist are orders of magnitude loose, so they cannot yet be used to certify an accuracy. Whether the time-evolved states for a problem of practical interest are hard to simulate classically and still overlap a good reference is a problem-by-problem question, and the measurement budget for molecular Hamiltonians with many Pauli terms remains large. Sample-based variants trade these problems for an assumption that the ground state is concentrated on few configurations, which is not true for every system.",
      ],
    },
    {
      heading: "Checking a Krylov diagonalization result in the news",
      body: [
        "A short list of questions separates a careful result from a headline.",
      ],
      bullets: [
        "Is there an exact or high-quality classical reference? The Krylov runs in the hardware table were checked against exact or noiseless values; an energy with no reference cannot be judged.",
        "How was the threshold chosen, and is the answer stable when it changes? The eight-spin example moved from 0.0233 to 0.223 in error across four thresholds on noiseless data.",
        "Does the reported energy lie below the exact one? That signals noise or leakage, as in the one-particle sector of the 56-site run, not extra accuracy.",
        "What is compared with what: the noiseless simulation of the same circuits, the exact energy, or the best classical method? Agreement with a noiseless simulation tests the hardware, not the algorithm’s accuracy.",
        "How many qubits were active, and was the problem reduced by symmetry? The 56-site run worked in sectors with one, three and five particles.",
        "Is a resource or runtime figure measured, or a company estimate? IBM’s 70-minute tutorial figure is labelled as an estimate on its own page.",
        "Is the method sample-based? Then it produces an energy upper bound from a classically diagonalised subspace, which is a different object from a Krylov matrix built on the quantum computer.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Filter Diagonalization: Quantum Eigendecomposition without Full Quantum Phase Estimation", url: "https://arxiv.org/pdf/1909.08925", publisher: "arXiv 1909.08925 (Parrish, McMahon), posted 19 September 2019", note: "Opened 26 December 2026. Read the full text: time-propagated guess states over k from −k_max to k_max, Gershgorin overestimate of 30 % to 50 %, extended swap test, canonical orthogonalisation, the 8-qubit exciton model with 9 guess states, errors at or below 10⁻³ eV at k_max = 3, the Trotterized basis and Appendix A, all classical simulation. Posting date checked on the alphaXiv listing of the same paper." },
    { title: "A Multireference Quantum Krylov Algorithm for Strongly Correlated Electrons", url: "https://arxiv.org/pdf/1911.05163", publisher: "arXiv 1911.05163 (Stair, Huang, Evangelista), posted 12 November 2019", note: "Opened 26 December 2026. Read the full text: MRSQK construction and reference selection, H₆ result with 8 states (−3.019301 against FCI −3.020198 hartree), condition numbers near 1.6 × 10¹⁷ and 9.4 × 10⁵ in Table 1, H₈ and BeH₂ results, and the comparison with selected CI and ADAPT-VQE. Submission date checked on the abstract page." },
    { title: "Real time evolution for ultracompact Hamiltonian eigenstates on quantum hardware", url: "https://arxiv.org/pdf/2103.08563", publisher: "arXiv 2103.08563 (Klymko et al.); PRX Quantum 3, 020323 (2022)", note: "Opened 26 December 2026. Read the full text: Toeplitz structure, unitary formulation with N_T + 2 measured elements, SVD thresholding, the IBM Paris run of a 2-qubit Ising chain (Δt = 0.05, 8,192 shots, 6 CNOTs), step-like convergence, and Cr₂ at chemical accuracy with about 50 time steps. DOI and submission dates checked on the v2 abstract page." },
    { title: "A theory of quantum subspace diagonalization", url: "https://arxiv.org/pdf/2110.07492.pdf", publisher: "arXiv 2110.07492 (Epperly, Lin, Nakatsukasa); SIAM Journal on Matrix Analysis and Applications (2022)", note: "Opened 26 December 2026. Read the full text: the noiseless filter bound with its overlap and gap dependence, the noisy result with threshold of order η^(1/(1+α)) and the α = 1/4 assumption, the example showing failure without thresholding, thresholds near 25σ‖S‖ in the experiments, and the stated limitations." },
    { title: "Analysis of quantum Krylov algorithms with errors", url: "https://www.arxiv.org/pdf/2401.01246", publisher: "arXiv 2401.01246 (Kirby); Quantum 8, 1457 (2024)", note: "Opened 26 December 2026. Read the full text: the noise measure χ, the upper bound linear in the error rates with ε equal to the error in S, the weaker 1/ε lower bound, and the 3 × 3 Heisenberg test with errors scaling as σ^0.979 and the bound about six orders of magnitude above them. DOI checked on the v6 abstract page." },
    { title: "Diagonalization of large many-body Hamiltonians on a quantum processor", url: "https://arxiv.org/html/2407.14431v3", publisher: "arXiv 2407.14431 (Yoshioka, Amico, Kirby et al.); Nature Communications 16 (2025), DOI 10.1038/s41467-025-59716-z", note: "Opened 26 December 2026. Read the full HTML text: ibm_montecarlo Heron R1, 57-, 45- and 43-qubit layouts for 56, 44 and 42 sites, D = 10, time steps, twirling and shot counts, error mitigation, median device errors, the sector-by-sector results and the statement that tensor networks remain feasible. Journal and DOI checked on the abstract page and the RePEc record." },
    { title: "Krylov quantum diagonalization (tutorial)", url: "https://quantum.cloud.ibm.com/docs/en/tutorials/krylov-quantum-diagonalization", publisher: "IBM Quantum Documentation", note: "Opened 26 December 2026. Checked the Heisenberg-chain set-up, Δt = π/(3(n − 1)), the control-free matrix-element trick, the 12-qubit simulator result (3.223648 against 3.136297) and 30-qubit ibm_boston result (21.548331 against 21.021912), thresholds, 728 two-qubit gates and IBM’s 70-minute runtime estimate." },
    { title: "Chemistry Beyond the Scale of Exact Diagonalization on a Quantum-Centric Supercomputer", url: "https://arxiv.org/abs/2405.05068", publisher: "arXiv 2405.05068 (Robledo-Moreno, Motta, Haas, Javadi-Abhari et al.); Science Advances, DOI 10.1126/sciadv.adu9991", note: "Opened 26 December 2026. Abstract page only: Heron processor with Fugaku, N₂ and iron–sulfur clusters, up to 77 qubits and 10,570 gates, energy upper bounds and the claim of going beyond exact diagonalisation; submission date 8 May 2024." },
    { title: "Quantum-Centric Algorithm for Sample-Based Krylov Diagonalization", url: "https://arxiv.org/abs/2501.09702v3", publisher: "arXiv 2501.09702 (Yu et al.)", note: "Opened 26 December 2026. Abstract page only: Heron processors with Frontier, the 41-bath-site Anderson model and the 4-impurity model, the polynomial-time convergence claim and its assumptions, agreement with DMRG; submitted 16 January 2025, v3 dated 17 September 2025." },
    { title: "Determining eigenstates and thermal states on a quantum computer using quantum imaginary time evolution", url: "https://www.arxiv.org/abs/1901.07653", publisher: "arXiv 1901.07653 (Motta, Sun, Tan, O’Rourke, Ye, Minnich, Brandão, Chan); Nature Physics 16, 205–210 (2020)", note: "Opened 26 December 2026. Abstract page only: introduction of quantum Lanczos alongside QITE, the claim of exponentially less space and time per iteration, submission date 23 January 2019 and the journal reference." },
  ],
};
