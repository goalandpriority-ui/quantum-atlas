import type { DeepProfile } from "../deepTypes";

export const quantumBoltzmannMachine: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What Amin and colleagues defined in 2016, and what their ten-qubit runs showed",
      body: [
        "The 2016 paper by Amin, Andriyash, Rolfe, Kulchytskyy and Melko (arXiv 1601.02036) writes the model Hamiltonian as H = −Σₐ Γₐ σₐˣ − Σₐ bₐ σₐᶻ − Σₐᵦ wₐᵦ σₐᶻσᵦᶻ, with the thermal state ρ = e^{−H}/Z and Z = Tr e^{−H}. The temperature is absorbed into the weights, so there is no separate β. The probability of a visible configuration v is P_v = Tr[Λ_v ρ], where Λ_v = |v⟩⟨v| ⊗ I projects the visible qubits onto v and leaves any hidden qubits untouched. Training minimises the negative log-likelihood L = −Σ_v P_v^data log P_v.",
        "The paper’s central technical point is that the gradient of L splits into two parts. The part coming from log Z is a plain thermal average, −⟨∂_θ H⟩, which a sampler can estimate. The part coming from the numerator Tr[Λ_v e^{−H}] involves e^{−H} differentiated along a direction that does not commute with H, and the authors show it cannot be estimated by sampling in the σᶻ basis. Exact training is therefore possible only where the whole matrix can be handled, which limits it to small systems.",
        "Their numerical tests use exact diagonalisation and the BFGS optimiser on data from a Bernoulli mixture with M = 8 modes and p = 0.9. For a fully visible model with N = 10 qubits the authors report a classical Boltzmann machine reaching KL ≈ 0.62, and a QBM that starts at Γ = 0.1, moves to Γ ≈ 2.5 and reaches KL ≈ 0.42. A bound-trained model with Γ fixed at 2 comes close to the QBM but not all the way. With 8 visible and 2 hidden units the QBM again beats the classical model. In an 11-qubit supervised test (8 inputs, 3 label qubits) the joint fit improves, but the authors find that clamping inputs to read off conditional probabilities fails badly as Γ grows. These are the authors’ reported values, read from the full text.",
      ],
      after: [
        "The page’s own example below repeats the structure of this comparison at three qubits, where every number can be checked by hand-sized matrices, and adds the cost of the thermal states that the 2016 runs computed exactly.",
      ],
    },
    {
      heading: "The exact gradient, the Golden–Thompson bound and the frozen transverse field",
      body: [
        "For a fully visible model, P_v = ⟨v|e^{−H}|v⟩/Z. Differentiating, ∂_θ log P_v = ⟨v|∂_θ e^{−H}|v⟩/⟨v|e^{−H}|v⟩ + ⟨∂_θ H⟩_ρ. The derivative of the matrix exponential is the Duhamel integral ∂_θ e^{−H} = −∫₀¹ e^{−sH} (∂_θ H) e^{−(1−s)H} ds. If ∂_θ H commuted with H the integral would collapse to −(∂_θ H) e^{−H}, and the first term would be a classical average over v. It does not commute when ∂_θ H is a Z term and H contains X terms, and the integral then mixes amplitudes between v and its neighbours.",
        "For this page the integral was computed exactly in the eigenbasis of H: if H = Σ Eᵢ|i⟩⟨i|, the derivative has matrix elements ⟨i|∂_θ H|j⟩ times the divided difference (e^{−Eᵢ} − e^{−Eⱼ})/(Eᵢ − Eⱼ), with −e^{−Eᵢ} on the diagonal. A central finite-difference check at a random parameter point agreed with this formula to 8 × 10⁻¹⁰.",
        "The bound avoids the integral. The Golden–Thompson inequality, Tr[e^A e^B] ≥ Tr[e^{A+B}] for Hermitian A and B, gives P_v ≥ Tr[e^{−H_v}]/Z with the clamped Hamiltonian H_v = H − ln Λ_v. Clamping a visible qubit to its data value is equivalent to setting its σᶻ to ±1 and removing its σˣ term. The loss L is then bounded above by L̃, and the gradient of L̃ is (clamped average of ∂_θ H) − (free average of ∂_θ H): a difference of two quantities a sampler can estimate, exactly like a classical Boltzmann machine.",
        "The transverse field is the casualty. In the clamped state the visible σˣ average is zero, while in the free thermal state it is positive, so the bound gradient always lowers Γ for visible qubits. Amin and colleagues call this an artifact of minimising the bound and fix Γ by hand instead. In a fully visible model every qubit is visible, so the bound can only train the six Z weights of this page’s example.",
      ],
      bullets: [
        "Exact log-likelihood: trains Γ, b and w; needs the Duhamel integral, which is not measurable in the bit-string basis.",
        "Golden–Thompson bound (bQBM): trains b and w from measurable averages; Γ must be fixed.",
        "Quantum relative entropy S(ρ_data‖ρ_model), Kieferová and Wiebe: gradient Tr[ρ_data ∂_θ H] − Tr[ρ_model ∂_θ H], exact and measurable, but designed for quantum data.",
      ],
      after: [
        "The third route needs care with classical data. Loading the three-bit data of the next section as the diagonal state diag(q) and minimising S(diag(q)‖e^{−H}/Z) over all nine weights, this page’s computation returned Γ = 0 and the classical weights b = 0.4077, w = −0.4077, with KL 0.1078. The reason is that Tr[diag(q) X] = 0, so the optimum must also have zero transverse magnetisation, which the model reaches only at Γ = 0. Relative entropy is the right loss for tomography and quantum data, and it switches the quantum terms off for classical data.",
      ],
    },
    {
      heading: "Three bits that a pairwise model cannot fit: data and fitted distributions",
      body: [
        "The data distribution was chosen for this page as a noisy one-hot code: each of 001, 010 and 100 has probability 0.25, and each of the five other strings 0.05. It is symmetric under relabelling the bits, which keeps the fitted weights equal across qubits and easy to read. With Z = +1 for bit 0 its first and second moments are modest, ⟨Zₐ⟩ = 0.2 and ⟨ZₐZᵦ⟩ = −0.2, but its third moment is large, ⟨Z₁Z₂Z₃⟩ = −0.6, because every high-probability string has an odd number of 1s.",
        "A fully visible pairwise Boltzmann machine on three bits is an exponential family with six statistics, so maximum likelihood matches the first and second moments exactly and leaves the third to fall where it may. Its unique optimum is bₐ = 0.4077 and wₐᵦ = −0.4077, giving ⟨Z₁Z₂Z₃⟩ = −0.264 and KL = 0.1078 nats. The quantum model was fitted from twelve random starts with L-BFGS and the exact gradient; all symmetric optima found give Γ = 1.484, b = 1.228, w = −1.630 and KL = 0.0847. The table uses the parameters reached by gradient descent after 5,000 steps for the QBM column, and Γ fixed at 1.5 for the bound column.",
      ],
      table: {
        caption: "Fitted probabilities for the three-bit data, computed on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1 (exact diagonalisation). QBM: exact-gradient descent, 5,000 steps of size 0.1 (Γ = 1.237, b = 0.995, w = −1.273). bQBM: bound gradient with Γ fixed at 1.5, 5,000 steps.",
        headers: ["String", "Data", "Classical BM", "QBM", "bQBM (Γ = 1.5)"],
        rows: [
          ["000", "0.050", "0.092", "0.075", "0.089"],
          ["001", "0.250", "0.208", "0.225", "0.211"],
          ["010", "0.250", "0.208", "0.225", "0.211"],
          ["011", "0.050", "0.092", "0.081", "0.089"],
          ["100", "0.250", "0.208", "0.225", "0.211"],
          ["101", "0.050", "0.092", "0.081", "0.089"],
          ["110", "0.050", "0.092", "0.081", "0.089"],
          ["111", "0.050", "0.008", "0.007", "0.011"],
          ["KL to data (nats)", "0", "0.1078", "0.0853", "0.0894"],
        ],
      },
      code: {
        caption: "Run on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: classical BM KL = 0.1078; quantum BM KL = 0.0847, Gamma = [1.48 1.48 1.48].",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "from scipy.optimize import minimize",
          "X = np.array([[0., 1], [1, 0]]); Z = np.diag([1., -1]); I = np.eye(2)",
          "def on(P, k):  # Pauli P on qubit k of 3",
          "    return np.kron(np.kron(P if k == 0 else I, P if k == 1 else I), P if k == 2 else I)",
          "terms = ([on(X, k) for k in range(3)] + [on(Z, k) for k in range(3)]",
          "         + [on(Z, a) @ on(Z, b) for a, b in [(0, 1), (0, 2), (1, 2)]])",
          "q = np.array([0.05, 0.25, 0.25, 0.05, 0.25, 0.05, 0.05, 0.05])  # P(000..111)",
          "def kl(theta):",
          "    rho = expm(sum(c * T for c, T in zip(theta, terms)))  # e^(-H), H = -sum c T",
          "    p = np.diag(rho) / np.trace(rho)",
          "    return np.sum(q * np.log(q / p))",
          "bm = minimize(lambda x: kl(np.r_[0, 0, 0, x]), np.zeros(6), method=\"BFGS\")",
          "qbm = minimize(kl, np.r_[np.ones(3), np.zeros(6)], method=\"BFGS\")",
          "print(\"classical BM  KL =\", round(bm.fun, 4))",
          "print(\"quantum BM    KL =\", round(qbm.fun, 4), \" Gamma =\", np.round(qbm.x[:3], 2))",
        ],
      },
      after: [
        "The quantum model gains mostly on the one-hot strings, 0.225 against 0.208, and on 000, which it pushes down from 0.092 towards the data’s 0.05. Neither model gets 111 right: the data give it 0.05, and both put it below 0.011. Its third moment rises from −0.264 (classical) to −0.365 (QBM after 5,000 steps), still far from −0.6. A classical model with one extra weight, a Z₁Z₂Z₃ coupling, would fit all eight probabilities exactly, since seven weights describe any positive distribution on three bits.",
      ],
    },
    {
      heading: "KL divergence against training steps, quantum and classical",
      body: [
        "All four runs below use plain gradient descent with step size 0.1, exact model averages (no sampling noise) and the same start, b = w = 0. The classical run has Γ = 0 throughout. The exact QBM run starts at Γ = 0.1, the starting value Amin and colleagues used, and updates all nine weights with the exact gradient. The two bound runs keep Γ fixed and update the six Z weights with the Golden–Thompson gradient.",
      ],
      table: {
        caption: "KL divergence (nats) to the three-bit data against gradient-descent steps, step size 0.1, computed on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. The last column gives the transverse field of the exact QBM run.",
        headers: ["Steps", "Classical BM", "QBM, exact gradient", "bQBM, Γ = 1.0", "bQBM, Γ = 1.5", "QBM Γ"],
        rows: [
          ["0", "0.2908", "0.2908", "0.2908", "0.2908", "0.100"],
          ["10", "0.1715", "0.1721", "0.1966", "0.2145", "0.098"],
          ["25", "0.1294", "0.1297", "0.1490", "0.1682", "0.094"],
          ["50", "0.1130", "0.1130", "0.1204", "0.1356", "0.090"],
          ["100", "0.1083", "0.1080", "0.1025", "0.1109", "0.091"],
          ["250", "0.1078", "0.1074", "0.0933", "0.0939", "0.119"],
          ["500", "0.1078", "0.1066", "0.0921", "0.0900", "0.198"],
          ["1,000", "0.1078", "0.1010", "0.0921", "0.0894", "0.472"],
          ["2,000", "0.1078", "0.0894", "0.0921", "0.0894", "0.912"],
          ["5,000", "0.1078", "0.0853", "0.0921", "0.0894", "1.237"],
        ],
      },
      after: [
        "Three things stand out. First, at step 0 every model gives the uniform distribution exactly (with b = w = 0 the diagonal of e^{Γ ΣX} is the same for every bit string), so all start at KL = ln 8 − 1.7887 = 0.2908. Second, the classical model converges in about 250 steps, because its loss is convex. Third, the exact QBM spends its first 100 steps behaving like the classical model, with Γ even shrinking from 0.100 to 0.090, before the Z weights grow large enough for the transverse field to pay off. Started at Γ = 0.1 it needs about 2,000 steps to pass the bound runs, and 5,000 steps leave it at 0.0853, still above its optimum of 0.0847.",
        "The bound runs are fast and stop short. With Γ fixed at 1.5 the bound rule settles at 0.0894, while the best KL achievable at that Γ is 0.0847: the bound’s minimum is not the likelihood’s. The same gap appears at every fixed Γ tried, as the next section shows.",
      ],
    },
    {
      heading: "How much the transverse field buys, and what the trained state looks like",
      body: [
        "To separate the choice of Γ from the training rule, Γ was fixed at six values. For each, the best possible KL was found by optimising the six Z weights with the exact gradient, and the bound rule was run for 5,000 steps from b = w = 0.",
      ],
      table: {
        caption: "Fixed transverse field: best achievable KL against the KL reached by the bound rule, three-bit data, computed on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1.",
        headers: ["Γ (all qubits)", "Best KL at this Γ", "bQBM KL after 5,000 steps", "bQBM weights b, w"],
        rows: [
          ["0 (classical)", "0.1078", "0.1078", "0.408, −0.408"],
          ["0.5", "0.1000", "0.1012", "0.471, −0.498"],
          ["1.0", "0.0875", "0.0921", "0.666, −0.792"],
          ["1.5", "0.0847", "0.0894", "0.977, −1.270"],
          ["2.0", "0.0857", "0.0901", "1.349, −1.834"],
          ["2.5", "0.0869", "0.0910", "1.735, −2.409"],
        ],
      },
      after: [
        "The best achievable KL falls steeply up to Γ ≈ 1.5 and then rises slowly; the free optimum at Γ = 1.484 sits at the bottom. The bound rule recovers 77 to 85 percent of the improvement over the classical model that is available at each fixed Γ from 0.5 to 2.5, by this page’s arithmetic: at Γ = 1.5 it gains 0.0184 of the 0.0231 available. That is the practical case for bQBM: a cheap rule that gets most of the benefit if Γ is set sensibly.",
        "The trained QBM state (the 5,000-step parameters) is far from classical. Its purity Tr ρ² is 0.571, the transverse magnetisation ⟨X₁⟩ is 0.708, and the largest off-diagonal element of ρ in the bit-string basis is 0.124. After shifting the ground energy to zero, the spectrum is 0, 1.788 (twice), 4.560, 4.964 (twice), 7.022 and 12.105, so the ground state alone carries 73.5 percent of the weight. A learned QBM, in other words, is a low-temperature state of a strongly transverse Hamiltonian, which is exactly the regime in which thermal-state preparation becomes slow on real hardware.",
      ],
    },
    {
      heading: "The cost of the Gibbs states this example quietly assumed",
      body: [
        "Every number above came from exact matrices. On a quantum device the model averages would be estimated by preparing the Gibbs state and measuring it, and the bound gradient needs only the computational basis, so all three ⟨Zₐ⟩ and all three ⟨ZₐZᵦ⟩ come from the same shots. At the trained model each of these ±1 variables has variance about 0.95 (means 0.213 and −0.224), so a standard error of 0.01 per average needs about 9,500 shots, and each shot needs a fresh Gibbs state. The exact-gradient run would need more, because its positive phase is not a measurable average at all.",
      ],
      table: {
        caption: "Resource figures for training the three-qubit example on a device. Rows 1–4 computed for this page on 24 December 2026 with Python 3.13 and NumPy 2.5.3; rows 5–6 apply the cited papers’ formulas with constants dropped, as illustrations of scaling.",
        headers: ["Quantity", "Value", "Basis"],
        rows: [
          ["Gibbs preparations per bQBM step, standard error 0.01", "≈ 9,500", "Variance 0.955 per Z term at the trained model"],
          ["Gibbs preparations for 5,000 bQBM steps", "≈ 4.8 × 10⁷", "9,547 × 5,000"],
          ["Weights in the model (M)", "9 (6 trained by the bound)", "3 Γ, 3 b, 3 w"],
          ["Qubits for a purified Gibbs state", "6", "2n, as in Zoufal, Lucchi and Woerner"],
          ["Relative-entropy gradient queries per epoch, ε = 0.01", "order 8.1 × 10⁵", "O(M²/ε²), Kieferová and Wiebe, Theorem 1"],
          ["√(D/Z) for the trained H shifted to ground energy 0", "2.43", "Dimension D = 8, shifted Z = 1.360"],
        ],
      },
      after: [
        "The last row matters because Kieferová and Wiebe quote a Gibbs-preparation cost that grows as √(N/Z), from work of Chowdhury and Somma, where N is the dimension. For three qubits the factor is tiny, but N doubles with each qubit and a low-temperature model keeps Z small, so the factor grows roughly as 2^{n/2} unless the method exploits structure. Poulin and Wocjan’s 2009 general bound, D^α with α < 1/2 set by the free-energy density, tells the same story. For these general-purpose routes, the cost of the thermal states, not the number of training steps, is what decides whether a QBM is cheaper than a classical model.",
        "Exact simulation scales worse still. A dense real matrix of size 2ⁿ × 2ⁿ takes 512 bytes at n = 3, about 8.4 MB at n = 10 (the size of the 2016 runs), about 8.8 TB at n = 20 and about 9.2 × 10¹⁸ bytes at n = 30. The model’s weight count grows only as 2n + n(n − 1)/2, from 9 to 65, 230 and 495 over the same sizes, which is why a QBM is cheap to describe and expensive to evaluate.",
      ],
    },
    {
      heading: "Quantum samplers for classical Boltzmann machines: the 2014 proposal",
      body: [
        "Wiebe, Kapoor and Svore’s “Quantum Deep Learning” attacks a different problem: training an ordinary classical Boltzmann machine, including deep restricted ones, faster or more accurately than contrastive divergence (CD-k, which runs k steps of a Gibbs chain from each data point instead of reaching equilibrium). Their two methods, called GEQS and GEQAE in the full paper, prepare a coherent version of the Gibbs distribution by starting from a classically computed mean-field distribution Q and accepting each configuration with a probability set by the true energy. If the true weights are at most κ times the mean-field ones, the success probability is at least 1/κ, and amplitude amplification improves that quadratically.",
      ],
      table: {
        caption: "Training costs as listed in Wiebe, Kapoor and Svore’s Table I (authors’ expressions, full text arXiv 1412.3489v2). N_train training vectors, n_v and n_h visible and hidden units, ℓ layers, E edges, k CD steps, κ the mean-field ratio bound.",
        headers: ["Method", "Cost (Õ hides log factors)", "Exact gradient?"],
        rows: [
          ["Exact maximum likelihood (classical)", "N_train · 2^(n_v + n_h)", "Yes"],
          ["Contrastive divergence CD-k (classical)", "N_train · ℓ · E · k", "No, approximate"],
          ["GEQS (quantum sampling)", "N_train · E · (√κ + max √κₓ)", "Yes, if κ is known"],
          ["GEQAE (quantum amplitude estimation)", "√N_train · E² · (√κ + max √κₓ) operations", "Yes, if κ is known; preferred over GEQS when √N_train ≫ E, per the authors"],
        ],
      },
      after: [
        "The advantage over CD holds only if κ stays roughly constant as the model grows. In the authors’ classical simulations, limited to at most 20 units, doubling the visible layer did not substantially raise κ on their synthetic data, and κ < 10 sufficed for random RBMs; they also note that mean-field approximations are worse for densely connected graphs. Their Table II reports maximum-likelihood training improving the objective over CD by 1.80 to 13.40 percent in most configurations, with some negative rows. These are the authors’ simulated results; no hardware run is reported.",
      ],
    },
    {
      heading: "Hardware runs from 2015 to 2020, as the authors report them",
      body: [
        "Three published studies used real quantum hardware in Boltzmann-machine training. None trained a transverse-field QBM end to end on a device. The two annealer studies used the machine as a fast sampler for the negative phase of classical restricted Boltzmann machine training; the IBM study prepared small Gibbs states on a gate-model device and did the training in simulation.",
      ],
      table: {
        caption: "Hardware studies, with the authors’ reported values. Year is the arXiv posting year (from the identifier).",
        headers: ["Study", "Device", "Model and data", "What was reported"],
        rows: [
          ["Adachi and Henderson, Lockheed Martin (arXiv 1510.06356, 2015)", "D-Wave Vesuvius, 512 qubits with 8 faulty (D-Wave Two)", "Deep belief network 32/32/32/10 on coarse-grained MNIST (32 superpixels); 400 samples per iteration over 4 gauges", "Quantum-sampled training needed fewer pre-training and backpropagation iterations than CD on this dataset; effective β fitted empirically (2 for the 32 × 32 RBMs); authors call the results purely empirical"],
          ["Dixit, Selvarajan, Alam, Humble and Kais, Purdue and Oak Ridge (arXiv 2005.03247, 2020)", "D-Wave 2000Q, including a lower-noise version", "RBM with 64 visible and 64 hidden units on 8 × 8 bars and stripes, 300 training and 200 test records", "Classification similar to CD-1; CD-1 better at reconstruction and log-likelihood; scale parameter S = 4 chosen by trial and error"],
          ["Zoufal, Lucchi and Woerner, IBM (arXiv 2006.06004, 2020)", "ibmq_johannesburg, 20 qubits", "Variational Gibbs states for H₁ = Z (1 system qubit) and a 2-qubit H₂ with ZZ, Z and X terms, using ancillas", "Fidelities over 0.99 and 0.96 by tomography after 10 time steps with readout mitigation; QBM training itself simulated"],
        ],
      },
      after: [
        "Two caveats run through all three. The effective temperature or scale was fitted rather than measured, so the samples were tuned to look thermal. And each study used a single dataset of at most 64 variables. Adachi and Henderson state that a cleverly designed classical algorithm might reproduce their behaviour; Dixit and colleagues attribute the weaker log-likelihood partly to the limited ranges of h and J and to temperature varying with the instance. Amin and colleagues, writing from D-Wave in 2016, cite a 16-qubit demonstration of controlled freeze-out sampling and say that minor hardware changes could allow true Boltzmann sampling; that is a statement of possibility by the company’s researchers, not a reported QBM training run.",
        "The IBM fraud-detection result, an F1 score of 0.36 for the variational QBM against 0.32 for AdaBoost on 250 synthetic test transactions, was obtained with exact Gibbs states in simulation, and the variational preparation was applied only to the trained parameters afterwards, as the full paper states.",
      ],
    },
    {
      heading: "Later theory: learnability, natural gradients and the open questions",
      body: [
        "Coopmans and Benedetti (arXiv 2306.14969, DOI 10.1038/s42005-024-01763-x) define QBM learning operationally, as matching the model’s expectation values to the target’s, and use relative entropy as the loss. They prove that stochastic gradient descent reaches a solution with at most a polynomial number of Gibbs-state preparations, that this loss has no barren plateaus, and that pre-training a subset of parameters (with mean-field, Gaussian fermionic or geometrically local models) can only lower the bound. The result is about how many thermal states are needed, not about how hard each one is to make, and, as this page’s diagonal-data computation shows, relative entropy on classical data does not use the quantum terms.",
        "Patel and Wilde (arXiv 2410.24058, 2024) work out the Fisher–Bures and Kubo–Mori information matrices of parameterised thermal states, give quantum circuits combining classical sampling, Hamiltonian simulation and the Hadamard test to estimate them, and use them for natural-gradient training. In this page’s example plain gradient descent spent its first hundred steps with a shrinking Γ; curvature-aware updates are one proposed answer to that kind of slow start, though no comparison was run here.",
      ],
      bullets: [
        "Is there a family of classical datasets where a QBM of polynomial size beats every classical model of comparable size, and can it be trained in polynomial time? Neither part is settled.",
        "Can Gibbs states of the low-temperature, strongly transverse Hamiltonians that training produces be prepared efficiently and certified? The trained three-qubit state above already has 73.5 percent of its weight on the ground state.",
        "How should Γ be trained at scale, given that the bound freezes it and the exact gradient is not measurable?",
        "Do hidden qubits help, given Kieferová and Wiebe’s report that adding hidden units did not substantially improve their quantum objective, while it helped classical models?",
      ],
      after: [
        "When a news item reports a quantum Boltzmann machine result, four questions sort it quickly. Was the Gibbs state prepared on hardware, or computed exactly in simulation? Was the device used to train a quantum model, or to sample for a classical one? Was the classical baseline the same size and form, or the best classical model available? And was the effective temperature measured or fitted? For every study on this page at least one answer is simulated, classical-sampling, equal-size or fitted.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Boltzmann Machine (Amin, Andriyash, Rolfe, Kulchytskyy, Melko)",
      url: "https://arxiv.org/pdf/1601.02036",
      publisher: "arXiv 1601.02036 (Physical Review X, DOI 10.1103/PhysRevX.8.021050)",
      note: "Opened 24 December 2026. Full text: the transverse-field Hamiltonian (Eq. 16), P_v = Tr[Λ_v ρ], the non-measurable gradient term, the Golden–Thompson bound and clamped Hamiltonian, why Γ goes to zero under the bound, the 10-qubit results (BM KL ≈ 0.62, QBM ≈ 0.42 with Γ ≈ 2.5), the 8+2 and 11-qubit tests, and the D-Wave discussion. Abstract page checked for authors, January 2016 date and DOI.",
    },
    {
      title: "Tomography and Generative Data Modeling via Quantum Boltzmann Training (Kieferová, Wiebe)",
      url: "https://arxiv.org/pdf/1612.05204",
      publisher: "arXiv 1612.05204 (Physical Review A, DOI 10.1103/PhysRevA.96.062327)",
      note: "Opened 24 December 2026. Full text: the relative-entropy objective and its gradient (Eqs. 13–14), the Golden–Thompson POVM objective, Theorem 1’s O(N_epoch M²/ε²) query count, the √(N/Z) Gibbs-preparation cost quoted from Chowdhury and Somma, and the numerical tests with 4 to 6 visible units and 2- to 4-qubit tomography.",
    },
    {
      title: "Quantum Deep Learning (Wiebe, Kapoor, Svore)",
      url: "https://arxiv.org/pdf/1412.3489",
      publisher: "arXiv 1412.3489v2",
      note: "Opened 24 December 2026. Full text: the mean-field-based Gibbs preparation, the κ bound and the κ ≈ 1000 remark, Table I costs for exact ML, CD-k, GEQS and GEQAE, the NP ⊆ BQP caveat, simulations limited to 20 units, and Table II improvements of 1.80 to 13.40 percent in most rows.",
    },
    {
      title: "On the Sample Complexity of Quantum Boltzmann Machine Learning (Coopmans, Benedetti)",
      url: "https://arxiv.org/abs/2306.14969",
      publisher: "arXiv 2306.14969v4 (DOI 10.1038/s42005-024-01763-x)",
      note: "Opened 24 December 2026. Abstract page: operational definition of QBM learning, relative-entropy loss without barren plateaus, polynomial number of Gibbs-state preparations for stochastic gradient descent, pre-training strategies; submitted June 2023, v4 December 2024.",
    },
    {
      title: "Variational Quantum Boltzmann Machines (Zoufal, Lucchi, Woerner)",
      url: "https://arxiv.org/pdf/2006.06004",
      publisher: "arXiv 2006.06004 (DOI 10.1007/s42484-020-00033-7)",
      note: "Opened 24 December 2026. Full text: VarQITE Gibbs preparation on 2n qubits, the ibmq_johannesburg runs with fidelities over 0.99 and 0.96, the Bell-state generative task, and the fraud-detection table (VarQBM F1 0.36, AdaBoost 0.32) obtained with exact Gibbs states in simulation.",
    },
    {
      title: "Application of Quantum Annealing to Training of Deep Neural Networks (Adachi, Henderson)",
      url: "https://arxiv.org/pdf/1510.06356.pdf",
      publisher: "arXiv 1510.06356 (Lockheed Martin)",
      note: "Opened 24 December 2026. Full text: D-Wave Vesuvius 512-qubit chip with 8 faulty qubits, the 32/32/32/10 network on coarse-grained MNIST, 4 gauges × 100 samples, empirical β_eff of 2 and 3, the fewer-iterations finding and the authors’ caveats.",
    },
    {
      title: "Training and Classification using a Restricted Boltzmann Machine on the D-Wave 2000Q (Dixit, Selvarajan, Alam, Humble, Kais)",
      url: "https://arxiv.org/pdf/2005.03247",
      publisher: "arXiv 2005.03247 (Purdue University and Oak Ridge National Laboratory)",
      note: "Opened 24 December 2026. Full text: 64 × 64 RBM on 8 × 8 bars and stripes with 300 training and 200 test records, scale parameter S = 4 by trial and error, classification similar to CD-1, CD-1 better on reconstruction and log-likelihood.",
    },
    {
      title: "Sampling from the thermal quantum Gibbs state and evaluating partition functions with a quantum computer (Poulin, Wocjan)",
      url: "https://arxiv.org/abs/0905.2199",
      publisher: "arXiv 0905.2199 (DOI 10.1103/PhysRevLett.103.220502)",
      note: "Opened 24 December 2026. Abstract page: universal upper bound D^α on thermalisation time with α < 1/2 proportional to the free-energy density, and partition-function estimation cost; submitted May 2009.",
    },
    {
      title: "Natural gradient and parameter estimation for quantum Boltzmann machines (Patel, Wilde)",
      url: "https://arxiv.org/abs/2410.24058v2",
      publisher: "arXiv 2410.24058v2 (DOI 10.1103/j8nb-by4l)",
      note: "Opened 24 December 2026. Abstract page: Fisher–Bures and Kubo–Mori information matrices for parameterised thermal states, estimation circuits using classical sampling, Hamiltonian simulation and the Hadamard test, natural-gradient QBM learning; submitted October 2024, v2 November 2025.",
    },
  ],
};
