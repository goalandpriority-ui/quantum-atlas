import type { DeepProfile } from "../deepTypes";

export const quantumBornMachine: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "The two 2018 papers: a benchmark by likelihood and a differentiable kernel loss",
      body: [
        "Both founding papers define the same object. A circuit U(θ) with a fixed layout acts on |0…0⟩, and measuring all n qubits in the computational basis returns the string x with probability p_θ(x) = |⟨x|U(θ)|0…0⟩|². Binary data are mapped one bit per qubit. What differs is the job each paper gave the model and the loss each one minimised.",
        "Benedetti, Garcia-Pintos, Perdomo, Leyton-Ortega, Nam and Perdomo-Ortiz (full text of arXiv 1801.07686 read) treat learning as a benchmark of shallow hardware. Their circuits alternate layers of three Euler rotations per qubit with Mølmer–Sørensen XX gates on an all-to-all, chain or star graph, so an all-to-all entangling layer carries N(N − 1)/2 angles and a chain or star layer N − 1. They minimise a clipped negative log-likelihood, −(1/D) Σ ln max(ε, p_θ(x⁽ᵈ⁾)) over the D training strings, with ε = 10⁻⁸ so that a pattern never yet sampled does not make the cost infinite. The optimiser is a global-best particle swarm with twice as many particles as angles, and each probability estimate uses 1,000 samples.",
        "For bars and stripes they define the qBAS score. Precision p is the fraction of samples that are valid patterns; recall r is the number of distinct valid patterns seen divided by the number of patterns N_BAS = 2ⁿ + 2ᵐ − 2; the score is the F1 value 2pr/(p + r). The number of reads is set by the coupon-collector expectation N_BAS · H(N_BAS), where H is the harmonic number. For the 2 × 2 set that is 6 × 2.45 = 14.7 reads; for 3 × 3 it is 14 × 3.252 = 45.5, which matches the 46 reads in their Table I (both checked by computation for this page).",
        "Liu and Wang (full text of arXiv 1804.04168 read) wanted a loss that needs only samples and a gradient that a device can estimate. Their circuits alternate Rz·Rx·Rz rotations on every qubit with CNOT layers whose pairs follow a Chow–Liu tree, the maximum spanning tree of the mutual information between bits in the data. The angle count they give is (3d + 1)n, which for their 9-qubit, depth-10 runs is 279. The loss is the squared maximum mean discrepancy (MMD) under a sum of Gaussian kernels on bit strings, with bandwidths σ = 0.5, 1, 2 and 4 for bars and stripes.",
      ],
      table: {
        caption: "The two founding studies side by side, as the authors report them (full texts of arXiv 1801.07686 and arXiv 1804.04168).",
        headers: ["Feature", "Benedetti and colleagues (2018–2019)", "Liu and Wang (2018)"],
        rows: [
          ["Entangling gates", "Mølmer–Sørensen XX on all-to-all, chain or star graphs", "CNOTs on a Chow–Liu tree built from the data"],
          ["Loss", "Clipped negative log-likelihood, ε = 10⁻⁸", "Squared MMD, sum of Gaussian kernels"],
          ["Optimiser", "Particle swarm, gradient-free", "L-BFGS-B or Adam with unbiased gradients; CMA-ES for comparison"],
          ["Largest bars and stripes trained", "2 × 2 on 4 qubits (3 × 3 counted only)", "3 × 3 on 9 qubits, depth 10, 279 angles"],
          ["Best reported result", "Scores shown in their Figure 2; all-to-all beat star and chain", "Valid rate 99.9% with exact gradients; 88.6% with 2,000 samples per estimate"],
          ["Hardware", "Ion trap at the University of Maryland", "None; classical simulation only"],
        ],
      },
      after: [
        "Liu and Wang also report that gradient-free CMA-ES matched Adam only with exact probabilities and degraded with 2,000 or 20,000 samples per estimate, and that KL divergence, computed for analysis, moved with the MMD. Their own discussion notes that the bars-and-stripes training set contains every valid pattern, so the test is of memorisation.",
      ],
    },
    {
      heading: "The MMD loss and its ±π/2 gradient, written out for this page’s circuit",
      body: [
        "Write the model and data distributions as vectors p and π over the 2ⁿ strings, and K for the kernel matrix K(x, y). The squared MMD is L(θ) = Σₓ Σᵧ (p(x) − π(x)) K(x, y) (p(y) − π(y)). In practice each sum is an average over samples: model–model pairs, model–data pairs and data–data pairs. Nothing in the formula needs the probability of a single string, which is the point.",
        "For a gate exp(−iθG/2) whose generator G has eigenvalues ±1, such as RY, every Born probability is a sinusoid in θ with period 2π, and its derivative is exact: ∂p(x)/∂θ = [p₊(x) − p₋(x)]/2, where p₊ and p₋ come from the same circuit with θ shifted by +π/2 and −π/2. Because L is quadratic in p, ∂L/∂θ = 2 Σₓ Σᵧ ∂p(x)/∂θ · K(x, y) · (p(y) − π(y)). Liu and Wang’s Eq. 2 is the sample-average form of this: kernel expectations between shifted-circuit samples and ordinary samples or data.",
        "For this page the kernel is K(x, y) = (1/3) Σ exp(−d(x, y)/(2σ)) over σ = 0.25, 1 and 4, with d the Hamming distance (the squared Euclidean distance between bit vectors). The parameter-shift gradient of the 12-angle circuit at a random point agreed with central finite differences to 5.1 × 10⁻¹¹. Over 200 random starting points its median absolute component was 0.021.",
        "Shots set a floor on what one MMD estimate can resolve. If the model were exactly right and its distribution were estimated from N shots, the expected plug-in squared MMD would be trace(KΣ)/N, where Σ = diag(π) − ππᵀ. For the bars-and-stripes target that is 0.0053 at N = 100, 5.3 × 10⁻⁴ at N = 1,000 and 5.3 × 10⁻⁵ at N = 10,000. The 1,000-shot training run below still ended at an exact MMD of 7.1 × 10⁻⁵, below that single-estimate floor, because shot noise in successive gradients averages out over 300 steps.",
      ],
    },
    {
      heading: "2 × 2 bars and stripes: the structure a model has to capture",
      body: [
        "With pixels a b above c d and the string read as abcd, the six patterns are 0000 (blank), 1111 (full), 1100 and 0011 (one row on), and 1010 and 0101 (one column on). The set has three properties that decide which models can fit it. Every pixel is on in exactly half the patterns. The pixel pairs in the same row or column are positively correlated, ⟨ZₐZᵦ⟩ = +1/3 with Z = +1 for a 0 bit, while the diagonal pairs (a, d) and (b, c) have −1/3. And every pattern has an even number of lit pixels: the set is the eight even-parity strings minus the two diagonals 0110 and 1001, so the product of all four Z values is +1 for every pattern.",
        "The first property kills every model of independent pixels: its best fit, by likelihood or by MMD, is the product of four fair coins, the uniform distribution over 16 strings. A depth-0 circuit, RY on each qubit and no entangling gates, is exactly this family, and 40 L-BFGS-B restarts on it found nothing better. The second and third properties are pairwise and four-body correlations; a classical model with pairwise couplings can produce them.",
      ],
      table: {
        caption: "Models fitted to 2 × 2 bars and stripes, computed for this page on 27 December 2026 (exact probabilities; KL is from data to model, in nats; the pairwise Ising model is p(x) ∝ exp(Σ hₐZₐ + Σ Jₐᵦ ZₐZᵦ) fitted by maximum likelihood).",
        headers: ["Model", "Free parameters", "KL(π‖p)", "Mass on valid patterns", "Squared MMD"],
        rows: [
          ["Independent pixels (and the depth-0 circuit)", "4", "0.9808", "0.3750", "0.0318"],
          ["Circuit, one CNOT ring (best of 40 restarts)", "8", "0.3326", "0.7206", "0.0067"],
          ["Circuit, two CNOT rings (Adam, seed 0, 300 steps)", "12", "0.0021", "0.9979", "4.3 × 10⁻⁷"],
          ["Circuit, three CNOT rings (median of 10 seeds)", "16", "0.0043", "0.9957", "1.8 × 10⁻⁶"],
          ["Classical pairwise Ising model", "10", "below 10⁻⁷", "above 0.9999999", "below 10⁻¹¹"],
        ],
      },
      after: [
        "The pairwise model reaches its fit with couplings of size 9.3 where the optimiser stopped: the six patterns get probability 1/6 each and the diagonals about 7 × 10⁻³⁴. The exact fit needs couplings growing without bound, but the point stands. On this data set a 10-parameter classical model is as good as any circuit, so the example illustrates how a Born machine learns, not why one would use it.",
      ],
    },
    {
      heading: "Training trace of the 12-angle circuit, exact and with 1,000 shots per circuit",
      body: [
        "The circuit starts at |0000⟩ and applies RY to every qubit, a ring of CNOTs (0→1, 1→2, 2→3, 3→0), a second RY layer, the ring again and a final RY layer. Angles start uniformly at random in [0, 2π) (NumPy generator, seed 0). Adam uses step 0.1 and the usual decay rates 0.9 and 0.999. In the exact run every probability is computed from the state vector; in the shot run each of the 25 circuits per step is sampled 1,000 times and the gradient uses those counts, while the table reports the exact loss of the angles reached.",
      ],
      table: {
        caption: "Loss, KL divergence and valid mass against Adam step, computed for this page (seed 0; the 1,000-shot columns report the exact values for the angles that shot-based training reached).",
        headers: ["Step", "MMD, exact run", "KL, exact run", "Valid mass, exact run", "KL, 1,000 shots", "Valid mass, 1,000 shots"],
        rows: [
          ["0", "0.0969", "1.9984", "0.4430", "1.9984", "0.4430"],
          ["10", "0.0323", "1.2963", "0.6236", "1.1937", "0.6426"],
          ["25", "0.0134", "0.4356", "0.6708", "0.4657", "0.6550"],
          ["50", "0.0091", "0.3473", "0.7153", "0.3680", "0.7040"],
          ["75", "0.0083", "0.3895", "0.6837", "0.3889", "0.6819"],
          ["100", "0.0078", "0.3656", "0.6980", "0.3642", "0.7091"],
          ["150", "0.0027", "0.1726", "0.8415", "0.1851", "0.8368"],
          ["200", "2.4 × 10⁻⁴", "0.0488", "0.9524", "0.0700", "0.9339"],
          ["250", "1.7 × 10⁻⁶", "0.0043", "0.9957", "0.0281", "0.9726"],
          ["300", "4.3 × 10⁻⁷", "0.0021", "0.9979", "0.0090", "0.9913"],
        ],
      },
      code: {
        caption: "The exact-gradient run in 25 lines. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Output: MMD 4.27e-07  KL 0.0021  valid 0.9979",
        lines: [
          "import numpy as np; n, L = 4, 2",
          "X = (np.arange(16)[:, None] >> np.arange(3, -1, -1)) & 1          # bits a b c d",
          "bas = [int(x, 2) for x in [\"0000\", \"0011\", \"0101\", \"1010\", \"1100\", \"1111\"]]",
          "pi_t = np.zeros(16); pi_t[bas] = 1 / 6                              # target",
          "D = (X[:, None, :] != X[None, :, :]).sum(-1)                        # Hamming distance",
          "K = np.mean([np.exp(-D / (2 * s)) for s in (0.25, 1.0, 4.0)], axis=0)",
          "def ry(psi, t, q):",
          "    U = np.array([[np.cos(t / 2), -np.sin(t / 2)], [np.sin(t / 2), np.cos(t / 2)]])",
          "    return np.moveaxis(np.tensordot(U, psi, axes=([1], [q])), 0, q)",
          "def probs(th):",
          "    psi = np.zeros([2] * n); psi[(0,) * n] = 1",
          "    for l, row in enumerate(th.reshape(L + 1, n)):",
          "        for q in range(n): psi = ry(psi, row[q], q)",
          "        for c, t in ([(0, 1), (1, 2), (2, 3), (3, 0)] if l < L else []):",
          "            psi = psi.copy(); s = [slice(None)] * n; s[c] = 1",
          "            psi[tuple(s)] = np.flip(psi[tuple(s)], axis=t - (t > c))",
          "    return psi.reshape(-1) ** 2",
          "th = np.random.default_rng(0).uniform(0, 2 * np.pi, n * (L + 1)); m = v = 0",
          "for it in range(1, 301):                                            # Adam, lr 0.1",
          "    r = K @ (probs(th) - pi_t); E = np.eye(th.size) * np.pi / 2",
          "    g = np.array([(probs(th + e) - probs(th - e)) @ r for e in E])   # parameter shift",
          "    m = 0.9 * m + 0.1 * g; v = 0.999 * v + 0.001 * g * g",
          "    th -= 0.1 * (m / (1 - 0.9 ** it)) / (np.sqrt(v / (1 - 0.999 ** it)) + 1e-8)",
          "p = probs(th); d = p - pi_t",
          "print(f\"MMD {d @ K @ d:.2e}  KL {np.sum(pi_t[bas] * np.log(pi_t[bas] / p[bas])):.4f}  valid {p[bas].sum():.4f}\")",
        ],
      },
      after: [
        "Two things in the trace are worth reading. Between steps 50 and 75 the MMD keeps falling while the KL rises from 0.347 to 0.390: the two measures weigh errors differently, and only the MMD is what the optimiser sees. And from step 50 to step 100 the loss barely moves before dropping by four orders of magnitude between steps 100 and 250, a long flat stretch followed by a fast descent, which is typical of small circuits passing a saddle.",
      ],
    },
    {
      heading: "Depth, random restarts and the shot bill",
      body: [
        "The same Adam schedule was run from 10 random starts (seeds 0 to 9) at each depth. With one CNOT ring (8 angles) no run ends below KL 0.01; the median is 0.693 and the best, 0.333, equals the best of 40 L-BFGS-B restarts, so that is a limit of the circuit, not of the optimiser. With two rings (12 angles) the circuit can fit the data, but 3 of 10 runs (seeds 2, 3 and 6) stop at KL 0.193–0.200 with about 83% of the mass on valid patterns, and two more stop near 0.040. With three rings (16 angles) all 10 runs end between KL 0.0009 and 0.0072.",
      ],
      table: {
        caption: "Final results after 300 Adam steps over 10 random starts, computed for this page; shot rows use seed 0 and two CNOT rings, with 25 circuits per step for 300 steps.",
        headers: ["Setting", "Median KL", "Range of KL", "Median valid mass", "Runs below KL 0.01"],
        rows: [
          ["1 ring, 8 angles, exact", "0.6934", "0.3326–0.8957", "0.5763", "0 of 10"],
          ["2 rings, 12 angles, exact", "0.0292", "0.0021–0.1995", "0.9713", "4 of 10"],
          ["3 rings, 16 angles, exact", "0.0043", "0.0009–0.0072", "0.9957", "10 of 10"],
          ["2 rings, 100 shots per circuit (0.75 million shots)", "0.2288", "single run", "0.8020", "no"],
          ["2 rings, 1,000 shots per circuit (7.5 million shots)", "0.0090", "single run", "0.9913", "yes"],
          ["2 rings, 10,000 shots per circuit (75 million shots)", "0.0032", "single run", "0.9973", "yes"],
        ],
      },
      after: [
        "The shot bill grows with the number of angles, because each exact-gradient step needs 2P + 1 circuits. As an illustration only, a circuit with as many layers as qubits and n angles per layer has n(n + 1) angles: 20 at n = 4, 90 at n = 9 and 650 at n = 25, which at 1,000 shots per circuit is 41,000, 181,000 and 1,301,000 shots per step. For comparison, the experiment by Zhu and colleagues sampled each circuit 5,000 times, and its failed four-layer star run used about 1,400 circuits, or 7 million shots in total.",
      ],
    },
    {
      heading: "Same statistics, different states: signs and entanglement in the trained circuit",
      body: [
        "A Born machine is judged only on probabilities, so many states fit equally well. The all-positive state with amplitude 1/√6 ≈ 0.4082 on each pattern is one; the trained 12-angle state is another. Its amplitudes on 0000, 0011, 0101, 1010, 1100 and 1111 are +0.4078, +0.4078, −0.4078, −0.4078, +0.4078 and −0.4078. Only RY and CNOT gates were used, so every amplitude is real, but the signs are free and the optimiser had no reason to prefer one choice.",
        "The signs change the entanglement. For the all-positive state, every pair of qubits has entanglement entropy 1.2516 bits with the other pair (the von Neumann entropy of the two-qubit reduced state). For the trained state the six pairs give 1.913, 1.915, 1.254, 1.254, 1.915 and 1.913 bits, a mean of 1.694. Benedetti and colleagues report that the average two-qubit entanglement entropy of states encoding the 2 × 2 set ranges from 1.25163 to 1.79248 bits, and that their best trained solution had 1.69989. The all-positive value computed here matches the lower end of their range to the five decimals they give, and the trained circuit lands close to their solution.",
        "The practical reading: entanglement in a trained Born machine is a property of the solution the optimiser happened to find, not a requirement of the data. Claims that a model “uses entanglement” need to say which state and why that amount was needed.",
      ],
    },
    {
      heading: "Hardware runs from 2018 to 2020, as the authors report them",
      body: [
        "Every hardware run below used between three and eight qubits and shallow circuits, and every one reports results consistent with simulation once gate errors are allowed for. None used data that a classical model of similar size cannot fit.",
      ],
      table: {
        caption: "Published Born machine experiments on quantum hardware, with the authors’ reported values (sources in the reference list).",
        headers: ["Study", "Device", "Task and size", "Reported result", "What it did not show"],
        rows: [
          ["Benedetti and colleagues (arXiv 1801.07686; npj QI 2019)", "Ion trap, University of Maryland, all-to-all", "2 × 2 bars and stripes on 4 qubits, 2 and 4 layers, star and all-to-all", "qBAS scores in their Figure 2; 4 layers beat 2 for the star graph, with a smaller gain on hardware than in simulation", "Any task beyond 4 qubits on hardware"],
          ["Zhu, Linke, Benedetti and colleagues (arXiv 1812.08862; Science Advances 2019)", "Seven ¹⁷¹Yb⁺ ions, 4 used; single-qubit gates 99.5%, two-qubit 98–99%", "2 × 2 bars and stripes; particle swarm and Bayesian optimisation; 5,000 repetitions per circuit", "End-of-run KL 0.094 to 0.646 and qBAS 0.59 to 0.91 in their Table 1; Bayesian runs converged for all circuits", "A speed or quality gain over classical training; the classical optimiser was the bottleneck"],
          ["Coyle, Mills, Danos and Kashefi (arXiv 1904.02214; npj QI 2020)", "Rigetti Aspen sub-lattices of 3 and 4 qubits, plus simulators", "Ising Born machine trained with MMD, Sinkhorn and Stein losses", "Sinkhorn divergence reached lower total variation than MMD, also on the processor; a quantum kernel gave no significant gain at 4 qubits", "Sampling hardness at the sizes run, which are easy to simulate"],
          ["Rudolph, Toussaint, Katabarwa, Johri, Peropadre and Perdomo-Ortiz (arXiv 2012.03924)", "IonQ 11-qubit device, 8 used; gate fidelities 99.35% and 96.02%, SPAM 99.3%", "Born machine prior, measured in two bases, for a GAN on MNIST digits", "Inception Score above 9.4 and 9.5 for two variants on hardware; 9.28 and 9.36 against 9.20 for a 16-bit classical prior in simulation", "An advantage of the plain 8-qubit prior, which did not beat the 8-bit classical prior"],
        ],
      },
      after: [
        "Two details from these papers matter for reading later claims. Zhu and colleagues state that ideal simulated convergence was not much faster than the experiment, because the classical optimiser, not the ion trap, limited progress; and their particle swarm results depended strongly on the random seed. Rudolph and colleagues ran one training per model type on hardware, without averaging, so the hardware scores are single runs, while the simulation scores are averages of 10.",
      ],
    },
    {
      heading: "What the hardness and learnability theorems prove",
      body: [
        "Coyle and colleagues (full text of arXiv 1904.02214 read) define the Ising Born machine: Hadamards on every qubit, a diagonal evolution with ZZ couplings and Z fields, then a final layer of single-qubit rotations before measurement. With the final layer set to Hadamards it is an IQP circuit; with only X rotations it is a depth-one QAOA circuit. They argue that sampling from many circuits met during gradient training is classically hard to multiplicative error in the worst case unless the polynomial hierarchy collapses, and, under a conjecture about Ising partition functions, hard to total variation error 1/384 for random angles. They say they do not know whether hardness persists throughout training, and they define but do not achieve “quantum learning supremacy”.",
        "Sweke, Seifert, Hangleiter and Eisert (abstract of arXiv 2007.14451 read) construct a class of discrete distributions that is not efficiently PAC learnable by any classical generative algorithm if the decisional Diffie–Hellman problem is hard, together with an efficient quantum learner. This is a genuine separation, but the class is built from cryptography, not from data anyone wants to model.",
        "Hinsche and colleagues (abstract page of arXiv 2110.05517 read) look at output distributions of nearest-neighbour Clifford circuits. Learners restricted to statistical queries need super-polynomially many queries once the depth grows faster than log n, for quantum and classical learners alike, while learners given samples can learn the same distributions efficiently at any depth. The lesson is that hardness depends on the access model.",
        "Rudolph and colleagues (full text of arXiv 2305.02881 read) show that a Gaussian-kernel MMD is the expectation of an observable whose terms involve on average 2n·p_σ qubits, with p_σ = (1 − e^{−1/(2σ)})/2. A constant σ makes the loss global and its gradient variance exponentially small; σ of order n keeps it local and trainable for shallow circuits, and σ ≈ n/4 roughly maximises the variance. For the exact KL loss they give a variance of (π²/6) Σ p(x)² for deep random circuits, which for this page’s target is π²/36 ≈ 0.274, but the shot-estimated KL concentrates once the support is exponentially large.",
      ],
      table: {
        caption: "Average body count 2n·p_σ of the MMD observable for this page’s three bandwidths at n = 4, from the formula of Rudolph and colleagues (computed for this page).",
        headers: ["Bandwidth σ", "p_σ", "Average body count 2n·p_σ", "Reading"],
        rows: [
          ["0.25", "0.4323", "3.46", "Close to global; sees four-body structure"],
          ["1 (= n/4)", "0.1967", "1.57", "The variance-maximising choice for n = 4"],
          ["4", "0.0588", "0.47", "Mostly one-body terms; nearly blind to correlations"],
        ],
      },
      after: [
        "Mixing the three bandwidths, as in this page’s kernel and in the paper’s recommendation, gives a loss with both low- and high-body terms. At four qubits nothing is exponentially small yet, so the example cannot show a barren plateau; the formula says what to watch as n grows. Gili and colleagues (abstract of arXiv 2207.13645 read) add a different test: on a 12-qubit cardinality-constrained distribution, Born machines trained on part of the valid strings generated unseen valid ones, best with about 30% of the valid data in the training set.",
      ],
    },
    {
      heading: "Reading a Born machine result",
      body: [
        "Most announcements in this area report a small circuit fitting a small distribution. The questions below separate a useful data point from a headline.",
      ],
      bullets: [
        "Which classical baseline? Independent bits are not a baseline; a pairwise model, a small autoregressive network or a matrix product state of the same parameter count is. On 2 × 2 bars and stripes a 10-parameter pairwise model fits the data exactly.",
        "Memorisation or generalisation? If the training set holds every valid pattern, the result shows memorisation; look for held-out valid strings, as in Gili and colleagues.",
        "Which loss, which bandwidth, how many shots? A KL computed from counts is biased upwards, and an MMD with one constant bandwidth can be untrainable at scale.",
        "How many restarts? In this page’s example 3 of 10 runs with 12 angles stalled; a single reported run hides that spread.",
        "Simulation or device, and how many hardware runs? Hardware scores in the papers above are often single runs, and simulation scores averages.",
        "Hardness of what? Sampling hardness concerns a circuit family, typically at sizes far beyond the experiment, and says nothing about whether training finds good angles.",
      ],
    },
  ],
  refs: [
    { title: "A generative modeling approach for benchmarking and training shallow quantum circuits", url: "https://arxiv.org/pdf/1801.07686", publisher: "arXiv:1801.07686 (version dated 2 June 2019); M. Benedetti, D. Garcia-Pintos, O. Perdomo, V. Leyton-Ortega, Y. Nam, A. Perdomo-Ortiz; npj Quantum Information 5, 45 (2019)", note: "Opened 27 December 2026. Full text: QCBM definition, XX entanglers on all-to-all, chain and star graphs, clipped negative log-likelihood with ε = 10⁻⁸, particle swarm settings, qBAS precision, recall and F1 with N_BAS · H(N_BAS) reads (46 for 3 × 3 in Table I), ion trap at the University of Maryland, entanglement entropy range 1.25163–1.79248 and best solution 1.69989. The journal volume and article number were checked on the publisher page at link.springer.com, also opened today." },
    { title: "Differentiable Learning of Quantum Circuit Born Machine", url: "https://arxiv.org/pdf/1804.04168", publisher: "arXiv:1804.04168 (11 April 2018); Jin-Guo Liu and Lei Wang; Physical Review A 98, 062324 (19 December 2018)", note: "Opened 27 December 2026. Full text: Rz·Rx·Rz layers with CNOTs on a Chow–Liu tree, (3d + 1)n angles, squared MMD with Gaussian bandwidths 0.5, 1, 2, 4 for bars and stripes, unbiased ±π/2 gradient, 3 × 3 bars and stripes valid rates 99.9% (exact) and 88.6% (2,000 samples), CMA-ES comparison, simulation only. Journal details checked on the APS page, also opened today." },
    { title: "Training of Quantum Circuits on a Hybrid Quantum Computer", url: "https://arxiv.org/pdf/1812.08862", publisher: "arXiv:1812.08862; D. Zhu, N. M. Linke, M. Benedetti, K. A. Landsman and co-authors; Science Advances 5 (2019)", note: "Opened 27 December 2026. Full text: seven ¹⁷¹Yb⁺ ions with 4 used, single-qubit fidelity 99.5% and two-qubit 98–99%, 5,000 repetitions per circuit, particle swarm versus Bayesian optimisation, failed four-layer star run after about 1,400 circuits, Table 1 KL 0.094–0.646 and qBAS 0.59–0.91. Table row labels are garbled in the text extraction, so rows are not matched to circuits here. Journal and year checked on the JQI publication page, also opened today." },
    { title: "The Born supremacy: quantum advantage and training of an Ising Born machine", url: "https://arxiv.org/pdf/1904.02214", publisher: "arXiv:1904.02214; B. Coyle, D. Mills, V. Danos, E. Kashefi; npj Quantum Information 6, 60 (2020)", note: "Opened 27 December 2026. Full text: Ising Born machine circuit, IQP and QAOA special cases, worst-case multiplicative-error hardness under non-collapse of the polynomial hierarchy, additive error 1/384 under a partition-function conjecture, Sinkhorn and Stein losses, Rigetti Aspen 3- and 4-qubit runs, no significant gain from the quantum kernel at 4 qubits, definition of quantum learning supremacy. Journal details checked on the nature.com article page, also opened today." },
    { title: "On the Quantum versus Classical Learnability of Discrete Distributions", url: "https://arxiv.org/abs/2007.14451", publisher: "arXiv:2007.14451 (July 2020, v2 March 2021); R. Sweke, J.-P. Seifert, D. Hangleiter, J. Eisert; DOI 10.22331/q-2021-03-23-417", note: "Opened 27 December 2026. Abstract page: a distribution class not efficiently PAC learnable by classical generative algorithms under the decisional Diffie–Hellman assumption, with an efficient quantum learner for the same class." },
    { title: "Learnability of the output distributions of local quantum circuits", url: "https://arxiv.org/abs/2110.05517", publisher: "arXiv:2110.05517 (October 2021); M. Hinsche, M. Ioannou, A. Nietner, J. Haferkamp, Y. Quek, D. Hangleiter, J.-P. Seifert, J. Eisert, R. Sweke", note: "Opened 27 December 2026. Abstract page and author list: statistical-query hardness for nearest-neighbour Clifford circuits of depth growing faster than log n, for quantum and classical learners, and efficient learnability of the same distributions from samples at any depth." },
    { title: "Generation of High-Resolution Handwritten Digits with an Ion-Trap Quantum Computer", url: "https://ar5iv.labs.arxiv.org/html/2012.03924", publisher: "arXiv:2012.03924 (December 2020); M. S. Rudolph, N. B. Toussaint, A. Katabarwa, S. Johri, B. Peropadre, A. Perdomo-Ortiz", note: "Opened 27 December 2026. Full-text HTML version: IonQ 11-qubit device with 8 qubits used, gate fidelities 99.35% and 96.02% and SPAM 99.3%, two-layer Born machine prior measured in two bases, Inception Scores 9.28 and 9.36 against 9.20 in simulation (10 runs) and above 9.4 and 9.5 on hardware (single runs), plain 8-qubit prior not better than the 8-bit classical one." },
    { title: "Do Quantum Circuit Born Machines Generalize?", url: "https://arxiv.org/abs/2207.13645v2", publisher: "arXiv:2207.13645 (July 2022); K. Gili, M. Hibat-Allah, M. Mauri, C. Ballance, A. Perdomo-Ortiz", note: "Opened 27 December 2026. Abstract page: generalisation as generation of unseen valid strings, a 12-qubit cardinality-constrained example, better generalisation with depth, best results with about 30% of the valid data used for training." },
    { title: "Trainability barriers and opportunities in quantum generative modeling", url: "https://arxiv.org/pdf/2305.02881", publisher: "arXiv:2305.02881 (May 2023); M. S. Rudolph, S. Lerch, S. Thanasilp, O. Kiss, O. Shaya, S. Vallecorsa, M. Grossi, Z. Holmes; DOI 10.1038/s41534-024-00902-0", note: "Opened 27 December 2026. Full text: MMD as an observable with average body count 2n·p_σ and p_σ = (1 − e^{−1/(2σ)})/2, untrainable for constant σ, trainable for σ of order n in shallow circuits, σ ≈ n/4 roughly maximising variance, exact KL variance (π²/6) Σ p², concentration of the shot-estimated KL, high-energy-physics tests up to 16 qubits." },
    { title: "Parameterized quantum circuits as machine learning models", url: "https://arxiv.org/pdf/1906.07682", publisher: "arXiv:1906.07682 (version dated 10 October 2019); M. Benedetti, E. Lloyd, S. Sack, M. Fiorentini", note: "Opened 27 December 2026. Full-text review: Born machines classed as implicit models whose distributions are intractable to characterise beyond small circuits, the MMD route of Liu and Wang, the open question whether classical intractability gives a practical advantage, and caveats from early experiments (classical optimiser as bottleneck, hyperparameter sensitivity)." },
  ],
};
