import type { DeepProfile } from "../deepTypes";

export const quantumReservoirComputing: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "Fujii and Nakajima’s 2016 proposal and the numbers it reported",
      body: [
        "The first version of Keisuke Fujii and Kohei Nakajima’s paper (arXiv 1602.08159, 26 February 2016) defines the whole method in a few lines. Each input sₖ, binary or continuous in [0, 1], is written into qubit 1 at intervals τ by replacing that qubit’s state with √(1 − sₖ)|0⟩ + √sₖ|1⟩. The register then evolves under a fully connected transverse-field Ising Hamiltonian, H = Σ Jᵢⱼ XᵢXⱼ + h Σ Zᵢ, with each Jᵢⱼ drawn at random from [−J/2, J/2]. The signals are xᵢ = Tr[(I + Zᵢ)/2 · ρ(t)] for each qubit, which carry the same information as ⟨Zᵢ⟩. Each interval is cut into V sub-steps, and the signal of every qubit at every sub-step is a separate feature, a virtual node.",
        "Their main benchmarks used J = 2h (in their units), step times τ from 0.125 to 128, and V from 1 to 50; they report that short-term memory capacity stops growing at about V = 10. They call the measured signals true nodes and the unmeasured correlations, which still shape the dynamics, hidden nodes. They also report that the parity-check (non-linear memory) capacity appears to approach 2(N − 2), and say they do not know why.",
        "The paper is explicit about what was not modelled. It assumes an ensemble system such as liquid or solid-state NMR, so measurement back-action is ignored and averages are read in real time through a coil. It did test noise: pure dephasing at rates of 10⁻² to 10⁻³ left performance unchanged, higher rates lowered linear memory but raised parity-check capacity, and Gaussian readout noise with variance from 10⁻⁶ to 10⁻³ degraded results gradually rather than abruptly.",
      ],
      table: {
        caption: "Simulation results reported by Fujii and Nakajima (arXiv 1602.08159 v1), authors’ values. NMSE is normalised mean squared error; ESN is an echo-state network. No hardware was used.",
        headers: ["Task", "Quantum reservoir", "Reported quantum result", "Reported comparison"],
        rows: [
          ["NARMA2, input a sum of sine waves", "6 qubits, V = 10", "NMSE 4.9 × 10⁻⁸", "Linear regression 1.7 × 10⁻⁵"],
          ["NARMA5, same input", "6 qubits, V = 10", "NMSE 7.6 × 10⁻⁶", "Linear regression 3.0 × 10⁻³"],
          ["NARMA20, same input", "6 qubits, V = 10", "NMSE 3.8 × 10⁻⁵", "Linear regression 2.3 × 10⁻³"],
          ["NARMA5, random input", "5 qubits, V = 50, τ = 128", "Between ESNs of 30 and 50 nodes", "ESN baselines"],
          ["NARMA20, random input", "5 qubits, τ = 1, V > 5", "Between ESNs of 50 and 100 nodes", "ESN baselines"],
          ["Short-term memory capacity", "5 qubits, τ = 0.5 or 1", "About 20", "Described as much higher than 500-node ESNs"],
          ["Overall comparison", "7 qubits, τ = 2, V = 10 to 50", "Comparable to 500-node ESNs", "7 × 50 = 350 readout signals, still fewer than 500"],
        ],
      },
      after: [
        "Two cautions follow from the table itself. The tiny NMSE values come from a smooth, predictable input built from sine waves; with random input the same family of reservoirs sat between ESNs of a few tens of nodes. And the “7 qubits ≈ 500 nodes” comparison counts physical qubits, while the readout actually used up to 350 signals, each an exact expectation value.",
      ],
    },
    {
      heading: "Tracing the first four inputs through a four-qubit reservoir",
      body: [
        "This page’s worked example uses a smaller reservoir than the dictionary entry (4 qubits instead of 5), a longer step (τ = 4 instead of 1), a different task (NARMA2 plus a classical comparison) and adds shot noise. One reservoir, random seed 7, had couplings J₁₂ = 0.125, J₁₃ = 0.397, J₁₄ = 0.276, J₂₃ = −0.275, J₂₄ = −0.200 and J₃₄ = 0.374, with field h = 0.5. These numbers are an illustration, not taken from any paper.",
        "A one-line hand check first. If the input is s = 0.8, the injected qubit is √0.2|0⟩ + √0.8|1⟩ and ⟨Z₁⟩ = 0.2 − 0.8 = −0.6, that is 1 − 2s. Right after injection the first feature is a linear function of the newest input. Everything non-linear comes from the evolution that follows.",
        "Starting from |0000⟩, the first four inputs of our random series were 0.179, 0.640, 0.467 and 0.371. The table gives the four averages ⟨Zᵢ⟩ at the end of each step (V = 1, τ = 4), from an exact 16 × 16 density-matrix calculation.",
      ],
      table: {
        caption: "QuantumAtlas simulation, 27 December 2026: ⟨Zᵢ⟩ after each injection and evolution, 4-qubit reservoir (seed 7), exact expectation values.",
        headers: ["Step k", "Input sₖ", "⟨Z₁⟩", "⟨Z₂⟩", "⟨Z₃⟩", "⟨Z₄⟩"],
        rows: [
          ["1", "0.179", "0.837", "0.649", "0.746", "0.710"],
          ["2", "0.640", "0.520", "−0.030", "0.472", "0.209"],
          ["3", "0.467", "0.324", "−0.033", "0.305", "−0.002"],
          ["4", "0.371", "0.206", "0.100", "0.205", "0.092"],
        ],
      },
      after: [
        "Two things are visible. First, ⟨Z₁⟩ after evolution is not 1 − 2sₖ (at step 1 that would be 0.642, but the table shows 0.837): the couplings have moved some of the input into the other qubits within one step. Second, the values drift away from the starting point +1 over the first steps; the influence of |0000⟩ is being washed out, which is why the first 200 steps are dropped before training.",
      ],
    },
    {
      heading: "The echo-state check: forgetting the starting state",
      body: [
        "Mujal and coauthors’ 2021 review lists the conditions a reservoir must meet. The dynamics must be contractive: two different initial states, driven by the same inputs, must converge, which gives fading memory and the echo-state property. Different input histories must give different outputs (separability). And the state must depend non-linearly on the inputs so that a linear readout can do non-trivial work. They add that disorder enriches the dynamics, while symmetries create conserved quantities that waste degrees of freedom.",
        "Contraction is easy to test in simulation. We started the seed-7 reservoir once in |0000⟩ and once in |1111⟩, fed both the same input series, and computed the trace distance between the two density matrices after each step. Trace distance is half the sum of the absolute eigenvalues of ρ_A − ρ_B: 1 means perfectly distinguishable, 0 means identical.",
      ],
      table: {
        caption: "QuantumAtlas simulation, 27 December 2026: trace distance between two runs of the same reservoir started in |0000⟩ and |1111⟩, same inputs, τ = 4.",
        headers: ["After step", "1", "2", "3", "5", "10", "20", "40"],
        rows: [
          ["Trace distance", "1.000", "0.984", "0.788", "0.526", "0.142", "0.0084", "0.0005"],
        ],
      },
      after: [
        "The distance stays at 1.000 after step 1 because only qubit 1 has been reset; qubits 2 to 4 still hold |000⟩ in one run and |111⟩ in the other. From then on the reset keeps removing information and the couplings keep moving more of it into qubit 1, so the gap falls below 0.01 by step 20 and to 0.0005 by step 40. With a 200-step wash-out the starting state is irrelevant to the trained readout. A closed system without the reset would not contract at all, since unitary evolution preserves trace distance: the forgetting comes entirely from the non-unitary injection step, or, on hardware, from dissipation.",
      ],
    },
    {
      heading: "Memory and NARMA2 scores against echo-state networks",
      body: [
        "For the full test we drew 10 random reservoirs (seeds 100 to 109, same h, τ = 4) and drove each with the same 3,000 inputs. Readout weights were fitted by least squares with a ridge term of 10⁻⁸ on steps 200 to 1,999 and scored on steps 2,000 to 2,999. Short-term memory is the sum over delays d = 1 to 10 of the test r² between the readout and sₖ₋d. NARMA2 used u(k) = s(k)/2, so the driving signal lies in [0, 0.5]; its target had mean 0.236 and variance 0.000687.",
        "The classical comparison is an echo-state network: x(k) = tanh(W x(k − 1) + w_in s(k) + b), with W a random Gaussian matrix rescaled to spectral radius 0.9, w_in uniform in [−1, 1] and b uniform in [−0.2, 0.2], read out the same way. We did not tune either model beyond these first choices. The linear baseline uses the current and nine previous raw inputs, so its memory sum of 9.00 is trivially built in (delays 1 to 9 are among its features) and is shown only for completeness.",
      ],
      table: {
        caption: "QuantumAtlas simulation, 27 December 2026: mean over 10 random reservoirs (min–max in brackets), test on 1,000 steps. Shot rows estimate every feature from S single-shot ±1 outcomes in training and testing.",
        headers: ["Model", "Readout features", "Memory sum, d = 1–10", "NARMA2 NMSE"],
        rows: [
          ["Linear fit on raw inputs", "10", "9.00 (built in)", "0.178"],
          ["Quantum reservoir, V = 1", "4", "1.72 (1.04–2.27)", "0.351 (0.188–0.702)"],
          ["Quantum reservoir, V = 4, exact", "16", "4.10 (3.40–5.68)", "0.127 (0.063–0.210)"],
          ["Quantum reservoir, V = 4, 10,000 shots", "16", "3.54 (2.58–4.49)", "0.152 (0.085–0.257)"],
          ["Quantum reservoir, V = 4, 1,000 shots", "16", "2.73 (1.95–3.66)", "0.207 (0.131–0.354)"],
          ["Quantum reservoir, V = 4, 100 shots", "16", "1.61 (1.02–2.24)", "0.314 (0.214–0.506)"],
          ["Echo-state network, 4 nodes", "4", "2.38 (1.89–2.65)", "0.476 (0.268–0.761)"],
          ["Echo-state network, 16 nodes", "16", "6.19 (5.21–7.03)", "0.163 (0.073–0.255)"],
          ["Echo-state network, 50 nodes", "50", "8.78 (7.92–9.59)", "0.043 (0.018–0.058)"],
        ],
      },
      after: [
        "Delay by delay, the exact 16-feature quantum reservoir recalled the previous input with r² = 0.961, then 0.861, 0.734, 0.529 and 0.381 for delays 2 to 5, falling to 0.067 at delay 10. The 16-node ESN held on longer: 0.991, 0.975, 0.946, 0.893, 0.788 for delays 1 to 5 and 0.067 at delay 10. With 1,000 shots the quantum reservoir’s numbers dropped to 0.904, 0.695, 0.450, 0.279 and 0.167 for delays 1 to 5.",
        "Read honestly, the table says three things. Virtual nodes matter a lot: four times more samples of the same four qubits raised memory from 1.72 to 4.10. With exact features the quantum reservoir had less memory than a same-size ESN but a slightly lower NARMA2 error on average (0.127 against 0.163), with wide overlap between the ranges. And shots erase the difference: at 1,000 shots per feature the quantum reservoir lost to the plain linear fit on NARMA2, and a 50-node ESN, still trivial to run on a laptop, beat every quantum row.",
      ],
    },
    {
      heading: "Step time, field strength and the memory–non-linearity balance",
      body: [
        "Martínez-Peña, Giorgi, Nokkala, Soriano and Zambrini (Physical Review Letters 127, 100502, 2021) studied a 10-spin version of the same model, H = Σ Jᵢⱼ σˣᵢσˣⱼ + ½ Σ (h + Dᵢ) σᶻᵢ, with couplings uniform in [−J_s/2, J_s/2] and on-site disorder Dᵢ uniform in [−W, W]. Using the mean gap ratio of the energy levels (about 0.386 for localized, Poisson-like spectra and about 0.535 for ergodic, random-matrix-like spectra) they mapped where the dynamics thermalize. Their reported findings: localized phases performed worst, converged slowly and depended on the initial state; the ergodic phase converged quickly; and the performance measure peaked at the transition between the two, where linear memory and non-linearity balanced. In a single NARMA10 run the best result came from the transition point h/J_s = 0.1, not from deep in the ergodic phase.",
        "Four qubits are far too few to have phases in that sense, but the same trade-off already shows up when the step time or field is changed. We repeated the 10-reservoir average for several values of τ (with h = 0.5) and of h (with τ = 4), keeping V = 4.",
      ],
      table: {
        caption: "QuantumAtlas simulation, 27 December 2026: 4-qubit reservoir, V = 4, exact features, mean of 10 random reservoirs. Each row changes one setting from the base case τ = 4, h = 0.5.",
        headers: ["Setting", "Memory sum, d = 1–10", "NARMA2 NMSE"],
        rows: [
          ["τ = 0.25", "0.01", "1.008"],
          ["τ = 1", "5.57", "0.312"],
          ["τ = 4 (base)", "4.10", "0.127"],
          ["τ = 16", "3.92", "0.121"],
          ["h = 0.05", "4.83", "0.390"],
          ["h = 2", "4.33", "0.119"],
          ["h = 8", "4.42", "0.125"],
        ],
      },
      after: [
        "At τ = 0.25 the input qubit is reset before the couplings can pass anything on, so the reservoir remembers nothing and NARMA2 is no better than guessing the mean. At τ = 1 it has the most linear memory of all settings but a NARMA2 error more than twice the base case; at τ = 4 and 16 memory drops a little and NARMA2 error falls by more than half, because longer evolution mixes inputs more strongly. A very weak field (h = 0.05) had good memory but poor NARMA2 error. The lesson matches the larger study: the best reservoir is not the one with the most memory or the most mixing, and the setting has to be found per task.",
      ],
    },
    {
      heading: "What shots and back-action cost",
      body: [
        "Our shot model is generous. Each feature at each step was drawn independently from a binomial distribution with the exact probability, as if the input history were replayed from the beginning for every time step and every feature, with no drift between runs. A ±1 outcome near ⟨Z⟩ = 0 has standard error 1/√S: 0.100 at 100 shots, 0.0316 at 1,000 and 0.0100 at 10,000. The fine structure that carries memory of older inputs is smaller than that, so it disappears first, which is why the long-delay r² values collapse under shot noise.",
        "Replaying the history is what makes the cost grow fast. To read the features at step k one must inject k inputs, so a series of length L costs S × (1 + 2 + … + L) = S × L(L + 1)/2 injections. Hu, Khan, Bronn, Angelatos, Rowlands, Ribeill and Türeci describe this as O(L²S) and their alternative as O(LS): split the register into memory qubits that are never measured and readout qubits that are measured and reset at every step. The Mujal review lists the other two ways out, ensembles of identical systems read weakly (as in NMR) and sequential weak measurements whose back-action is modelled, and calls single-realization online processing an open goal.",
      ],
      table: {
        caption: "Injection steps needed for S = 1,000 shots per time step, computed for this page (arithmetic, not a measured runtime).",
        headers: ["Series length L", "Re-run from start, S × L(L + 1)/2", "Measure and reset part of the register, S × L", "Ratio"],
        rows: [
          ["100", "5,050,000", "100,000", "50.5"],
          ["1,000", "500,500,000", "1,000,000", "500.5"],
          ["10,000", "50,005,000,000", "10,000,000", "5,000.5"],
        ],
      },
      after: [
        "The ratio is (L + 1)/2, so the re-run protocol is hopeless for long streams even at modest shot counts. Mid-circuit measurement fixes the scaling, not the shot count: each time step still needs S repetitions of the circuit up to that point unless many copies run in parallel, and the features from a single shot are ±1 strings, not averages.",
      ],
    },
    {
      heading: "Hardware runs from 2020 to 2024, and what each one showed",
      body: [
        "Every experiment below is a proof of principle with its own baseline, so their numbers are not comparable with one another or with the simulation tables above. All values are the authors’ reported values from the papers listed in the references.",
      ],
      table: {
        caption: "Quantum reservoir and extreme-learning-machine experiments on hardware, as reported by the authors.",
        headers: ["Paper", "Device and size", "Readout and shots", "Task and reported result", "What it did not show"],
        rows: [
          ["Chen, Nurdin, Yamamoto (2020, Physical Review Applied 14, 024065)", "IBM Boeblingen (4- and 10-qubit reservoirs), Ourense and Vigo (5 qubits each)", "1,024 random circuits per reservoir; 1,024 shots per circuit on Boeblingen, 8,192 on the 5-qubit devices", "Five benchmark tasks; 10-qubit Boeblingen prediction NMSE 0.043 to 0.079 on tasks I to IV, 0.47 on task V", "No classical reservoir baseline; two drifting qubits had their weights set to zero"],
          ["Suzuki, Gao, Pradel, Yasuoka, Yamamoto (2022, Scientific Reports 12)", "IBM Melbourne and Toronto, 8 to 12 qubits", "8,192 shots per time step, device noise as the dissipation", "NARMA2 NMSE 8.9 × 10⁻⁶ on Melbourne against 1.8 × 10⁻⁵ for linear regression; NARMA10 not better than linear regression", "Generally worse than a standard echo-state network; results depended strongly on the device"],
          ["Hu, Khan, Bronn, Angelatos, Rowlands, Ribeill, Türeci (2024, arXiv 2312.16165)", "IBM Algiers, 7-qubit chain: 3 memory and 4 readout qubits", "Mid-circuit measurement and reset of readout qubits; 125 shots per circuit", "Channel equalisation of 4-level symbols at 20 dB; 20-symbol run of about 117 µs against mean T1 of 124 µs; beat logistic regression at large enough shot counts", "Compared only with logistic regression and rounding; short experimental runs; drift during hours of queueing"],
          ["Kornjača and coauthors, QuEra, Harvard, JILA (2024, arXiv 2407.02553)", "QuEra Aquila, up to 108 atoms in a 9 × 12 array", "40 to 220 shots per data point", "MNIST 3 versus 8 test accuracy 0.935 at 220 shots; a (7.1 ± 3.1)% edge over a classical spin reservoir on a constructed data set", "No recurrence (memoryless form); authors do not claim a general quantum advantage"],
        ],
      },
      after: [
        "The 2024 Hu experiment is the most direct answer to the back-action problem: by measuring only readout qubits and resetting them, the authors report processing that is not limited by coherence time, with a simulated 5,000-symbol stream about 500 times longer than a qubit lifetime. The QuEra experiment is the largest by qubit count, but it encodes each image independently and reads the atoms after one evolution, so in the language of this page it is an extreme learning machine fed into a linear support vector machine. About 60% of shots at the largest sizes had atom-sorting defects, and the authors did not post-select them away.",
      ],
    },
    {
      heading: "Extreme learning machines and the linearity ceiling",
      body: [
        "A quantum extreme learning machine is a reservoir that is reset before every input. Innocenti, Lorenzo, Palmisano, Ferraro, Paternostro and Palma (Communications Physics 6, 118, 2023) give the cleanest description of what such a device can learn when the input is a quantum state ρ. A fixed channel followed by a fixed measurement is equivalent to one effective measurement, a POVM whose elements are the measurement operators pulled back through the channel. Every output the trained linear readout can produce is then Tr[Õρ] for some Õ in the real span of those effective elements.",
        "Two consequences follow. A QELM can reproduce the expectation value of an observable exactly when that observable lies in this span, so an informationally complete effective measurement can learn any observable, which makes QELMs a form of trained tomography. And with one copy of the input, only linear functions of ρ are reachable; a non-linear quantity such as purity needs at least two injected copies. With classical data the non-linearity has to come from the encoding of the number into the state, not from the reservoir.",
        "Finite statistics hurt QELMs as they hurt reservoirs. Innocenti and coauthors report that sampling noise turns near-zero singular values of the training matrix into spurious ones, so they truncate them, and that weights fitted on many training samples can amplify test-time noise.",
        "Liu, Jie, Zou, Ren and Guo (University of Science and Technology of China, arXiv 2602.00610, February 2026) compared the two styles numerically on a 10-atom Rydberg array with a Lindblad noise model. Their single-step form (each sample encoded in one evolution, past inputs supplied through a sliding window) kept information-processing capacity up to third order at finite shots and stayed close to the NARMA2 target at 2 × 10⁵ shots. Their multi-step form (inputs injected one after another, true memory) had high capacity with exact averages, but sampling noise nearly removed its non-linear capacity. The study is a simulation of 10 atoms without classical baselines, but it points the same way as this page’s shot rows: memory carried in fragile correlations is the first casualty of finite sampling.",
      ],
    },
    {
      heading: "Code for the four-qubit reservoir and its NARMA2 readout",
      body: [
        "The listing below builds one random reservoir (seed 100), runs the 3,000-step series with V = 4 virtual nodes, fits the readout on steps 200 to 1,999 and reports the NARMA2 test error. It is the core of the page’s check script with the classical comparison, shot noise and averaging removed. Its result for this single reservoir, 0.1568, lies inside the 0.063 to 0.210 range of the 10-reservoir table.",
      ],
      code: {
        caption: "Run on 27 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: NARMA2 test NMSE: 0.1568",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "N, D, TAU, V, h = 4, 16, 4.0, 4, 0.5",
          "X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1])",
          "def op(m, i): return np.kron(np.kron(np.eye(2**i), m), np.eye(2**(N-i-1)))",
          "r = np.random.default_rng(100)",
          "H = sum(r.uniform(-.5, .5) * op(X, i) @ op(X, j) for i in range(N) for j in range(i+1, N))",
          "H = H + h * sum(op(Z, i) for i in range(N))",
          "U = expm(-1j * H * TAU / V); Zs = [op(Z, i) for i in range(N)]",
          "s = np.random.default_rng(2026).uniform(0, 1, 3000)",
          "rho = np.zeros((D, D), complex); rho[0, 0] = 1; F = []",
          "for x in s:",
          "    p = np.array([np.sqrt(1 - x), np.sqrt(x)])",
          "    rho = np.kron(np.outer(p, p), np.einsum(\"aiaj->ij\", rho.reshape(2, 8, 2, 8)))",
          "    for v in range(V):",
          "        rho = U @ rho @ U.conj().T",
          "        F += [np.real(np.trace(Zs[i] @ rho)) for i in range(N)]",
          "A = np.hstack([np.reshape(F, (3000, N * V)), np.ones((3000, 1))])",
          "y = np.zeros(3000)",
          "for k in range(1, 2999): y[k+1] = .4*y[k] + .4*y[k]*y[k-1] + .6*(s[k]/2)**3 + .1",
          "w = np.linalg.lstsq(A[200:2000], y[200:2000], rcond=None)[0]",
          "e = A[2000:] @ w - y[2000:]",
          "print(\"NARMA2 test NMSE:\", round(np.mean(e**2) / np.var(y[2000:]), 4))",
        ],
      },
    },
    {
      heading: "Open questions, and how to read a quantum reservoir claim",
      body: [
        "Ten years after the proposal, the questions that decide whether quantum reservoirs are useful are mostly about readout and baselines, not about the idea.",
      ],
      bullets: [
        "Readout at scale: can a reservoir give many accurate features per time step from a single run, by ensembles, weak measurement or mid-circuit reset, without the L² cost of replaying the history?",
        "Fair baselines: a claim should compare against an echo-state network or other classical model of similar cost and tuning effort, not only against linear regression or a same-size network.",
        "Exact versus estimated features: check whether reported scores used exact expectation values (simulation) or finite shots, and how many shots per feature per time step.",
        "Memory versus memoryless: an experiment that resets the system per input is an extreme learning machine; it says nothing about temporal memory, however many qubits it used.",
        "Quantum inputs: the strongest theoretical case may be data that are already quantum, such as states from a sensor or another processor, where no classical encoding is needed; general results there are still missing, as the Mujal review notes.",
        "Classical simulability: for small or weakly entangled reservoirs, the features can be simulated exactly, as on this page. Whether the features of large, noisy reservoirs are hard to reproduce classically and also useful is not established.",
      ],
      after: [
        "A short checklist for news items: Was it hardware or simulation? How many qubits were measured, and how many shots per feature per step? Did the system keep memory between inputs? What classical baseline was used, and was it tuned? Did the authors claim an advantage, and on what kind of data set? For every experiment in the hardware table above, the answer to the last question is no general advantage.",
      ],
    },
  ],
  refs: [
    { title: "Fujii and Nakajima, quantum reservoir computing proposal (arXiv 1602.08159, Physical Review Applied 8, 024030)", url: "https://arxiv.org/pdf/1602.08159v1", publisher: "arXiv", note: "Opened 27 December 2026. Read the full text of version 1 (26 February 2016): input injection √(1 − s)|0⟩ + √s|1⟩ into qubit 1, transverse-field Ising Hamiltonian with Jᵢⱼ in [−J/2, J/2], J/Δ = 2h/Δ = 1, τ/Δ from 0.125 to 128, V up to 50, NARMA multitask NMSE values against linear regression, ESN comparisons (30–50, 50–100 and 500 nodes), memory capacity about 20, ensemble/NMR assumption, dephasing and readout-noise tests. The abstract page gave version 2 (9 November 2016) and DOI 10.1103/PhysRevApplied.8.024030." },
    { title: "Opportunities in Quantum Reservoir Computing and Extreme Learning Machines (Mujal, Martínez-Peña, Nokkala, García-Beni, Giorgi, Soriano, Zambrini)", url: "https://arxiv.org/pdf/2102.11831", publisher: "arXiv", note: "Opened 27 December 2026. Read the full text: reservoir versus extreme learning machine (memory versus reset), requirements of contraction, separability and non-linearity, role of disorder and symmetries, measurement statistics and back-action, ensemble and sequential-measurement strategies, platform list, quantum-input tasks, statement that quantitative comparisons with classical methods are premature. Abstract page gave submission 23 February 2021 and DOI 10.1002/qute.202100027." },
    { title: "Dynamical phase transitions in quantum reservoir computing (Martínez-Peña, Giorgi, Nokkala, Soriano, Zambrini)", url: "https://arxiv.org/pdf/2103.05348", publisher: "arXiv", note: "Opened 27 December 2026. Read the full text: 10-spin transverse-field Ising model with couplings in [−J_s/2, J_s/2] and on-site disorder in [−W, W], gap-ratio values 0.386 and 0.535, localized phases worst, performance peak at the ergodic–localized transition, NARMA10 best at h/J_s = 0.1. Abstract page gave DOI 10.1103/PhysRevLett.127.100502 (2021)." },
    { title: "Temporal information processing on noisy quantum computers (Chen, Nurdin, Yamamoto)", url: "https://arxiv.org/pdf/2001.09498", publisher: "arXiv", note: "Opened 27 December 2026. Read the full text: dissipative reservoir with reset probability ε = 0.1, 1,024 random circuits per reservoir, 1,024 or 8,192 shots, IBM Boeblingen, Ourense and Vigo, NMSE tables for five tasks, no classical reservoir baseline, two drifting qubits given zero weight. Abstract page gave submission 26 January 2020 and DOI 10.1103/PhysRevApplied.14.024065." },
    { title: "Natural quantum reservoir computing for temporal information processing (Suzuki, Gao, Pradel, Yasuoka, Yamamoto)", url: "https://arxiv.org/pdf/2107.05808", publisher: "arXiv", note: "Opened 27 December 2026. Read the full text: device noise used as dissipation on IBM Melbourne and Toronto, 8 to 12 qubits, 8,192 shots per time step, NARMA2 NMSE 8.9 × 10⁻⁶ against 1.8 × 10⁻⁵ for linear regression, NARMA10 not better than linear regression, generally worse than a standard echo-state network, Scientific Reports 12 (2022)." },
    { title: "Overcoming the coherence time barrier in quantum machine learning on temporal data (Hu, Khan, Bronn, Angelatos, Rowlands, Ribeill, Türeci)", url: "https://arxiv.org/pdf/2312.16165v2", publisher: "arXiv", note: "Opened 27 December 2026. Read the full text (v2): IBM Algiers 7-qubit chain with 3 memory and 4 readout qubits, mid-circuit measurement and reset, channel equalisation at 20 dB, 125 shots per circuit, run of about 117 µs against mean T1 124 µs, 5,000-symbol simulation, O(N²S) versus O(NS) scaling, comparison only with logistic regression. Abstract page gave DOI 10.1038/s41467-024-51162-7." },
    { title: "Large-scale quantum reservoir learning with an analog quantum computer (Kornjača, Hu and coauthors, QuEra, Harvard, JILA)", url: "https://arxiv.org/html/2407.02553v1", publisher: "arXiv", note: "Opened 27 December 2026. Read the HTML full text (v1, 2 July 2024): QuEra Aquila up to 108 atoms in a 9 × 12 array, no recurrence, 40 to 220 shots per data point, MNIST 3/8 accuracy 0.935, tomato-leaf and Santa Fe tasks, (7.1 ± 3.1)% comparative kernel advantage over a classical spin reservoir on a constructed data set, no general advantage claimed, about 60% of shots with sorting defects at the largest sizes." },
    { title: "Potential and limitations of quantum extreme learning machines (Innocenti, Lorenzo, Palmisano, Ferraro, Paternostro, Palma)", url: "https://arxiv.org/pdf/2210.00780", publisher: "arXiv", note: "Opened 27 December 2026. Read the full text (v4): effective POVM description, observable reproducible if and only if it lies in the span of the effective POVM, only linear functionals with one copy, purity needs at least two injections, sampling-noise effects on singular values and weights. Abstract page gave journal reference Communications Physics 6, 118 (2023)." },
    { title: "Practical Quantum Reservoir Computing in Rydberg Atom Arrays (Liu, Jie, Zou, Ren, Guo)", url: "https://arxiv.org/pdf/2602.00610", publisher: "arXiv", note: "Opened 27 December 2026. Read the full text (February 2026): numerical study of a 10-atom Rydberg array with a Lindblad model, single-step versus multi-step architectures, sampling noise nearly removing multi-step non-linear capacity, NARMA2 at 2 × 10⁵ shots, no classical baselines, no experiment." },
  ],
};
