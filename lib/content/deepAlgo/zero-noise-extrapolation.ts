import type { DeepProfile } from "../deepTypes";

export const zeroNoiseExtrapolation: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Temme, Bravyi and Gambetta’s rescaling argument and its error bound",
      body: [
        "The 2016 paper by Temme, Bravyi and Gambetta (full text opened for this page) starts from a circuit written as time evolution under a driving Hamiltonian K(t) = Σ J_α(t) P_α, plus a noise generator L of strength λ. Its central assumption is that L is weak, constant in time and does not depend on the couplings J_α. Under that assumption, running the drive J_α(t) replaced by c⁻¹J_α(c⁻¹t) for the stretched time cT produces exactly the state the original drive would produce with noise strength cλ. The ideal unitary is unchanged; only the time the noise has to act grows.",
        "Expanding the noisy evolution as a Born-type series in λ in the interaction picture gives E(λ) = E* + a₁λ + … + aₙλⁿ + R, where E* is the noiseless value and the remainder R is of order λⁿ⁺¹. The authors note that this expansion is only meaningful when NTλ is small (N qubits, total time T), and that for local noise the coefficients can grow like (NT)ᵏ. Measuring at n + 1 stretch factors c₀ = 1 < c₁ < … < cₙ and taking Ê = Σγⱼ Ê(cⱼλ), with Σγⱼ = 1 and Σγⱼcⱼᵏ = 0 for k = 1 to n, cancels a₁ to aₙ. The unique solution is the Lagrange weight γⱼ = Π over m ≠ j of cₘ/(cₘ − cⱼ).",
        "The paper bounds what is left: |E* − Ê| ≤ Γₙ(δ* + ‖A‖ lₙ₊₁ (λT)ⁿ⁺¹/(n + 1)!), with Γₙ = Σ|γⱼ|cⱼⁿ⁺¹ and δ* the largest statistical error among the points. Γₙ multiplies both the shot noise and the truncation term, so it is the honest price tag of a choice of factors. For 1, 3 and 5 it is 1.875 × 1 + 1.25 × 27 + 0.375 × 125 = 82.5; for five factors 1, 3, 5, 7 and 9 it is about 49,809 (QuantumAtlas arithmetic). In their numerical test, four qubits driven for six steps under three noise models, the authors report relative errors reduced to about 10⁻⁶ to 10⁻¹¹ for noise of 10⁻³ to 10⁻², with sampling error left out of those plots.",
        "Li and Benjamin’s preprint, posted eight days earlier, reached the same idea inside a variational simulator: its abstract describes minimising the impact of errors by boosting them artificially and extrapolating to the zero-error case.",
      ],
      after: [
        "The Lagrange form also gives a one-line error formula for any smooth E(λ). For m points, E(0) − P(0) = E⁽ᵐ⁾(ξ)/m! × Π(0 − λⱼ) for some ξ inside the range of factors. For 1, 3 and 5 this is −2.5 E‴(ξ). If the data were a pure exponential A·e^(−cλ), then E‴ = −Ac³e^(−cξ), and Richardson underestimates by between 2.5Ac³e^(−5c) and 2.5Ac³. With the log-linear fit to this page’s test bench, A = 0.75501 and c = 0.12879, the bracket is 0.00212 to 0.00403, and the computed shortfall on that pure exponential is 0.00304, inside it (QuantumAtlas calculation). The error grows as c³: a circuit with twice the decay rate leaves roughly eight times the Richardson bias, which is what the depth table further down shows.",
      ],
    },
    {
      heading: "Pulse stretching, unitary folding and error injection compared",
      body: [
        "Three ways of raising the noise are in use, and they fail in different ways.",
      ],
      table: {
        caption: "Noise-amplification methods for ZNE. Descriptions from Temme, Bravyi and Gambetta (2016), Kandala and colleagues (2018 preprint), Giurgica-Tiron and colleagues (2020), the Mitiq 1.2.0 user guide, Kim and colleagues (2023) and the Qiskit Runtime ZneOptions reference.",
        headers: ["Method", "Access needed", "Scale factors", "Key assumption", "Known failure"],
        rows: [
          ["Pulse stretching", "Pulse-level control and recalibration of each gate at each factor", "Any c ≥ 1; Kandala and colleagues used 1 to 4 for single-qubit and 1 to 1.5 for two-qubit work", "Noise constant in time and independent of the drive", "Two-qubit gates leaving their linear regime; slow drift between factors"],
          ["Global unitary folding U → U(U†U)ⁿ", "Gate level only", "Odd integers 1 + 2n; fractions by folding the last layers", "G† as noisy as G; errors add independently", "Coherent errors undone by the inverse; readout and preparation errors not scaled"],
          ["Local folding G → G(G†G)ⁿ", "Gate level only", "1 + 2k/d for k folds of d gates, chosen from the left, right or at random", "Same as global, gate by gate", "Same, plus rounding of k for short circuits"],
          ["Probabilistic error amplification", "Noise learning per layer of two-qubit gates and Pauli twirling", "Any gain G ≥ 1, for example 1, 1.2, 1.6", "Learned sparse Pauli–Lindblad model is accurate and stable", "Model drift; unlearned noise is not amplified"],
        ],
      },
      after: [
        "Kandala and colleagues give the hardware details of stretching. Single-qubit gates were 4σ Gaussian pulses whose lengths and buffer times were stretched by c. Cross-resonance two-qubit pulses were stretched too, and their amplitudes recalibrated at every c to keep a ZX(π/2) rotation. Their ZX(π/2) gate took 1,103.4 ns at c = 1, so a stretch of 1.5 means about 1,655 ns per gate (QuantumAtlas arithmetic).",
        "Giurgica-Tiron and colleagues show that under global depolarising noise, folding to an odd integer λ raises the depolarising parameter to the power λ, so E(λ) = a + b·p^λ exactly; for local depolarising noise this holds only approximately. To reach a target λ with d gates they take k = round(d(λ − 1)/2), fold every gate ⌊k/d⌋ times and k mod d chosen gates once more. Mitiq 1.2.0 warns that non-integer factors are only approximate for short circuits.",
        "In probabilistic error amplification, as described by Kim and colleagues, a gain G = α + 1 is reached by inserting, before each twirled layer, extra Pauli errors from the learned model with probability p = (1 − e^(−2(G−1)λₖ))/2 for each model term of rate λₖ; α = −1 would be probabilistic error cancellation. For an illustrative rate λₖ = 0.001 and G = 1.2, p is about 0.00020 (QuantumAtlas arithmetic). Qiskit Runtime’s ZneOptions offers this as amplifier pea, always with gate twirling, and requires the layer noise models to be learned first.",
      ],
    },
    {
      heading: "A four-qubit transverse-field Ising test bench",
      body: [
        "Unlike the site’s other mitigation examples (a GHZ state, a one-qubit toy decay, a three-qubit kicked-Ising circuit), this test bench lets four qubits in |0000⟩ evolve under H = −Σ ZᵢZᵢ₊₁ − 0.5 Σ Xᵢ on an open chain for time 1, split into four first-order Trotter steps of 0.25. Each ZZ term is compiled as CX, RZ(−0.5), CX and each field term as RX(−0.25), so one step has 6 CX, 3 RZ and 4 RX gates, and the circuit has 52 gates. The observable is the average magnetisation M_z = (Z₀ + Z₁ + Z₂ + Z₃)/4.",
        "The noise model is illustrative, not a device’s: after each RX the qubit is depolarised with probability 0.001, after each CX the pair with probability 0.01, and RZ is noiseless. Adding the probabilities of non-identity Pauli errors gives a circuit fault rate of 24 × 0.01 × 15/16 + 16 × 0.001 × 3/4 = 0.237. All values were computed with exact density matrices in Qiskit Aer 0.18.4 on 29 December 2026, so there is no shot noise in the table.",
      ],
      table: {
        caption: "⟨M_z⟩ of the test bench at each noise scale factor; ideal Trotter-circuit value 0.76048. QuantumAtlas simulation in Qiskit Aer, density-matrix method, 29 December 2026.",
        headers: ["Scale factor", "Gates after folding", "Global folding", "Local folding, all gates", "Local folding, CX only (gates)"],
        rows: [
          ["1", "52", "0.66476", "0.66476", "0.66476 (52)"],
          ["3", "156", "0.51153", "0.51117", "0.51563 (100)"],
          ["5", "260", "0.39713", "0.39632", "0.40319 (148)"],
          ["7", "364", "0.31095", "not computed", "not computed"],
          ["9", "468", "0.24546", "not computed", "not computed"],
        ],
      },
      code: {
        caption: "Global folding and three extrapolations on the test bench. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4. Output: ideal 0.76048 noisy E(1,3,5) [0.66476 0.51153 0.39713] / Richardson 0.75594 linear(1,3) 0.74138 / log-linear exponential 0.75502.",
        lines: [
          "import numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit_aer import AerSimulator",
          "from qiskit_aer.noise import NoiseModel, depolarizing_error",
          "nm = NoiseModel(); nm.add_all_qubit_quantum_error(depolarizing_error(0.001, 1), [\"rx\"])",
          "nm.add_all_qubit_quantum_error(depolarizing_error(0.01, 2), [\"cx\"])",
          "def tfim(n=4, steps=4, dt=0.25, h=0.5):",
          "    qc = QuantumCircuit(n)",
          "    for _ in range(steps):",
          "        for i in range(n - 1): qc.cx(i, i + 1); qc.rz(-2 * dt, i + 1); qc.cx(i, i + 1)",
          "        for i in range(n): qc.rx(-2 * h * dt, i)",
          "    return qc",
          "def fold_global(qc, scale):                 # U -> U (U† U)^k, scale = 2k + 1",
          "    out = qc.copy()",
          "    for _ in range((scale - 1) // 2): out.compose(qc.inverse(), inplace=True); out.compose(qc, inplace=True)",
          "    return out",
          "def mz(qc, noise):",
          "    qc = qc.copy(); qc.save_density_matrix()",
          "    rho = AerSimulator(method=\"density_matrix\", noise_model=noise).run(qc).result().data()[\"density_matrix\"]",
          "    p = np.real(np.diag(np.asarray(rho)))",
          "    return sum(p[b] * sum(1 - 2 * ((b >> i) & 1) for i in range(4)) / 4 for b in range(16))",
          "U = tfim(); E = np.array([mz(fold_global(U, s), nm) for s in (1, 3, 5)])",
          "print(\"ideal\", round(mz(U, None), 5), \"noisy E(1,3,5)\", E.round(5))",
          "print(\"Richardson\", round(E @ [1.875, -1.25, 0.375], 5), \"linear(1,3)\", round(1.5 * E[0] - 0.5 * E[1], 5))",
          "print(\"log-linear exponential\", round(np.exp(np.polyfit([1, 3, 5], np.log(E), 1)[1]), 5))",
        ],
      },
      after: [
        "Three things in the table matter later. Global and all-gate local folding agree to within 0.0009, as expected for stochastic noise that does not depend on gate order. Folding only the CX gates leaves the RX noise at its native level, so the CX-only columns are really scaled by a little less than 3 and 5. And the noisy value 0.66476 is 87.4% of the ideal, while e^(−0.237) = 0.789: the fault rate overstates the damage because many Pauli errors do not affect M_z. A further point is easy to miss: ZNE targets 0.76048, the noiseless Trotter circuit, while the exact continuous-time magnetisation at t = 1 is 0.76713. The 0.00665 gap is Trotter error, which no noise mitigation touches.",
      ],
    },
    {
      heading: "Six extrapolators on the same exact data",
      body: [
        "Each row applies one model to the global-folding values above. The inputs are exact, so every error is model bias.",
      ],
      table: {
        caption: "Zero-noise estimates of ⟨M_z⟩ (ideal 0.76048, raw 0.66476, raw error −0.09572). Nonlinear fits by SciPy curve_fit; Richardson by Lagrange weights. QuantumAtlas calculation, 29 December 2026.",
        headers: ["Extrapolator", "Model", "Factors", "Estimate", "Error", "Bias removed"],
        rows: [
          ["Two-point line", "a + bλ, weights 1.5 and −0.5", "1, 3", "0.74138", "−0.01910", "80.0%"],
          ["Least-squares line", "a + bλ fitted to three points", "1, 3, 5", "0.72520", "−0.03528", "63.1%"],
          ["Quadratic Richardson", "Parabola through all points", "1, 3, 5", "0.75594", "−0.00454", "95.3%"],
          ["Five-point Richardson", "Quartic through all points", "1 to 9", "0.76009", "−0.00039", "99.6%"],
          ["Exponential, no offset", "A·e^(−bλ), nonlinear least squares", "1, 3, 5", "0.75578", "−0.00470", "95.1%"],
          ["Exponential with offset", "a + b·e^(−cλ), exact through three points", "1, 3, 5", "0.75990", "−0.00058", "99.4%"],
        ],
      },
      after: [
        "The two exponential forms match the two software defaults: Qiskit Runtime’s exponential extrapolator is documented as A·e^(−x/τ), and Mitiq’s ExpFactory as a + b·e^(−cx). Fitting the first form by a straight line through log E instead of by nonlinear least squares gives 0.75502, as the listing shows; the weighting of the fit matters at the third decimal.",
        "For three equally spaced points the offset exponential has a closed form, which is Aitken’s Δ² formula from numerical analysis. The ratio r = (E₅ − E₃)/(E₃ − E₁) = 0.74659 equals e^(−2c), so c = 0.14612; the asymptote is a = (E₁E₅ − E₃²)/(E₁ + E₅ − 2E₃) = 0.06009; and E(0) = a + (E₁ − a)/√r = 0.75990, the same value SciPy finds. The formula has no solution when r ≤ 0 or r ≥ 1, which is why this fit can fail outright on noisy data. The fitted asymptote, 0.06 rather than the fully depolarised 0, shows the exponential is a description of the data, not of the physics.",
      ],
    },
    {
      heading: "Bias, spread and failure rate at three shot budgets",
      body: [
        "To add shot noise, each trial drew N measurement outcomes at every scale factor from the exact output distributions, formed the estimates, and was repeated 4,000 times with NumPy’s random generator (seed 20261229). The single-shot variances of M_z at factors 1, 3 and 5 are 0.1798, 0.2339 and 0.2556. Spread is the standard deviation across trials; RMSE is the root-mean-square error against 0.76048, which combines bias and spread. Every method except the raw value needs measurements at two or three factors, so its total shot count is two or three times N.",
      ],
      table: {
        caption: "Shot-noise study on the test bench, N shots per scale factor, 4,000 trials each. QuantumAtlas simulation, 29 December 2026. For the offset exponential, statistics are over successful fits; it failed in 14.55% of trials at N = 1,000, 0.02% at 10,000 and none at 100,000.",
        headers: ["Extrapolator", "Bias", "Spread, N = 1,000", "RMSE, N = 1,000", "Spread, N = 10,000", "RMSE, N = 10,000", "Spread, N = 100,000", "RMSE, N = 100,000"],
        rows: [
          ["Raw (factor 1 only)", "−0.0957", "0.0134", "0.0966", "0.0043", "0.0958", "0.0014", "0.0957"],
          ["Two-point line", "−0.0191", "0.0214", "0.0285", "0.0069", "0.0202", "0.0022", "0.0193"],
          ["Least-squares line", "−0.0353", "0.0170", "0.0393", "0.0053", "0.0357", "0.0017", "0.0354"],
          ["Quadratic Richardson", "−0.0045", "0.0319", "0.0321", "0.0102", "0.0111", "0.0033", "0.0056"],
          ["Exponential, no offset", "−0.0047", "0.0208", "0.0213", "0.0066", "0.0081", "0.0021", "0.0052"],
          ["Exponential with offset", "−0.0006", "0.0378", "0.0403", "0.0125", "0.0125", "0.0040", "0.0041"],
        ],
      },
      after: [
        "The linear estimators can be checked by hand. Richardson’s variance is Σwⱼ²σⱼ²/N, which with the variances above gives a spread of 0.01017 at N = 10,000, against 0.0102 measured; the two-point line gives 0.0068 against 0.0069.",
        "The best choice depends on the budget. At 1,000 shots per factor the pure exponential has the lowest RMSE, 0.021, and the offset exponential is the worst of the extrapolators, because one fit in seven fails and the successful ones scatter by 0.038. At 100,000 shots the offset exponential wins with 0.0041, because its small bias finally matters more than its spread. Richardson never wins: it has the pure exponential’s bias and about 1.5 times its spread. The least-squares line has the smallest spread and an RMSE stuck near 0.035 whatever the budget.",
      ],
    },
    {
      heading: "Deeper circuits: where each extrapolator loses its grip",
      body: [
        "Keeping the Trotter step at 0.25 and adding steps lengthens the evolution and the noise together. The table repeats the exact-data extrapolations at 4, 8, 12 and 16 steps with global folding.",
      ],
      table: {
        caption: "Errors of zero-noise estimates (estimate minus ideal) on exact data as the circuit deepens. Fault rate λ as defined above. QuantumAtlas simulation in Qiskit Aer, 29 December 2026.",
        headers: ["Trotter steps", "CX gates", "Fault rate", "Ideal ⟨M_z⟩", "Raw error", "Richardson 1, 3, 5", "Exponential, no offset", "Exponential with offset", "Richardson 1 to 9"],
        rows: [
          ["4", "24", "0.237", "0.76048", "−0.09572", "−0.00454", "−0.00469", "−0.00058", "−0.00039"],
          ["8", "48", "0.474", "0.66474", "−0.16510", "−0.02406", "−0.01004", "−0.00256", "−0.00477"],
          ["12", "72", "0.711", "0.75833", "−0.27202", "−0.07271", "−0.02330", "−0.00964", "−0.02496"],
          ["16", "96", "0.948", "0.73348", "−0.33975", "−0.13699", "−0.04844", "−0.02819", "−0.06885"],
        ],
      },
      after: [
        "Polynomials lose first. Quadratic Richardson’s error grows thirtyfold from 4 to 16 steps and, at 16 steps, removes only 59.7% of the raw bias, while the pure exponential removes 85.7% and the offset exponential 91.7%. The reason is the curvature: at 16 steps E(5) is only 11.8% of E(1), and no parabola through 1, 3 and 5 can bend like that.",
        "Spread grows as well, because the signal at the top factor shrinks. With 10,000 shots per factor at 16 steps, 2,000 trials gave spreads of 0.0126 for quadratic Richardson, 0.0186 for the pure exponential, 0.0325 for the offset exponential and 0.0276 for five-point Richardson, and RMSEs of 0.137, 0.051, 0.041 and 0.074. Every estimate is now further from the truth than its own error bar suggests, which is why Kim and colleagues checked their extrapolations on circuits that can be simulated exactly.",
      ],
    },
    {
      heading: "Close or crowded scale factors: when Richardson weights explode",
      body: [
        "Richardson’s weights are fixed by the factors alone, so their cost can be computed before any experiment. The table lists five choices on the 4-step test bench. The last two use random local folding, averaged over 40 random choices of which gates to fold, because 1.1 and 1.2 cannot be reached by whole-circuit folding.",
      ],
      table: {
        caption: "Richardson extrapolation with different factor sets on the 4-step test bench. Spread at 10,000 shots per factor from the weights and the single-shot variances (measured by repeated trials for the first three rows). QuantumAtlas calculation, 29 December 2026.",
        headers: ["Factors", "How reached", "Weights", "Σ|wⱼ|", "√(Σwⱼ²)", "Spread at 10,000", "Error on exact data"],
        rows: [
          ["1, 3", "Full folding", "1.5, −0.5", "2", "1.581", "0.0069", "−0.01910"],
          ["1, 3, 5", "Full folding", "1.875, −1.25, 0.375", "3.5", "2.284", "0.0102", "−0.00454"],
          ["1, 3, 5, 7, 9", "Full folding", "2.461, −3.281, 2.953, −1.406, 0.273", "10.375", "5.253", "0.0253", "−0.00039"],
          ["1, 2, 3", "Random local folding (Mitiq’s default)", "3, −3, 1", "7", "4.359", "0.019", "−0.00065"],
          ["1, 1.1, 1.2", "Random local folding", "66, −120, 55", "241", "147.6", "0.63", "+0.21165 with nominal factors; +0.01197 with realised factors"],
        ],
      },
      after: [
        "Crowding the factors is catastrophic for a quadratic fit. With 52 gates, the factor 1.1 needs k = 2.6 folds and the circuit can only take 3, giving a realised factor of 1.1154; 1.2 needs 5.2 and gets 5, giving 1.1923. With the nominal factors in the weights, these rounding slips become an error of +0.212 on exact data. Using the realised factors fixes most of it, but +0.012 remains, because which gates get folded changes the result slightly and weights of 66, −120 and 55 magnify that; a second draw of 40 random fold patterns gave a nominal-factor error of +0.227. The spread, 0.63 at 10,000 shots per factor, is larger than the quantity being estimated. A least-squares line through the same three points, 0.74961, is off by only −0.011, which matches Majumdar and colleagues’ hardware finding that with factors 1, 1.1 and 1.2 only linear extrapolation was stable.",
        "Mitiq’s default, Richardson at 1, 2 and 3, lands within 0.0007 of the ideal here, but its weights 3, −3 and 1 cost 1.9 times the spread of 1, 3, 5 at equal shots. Temme, Bravyi and Gambetta’s Γ makes the same point from the theory side: about 82.5 for 1, 3, 5 and about 49,809 for the five factors 1 to 9.",
      ],
    },
    {
      heading: "Noise that folding does not scale",
      body: [
        "ZNE removes only the part of the error that grows with the scale factor in the assumed way. Each row below changes one thing about the 4-step test bench and recomputes everything exactly; the ideal value is 0.76048 in every row.",
      ],
      table: {
        caption: "ZNE under broken assumptions, global folding unless stated, exact data. Coherent error, readout error and drift values are illustrative. QuantumAtlas simulation in Qiskit Aer, 29 December 2026.",
        headers: ["Scenario", "E(1)", "E(3)", "E(5)", "Line 1, 3", "Richardson", "Exponential", "Exponential with offset"],
        rows: [
          ["Assumptions hold", "0.66476", "0.51153", "0.39713", "0.74138", "0.75594", "0.75578", "0.75990"],
          ["Every RX over-rotated by 5%, inverse gates carry the same physical error", "0.64266", "0.49351", "0.38244", "0.71724", "0.73152", "0.73136", "0.73544"],
          ["Each measured bit flipped with probability 0.02", "0.63817", "0.49107", "0.38125", "0.71172", "0.72570", "0.72555", "0.72950"],
          ["CX depolarising probability 0.0115 instead of 0.01 during the factor-5 runs", "0.66476", "0.51153", "0.36292", "0.74138", "0.74311", "0.77574", "0.74315"],
          ["Local folding of CX gates only, factors labelled 3 and 5", "0.66476", "0.51563", "0.40319", "0.73933", "0.75309", "0.75294", "0.75669"],
        ],
      },
      after: [
        "The coherent over-rotation is invisible to folding: RX(θ(1 + δ)) followed by its folded inverse RX(−θ(1 + δ)) is exactly the identity, so every folded circuit carries the same coherent error as the original. The extrapolators converge on 0.73602, the noiseless value of the over-rotated circuit, and miss the ideal by 0.024. Majumdar and colleagues therefore pair folding with twirling, which turns coherent errors into stochastic ones that folding does amplify.",
        "Readout error multiplies every ⟨Zᵢ⟩ by 1 − 2 × 0.02 = 0.96 at every factor, so every linear extrapolator returns 0.96 times its clean answer: Richardson gives 0.7257 = 0.96 × 0.75594. ZNE cannot see an error that does not grow with depth, which is why readout mitigation goes first.",
        "Drift is the subtle one. A 15% rise in two-qubit error during only the factor-5 runs pushes the pure exponential above the ideal, to 0.77574, while Richardson falls to 0.74311: the same bad point moves different fits in opposite directions. Kandala and colleagues warn that factors measured far apart in time can give out-of-bounds values.",
        "Folding only the CX gates scales the circuit’s noise by less than the label says, because the RX errors are not repeated. The result is a mild under-correction, −0.0074 for Richardson against −0.0045 with true factors.",
      ],
    },
    {
      heading: "Experiments and software defaults from 2018 to 2025",
      body: [
        "Four published experiments show how ZNE moved from pulses on a few qubits to learned noise on more than a hundred. Values are the authors’ reported ones.",
      ],
      table: {
        caption: "Selected ZNE experiments. Authors’ reported values from the papers opened for this page; the last row’s classical comparison is as stated in that article.",
        headers: ["First posted", "Authors", "Device", "Amplification", "Factors and fit", "What was reported"],
        rows: [
          ["May 2018 (Nature 567, 2019)", "Kandala, Temme, Córcoles, Mezzacapo, Chow, Gambetta (IBM)", "Five fixed-frequency transmons", "Pulse stretching with recalibrated cross-resonance gates", "1, 2, 3, 4 for single-qubit sequences; 1, 1.1, 1.25, 1.5 with a linear fit for a final Heisenberg-model state", "Variational H₂ (2 qubits), LiH (4 qubits) and a 4-qubit Heisenberg model; energy improvements over a separable state visible up to depth 5 instead of 2"],
          ["May 2020 (IEEE QCE 2020)", "Giurgica-Tiron, Hindy, LaRose, Mari, Zeng", "IBMQ London, five qubits; simulations", "Unitary folding, global and local", "Linear, Richardson, exponential, poly-exponential and adaptive exponential compared", "Abstract reports 18 to 24 times lower error than unmitigated; in simulated two-qubit benchmarking circuits, error from 29.9% to 1.27% under 1% depolarising noise"],
          ["July 2023", "Majumdar, Rivero, Metz, Hasan, Wang (IBM)", "104-qubit chain on ibm_washington", "Local digital folding with readout mitigation and twirling", "1, 3, 5 favoured exponential fits at large depth; 1, 1.1, 1.2 stable only with linear fits", "Circuits up to 3,605 two-qubit gates, 16,384 shots per factor"],
          ["June 2023 (Nature 618)", "Kim and colleagues (IBM and collaborators)", "127-qubit ibm_kyiv", "Probabilistic error amplification from a learned sparse Pauli–Lindblad model", "Gains 1, 1.2, 1.6 or 1, 1.3, 1.6; exponential preferred over linear", "Up to 60 CNOT layers and 2,880 CNOTs; 2,000 instances per gain with 64 shots in one figure; results where a 3,072-bond-dimension MPS failed near θ_h = π/2"],
        ],
      },
      after: [
        "Kim and colleagues are explicit about the limits of their own method: they call ZNE a biased estimator, report a small residual bias even at 20 Trotter steps, reduce the extrapolation model when expectation values come too close to zero to resolve, and note that for non-Clifford circuits the validity of exponential extrapolation is no longer guaranteed.",
        "The software defaults reflect these lessons. Qiskit Runtime’s ZneOptions use gate folding with noise factors 1, 3 and 5 and try the extrapolators exponential and then linear, reporting the first that succeeds by a heuristic, with fallback returning the unextrapolated lowest-factor value. Mitiq 1.2.0’s execute_with_zne uses random local folding and Richardson extrapolation at 1, 2 and 3 unless told otherwise.",
        "The theory caps all of this. Quek, Stilck França, Khatri, Meyer and Eisert state that zero-noise extrapolation needs a number of samples exponential in the number of gates in the observable’s light cone, and include it in their class of weak error-mitigation algorithms, whose Theorem 1 requires at least of order s⁻¹p^(−Ω(nD/s)) copies of the noisy state for n qubits, depth D and local depolarising parameter p.",
      ],
    },
    {
      heading: "Questions to ask of a zero-noise-extrapolated number",
      body: [
        "A ZNE result is a fit, so its ingredients must be visible.",
      ],
      bullets: [
        "Which amplification method, and how was the scale factor checked? Folded factors for short circuits are rounded, CX-only folding under-scales, and pulse stretching needs recalibration at each factor.",
        "Which factors and which extrapolator, and were alternatives compared? On this page’s 4-step circuit the five fits disagree by up to 0.035; on the 16-step circuit by more than 0.3.",
        "Is the error bar propagated through the fit, and does it include model bias? A least-squares line can have the smallest spread and the largest error.",
        "Was readout corrected and were coherent errors twirled? Neither is handled by folding.",
        "Were the factors run close together in time? A 15% drift in one factor moved the exponential fit above the ideal value.",
        "Was the pipeline tested on circuits with known answers, such as Clifford or light-cone-reduced versions, and compared with the best classical approximation?",
      ],
    },
  ],
  refs: [
    { title: "Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/pdf/1612.02058", publisher: "arXiv (Kristan Temme, Sergey Bravyi, Jay M. Gambetta; IBM); Physical Review Letters 119, 180509 (2017)", note: "Opened 29 December 2026. Full text (v3) and the v1 abstract page: v1 submitted 6 December 2016, DOI 10.1103/PhysRevLett.119.180509; assumption of weak noise constant in time and independent of the couplings; rescaled drive c⁻¹J(c⁻¹t) for time cT; Richardson conditions and the explicit product formula for γⱼ; bound with Γₙ = Σ|γⱼ|cⱼⁿ⁺¹; expansion meaningful when NTλ is small; numerical test on 4 qubits, 6 steps, three noise models, relative errors 10⁻⁶ to 10⁻¹¹ without sampling error." },
    { title: "Efficient variational quantum simulator incorporating active error minimisation", url: "https://arxiv.org/abs/1611.09301", publisher: "arXiv (Ying Li, Simon C. Benjamin); Physical Review X 7, 021050 (2017)", note: "Opened 29 December 2026. Abstract page: submitted 28 November 2016; errors boosted artificially and extrapolated to the zero-error case inside a variational simulator; DOI 10.1103/PhysRevX.7.021050." },
    { title: "Extending the computational reach of a noisy superconducting quantum processor", url: "https://arxiv.org/pdf/1805.04492", publisher: "arXiv (Kandala, Temme, Córcoles, Mezzacapo, Chow, Gambetta; IBM); published as “Error mitigation extends the computational reach of a noisy quantum processor”, Nature 567, 491–495 (2019)", note: "Opened 29 December 2026. Full text: five-qubit fixed-frequency transmon device; stretched 4σ Gaussian pulses and cross-resonance pulses recalibrated at each factor; ZX(π/2) gate of 1,103.4 ns at c = 1; stretch factors 1 to 4, 1 to 3, 1 and 1.5, and 1, 1.1, 1.25, 1.5; H₂, LiH and Heisenberg experiments; 2 kHz sampling; warnings on drift between factors and on non-linear gate regimes. The nature.com page was also opened for the journal title, volume and pages." },
    { title: "Digital zero noise extrapolation for quantum error mitigation", url: "https://arxiv.org/pdf/2005.10921", publisher: "arXiv (Tudor Giurgica-Tiron, Yousef Hindy, Ryan LaRose, Andrea Mari, William J. Zeng); 2020 IEEE International Conference on Quantum Computing and Engineering (QCE)", note: "Opened 29 December 2026. Full text: unitary folding U(U†U)ⁿ, partial and local folding from the left, right or at random, λ = 1 + 2k/d; E(λ) = a + b·p^λ under global depolarising noise; limitations for coherent and SPAM errors; linear, Richardson, exponential, poly-exponential and adaptive exponential models; IBMQ London tests; 18X to 24X in the abstract and 29.9% to 1.27% in Table II. The OSTI record 1762482 was also opened for the QCE 2020 venue." },
    { title: "Mitiq: A software package for error mitigation on noisy quantum computers", url: "https://arxiv.org/abs/2009.04417v3", publisher: "arXiv (LaRose, Mari, Kaiser and colleagues); published in Quantum (2022), DOI 10.22331/q-2022-08-11-774", note: "Opened 29 December 2026. Abstract page: submitted 9 September 2020, v3 of 12 August 2021; extensible toolkit with zero-noise extrapolation, probabilistic error cancellation and Clifford data regression; examples on IBM and Rigetti processors and noisy simulators; DOI dated 11 August 2022." },
    { title: "What additional options are available when using ZNE? (Mitiq user guide)", url: "https://mitiq.readthedocs.io/en/stable/guide/zne-3-options.html", publisher: "Mitiq documentation, version 1.2.0 (Unitary Fund)", note: "Opened 29 December 2026. Checked the scaling functions fold_global, fold_gates_at_random (default), fold_all, insert_id_layers and layer folding; the factories Linear, Richardson, Poly, Exp (a + b·exp(−cx)), PolyExp and AdaExp; the default RichardsonFactory at scale factors 1, 2 and 3; the warning that non-integer factors are approximate for short circuits." },
    { title: "Evidence for the utility of quantum computing before fault tolerance", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970", publisher: "Nature 618, 500–505 (2023), Kim and colleagues (IBM Quantum with collaborators), open-access copy on PubMed Central", note: "Opened 29 December 2026. Full article: 127-qubit ibm_kyiv; Trotterised 2D transverse-field Ising circuits up to 60 CNOT layers and 2,880 CNOTs; gain G = α + 1 with insertion probability (1 − e^(−2(G−1)λ))/2; gains 1, 1.2, 1.6 and 1, 1.3, 1.6; exponential extrapolation preferred and reduced when values approach zero; ZNE described as biased; 2,000 instances per gain with 64 shots; 614,400 samples at 2 kHz; Clifford and light-cone checks; MPS with bond dimension 3,072 failing near θ_h = π/2." },
    { title: "ZneOptions (qiskit-ibm-runtime API reference)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime/options-zne-options.md", publisher: "IBM Quantum documentation", note: "Opened 29 December 2026. Checked the amplifier options gate_folding (default), gate_folding_front, gate_folding_back and pea, with pea always twirled and needing learned layer noise; default noise_factors (1, 3, 5); default extrapolator (exponential, linear), with exponential defined as A·e^(−x/τ); double_exponential, polynomial degrees 1 to 7 and fallback; extrapolated_noise_factors." },
    { title: "Best practices for quantum error mitigation with digital zero-noise extrapolation", url: "https://arxiv.org/pdf/2307.05203", publisher: "arXiv (Ritajit Majumdar, Pedro Rivero, Friederike Metz, Areeq Hasan, Derek S. Wang; IBM Quantum)", note: "Opened 29 December 2026. Full text and abstract page (submitted 7 July 2023): fold after transpiling; global folding more reliable under time-correlated noise; interleave folded and target circuits; readout mitigation and twirling first; the low-uncertainty, wrong linear fit in the saturated regime; ibm_washington 104-qubit chain, up to 3,605 two-qubit gates, 16,384 shots per factor; factors 1, 3, 5 versus 1, 1.1, 1.2." },
    { title: "Exponentially tighter bounds on limitations of quantum error mitigation", url: "https://arxiv.org/pdf/2210.11505", publisher: "arXiv (Yihui Quek, Daniel Stilck França, Sumeet Khatri, Johannes Jakob Meyer, Jens Eisert); DOI 10.1038/s41567-024-02536-7", note: "Opened 29 December 2026. Full text and abstract page (submitted 20 October 2022, v3 of 29 March 2024): the statement that zero-noise extrapolation needs samples exponential in the number of gates in the observable’s light cone; ZNE included in the weak error-mitigation class; Theorem 1 lower bound of order s⁻¹p^(−Ω(nD/s)) copies for local depolarising noise at depth of order log²(n/s) or more." },
  ],
};
