import type { DeepProfile } from "../deepTypes";

export const quantumNaturalGradient: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What Stokes, Izaac, Killoran and Carleo defined and showed",
      body: [
        "The 2020 Quantum paper starts from a distance between pure states, d(ψ, φ) = arccos |⟨ψ|φ⟩|, and expands it for nearby states of a parameterised family. The second-order term defines the quantum geometric tensor Gᵢⱼ = ⟨∂ᵢψ|∂ⱼψ⟩ − ⟨∂ᵢψ|ψ⟩⟨ψ|∂ⱼψ⟩, and the Fubini–Study metric is its real part, gᵢⱼ = Re Gᵢⱼ. The second term removes the part of a derivative that only changes the global phase.",
        "The update is defined as the solution of g(θₜ)(θₜ₊₁ − θₜ) = −η ∇L(θₜ). It is the first-order condition of a linearised loss with a penalty on the step’s Fubini–Study length. They write the solution with a pseudo-inverse of g but say that in practice they prefer solving the linear system directly, for efficiency and numerical stability. The paper does not add a damping term; regularisation came in later implementations.",
        "Two links to older methods are made explicit. For states whose amplitudes are real and non-negative, Σₓ √pθ(x) |x⟩, the tensor equals one quarter of the classical Fisher information of the distribution pθ, so QNG reduces to Amari’s natural gradient for a Born-rule model. And in the limit η → 0 the update becomes g θ̇ = −∇L, which the appendix shows is imaginary-time evolution projected onto the variational family; the authors call the method a constrained imaginary-time evolution and relate it to stochastic reconfiguration from variational Monte Carlo.",
        "Their benchmark used a circuit from McClean and co-authors: an initial layer of RY(π/4) on every qubit, then L layers of parameterised Pauli rotations interleaved with ladders of controlled-Z gates, with the two-body cost Z₁Z₂ whose minimum is −1. With 8192 shots per expectation value, circuits of 7, 9 and 11 qubits at L = 5, and 9 qubits at L = 3 to 6, they report that vanilla gradient descent failed to find the minimum in all cases shown, that diagonal and block-diagonal QNG found it in few iterations, and that Adam found it but needed more iterations, with QNG’s advantage growing with the number of qubits.",
        "The cost claim: 2d + L quantum evaluations per step for d parameters and L layers. The authors caution that counting iterations alone flatters QNG, so they also report wall time and evaluation counts.",
      ],
    },
    {
      heading: "Why one measurement setting per layer is enough for the blocks",
      body: [
        "Write the circuit as V_L W_{L−1} ⋯ W₁ V₁ |0⟩, where each Vₗ is a layer of rotations exp(−iθⱼKⱼ) with commuting generators Kⱼ (for a Pauli rotation RP(θ) = exp(−iθP/2), Kⱼ = Pⱼ/2) and each Wₗ is a fixed entangling block. The derivative with respect to an angle in layer l only inserts −iKⱼ at that layer. If i and j are both in layer l, everything after the layer is a unitary that cancels in the inner products, and the block reduces to gᵢⱼ = ⟨ψₗ|KᵢKⱼ|ψₗ⟩ − ⟨ψₗ|Kᵢ|ψₗ⟩⟨ψₗ|Kⱼ|ψₗ⟩, a covariance of the generators in the state ψₗ that enters the layer. The layer’s own rotations commute with its generators, so it makes no difference whether they are included.",
        "Because the generators in one layer commute, they share an eigenbasis. Rotating ψₗ into that basis with single-qubit gates and measuring in the computational basis gives samples from which every ⟨Kᵢ⟩ and every ⟨KᵢKⱼ⟩ of the layer is computed at once. That is one circuit per layer, of depth less than the full circuit. Entries between different layers do not reduce this way, because the gates in between do not cancel; that is what the block-diagonal approximation throws away.",
        "The full metric can be measured from state overlaps instead. Since 1 − |⟨ψ(θ)|ψ(θ + δ)⟩|² ≈ δᵀ g δ, the metric is minus one half of the Hessian of the overlap F(θ, θ′) = |⟨ψ(θ)|ψ(θ′)⟩|² in θ′ at θ′ = θ. For rotations by Pauli generators the overlap is a trigonometric polynomial of degree one in each shifted angle, so shift rules give the Hessian exactly: gᵢᵢ = [1 − F(θ, θ + π eᵢ)] / 4 from one overlap, and gᵢⱼ = −[F(++) − F(+−) − F(−+) + F(−−)] / 8 from four overlaps with shifts ±π/2 on angles i and j. For P angles that is P + 4 × P(P − 1)/2 = P + 2P(P − 1) overlap circuits.",
        "We checked all three statements numerically for the circuit in the next section. The overlap formulas reproduce the exact 6 × 6 metric to 1.7 × 10⁻¹⁶, the layer covariances reproduce its three diagonal blocks to 1.1 × 10⁻¹⁶, and for the small step δ = 10⁻³ × (1, −2, 0.5, 1, 0.3, −1) the infidelity is 1.30989 × 10⁻⁶ against δᵀ g δ = 1.30995 × 10⁻⁶.",
      ],
      table: {
        caption: "Exact Fubini–Study metric of this page’s six-angle circuit at θ = (0.1, −0.2, 0.15, 0.05, −0.1, 0.2), computed on 24 December 2026 with NumPy 2.5.3. Entries inside the three 2 × 2 layer blocks are kept by the block-diagonal approximation; the rest are dropped.",
        headers: ["", "θ₁", "θ₂", "θ₃", "θ₄", "θ₅", "θ₆"],
        rows: [
          ["θ₁ (layer 1)", "0.250000", "0", "0", "0", "0", "0.244710"],
          ["θ₂ (layer 1)", "0", "0.250000", "0", "0", "0.022780", "0"],
          ["θ₃ (layer 2)", "0", "0", "0.249902", "0.023973", "−0.000749", "−0.012185"],
          ["θ₄ (layer 2)", "0", "0", "0.023973", "0.240133", "−0.007505", "0"],
          ["θ₅ (layer 3)", "0", "0.022780", "−0.000749", "−0.007505", "0.244291", "0.048864"],
          ["θ₆ (layer 3)", "0.244710", "0", "−0.012185", "0", "0.048864", "0.250000"],
        ],
      },
      after: [
        "The first block is exactly I/4 because layer 1 acts on |00⟩, where each RY generator Y/2 has mean 0 and variance 1/4; it can be written down without measuring. The large cross-layer entry g₁₆ = 0.2447, almost equal to the diagonal entries 0.25, says that θ₁ and θ₆ move the state in nearly the same direction. The full matrix has a zero eigenvalue (the other five run from 0.218 to 0.500); we found a zero eigenvalue at three random angle settings as well, so the redundancy is a property of this circuit, not of one point.",
      ],
    },
    {
      heading: "Worked example: six angles, four optimisers, one Hamiltonian",
      body: [
        "The Hamiltonian is H = Z⊗Z + 0.6 (X⊗I + I⊗X) + 0.4 Y⊗Y, chosen for this page as an illustration and different from the six-term Hamiltonian on the VQE page. It needs three measurement settings: both qubits in Z, both in X (which gives X⊗I and I⊗X together) and both in Y. Its spectrum is −1.4, −1.341641, +1.341641, +1.4. The small gap of 0.058 between the two lowest levels makes the landscape awkward: a state can have energy close to −1.34 while still being far from the ground state.",
        "The ansatz is RY(θ₁) ⊗ RY(θ₂), CNOT from qubit 0 to qubit 1, RX(θ₃) ⊗ RX(θ₄), CNOT from qubit 1 to qubit 0, RY(θ₅) ⊗ RY(θ₆). The RX layer makes the amplitudes complex, which the Y⊗Y term needs. BFGS with exact gradients from 50 random starts reaches −1.4 within 2.3 × 10⁻¹⁴, and the final state’s overlap with the true ground state is 1 to 13 decimal places, so the ansatz can represent the answer.",
        "Every run starts at θ = (0.1, −0.2, 0.15, 0.05, −0.1, 0.2), energy 1.128904, uses exact parameter-shift gradients (checked against finite differences to 4 × 10⁻¹⁰) and stops when the energy is within 10⁻³ of −1.4. Full-metric QNG with λ = 0 uses a pseudo-inverse, as PennyLane does; with λ > 0 it solves (g + λI)Δ = ∇E. The table counts steps for each learning rate on a grid; a dash means the target was not reached in 1,500 steps.",
      ],
      table: {
        caption: "Steps to reach E ≤ −1.399 from the fixed start, by learning rate η. Exact (noiseless) simulation for this page, run on 24 December 2026 with Python 3.13 and NumPy 2.5.3. Learning rates and the target are our choices.",
        headers: ["η", "Gradient descent", "Diagonal QNG", "Block QNG, λ = 0", "Block QNG, λ = 0.01", "Full QNG, λ = 0", "Full QNG, λ = 0.01", "Full QNG, λ = 0.1"],
        rows: [
          ["0.1", "1,339", "291", "399", "376", "215", "224", "307"],
          ["0.2", "618", "128", "75", "123", "98", "103", "145"],
          ["0.25", "480", "—", "14", "18", "76", "80", "113"],
          ["0.3", "390", "—", "14", "15", "58", "63", "92"],
          ["0.35", "328", "—", "54", "22", "31", "30", "78"],
          ["0.4", "283", "—", "810", "—", "—", "—", "65"],
          ["0.5", "224", "—", "—", "—", "—", "—", "1,095"],
          ["0.6", "191", "—", "—", "—", "—", "—", "—"],
          ["0.7", "176", "—", "—", "—", "—", "—", "—"],
          ["0.8", "177", "—", "—", "—", "—", "—", "—"],
        ],
      },
      after: [
        "Read across the best entries: 176 steps for gradient descent, 128 for the diagonal metric, 30 or 31 for the full metric and 14 for the block-diagonal metric. The diagonal approximation barely helps and tolerates only small steps. The block-diagonal version is fastest, faster than the exact metric: here the cross-layer entries, which create the singular direction, hurt more than they help. And the stable range of η is narrow for every metric version, 0.25 to 0.35 for the blocks, against 0.4 to 0.8 for plain gradient descent.",
        "One tempting explanation is that QNG simply takes bigger steps. At the start the first metric block is I/4, so a QNG step with η = 0.3 moves θ₁ and θ₂ as a gradient step with η = 1.2 would. But plain gradient descent with η = 0.9, 1.0 and 1.2 did not reach the target within 1,500 steps (it ended at −1.265, −1.033 and −1.387 respectively). The layer-dependent rescaling and the off-diagonal terms make the difference.",
      ],
    },
    {
      heading: "The energy trace, and a 25-line implementation",
      body: [
        "The trace below shows where the steps go. Gradient descent falls quickly at first and then crawls along energies just below −1.34, close to the first excited level, for well over a hundred steps. The block-diagonal run overshoots once, at step 3 the energy rises back to +0.245, then drops below −1.37 by step 5 and finishes in 14 steps. The full-metric run is smoother but slower.",
      ],
      table: {
        caption: "Energy after selected steps from the fixed start, exact simulation for this page (24 December 2026, NumPy 2.5.3). Gradient descent at η = 0.7; full and block-diagonal QNG at η = 0.3 with λ = 0. A dash means the run had already stopped.",
        headers: ["Step", "Gradient descent", "Full-metric QNG", "Block-diagonal QNG"],
        rows: [
          ["0", "1.1289", "1.1289", "1.1289"],
          ["1", "0.5033", "0.1385", "0.0752"],
          ["2", "−0.7857", "−1.2129", "−0.2897"],
          ["3", "−1.1145", "−1.3225", "0.2448"],
          ["5", "−1.2590", "−1.3658", "−1.3751"],
          ["10", "−1.3274", "−1.3804", "−1.3796"],
          ["20", "−1.3413", "−1.3885", "— (done at 14)"],
          ["50", "−1.3488", "−1.3983", "—"],
          ["100", "−1.3743", "— (done at 58)", "—"],
          ["Steps to −1.399", "176", "58", "14"],
        ],
      },
      code: {
        caption: "Block-diagonal QNG for this page’s circuit, η = 0.3, no regulariser. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "I, X, Y, Z, k = np.eye(2), np.array([[0, 1], [1, 0]]), np.array([[0, -1j], [1j, 0]]), np.diag([1, -1]), np.kron",
          "H = k(Z, Z) + 0.6 * (k(X, I) + k(I, X)) + 0.4 * k(Y, Y)",
          "C01 = np.eye(4)[[0, 1, 3, 2]]; C10 = np.eye(4)[[0, 3, 2, 1]]",
          "GEN = [k(Y, I), k(I, Y), k(X, I), k(I, X), k(Y, I), k(I, Y)]",
          "R = lambda Pm, t: np.cos(t / 2) * np.eye(4) - 1j * np.sin(t / 2) * Pm",
          "def layer_inputs(th):                      # states entering layers 1, 2, 3, and the output",
          "    psi, out = np.eye(4)[0].astype(complex), []",
          "    for l, ent in enumerate([C01, C10, np.eye(4)]):",
          "        out.append(psi); psi = ent @ R(GEN[2*l], th[2*l]) @ R(GEN[2*l+1], th[2*l+1]) @ psi",
          "    return out + [psi]",
          "E = lambda th: np.real(layer_inputs(th)[-1].conj() @ H @ layer_inputs(th)[-1])",
          "grad = lambda th: np.array([(E(th + s) - E(th - s)) / 2 for s in np.eye(6) * np.pi / 2])",
          "def block_metric(th):                      # covariance of generators P/2 per layer",
          "    g = np.zeros((6, 6))",
          "    for l, psi in enumerate(layer_inputs(th)[:3]):",
          "        K = [GEN[2*l] / 2, GEN[2*l+1] / 2]; m = [np.real(psi.conj() @ A @ psi) for A in K]",
          "        for a in range(2):",
          "            for b in range(2):",
          "                g[2*l+a, 2*l+b] = np.real(psi.conj() @ K[a] @ K[b] @ psi) - m[a] * m[b]",
          "    return g",
          "th = np.array([0.1, -0.2, 0.15, 0.05, -0.1, 0.2])",
          "for t in range(15):",
          "    if t in (0, 1, 2, 4, 6, 10, 14): print(t, round(E(th), 6))",
          "    th = th - 0.3 * np.linalg.solve(block_metric(th), grad(th))",
        ],
      },
      after: [
        "Output: 0 1.128904, 1 0.075228, 2 −0.289715, 4 −1.368884, 6 −1.347771, 10 −1.379573, 14 −1.399129. The last value is within 10⁻³ of −1.4, matching the 14 steps in the table. On a device the same block entries come from measuring the truncated circuit in the X basis (layer 2) or the Y basis (layer 3).",
      ],
    },
    {
      heading: "Forty random starts and the effect of λ",
      body: [
        "One starting point can mislead, so we repeated the comparison from 40 starting points drawn uniformly from [−π, π]⁶ (seed 2026), with a common η = 0.3, the same 10⁻³ target and a 2,000-step cap. η = 0.3 is not plain gradient descent’s best rate; the table shows spread, not a winner.",
      ],
      table: {
        caption: "Forty random starts, exact simulation for this page (24 December 2026, NumPy 2.5.3). Steps are counted only over the runs that reached the target.",
        headers: ["Method (η = 0.3)", "Reached target", "Median steps", "Most steps"],
        rows: [
          ["Gradient descent", "35 of 40", "350", "1,028"],
          ["Full QNG, pseudo-inverse", "40 of 40", "63", "169"],
          ["Full QNG, λ = 0.01", "38 of 40", "78.5", "159"],
          ["Block QNG, λ = 0", "40 of 40", "27.5", "183"],
          ["Block QNG, λ = 0.01", "37 of 40", "24", "133"],
          ["Diagonal QNG, λ = 0.01", "0 of 40", "—", "—"],
        ],
      },
      after: [
        "The ranking from the single start survives: block-diagonal QNG has the lowest median, full-metric QNG comes next and plain gradient descent is slowest, failing on 5 of 40 starts within the cap. The diagonal metric with η = 0.3 never converges, consistent with its narrow stable range on the fixed start. A small λ did not improve reliability in these noiseless runs; it made two or three runs miss the target within the cap. Regularisation earns its place when the metric is estimated from shots, tested in the next section.",
        "With eigenvalues μₖ of g, λ scales the step along eigenvector k by 1/(μₖ + λ) instead of 1/μₖ. Large λ turns QNG into gradient descent with learning rate η/λ, which is why λ = 0.1 moved the full-metric column of the earlier table towards larger stable rates and more steps.",
      ],
    },
    {
      heading: "Counting circuits and shots",
      body: [
        "Iteration counts hide the price of each iteration. The table below counts circuit evaluations per step, where one evaluation means one circuit run in one measurement setting, for H with S = 3 settings as in the worked example, and then multiplies by the iteration counts to a 10⁻² target from the fixed start (127 for gradient descent at η = 0.7, 23 for full QNG and 11 for block QNG at η = 0.3, and the medians over ten random seeds for SPSA and QN-SPSA).",
      ],
      table: {
        caption: "Circuit evaluations per step and in total for the worked example (P = 6 angles, L = 3 layers, S = 3 settings), with per-step counts for larger circuits. Counts computed for this page on 24 December 2026; the 22-qubit figures are Gacon and co-authors’ reported values.",
        headers: ["Method", "Per step, P = 6, L = 3", "Per step, P = 100, L = 10", "Per step, P = 1,000, L = 20", "Total to 10⁻² in the example"],
        rows: [
          ["Gradient descent (parameter shift)", "36", "600", "6,000", "4,572 (127 steps)"],
          ["Block-diagonal QNG", "39", "610", "6,020", "429 (11 steps)"],
          ["Full QNG by overlaps", "102", "20,500", "2,005,000", "2,346 (23 steps)"],
          ["SPSA", "6", "6", "6", "1,950 (median 325 steps)"],
          ["QN-SPSA (2 energies + 4 overlaps)", "10", "10", "10", "5,285 (median 528.5 steps)"],
          ["Gacon et al. 22-qubit benchmark", "—", "—", "—", "About 2.6 million circuits for QNG against 2,100 for QN-SPSA, as reported"],
        ],
      },
      after: [
        "Shots are the real currency. We repeated the fixed-start comparison with every expectation value estimated from N samples: each energy from three measurement settings, each block of the metric from one setting per layer (layer 1 written down exactly), and a regulariser λ = 0.01 so that a noisy block cannot be inverted into a huge step. Ten random seeds each, target 10⁻² of E₀ judged by the exact energy of the current angles.",
        "With N = 1,000 shots per circuit, gradient descent (η = 0.7) needed a median of 121 steps at 36,000 shots per step, 4.36 million shots, while block-diagonal QNG (η = 0.25) needed a median of 15 steps at 38,000 shots per step, 570,000 shots: about 7.6 times fewer. With N = 100, gradient descent still converged on all ten seeds (median 174.5 steps, 628,200 shots), while block QNG converged on 8 of 10 seeds within 800 steps (median 32 steps, 121,600 shots, about 5.2 times fewer). The gap narrows and reliability drops as the metric gets noisier.",
        "For this noiseless six-angle problem the stochastic methods did worse than either exact method. SPSA at its best rate on our grid (0.2) needed a median of 325 steps; QN-SPSA with the settings Gacon and co-authors used for their benchmarks (perturbation 0.01, β = 10⁻³) needed a median of 528.5 steps at η = 0.03, and the spread across seeds was large. QN-SPSA is designed for circuits with hundreds of angles, a regime this small example does not test.",
      ],
    },
    {
      heading: "Variants: noisy states, stochastic metrics and imaginary time",
      body: [
        "Noisy and non-unitary circuits. Stokes and co-authors work with pure states. On hardware the output is a density matrix, and Koczor and Benjamin (arXiv December 2019, Physical Review A 106, 062416, 2022) extend QNG to arbitrary mixed states produced by completely positive maps, which covers imperfect gates and mid-circuit measurements. Their metric is the quantum Fisher information of density operators, which they approximate through the Hilbert–Schmidt metric using modified versions of error suppression by derangements and virtual distillation, and they argue that typical noisy states have nearly the same geometry under either metric. Their abstract reports that simulations of noisy circuits show the approach outperforming other variational techniques, without giving numbers on that page.",
        "Stochastic metric estimation. Gacon, Zoufal, Carleo and Woerner (Quantum, 2021) estimate the metric with simultaneous perturbations: two random sign vectors Δ₁ and Δ₂, four overlaps F(θ, θ + εΔ₁ + εΔ₂), F(θ, θ + εΔ₁), F(θ, θ − εΔ₁ + εΔ₂), F(θ, θ − εΔ₁), and a rank-two estimate built from their combination and the outer products of Δ₁ and Δ₂. Because one sample is rank two, they average samples over iterations, ḡₖ = k/(k + 1) ḡₖ₋₁ + ĝₖ/(k + 1), make the average positive definite as √(ḡḡ) + βI, and reject updates that raise the loss by more than a tolerance (twice the loss’s standard deviation when the loss is sampled). The cost of the metric is constant in P. The authors list three ways to evaluate overlaps: the swap test (twice the width), compute-uncompute (twice the depth) and randomised measurements.",
        "Imaginary-time evolution. Taking η → 0 turns QNG into the ordinary differential equation g θ̇ = −∇E, which Stokes and co-authors identify with imaginary-time evolution projected onto the circuit’s family of states, the subject this site covers on the Quantum Imaginary Time Evolution page. Imaginary-time methods integrate this equation in small steps to follow a trajectory; QNG takes the largest step that still converges, because only the end point matters. The same metric also drives the training of variational Boltzmann machines, discussed on the Quantum Boltzmann Machine page.",
      ],
      bullets: [
        "Diagonal QNG: variances only; per PennyLane’s documentation it saves no quantum resources over block-diagonal.",
        "Block-diagonal QNG: within-layer covariances, 2P + L evaluations per step, PennyLane’s default.",
        "Full QNG: all entries; cost grows as P².",
        "Mixed-state QNG (Koczor and Benjamin) for noisy circuits; QN-SPSA (Gacon et al.) at constant cost.",
      ],
    },
    {
      heading: "What has been reported, on which platform",
      body: [
        "The table separates simulations from hardware runs, using only the sources opened for this page. Numbers are the authors’ reported values. Most published evidence for QNG is simulation; the one hardware run among these sources used the stochastic variant.",
      ],
      table: {
        caption: "Reported results for quantum natural gradient and its variants, as stated in the sources opened on 24 December 2026.",
        headers: ["Year", "Authors", "Problem", "Platform", "Reported outcome"],
        rows: [
          ["2019–2020", "Stokes, Izaac, Killoran, Carleo", "Z₁Z₂ cost, 7–11 qubits, L = 3–6 layers", "Simulation, 8192 shots", "Vanilla gradient descent failed in all cases shown; diagonal and block QNG converged in few iterations; Adam needed more"],
          ["2020", "Wierichs, Gogolin, Kastoryano", "Transverse-field Ising and XXZ VQE, QAOA-type ansatz", "Simulation", "BFGS often failed beyond about 20 spins and Adam was trapped in local minima; the natural gradient was stable at higher cost per epoch, with some shortcomings on XXZ"],
          ["2020", "Li, Bozanic, Sim (PennyLane demo)", "H₂ at bond length 0.7, 4 qubits", "Simulation", "17 steps for block QNG against 130 for gradient descent at step size 0.5, final error 8 × 10⁻⁸ Ha against 2.5 × 10⁻⁵ Ha"],
          ["2021", "Gacon, Zoufal, Carleo, Woerner", "Pauli two-design, 11 and 22 qubits", "Simulation, 8192 shots", "QN-SPSA beat SPSA and approached exact QNG; about 2.6 million circuits for QNG against 2,100 for QN-SPSA at 22 qubits"],
          ["2021", "Gacon, Zoufal, Carleo, Woerner", "LiH, 4 qubits after reduction", "ibmq_montreal via Qiskit Runtime, as reported", "QN-SPSA converged faster and lower than SPSA; final energy about 200 mH from exact, attributed to noise"],
          ["2022", "Koczor, Benjamin", "Noisy and non-unitary circuits", "Simulation with noise", "Mixed-state QNG practical and outperforming other variational techniques, per the abstract"],
          ["2025", "Dell’Anna, Gomez-Lurbe, Perez, Ercolessi", "QAOA for the transverse-field Ising model", "Noisy simulation from device calibration data (Rydberg and superconducting)", "QNG converged faster on average, was more robust to initialisation and avoided some local minima, per the abstract"],
        ],
      },
      after: [
        "Two cautions about the hardware row. Gacon and co-authors’ text also describes the four-qubit reduced system as one “that we simulate”, so the exact split between simulated and hardware parts of that experiment should be checked in the paper itself. And the run compared QN-SPSA with SPSA, not exact QNG; ending 200 millihartree from the exact energy shows how much noise dominated. What has not been shown in these sources is a hardware run in which the full or block-diagonal metric was measured on a device and used to train a circuit of more than a few qubits.",
      ],
    },
    {
      heading: "Choosing an optimiser, open questions and how to read claims",
      body: [
        "For a small circuit with a cheap, low-noise cost, quasi-Newton methods remain hard to beat: the VQE page’s two-qubit example needed 11 BFGS iterations. Block-diagonal QNG is a good default when gradients come from the parameter-shift rule anyway, because the extra L circuits are a small fraction of the 2P gradient circuits. When P is large and each evaluation is expensive, SPSA-family methods trade many more iterations for far fewer circuits per iteration, and QN-SPSA adds geometry at a fixed cost. Gradient estimators are covered on the Quantum Gradient Descent page.",
        "Open questions: how QNG’s advantage scales with qubit number on noisy devices rather than in simulation; how to choose λ and η without spending shots on a scan; when the block-diagonal approximation stays good (here it beat the exact metric, which is not a general rule); and how QNG behaves on overparameterised circuits, where Wierichs and co-authors found all optimisers degraded.",
      ],
      bullets: [
        "Ask whether a comparison counts iterations, circuit evaluations or shots. QNG wins most clearly on iterations; the margin shrinks when the metric is paid for.",
        "Ask whether each optimiser had its learning rate tuned; here a fixed η = 0.3 made gradient descent look twice as slow as at its best rate.",
        "Ask which metric was used: diagonal, block-diagonal, full or stochastic. They behaved very differently here.",
        "Ask whether the results are noiseless simulation, simulation with a noise model, or hardware, and whether the shot noise in the metric was included.",
        "Treat “avoids local minima” as an observed tendency on specific models, not a guarantee; the metric does not see the energy landscape.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Natural Gradient (full text)", url: "https://arxiv.org/pdf/1909.02108", publisher: "arXiv PDF (Stokes, Izaac, Killoran, Carleo); published in Quantum, 2020", note: "Opened 24 December 2026. Full text: definition of the quantum geometric tensor and Fubini–Study metric, the update g(θ)Δθ = −η∇L and the preference for solving the linear system, the block-diagonal covariance formula with one measurement setting per layer, the 2d + L evaluation count, the I/4 Fisher-information relation for real amplitudes, the imaginary-time limit, and the Z₁Z₂ benchmarks at 7, 9 and 11 qubits with 8192 shots." },
    { title: "Natural Gradient Works Efficiently in Learning", url: "https://mlanthology.org/neco/1998/amari1998neco-natural", publisher: "ML Anthology record of Neural Computation 10, 251–276 (1998), DOI 10.1162/089976698300017746", note: "Opened 24 December 2026. Record page: author Shun-ichi Amari, journal, volume, pages and DOI, and the abstract’s claims that the natural gradient gives the steepest direction, that online natural-gradient learning is Fisher efficient, and that it may ease the plateau phenomenon." },
    { title: "On the natural gradient for variational quantum eigensolver", url: "https://arxiv.org/abs/1909.05074", publisher: "arXiv (Naoki Yamamoto)", note: "Opened 24 December 2026. Abstract page: single author, submitted 11 September 2019, presented as simple case studies of the Stokes et al. natural-gradient method for VQE rather than a new algorithm." },
    { title: "Quantum natural gradient generalised to noisy and non-unitary circuits", url: "https://arxiv.org/abs/1912.08660", publisher: "arXiv (Koczor, Benjamin); Physical Review A 106, 062416 (2022)", note: "Opened 24 December 2026. Abstract page: submitted 18 December 2019, journal reference, extension to mixed states via completely positive maps, quantum Fisher information approximated through the Hilbert–Schmidt metric with modified error suppression by derangements and virtual distillation; no numbers in the abstract." },
    { title: "Simultaneous Perturbation Stochastic Approximation of the Quantum Fisher Information (full text)", url: "https://arxiv.org/pdf/2103.09232", publisher: "arXiv PDF (Gacon, Zoufal, Carleo, Woerner); DOI 10.22331/q-2021-10-20-567", note: "Opened 24 December 2026. Full text: two energy and four overlap evaluations per QN-SPSA step, running average, √(ḡḡ) + βI fix and step blocking, swap-test and compute-uncompute overlaps, 11- and 22-qubit two-design benchmarks with about 2.6 million against 2,100 circuits, and the LiH run on ibmq_montreal ending about 200 mH from exact." },
    { title: "Avoiding local minima in variational quantum eigensolvers with the natural gradient optimizer", url: "https://arxiv.org/abs/2004.14666", publisher: "arXiv (Wierichs, Gogolin, Kastoryano); DOI 10.1103/PhysRevResearch.2.043246", note: "Opened 24 December 2026. Abstract page: comparison of BFGS, Adam and natural gradient on the transverse-field Ising model and XXZ model, BFGS failures beyond about 20 spins, Adam trapped in local minima, natural gradient stable at higher cost per epoch, all optimisers worse when overparameterised." },
    { title: "Fisher Information in Noisy Intermediate-Scale Quantum Applications", url: "https://arxiv.org/abs/2103.15191", publisher: "arXiv (Johannes Jakob Meyer); DOI 10.22331/q-2021-09-09-539", note: "Opened 24 December 2026. Abstract page: a tutorial review of classical and quantum Fisher information, how to compute them on near-term devices, how noise affects them, and their uses in variational algorithms and quantum machine learning." },
    { title: "Accelerating VQEs with quantum natural gradient", url: "https://pennylane.ai/demos/tutorial_vqe_qng", publisher: "PennyLane demo (Maggie Li, Lana Bozanic, Sukin Sim), published November 2020", note: "Opened 24 December 2026. Demo page: single-qubit and four-qubit H₂ examples, step sizes 0.01 and 0.5, lam = 0.001 and block-diagonal metric for H₂, 17 QNG steps against 130 gradient-descent steps for H₂, and the stated caveat that each QNG step costs more circuit calls." },
    { title: "Source code for pennylane.optimize.qng", url: "https://docs.pennylane.ai/en/stable/_modules/pennylane/optimize/qng.html", publisher: "PennyLane documentation (Xanadu)", note: "Opened 24 December 2026. Source page: default step size 0.01, approx options block-diag (default), diag and None (full), lam default 0 added as λI, and the update applying the pseudo-inverse of the regularised metric to the gradient." },
    { title: "Quantum Natural Gradient optimizer on noisy platforms: QAOA as a case study", url: "https://arxiv.org/abs/2502.20288", publisher: "arXiv (Dell’Anna, Gomez-Lurbe, Perez, Ercolessi)", note: "Opened 24 December 2026. Abstract page: submitted 27 February 2025, QNG against vanilla gradient descent in QAOA for the transverse-field Ising model on noise models from Rydberg and superconducting device calibration data; faster average convergence and more robustness reported, no hardware run or numbers in the abstract." },
  ],
};
