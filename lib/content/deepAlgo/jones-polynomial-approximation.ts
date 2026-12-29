import type { DeepProfile } from "../deepTypes";

export const jonesPolynomialApproximation: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "From a closed braid to a weighted trace: the statement AJL prove",
      body: [
        "Every knot or link can be drawn as the closure of a braid. A braid on n strands is a word in generators σ₁, …, σₙ₋₁, where σᵢ crosses strand i over strand i + 1 and σᵢ⁻¹ is the opposite crossing. The trace closure joins the top of each strand to its own bottom; the plat closure caps strands 1–2, 3–4 and so on at the top and bottom, which needs an even number of strands.",
        "The Kauffman bracket gives the Jones polynomial a linear-algebra form. Each crossing is replaced by A·(identity) + A⁻¹·(cup-cap), the cup-cap picture being the Temperley–Lieb generator Eᵢ, and each closed loop counts d = −A² − A⁻². The braid therefore maps to an element ρ(B) of the Temperley–Lieb algebra. Aharonov, Jones and Landau use the Markov trace tr, the unique trace with tr(1) = 1, tr(XY) = tr(YX) and the Markov property, under which a diagram that closes into a loops has trace d^(a−n). With the crossing convention used on this page, V(t) = (−A³)^(−w)·dⁿ⁻¹·tr(ρ(B)) at t = A⁻⁴, where w is the writhe. AJL write the same identity as V = (−A)^(3w)·dⁿ⁻¹·tr under their convention for which crossing carries A.",
        "Their Theorem 1.1 states: for a braid with n strands and m crossings and an integer k, a quantum algorithm running in time polynomial in n, m and k outputs r with |r − V(e^(2πi/k))| < ε·dⁿ⁻¹ for the trace closure, except with exponentially small probability, where ε is inverse-polynomial in n, k and m. Theorem 1.2 gives the plat closure with error ε·d^(3n/2)/N, N exponentially large. The guarantee is additive: the window does not shrink when V is small.",
        "Before trusting any numbers below, the bracket was checked against the path-model formula for 200 random braids with 2 to 4 strands and 1 to 8 crossings, at k = 5, 6, 7 and 8. The largest disagreement was 4.1 × 10⁻¹⁵.",
      ],
      table: {
        caption: "Small closed braids at k = 5 (t = e^(2πi/5), d = φ ≈ 1.61803). V(t) from a Kauffman-bracket state sum; Tr is the Markov trace of the path-model matrix. QuantumAtlas calculation in NumPy 2.5.3, 29 December 2026.",
        headers: ["Braid", "Closure", "V(t)", "V(e^(2πi/5))", "Markov trace Tr"],
        rows: [
          ["σ₁ on 2 strands", "Unknot", "1", "1", "0.50000 + 0.36327i"],
          ["σ₁³ on 2 strands", "Right-handed trefoil", "t + t³ − t⁴", "−0.80902 + 1.31433i (modulus 1.54336)", "−0.61803 − 0.72654i"],
          ["σ₁σ₂⁻¹σ₁σ₂⁻¹ on 3 strands", "Figure-eight knot", "t⁻² − t⁻¹ + 1 − t + t²", "−1.23607 = 1 − √5", "−0.47214"],
          ["σ₁⁵ on 2 strands", "Cinquefoil (5₁)", "t² + t⁴ − t⁵ + t⁶ − t⁷", "−0.38197", "0.23607"],
        ],
      },
      after: [
        "The unknot row shows why the phase matters: its Markov trace is not 1 but A + A⁻¹/d, and only after multiplying by (−A³)⁻¹·d does V = 1 come out. A sign or convention slip in the writhe factor produces a value of the right modulus and the wrong phase, an easy error to miss on hardware where only noisy estimates are visible.",
      ],
    },
    {
      heading: "The path model for k = 5, written out for three strands",
      body: [
        "AJL’s representation lives on walks along a line graph G_k with vertices 1 to k − 1. A walk of n steps starts at vertex 1, each step goes left (bit 0) or right (bit 1), and the walk may not leave the graph. Set λ_ℓ = sin(πℓ/k), with λ = 0 outside 1 to k − 1. If the walk is at vertex z before step i, the generator Φᵢ acts on steps i and i + 1 only: it sends 00 and 11 to zero, maps 01 to (λ_(z−1)/λ_z)·01 + (√(λ_(z+1)λ_(z−1))/λ_z)·10, and maps 10 to (λ_(z+1)/λ_z)·10 + (√(λ_(z+1)λ_(z−1))/λ_z)·01. Each Φᵢ is Hermitian with eigenvalues 0 and d, so it is d times a projector.",
        "For k = 5 and n = 3 only three walks exist: 101 and 110 end at vertex 2, and 111 ends at vertex 4. The values are λ₁ = λ₄ = 0.58779 and λ₂ = λ₃ = 0.95106. On the basis (101, 110, 111) the generators are Φ₁ = diag(1.61803, 0, 0), since only 101 has the pattern 10 in its first two steps, starting from vertex 1 where λ₀ = 0, and Φ₂ = [[0.61803, 0.78615, 0], [0.78615, 1, 0], [0, 0, 0]], where 0.61803 = λ₁/λ₂, 0.78615 = √(λ₃λ₁)/λ₂ and 1 = λ₃/λ₂.",
        "With A = i·e^(−iπ/10) = 0.30902 + 0.95106i, the crossing matrices follow. ρ(σ₁) = A·1 + A⁻¹·Φ₁ = diag(0.80902 − 0.58779i, 0.30902 + 0.95106i, 0.30902 + 0.95106i). ρ(σ₂) has upper-left block [[0.5 + 0.36327i, 0.24293 − 0.74767i], [0.24293 − 0.74767i, 0.61803]] and entry 0.30902 + 0.95106i for the walk 111; ρ(σ₂⁻¹) is its conjugate transpose. Every crossing matrix has exactly two eigenvalues, A and −A⁻³ = e^(−iπ/5), both of modulus 1, which is why the matrices are unitary at this A.",
        "The number of allowed walks at k = 5 runs 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144 for n = 1 to 11, the Fibonacci numbers, which is why the k = 5 case is called the Fibonacci representation. Shor and Jordan’s DQC1 construction uses this representation with strings of two symbols and golden-ratio weights, and they note it is a special case of the AJL path model.",
      ],
      code: {
        caption: "Path-model evaluation of the figure-eight knot at k = 5. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "k = 5; A = 1j * np.exp(-1j * np.pi / (2 * k)); d = 2 * np.cos(np.pi / k)",
          "lam = lambda l: np.sin(np.pi * l / k)          # lambda_l for vertices l = 1..k-1",
          "# paths of length 3 from vertex 1: 101 (ends at 2), 110 (ends at 2), 111 (ends at 4)",
          "Phi1 = np.diag([lam(2) / lam(1), 0, 0])",
          "c = np.sqrt(lam(3) * lam(1)) / lam(2)",
          "Phi2 = np.array([[lam(1) / lam(2), c, 0], [c, lam(3) / lam(2), 0], [0, 0, 0]])",
          "I = np.eye(3)",
          "s1 = A * I + Phi1 / A                           # rho(sigma_1)",
          "s2inv = I / A + A * Phi2                        # rho(sigma_2 inverse)",
          "B = s2inv @ s1 @ s2inv @ s1                     # word sigma1 sigma2^-1 sigma1 sigma2^-1",
          "w = np.array([lam(2), lam(2), lam(4)])          # Markov weights by end vertex",
          "tr = (w * np.diag(B)).sum() / w.sum()",
          "writhe = 0",
          "V = (-A**3) ** (-writhe) * d**2 * tr",
          "t = np.exp(2j * np.pi / k)",
          "print('unitary:', np.allclose(B.conj().T @ B, I))",
          "print('diag:', np.round(np.diag(B), 5))",
          "print('Markov trace:', np.round(tr, 5))",
          "print('V from path model:', np.round(V, 5))",
          "print('V from t^-2 - t^-1 + 1 - t + t^2:', np.round(t**-2 - t**-1 + 1 - t + t**2, 5))",
        ],
      },
      after: [
        "Output: “unitary: True”; diag [−0.92705 − 0.22451i, −0.92705 + 0.22451i, 1]; Markov trace −0.47214; V from the path model −1.23607 and from the polynomial −1.23607 (NumPy prints the zero imaginary parts as −0j and +0j).",
      ],
    },
    {
      heading: "Tracing the figure-eight knot through sampling and Hadamard tests",
      body: [
        "The trace-closure algorithm never forms the matrix. It draws a walk p with probability λ(end of p)/N, where N = 0.95106 + 0.95106 + 0.58779 = 2.48990, runs a Hadamard test on |p⟩ with the braid circuit as controlled unitary, and records x = +1 for ancilla outcome 0 and −1 for outcome 1. The mean of x is the real part of ⟨p|ρ(B)|p⟩; with S† on the ancilla it is the imaginary part. Averaged over the sampled walks, the mean is Re Tr or Im Tr.",
      ],
      table: {
        caption: "The figure-eight knot (σ₁σ₂⁻¹σ₁σ₂⁻¹, k = 5) traced walk by walk. Exact values from NumPy 2.5.3; measured values from Qiskit 2.6.3 with Qiskit Aer 0.18.4, 20,000 shots per circuit, seed 29, walks encoded on 2 qubits plus 1 ancilla. QuantumAtlas calculation, 29 December 2026.",
        headers: ["Walk", "Sampling probability", "⟨p|ρ(B)|p⟩", "P(0), real test: exact / measured", "P(0), imaginary test: exact / measured"],
        rows: [
          ["101 (ends at 2)", "0.38197", "−0.92705 − 0.22451i", "0.03647 / 0.03850", "0.38774 / 0.38945"],
          ["110 (ends at 2)", "0.38197", "−0.92705 + 0.22451i", "0.03647 / 0.03695", "0.61226 / 0.61100"],
          ["111 (ends at 4)", "0.23607", "1", "1 / 1", "0.5 / 0.50275"],
          ["Weighted total", "1", "Tr = −0.47214", "0.26393 overall", "0.5 overall"],
        ],
      },
      after: [
        "Combining the measured biases with the sampling weights gave Tr ≈ −0.47023 + 0.00164i and V = d²·Tr ≈ −1.2311 + 0.0043i, against the exact −1.23607. Walk 111 is untouched by the braid (both crossings act on it as multiplication by A and A⁻¹), so its real test reads 0 every time; walks 101 and 110 carry all the knot information and their imaginary parts cancel because the figure-eight knot equals its mirror image.",
        "In the actual algorithm each run samples a walk, so the run count is shared. Hoeffding’s inequality for ±1 outcomes gives at most 2 ln(2/δ)/ε² runs per quadrature for error ε on Tr with failure probability δ. The error on V is d² = 2.61803 times larger, so ±0.1 on V needs ε = 0.0382 and 5,057 runs at δ = 0.05; ±0.05 needs 20,228. The normal approximation with this knot’s own variance, 1 − 0.47214² = 0.7771, gives 2,047 runs for ±0.1 at 95% confidence.",
        "A seeded classical simulation of that sampling (seed 20261229) shows the convergence. With 100 runs per quadrature, 34 and 47 outcomes were +1, giving V ≈ −0.838 − 0.157i with worst-case standard error 0.26. With 1,000 runs: 248 and 507, V ≈ −1.319 + 0.037i (standard error 0.083). With 10,000 runs: 2,683 and 5,047, V ≈ −1.213 + 0.025i (0.026). With 100,000 runs: 26,202 and 49,838, V ≈ −1.246 − 0.008i (0.0083). Each estimate lies within about 1.5 standard errors of −1.23607.",
        "The controlled circuit is the expensive part even here. Transpiled by Qiskit 2.6.3 to CNOT and single-qubit gates (optimisation level 1), the 2-qubit braid unitary needed 2 CNOTs and its controlled version 8. The Hadamard test page discusses this overhead and control-free alternatives in general.",
      ],
    },
    {
      heading: "The same knot at other roots of unity",
      body: [
        "Changing k changes d, the weights and the matrices, but for 3 strands the walk space keeps dimension 3 for every k ≥ 5. Evaluating the figure-eight knot across k with the path model reproduces the polynomial at each root and shows how unevenly the signal sits inside the window d².",
      ],
      table: {
        caption: "Figure-eight knot evaluated with the 3-strand path model for k = 5 to 12, checked against t⁻² − t⁻¹ + 1 − t + t² at t = e^(2πi/k). QuantumAtlas calculation in NumPy 2.5.3.",
        headers: ["k", "d = 2cos(π/k)", "V(e^(2πi/k))", "|Tr| = |V|/d²"],
        rows: [
          ["5", "1.61803", "−1.23607", "0.47214"],
          ["6", "1.73205", "−1", "0.33333"],
          ["7", "1.80194", "−0.69202", "0.21313"],
          ["8", "1.84776", "−0.41421", "0.12132"],
          ["9", "1.87939", "−0.18479", "0.05232"],
          ["10", "1.90211", "0", "0"],
          ["11", "1.91899", "0.14832", "0.04028"],
          ["12", "1.93185", "0.26795", "0.07180"],
        ],
      },
      after: [
        "At k = 10 the value is exactly zero: t = e^(iπ/5) makes the five terms sum to 1 + 2cos(2π/5) − 2cos(π/5) = 0. An additive estimate there returns a number near 0 that says nothing beyond “small”. At k = 9 the knot’s normalised trace is 0.052, so resolving it to 10% would already need ε ≈ 0.0052 and about 270,000 runs by Hoeffding (δ = 0.05). The root of unity is part of the problem, not a free parameter to tune for convenience: the hardness theorems are stated for k = 5 and k > 6, and k = 6 lies outside them.",
      ],
    },
    {
      heading: "How the window grows with strands, and what that does to run counts",
      body: [
        "The additive error of the trace-closure algorithm is ε·dⁿ⁻¹. Because d approaches 2 as k grows and is the golden ratio at k = 5, the factor grows exponentially in the number of strands. The walk space grows at about the same rate, which is the point: a classical program that stores the representation needs memory proportional to its dimension, while the quantum algorithm needs only about n + log₂(2k) + 1 qubits.",
      ],
      table: {
        caption: "Dimension of the path-model space (number of allowed walks) and the window factor dⁿ⁻¹, for k = 5, 6 and 8. Counts computed exactly by dynamic programming. QuantumAtlas calculation, 29 December 2026.",
        headers: ["Strands n", "Walks, k = 5", "dⁿ⁻¹, k = 5", "Walks, k = 6", "dⁿ⁻¹, k = 6", "Walks, k = 8", "dⁿ⁻¹, k = 8"],
        rows: [
          ["3", "3", "2.618", "3", "3", "3", "3.414"],
          ["5", "8", "6.854", "9", "9", "10", "11.66"],
          ["10", "89", "76.01", "162", "140.3", "232", "251.1"],
          ["15", "987", "843.0", "2,187", "2,187", "4,616", "5,408"],
          ["20", "10,946", "9,349", "39,366", "34,090", "107,616", "116,500"],
          ["30", "1,346,269", "1.15 × 10⁶", "9,565,938", "8.28 × 10⁶", "49,926,400", "5.40 × 10⁷"],
          ["50", "20,365,011,074", "1.74 × 10¹⁰", "5.65 × 10¹¹", "4.89 × 10¹¹", "1.07 × 10¹³", "1.16 × 10¹³"],
          ["100", "5.73 × 10²⁰", "4.90 × 10²⁰", "4.79 × 10²³", "4.15 × 10²³", "2.31 × 10²⁶", "2.50 × 10²⁶"],
        ],
      },
      after: [
        "The run count to keep a fixed error on V grows with the square of the window. For ±0.1 on V at k = 5 and δ = 0.05, Hoeffding’s bound gives 5,057 runs at n = 3, 34,700 at n = 5, 4.26 million at n = 10, 5.24 × 10⁸ at n = 15, 6.45 × 10¹⁰ at n = 20 and 9.75 × 10¹⁴ at n = 30. So the algorithm’s guarantee is polynomial only because it is stated as a fixed ε on the trace, not a fixed error on V. That is the honest reading of AJL’s theorem, and it is why the result is about complexity classes rather than about computing knot invariants that mathematicians want.",
      ],
    },
    {
      heading: "Random braids: how often the additive answer says anything",
      body: [
        "Kuperberg’s paper asks what the additive window means for typical inputs, and proves that shrinking it in the strong sense of deciding whether |V| is below a or above b is #P-hard. A direct experiment shows the practical side. For each size n, 300 random braid words with 3n crossings (generators and signs uniform) were closed and evaluated at k = 5 with the path model; closures may be knots or links.",
      ],
      table: {
        caption: "Size of |V(e^(2πi/5))| for random braids against the window φⁿ⁻¹. 300 braids per row, seed 1229. QuantumAtlas calculation in NumPy 2.5.3, 29 December 2026.",
        headers: ["n", "Crossings", "Walks", "Median |V|", "Mean |V|", "RMS |Tr|", "Window φⁿ⁻¹", "Share with |V| < 0.1 × window"],
        rows: [
          ["3", "9", "3", "0.954", "1.111", "0.469", "2.618", "3.3%"],
          ["4", "12", "5", "0.954", "1.145", "0.313", "4.236", "5.3%"],
          ["6", "18", "13", "0.954", "1.226", "0.138", "11.09", "53%"],
          ["8", "24", "34", "1.074", "1.380", "0.062", "29.03", "93%"],
          ["10", "30", "89", "1.050", "1.540", "0.028", "76.01", "99%"],
          ["12", "36", "233", "1.348", "1.931", "0.014", "199.0", "100%"],
        ],
      },
      after: [
        "The values of |V| barely move while the window grows by a factor of 76 from n = 3 to n = 12. By n = 12 every sampled braid had |V| below 10% of the window, so an algorithm that always answered 0 would have met a 10% additive guarantee on all of them. This does not make the problem easy: the hardness results concern worst-case braids, built so that the trace encodes a hard quantum computation. It does mean that the cases where the quantum estimate carries information are special, and that a benchmark built from random braids can look good while measuring very little.",
      ],
    },
    {
      heading: "Completeness results: BQP for plats, DQC1 for traces, #P beyond the window",
      body: [
        "Three kinds of theorem surround the algorithm, and news reports often mix them. Upper bounds say a quantum computer can do the task. Completeness results say the task is as hard as anything in a class, so a classical algorithm for it would simulate that whole class. Hardness of stronger approximations says that improving the error, even for a quantum computer, would solve #P-hard counting problems.",
      ],
      table: {
        caption: "Main results on approximating the Jones polynomial, as stated in the opened sources. Years are first arXiv postings, except Kuperberg’s submission year from the journal page.",
        headers: ["Year", "Authors", "Result", "Closure and root of unity"],
        rows: [
          ["2000", "Freedman, Kitaev, Wang", "Quantum computers efficiently simulate topological quantum field theories; these give nothing beyond BQP", "General; implies an additive-approximation algorithm"],
          ["2000", "Freedman, Larsen, Wang", "Chern–Simons model at a fifth root of unity is polynomially equivalent to quantum circuits; Jones representations are dense", "Basis for BQP-hardness at k = 5 and k > 6"],
          ["2005", "Aharonov, Jones, Landau", "Explicit polynomial-time algorithm with additive error ε·dⁿ⁻¹ (trace) or ε·d^(3n/2)/N (plat)", "Any k polynomial in the input; trace and plat"],
          ["2006", "Aharonov, Arad", "BQP-completeness for k polynomial in the input; elementary density proof", "Plat closure"],
          ["2007", "Shor, Jordan", "DQC1-complete", "Trace closure, k = 5"],
          ["2009", "Kuperberg", "Deciding |V| < a versus |V| > b is #P-hard", "Non-lattice principal roots of unity"],
        ],
      },
      after: [
        "The two closures behave differently because of the input state. A plat closure is a single matrix element ⟨α|ρ(B)|α⟩ for the fixed walk α = 1010…10, which needs a pure starting state and captures all of BQP. A trace closure is a weighted sum over every walk, which a maximally mixed register supplies for free; Shor and Jordan show this matches exactly the power of one clean qubit, a class believed to be weaker than BQP but not believed to be in P. Before their paper, AJL had listed the trace-closure complexity as open, and Shor and Jordan note it was known only to lie in BQP.",
        "Kuperberg’s proof combines the universality of the Jones representation with Aaronson’s theorem that PostBQP, quantum computation with postselection, equals PP. A precise enough estimate of |V| could be used to postselect, which would put PP-hard problems within reach, so such estimates are #P-hard. Aharonov and Arad note that the same argument makes multiplicative approximation #P-hard at the roots they cover.",
      ],
    },
    {
      heading: "Runs on NMR and trapped-ion hardware",
      body: [
        "Hardware runs fall into two groups: 2009 nuclear-magnetic-resonance runs that showed the circuits working on two to four spins, and a 2025 trapped-ion run that used the knot invariant as a scalable benchmark. The values below are the authors’ reported values.",
      ],
      table: {
        caption: "Hardware runs of Jones-polynomial algorithms in the sources opened for this page.",
        headers: ["Posted", "Team", "Platform", "Qubits", "What was evaluated", "Reported outcome"],
        rows: [
          ["Sept 2009 (Phys. Rev. A 81, 032319)", "Marx, Fahmy, Kauffman, Lomonaco, Spörl, Pomplun, Schulte-Herbrüggen, Myers, Glaser", "Liquid-state NMR, carbon-13 and hydrogen of chloroform, 750 MHz", "2", "3-strand braids for the trefoil, figure-eight knot and Borromean rings, at t = e^(iθ) for 31 angles from 0 to π/6, Kauffman–Lomonaco representation", "“Excellent correspondence” with theory; no numerical error figures given"],
          ["Sept 2009 (Phys. Rev. Lett. 103, 250501)", "Passante, Moussa, Ryan, Laflamme", "Liquid-state NMR, four carbon-13 nuclei of trans-crotonic acid, 700 MHz", "4", "18 four-strand, three-crossing braids (6 distinct knots) at t = e^(2πi/5) with a DQC1 method", "Distinct knots told apart 91% of the time; 134 of 135 distinct pairs separated"],
          ["Mar 2025", "Laakkonen, Rinaldi, Self, Benedetti, Meichanetzidis, Chertkov, DeCross, Hayes, Neyenhuis (Quantinuum)", "Trapped ions, H2-2", "16", "15-strand, 104-crossing braid whose closure is equivalent to one left-handed and three right-handed trefoils, at t = e^(2πi/5)", "340 two-qubit gates, 4,000 shots per value; relative error 75% (standard deviation 9%) with one mitigation scheme, 43% (14%) with another"],
        ],
      },
      after: [
        "The Passante experiment is the first implementation of a DQC1-complete problem, by its authors’ description. One readout carbon, one carbon purified to a pseudo-pure state and two mixed carbons formed the machine; each controlled crossing was a single 60 ms shaped pulse. The authors normalised against reference pulses because only 60% of the signal survived 180 ms. Their 91% success rate counts how often the measured values separated different knots; they also report 3 cases out of 18 where identical knots were judged distinct.",
        "The Quantinuum team tested error-detection and mitigation built for this problem: discarding shots that leave the Fibonacci subspace, which they report improved estimates by about 25%, and a “conjugate trick” that combines runs of a braid and its mirror to cancel coherent phase errors. They also used a control-free Hadamard-test variant. The one-clean-qubit page on this site describes an earlier 2019 run of three-strand braids on IBM superconducting chips. None of these runs went beyond sizes that a laptop evaluates exactly.",
      ],
    },
    {
      heading: "Classical competitors and the claimed crossover",
      body: [
        "The 2025 Quantinuum paper is the most detailed head-to-head study opened for this page. The authors built four classical baselines: exact tensor-network contraction of the projected braid, a state-vector simulation of the Shor–Jordan circuit with randomised trace estimation, a matrix-product-operator contraction with bond-dimension compression, and a Kauffman-bracket tensor network. They identify the compressed matrix-product-operator method as the strongest, benchmarked on 10,000 braids with 10 to 30 strands.",
        "Their crossover estimates are extrapolations from classical simulation of the quantum method up to 600 crossings, labelled by the authors as estimates. With two-qubit error 10⁻⁴, they write that the matrix-product-operator method on the Frontier supercomputer is likely to be slower than the quantum method once braids reach about 2,800 crossings, where the quantum estimate would carry about 40% relative error; for energy use the crossover is around 2,400 crossings. With two-qubit error 5 × 10⁻⁴ they call an advantage likely not possible. Their conclusion targets about 100 qubits with two-qubit error at most 10⁻⁴.",
        "Quantinuum’s blog post of 25 March 2025 states the company’s claim more strongly: an “exponential quantum advantage” in time to solution at large link sizes, with a crossover needing about 85 qubits and about 8,500 two-qubit gates at 99.99% two-qubit fidelity and 30 ms per circuit layer, against Frontier. It describes its next system, Helios, as having 96 qubits and at least 99.95% two-qubit fidelity; that is a company claim, and 99.95% is short of the 99.99% the crossover assumes.",
        "Two cautions from the paper itself belong next to these numbers. The braids used for the advantage estimate are not generic, and the authors present the crossover for generic braids as an upper bound. And classical memory limits are reached before the classical methods become slower than the quantum one, so better classical algorithms or more memory would move the line.",
      ],
    },
    {
      heading: "Reading claims about quantum knot algorithms",
      body: [
        "Jones-polynomial results appear in press releases and talks about topological computing, benchmarks and quantum advantage. These checks separate what was shown from what was extrapolated.",
      ],
      bullets: [
        "Which closure, and which root of unity? Plat closures at k = 5 are BQP-complete, trace closures at k = 5 only DQC1-complete; k = 6 is outside the hardness theorems.",
        "Is the error stated on V or on the normalised trace? An error of 0.01 on the trace is an error of 8.4 on V for a 15-strand braid at k = 5.",
        "How large is |V| compared with dⁿ⁻¹? For random braids of 12 strands, this page found every |V| below 10% of the window.",
        "Was the knot known in advance? Benchmarks deliberately use links with known invariants; that is good for verification but says nothing about solving an unknown instance.",
        "Is an advantage measured or estimated? So far every crossover figure is an extrapolation with assumed gate errors and assumed classical hardware.",
        "Does the claim say “topological quantum computer”? The algorithm runs on ordinary qubits; the topology belongs to the problem.",
      ],
    },
  ],
  refs: [
    { title: "A Polynomial Quantum Algorithm for Approximating the Jones Polynomial", url: "https://arxiv.org/pdf/quant-ph/0511096", publisher: "D. Aharonov, V. Jones and Z. Landau, arXiv quant-ph/0511096 (Algorithmica 55, 395–421, 2009)", note: "Opened 29 December 2026. Read the full text (v2, 10 April 2006): Theorems 1.1 and 1.2 with the ε·dⁿ⁻¹ and ε·d^(3n/2)/N windows, the path model on G_k with λ_ℓ = sin(πℓ/k) and the Φᵢ formulas, the Markov trace weighting by λ at the endpoint, Lemmas 2.2 and 3.1 relating V to the trace, the Hadamard-test section, the counter register of about log(2k) qubits, the plat start state 1010…10, the BQP-hardness statement credited to Freedman, Larsen and Wang, and the open question on trace closures. Its line giving A has a typographical slip in the exponent; this page uses A = i·e^(−iπ/(2k)), which gives the stated d = 2cos(π/k) and t = e^(2πi/k). Journal volume, pages and the STOC 2006 preliminary version checked on the Springer PDF of the Algorithmica article." },
    { title: "Simulation of topological field theories by quantum computers", url: "https://arxiv.org/abs/quant-ph/0001071", publisher: "M. H. Freedman, A. Kitaev and Z. Wang, arXiv quant-ph/0001071", note: "Opened 29 December 2026. Abstract page: submission on 20 January 2000, v3 of 17 March 2000, DOI 10.1007/s002200200635, and the abstract’s claim that quantum computers efficiently simulate topological quantum field theories, so these define no model beyond BQP." },
    { title: "A modular functor which is universal for quantum computation", url: "https://arxiv.org/abs/quant-ph/0001108", publisher: "M. H. Freedman, M. Larsen and Z. Wang, arXiv quant-ph/0001108", note: "Opened 29 December 2026. Abstract page: submission on 29 January 2000, and the abstract’s statements that the Witten–Chern–Simons modular functor is universal, that the model at a fifth root of unity is polynomially equivalent to the circuit model, and that the key technical result is density of the Jones representation." },
    { title: "The BQP-hardness of approximating the Jones Polynomial", url: "https://arxiv.org/abs/quant-ph/0605181", publisher: "D. Aharonov and I. Arad, arXiv quant-ph/0605181", note: "Opened 29 December 2026. Abstract page: submission on 21 May 2006, v5 of 19 February 2011, DOI 10.1088/1367-2630/13/3/035019; the abstract’s statement that Freedman, Larsen and Wang covered k = 5 and k > 6, the extension to k polynomial in the input, the elementary density proof via the Bridge and Decoupling lemmas, and the #P-hardness of multiplicative approximation via Kuperberg." },
    { title: "Estimating Jones polynomials is a complete problem for one clean qubit", url: "https://arxiv.org/pdf/0707.2831", publisher: "P. W. Shor and S. P. Jordan, arXiv 0707.2831", note: "Opened 29 December 2026. Read the full text: DQC1-completeness for trace closures at t = e^(2πi/5), the Fibonacci representation on strings of two symbols with no two adjacent stars as a special case of the AJL path model, golden-ratio weights in the trace, the error of order |D|ⁿ⁻¹/poly(n, m), and the remark that the trace-closure complexity had been known only to lie in BQP and was posed as open by AJL." },
    { title: "How Hard Is It to Approximate the Jones Polynomial?", url: "https://theoryofcomputing.org/articles/v011a006", publisher: "G. Kuperberg, Theory of Computing 11, article 6, pp. 183–219 (2015)", note: "Opened 29 December 2026. Article page: received 5 August 2009, published 6 June 2015; the abstract’s credit of the additive algorithm to Freedman, Kitaev and Wang (2002) and Aharonov, Jones and Landau, the universality at non-lattice principal roots of unity, the #P-hardness of deciding |V| below a or above b, and the use of PostBQP = PP." },
    { title: "NMR Quantum Calculations of the Jones Polynomial", url: "https://arxiv.org/pdf/0909.1080", publisher: "R. Marx et al., arXiv 0909.1080 (Physical Review A 81, 032319)", note: "Opened 29 December 2026. Read the full text: two-qubit chloroform sample on a 750 MHz spectrometer, the Kauffman–Lomonaco three-strand representation, the trefoil, figure-eight and Borromean braid words, 31 values of θ from 0 to π/6, and the qualitative statement of agreement without numerical error figures. Posting date and DOI from the abstract page." },
    { title: "Experimental approximation of the Jones polynomial with DQC1", url: "https://arxiv.org/pdf/0909.1550", publisher: "G. Passante, O. Moussa, C. A. Ryan and R. Laflamme, arXiv 0909.1550 (Physical Review Letters 103, 250501)", note: "Opened 29 December 2026. Read the full text: four carbon-13 qubits of trans-crotonic acid at 700 MHz, 18 four-strand three-crossing braids and 6 knots at t = e^(2πi/5), 60 ms GRAPE pulses, the 60% signal remaining after 180 ms, the 91% success rate, 134 of 135 pairs and 3 of 18 fatal errors. Posting date and DOI from the abstract page." },
    { title: "End-to-End Quantum Algorithms for the Jones Polynomial", url: "https://arxiv.org/pdf/2503.05625", publisher: "T. Laakkonen et al. (Quantinuum), arXiv 2503.05625", note: "Opened 29 December 2026. Read the full text (version dated 29 July 2026; abstract page shows first posting on 7 March 2025): the H2-2 run with 16 qubits, 340 two-qubit gates and 4,000 shots on a 15-strand, 104-crossing braid, the 75% and 43% relative errors, Fibonacci-subspace error detection and the conjugate trick, 3 versus about 8 two-qubit gates per crossing, the four classical baselines, the crossovers near 2,800 and 2,400 crossings at two-qubit error 10⁻⁴, and the caveats on non-generic braids and memory limits." },
    { title: "Untangling the Mysteries of Knots with Quantum Computers", url: "https://www.quantinuum.com/blog/untangling-the-mysteries-of-knots-with-quantum-computers", publisher: "Quantinuum blog (K. Meichanetzidis), 25 March 2025", note: "Opened 29 December 2026. Company post: the claim of exponential advantage in time to solution at large link sizes, the crossover of about 85 qubits and 8,500 two-qubit gates at 99.99% fidelity and 30 ms per layer against Frontier, the H2 demonstration on a link of about 100 crossings, and the Helios description of 96 qubits and at least 99.95% two-qubit fidelity." },
  ],
};
