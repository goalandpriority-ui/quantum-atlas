import type { DeepProfile } from "../deepTypes";

export const quantumAutoencoder: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What Romero, Olson and Aspuru-Guzik defined, and the hydrogen results",
      body: [
        "The 2016 paper (full text opened on arXiv) starts from an ensemble of pure states on n + k qubits, split into a register A of n qubits and a register B of k qubits. A parameterised unitary U acts on all of them; B is then discarded and replaced by fresh qubits B′ in a reference state |a⟩, and U† decodes. Their Figure 1 draws a 6-3-6 example: six input qubits, three latent qubits, six output qubits.",
        "They write two cost functions. C₁ is the average fidelity between each input and its decoded output, the quantity one actually cares about. C₂ is the average fidelity between the trash state of B after U and the reference |a⟩. Their key observation is that C₂ = 1 exactly when U|ψᵢ⟩ = |ψᵢᶜ⟩_A ⊗ |a⟩_B for every training state, which is perfect compression, so training can use C₂ alone and never run the decoder. They estimate C₂ with a swap test between the trash and a reference register, and, because C₂ approaches 1 near the optimum, they minimise log₁₀(1 − C₂) for numerical stability, with parameters restricted to [0, 4π) and random starting points.",
        "Their first test compressed ground states of molecular hydrogen in a minimal basis, mapped by Jordan–Wigner to 4 qubits. Six ground states at different bond lengths formed the training set and 44 others the test set. The paper explains why one qubit can suffice: the H₂ eigenvectors have support on only two computational basis states. For the 8-qubit Hubbard and H₄ cases it gives a symmetry argument instead: states with 4 particles in 8 modes live in a space of dimension C(8, 4) = 70, and log₂ 70 ≈ 6.13, so about 7 of the 8 qubits are needed for lossless compression (this page’s arithmetic matches the authors’ figure of about 7).",
      ],
      table: {
        caption: "Hydrogen-molecule compression in Romero, Olson and Aspuru-Guzik, Table I (arXiv:1612.02806, full text opened 27 December 2026). Values are the authors’ mean −log₁₀(1 − F), with minimum and maximum in brackets; larger is better. The authors give log₁₀ of chemical accuracy in hartree as −2.80.",
        headers: ["Circuit", "Latent qubits", "Set", "−log₁₀(1 − F)", "−log₁₀ energy error (Ha)"],
        rows: [
          ["A", "2", "Training", "6.96 (6.82–7.17)", "6.64 (6.27–7.06)"],
          ["A", "2", "Testing", "6.99 (6.81–7.21)", "6.76 (6.18–7.10)"],
          ["A", "1", "Training", "6.92 (6.80–7.07)", "6.60 (6.23–7.05)"],
          ["A", "1", "Testing", "6.96 (6.77–7.08)", "6.72 (6.15–7.05)"],
          ["B", "2", "Training", "6.11 (5.94–6.21)", "6.00 (5.78–6.21)"],
          ["B", "2", "Testing", "6.07 (5.91–6.21)", "6.03 (5.70–6.21)"],
          ["B", "1", "Training", "3.95 (3.53–5.24)", "3.74 (3.38–4.57)"],
          ["B", "1", "Testing", "3.81 (3.50–5.38)", "3.62 (3.35–4.65)"],
        ],
      },
      after: [
        "Read as infidelities, circuit A compresses H₂ to one qubit with 1 − F ≈ 10⁻⁶·⁹⁶ ≈ 1.1 × 10⁻⁷ on test states, and the weaker circuit B to about 10⁻³·⁸¹ ≈ 1.5 × 10⁻⁴ (this page’s conversion). Test and training errors are almost equal, as expected when the test states lie in the same two-dimensional subspace as the training states. The paper also used basin hopping, which needs no gradients, and reports that it took a similar number of cost evaluations to L-BFGS-B; for the larger Hubbard and H₄ cases the authors report that no circuit compressed the 2 × 2 Hubbard states below an error of 10⁻³.",
      ],
    },
    {
      heading: "Circuit families and how their parameter counts grow",
      body: [
        "The paper proposes two programmable circuits, both built from repeated unit cells. Circuit A applies a general two-qubit gate to every pair of qubits, 15 parameters per pair, so a unit cell on N qubits has 15N(N − 1)/2 parameters. Circuit B applies controlled general single-qubit rotations between every ordered pair, with single-qubit rotation layers at the start and end, for 3N(N − 1) + 6N parameters per unit cell. This page’s own example uses a far smaller real-valued ansatz: RY rotations on three qubits and a ring of three CNOTs per layer, 3(L + 1) angles for L layers.",
      ],
      table: {
        caption: "Parameters per unit cell for the two circuits of Romero and coauthors (formulas from the paper; counts computed by QuantumAtlas, 27 December 2026), next to this page’s ring ansatz at the depth that reached perfect compression.",
        headers: ["Total qubits N", "Circuit A: 15N(N − 1)/2", "Circuit B: 3N(N − 1) + 6N", "This page’s ring ansatz"],
        rows: [
          ["3", "45", "36", "18 (5 layers)"],
          ["4", "90", "60", "not used"],
          ["6", "225", "126", "not used"],
          ["8", "420", "216", "not used"],
        ],
      },
      after: [
        "The quadratic growth in N is mild in gate count but not in training cost: each parameter needs its own gradient estimate, and each estimate consumes fresh copies of every training state. Circuit A’s generality explains its better H₂ numbers; the price is roughly twice the parameters of circuit B at N = 8. Real-valued families like this page’s are enough only because the example states have real amplitudes; complex families need complex gates.",
      ],
    },
    {
      heading: "From trash fidelity to reconstruction fidelity: why f² ≤ f_rec ≤ f",
      body: [
        "The equivalence above concerns the perfect case. For imperfect encoders a short argument, written out here for this page, links the two cost functions state by state. Write the encoded state as U|ψ⟩ = √f |φ⟩|a⟩ + |r⟩, where (I ⊗ ⟨a|)|r⟩ = 0 and f is the trash fidelity. Decoding replaces the trash by |a⟩, giving the output ρ_A ⊗ |a⟩⟨a| before U†, with ρ_A the latent state after the trash is traced out.",
        "The reconstruction fidelity is then f_rec = ⟨ψ|U†(ρ_A ⊗ |a⟩⟨a|)U|ψ⟩ = f⟨φ|ρ_A|φ⟩. Since ρ_A contains the term f|φ⟩⟨φ| plus other positive terms, ⟨φ|ρ_A|φ⟩ lies between f and 1. Hence f² ≤ f_rec ≤ f. Averaged over the ensemble this gives C₁ ≤ C₂, consistent with the statement in the 2016 paper, and it shows that pushing C₂ towards 1 forces C₁ towards 1 as well.",
        "The table checks the inequality on this page’s leaky family at δ = 0.3 (defined in the worked example), after training the 18-angle encoder to the eigenvalue ceiling.",
      ],
      table: {
        caption: "Per-state trash and reconstruction fidelities for the δ = 0.3 family, QuantumAtlas NumPy/SciPy computation run on 27 December 2026. The D column is the sign of the Dicke component.",
        headers: ["θ", "D sign", "Trash fidelity f", "Lower bound f²", "Reconstruction f_rec"],
        rows: [
          ["0°", "+", "0.9366", "0.8772", "0.9264"],
          ["22.5°", "−", "0.8891", "0.7905", "0.8741"],
          ["45°", "+", "0.9437", "0.8906", "0.9260"],
          ["67.5°", "−", "0.8891", "0.7905", "0.8283"],
          ["90°", "+", "0.9366", "0.8772", "0.8879"],
        ],
      },
      after: [
        "Two states with the same trash fidelity, 0.8891, are rebuilt with different fidelities, 0.8741 and 0.8283, because the leftover weight lands in different places in the latent qubit. The averages are 0.9191 for trash and 0.8885 for reconstruction, so the cheap training signal overstates the reconstruction quality by about 0.03 here. All five rows satisfy the bound.",
      ],
    },
    {
      heading: "The eigenvalue ceiling and the Schmidt picture",
      body: [
        "Because the average trash fidelity is linear in the input states, it depends only on the ensemble average ρ̄ = Σ pᵢ|ψᵢ⟩⟨ψᵢ|. Ma and coauthors (2020, full text opened) prove that the best value over all unitaries is the sum of the N_B largest eigenvalues of ρ̄, where N_B = 2ⁿ is the latent dimension, and that a perfect autoencoder exists exactly when the number of linearly independent inputs is at most N_B. Huang and coauthors state the same rank condition for their photonic experiment.",
        "A quick consequence: Q orthogonal, equally weighted states compressed into one qubit (N_B = 2) can reach at best 1, 0.6667, 0.5 and 0.25 for Q = 2, 3, 4 and 8, the N_B/Q rule Ma and coauthors give (values computed here). The optimum is reached by any unitary that sends the top N_B eigenvectors of ρ̄ to the states with blank trash, which is what quantum principal component analysis would identify.",
        "The Schmidt decomposition gives the same answer from another side. Attach a label register and form |Ψ⟩ = Σ √pᵢ |i⟩|ψᵢ⟩. Its Schmidt coefficients across label and data register are the square roots of the eigenvalues of ρ̄, so the Schmidt rank is the number of latent dimensions needed, and dropping the smallest Schmidt terms is the best possible lossy compression. For this page’s GHZ–W family the matrix with rows √(1/5)·ψᵢ has singular values 0.8611 and 0.5085, whose squares, 0.7414 and 0.2586, are exactly the two non-zero eigenvalues of ρ̄.",
        "Romero and coauthors add the information-theoretic caveat: the von Neumann entropy of the ensemble limits noiseless compression, and they note that estimating that entropy is QSZK-complete in general, so one cannot expect to read off the compressibility of an unknown source cheaply. Later work by Ma, Mooney, Petersen, Hollenberg and Dong replaces the pure reference with a mixture of |0⟩⟨0| and the maximally mixed state; they report that their pure-reference bound is the same eigenvalue sum and that the mixed-reference versions exceed it for thermal states in simulation, which is possible because the bound is derived for a pure reference state.",
      ],
    },
    {
      heading: "Worked example: five GHZ–W superpositions in one qubit, traced",
      body: [
        "The training family is |ψ(θ)⟩ = cos θ|GHZ⟩ + sin θ|W⟩ with θ = 0°, 22.5°, 45°, 67.5° and 90°, each with weight 1/5. Because the cross terms do not cancel for these angles, ρ̄ has two unequal non-zero eigenvalues, 0.7414 and 0.2586, rather than two halves. Qubit 0 is latent; qubits 1 and 2 are trash with reference |00⟩, so the blank-trash basis states are |000⟩ and |100⟩.",
        "The encoder alternates a layer of RY rotations with a CNOT ring (0→1, 1→2, 2→0) and ends with one more RY layer. Each depth was trained from 20 random starts with SciPy’s BFGS on the exact average trash fidelity.",
      ],
      table: {
        caption: "Depth against achieved fidelity for the GHZ–W family, QuantumAtlas NumPy/SciPy computation run on 27 December 2026 (best of 20 starts). The ceiling for one latent qubit is 1 because ρ̄ has rank 2.",
        headers: ["Layers L", "Angles", "Average trash fidelity", "Worst-case trash fidelity", "Worst-case reconstruction"],
        rows: [
          ["1", "6", "0.7939", "0.5755", "0.5051"],
          ["2", "9", "0.8908", "0.8090", "0.7133"],
          ["3", "12", "0.9204", "0.8316", "0.7247"],
          ["4", "15", "0.9918", "0.9841", "0.9786"],
          ["5", "18", "1 − 2 × 10⁻¹¹", "1.0000", "1.0000"],
          ["6", "21", "1 − 1 × 10⁻¹¹", "1.0000", "1.0000"],
        ],
      },
      bullets: [
        "Input check, θ = 1.0 rad (not a training angle): amplitudes cos 1/√2 = 0.3821 on |000⟩ and |111⟩, sin 1/√3 = 0.4858 on |001⟩, |010⟩ and |100⟩.",
        "After the 5-layer encoder: amplitude −0.2799 on |000⟩ and −0.9600 on |100⟩; every other amplitude is below 3 × 10⁻⁶ in size. Trash fidelity 1.0000.",
        "Latent qubit: the compressed state is −0.2799|0⟩ − 0.9600|1⟩, two real numbers that, with U†, specify the original three-qubit state.",
        "Generalisation: θ = 0.3 and θ = 2.5 rad also give trash and reconstruction fidelity 1.0000; the encoder learned the plane, not the training angles.",
        "Outside the plane: the Dicke state and |011⟩ give trash fidelity 0.0000; |000⟩ gives 0.5000, which equals its weight in the span of GHZ and W, and is rebuilt with fidelity 0.3411.",
        "Classical cross-check: building U directly from the eigenvectors of ρ̄ gives average trash fidelity 1.0000 with no training at all.",
      ],
      after: [
        "The example differs from the circuits in the Variational Circuit Expressivity lesson, which studies gradient variance of random layered circuits, and from the overlap scores on the Quantum Anomaly Detection page. Here the point is that an ansatz can be too shallow for a task that is exactly solvable: three layers stall at 0.92 for every one of 20 starts, while four and five layers succeed.",
      ],
    },
    {
      heading: "When the family leaks into a third direction",
      body: [
        "To see the ceiling at work, add a component along the Dicke state D = (|011⟩ + |101⟩ + |110⟩)/√3 with alternating sign: |ψₖ⟩ ∝ cos θₖ|GHZ⟩ + sin θₖ|W⟩ + (−1)ᵏ δ|D⟩, normalised, with the same five angles. For δ > 0 the average state has rank 3, so one latent qubit can no longer hold the family exactly. For each δ the 18-angle encoder was retrained from 12 starts.",
      ],
      table: {
        caption: "Eigenvalues of ρ̄, the one-qubit ceiling λ₁ + λ₂, the trained result and the ensemble entropy for the leaky family, QuantumAtlas NumPy/SciPy computation run on 27 December 2026.",
        headers: ["δ", "λ₁", "λ₂", "λ₃", "Ceiling λ₁ + λ₂", "Trained trash fidelity", "Average reconstruction", "Entropy S(ρ̄), bits"],
        rows: [
          ["0.0", "0.7414", "0.2586", "0.0000", "1.0000", "1.0000", "1.0000", "0.8246"],
          ["0.1", "0.7343", "0.2560", "0.0097", "0.9903", "0.9903", "0.9876", "0.8955"],
          ["0.2", "0.7136", "0.2486", "0.0378", "0.9622", "0.9622", "0.9525", "1.0251"],
          ["0.3", "0.6818", "0.2372", "0.0809", "0.9191", "0.9191", "0.8885", "1.1627"],
          ["0.5", "0.5983", "0.2069", "0.1948", "0.8052", "0.8052", "0.7200", "1.3734"],
          ["0.8", "0.4845", "0.3578", "0.1577", "0.8423", "0.8423", "0.7659", "1.4572"],
        ],
      },
      code: {
        caption: "Training the 18-angle encoder on the δ = 0.3 family and comparing with the eigenvalue ceiling. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: trained trash fidelity 0.9191, bound λ1+λ2 = 0.9191",
        lines: [
          "import numpy as np; from scipy.optimize import minimize",
          "k = lambda b: np.eye(8)[int(b, 2)]",
          "GHZ = (k('000') + k('111')) / 2**0.5",
          "W = (k('001') + k('010') + k('100')) / 3**0.5",
          "D2 = (k('011') + k('101') + k('110')) / 3**0.5",
          "ry = lambda t: np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]])",
          "X, P0, P1, I = np.array([[0, 1], [1, 0]]), np.diag([1, 0]), np.diag([0, 1]), np.eye(2)",
          "def cx(c, t):",
          "    a, b = [I]*3, [I]*3; a[c] = P0; b[c] = P1; b[t] = X",
          "    return np.kron(np.kron(a[0], a[1]), a[2]) + np.kron(np.kron(b[0], b[1]), b[2])",
          "RING = cx(2, 0) @ cx(1, 2) @ cx(0, 1)",
          "def enc(p):                      # 5 layers of RY + CNOT ring, final RY layer",
          "    U = np.eye(8)",
          "    for a, b, c in p.reshape(6, 3):",
          "        U = np.kron(np.kron(ry(a), ry(b)), ry(c)) @ U",
          "        U = RING @ U",
          "    return RING.T @ U            # undo the last ring: 18 angles, 5 rings",
          "th = np.pi/8 * np.arange(5)",
          "S = [(np.cos(t)*GHZ + np.sin(t)*W + 0.3*(-1)**i*D2) for i, t in enumerate(th)]",
          "S = [s / np.linalg.norm(s) for s in S]",
          "cost = lambda p: 1 - np.mean([(enc(p) @ s)[[0, 4]] @ (enc(p) @ s)[[0, 4]] for s in S])",
          "rng = np.random.default_rng(27)",
          "best = min((minimize(cost, rng.uniform(0, 6.3, 18)) for _ in range(12)), key=lambda r: r.fun)",
          "lam = np.sort(np.linalg.eigvalsh(sum(np.outer(s, s) for s in S) / 5))[::-1]",
          "print(f'trained trash fidelity {1-best.fun:.4f}, bound λ1+λ2 = {lam[0]+lam[1]:.4f}')",
        ],
      },
      after: [
        "Three things stand out. First, training reaches the ceiling to four decimals in every row, so beyond five layers the loss is entirely the data’s fault. Second, the ceiling is not monotone in δ: at δ = 0.8 the Dicke direction is strong enough that the second eigenvalue grows again and the ceiling recovers to 0.8423. Third, the entropy crosses 1 bit near δ = 0.2, a reminder that no scheme, even one compressing many copies together, could hold these states noiselessly in one qubit each. Moving to two latent qubits (a 3-to-2 compression) makes every row lossless, since rank 3 is at most 4; at δ = 0.5 the sum of the top four eigenvalues is 1.0000.",
      ],
    },
    {
      heading: "Reading the cost on a device: direct readout, swap tests and local costs",
      body: [
        "With a computational-basis reference, the trash fidelity is simply the probability that all k trash qubits read 0. Each shot is a Bernoulli trial, so the standard error after N shots is √(f(1 − f)/N). A swap test against a reference register accepts with probability (1 + f)/2, and its estimate 2P − 1 has variance (1 − f²)/N. Near the end of training, where it matters, the difference is a factor close to 2: for a standard error of 10⁻³, direct readout needs 9,900 shots at f = 0.99 and 999 at f = 0.999, against 19,900 and 1,999 for the swap test (this page’s arithmetic). The general overlap-estimation trade-offs are on the Swap Test page.",
        "The global cost 1 − P(all trash qubits read 0) is what Cerezo, Sone, Volkoff, Cincio and Coles call a global cost. Their abstract (opened) proves that such costs have exponentially vanishing gradients even for shallow alternating layered circuits, while local costs, built from single-qubit observables, vanish at worst polynomially at depth O(log n), and they illustrate this with autoencoder simulations of up to 100 qubits. The local version averages, over the trash qubits, the probability that each one reads 1.",
        "The two costs bound each other: C_L ≤ C_G ≤ k·C_L, by the union bound. On this page’s δ = 0.5 family after training, C_G = 0.1948 and C_L = 0.1540, inside the window 0.1540 to 0.3079. For 2,000 random real orthogonal encoders on the GHZ–W family the mean global cost was 0.7528 and the mean local cost 0.5039, close to 1 − 2/8 = 0.75 and 1 − 1/2 = 0.5 expected for a random encoder that ignores the data. At three qubits neither cost has a plateau problem; the gap grows with k, which is why the local cost is the one to train on wide registers.",
      ],
    },
    {
      heading: "Denoising: Bondarenko and Feldmann’s network",
      body: [
        "Bondarenko and Feldmann (full text opened; Physical Review Letters 124, 130502, 31 March 2020) use a different building block. Each neuron is a qubit; layers are connected by unitaries following the quantum neural network of Beer and coauthors, and each layer’s state is obtained by tracing out the previous one. Their bracket notation gives the qubits per layer: the main network is [4, 2, 1, 2, 4], with a one-qubit bottleneck, plus a [3, 1, 3] network for phase-carrying GHZ states and a stacked [4, 1, 4, 1, 4].",
        "The training trick sidesteps the need for clean data. Because of no-cloning, each training pair consists of two independently noisy copies of the same target; the network is trained so that its output from one copy matches the other, with cost 1 minus the average fidelity, and success is judged afterwards against the clean target. They used 200 training pairs for the 4-qubit experiments, optimised with the Nadam gradient method in MATLAB.",
        "For a sense of scale: a 4-qubit GHZ state hit by independent spin flips with probability p per qubit keeps fidelity (1 − p)⁴ + p⁴ with the clean state, since only no flips or all four flips leave it unchanged; that is 0.6562, 0.4112 and 0.2482 at p = 0.1, 0.2 and 0.3 (this page’s arithmetic). The authors report almost ideal denoising up to p = 0.3 and virtually perfect denoising of random unitary noise up to strength q = 0.375. In their combined example, spin flips with p = 0.2 followed by unitary noise with q = 0.3, the average fidelity rose from 0.058 to 0.953 with spread 0.006. Their journal abstract adds W, Dicke and cluster states.",
      ],
      bullets: [
        "What it shows: a bottleneck network can learn a noise-free subspace from noisy examples alone, in simulation, for 3 and 4 qubits.",
        "What it does not show: a hardware run, or a comparison with an error-correcting code or a symmetric-subspace projection designed by hand. The authors note that training costs far more than testing and attribute failures beyond about p = 0.3 to finite training precision and sample effects.",
      ],
    },
    {
      heading: "Hardware demonstrations, side by side",
      body: [
        "Every experiment so far has used inputs of at most three qubits or one qutrit. The table lists what each team reports, in their own measures, which are not directly comparable: junk-mode occupation, encode-decode fidelity and median fidelity measure different things.",
      ],
      table: {
        caption: "Published quantum-autoencoder experiments, from the papers opened on 27 December 2026. Values are the authors’ reported figures.",
        headers: ["Team (arXiv year)", "Platform", "Task", "Reported result", "Limits stated or visible"],
        rows: [
          ["Pepper, Tischler, Pryde (2018)", "Heralded single photons, polarisation and path, 3 modes", "Qutrit into qubit, trained by wave-plate gradient steps", "Junk-mode occupation 0.03 ± 0.02 on 20 new states with 2 training states; 0.4 ± 0.3 with 1", "Only the encoder built; no direct fidelity measurement; about 90 minutes of training"],
          ["Ding, Lamata, Sanz, Chen, Solano (2018)", "Rigetti cloud processor, up to 3 qubits", "Two-qubit input to one qubit via a quantum adder", "Encode-decode fidelity 0.8119 to 0.9940 for the genetic-algorithm version; 0.4550 to 0.9949 for the basis adder", "CNOT counts differ between the paper’s tables"],
          ["Huang and 8 coauthors (2019)", "Photons, polarisation and path, 16-parameter two-qubit gate", "Two two-qubit states into one qubit", "Infidelity approaching 0 after 150 iterations; average gate fidelity of the device 0.9532 ± 0.0006", "Two input states per run"],
          ["Ma and 6 coauthors (2020)", "Same photonic platform", "Two two-qubit states into one qubit", "Fidelities near 1 within 160 iterations", "Two cases only"],
          ["Patel and 6 coauthors (2022)", "IBM Casablanca (Falcon processor)", "2 × 4 bars-and-stripes images, 3 qubits into 2", "Median fidelity 0.37 on device against 0.68 in simulation", "Average job 68.27 s, of which queue 46.09 s"],
          ["Ma, Mooney, Petersen, Hollenberg, Dong (2023)", "IBM ibmq_quito, 4 of 5 qubits", "2 qubits into 1 and back, pure and mixed references", "Means over 6 repetitions of 8,192 shots, shown in figures", "Gap from simulation grows for some thermal and Werner states"],
        ],
      },
      after: [
        "Patel and coauthors also give the cost of a full hardware training run: 500 jobs per epoch, 20,000 jobs for 40 epochs, each with up to 8,192 shots. At their average of 68.27 seconds per job that is about 379 hours of wall-clock time, or about 123 hours without queueing (this page’s arithmetic from their figures). None of the experiments used the compressed qubits for anything afterwards, such as storage or transmission, so the practical benefit of compression remains untested.",
      ],
    },
    {
      heading: "Open questions, and how to read a quantum-autoencoder claim",
      body: [
        "The algorithm’s ceiling is known exactly, which makes claims unusually easy to check. The questions that remain are about getting there, at size, with real devices and real data.",
      ],
      bullets: [
        "Ask for the spectrum. Any reported trash fidelity should be compared with the sum of the top 2ⁿ eigenvalues of the training ensemble; a result far below it says the ansatz or optimiser failed, and a result above it means the reference state was not pure or the numbers are wrong.",
        "Check what was held out. Test states drawn from the same subspace as the training states will always compress; a meaningful test includes states the source produces that the training set did not span.",
        "Distinguish the two fidelities. A paper reporting trash fidelity is reporting the upper end of the window f² ≤ f_rec ≤ f; ask for the reconstruction fidelity too.",
        "Count copies and wall-clock time. Each cost evaluation uses fresh copies of every training state; the IBM Casablanca study needed roughly 20,000 jobs for one training run.",
        "Look for the classical shortcut. If the states have a known classical description, diagonalising ρ̄ gives the optimal encoder directly, as in this page’s example; the quantum loop is only needed when the states arrive as physical copies.",
        "Open problem: scaling training beyond a handful of qubits without barren plateaus, which favours local costs and shallow, structured circuits such as convolutional ones.",
        "Open problem: showing an end-to-end benefit, for example fewer qubits in a quantum memory or link, after paying for the encoder and decoder gates and their errors.",
      ],
    },
  ],
  refs: [
    { title: "Quantum autoencoders for efficient compression of quantum data", url: "https://arxiv.org/pdf/1612.02806", publisher: "arXiv (J. Romero, J. P. Olson, A. Aspuru-Guzik, Harvard University)", note: "Opened 27 December 2026. Full text: checked the n + k qubit setup and 6-3-6 figure, cost functions C₁ and C₂ and the equivalence condition, the swap-test estimate, minimisation of log₁₀(1 − C₂), the parameter formulas 15n(n − 1)/2 and 3n(n − 1) + 6n, the H₂ set-up (6 training and 44 test states) and Table I values, the C(8, 4) symmetry argument and the von Neumann entropy remark. The abstract page (arXiv:1612.02806v1) gives the 8 December 2016 submission and DOI 10.1088/2058-9565/aa8072." },
    { title: "Quantum autoencoders for efficient compression of quantum data (journal page)", url: "https://iopscience.iop.org/article/10.1088/2058-9565/aa8072", publisher: "IOP Publishing, Quantum Science and Technology", note: "Opened 27 December 2026. Checked the journal, volume 2 number 4, article 045001, published 18 August 2017." },
    { title: "Quantum autoencoders to denoise quantum data", url: "https://arxiv.org/pdf/1910.09169", publisher: "arXiv (D. Bondarenko, P. Feldmann, Leibniz Universität Hannover); Physical Review Letters 124, 130502", note: "Opened 27 December 2026. Full text: checked the [4,2,1,2,4], [3,1,3] and [4,1,4,1,4] networks, the noisy-pair training cost, 200 training pairs, the spin-flip and random unitary noise models, denoising up to p = 0.3 and q = 0.375, and the combined-noise example (0.058 to 0.953). The APS page for DOI 10.1103/PhysRevLett.124.130502 gives publication on 31 March 2020 and lists GHZ, W, Dicke and cluster states in the abstract." },
    { title: "Experimental Realization of a Quantum Autoencoder: The Compression of Qutrits via Machine Learning", url: "https://arxiv.org/pdf/1810.01637", publisher: "arXiv (A. Pepper, N. Tischler, G. J. Pryde, Griffith University); DOI 10.1103/PhysRevLett.122.060501", note: "Opened 27 December 2026. Full text: checked the three-mode polarisation and path encoding, wave-plate gradient training, junk-mode occupations (0.03 ± 0.02 with two training states, 0.4 ± 0.3 with one, 0.02 ± 0.02 with three), the roughly 90-minute training time, fidelity taken as 1 − P_j, and that only the encoder was implemented. The abstract page gives the 3 October 2018 submission and the DOI." },
    { title: "Experimental Implementation of a Quantum Autoencoder via Quantum Adders", url: "https://arxiv.org/pdf/1807.10643.pdf", publisher: "arXiv (Y. Ding, L. Lamata, M. Sanz, X. Chen, E. Solano)", note: "Opened 27 December 2026. Full text: checked the Rigetti cloud runs on up to three qubits, the two-qubit to one-qubit autoencoder, encode-decode fidelities in Tables III and V (0.4550 to 0.9949 and 0.8119 to 0.9940), and the inconsistent CNOT counts between tables." },
    { title: "Realization of a quantum autoencoder for lossless compression of quantum data", url: "https://www.arxiv.org/pdf/1903.08699", publisher: "arXiv (C.-J. Huang and 8 coauthors, USTC, Nanjing University, UNSW Canberra); DOI 10.1103/PhysRevA.102.032412", note: "Opened 27 December 2026. Full text (v3): checked the polarisation and path encoding, 16-parameter two-qubit device, perturbation-based gradient training, infidelity approaching 0 after 150 iterations, the average gate fidelity 0.9532 ± 0.0006 and the rank condition for lossless compression. The abstract page (v1) gives the 20 March 2019 submission and the DOI." },
    { title: "On compression rate of quantum autoencoders: Control design, numerical and experimental realization", url: "https://arxiv.org/pdf/2005.11149", publisher: "arXiv (H. Ma and 6 coauthors: C.-J. Huang, G.-Y. Xiang, C. Chen, D. Dong, Y. Wang, R.-B. Wu)", note: "Opened 27 December 2026. Full text: checked Corollary 6 (maximum average trash fidelity equals the sum of the N_B largest eigenvalues of ρ), Theorem 8 (perfect compression iff the number of linearly independent inputs is at most N_B), the N_B/Q example for orthogonal inputs, and the photonic experiment reaching fidelities near 1 within 160 iterations." },
    { title: "Quantum autoencoders using mixed reference states", url: "https://arxiv.org/html/2309.15582v2", publisher: "arXiv (H. Ma, G. J. Mooney, I. R. Petersen, L. C. L. Hollenberg, D. Dong)", note: "Opened 27 December 2026. Full HTML text: checked the pure-reference bound as a sum of the d_B largest eigenvalues, the mixed reference p_r|0⟩⟨0| + (1 − p_r)I/d_A, simulation results exceeding the pure bound for thermal states, and the ibmq_quito runs (4 of 5 qubits, 8,192 shots, 6 repetitions)." },
    { title: "Information loss and run time from practical application of quantum data compression", url: "https://arxiv.org/pdf/2203.11332", publisher: "arXiv (S. Patel and 6 coauthors, Air Force Research Laboratory and partners)", note: "Opened 27 December 2026. Full text: checked the 3-to-2 qubit bars-and-stripes task on IBM Casablanca, median fidelity 0.37 on device against 0.68 in simulation, 500 jobs per epoch and 20,000 jobs for 40 epochs with up to 8,192 shots, and job timing (queue 46.09 s, total 68.27 s)." },
    { title: "Cost Function Dependent Barren Plateaus in Shallow Parametrized Quantum Circuits", url: "https://arxiv.org/abs/2001.00550", publisher: "arXiv (M. Cerezo, A. Sone, T. Volkoff, L. Cincio, P. J. Coles); DOI 10.1038/s41467-021-21728-w", note: "Opened 27 December 2026. Abstract page: checked exponentially vanishing gradients for global costs even at shallow depth, at worst polynomial decay for local costs at O(log n) depth for alternating layered ansätze of local 2-designs, and the quantum autoencoder simulations of up to 100 qubits." },
  ],
};
