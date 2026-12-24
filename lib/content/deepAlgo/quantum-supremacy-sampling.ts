import type { DeepProfile } from "../deepTypes";

export const quantumSupremacySampling: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "The 2016 proposal: sampling, Porter–Thomas statistics and cross entropy",
      body: [
        "Boixo, Isakov, Smelyanskiy, Babbush, Ding, Jiang, Bremner, Martinis and Neven posted “Characterizing quantum supremacy in near-term devices” in July 2016 (published in Nature Physics in 2018). Their abstract makes three moves that every later experiment copied. First, it fixes the task: sample from the output distribution of a pseudo-random circuit, which a classical computer is expected to reproduce only by direct simulation at a cost exponential in the number of qubits. Second, it sizes the target: with supercomputer simulations of circuits up to 42 qubits, it argues that supremacy may be reachable with about fifty superconducting qubits. Third, it introduces cross entropy as a benchmark that approximates the circuit fidelity and can be estimated efficiently whenever the ideal probabilities can be computed.",
        "The statistical fact underneath is that a deep enough random circuit produces output probabilities that look like those of a random state. For N = 2ⁿ outcomes, the scaled probabilities N·p(x) then follow the exponential (Porter–Thomas) distribution with density e⁻ᵘ. Three numbers follow directly from that law and are useful checks on any simulation: the fraction of strings with N·p > 1 is e⁻¹ ≈ 0.368; the average of N·p over strings drawn from p itself is the second moment of the exponential, which is 2; and the share of probability carried by the heavier half of the strings is (1 + ln 2)/2 ≈ 0.847. For a finite Haar-random state the second-moment value is slightly lower, 2N/(N + 1), which for N = 512 is 1.996.",
        "The linear cross-entropy benchmark used in the experiments is F_XEB = N·⟨p(x)⟩ − 1, where the average runs over the bit strings the device produced. Suppose the device behaves like a depolarised sampler: with probability F it draws from p, and otherwise it draws uniformly. Then the expected value of N·p(x) per sample is F·N·Σp² + (1 − F)·1, so the expected score is F·(N·Σp² − 1). When the circuit is well scrambled, N·Σp² ≈ 2 and the score is about F. This is the sense in which XEB “approximates fidelity”: it does so for a specific, benign noise picture and a scrambled circuit, which is why the later debates about what it certifies matter.",
      ],
    },
    {
      heading: "A 9-qubit Sycamore-style circuit computed for this page",
      body: [
        "The site’s random circuit sampling lab already works with 8 qubits in a chain, 12 layers and CZ gates (with the same three single-qubit gates used here), and the dictionary entries use 3-qubit toys and 50- to 60-qubit fidelity budgets. So this example uses a different layout and gate: a 3 × 3 grid of 9 qubits, labelled 0 to 8 row by row, with the Sycamore two-qubit gate fSim(θ, φ) at θ = π/2 and φ = π/6. The fSim matrix on |00⟩, |01⟩, |10⟩, |11⟩ has 1 in the first diagonal entry, cos θ = 0 and −i sin θ = −i swapping the two middle states, and e^(−iφ) on |11⟩, so it is an iSWAP-like exchange with a conditional phase of π/6. Sycamore’s supplement reports its gates were tuned to θ ≈ π/2 and φ ≈ π/6, and the same supplement names the single-qubit set √X, √Y and √W, where W = (X + Y)/√2.",
        "The four coupler patterns on the grid are A: horizontal pairs (0,1), (3,4), (6,7); B: horizontal pairs (1,2), (4,5), (7,8); C: vertical pairs (0,3), (1,4), (2,5); D: vertical pairs (3,6), (4,7), (5,8). Each pattern touches three pairs, so each cycle has 9 single-qubit gates and 3 two-qubit gates. The cycles follow ABCDCDAB, the eight-cycle order named in Sycamore’s supplement, repeated. With 14 cycles and a closing layer of single-qubit gates, the circuit has 9 × 15 = 135 single-qubit gates and 14 × 3 = 42 two-qubit gates, and Qiskit reports a depth of 29. The random choices come from NumPy’s default generator with seed 2026; each qubit’s gate is drawn from the two gates it did not receive in the previous cycle, as Sycamore did.",
        "The state was evolved in NumPy by contracting each gate into a 9-index tensor, then the same gate list was rebuilt as a Qiskit circuit and evaluated with Statevector. After reversing the bit order (Qiskit counts qubit 0 as the least significant bit), the two sets of 512 probabilities agree to 1.6 × 10⁻¹⁷, and they sum to 1 to twelve decimal places.",
      ],
      table: {
        caption: "Porter–Thomas check for the 9-qubit, 14-cycle circuit (seed 2026). Counts of the 512 bit strings by scaled probability N·p, against the exponential law’s expectation 512 × (e^(−a) − e^(−b)). Computed on 24 December 2026.",
        headers: ["N·p range", "Strings in this circuit", "Porter–Thomas expectation"],
        rows: [
          ["0 to 0.5", "184", "201.5"],
          ["0.5 to 1", "142", "122.2"],
          ["1 to 2", "112", "119.1"],
          ["2 to 4", "68", "59.9"],
          ["4 and above", "6", "9.4"],
        ],
      },
      after: [
        "The summary statistics tell the same story. The share of strings with N·p > 1 is 186/512 = 0.3633, against e⁻¹ = 0.3679. The heavier half of the strings carries 0.828 of the probability, against 0.847. The largest single probability is 0.0109, or N·p = 5.57, and the smallest is 1.4 × 10⁻⁷. The Kolmogorov–Smirnov distance between the empirical distribution of N·p and the exponential law is 0.048. The second moment N·Σp² is 1.855, below the ideal value of about 2. To see whether that is a sign of under-scrambling or just one instance’s luck, the same construction was repeated for 20 fresh circuits (seed 99): N·Σp² averaged 1.983 with a standard deviation of 0.084 and a range of 1.81 to 2.15. The seed-2026 instance is about 1.5 standard deviations low, which is ordinary scatter for 512 outcomes.",
        "One practical consequence: for this particular circuit a perfect sampler’s expected XEB is N·Σp² − 1 = 0.855, not 1. Experiments average over many circuit instances partly for this reason, and some analyses divide the measured score by the ideal score for the same circuit, which here would turn a raw score of 0.4274 into a normalised fidelity of 0.5.",
      ],
    },
    {
      heading: "Scoring ideal, uniform and depolarised samplers on that circuit",
      body: [
        "The next step draws 5,000 bit strings from four kinds of sampler and scores each set with F_XEB = 512 × mean(p(x)) − 1. The standard error is the sample standard deviation of 512·p(x) divided by √5,000. For a uniform sampler the per-sample spread is about 1, so the standard error is about 1/√5,000 ≈ 0.014, and every result below should be read against that yardstick. The depolarised samplers mix the ideal distribution with uniform noise in proportions F and 1 − F; the expected score is F × 0.855. The sampling generator uses seed 7.",
      ],
      table: {
        caption: "Linear XEB for the 9-qubit circuit with 5,000 samples per sampler, and the samples needed for a five-standard-error signal at the expected score. Computed on 24 December 2026.",
        headers: ["Sampler", "Expected XEB", "Measured XEB ± standard error", "Samples for 5σ"],
        rows: [
          ["Ideal (draw from p)", "0.855", "0.865 ± 0.017", "about 50"],
          ["Depolarised, F = 0.5", "0.427", "0.447 ± 0.016", "about 180"],
          ["Depolarised, F = 0.1", "0.086", "0.089 ± 0.014", "3,330"],
          ["Depolarised, F = 0.02", "0.017", "−0.0004 ± 0.013", "75,243"],
          ["Uniform (random strings)", "0", "−0.003 ± 0.013", "never"],
        ],
      },
      code: {
        caption: "The whole 9-qubit example in 24 lines. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3. Output below is what this listing printed.",
        lines: [
          "import numpy as np",
          "rng, n, cycles = np.random.default_rng(2026), 9, 14; N = 2**n",
          "X = np.array([[0, 1], [1, 0]], complex); Y = np.array([[0, -1j], [1j, 0]])",
          "sq = lambda P: (np.eye(2) + 1j * P) / np.sqrt(2) * np.exp(-1j * np.pi / 4)   # principal square root of a Pauli",
          "G1 = [sq(X), sq(Y), sq((X + Y) / np.sqrt(2))]                                  # √X, √Y, √W",
          "FS = np.diag([1, 0, 0, np.exp(-1j * np.pi / 6)]).astype(complex); FS[1, 2] = FS[2, 1] = -1j   # fSim(π/2, π/6)",
          "pat = {'A': [(3*r, 3*r+1) for r in range(3)], 'B': [(3*r+1, 3*r+2) for r in range(3)],",
          "       'C': [(c, c+3) for c in range(3)], 'D': [(c+3, c+6) for c in range(3)]}",
          "def gate(psi, U, qs):",
          "    t = np.moveaxis(psi.reshape([2]*n), qs, range(len(qs)))",
          "    t = np.tensordot(U.reshape([2]*(2*len(qs))), t, len(qs))",
          "    return np.moveaxis(t, range(len(qs)), qs).reshape(N)",
          "psi, prev = np.eye(N, dtype=complex)[0], [-1]*n",
          "for cyc in range(cycles + 1):",
          "    for k in range(n):",
          "        prev[k] = rng.choice([i for i in range(3) if i != prev[k]]); psi = gate(psi, G1[prev[k]], [k])",
          "    if cyc < cycles:",
          "        for a, b in pat['ABCDCDAB'[cyc % 8]]: psi = gate(psi, FS, [a, b])",
          "p = np.abs(psi)**2; s = np.random.default_rng(7)",
          "print('N·Σp² =', round(N * np.sum(p**2), 4), '| share with N·p > 1:', round(np.mean(N * p > 1), 4))",
          "xeb = lambda x: N * p[x].mean() - 1",
          "print('ideal:', round(xeb(s.choice(N, 5000, p=p)), 4), '| uniform:', round(xeb(s.integers(0, N, 5000)), 4))",
          "for F in (0.5, 0.1, 0.02):",
          "    print(f'F={F}: expected', round(F * (N * np.sum(p**2) - 1), 4), 'sampled', round(xeb(s.choice(N, 5000, p=F*p + (1-F)/N)), 4))",
        ],
      },
      after: [
        "Output: N·Σp² = 1.8548 | share with N·p > 1: 0.3633; ideal: 0.8646 | uniform: −0.0025; F=0.5: expected 0.4274 sampled 0.4469; F=0.1: expected 0.0855 sampled 0.0893; F=0.02: expected 0.0171 sampled −0.0004.",
        "The F = 0.02 row is the instructive one. Its expected score is about 1.3 standard errors at 5,000 samples, and this draw happened to land below zero. Nothing is wrong with the sampler; the sample is simply too small. The 5σ column uses the exact per-sample variance of 512·p(x) under each sampler (1.382 for the ideal sampler, 1.301 at F = 0.5, 0.974 at F = 0.1 and 0.880 at F = 0.02), and the required sample count scales as 1/F². That scaling is why the real experiments, at fidelities near 0.002, need millions of samples per circuit.",
        "The depolarised mixture is a model, not a device. To test it, the same 42-gate circuit was run as a density-matrix simulation in Qiskit Aer 0.18.4 with Qiskit 2.6.3, adding a depolarising error after every gate. In Qiskit’s convention a depolarising error of strength λ replaces the state with the maximally mixed state with probability λ, which corresponds to a Pauli error probability of λ(1 − 1/d²). With λ = 0.001 on single-qubit gates and λ = 0.005 on fSim gates, the exact noisy XEB was 0.647, or 0.757 of the ideal 0.855. The product of (1 − Pauli error) over all 177 gates predicts 0.742, and the product of (1 − λ) predicts 0.708. Doubling both error strengths gave 0.490 (0.573 normalised) against predictions of 0.550 and 0.500. So the digital error model, which multiplies fidelities gate by gate, is accurate to a few percent of the fidelity at this small size, with the measured XEB slightly above the Pauli-product prediction in both runs.",
      ],
    },
    {
      heading: "Gate-error budgets: how fast the XEB signal decays",
      body: [
        "If each gate fails independently with probability e, the expected XEB of a well-scrambled circuit with G gates is close to (1 − e)^G ≈ e^(−eG). The table below applies that rule with illustrative two-qubit error rates and gate counts, and adds two derived columns: the largest gate count that keeps the XEB above 0.001 (roughly the level of the 2019 and 2023 headline circuits), and the samples needed for a five-standard-error signal at G = 800 using 25/F². Single-qubit and readout errors are left out to keep the arithmetic visible; including them lowers every entry further.",
      ],
      table: {
        caption: "Expected XEB ≈ (1 − e)^G for illustrative per-gate errors e and gate counts G, with derived limits. All values computed on 24 December 2026; the inputs are illustrations, not device data.",
        headers: ["Error per gate e", "G = 150", "G = 400", "G = 800", "G = 1,500", "Largest G with XEB ≥ 0.001", "Samples for 5σ at G = 800"],
        rows: [
          ["0.10%", "0.861", "0.670", "0.449", "0.223", "6,904", "124"],
          ["0.25%", "0.687", "0.367", "0.135", "0.0234", "2,759", "1,372"],
          ["0.50%", "0.471", "0.135", "0.0181", "0.00054", "1,378", "76,035"],
          ["1.00%", "0.221", "0.018", "0.00032", "2.8 × 10⁻⁷", "687", "about 2.4 × 10⁸"],
        ],
      },
      after: [
        "Two lessons fall out. Halving the error rate roughly doubles the gate budget: at 1% per gate a circuit of about 690 gates already drives the signal below 0.001, while at 0.1% the budget is near 6,900. And the sample cost is brutal at the edge: moving from 0.25% to 0.5% error at 800 gates raises the samples needed for a clean signal about 55-fold.",
        "As a cross-check against a real device, take the medians in Table II of Sycamore’s supplement for simultaneous operation, 0.14% single-qubit error, 0.60% two-qubit error and 3.5% measurement error, and the supplement’s gate counts for the full 53-qubit, 20-cycle circuit, 1,113 single-qubit and 430 two-qubit gates. The product (1 − 0.0014)^1113 × (1 − 0.006)^430 × (1 − 0.035)^53 is 0.210 × 0.075 × 0.151 ≈ 0.0024, which sits next to the predicted total fidelity of 0.2% that IBM’s 2019 post quotes for the circuit. This page’s arithmetic uses medians rather than per-gate values, so it is a plausibility check, not a reproduction.",
      ],
    },
    {
      heading: "Published random circuit sampling experiments, in the authors’ words",
      body: [
        "The table gathers the headline numbers each group reported. All quantum run times and classical estimates are the authors’ own claims, made with the classical methods and machines they chose; later work has revised some of them, as the next section describes. Fidelities are estimates for circuits too large to verify directly.",
      ],
      table: {
        caption: "Headline random circuit sampling claims, as reported by the authors in the sources listed in the references (snapshot as of 24 December 2026).",
        headers: ["Year", "Group and device", "Circuit size", "Reported fidelity", "Quantum time (authors)", "Classical estimate (authors)"],
        rows: [
          ["2019", "Google AI Quantum, Sycamore (54 qubits)", "53 qubits, 20 cycles; 1,113 single-qubit and 430 two-qubit gates", "Predicted total about 0.2%", "200 s for one instance, sampled a million times", "10,000 years on the fastest supercomputer"],
          ["2021", "USTC, Zuchongzhi (66 functional qubits)", "Up to 56 qubits, 20 cycles", "Not stated in the abstract", "About 1.2 hours", "At least 8 years on the most powerful supercomputer; 2 to 3 orders of magnitude harder than the 2019 task"],
          ["2023 (Nature 2024)", "Google Quantum AI (Morvan and colleagues)", "67 qubits, 32 cycles, 880 entangling gates", "About 1.5 × 10⁻³", "Over 70 million samples collected for one circuit", "Stated to be beyond existing classical supercomputers even accounting for noise"],
          ["2024", "Google Quantum AI, Willow (105 qubits)", "Not given in the announcement", "Not given in the announcement", "Under five minutes", "10²⁵ years on Frontier, assuming full access to secondary storage with no bandwidth overhead"],
        ],
      },
      after: [
        "Ratios help to see what is being claimed. Google’s 2019 figures imply a factor of about 1.6 × 10⁹ between 10,000 years and 200 seconds. USTC’s 2021 figures imply about 58,000 between 8 years and 1.2 hours. Google’s 2024 figures imply a factor of about 10³⁰ between 10²⁵ years and five minutes. None of these factors is a measured speedup: each divides a measured quantum run time by an estimated classical run time for a method the authors judged best at the time.",
        "The 2023 entry shows how small the signal is at the frontier. With an expected fidelity of 1.5 × 10⁻³ and more than 70 million samples, the statistical uncertainty from 1/√S is about 1.2 × 10⁻⁴, so the signal sits roughly 12 standard errors above zero, comfortable statistically but entirely dependent on the extrapolation that predicts it.",
      ],
    },
    {
      heading: "The classical side: from 10,000 years to 15 hours",
      body: [
        "The 2019 classical estimate assumed a particular simulation strategy. IBM’s Edwin Pednault, Dmitri Maslov, John Gunnels and Jay Gambetta replied on 22 October 2019 that the 10,000-year figure failed to account fully for plentiful disk storage, and that an ideal simulation of the same task, with far greater fidelity than the device, could be performed in 2.5 days. They described this as a conservative, worst-case estimate, pointed to an accompanying preprint for details, and criticised the term “quantum supremacy” itself as one that encourages overhyped reporting. Their post presents the 2.5 days as an expected run time; it does not report actually running the simulation.",
        "The strongest catch-up so far on the 2019 circuit came from tensor networks. A tensor network writes the circuit’s amplitudes as a contraction of many small tensors, and the cost depends on the order of contraction and on how many indices must be cut (sliced) to fit in memory. Feng Pan, Keyang Chen and Pan Zhang (arXiv:2111.03011, Physical Review Letters 2022) proposed contracting the network only once to obtain many correlated amplitudes, then producing uncorrelated samples from them. For the 53-qubit, 20-cycle Sycamore circuit they report one million uncorrelated bit strings from an approximate state with fidelity about 0.0037, in about 15 hours on a cluster of 512 GPUs, and they estimate that an ideal implementation on an exaflop machine would take a few dozen seconds. Their fidelity of 0.0037 is about 1.85 times the device’s predicted 0.002.",
        "Low fidelity helps the classical side because a sliced contraction can skip most slices and still give a state with a known, small overlap with the ideal one; at a target XEB of 0.002 rather than 1, the cost falls roughly in proportion. The classical competitor has to match a noisy device, not an ideal one.",
        "Xun Gao, Marcin Kalinowski, Chi-Ning Chou, Mikhail Lukin, Boaz Barak and Soonwon Choi pushed this further (arXiv:2112.01657, PRX Quantum). Their abstract describes a classical algorithm that, on one GPU within 2 seconds, reaches XEB values of 2–12% of those obtained in experiments by exploiting weaknesses of the benchmark rather than simulating the circuits, and reports that its scaling with system size is better than that of noisy devices for commonly studied random circuit ensembles. Their conclusion is that “the XEB alone has limited utility as a benchmark for quantum advantage”: in an honest setting XEB tracks fidelity under conditions that can be checked, but against an adversary a high XEB does not imply faithful simulation of the dynamics.",
      ],
      bullets: [
        "State vector: store all 2ⁿ amplitudes; 53 qubits need about 72 PB at 8 bytes per amplitude, which is why the 2019 estimate avoided it and IBM’s answer leaned on disk.",
        "Schrödinger–Feynman hybrid: split the chip into two halves simulated separately and sum over the cut gates; the Sycamore supplement used this, via Google’s qsimh program, above 38 qubits for verification.",
        "Tensor-network contraction with slicing: trade memory for repeated work; cost depends on the contraction order, and dropping slices lowers fidelity in proportion.",
        "Spoofing XEB directly: aim at the score rather than the distribution, as Gao and colleagues showed is possible for part of the experimental value.",
      ],
    },
    {
      heading: "Noise, phase transitions and the asymptotic limit",
      body: [
        "Dorit Aharonov, Xun Gao, Zeph Landau, Yunchao Liu and Umesh Vazirani (arXiv:2211.03999, posted November 2022) give a polynomial-time classical algorithm that samples from the output of a noisy random circuit, to within inverse-polynomial total variation distance, when the noise rate per gate is a constant and the circuit is in the anti-concentration regime. Their abstract draws the consequence that, under constant per-gate noise, random circuit sampling cannot be the basis of a scalable experimental violation of the extended Church–Turing thesis. It also states two caveats that are easy to drop in retellings: the algorithm is not practical in its current form, and it does not address finite-size supremacy experiments. The result says that as systems grow at fixed error rates, the noise eventually wins; it does not say any particular experiment was easy to simulate.",
        "Morvan and colleagues at Google Quantum AI (arXiv:2304.11119, Nature 2024) asked the finite-size question directly. In the PDF they report two transitions visible in XEB. One is dynamical, a function of the number of cycles, continuing the known anti-concentration point of noiseless circuits. The other is driven by noise: when the total error per cycle exceeds a critical value, the output stops behaving like a globally entangled random state and becomes cheaper to imitate. Using a weak-link model that tunes the balance between noise and entangling evolution, the paper delimits a lower bound of 0.47 errors per cycle for the critical rate, and its two-dimensional numerics put the transition in a narrow range of about 0.5 to 0.6. The authors state that their 67- and 70-qubit experiments fall well within the weak-noise regime.",
        "Errors per cycle is a simple quantity to estimate. For the 9-qubit example with λ = 0.001 and λ = 0.005, the Pauli error probabilities are 0.00075 and 0.0047, so one cycle of 9 single-qubit and 3 two-qubit gates carries about 0.021 expected errors, and 14 cycles about 0.29; e^(−0.29) ≈ 0.75 is close to the Aer result above. As an illustration at scale, applying the 2019 Sycamore medians (0.14% and 0.60%) to a 53-qubit cycle with 53 single-qubit and 21.5 two-qubit gates on average gives about 0.20 errors per cycle, and to a 67-qubit cycle with 27.5 two-qubit gates (880 over 32 cycles) about 0.26. Both are well below 0.47, consistent with the authors’ statement, though the 2023 device’s own error rates are not these.",
      ],
    },
    {
      heading: "What a passing XEB score does and does not certify",
      body: [
        "Three claims are often merged: the device has a certain fidelity; its output is hard to reproduce classically; quantum computers are now more capable. XEB bears on the first, under assumptions; the second needs a hardness argument and a classical comparison; the third does not follow from RCS.",
      ],
      bullets: [
        "It does show, for circuits small enough to simulate, that the device’s samples are correlated with the ideal distribution by an amount close to the gate-by-gate fidelity model. The Sycamore supplement reports patch and full XEB agreeing with a typical deviation of about 5% of the fidelity and a worst case of 10% at 34 qubits.",
        "It does support, by extrapolation, a fidelity estimate for full-size circuits. That estimate assumes errors stay uncorrelated and the model that worked at small size keeps working.",
        "It does not certify the output distribution in an adversarial sense. Gao and colleagues show that a classical program can collect a fraction of the experimental XEB cheaply, so a score alone cannot rule out a clever spoofer.",
        "It does not measure the quantum speedup. That comes from a separate estimate of the best classical method at the device’s fidelity, which has moved by orders of magnitude for the 2019 task.",
        "It does not certify usefulness. Google’s own 2024 announcement describes RCS as having no known real-world applications.",
        "It does not survive arbitrary scaling at fixed noise. Aharonov and colleagues show noisy RCS becomes classically easy asymptotically, and Morvan and colleagues show a critical error per cycle beyond which the hard phase is lost.",
      ],
    },
    {
      heading: "Reading the next random circuit sampling announcement",
      body: [
        "The questions below turn a headline into something checkable; the lesson Judging Quantum Advantage Claims applies them to the published rebuttals.",
      ],
      bullets: [
        "Size: how many qubits and cycles, and how many two-qubit gates in total? Multiply by the reported two-qubit error to see whether the claimed fidelity is plausible, as in the budget table above.",
        "Fidelity: what XEB is reported for the largest circuits, how was it estimated (patch, elided or model-based), and how many samples support it? At 25/F² samples for five standard errors, a claimed fidelity of 10⁻³ needs at least about 25 million samples.",
        "Classical baseline: which classical method, on which machine, with what memory and storage assumptions? Google’s 2024 estimate, for example, assumes full access to secondary storage with no bandwidth overhead, which the post itself calls generous.",
        "Target fidelity: does the classical estimate aim at an ideal simulation or at the device’s low fidelity? The second is the fair comparison and is usually far cheaper.",
        "Who made the claim: an experimental team’s own estimate, a competing lab’s rebuttal, or an independent reproduction? Label each accordingly.",
        "What has happened since: check for tensor-network or spoofing papers that cite the claim. For the 2019 task, the reported classical cost fell from 10,000 years to a 15-hour GPU run in about two years.",
        "Noise regime: is the error per cycle comfortably below the critical value that Morvan and colleagues describe, and is the team’s error rate falling as the circuits grow?",
      ],
    },
  ],
  refs: [
    { title: "Characterizing Quantum Supremacy in Near-Term Devices", url: "https://arxiv.org/abs/1608.00263", publisher: "S. Boixo, S. V. Isakov, V. N. Smelyanskiy, R. Babbush, N. Ding, Z. Jiang, M. J. Bremner, J. M. Martinis, H. Neven; arXiv:1608.00263 (Nature Physics, 2018)", note: "Opened 24 December 2026. Abstract page: authors, first submission 31 July 2016, DOI 10.1038/s41567-018-0124-x; sampling from pseudo-random circuits, simulations up to 42 qubits, about fifty superconducting qubits suggested, cross entropy introduced as a fidelity-approximating benchmark." },
    { title: "Quantum Supremacy Using a Programmable Superconducting Processor", url: "https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/", publisher: "Google Research blog (J. Martinis, S. Boixo), 23 October 2019", note: "Opened 24 December 2026. Checked the 54-qubit Sycamore processor with 53 qubits used, 200 seconds for the target computation, the 10,000-year supercomputer estimate, the statement that no useful application is claimed yet, and certified randomness described as ongoing work." },
    { title: "Supplementary information for Quantum supremacy using a programmable superconducting processor", url: "https://arxiv.org/pdf/1910.11333", publisher: "F. Arute et al., arXiv:1910.11333", note: "Opened 24 December 2026. In the PDF, checked fSim tuned to θ ≈ π/2 and φ ≈ π/6, the ABCDCDAB pattern, the √X, √Y, √W gate set, Table II medians (simultaneous: 0.14% single-qubit, 0.60% two-qubit, 3.5% measurement error), Table IV gate counts (1,113 and 430 for 53 qubits, 20 cycles), state-vector simulation to 38 qubits with up to 3.8 TB memory, and patch-versus-full XEB agreement of about 5% (worst 10% at 34 qubits)." },
    { title: "On “Quantum Supremacy”", url: "https://www.ibm.com/quantum/blog/on-quantum-supremacy", publisher: "IBM Quantum blog (E. Pednault, D. Maslov, J. Gunnels, J. Gambetta), 22 October 2019", note: "Opened 24 December 2026. Checked the 2.5-day worst-case estimate for an ideal simulation using disk storage, the claim of far greater fidelity than the device, the quoted 0.2% predicted fidelity, and the authors’ criticism of the term; the post presents an expected run time rather than a completed run." },
    { title: "Solving the sampling problem of the Sycamore quantum circuits", url: "https://arxiv.org/abs/2111.03011", publisher: "F. Pan, K. Chen, P. Zhang; arXiv:2111.03011 (Physical Review Letters 129, 090502, 2022)", note: "Opened 24 December 2026. Abstract page: one million uncorrelated samples for the 53-qubit, 20-cycle circuit at fidelity about 0.0037, about 15 hours on 512 GPUs, single contraction of the tensor network, and an estimate of a few dozen seconds on an exaflop machine." },
    { title: "Strong quantum computational advantage using a superconducting quantum processor", url: "https://arxiv.org/abs/2106.14734", publisher: "Y. Wu et al.; arXiv:2106.14734 (Physical Review Letters 127, 180501, 2021)", note: "Opened 24 December 2026. Abstract page: Zuchongzhi with 66 functional qubits, random circuit sampling up to 56 qubits and 20 cycles, about 1.2 hours of sampling against at least 8 years classically, and 2 to 3 orders of magnitude more classical cost than the 2019 task." },
    { title: "Limitations of Linear Cross-Entropy as a Measure for Quantum Advantage", url: "https://arxiv.org/abs/2112.01657", publisher: "X. Gao, M. Kalinowski, C.-N. Chou, M. D. Lukin, B. Barak, S. Choi; arXiv:2112.01657 (PRX Quantum)", note: "Opened 24 December 2026. Abstract page: one-GPU algorithm reaching 2–12% of experimental XEB values within 2 seconds, scaling better than noisy devices for common ensembles, and the conclusion that XEB alone has limited utility as an advantage benchmark." },
    { title: "A polynomial-time classical algorithm for noisy random circuit sampling", url: "https://arxiv.org/abs/2211.03999", publisher: "D. Aharonov, X. Gao, Z. Landau, Y. Liu, U. Vazirani; arXiv:2211.03999 (DOI 10.1145/3564246.3585234)", note: "Opened 24 December 2026. Abstract page: polynomial-time sampling at constant noise per gate in the anti-concentration regime, the implication for scalable violations of the extended Church–Turing thesis, and the stated caveats that it is not practical as formulated and does not address finite-size experiments." },
    { title: "Phase transition in Random Circuit Sampling", url: "https://arxiv.org/pdf/2304.11119", publisher: "A. Morvan et al., Google Quantum AI; arXiv:2304.11119 (Nature, 2024)", note: "Opened 24 December 2026. In the PDF, checked the two transitions, the 67-qubit, 32-cycle experiment with 880 entangling gates and estimated fidelity 1.5 × 10⁻³, over 70 million samples for one circuit, the lower bound of 0.47 errors per cycle and the 0.5 to 0.6 range from 2D numerics, and the statement that the experiments are in the weak-noise regime." },
    { title: "Meet Willow, our state-of-the-art quantum chip", url: "https://blog.google/innovation-and-ai/technology/research/google-willow-quantum-chip/", publisher: "Google blog (H. Neven), 9 December 2024", note: "Opened 24 December 2026. Checked the 105-qubit chip, the claim of under five minutes against 10²⁵ years on Frontier, the assumption of full secondary storage with no bandwidth overhead, and the statement that RCS has no known real-world applications." },
  ],
};
