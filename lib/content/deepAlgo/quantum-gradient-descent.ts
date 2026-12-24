import type { DeepProfile } from "../deepTypes";

export const quantumGradientDescent: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "Three oracle models, and what one gradient query means in each",
      body: [
        "Every statement about the cost of quantum gradient estimation is a statement about a particular oracle, so the models have to be fixed first. In the binary model, used by Jordan, the black box takes a register holding x and adds f(x), written as a fixed-point number with a stated number of bits, into an output register. In the phase model, the box multiplies the basis state |x⟩ by exp(i S f(x)) for a chosen scale S. In the probability model, the box prepares a state in which some measurement outcome has probability p(x); this is the model that fits variational algorithms, because an energy or cost expectation value can be turned into such a probability.",
        "Gilyén, Arunachalam and Wiebe show that the last two models are close to interchangeable. Their Theorem 14 builds a phase oracle of precision ε from O(log(1/ε)) uses of the probability oracle and its inverse, with O(log log(1/ε)) extra qubits, and their Lemma 16 goes the other way with O(log(1/ε)/δ) calls when p stays inside [δ, 1 − δ]. A phase oracle at a large scale S, however, is not free: if the box only supplies probabilities, producing exp(i S p(x)) costs roughly S applications, which is where the hidden cost of Jordan’s single query appears.",
        "The classical comparison changes with the model too. With an exact binary box, d + 1 evaluations give a forward-difference gradient, and Jordan states this as the classical minimum. With a box that returns only random samples whose mean is f, each of d components needs about 1/ε² samples, giving about d/ε² in total, the classical entry in Gilyén, Arunachalam and Wiebe’s Table 2. A semi-classical strategy that runs quantum amplitude estimation on each coordinate separately needs about d/ε. The quantum results below should be read against the baseline that matches the model.",
      ],
      bullets: [
        "Binary oracle: |x⟩|y⟩ → |x⟩|y + f(x)⟩ with f to b bits; Jordan’s model.",
        "Phase oracle: |x⟩ → exp(i S f(x)) |x⟩; the model of the lower bound.",
        "Probability oracle: prepares a state with outcome probability p(x); the model for VQE, QAOA and other measured objectives.",
      ],
    },
    {
      heading: "Jordan’s construction, register by register",
      body: [
        "Jordan’s full text uses d input registers of n qubits (N = 2ⁿ labels each) and one output register of n₀ qubits. A Hadamard on every input qubit gives the uniform superposition over labels δᵢ ∈ {0, …, N − 1}. The output register is set to 1 and given an inverse QFT, which makes it an eigenstate of addition modulo 2^n₀; adding any integer into it then multiplies the whole state by a phase instead of changing the register. This is the phase-kickback trick, and it converts his binary oracle into a phase oracle with one call.",
        "The black box is called once on the input registers, at the grid point with coordinates x = (l/N)(δ − N/2) measured from the point of interest, and with its output scaled by N/(m l). Here l is the side of the box and m is a known bound on the size of the gradient components. Because f is approximately f(0) + x · ∇f on the box, the phase on |δ⟩ is a constant plus 2π Σᵢ δᵢ (∂f/∂xᵢ)/m. The constant is a global phase; the rest factorises into d single-register plane waves. A Fourier transform on each register followed by measurement returns integers kᵢ ≈ N(∂f/∂xᵢ)/m, so each component is m kᵢ/N. Negative components come out as N − |kᵢ|, which is unambiguous when the bound m is respected.",
        "Jordan counts precision carefully. Classically, n bits of gradient precision need f to about log₂[(max f − min f)/(m l 2ⁿ)] bits (his Eq. 1). Quantumly, if each phase is off by at most θ, the success probability is at least cos²θ, and his Eq. 2 gives the output-register size; for θ = π/8 he cites a success probability of about 85% and about four extra bits. We checked cos²(π/8) = 0.854. The difference from the classical bit count is an additive constant that depends on θ and l, which he argues becomes negligible as n grows.",
        "The only approximation in the basic algorithm is the first-order Taylor expansion. Jordan’s stationary-phase analysis gives an uncertainty in component i of roughly l/(2√3) times the root-sum-square of the second partial derivatives in row i of the Hessian, independent of N. He also discusses recursion for higher derivatives and finds that the query count for an nth partial derivative grows like 2ⁿ, the same as classically, so the advantage is specific to first derivatives. Gilyén, Arunachalam and Wiebe later pointed out that the paper does not show how to deal with non-negligible third- and higher-order terms, which is the gap their algorithm closes.",
      ],
    },
    {
      heading: "Trace of the three-variable example: grid width, curvature and resolution",
      body: [
        "The core section’s example uses f(x) = x₁² − x₂² + ½x₃² + x₁x₂ at x₀ = (0.5, −0.25, −1.5), with exact gradient (0.75, 1.0, −1.5) and Hessian rows (2, 1, 0), (1, −2, 0) and (0, 0, 1). With n = 4 qubits per variable and m = 4, the target outcome is (3, 4, 10), since 16 × 0.75/4 = 3, 16 × 1.0/4 = 4 and 16 × (−1.5)/4 = −6 ≡ 10. We simulated the full 12-qubit state in NumPy on 24 December 2026: uniform superposition, the phase exp(2πi S f(x₀ + δ)) on every grid point, then an inverse QFT matrix on each 16-dimensional register. The table varies the box side l. The last column is Jordan’s curvature estimate, l/(2√3) times the root-sum-square of each Hessian row, to compare with the read-out resolution m/N = 0.25.",
      ],
      table: {
        caption: "QuantumAtlas NumPy simulation, 24 December 2026: one phase-oracle call for f = x₁² − x₂² + ½x₃² + x₁x₂ at (0.5, −0.25, −1.5), n = 4 qubits per variable, m = 4. Probabilities of the correct outcome (3, 4, 10) and of each register’s correct value.",
        headers: ["Box side l", "Scale S = N/(m l)", "P(correct joint outcome)", "Per-register P (x₁, x₂, x₃)", "Jordan’s curvature estimate (x₁, x₂, x₃)"],
        rows: [
          ["0.01", "400", "0.9987", "0.9992, 0.9992, 0.9999", "0.0065, 0.0065, 0.0029"],
          ["0.05", "80", "0.9688", "0.9796, 0.9806, 0.9977", "0.032, 0.032, 0.014"],
          ["0.1", "40", "0.8808", "0.9218, 0.9253, 0.9909", "0.065, 0.065, 0.029"],
          ["0.2", "20", "0.5989", "0.7322, 0.7408, 0.9641", "0.129, 0.129, 0.058"],
          ["0.4", "10", "0.1213", "0.3782, 0.3801, 0.8633", "0.258, 0.258, 0.115"],
        ],
      },
      after: [
        "The pattern follows Jordan’s analysis. The third register, whose Hessian row has only the entry 1, stays reliable longest; the first two, with rows of length √5, degrade first. Once the curvature estimate reaches about half the resolution (l = 0.4 gives 0.26 against 0.25), the correct joint outcome is no longer even likely, although it is still the single most probable outcome in the simulation.",
        "Resolution is the other limit. Moving the point to (0.5, −0.2, −1.5) makes the gradient (0.8, 0.9, −1.5), whose scaled values 3.2 and 3.6 fall between grid integers. At l = 0.05 the most likely joint outcome was still (3, 4, 10), now with probability only 0.512: register 1 gave 3 with probability 0.881 (and 2 or 4 with 0.025 and 0.054), and register 2 gave 4 with 0.580 and 3 with 0.253. Off-grid components are rounded to the nearest multiple of m/N, with a spread like that of phase estimation; more qubits per register sharpen it.",
        "The classical comparison on the same function: a forward difference with step 10⁻³ used 4 evaluations and gave (0.751, 0.999, −1.4995); a central difference used 6 and agreed with the exact gradient to the printed digits.",
      ],
    },
    {
      heading: "A 17-line simulation of one phase-oracle call",
      body: [
        "The listing below is the simulation behind the l = 0.05 row, reduced to its essentials. The oracle is applied as a diagonal phase on the 16 × 16 × 16 grid, which is what one call does once phase kickback has been used; the simulator computes f classically at every grid point, so the listing shows the logic of the algorithm, not the cost of building the oracle.",
      ],
      code: {
        caption: "Run on 24 December 2026 with Python 3.13, NumPy 2.5.3. Output: [ 3  4 10] 0.9688 (most likely outcome and its probability), then [ 0.75  1.   -1.5 ] (decoded gradient).",
        lines: [
          "import numpy as np",
          "d, n, m, l = 3, 4, 4.0, 0.05           # 3 variables, 4 qubits each, |g_i| < m/2, box side l",
          "N = 2**n",
          "f = lambda x: x[0]**2 - x[1]**2 + 0.5*x[2]**2 + x[0]*x[1]",
          "x0 = np.array([0.5, -0.25, -1.5])      # exact gradient (0.75, 1.0, -1.5)",
          "k = np.arange(N)",
          "K = np.indices((N, N, N))                                  # grid labels, shape (3,N,N,N)",
          "X = x0[:, None, None, None] + (l / N) * (K - N / 2)       # grid points around x0",
          "psi = np.exp(2j * np.pi * (N / (m * l)) * f(X)) / N**1.5  # ONE phase-oracle call",
          "iqft = np.exp(-2j * np.pi * np.outer(k, k) / N) / np.sqrt(N)",
          "for ax in range(d):                                        # inverse QFT on each register",
          "    psi = np.moveaxis(np.tensordot(iqft, psi, axes=([1], [ax])), 0, ax)",
          "p = np.abs(psi)**2",
          "y = np.array(np.unravel_index(np.argmax(p), p.shape))",
          "g = m * np.where(y >= N / 2, y - N, y) / N               # undo the mod-N wrap",
          "print(y, round(p.max(), 4))                                # most likely outcome, probability",
          "print(g)                                                   # decoded gradient",
        ],
      },
      after: [
        "The same register-by-register inverse QFT is what the Learning Centre’s Quantum Fourier Transform lesson builds as a circuit; here it is a 16 × 16 matrix applied along each axis of the state array.",
      ],
    },
    {
      heading: "Where the single query hides its cost",
      body: [
        "The phase that the oracle must apply is 2πS f, and S = N/(m l) grows as the box shrinks or the resolution improves. An absolute error σ in f becomes a phase error of 2πSσ, so the narrower the grid, the more precisely f must be computed. We tested this on the l = 0.05 example (S = 80) by adding independent Gaussian errors to f at each grid point before applying the phase. This models an oracle whose evaluations are imprecise; it is an illustration, not a noise model of any device.",
      ],
      table: {
        caption: "QuantumAtlas NumPy simulation, 24 December 2026: success probability of the outcome (3, 4, 10) at l = 0.05, S = 80, when each value of f carries a random error of standard deviation σ (fixed seed 7).",
        headers: ["σ (error in f)", "Phase error 2πSσ (radians)", "P(correct joint outcome)"],
        rows: [
          ["0 (exact)", "0", "0.9688"],
          ["0.0001", "0.050", "0.9669"],
          ["0.001", "0.503", "0.7565"],
          ["0.003", "1.508", "0.0932"],
          ["0.01", "5.027", "0.0002"],
        ],
      },
      after: [
        "This is the trade-off that Gilyén, Arunachalam and Wiebe make quantitative. To get ε accuracy in every component with the higher-order terms under control, Jordan’s method needs a phase scale of order √d/ε², so each evaluation must be accurate to about ε²/√d. When f is available only as a probability oracle, producing that phase costs about √d/ε² queries through amplitude estimation, and their paper concludes that the required precision can be prohibitive. The single query of the abstract is real in the binary model; in the sampling model it becomes √d/ε².",
        "There is also a classical caveat that the same paper states. If f is computed by an explicit arithmetic circuit, reverse-mode automatic differentiation (the cheap gradient principle) gives the whole gradient for a small constant multiple of the cost of one evaluation, so Jordan’s algorithm gives at most a constant-factor gain there. The quantum advantage is real only when f is a genuine black box, and most naturally when it is a quantity estimated by sampling.",
      ],
    },
    {
      heading: "Gilyén–Arunachalam–Wiebe: √d/ε and a matching lower bound",
      body: [
        "Gilyén, Arunachalam and Wiebe’s paper was posted on 1 November 2017 and revised on 17 April 2018 (v3), and carries a SIAM DOI, 10.1137/1.9781611975482.87. Its informal Theorem 1 states that for an analytic function p from ℝᵈ to [0, 1] with suitably bounded partial derivatives at the point, a probability oracle allows computing g with ‖g − ∇p‖∞ ≤ ε using Õ(√d/ε) queries, where Õ hides logarithmic factors; similar bounds hold for phase oracles. The idea is to evaluate, in superposition, a high-order central-difference formula along the line through the point in the direction of the superposed grid vector, so that the Taylor terms that spoil Jordan’s method cancel to high order.",
        "Their informal Theorem 3 gives the matching lower bound: there is a family of smooth functions for which any quantum algorithm that outputs ∇f to ε accuracy in the ∞-norm needs Ω(√d/ε) phase-oracle queries, proved with the hybrid method. They also cite Cornelissen’s bound of Ω(d^(1/2 + 1/p)/ε) for p-norm accuracy, and describe their algorithm as essentially optimal for a large class of gradient problems. For a degree-k polynomial on a box, their Theorem 23 gives Õ(k log(d)/ε) queries, exponentially better in d than Jordan’s method when k is of order log d.",
        "The table puts these leading-order counts side by side at ε = 0.01. It omits constants and logarithmic factors, so it shows how the counts scale, not actual run times.",
      ],
      table: {
        caption: "QuantumAtlas calculation, 24 December 2026, of the leading-order query counts in Gilyén, Arunachalam and Wiebe’s Table 2 and Theorem 1 at ε = 0.01 (constants and logarithmic factors omitted; illustrative).",
        headers: ["Variables d", "Classical sampling d/ε²", "Amplitude estimation per coordinate d/ε", "Jordan with probability oracle √d/ε²", "Gilyén–Arunachalam–Wiebe √d/ε"],
        rows: [
          ["3", "30,000", "300", "17,300", "173"],
          ["10", "100,000", "1,000", "31,600", "316"],
          ["100", "1,000,000", "10,000", "100,000", "1,000"],
          ["1,000", "10,000,000", "100,000", "316,000", "3,162"],
          ["1,000,000", "10,000,000,000", "100,000,000", "10,000,000", "100,000"],
        ],
      },
      after: [
        "Two readings follow. Against classical sampling the gain is the factor √d/ε, 173 at d = 3 and 100,000 at a million variables. Against the semi-classical baseline of amplitude estimation per coordinate, which already captures the quadratic gain in ε, the extra gain is only √d. For applications, the paper argues that VQE and QAOA objectives fit the probability-oracle model and reports a quadratic improvement in the dependence on the number of parameters for training them and quantum autoencoders. Giacomo Nannicini’s graduate lecture notes Quantum algorithms for optimizers (arXiv, first posted August 2024, version 5 July 2025) list the quantum gradient algorithm among their core topics, a sign that it is now treated as a standard primitive of quantum optimisation.",
      ],
    },
    {
      heading: "Shot budgets for parameter shift, finite differences and SPSA on a four-angle circuit",
      body: [
        "On today’s devices the gradient of a circuit’s expectation value is estimated from sampled measurements. Mitarai, Negoro, Kitagawa and Fujii’s full text assumes gates of the form exp(−iθP/2) with P a Pauli product and states that inserting ±π/2 rotations generated by P and measuring the two expectation values gives the exact gradient; their simulations used six-qubit, depth-six circuits trained with SciPy’s BFGS. Schuld and co-authors’ abstract extends this to many gates with two shifted runs and to more general gates using an ancilla. The dictionary entry on the parameter-shift rule derives the rule; here we compare the cost of three estimators on one circuit.",
        "The circuit, chosen for this page: start in |00⟩, apply RY(θ₁) to qubit 0 and RY(θ₂) to qubit 1, a CZ, then RX(θ₃) to qubit 0 and RX(θ₄) to qubit 1, and measure the observable O = Z₀Z₁ + 0.5 Z₀ in the computational basis (one measurement setting, outcomes 1.5, −0.5, −1.5 and 0.5). At θ = (0.6, −0.4, 1.0, 0.3) the exact expectation is 0.5607 and the exact gradient, from the shift rule and checked against a central difference with step 10⁻⁶ to within 2.4 × 10⁻¹⁰, is (−0.5009, 0.2952, −0.9935, −0.2981), of length 1.189. The target is a root-mean-square error of 0.05 in the whole four-component vector. For each method we computed the shots needed from the exact variances and biases, then confirmed the main cases with 2,000 to 4,000 simulated repetitions.",
      ],
      table: {
        caption: "QuantumAtlas NumPy simulation, 24 December 2026: shots needed for an RMS gradient error of 0.05 on the four-angle two-qubit circuit above. SPSA uses Bernoulli ±1 perturbations of size c = 0.1. Illustrative for this circuit only.",
        headers: ["Estimator", "Circuits run", "Shots per circuit", "Total shots", "Bias² of the estimator", "Simulated RMS error"],
        rows: [
          ["Parameter shift (±π/2)", "8", "1,050", "8,400", "0", "0.0500"],
          ["Central difference, step 0.01", "8", "14,524,309", "116,194,472", "≈ 0", "not simulated"],
          ["Central difference, step 0.1", "8", "145,217", "1,161,736", "0.000004", "not simulated"],
          ["Central difference, step 0.3", "8", "18,178", "145,424", "0.00032", "not simulated"],
          ["Central difference, step 0.39 (best found)", "8", "14,485", "115,880", "0.00089", "0.0499"],
          ["Central difference, step 0.5", "8", "131,348", "1,050,784", "0.00239", "not simulated"],
          ["SPSA, 75 shots per evaluation", "7,992", "75", "599,400", "0.00026", "0.0501"],
          ["SPSA, 1 shot per evaluation (limit)", "326,134", "1", "326,134", "0.00026", "not simulated"],
        ],
      },
      after: [
        "The shift rule wins here because its two evaluations are far apart (a shift of π/2), so the difference of two noisy averages is divided by 2, not by a small step. A central difference divides by twice the step: shrinking the step removes bias but multiplies the shot noise, and widening it adds bias, so there is a best step, about 0.39 for this circuit, and even there it needs about 14 times the shots of the shift rule. This agrees with the one-qubit comparison in the VQE lesson, but the numbers here are for a different circuit and target.",
        "SPSA, as described in Spall’s 1998 overview, perturbs all parameters at once along a random ±1 vector and needs two evaluations per gradient approximation whatever the dimension. A single SPSA estimate with exact function values had a mean squared error of 4.13 on this circuit, close to the value (p − 1)‖g‖² = 4.24 expected from the cross terms, so about 1,700 independent perturbations are needed just to average the direction noise down to 0.05. Every one of the 16 possible ±1 directions still gave a downhill direction here (mean cosine with the true gradient 0.43), which is why SPSA works as an optimiser even though it is a poor gradient estimator. Spall’s overview states that, under general conditions, SPSA reaches the same statistical accuracy as finite-difference stochastic approximation for a given number of iterations while using p times fewer function evaluations; that is a statement about whole optimisations, not single gradients.",
      ],
    },
    {
      heading: "Gradient steps on quantum states: Rebentrost et al. and the 2021 NMR run",
      body: [
        "A different construction keeps the candidate solution as a quantum state. Rebentrost, Schuld, Wossnig, Petruccione and Lloyd (arXiv:1612.01789, first posted 6 December 2016, v4 August 2018) develop quantum versions of gradient descent and Newton’s method for polynomial optimisation with a unit-norm constraint. According to their abstract, each step uses multiple copies of the current candidate state together with quantum phase estimation, an adapted quantum principal component analysis and quantum matrix multiplication and inversion; the operations scale polylogarithmically in the dimension of the solution vector but exponentially in the number of iterations. They conclude that the method can help only for high-dimensional problems that need few iterations.",
        "Li, Wei, Gao, Zhang, Zhou, Xin, Wang, Rebentrost, Long and co-authors ran a version of this protocol on a four-qubit NMR processor (13C-labelled crotonic acid on a Bruker 400 MHz spectrometer), published in npj Quantum Information volume 7, article 16, on 29 January 2021. They replaced phase estimation with a linear combination of unitaries and used two copies of the state per iteration. The cost function was f(x) = ½(xᵀ ⊗ xᵀ)A(x ⊗ x) with A = −I ⊗ σx + σx ⊗ σz on the unit circle, which reduces to −2 sin³θ cos θ. We checked this reduction numerically to 10⁻¹⁶ and found the minimum at θ = π/3, x = (0.5, 0.866), with value −0.6495, as the paper states.",
        "The authors report four iterations from each of two starting points, (−0.38, 0.92) and (0.86, 0.50), with the overlap with the optimum approaching 1, an initial pseudo-pure state fidelity of about 99.01% and average output-state fidelities of about 94% from four-qubit tomography. They also list the limits: the method is efficient only when A has a small explicit decomposition, the experiment replaced part of the circuit with direct measurement, the mixed outputs needed a maximum-likelihood purification step, and the input in general needs efficient state preparation or qRAM. It is a proof of concept on a two-variable function, not evidence of a speedup.",
      ],
    },
    {
      heading: "What gradient measurements can and cannot buy",
      body: [
        "Two papers set the outer limits for gradient methods in the variational setting. Harrow and Napp (arXiv:1901.05374, January 2019; DOI 10.1103/PhysRevLett.126.140502) study variational algorithms that may measure gradients directly with low-depth circuits, as the shift rule does, rather than only measuring the objective. Their abstract states that such strategies can admit substantially faster rates of convergence, proves this for a simple class of problems, shows that stochastic gradient descent is essentially optimal there, and gives upper bounds on the cost of optimisation over convex regions with stochastic gradient or mirror descent. This supports the practical preference for gradient-based over gradient-free optimisers when shots are the budget.",
        "Abbas, King, Huang, Huggins, Movassagh, Gilboa and McClean (arXiv:2305.13362, May 2023; NeurIPS 36) ask whether parameterised quantum models can be trained as efficiently as neural networks, where backpropagation obtains all derivatives at a cost close to a few forward evaluations. Their abstract states that achieving backpropagation scaling is impossible without access to multiple copies of a state, because measurement collapse prevents the reuse of quantum information; with multiple copies they give a shadow-tomography-based algorithm that matches backpropagation scaling in quantum resources, leaving the classical overhead tied to open problems in shadow tomography.",
        "Read together with Gilyén, Arunachalam and Wiebe, the picture is consistent: a single-copy, sample-based gradient of a p-parameter circuit costs at least of order p evaluations, the shift rule achieves that, coherent quantum gradient estimation can reduce the dependence to about √p when the objective is available as a coherent oracle, and backpropagation-like cost needs multiple copies.",
      ],
    },
    {
      heading: "Open questions and how to read a quantum gradient claim",
      body: [
        "The upper and lower bounds settle the query complexity for analytic functions in the ∞-norm, but several questions remain open, and news reports often blur the models described above. The checklist below is meant for reading a paper abstract or press release about a quantum gradient speedup.",
      ],
      bullets: [
        "Which meaning is it? Jordan or Gilyén–Arunachalam–Wiebe estimation, Rebentrost-style state-based descent, or parameter-shift training are different claims.",
        "Which oracle? A one-query result in the binary model does not carry over to a measured expectation value, where the comparison is √d/ε against d/ε² or d/ε.",
        "What is the classical baseline? If f is an explicit formula, automatic differentiation is the right comparison, and it is cheap.",
        "Is the speedup per gradient or per optimisation? A faster gradient can be offset by more iterations, by noise, or by a barren plateau where gradients are exponentially small.",
        "Who built the oracle, and at what precision? The phase scale S, and so the required precision of f, grows as the grid shrinks; this cost is often left out.",
        "Was anything run on hardware? As of the sources opened for this page, the only related experiment is the 2021 two-variable NMR run of a different scheme.",
        "Open: end-to-end resource estimates for a gradient-based optimisation that is useful in practice, including the cost of the coherent oracle; whether the multiple-copy route to backpropagation scaling is practical; and which variational objectives have the smoothness that Gilyén, Arunachalam and Wiebe’s theorem needs.",
      ],
    },
  ],
  refs: [
    { title: "Fast quantum algorithm for numerical gradient estimation", url: "https://arxiv.org/pdf/quant-ph/0405146", publisher: "arXiv (Stephen P. Jordan); DOI 10.1103/PhysRevLett.95.050501", note: "Opened 24 December 2026. Abstract page and full text: submitted 25 May 2004, v2 2 January 2005; d + 1 classical queries against one quantum query; d input registers and an output register prepared by an inverse QFT; grid x = (l/N)(δ − N/2) and scale N/(ml); precision Eqs. 1 and 2, cos²θ success and the θ = π/8 example (about 85%, about four extra bits); l/(2√3) curvature estimate; 2ⁿ queries for nth derivatives; suggested applications." },
    { title: "Optimizing quantum optimization algorithms via faster quantum gradient computation", url: "https://arxiv.org/pdf/1711.00465v3", publisher: "arXiv (András Gilyén, Srinivasan Arunachalam, Nathan Wiebe); DOI 10.1137/1.9781611975482.87", note: "Opened 24 December 2026. Abstract page and the first 100,000 characters of the full text: posted 1 November 2017, v3 17 April 2018; informal Theorems 1 and 3 (Õ(√d/ε) upper bound, Ω(√d/ε) lower bound), Theorem 23 for degree-k polynomials, Theorem 14 and Lemma 16 on oracle conversion, Table 2 classical and Jordan costs, the phase-scale and precision critique of Jordan’s method, the cheap gradient principle, and the VQE, QAOA and autoencoder applications." },
    { title: "Quantum gradient descent and Newton’s method for constrained polynomial optimization", url: "https://arxiv.org/abs/1612.01789", publisher: "arXiv (Patrick Rebentrost, Maria Schuld, Leonard Wossnig, Francesco Petruccione, Seth Lloyd)", note: "Opened 24 December 2026. Abstract page: first posted 6 December 2016, v4 17 August 2018; unit-norm polynomial optimisation, multiple copies per step, phase estimation, adapted quantum PCA and matrix inversion, polylogarithmic in dimension and exponential in the number of iterations." },
    { title: "Optimizing a polynomial function on a quantum processor", url: "https://www.nature.com/articles/s41534-020-00351-5", publisher: "npj Quantum Information 7, 16 (2021) (Keren Li, Shijie Wei, Pan Gao, Feihao Zhang, Zengrong Zhou, Tao Xin, Xiaoting Wang, Patrick Rebentrost, Guilu Long and co-authors)", note: "Opened 24 December 2026. Article page: four-qubit NMR processor (crotonic acid, Bruker 400 MHz), linear-combination-of-unitaries version with two copies, cost function and matrix A, optimum at θ = π/3, four iterations from two starting points, 99.01% initial and about 94% output fidelities, and the stated limitations." },
    { title: "Quantum circuit learning", url: "https://arxiv.org/pdf/1803.00745", publisher: "arXiv (Kosuke Mitarai, Makoto Negoro, Masahiro Kitagawa, Keisuke Fujii); DOI 10.1103/PhysRevA.98.032309", note: "Opened 24 December 2026. Full text: gates exp(−iθP/2) generated by Pauli products, exact gradient from inserted ±π/2 rotations (Eq. 3), six-qubit depth-six simulations for fitting and classification, BFGS optimiser; submitted 2 March 2018." },
    { title: "Evaluating analytic gradients on quantum hardware", url: "https://arxiv.org/abs/1811.11184", publisher: "arXiv (Maria Schuld, Ville Bergholm, Christian Gogolin, Josh Izaac, Nathan Killoran); DOI 10.1103/PhysRevA.99.032331", note: "Opened 24 December 2026. Abstract page: submitted 27 November 2018; gradients from the same hardware by running the circuit twice with a shifted parameter, ancilla-based method for general gates, continuous-variable extension." },
    { title: "An overview of the simultaneous perturbation method for efficient optimization", url: "https://jhuapl.edu/SPSA/PDF-SPSA/Spall_An_Overview.PDF", publisher: "Johns Hopkins APL Technical Digest 19(4), 1998 (James C. Spall)", note: "Opened 24 December 2026. Full article: two loss measurements per gradient approximation regardless of dimension, symmetric Bernoulli ±1 perturbations recommended, gain sequences a/(A + k)^α and c/k^γ, same statistical accuracy as finite-difference SA with p times fewer evaluations under general conditions." },
    { title: "Low-depth gradient measurements can improve convergence in variational hybrid quantum-classical algorithms", url: "https://arxiv.org/abs/1901.05374", publisher: "arXiv (Aram Harrow, John Napp); DOI 10.1103/PhysRevLett.126.140502", note: "Opened 24 December 2026. Abstract page: submitted 16 January 2019; faster convergence from low-depth gradient measurements proved for a simple class of problems, near-optimality of stochastic gradient descent there, bounds for convex regions." },
    { title: "On quantum backpropagation, information reuse, and cheating measurement collapse", url: "https://arxiv.org/abs/2305.13362", publisher: "arXiv (Amira Abbas, Robbie King, Hsin-Yuan Huang, William J. Huggins, Ramis Movassagh, Dar Gilboa, Jarrod R. McClean); NeurIPS 36 (2024)", note: "Opened 24 December 2026. Abstract page: submitted 22 May 2023; backpropagation scaling impossible without multiple copies of a state; shadow-tomography algorithm matching it in quantum resources with multiple copies." },
    { title: "Quantum algorithms for optimizers", url: "https://arxiv.org/abs/2408.07086", publisher: "arXiv (Giacomo Nannicini), lecture notes", note: "Opened 24 December 2026. Abstract page: graduate lecture notes first posted 8 August 2024, v5 7 July 2025; topics include input and output models, quantum search, the quantum gradient algorithm, matrix manipulation, mirror descent for semidefinite optimisation and adiabatic optimisation." },
  ],
};
