import type { DeepProfile } from "../deepTypes";

export const quantumGenerativeAdversarialNetwork: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "The adversarial game, from Goodfellow’s minimax to the 2018 quantum proposals",
      body: [
        "Goodfellow and seven co-authors posed the game in 2014 as a minimax problem. Write p for the data distribution, q for the generator’s, and D(x) for the discriminator’s probability that x is real. The value of the game is V(D, q) = E_p[log D(x)] + E_q[log(1 − D(x))]. The discriminator maximises V and the generator minimises it. Their abstract states the key fact: with unrestricted players there is a unique solution, at which the generator recovers the data distribution and D equals 1/2 everywhere.",
        "The reason is short enough to check by hand. For fixed q, V is a sum over x of p(x) log D(x) + q(x) log(1 − D(x)), and each term is maximised separately at D*(x) = p(x)/(p(x) + q(x)). Putting D* back in gives V(D*, q) = −2 ln 2 + 2·JSD(p, q), where JSD is the Jensen–Shannon divergence: the average of the KL divergences of p and q from their midpoint m = (p + q)/2. JSD is zero only when p = q, so the generator’s best move is to copy the data. Written as a loss to minimise, the discriminator’s binary cross-entropy at its optimum is L_D = 2 ln 2 − 2·JSD = 1.3863 − 2·JSD, a number the worked example below checks against its own training run.",
        "Lloyd and Weedbrook (Physical Review Letters 121, 040502, 2018) moved this to quantum information processors. In their version the data can be quantum states or classical data, and both players can be quantum. Their abstract claims that the quantum game also has a unique fixed point at which the generator reproduces the statistics of the data, and that the proof is simpler than the classical one because quantum systems are intrinsically probabilistic. On speed, their wording is careful: when the data consist of samples of measurements made on high-dimensional spaces, quantum adversarial networks “may exhibit an exponential advantage” over classical ones. The abstract does not spell out the conditions, and this page does not supply any.",
        "Dallaire-Demers and Killoran (Physical Review A 98, 012324, 2018) took the engineering view: both players as quantum circuits, a practical ansatz, and a separate circuit to compute gradients, trained on a small simulated example. The practical legacy of the two papers is the hybrid design used from 2019 on, in which only the generator is quantum.",
      ],
    },
    {
      heading: "Setting up an 8-value, two-peaked example: target, generator and referee",
      body: [
        "Everything in this section and the next three was computed for this page with NumPy and SciPy. The target is a mixture of two normal curves, 0.6·N(1.5, 1.0) + 0.4·N(5.0, 0.7), turned into 8 values by giving x = 0, 1, …, 7 the probability mass of [x − 0.5, x + 0.5] and renormalising. It has a broad peak over 1 and 2, a sharper one at 5, and almost nothing at 7. It was chosen to differ from the targets used by Zoufal and colleagues (whose log-normal has μ = 1, σ = 1, and whose bimodal mixture has peaks at 0.5 and 3.5) and from the one-hot 3-bit data on this site’s quantum Boltzmann machine page.",
        "The generator is a 3-qubit circuit in the style of the IBM paper. It starts at |000⟩, applies RY(θ₁), RY(θ₂), RY(θ₃), then CZ gates on the pairs (0,1), (1,2) and (0,2), then a second RY layer with θ₄, θ₅, θ₆. Qubit 0 is the most significant bit, so the outcome 101 is the value 5. RY rotations and CZ gates keep all amplitudes real, and the probability of value x is the squared amplitude q(x) = ⟨x|ψ(θ)⟩². This is depth k = 1; depth k adds k blocks of three CZ gates and an RY layer, for 3(k + 1) angles.",
        "The ring of CZ gates matters. With only the chain (0,1), (1,2), the Jacobian of the 8 probabilities with respect to the angles had rank 6 at random points for k = 1, 2 and 3, so the chain circuit can never reach every 8-value distribution, which needs 7 free directions. With the ring, rank 6 at k = 1 and rank 7 at k = 2 and k = 3. So at k = 1 the circuit cannot fit the target exactly, which gives the example a clean benchmark: the best KL this circuit can reach.",
        "The discriminator is a small classical network. It reads the three bits as ±1, passes them through 6 tanh units and outputs D(x) through a sigmoid: 3 × 6 + 6 + 6 + 1 = 31 weights. Training uses the exact probabilities p and q, which is the limit of infinitely many shots, so the numbers are reproducible; a 1,000-shot version is reported in the next section. Generator gradients use the parameter-shift rule, ∂q(x)/∂θᵢ = [q(x; θᵢ + π/2) − q(x; θᵢ − π/2)]/2, which agreed with a finite-difference check to 1.2 × 10⁻¹⁰.",
      ],
      table: {
        caption: "The target and two fitted versions of the 6-angle generator, computed for this page. MLE: maximum-likelihood fit (best of 12 starts). qGAN: end of the seed-0 adversarial run. D*: the optimal discriminator p/(p + q) for the qGAN end point.",
        headers: ["Value x", "Bits", "Target p", "MLE fit", "qGAN fit", "D*(x)"],
        rows: [
          ["0", "000", "0.0827", "0.0766", "0.0531", "0.609"],
          ["1", "001", "0.2077", "0.2178", "0.2253", "0.480"],
          ["2", "010", "0.2077", "0.2041", "0.1727", "0.546"],
          ["3", "011", "0.0891", "0.0891", "0.1120", "0.443"],
          ["4", "100", "0.1028", "0.1122", "0.0975", "0.513"],
          ["5", "101", "0.2137", "0.2022", "0.2173", "0.496"],
          ["6", "110", "0.0898", "0.0908", "0.1106", "0.448"],
          ["7", "111", "0.0064", "0.0072", "0.0115", "0.359"],
          ["KL(p‖q)", "", "0", "0.00128", "0.0172", ""],
          ["Kolmogorov–Smirnov", "", "0", "0.0098", "0.0470", ""],
        ],
      },
      after: [
        "Read the qGAN column against the target. It puts too little weight on 0 and 2 (0.0531 against 0.0827, 0.1727 against 0.2077) and too much on 3 and 6. The maximum-likelihood column errs by at most about 0.012 in any bin. Both pass a Kolmogorov–Smirnov threshold of the size Zoufal and colleagues used (0.0859 for their sample sizes), which shows how loose that test is for 8 values.",
      ],
    },
    {
      heading: "Training trace of the 6-angle qGAN: KL divergence and discriminator loss",
      body: [
        "Settings: Adam with learning rate 0.01 for the generator and 0.05 for the discriminator, β₁ = 0.5 and β₂ = 0.999 for both, one discriminator step then one generator step per iteration, 2,000 iterations, initial angles drawn uniformly from [−π, π] with seed 0. The generator minimises the non-saturating loss −Σ q(x) log D(x). KL divergence is measured against the target after each step; the generator never sees it.",
      ],
      table: {
        caption: "Training trace for seed 0, computed for this page (exact probabilities, and a run where every loss and gradient term is estimated from 1,000 shots). L_D is the discriminator’s cross-entropy; 2 ln 2 = 1.3863 would mean it cannot tell the two apart.",
        headers: ["Step", "KL (exact)", "L_D (exact)", "Mean D on data", "Mean D on generated", "KL (1,000 shots)"],
        rows: [
          ["0", "2.4241", "1.2558", "0.5196", "0.4314", "2.4241"],
          ["25", "1.0176", "1.0294", "0.6521", "0.3532", "1.0238"],
          ["50", "1.2352", "1.1424", "0.6165", "0.4129", "1.1551"],
          ["100", "0.2199", "1.2941", "0.5457", "0.4566", "0.1940"],
          ["200", "0.0670", "1.3531", "0.5167", "0.4832", "0.0719"],
          ["400", "0.0180", "1.3775", "0.5044", "0.4956", "0.0186"],
          ["800", "0.0172", "1.3779", "0.5042", "0.4958", "0.0171"],
          ["1,200", "0.0172", "1.3779", "0.5042", "0.4958", "0.0169"],
          ["1,600", "0.0172", "1.3779", "0.5042", "0.4958", "0.0172"],
          ["2,000", "0.0172", "1.3779", "0.5042", "0.4958", "0.0190"],
        ],
      },
      after: [
        "Three phases are visible. In the first 50 steps the discriminator wins easily: its loss falls to 1.03 and it scores data 0.65 against 0.35 for generated samples, and the KL divergence wanders (it even rises from step 25 to step 50). Between steps 100 and 400 the generator catches up and KL falls by a factor of 12. After step 800 nothing moves, although the mean scores of 0.5042 and 0.4958 come from a referee that is optimal, not one that has given up (next section).",
      ],
    },
    {
      heading: "Why the run stopped 13 times above the best fit, and how often that happens",
      body: [
        "First check: is the discriminator optimal? For the final generator, JSD(p, q) = 0.00421, so an optimal discriminator would have loss 2 ln 2 − 2 × 0.00421 = 1.3779. The run’s discriminator loss is 1.3779. The 31-weight network is therefore not the bottleneck; it has found D*(x) = p(x)/(p(x) + q(x)), whose values (0.359 to 0.609) are in the table above.",
        "Second check: is the generator at a minimum of what it is optimising? Minimising the Jensen–Shannon divergence directly with L-BFGS-B from the qGAN’s final angles moves them by at most 0.016 radians and lowers JSD only from 0.00421 to 0.00412, with KL 0.0165 there. Minimising JSD from 12 random starts instead finds 0.00032, where KL is 0.00128, the same point maximum likelihood finds. So the qGAN converged correctly to a local minimum of its own objective, which is a different and worse point than the global one. On a 6-angle landscape this already happens most of the time; nothing in the adversarial game tells the generator that a better valley exists.",
        "Third check: how typical is seed 0? The table repeats the run with 10 seeds for each setting. At depth 1 the outcomes cluster at three values, which is what you expect from a landscape with a few local minima. At depth 2 the circuit can fit the target exactly and the landscape is kinder: 9 of 10 runs end below KL 0.005. With equal learning rates and the default β₁ = 0.9, the same depth-1 problem does not converge at all within 2,000 steps; the two players chase each other and the KL at the end depends on where in the cycle the run stops.",
      ],
      table: {
        caption: "Final KL divergence after 2,000 steps over 10 random seeds per setting, computed for this page (exact probabilities). Maximum likelihood on the same circuit is given for reference.",
        headers: ["Setting", "Angles", "Median KL", "Best", "Worst", "Runs below 0.005"],
        rows: [
          ["Maximum likelihood, best of 12 starts", "6", "0.00128", "0.00128", "0.00128", "all"],
          ["qGAN, rates 0.01 / 0.05, β₁ = 0.5", "6", "0.0172", "0.0013", "0.0576", "3 of 10"],
          ["qGAN, rates 0.02 / 0.02, β₁ = 0.9", "6", "0.3125", "0.1840", "1.4756", "0 of 10"],
          ["Maximum likelihood, best of 12 starts", "9", "below 0.000001", "below 0.000001", "below 0.000001", "all"],
          ["qGAN, rates 0.01 / 0.05, β₁ = 0.5", "9", "0.0004", "0.0000", "0.0138", "9 of 10"],
        ],
      },
      after: [
        "The useful reading: adversarial training of even a 6-angle quantum generator needs hyperparameter tuning, several restarts and a way to tell good runs from bad ones. On hardware you would not have the KL column; you would have only the discriminator loss. The stuck run ends at 1.3779, while a run at the optimum would end near 2 ln 2 − 2 × 0.00032 = 1.3857, a gap of 0.008; in the 1,000-shot run the estimated loss itself wandered between 1.3748 and 1.3846 after step 800, enough to hide that gap. A held-out quality measure, such as a Kolmogorov–Smirnov test against fresh data, is the only safe stopping rule.",
      ],
    },
    {
      heading: "Fitting the same circuit by maximum likelihood (the Born machine route)",
      body: [
        "If you can estimate q(x) for every outcome, you do not need a discriminator: you can minimise KL(p‖q) = Σ p(x) log(p(x)/q(x)) directly, which is the same as maximising the log-likelihood of the data. Benedetti, Garcia-Pintos, Perdomo, Leyton-Ortega, Nam and Perdomo-Ortiz (npj Quantum Information 5, 45, 2019) named circuits trained this way quantum circuit Born machines. Their training minimised a clipped negative log-likelihood with gradient-free particle swarm optimisation, on an ion-trap quantum computer at the University of Maryland, for GHZ states, coherent thermal states and the bars-and-stripes data set.",
        "For the 8-value target the direct route is almost trivial. The listing below fits the 6-angle circuit with L-BFGS-B from one fixed start and reproduces the optimum found by the 12-start search: KL = 0.001279. The 12-start search used 1,911 evaluations of the model distribution in total, 203 of them in the best run, as counted by SciPy. The depth-2 circuit reached KL below 10⁻⁶ with 2,580 evaluations in total.",
      ],
      code: {
        caption: "Maximum-likelihood fit of the 6-angle ring generator to the 8-value target. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3, SciPy 1.18.1.",
        lines: [
          "x = np.arange(8)",
          "mass = lambda m, s: norm.cdf(x + 0.5, m, s) - norm.cdf(x - 0.5, m, s)",
          "p = 0.6 * mass(1.5, 1.0) + 0.4 * mass(5.0, 0.7); p /= p.sum()",
          "bits = (x[:, None] >> np.array([2, 1, 0])) & 1",
          "ring = np.prod([np.where(bits[:, a] & bits[:, b], -1, 1) for a, b in [(0, 1), (1, 2), (0, 2)]], axis=0)",
          "def ry_layer(psi, th):",
          "    psi = psi.reshape(2, 2, 2)",
          "    for q, t in enumerate(th):",
          "        U = np.array([[np.cos(t / 2), -np.sin(t / 2)], [np.sin(t / 2), np.cos(t / 2)]])",
          "        psi = np.moveaxis(np.tensordot(U, psi, axes=([1], [q])), 0, q)",
          "    return psi.reshape(8)",
          "def generator(th, k=1):",
          "    psi = ry_layer(np.eye(8)[0], th[:3])",
          "    for l in range(1, k + 1):",
          "        psi = ry_layer(ring * psi, th[3 * l:3 * l + 3])",
          "    return psi ** 2",
          "kl = lambda th: np.sum(p * np.log(p / generator(th)))",
          "fit = minimize(kl, np.full(6, 0.3), method=\"L-BFGS-B\")",
          "print(\"KL at optimum:\", round(fit.fun, 6))",
          "# KL at optimum: 0.001279",
          "# model: [0.0766 0.2178 0.2041 0.0891 0.1122 0.2022 0.0908 0.0072]",
        ],
      },
      after: [
        "The imports (NumPy, scipy.stats.norm, scipy.optimize.minimize) are omitted from the listing. The two commented lines are the program’s output. The ring CZ gates are applied as one diagonal sign pattern, which is exact because CZ gates commute with each other.",
        "Why bother with a GAN, then? Because the direct route needs q(x), and for n qubits there are 2ⁿ outcomes. With 3 qubits you can estimate all 8 from a few thousand shots; with 40 you cannot estimate even one small probability well. Implicit losses that use only samples are the way around that, and that is the real case for qGANs. The worked example shows the price: on a problem small enough to have a known best answer, the adversarial route found it in only 3 of 10 tries.",
      ],
    },
    {
      heading: "IBM Research’s 2019 loading experiment, with the authors’ reported numbers",
      body: [
        "Zoufal, Lucchi and Woerner (npj Quantum Information 5, 103, 2019; arXiv 1904.00043, full text read) set the template that most later loading work follows. Their generator on n qubits starts with an RY layer and adds k repetitions of a CZ entangling block and an RY layer, using (k + 1)n single-qubit and kn two-qubit gates. They tried three initial states: uniform (a Hadamard on each qubit, angles drawn from [−0.1, 0.1]), an approximately normal state from a fitted depth-1 circuit, and |000⟩ with angles drawn from [−π, π]. The discriminator was a classical network with a 50-node input layer, a 20-node hidden layer and one output node, Leaky ReLU and sigmoid activations, and a gradient penalty. The optimiser was AMSGRAD with learning rate 10⁻⁴ in simulation and 10⁻³ on hardware; simulations used 20,000 training samples in batches of 2,000 and 10 repeated runs per setting.",
        "Their targets on values 0 to 7 were a log-normal with μ = 1 and σ = 1, a triangular distribution on [0, 7] with mode 2, and a bimodal mixture of N(0.5, 1) and N(3.5, 0.5), each truncated and rounded. They measured the Kolmogorov–Smirnov statistic and the relative entropy (KL divergence), and counted a run as accepted when the KS statistic was below 0.0859.",
      ],
      table: {
        caption: "Selected simulation results from Table I of Zoufal, Lucchi and Woerner (2019), as reported by the authors: mean KS statistic, mean relative entropy and accepted runs out of 10, for the uniform and random initial states.",
        headers: ["Target", "Initial state", "Depth k", "Mean KS", "Mean relative entropy", "Accepted of 10"],
        rows: [
          ["Log-normal", "uniform", "1", "0.0522", "0.0454", "9"],
          ["Log-normal", "uniform", "3", "0.0576", "0.0309", "9"],
          ["Log-normal", "random", "1", "0.0821", "0.0916", "7"],
          ["Log-normal", "random", "3", "0.0541", "0.0436", "10"],
          ["Triangular", "uniform", "2", "0.0336", "0.0091", "10"],
          ["Bimodal", "uniform", "1", "0.1288", "0.3254", "0"],
          ["Bimodal", "uniform", "3", "0.0278", "0.0127", "10"],
          ["Bimodal", "random", "1", "0.2432", "0.5813", "0"],
          ["Bimodal", "random", "2", "0.0279", "0.0088", "10"],
        ],
      },
      after: [
        "Their results show the same pattern as the example on this page: depth 1 fails badly on a bimodal target (0 of 10 accepted from either initial state shown), while depth 2 or 3 succeeds in all 10 runs, and the authors write that k ≥ 2 generally helped.",
        "On hardware, the authors trained a depth-1 log-normal generator from a random start for 200 epochs on IBM Q Boeblingen, a 20-qubit superconducting chip, with 2,000 samples per batch and 8,000 measurements for gradients. They report a final KS statistic of 0.0224 on the chip and 0.0420 in a noisy simulation, both accepted, and note fluctuations they attribute possibly to daily recalibration. They then priced a European call with strike $2. The analytic value under the log-normal model is $1.0602. Monte Carlo sampling of the trained generator on hardware gave $0.9740 ± $0.0848 (1,024 samples, 95 percent interval), and classically simulated amplitude estimation with m = 8 evaluation qubits gave $1.1391 ± $0.0710. The authors point out that neither interval contains the exact value, because the loaded distribution is only an approximation. That remark is the most important number in the paper for anyone hoping to use qGAN loading in a real pricing pipeline.",
      ],
    },
    {
      heading: "Superconducting-processor runs from 2018 to 2021 and what each did not show",
      body: [
        "Three experiments are usually cited as hardware demonstrations of adversarial learning with qubits. The table lists what the authors report, followed by the limit each result leaves in place. All numbers are the authors’ own; device sizes are as stated in the papers or their abstracts.",
      ],
      table: {
        caption: "Hardware demonstrations of quantum adversarial learning, as reported by the authors.",
        headers: ["Year", "Authors", "Device", "Task", "Reported result", "What it does not show"],
        rows: [
          ["2018 (arXiv)", "Hu, Wu, Cai and others, with Deng, Zou and Sun", "Superconducting quantum circuit", "Generator learns to reproduce the output of a digital qubit channel simulator", "Average fidelity 98.8 percent, discriminator unable to separate real from generated data", "Any task beyond a few-qubit state that classical tomography handles"],
          ["2019", "Zoufal, Lucchi, Woerner", "IBM Q Boeblingen, 20 qubits (3 used)", "Load a log-normal over 8 values; price a European call", "KS 0.0224 after 200 epochs; call price intervals near but not containing the exact $1.0602", "A loading cost below the classical cost of sampling 8 values, or a pricing advantage"],
          ["2021", "Huang, Du, Gong and others, with Lu, Zhu and Pan", "12-qubit superconducting processor, up to 6 adjacent qubits used", "Patch qGAN for 8×8 digit images (UCI data, digits 0 and 1); gray-scale bar benchmark", "Competitive Fréchet Distance with classical GANs; quantum generators of 100 (digits) and 9 (bars) parameters", "Better images than classical models of comparable size; classical GANs with about 18 (MLP) or about 60 (CNN) generator parameters matched or beat it"],
        ],
      },
      after: [
        "Huang and colleagues’ paper (full text read) separates two designs. In the patch strategy, used when there are fewer qubits than the data need, the generator is split into sub-generators, each a parameterised circuit producing part of the image, judged by a classical discriminator; the digits used 4 sub-generators of 5 qubits and 5 layers each, and the bars used one 3-qubit sub-generator. In the batch strategy, used when qubits are plentiful, a feature register and an index register hold several training examples in superposition, and the discriminator is quantum, with 12 parameters against 96 for the classical discriminators. They report average single-qubit gate fidelity about 0.9994 and CZ fidelity about 0.985.",
      ],
    },
    {
      heading: "Trainability at scale: barren plateaus, choice of loss and the Wasserstein variant",
      body: [
        "A barren plateau is a region of parameter space where the gradient of the loss is exponentially small in the number of qubits, so that estimating its direction takes exponentially many shots. Rudolph, Lerch, Thanasilp, Kiss, Shaya, Vallecorsa, Grossi and Holmes (arXiv 2305.02881, 2023; npj Quantum Information, 2024) studied this for quantum generative models. Their abstract makes three points. Explicit losses such as the KL divergence lead to a new flavour of barren plateau. The maximum mean discrepancy (MMD), an implicit loss that compares samples through a kernel, can be written as the expectation of an observable that is either low-bodied and provably trainable or global and untrainable, depending on the kernel. And losses that are only low-bodied generally cannot detect high-order correlations in the data, while some quantum loss-estimation strategies can. They compare losses on data from high-energy physics.",
        "For qGANs this is a mixed message. The discriminator’s loss is implicit, which avoids the explicit-loss problem, but nothing guarantees that a trained neural discriminator stays low-bodied; if it learns to detect global correlations, the generator’s gradient can concentrate. The worked example on this page has the opposite problem at small size: gradients are large, but the landscape has local minima. Both problems have to be solved for a useful large qGAN.",
        "Chakrabarti, Huang, Li, Feizi and Wu (NeurIPS 2019, arXiv 1911.00111) changed the game itself. They proposed a Wasserstein semimetric between quantum data, said to inherit the main properties of the classical Wasserstein distance, and built a quantum Wasserstein GAN that can be run on noisy hardware. In classical simulations they report more robust and scalable training than other quantum GAN proposals, and a 3-qubit circuit of about 50 gates that approximates a 3-qubit one-dimensional Hamiltonian-simulation circuit for which standard techniques need more than 10,000 gates. That is one 3-qubit compression result, not a general bound.",
      ],
      bullets: [
        "Latent input: the generator in this page’s example has no random input, because its randomness comes from measurement. A generator that must map classical noise z to samples can encode z with rotations and re-encode it between layers (data re-uploading), which adds expressive power at the cost of more angles.",
        "Restarts and held-out tests: given the 3-of-10 success rate at depth 1 here, several restarts with a held-out KS or MMD test are part of the method, not an extra.",
      ],
    },
    {
      heading: "Shot budget for a hardware qGAN run",
      body: [
        "Every generator step needs the unshifted circuit once (for the discriminator’s generated batch) and two shifted circuits per angle. The table counts circuit settings and shots for 2,000 steps at 1,000 shots per setting. These are illustrations computed for this page, not measured runtimes; the discriminator’s data batches and classical cost are not counted.",
      ],
      table: {
        caption: "Circuit settings and shots for a hybrid qGAN with the RY and CZ ansatz, 2,000 generator steps, 1,000 shots per setting (computed for this page).",
        headers: ["Qubits n", "Depth k", "Angles n(k + 1)", "Settings per step", "Shots per step", "Shots for 2,000 steps"],
        rows: [
          ["3", "1", "6", "13", "13,000", "26 million"],
          ["3", "2", "9", "19", "19,000", "38 million"],
          ["3", "3", "12", "25", "25,000", "50 million"],
          ["10", "3", "40", "81", "81,000", "162 million"],
        ],
      },
      after: [
        "For comparison, the target here can be sampled classically with one random number per sample. The 26 million shots of the smallest row buy a state that approximates an 8-value distribution to KL 0.0013 at best. The case for paying it rests on what comes next, such as amplitude estimation (see the Quantum Computing in Finance lesson).",
      ],
    },
    {
      heading: "Checklist for reading quantum GAN claims",
      body: [
        "Six questions separate a qGAN result from its framing.",
      ],
      bullets: [
        "How many qubits, and how many outcomes? Three qubits mean 8 outcomes, which a classical table stores exactly.",
        "Was the generator compared with a maximum-likelihood fit of the same circuit, and with a classical generator of similar size? Huang and colleagues did the second; few papers do the first.",
        "How many runs, and how many succeeded? A single good curve hides the failed seeds; Zoufal and colleagues report accepted runs out of 10, which is the right habit.",
        "Which quality measure? A discriminator loss near 1.386 is not evidence of a good generator. Look for KL, KS or MMD against held-out data.",
        "Was the loaded state used, and did the end result include its error? IBM’s option-pricing intervals missed the exact price because of loading error.",
        "Does any claimed advantage refer to quantum data, as in Lloyd and Weedbrook’s 2018 abstract, or to classical data? The two are different claims.",
      ],
    },
  ],
  refs: [
    { title: "Generative Adversarial Networks", url: "https://arxiv.org/abs/1406.2661", publisher: "arXiv:1406.2661, I. J. Goodfellow and seven co-authors (2014)", note: "Opened 24 December 2026. Abstract page: checked the minimax two-player framing and the stated unique solution where the generator recovers the data distribution and the discriminator equals 1/2 everywhere." },
    { title: "Quantum generative adversarial learning", url: "https://arxiv.org/abs/1804.09139", publisher: "Physical Review Letters 121, 040502 (2018); arXiv:1804.09139, S. Lloyd and C. Weedbrook", note: "Opened 24 December 2026. Abstract page: checked quantum or classical data, the unique fixed point, the simpler-proof remark, the hedged “may exhibit an exponential advantage” wording, and the journal reference." },
    { title: "Quantum generative adversarial networks", url: "https://arxiv.org/abs/1804.08641", publisher: "Physical Review A 98, 012324 (2018); arXiv:1804.08641, P.-L. Dallaire-Demers and N. Killoran", note: "Opened 24 December 2026. Abstract page: checked that both players are quantum circuits, the proposed ansatz, gradients computed by a separate quantum circuit, the small numerical experiment, and the DOI." },
    { title: "Quantum Generative Adversarial Networks for learning and loading random distributions", url: "https://arxiv.org/pdf/1904.00043", publisher: "npj Quantum Information 5, 103 (2019); arXiv:1904.00043, C. Zoufal, A. Lucchi and S. Woerner", note: "Opened 24 December 2026. Full text: the RY and CZ ansatz and its gate counts, the three initial states, the 50-20-1 discriminator, AMSGRAD settings, the three targets, Table I KS and relative-entropy results with the 0.0859 acceptance bound, the IBM Q Boeblingen run (KS 0.0224) and the option-pricing table. Journal details checked on the publisher’s page the same day." },
    { title: "Quantum generative adversarial learning in a superconducting quantum circuit", url: "https://arxiv.org/abs/1808.02893", publisher: "Science Advances (2019), DOI 10.1126/sciadv.aav2761; arXiv:1808.02893, L. Hu and co-authors", note: "Opened 24 December 2026. Abstract page: checked the task (reproducing the output of a digital qubit channel simulator), the 98.8 percent average fidelity, the superconducting device and the proof-of-principle framing. The qubit count is not stated there." },
    { title: "Experimental Quantum Generative Adversarial Networks for Image Generation", url: "https://arxiv.org/pdf/2010.06201", publisher: "Physical Review Applied 16, 024051 (2021); arXiv:2010.06201, H.-L. Huang and co-authors", note: "Opened 24 December 2026. Full text: the 12-qubit chain processor with up to 6 qubits used, patch and batch strategies, 4 sub-generators of 5 qubits for 8×8 UCI digits, parameter counts (100, 9, 96, 12), classical GAN comparison parameters, and gate fidelities 0.9994 and 0.985." },
    { title: "Quantum Wasserstein Generative Adversarial Networks", url: "https://www.arxiv.org/abs/1911.00111", publisher: "NeurIPS 2019; arXiv:1911.00111, S. Chakrabarti, Y. Huang, T. Li, S. Feizi and X. Wu", note: "Opened 24 December 2026. Abstract page: checked the quantum Wasserstein semimetric, the claim of more robust numerical performance, and the 3-qubit circuit of about 50 gates against more than 10,000 for standard techniques." },
    { title: "A generative modeling approach for benchmarking and training shallow quantum circuits", url: "https://link.springer.com/10.1038/s41534-019-0157-8", publisher: "npj Quantum Information 5, 45 (2019); M. Benedetti and co-authors", note: "Opened 24 December 2026. Publisher page: checked the quantum circuit Born machine name, the clipped negative log-likelihood objective, particle swarm optimisation, the ion-trap experiments at the University of Maryland, the qBAS score and the remark on hardware errors limiting depth." },
    { title: "Trainability barriers and opportunities in quantum generative modeling", url: "https://arxiv.org/abs/2305.02881v1", publisher: "npj Quantum Information (2024), DOI 10.1038/s41534-024-00902-0; arXiv:2305.02881, M. S. Rudolph and co-authors", note: "Opened 24 December 2026. Abstract page: checked the new flavour of barren plateau for explicit losses such as KL, MMD as an observable that is low-bodied or global depending on the kernel, the limit of low-bodied losses on high-order correlations, and the high-energy-physics comparison." },
  ],
};
