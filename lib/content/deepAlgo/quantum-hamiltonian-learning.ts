import type { DeepProfile } from "../deepTypes";

export const quantumHamiltonianLearning: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "Access models, error norms and the four resources",
      body: [
        "A Hamiltonian learning result is only meaningful once three choices are fixed. The first is the access model: what the learner may do with the unknown system. The second is the error measure. The third is which resource is being counted.",
        "The error measure is usually the ℓ∞ norm (every coefficient within ε) or the ℓ2 norm (the whole coefficient vector within ε). They differ by a factor that grows with the number of terms: for N qubits with a constant number of terms per qubit, an ℓ∞ guarantee of ε turns into an ℓ2 error of up to about √N ε. Haah, Kothari and Tang state both: their ℓ∞ bound grows as log N, their ℓ2 bound as N.",
        "Results also assume the structure is known: which Pauli strings may appear, usually all strings of weight at most k on neighbouring qubits. Learning the structure itself is a separate, harder question, touched on in the last section.",
      ],
      bullets: [
        "Dynamics access: prepare a state, evolve under e^(−iHt) for a chosen t, optionally interleave fast pulses, measure. Resources: total evolution time T (summed over every shot), number of distinct experiments, shots, classical time.",
        "Thermal access: copies of ρ = e^(−βH)/Z at known β, measured locally. Resources: number of copies (the sample complexity) and classical time.",
        "Single stationary state: one eigenstate, a thermal state or a long-time average, measured locally many times. Resources: shots per local observable.",
        "Trusted-simulator access (the 2014 scheme): a second, trusted quantum device that can run e^(−iH(x)t) for any candidate x and be swapped with the untrusted one.",
      ],
    },
    {
      heading: "Quantum likelihood evaluation: what the 2014 PRL proposed and tested",
      body: [
        "Wiebe, Granade, Ferrie and Cory framed learning as Bayesian inference. A prior over the coefficient vector x is represented by weighted samples (particles). After each experiment with outcome D, every particle’s weight is multiplied by the likelihood Pr(D | x) = |⟨D|e^(−iH(x)t)|ψ⟩|² and renormalised; when the effective number of particles drops below half, the cloud is resampled with small random moves (the Liu–West method). The estimate is the posterior mean and the error bar is the posterior covariance.",
        "The bottleneck is the likelihood. Computed classically it requires simulating the dynamics, which is exponential in the number of qubits. Their idea is to let a trusted quantum simulator estimate it as the fraction of runs that return D. Plain quantum likelihood evaluation (QLE) works only at short times, because for long times the probabilities of individual outcomes become exponentially small. Interactive QLE (IQLE) swaps the untrusted system’s state into the trusted simulator and runs the inverse evolution under a guess H₋, so the relevant probability is |⟨D|e^(iH₋t)e^(−iH(x)t)|ψ⟩|², an echo that stays large while the guess is close.",
        "Experiments are chosen by the particle guess heuristic: draw two particles x′ and x″ from the current posterior, use one as the inversion guess and set t = 1/‖x′ − x″‖. As the posterior narrows, t grows automatically, which is what makes later experiments more informative.",
        "The tests were numerical. Ising models H(x) = Σ x_ij Z_iZ_j on complete graphs and lines, with couplings drawn uniformly from [−1/2, 1/2], start in |+⟩^⊗n and are measured in the X basis; the paper uses 10,000 particles for 4 and 8 qubits and 20,000 for 12. The quadratic loss fell exponentially with the number of experiments, with decay rates roughly proportional to 1/d for d unknown couplings, implying O(d log(1/ε)) experiments. The authors present their multi-parameter cost bounds as heuristic and back them with small-system numerics, not proofs.",
      ],
    },
    {
      heading: "The test chain: five couplings, eight levels and three mode energies",
      body: [
        "The worked example used throughout this page is a simulation chosen as an illustration, different from every example on the related phase-estimation, Gibbs-sampling and Trotter pages. Three qubits in an open chain carry H = J₁Z₁Z₂ + J₂Z₂Z₃ + h₁X₁ + h₂X₂ + h₃X₃ with true values J₁ = 0.80, J₂ = −0.55, h₁ = 0.30, h₂ = 0.45 and h₃ = 0.60. Read them as rad per microsecond, so a time of 1 means 1 microsecond.",
        "Exact diagonalisation in NumPy gives levels ±0.1944, ±0.4116, ±1.6448 and ±1.8621. All eight are sums ±e₁ ± e₂ ± e₃ of three numbers, e₁ = 1.0282, e₂ = 0.7252 and e₃ = 0.1086: this transverse-field Ising chain is equivalent to three non-interacting fermion modes. The Hellmann–Feynman derivatives of the eight levels with respect to the five coefficients form a matrix of rank 3. So only three combinations of the five couplings change the spectrum to first order; the other two change only the eigenvectors. That fact decides what long-time data can and cannot reveal.",
        "For short times the identity d⟨O⟩/dt = i⟨[H, O]⟩ at t = 0 gives exact linear relations. Two product states and five Pauli observables are enough, and each slope involves a single coefficient. In the first state, Z_i = +1 kills the coupling contributions to Y_i; in the second, ⟨Z₁⟩ = ⟨Z₃⟩ = 0 kills the field contributions while ⟨X₁Z₂⟩ = ⟨Z₂X₃⟩ = 1 exposes the couplings.",
      ],
      table: {
        caption: "Initial slopes used by the short-time method (exact values computed with NumPy for the chain above).",
        headers: ["Initial state", "Measured", "Initial slope d⟨O⟩/dt", "Exact value", "Coefficient read off"],
        rows: [
          ["|000⟩", "Y₁", "−2h₁", "−0.6", "h₁ = −slope/2"],
          ["|000⟩", "Y₂", "−2h₂", "−0.9", "h₂ = −slope/2"],
          ["|000⟩", "Y₃", "−2h₃", "−1.2", "h₃ = −slope/2"],
          ["|+0+⟩", "Y₁", "2J₁⟨X₁Z₂⟩", "1.6", "J₁ = slope/2"],
          ["|+0+⟩", "Y₃", "2J₂⟨Z₂X₃⟩", "−1.1", "J₂ = slope/2"],
        ],
      },
      after: [
        "Y₁, Y₂ and Y₃ commute, so all three are read in one measurement setting (every qubit in the Y basis); the same holds for Y₁ and Y₃ on |+0+⟩. The short-time method therefore uses 2 settings per time point.",
      ],
    },
    {
      heading: "Slopes from four early time points: the 1/√N regime in numbers",
      body: [
        "Each setting is measured at t = 0.1, 0.2, 0.3 and 0.4 with N shots per point. Because the initial states and H are real, every ⟨Y_i⟩(t) here is an odd function of t, so the fit uses only a·t + b·t³ with the known value ⟨Y_i⟩(0) = 0. The slope is a fixed linear combination of the four measured means, with weights 2.1212, 3.2492, 2.3906 and −1.4478. For |000⟩ the exact means of Y₁ at the four times are −0.0597, −0.1177, −0.1722 and −0.2218.",
        "Two errors compete. The cubic fit is not exact, which leaves a bias of 5.2 × 10⁻⁴ per parameter (RMS over the five) at this spacing; doubling the spacing to 0.2 cuts the noise in half but raises the bias to 7.2 × 10⁻³. Shot noise in each mean is at most 1/√N, and the fit amplifies it to at most 2.39/√N per coefficient. The table shows the simulated RMS error per parameter over 4,000 runs per row.",
      ],
      table: {
        caption: "Short-time method, simulated with NumPy (seed 20261227), RMS error per parameter over 4,000 runs. Total evolution time = 2 settings × 4 times × N shots × mean time, that is 2N for spacing 0.1 and 4N for spacing 0.2.",
        headers: ["Shots per point N", "Total shots", "RMS error, spacing 0.1", "Error × √N", "RMS error, spacing 0.2"],
        rows: [
          ["100", "800", "0.232", "2.32", "0.107"],
          ["1,000", "8,000", "0.0731", "2.31", "0.0344"],
          ["10,000", "80,000", "0.0234", "2.34", "0.0129"],
          ["100,000", "800,000", "0.00733", "2.32", "0.00794"],
          ["1,000,000", "8,000,000", "0.00237", "2.37", "0.00730"],
          ["10,000,000", "80,000,000", "0.000899", "2.84", "0.00723"],
        ],
      },
      code: {
        caption: "Short-time slope estimator for the test chain. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Output: exact: [ 0.7992 -0.5495  0.2998  0.4507  0.5997] and N = 10,000: [ 0.8314 -0.5144  0.3401  0.4144  0.6069].",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "P = {'I': np.eye(2), 'X': np.array([[0, 1], [1, 0]]), 'Y': np.array([[0, -1j], [1j, 0]]), 'Z': np.diag([1, -1])}",
          "op = lambda s: reduce(np.kron, [P[c] for c in s])",
          "c = np.array([0.80, -0.55, 0.30, 0.45, 0.60])            # J1, J2, h1, h2, h3",
          "H = sum(x * op(t) for x, t in zip(c, ['ZZI', 'IZZ', 'XII', 'IXI', 'IIX']))",
          "e, V = np.linalg.eigh(H)",
          "s0, sp = np.array([1, 0]), np.array([1, 1]) / np.sqrt(2)",
          "psiA, psiB = reduce(np.kron, [s0, s0, s0]), reduce(np.kron, [sp, s0, sp])",
          "t = 0.1 * np.arange(1, 5)                                 # 0.1, 0.2, 0.3, 0.4",
          "def mean(psi, O):                                         # <O>(t) for each t",
          "    phi = V @ (np.exp(-1j * np.outer(e, t)) * (V.conj().T @ psi)[:, None])",
          "    return np.real(np.einsum('it,ij,jt->t', phi.conj(), op(O), phi))",
          "row = np.linalg.pinv(np.column_stack([t, t**3]))[0]       # slope of a*t + b*t^3",
          "rng = np.random.default_rng(42); N = 10_000",
          "shots = lambda m: 2 * rng.binomial(N, (1 + m) / 2) / N - 1",
          "for noisy in (False, True):",
          "    f = shots if noisy else (lambda m: m)",
          "    sl = {k: row @ f(mean(psi, O)) for k, psi, O in [('A1', psiA, 'YII'), ('A2', psiA, 'IYI'),",
          "          ('A3', psiA, 'IIY'), ('B1', psiB, 'YII'), ('B3', psiB, 'IIY')]}",
          "    est = [sl['B1'] / 2, sl['B3'] / 2, -sl['A1'] / 2, -sl['A2'] / 2, -sl['A3'] / 2]",
          "    print('N = 10,000:' if noisy else 'exact:     ', np.round(est, 4))",
        ],
      },
      after: [
        "Error × √N stays at 2.3 for the first five rows at spacing 0.1 and rises only in the last, where the error approaches the 5.2 × 10⁻⁴ bias. At spacing 0.2 the floor of 7.2 × 10⁻³ is reached by N = 100,000. In terms of total evolution time the error at spacing 0.1 is 3.3/√T, so ε = 4 × 10⁻⁴ would need T ≈ 6.6 × 10⁷ (66 seconds of summed evolution in microsecond units) even if the bias were ignored, and in fact the bias at this spacing is larger than that target, forcing a narrower window and still more shots: the 1/ε² cost of the standard quantum limit.",
      ],
    },
    {
      heading: "Fitting long time traces: three combinations improve, two stall",
      body: [
        "The obvious way to beat 1/√N is to measure at longer times and fit the whole model. The simulation does this in rounds. Round r adds 8 new times evenly spaced up to T = 0.5, 1, 2, …, 64; at each time both initial states are measured in two settings (all Y, and Z or X on each qubit), 100 shots each, and all data so far are fitted by weighted nonlinear least squares, starting from a short-time estimate (spacing 0.1, N = 10,000, total time 20,000).",
        "The overall error falls from 0.042 at T = 0.5 to 0.0050 at T = 8 and then nearly stops: 0.0031 at T = 64. Splitting the error into the three spectral directions (those that move the levels) and the two remaining directions shows why. The spectral part keeps falling as 1/T, with error × T steady near 0.03 from T = 8 on. The eigenvector part flattens near 5 × 10⁻³, because doubling T adds no new information about directions that leave the levels unchanged, only more shots.",
      ],
      table: {
        caption: "Long-time full-model fit, 200 simulated runs (seed 7). Errors are RMS per degree of freedom; the warm start’s 20,000 units of evolution time are not included in the totals.",
        headers: ["Longest time T", "Experiments so far", "Total evolution time", "RMS per parameter", "Spectral part", "Eigenvector part"],
        rows: [
          ["0.5", "32", "450", "0.0424", "0.0438", "0.0403"],
          ["1", "64", "1,700", "0.0199", "0.0210", "0.0180"],
          ["2", "96", "4,200", "0.0108", "0.0111", "0.0104"],
          ["4", "128", "9,200", "0.00665", "0.00619", "0.00729"],
          ["8", "160", "19,200", "0.00496", "0.00387", "0.00626"],
          ["16", "192", "39,200", "0.00373", "0.00196", "0.00538"],
          ["32", "224", "79,200", "0.00325", "0.000924", "0.00501"],
          ["64", "256", "159,200", "0.00311", "0.000452", "0.00488"],
        ],
      },
      after: [
        "Even this partial fit beats the short-time method at equal cost: with the warm start included it spends 179,200 units for 3.1 × 10⁻³ per parameter, where short-time slopes would give 7.8 × 10⁻³. But it does not reach 1/T for all five numbers. In a generic many-body system the same issue appears in a different form: long-time signals are dominated by Bohr frequencies, and turning frequencies back into local coefficients is ill-conditioned.",
      ],
    },
    {
      heading: "Reshaping into single-spin precessions: all five coefficients at 1/T",
      body: [
        "Huang, Tong, Fang and Su’s idea is to change the Hamiltonian the system effectively sees before reading phases. In the three-qubit chain this can be done exactly with two pulse patterns. A π pulse X on the middle qubit flips the sign of both ZZ terms and leaves the fields alone, so alternating short evolutions with and without that pulse averages H to h₁X₁ + h₂X₂ + h₃X₃: three independent spins precessing about X. A pulse Z₁Z₂Z₃ flips the sign of every field and keeps the couplings, so alternating with it averages H to J₁Z₁Z₂ + J₂Z₂Z₃, which on |+0+⟩ makes qubit 1 precess at rate 2J₁ and qubit 3 at 2J₂.",
        "The simulation uses symmetric steps e^(−iHδ/2) P e^(−iHδ) P e^(−iHδ/2), evolution time 2δ each. The effective Hamiltonian of one step, computed as i log(S)/(2δ), differs from the ideal average by 4.1 × 10⁻³ at δ = 0.1, 1.0 × 10⁻³ at δ = 0.05 and 2.6 × 10⁻⁴ at δ = 0.025 (spectral norm, field pattern): the error falls as δ², as expected for a symmetric product formula.",
        "Each coefficient is then a phase θ = 2c in a single-qubit signal: ⟨Z_i⟩ = cos θt and ⟨Y_i⟩ = −sin θt for the fields, ⟨X⟩ = cos θt and ⟨Y⟩ = sin θt for the couplings. The protocol measures at t = 0.5, 1, 2, …, 128 with 64 shots per basis, takes the angle atan2(sin, cos) at each stage and chooses the 2π branch closest to the previous estimate times the new t. That is the doubling logic of robust phase estimation, which has its own page; here it is applied to five phases in parallel, with four measurement settings per stage.",
      ],
      table: {
        caption: "Reshaped protocol, 1,000 simulated runs per row (seed 99), pulse spacing δ = 0.025; total evolution time = 4 settings × 64 shots × sum of times so far. Bias is the error with exact expectation values.",
        headers: ["Stages", "Longest time", "Total evolution time", "RMS per parameter", "RMS × longest time", "Bias, δ = 0.025", "Bias, δ = 0.05"],
        rows: [
          ["1", "0.5", "128", "0.0998", "0.050", "3.2 × 10⁻⁵", "1.3 × 10⁻⁴"],
          ["3", "2", "896", "0.0271", "0.054", "3.2 × 10⁻⁵", "1.3 × 10⁻⁴"],
          ["5", "8", "3,968", "0.00692", "0.055", "4.7 × 10⁻⁵", "1.9 × 10⁻⁴"],
          ["6", "16", "8,064", "0.00356", "0.057", "4.5 × 10⁻⁵", "1.8 × 10⁻⁴"],
          ["7", "32", "16,256", "0.00154", "0.049", "4.4 × 10⁻⁵", "1.7 × 10⁻⁴"],
          ["8", "64", "32,640", "0.000860", "0.055", "4.4 × 10⁻⁵", "1.7 × 10⁻⁴"],
          ["9", "128", "65,408", "0.000405", "0.052", "4.4 × 10⁻⁵", "1.7 × 10⁻⁴"],
        ],
      },
      after: [
        "RMS × longest time stays between 0.049 and 0.057 across a 256-fold range of times: the error falls as 1/T. At 32,640 units the short-time method would give 1.8 × 10⁻²; the reshaped protocol gives 8.6 × 10⁻⁴, 21 times smaller. At 65,408 units the ratio is 32, and it grows by about √2 with every further stage, since one error falls as 1/T and the other as 1/√T. The reshaped protocol also uses far fewer shots: 2,304 in total at nine stages, against 80,000 for a single short-time run at N = 10,000.",
        "The pulse rate sets the floor. With δ = 0.05 the bias of 1.7 × 10⁻⁴ would dominate after about two more stages; with δ = 0.025 it is 4.4 × 10⁻⁵. In the general many-body setting Huang and co-authors use random Pauli insertions in the style of qDRIFT rather than a fixed alternation, and show that the reshaping error does not grow with the number of qubits.",
      ],
    },
    {
      heading: "Learning from one stationary state: the constraint matrix for the chain",
      body: [
        "A state that commutes with H does not change in time, so for every operator A the expectation ⟨i[A, H]⟩ is zero. Bairey, Arad and Lindner turned this into a linear system. Writing H = Σ c_m S_m, each choice of A gives one row of a matrix K with entries K_nm = ⟨i[A_n, S_m]⟩, and the true coefficients satisfy Kc = 0. The answer is the singular vector of K with the smallest singular value, equivalently the ground state of M = KᵀK, fixed up to an overall scale. Their full text estimates the statistical error as ε√(Σ 1/λ_i), where ε is the noise per entry and λ_i are the nonzero eigenvalues of M.",
        "For the test chain, taking A over all 1- and 2-local Pauli strings gives 6 non-trivial rows (A = Y₂Z₃, Z₂Y₃, Y₁Z₃, Y₁Z₂, Z₁Y₃ and Z₁Y₂). With the ground state, M has two zero eigenvalues: a two-parameter family of chains shares that ground state as an eigenvector, so the ground state alone cannot identify H. With the thermal state at β = 1, M has a single zero eigenvalue and the null vector reproduces (0.80, −0.55, 0.30, 0.45, 0.60) to five decimals once the overall scale is fixed.",
      ],
      table: {
        caption: "Stationary-state constraints for the test chain (NumPy). Error columns: Gaussian noise of 1/√n added to each entry of K at β = 1, 2,000 trials, overall scale fixed by the true norm; ‘predicted’ is ε√(Σ 1/λ_i).",
        headers: ["State or noise level", "Eigenvalues of KᵀK", "√(Σ 1/λ_i)", "Vector RMS error", "Predicted"],
        rows: [
          ["Ground state", "0, 0, 1.190, 7.186, 13.188", "not identifiable", "—", "—"],
          ["Gibbs β = 0.5", "0, 0.0778, 0.596, 0.733, 1.094", "4.10", "—", "—"],
          ["Gibbs β = 1", "0, 0.152, 1.780, 2.412, 3.434", "2.80", "—", "—"],
          ["Gibbs β = 2", "0, 0.109, 2.937, 4.936, 7.233", "3.14", "—", "—"],
          ["β = 1, n = 1,000", "as above", "2.80", "0.113", "0.0885"],
          ["β = 1, n = 100,000", "as above", "2.80", "0.0110", "0.00885"],
          ["β = 1, n = 1,000,000", "as above", "2.80", "0.00358", "0.00280"],
        ],
      },
      after: [
        "The measured error tracks the prediction within about 30% and falls as 1/√n: stationary-state learning lives in the standard-quantum-limit regime, because no phase accumulates. The β = 0.5 state is noisier than β = 1, in line with Bairey and co-authors’ observation that higher temperature shrinks the gap of M; at β = 2 the gap shrinks again in this small example.",
      ],
    },
    {
      heading: "Proven bounds from 2019 to 2023, side by side",
      body: [
        "The table lists the results with stated guarantees, as given on the pages opened for this entry. N is the number of qubits, m the number of terms, ε the target error, δ the failure probability and β the inverse temperature.",
      ],
      table: {
        caption: "Theory results on Hamiltonian learning (authors’ stated bounds).",
        headers: ["Year", "Authors", "Access", "Stated cost", "Classical time"],
        rows: [
          ["2014", "Wiebe, Granade, Ferrie, Cory", "Dynamics plus trusted simulator", "Loss falls exponentially in experiments; O(d log(1/ε)) experiments in numerics (heuristic)", "Needs the trusted quantum simulator"],
          ["2019", "Bairey, Arad, Lindner", "One Gibbs state, eigenstate or time average", "Measurements linear in system size; up to scale", "Linear in system size"],
          ["2021", "Anshu, Arunachalam, Kuwahara, Soleimanifar", "Gibbs copies, any β", "Polynomial copies; lower bound polynomial too", "Not bounded"],
          ["2021–2023", "Haah, Kothari, Tang", "Gibbs copies, β below a threshold", "O(log(N/δ)/(β²ε²)) for ℓ∞, optimal", "Linear in the sample size"],
          ["2023", "Bakshi, Liu, Moitra, Tang", "Gibbs copies, any constant β", "Polynomial copies", "Polynomial"],
          ["2023", "Huang, Tong, Fang, Su", "Dynamics, single-qubit Cliffords", "Total time O(ε⁻¹ log(1/δ)), matching lower bound", "O(N polylog(1/ε) log(1/δ))"],
        ],
      },
      after: [
        "Two details are easy to miss. Haah, Kothari and Tang’s lower bound grows as exp(β)/(β²ε²), so high-temperature learning is cheap but low-temperature learning must cost more; their appendix also learns from short real-time evolution with O(log(N/δ)/(tε²)) uses of e^(−iHt), which works out to total time of order 1/ε², the regime Huang and co-authors improve on. And Huang and co-authors’ lower bound applies to protocols robust to state-preparation and measurement errors, which is the setting of any real experiment.",
      ],
    },
    {
      heading: "Device runs: an NV-centre spin on a photonic chip, and Sycamore’s hopping map",
      body: [
        "Wang and co-authors (Nature Physics 13, 551–555, 2017) learned the electron-spin dynamics of a nitrogen-vacancy centre at room temperature, between the m_s = 0 and m_s = −1 levels at 2.742 GHz in a 5 mT field. A silicon photonic chip generating entangled photon pairs acted as the simulator, and the two systems were linked only through a classical computer. QLE ran 50 steps with a 20-particle approximation. Under a pure Rabi model the variance saturated near 4.2 × 10⁻⁵, which the authors read as the model failing; adding a chirp term fixed it, with a reported Bayes factor of 560 in favour of the chirped model. An interactive (IQLE) run then characterised a single-qubit operation on the chip itself.",
        "Hangleiter, Roth, Fuksa, Eisert and Roushan (Nature Communications 15, 2024) learned the free-particle part of a Bose–Hubbard model, hopping rates and on-site potentials, on superconducting qubits of Google Sycamore processors, from time series of single-excitation dynamics. Their method extracts frequencies with a super-resolution technique (tensorESPRIT) and then fits eigenvectors by constrained optimisation, and it returns information on preparation and measurement errors as a by-product.",
      ],
      table: {
        caption: "Published hardware demonstrations (authors’ reported values).",
        headers: ["Year", "Group", "System", "What was learned", "Reported result"],
        rows: [
          ["2017", "Wang, Paesani, Santagati et al. (Bristol and partners)", "NV centre in diamond, photonic chip as simulator", "Rabi frequency f; then f and chirp α", "f = (6.93 ± 0.09) MHz vs reference 6.90 MHz; with chirp f = (7.00 ± 0.04) MHz, α = (−0.26 ± 0.04) MHz² vs 6.94 and −0.28"],
          ["2017", "Same paper, interactive run", "Single-qubit operation on the photonic chip", "Implemented frequency", "f = (6.92 ± 0.08) MHz vs implemented 6.90 MHz"],
          ["2024", "Hangleiter, Roth, Fuksa, Eisert, Roushan", "Up to 14 coupled transmon qubits on two Sycamore processors", "Hopping rates and on-site potentials", "Sub-MHz precision in the verified implementation; 27-qubit error map built from 5-qubit subsets"],
        ],
      },
      after: [
        "What these runs show: learning protocols work on real data, catch model errors and give calibration-grade numbers. What they do not show: Heisenberg-limited scaling, the polynomial Gibbs-state bounds, or learning of an interacting many-body Hamiltonian at a size beyond classical fitting. The Sycamore full text attributes its leading error to the pulse ramps at the start and end of each run, not to statistics, which is exactly the kind of systematic effect asymptotic bounds do not capture.",
      ],
    },
    {
      heading: "Open problems and how to read a Hamiltonian-learning claim",
      body: [
        "Several questions remain open in the sources read for this entry. Huang and co-authors leave linear-in-N total time for all-to-all interactions open. Practical, low-degree algorithms at low temperature are open; the 2023 polynomial-time result is not one. Learning the structure (which terms exist) together with the coefficients, learning in the presence of decoherence that is itself unknown, and long-range or fermionic Hamiltonians all need separate treatment.",
      ],
      bullets: [
        "Ask which access model is used: dynamics, thermal copies or one stationary state. The costs are not comparable across models.",
        "Ask which resource is counted. A result that is optimal in samples may still need exponential classical time (Anshu et al. 2021 did not bound it); a result optimal in total evolution time may use many pulses.",
        "Check the error norm: an ℓ∞ guarantee of ε is weaker per coefficient vector than an ℓ2 guarantee of ε by up to √N.",
        "Separate statistics from systematics. Hardware papers report both; preparation, measurement and pulse-ramp errors often dominate.",
        "Read ‘Heisenberg-limited’ as error ∝ 1/(total evolution time), valid only up to the coherence time; it is not a claim about computational speed.",
        "Look for model checks: a stalled posterior or structured residuals, as in the 2017 NV experiment, mean a term is missing.",
      ],
    },
  ],
  refs: [
    { title: "Hamiltonian Learning and Certification Using Quantum Resources", url: "https://arxiv.org/pdf/1309.0876", publisher: "N. Wiebe, C. Granade, C. Ferrie, D. G. Cory, arXiv:1309.0876 (Physical Review Letters 112, 190501, 2014)", note: "Opened 27 December 2026. Full-text PDF; the arXiv abstract page was also opened for the submission date of 4 September 2013 and the DOI 10.1103/PhysRevLett.112.190501. Checked the likelihood Pr(D|x) = |⟨D|e^(−iH(x)t)|ψ⟩|², the QLE and IQLE definitions with the inversion under H₋, sequential Monte Carlo with Liu–West resampling at half the particle count, the particle guess heuristic t = 1/‖x′ − x″‖, the Ising test models with couplings uniform in [−1/2, 1/2], |+⟩ inputs and X-basis measurement, 10,000 and 20,000 particles, tests up to 12 qubits, exponential decay of the quadratic loss with rates roughly ∝ 1/d, and the statement that multi-parameter bounds are heuristic." },
    { title: "Experimental quantum Hamiltonian learning", url: "https://www.nature.com/articles/nphys4074", publisher: "J. Wang, S. Paesani, R. Santagati et al., Nature Physics 13, 551–555 (2017)", note: "Opened 27 December 2026. Checked the NV-centre transition between m_s = 0 and −1 at 2.742 GHz in a 5 mT field at room temperature, the silicon photonic simulator linked through a classical computer, 50 QLE steps with 20 particles, f_QLE = (6.93 ± 0.09) MHz against 6.90 MHz, Model I variance saturating near 4.2 × 10⁻⁵, the chirped Model II with f = (7.00 ± 0.04) MHz and α = (−0.26 ± 0.04) MHz², the Bayes factor of 560, and the IQLE result f = (6.92 ± 0.08) MHz." },
    { title: "Learning a local Hamiltonian from local measurements", url: "https://www.arxiv.org/pdf/1807.04564", publisher: "E. Bairey, I. Arad, N. H. Lindner, arXiv:1807.04564 (Physical Review Letters 122, 020504, 2019)", note: "Opened 27 December 2026. Full-text PDF; the abstract page gave the submission date of 12 July 2018 and the DOI. Checked the stationarity constraint ⟨i[A, H]⟩ = 0, the matrix K_nm = ⟨i[A_n, S_m]⟩ with Kc = 0 and the solution as the lowest eigenvector of KᵀK up to scale, the use of eigenstates, Gibbs states and time-averaged states, cost linear in system size, the error estimate ε√(Σ 1/λ_i), and the remark that reconstruction error grows with temperature as the gap shrinks." },
    { title: "Sample-efficient learning of interacting quantum systems", url: "https://www.nature.com/articles/s41567-021-01232-0.pdf", publisher: "A. Anshu, S. Arunachalam, T. Kuwahara, M. Soleimanifar, Nature Physics 17, 931–935 (2021)", note: "Opened 27 December 2026. Checked the title, authors, volume and pages, received 4 September 2020 and published 24 May 2021, and the abstract’s statement that a polynomial number of local measurements on the thermal state is necessary and sufficient. The arXiv full text (arXiv:2004.07266) was also opened for Theorem 2’s m³ log(m/δ)/ε² form and the remark that running time is not bounded." },
    { title: "Optimal learning of quantum Hamiltonians from high-temperature Gibbs states", url: "https://arxiv.org/pdf/2108.04842", publisher: "J. Haah, R. Kothari, E. Tang, arXiv:2108.04842 (v1 10 August 2021, v3 15 March 2023)", note: "Opened 27 December 2026. Full-text PDF; version dates from the arXiv listing. Checked Theorem 1.1’s O(log(N/δ)/(β²ε²)) samples for ℓ∞ error and O(N log(N/δ)/(β²ε²)) for ℓ2 below a critical β, time linear in the sample size, the lower bound with exp(β)/(β²ε²), the cluster-expansion method, and Theorem 1.3 on learning from e^(−itH) with O(log(N/δ)/(tε²)) applications." },
    { title: "Learning many-body Hamiltonians with Heisenberg-limited scaling", url: "https://arxiv.org/pdf/2210.03030", publisher: "H.-Y. Huang, Y. Tong, D. Fang, Y. Su, arXiv:2210.03030 (Physical Review Letters 130, 200403, 2023)", note: "Opened 27 December 2026. Full-text PDF; the journal reference and 16 May 2023 publication date were checked on the APS accepted-manuscript page. Checked total evolution time O(ε⁻¹ log(1/δ)) independent of N, O(polylog(1/ε) log(1/δ)) experiments, classical time O(N polylog(1/ε) log(1/δ)), reshaping by random Pauli insertions into non-interacting patches with robust phase estimation, single-qubit Clifford gates only, robustness to preparation and measurement errors, the matching lower bound, earlier methods needing ε⁻², and O(N²ε⁻¹ log(1/δ)) for all-to-all interactions." },
    { title: "Learning quantum Hamiltonians at any temperature in polynomial time", url: "https://arxiv.org/abs/2310.02243", publisher: "A. Bakshi, A. Liu, A. Moitra, E. Tang, arXiv:2310.02243 (2023)", note: "Opened 27 December 2026. Abstract page. Checked submission on 3 October 2023, the claim of a polynomial-time algorithm for learning a local Hamiltonian to precision ε from Gibbs-state copies at any constant β > 0, the earlier restriction of efficient results to high temperature or commuting terms, and the method (flat polynomial approximation, nested commutators, sum-of-squares relaxation)." },
    { title: "Robustly learning the Hamiltonian dynamics of a superconducting quantum processor", url: "https://arxiv.org/abs/2108.08319v2", publisher: "D. Hangleiter, I. Roth, J. Fuksa, J. Eisert, P. Roushan, arXiv:2108.08319 (Nature Communications 15, 2024)", note: "Opened 27 December 2026. Abstract page; the DOAJ record was opened for the journal, November 2024, and DOI 10.1038/s41467-024-52629-3, and the HTML full text at arxiv.org/html/2108.08319v3 for the method and error discussion. Checked up to 14 coupled qubits on two Sycamore processors, tensorESPRIT with constrained manifold optimisation, robustness to preparation and measurement errors, sub-MHz precision for a verified implementation, the 27-qubit error map from 5-qubit subsets, and the full text’s attribution of the leading systematic error to pulse ramps." },
    { title: "Learning quantum systems", url: "https://arxiv.org/abs/2207.00298", publisher: "V. Gebhart, R. Santagati, A. A. Gentile et al., arXiv:2207.00298 (Nature Reviews Physics, 2023)", note: "Opened 27 December 2026. Abstract page. Checked first submission 1 July 2022, revision 16 February 2023, the journal reference, and the review’s scope: characterisation of quantum systems, their dynamics and environment across spin qubits, trapped ions, photonic and atomic systems and superconducting circuits, with emphasis on Bayesian methods and neural networks." },
    { title: "An efficient method to learn quantum many-body systems", url: "https://research.ibm.com/blog/quantum-hamiltonian-learning", publisher: "IBM Research blog, S. Arunachalam, 2021", note: "Opened 27 December 2026. Checked the company blog’s description of the Anshu et al. result: learning a many-body Hamiltonian from Gibbs-state measurements, the contrast between earlier exponential measurement counts and the new polynomial (cubic) growth, the role of strong convexity of the log-partition function instead of a quantum Markov property, and the stated uses in verifying Gibbs-state preparation and probing materials. Read as the company’s own summary." },
  ],
};
