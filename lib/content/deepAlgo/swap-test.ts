import type { DeepProfile } from "../deepTypes";

export const swapTest: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
  {
    "heading": "What the 2001 fingerprinting paper proved, and what it left to others",
    "body": [
      "Buhrman, Cleve, Watrous and de Wolf studied the equality problem in the simultaneous message passing model. Alice holds an n-bit string x, Bob holds y, they share no randomness and cannot talk to each other, and each sends one message to a referee who must say whether x = y. Classically, the paper recalls, messages of order √n bits are both necessary (Newman and Szegedy’s lower bound) and sufficient (Ambainis’s protocol). The quantum protocol sends O(log n) qubits each.",
      "The construction starts from a classical error-correcting code that maps n bits to m = cn bits so that any two different codewords disagree in a large fraction of positions; the paper’s classical section uses Justesen codes. The fingerprint of x is an equal superposition over the m codeword positions, each position carrying its codeword bit, which the paper packs into log₂m + 1 qubits. Different strings give fingerprints whose overlap is at most a constant δ < 1, set by the code’s distance.",
      "The referee’s test is the circuit this page is about. The paper writes the state before measurement as ½|0⟩(|φ⟩|ψ⟩ + |ψ⟩|φ⟩) + ½|1⟩(|φ⟩|ψ⟩ − |ψ⟩|φ⟩) and concludes that outcome 1 has probability ½ − ½|⟨φ|ψ⟩|². Equal strings are therefore accepted with certainty, and unequal strings are rejected with probability at least ½(1 − δ²). The error is one-sided, at most (1 + δ²)/2 per test, and the paper drives it down by sending k independent copies of each fingerprint and running k tests, with k of order log(1/ε).",
      "Two points are often misreported. The paper does not call the circuit the swap test; the name came later. And the exponential gap it proves is a gap in communication between two specific models, not a speedup in computing anything. The table shows how many repetitions the one-sided error bound needs for two illustrative values of δ (QuantumAtlas calculation from the paper’s per-test bound)."
    ],
    "table": {
      "caption": "Repetitions k needed so that ((1 + δ²)/2)ᵏ ≤ ε, from the per-test error bound in Buhrman et al. (2001). δ values are illustrations; QuantumAtlas calculation, 24 December 2026.",
      "headers": [
        "Fingerprint overlap bound δ",
        "Per-test error bound",
        "k for ε = 0.01",
        "k for ε = 10⁻⁶"
      ],
      "rows": [
        [
          "0.5",
          "0.625",
          "10",
          "30"
        ],
        [
          "0.9",
          "0.905",
          "47",
          "139"
        ]
      ]
    },
    "after": [
      "The second row is why codes with small δ matter: a weak code needs nearly five times as many fingerprint copies for the same final error, and every copy costs log-many qubits of communication."
    ]
  },
  {
    "heading": "The projector behind ½(1 + Tr ρσ)",
    "body": [
      "The cleanest derivation does not track amplitudes at all. Write F for the operator that swaps two registers of equal dimension d. On product vectors F|a⟩|b⟩ = |b⟩|a⟩, F² = I, and F is Hermitian, so its eigenvalues are +1 and −1. The projectors onto the symmetric and antisymmetric subspaces are Π₊ = (I + F)/2 and Π₋ = (I − F)/2.",
      "The Hadamard, controlled-F, Hadamard sequence implements exactly the two-outcome measurement {Π₊, Π₋}: on the |0⟩ branch of the ancilla the registers carry Π₊ applied to the input, on the |1⟩ branch Π₋. So P₀ = Tr[Π₊(ρ ⊗ σ)] = ½ + ½Tr[F(ρ ⊗ σ)]. The swap trick finishes the job: in components, Tr[F(ρ ⊗ σ)] = Σ ρ_ij σ_ji over i and j, which is Tr(ρσ). Nothing in the argument needs purity, so the formula holds for mixed inputs and for registers of any size.",
      "This view explains three facts used later. First, Tr(ρσ) lies between 0 and 1 for density matrices, so P₀ lies between ½ and 1. Second, after outcome 0 the registers are left in the symmetric subspace, which is exactly the filtering step that Barenco, Berthiaume, Deutsch, Ekert, Jozsa and Macchiavello proposed in 1996: their network for R copies puts an ancilla register into an equal superposition, applies controlled permutations of the copies, undoes the superposition, and reads outcome 0 as successful projection onto the symmetric subspace, using the Fredkin gate for the two-copy case. Third, for m-qubit registers F factorises into m single-qubit-pair swaps, which is why the circuit uses m Fredkin gates sharing one control rather than one large gate."
    ],
    "bullets": [
      "Identical pure inputs: Tr(ρσ) = 1, P₀ = 1, the state is already symmetric.",
      "Orthogonal inputs: Tr(ρσ) = 0, P₀ = ½, the input has equal weight in both subspaces.",
      "Two copies of the maximally mixed d-dimensional state: Tr(ρσ) = 1/d, so a pair of maximally mixed qubits passes 75% of the time and a pair of maximally mixed two-qubit states 62.5% of the time.",
      "Swapping the roles of ρ and σ changes nothing, which is why the test cannot detect the phase of ⟨φ|ψ⟩."
    ]
  },
  {
    "heading": "Worked example traced: a dephased Bell pair against a tilted entangled state",
    "body": [
      "The lessons and dictionary entries on this site use single-qubit pure pairs such as |0⟩ against |+⟩. This example uses two-qubit registers and a mixed input, which is the situation in purity and entanglement measurements. Register A holds ρ, a Bell pair after partial dephasing, with diagonal entries 0.5, 0, 0, 0.5 and corner coherences 0.3 (a perfect Bell pair would have 0.5). Register B holds the pure state |ψ⟩ = cos 15°|00⟩ + sin 15°|11⟩.",
      "Writing ρ in its eigenbasis, ρ = 0.8|Φ⁺⟩⟨Φ⁺| + 0.2|Φ⁻⟩⟨Φ⁻|, shows what the test sees: a mixture in which 80% of the time the register holds |Φ⁺⟩ and 20% of the time |Φ⁻⟩. The swap test is linear in ρ, so the acceptance probability is the same mixture of the two pure-state acceptance probabilities: 0.8 × ½(1 + 0.75) + 0.2 × ½(1 + 0.25) = 0.8 × 0.875 + 0.2 × 0.625 = 0.825."
    ],
    "table": {
      "caption": "Quantities for the worked example, each computed directly with NumPy 2.5.3 density matrices (QuantumAtlas calculation, 24 December 2026).",
      "headers": [
        "Quantity",
        "Formula",
        "Value"
      ],
      "rows": [
        [
          "Purity of ρ",
          "Tr(ρ²) = 0.5² + 0.5² + 2 × 0.3²",
          "0.68"
        ],
        [
          "Purity of σ",
          "Tr(σ²), pure state",
          "1"
        ],
        [
          "Overlap",
          "Tr(ρσ) = 0.5 + 0.3 sin 30°",
          "0.65"
        ],
        [
          "Swap test on ρ and σ",
          "P₀ = ½(1 + Tr ρσ)",
          "0.825"
        ],
        [
          "Swap test on two copies of ρ",
          "P₀ = ½(1 + Tr ρ²)",
          "0.84"
        ],
        [
          "Swap test on two copies of σ",
          "P₀ = ½(1 + 1)",
          "1"
        ],
        [
          "Hilbert–Schmidt distance squared",
          "Tr ρ² + Tr σ² − 2Tr ρσ",
          "0.38"
        ],
        [
          "Uhlmann fidelity",
          "(Tr√(√ρ σ √ρ))², equal to ⟨ψ|ρ|ψ⟩ here",
          "0.65"
        ],
        [
          "Trace distance",
          "½ Σ|eigenvalues of ρ − σ|",
          "0.4359"
        ]
      ]
    },
    "after": [
      "Three swap tests, on (ρ, σ), (ρ, ρ) and (σ, σ), give the Hilbert–Schmidt distance without tomography; that is the standard way overlap-based cost functions are assembled. The trace distance, which governs how well a single measurement can tell the two states apart, is not a function of these three numbers and needs more information.",
      "The circuit on hardware needs ρ to be prepared, not just written down. A convenient preparation purifies it with one extra qubit: make |Φ⁺⟩ on two qubits, rotate a third qubit to √0.8|0⟩ + √0.2|1⟩, and apply a controlled-Z from that qubit to the first, which turns |Φ⁺⟩ into |Φ⁻⟩ on the |1⟩ branch. Tracing out the extra qubit leaves exactly ρ. The pure state σ is a 30° Y rotation followed by a CNOT."
    ]
  },
  {
    "heading": "Shot budgets for a target precision",
    "body": [
      "Each run returns one bit b. The estimator of the overlap is the average of 1 − 2b, a ±1 variable with mean Tr(ρσ) and variance 1 − Tr(ρσ)² = 4P₀(1 − P₀). For the worked example the single-shot standard deviation is 2√(0.825 × 0.175) ≈ 0.760, so N shots give a standard error of 0.760/√N; at the 20,000 shots used in the Qiskit run below that is about 0.0054.",
      "The table gives the number of runs for a two-sided confidence interval of half-width ε. The normal-approximation columns use the variance at P₀ = 0.825 and z = 1.96 (95%) or 2.576 (99%). The Hoeffding columns use the distribution-free bound N ≥ 2ln(2/δ)/ε² for a ±1 variable, which holds whatever the overlap is and is the honest number to quote when the overlap is unknown in advance."
    ],
    "table": {
      "caption": "Runs needed to estimate Tr(ρσ) to ±ε for the worked example (P₀ = 0.825). Computed with SciPy 1.18.1 normal quantiles; QuantumAtlas calculation, 24 December 2026.",
      "headers": [
        "Precision ε",
        "Normal, 95%",
        "Normal, 99%",
        "Hoeffding, 95%",
        "Hoeffding, 99%"
      ],
      "rows": [
        [
          "0.1",
          "222",
          "384",
          "738",
          "1,060"
        ],
        [
          "0.05",
          "888",
          "1,533",
          "2,952",
          "4,239"
        ],
        [
          "0.02",
          "5,547",
          "9,580",
          "18,445",
          "26,492"
        ],
        [
          "0.01",
          "22,185",
          "38,317",
          "73,778",
          "105,967"
        ],
        [
          "0.005",
          "88,738",
          "153,267",
          "295,111",
          "423,866"
        ]
      ]
    },
    "after": [
      "Halving ε quadruples every column. Each run also consumes one fresh copy of both states, so a ±0.01 estimate of this overlap costs over 22,000 preparations of each state even in the favourable normal approximation. Johri, Steiger and Troyer (2017) note that plain repeated sampling gives accuracy of order one over the square root of the number of measurements and that amplitude estimation can improve this, at the price of coherent, controlled access to the state-preparation circuits rather than copies alone."
    ]
  },
  {
    "heading": "The Bell-basis variant: same statistic, no ancilla, constant depth",
    "body": [
      "Garcia-Escartin and Chamorro-Posada (arXiv, March 2013) started from the ancilla circuit, rewrote the controlled operations as controlled-Z gates, moved the ancilla measurement earlier using the deferred-measurement principle, and found that the ancilla could be removed. What remains is, for each pair formed by qubit i of one state and qubit i of the other, a CNOT followed by a Hadamard and a measurement of both qubits. That pair of gates maps the Bell basis onto the computational basis, so the procedure is a Bell measurement of each pair. For one qubit per state the run fails only when both outcomes are 1, the signature of the singlet; for m qubits it passes when the bitwise AND of the two outcome strings has even parity, that is, when an even number of pairs land in the singlet.",
      "The same paper argues that the swap test and the Hong–Ou–Mandel effect are equivalent: two photons meeting at a balanced beam splitter leave in different ports (a coincidence) with probability ½(1 − |⟨ψ|φ⟩|²), so the beam splitter and two detectors run the test with no gates at all. The authors stress that the comparison holds for product inputs and that a gate-level destructive circuit for qudits is harder to build.",
      "Applied to the worked example, the four measured bits split as follows: no pair in the singlet with probability 0.6625, one pair with probability 0.175, both pairs with probability 0.1625. The pass probability, even singlet count, is 0.6625 + 0.1625 = 0.825, matching the ancilla circuit (QuantumAtlas NumPy calculation)."
    ],
    "table": {
      "caption": "Gate counts after a Qiskit 2.6.3 transpile to the basis {CNOT, RZ, SX, X} at optimisation level 1, test circuit only (state preparation excluded). The line column routes the ancilla circuit on a 2m + 1 qubit line. QuantumAtlas run, 24 December 2026; counts depend on the transpiler and its seed.",
      "headers": [
        "Qubits per state m",
        "Ancilla test: qubits, CNOTs, depth",
        "Ancilla test on a line: CNOTs, depth",
        "Bell-basis: qubits, CNOTs, depth"
      ],
      "rows": [
        [
          "1",
          "3, 8, 17",
          "11, 23",
          "2, 1, 4"
        ],
        [
          "2",
          "5, 16, 25",
          "22, 37",
          "4, 2, 4"
        ],
        [
          "4",
          "9, 32, 41",
          "56, 77",
          "8, 4, 4"
        ],
        [
          "8",
          "17, 64, 73",
          "127, 143",
          "16, 8, 4"
        ]
      ]
    },
    "after": [
      "The ancilla circuit’s CNOT count grows as 8m, and its depth grows with m because every Fredkin gate shares the ancilla; restricted connectivity adds routing on top. The Bell-basis circuit uses one CNOT per pair, all in parallel, and its depth stays at four basis gates (two in the CNOT-plus-Hadamard gate set Cincio and coauthors count). The price is that it destroys both states and leaves no symmetric-subspace projection behind, and it runs without routing only when matching qubits of the two registers sit next to each other."
    ]
  },
  {
    "heading": "Simulating both tests on the worked example",
    "body": [
      "The listing below builds both circuits for the worked example, with the purifying qubit described above, and runs them on Qiskit Aer with 20,000 shots, first noiselessly and then with an illustrative noise model of 1% two-qubit depolarising error on every CNOT and 0.1% one-qubit depolarising error on every single-qubit gate. The noise numbers are chosen for illustration and do not describe any particular device. The CNOT counts printed include the three CNOTs of state preparation."
    ],
    "code": {
      "caption": "Run on 24 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4. Output: ideal swap cx 19 depth 37 Tr(rho sigma) ~ 0.6452 / ideal bell cx 5 depth 16 Tr(rho sigma) ~ 0.6514 / noisy swap cx 19 depth 37 Tr(rho sigma) ~ 0.5553 / noisy bell cx 5 depth 16 Tr(rho sigma) ~ 0.6289",
      "lines": [
        "import numpy as np",
        "from qiskit import QuantumCircuit, transpile",
        "from qiskit_aer import AerSimulator",
        "from qiskit_aer.noise import NoiseModel, depolarizing_error",
        "def prep(qc, a, b, e, s, t):  # rho on (a,b) purified by e; sigma on (s,t)",
        "    qc.h(a); qc.cx(a, b); qc.ry(2*np.arcsin(np.sqrt(0.2)), e); qc.cz(e, a)",
        "    qc.ry(np.pi/6, s); qc.cx(s, t)",
        "sw = QuantumCircuit(6, 1); prep(sw, 1, 2, 3, 4, 5)  # q0 = ancilla",
        "sw.h(0); sw.cswap(0, 1, 4); sw.cswap(0, 2, 5); sw.h(0); sw.measure(0, 0)",
        "bm = QuantumCircuit(5, 4); prep(bm, 0, 1, 2, 3, 4)  # no ancilla",
        "for i, (p, q) in enumerate([(0, 3), (1, 4)]):",
        "    bm.cx(p, q); bm.h(p); bm.measure(p, 2*i); bm.measure(q, 2*i + 1)",
        "def bell_est(c):  # +1 if the AND-parity of the two pairs is even, else -1",
        "    return sum(n*(1 - 2*((int(k[3]) & int(k[2])) ^ (int(k[1]) & int(k[0])))) for k, n in c.items())/20000",
        "nm = NoiseModel()",
        "nm.add_all_qubit_quantum_error(depolarizing_error(0.01, 2), [\"cx\"])",
        "nm.add_all_qubit_quantum_error(depolarizing_error(0.001, 1), [\"rz\", \"sx\", \"x\"])",
        "for tag, sim in [(\"ideal\", AerSimulator(seed_simulator=7)), (\"noisy\", AerSimulator(noise_model=nm, seed_simulator=7))]:",
        "    for name, qc in [(\"swap\", sw), (\"bell\", bm)]:",
        "        t = transpile(qc, basis_gates=[\"cx\", \"rz\", \"sx\", \"x\"], optimization_level=1, seed_transpiler=1)",
        "        c = sim.run(t, shots=20000).result().get_counts()",
        "        est = 2*c.get(\"0\", 0)/20000 - 1 if name == \"swap\" else bell_est(c)",
        "        print(tag, name, \"cx\", t.count_ops()[\"cx\"], \"depth\", t.depth(), \"Tr(rho sigma) ~\", round(est, 4))"
      ]
    },
    "after": [
      "Both noiseless estimates sit within about one standard error (0.0054) of the exact 0.65. Under the same noise model the swap-test estimate falls to 0.5553, about 85% of the true value, and the Bell-basis estimate to 0.6289, about 97%. The direction matters more than the size: depolarising noise pushes the ancilla toward a fair coin, so every error makes the states look less alike. A reported low overlap from a swap test on hardware therefore needs an error budget before it can be read as a property of the states."
    ]
  },
  {
    "heading": "Purity, Rényi entropies and the cyclic-shift generalisation",
    "body": [
      "Comparing a state with a second copy of itself gives P₀ = ½(1 + Tr ρ²), the purity. Applied to one half A of a bipartite pure state, it gives Tr(ρ_A²) and hence the second Rényi entropy S₂ = −log₂Tr(ρ_A²), an entanglement measure. Ekert, Alves, Oi, Michał Horodecki, Paweł Horodecki and Kwek (Physical Review Letters, 2002) presented the controlled-SWAP network as a general building block for estimating linear and nonlinear functionals of a density operator without tomography, listing purity tests, eigenvalue estimation and properties of quantum channels as applications.",
      "Higher powers need more copies. Johri, Steiger and Troyer (Physical Review B, 2017) measure Rₙ = Tr(ρ_Aⁿ) with n copies, a Hadamard-sandwiched ancilla and a controlled permutation that cyclically shifts the A registers, built from successive swaps between neighbouring copies. Their paper gives a gate count per measurement of order n log N_A and a qubit count of order n log N, and uses the Newton–Girard identities to turn the first p of these traces into the p largest eigenvalues of ρ_A, the entanglement spectrum. They validate the method on the entanglement spectrum of the Laughlin state at filling 1/3 and use S₂ to study a many-body-localised system."
    ],
    "bullets": [
      "Two copies: Tr(ρ²), purity and S₂. One controlled swap per qubit of the subsystem.",
      "n copies: Tr(ρⁿ) and Sₙ = (1/(1 − n))log₂Tr(ρⁿ), with a controlled cyclic shift made of n − 1 register swaps.",
      "For the dephased Bell pair of the worked example, two copies of ρ pass with probability 0.84, so Tr ρ² = 0.68 and S₂ of the full two-qubit state is −log₂0.68 ≈ 0.556 (QuantumAtlas calculation)."
    ]
  },
  {
    "heading": "What has been run on hardware",
    "body": [
      "Small swap tests are common in teaching notebooks; the list below keeps to peer-reviewed or preprint results whose pages were opened for this article, with the authors’ reported values. None of them compares large states, and none claims a computational advantage."
    ],
    "table": {
      "caption": "Reported demonstrations. All figures are the authors’ reported values from the papers listed in the references.",
      "headers": [
        "Paper (posted)",
        "Platform",
        "What was run",
        "Reported figures"
      ],
      "rows": [
        [
          "Guan, Xu, Yin et al. (2016, Physical Review Letters)",
          "Coherent light pulses in fibre, Sagnac-type interferometer, superconducting nanowire detectors",
          "Quantum fingerprinting for the equality problem, with interference in place of a gate-level swap test",
          "Inputs up to about 2×10⁹ bits; transmitted information below the classical limit by up to 84% (ratio 1.84); error probability at most 2.6×10⁻⁵; 20 km of fibre"
        ],
        [
          "Linke, Johri, Figgatt, Landsman, Matsuura, Monroe (posted December 2017; Physical Review A)",
          "Five trapped-ion qubits",
          "Ancilla-based controlled-swap on two copies of a two-qubit state to get the second Rényi entropy of a two-site Fermi–Hubbard ground state",
          "Controlled-swap from 7 entangling gates and 14 single-qubit rotations; 86.8(3)% average success over 8 inputs, 94.0(2)% correct control qubit; two-qubit gate fidelity 98.5(5)%; about 2,000–2,500 runs per point"
        ],
        [
          "Cincio, Subaşı, Sornborger, Coles (2018, New Journal of Physics)",
          "IBM 5-qubit and Rigetti 19-qubit processors",
          "Standard swap test versus learned ancilla-based and Bell-basis circuits for Tr(ρσ) of single-qubit states",
          "Root-mean-square error 0.311 and 0.537 for the swap test, 0.116 and 0.160 for the Bell-basis algorithm (IBM, Rigetti); 49,152 and 200,000 shots per point"
        ]
      ]
    },
    "after": [
      "The Linke experiment is the clearest case of the gate-level ancilla circuit doing a physics measurement. Its numbers also show the cost: the controlled-swap alone is the dominant error, the paper attributes a measured Rényi value just below 0.9 at the point where no evolution is applied to that imperfect gate, and the authors recover the theoretical curve by discarding runs that land in the 12 of 32 five-qubit outcomes the ideal circuit can never produce, which removed less than 20% of the data according to their supplement.",
      "The Guan experiment shows the communication result, not a computation. Its comparison is against the classical lower bound for the same model, and the authors report the quantum side used about 1,300 photons in total. It used optical interference to compare coherent-state fingerprints rather than a programmed controlled-swap, and that difference is worth keeping in mind when it is cited as a swap-test demonstration."
    ]
  },
  {
    "heading": "Learned overlap circuits and the shallow-depth case",
    "body": [
      "Cincio, Subaşı, Sornborger and Coles asked a search procedure to find the shortest circuits that compute Tr(ρσ) from two copies, given a device’s gate set and connectivity. It returned two families. The ancilla-based algorithm uses 4n CNOTs and 6n + 2 gates for n-qubit states and, the authors say, cuts the total gate count by a factor of about 2.3 against the CNOT-compiled swap test; they also note it is a different operation from the controlled-SWAP, with Schmidt rank 3 against 2. The Bell-basis algorithm uses one CNOT and one Hadamard per qubit pair, depth two, and the paper identifies it with the Garcia-Escartin and Chamorro-Posada construction.",
      "Their hardware comparison is in the table above. On the IBM device the two learned circuits performed about the same and roughly tripled the accuracy of the swap test; on the Rigetti device the Bell-basis circuit did best. The general lesson is that the overlap is the target, not the particular circuit: on near-term devices the cheapest circuit that estimates Tr(ρσ) should be used, and the ancilla version is worth its cost only when the symmetric-subspace projection on outcome 0 is itself needed, as in symmetrisation or in protocols that keep the post-measurement state."
    ]
  },
  {
    "heading": "Overlaps in quantum machine learning, and how to read claims about them",
    "body": [
      "Kernel methods compare data points through a similarity function. Schuld (arXiv, 2021) argues that many supervised quantum models are kernel methods in which the kernel is the inner product between data-encoding quantum states, so training can be recast as a support vector machine on that kernel, which the paper states is guaranteed to find models at least as good as variational training. The swap test is one way to estimate such a kernel entry; the compute-uncompute circuit is another and is usually cheaper when the encoding circuits are known. The quantum kernel estimation, quantum k-means and quantum support vector machine pages cover those algorithms.",
      "Two caveats follow. A kernel matrix for M training points needs of order M² overlap estimates, each with its own 1/ε² shot budget, so the run count grows quickly. And an overlap estimate gives no advantage in itself: Tang’s 2018 quantum-inspired algorithm showed that a recommendation-system algorithm once thought to give an exponential quantum speedup can be matched by a classical algorithm with ℓ²-norm sampling access to the data, only polynomially slower. Where classical sampling access of that kind exists, swap-test-based distance estimates are open to the same dequantization argument; any advantage has to come from states that classical methods cannot sample from."
    ],
    "bullets": [
      "Check which quantity is reported: |⟨φ|ψ⟩|², Tr(ρσ), or a fidelity. They coincide only for pure states or when one state is pure.",
      "Check the shot count against the claimed precision; ±0.01 needs tens of thousands of runs for a typical overlap.",
      "Check whether error mitigation or post-selection was applied, and how much data it discarded.",
      "Check whether the circuit run was the ancilla controlled-swap, a Bell-basis variant, compute-uncompute, or optical interference; results are not interchangeable in cost.",
      "Check what the classical comparison is. An exact classical inner product of stored vectors is trivial; the interesting cases are states that cannot be written down."
    ]
  }
],
  refs: [
  {
    "title": "Quantum fingerprinting",
    "url": "https://arxiv.org/pdf/quant-ph/0102001",
    "publisher": "arXiv (H. Buhrman, R. Cleve, J. Watrous, R. de Wolf), 2001",
    "note": "Opened 24 December 2026. Full text: the (H ⊗ I)(c-SWAP)(H ⊗ I) test on |0⟩|φ⟩|ψ⟩, the pre-measurement state, outcome 1 with probability ½ − ½|⟨φ|ψ⟩|², one-sided error (1 + δ²)/2, repetition with O(log(1/ε)) copies, O(log n)-qubit fingerprints, Justesen codes, and the Θ(√n) classical bound without shared key. The paper does not use the name swap test."
  },
  {
    "title": "Stabilisation of quantum computations by symmetrisation",
    "url": "https://arxiv.org/pdf/quant-ph/9604028",
    "publisher": "arXiv (A. Barenco, A. Berthiaume, D. Deutsch, A. Ekert, R. Jozsa, C. Macchiavello), 1996",
    "note": "Opened 24 December 2026. Full text: projection of R redundant copies onto the symmetric subspace using an ancilla in equal superposition, controlled permutations (the controlled swap or Fredkin gate for two copies), and outcome 0 as successful projection; posted April 1996."
  },
  {
    "title": "Direct estimations of linear and non-linear functionals of a quantum state",
    "url": "https://arxiv.org/abs/quant-ph/0203016",
    "publisher": "arXiv / Physical Review Letters (A. K. Ekert, C. Moura Alves, D. K. L. Oi, M. Horodecki, P. Horodecki, L. C. Kwek), 2002",
    "note": "Opened 24 December 2026. Abstract page: a controlled-SWAP network that extracts properties of states without tomography, as a building block for linear and nonlinear functionals, with purity tests, eigenvalue estimation and channel properties as applications; DOI 10.1103/PhysRevLett.88.217901."
  },
  {
    "title": "The SWAP test and the Hong-Ou-Mandel effect are equivalent",
    "url": "https://arxiv.org/pdf/1303.6814",
    "publisher": "arXiv (J. C. Garcia-Escartin, P. Chamorro-Posada), 2013",
    "note": "Opened 24 December 2026. Full text: derivation of the ancilla-free circuit (CNOT and Hadamard per qubit pair, a Bell measurement), the NAND rule for one qubit and the even-parity-of-AND rule for n qubits, the beam-splitter equivalence, and the caveats on entangled inputs and qudits."
  },
  {
    "title": "Learning the quantum algorithm for state overlap",
    "url": "https://arxiv.org/pdf/1803.04114",
    "publisher": "arXiv / New Journal of Physics (L. Cincio, Y. Subaşı, A. T. Sornborger, P. J. Coles), 2018",
    "note": "Opened 24 December 2026. Full text: gate counts for the ancilla-based (4n CNOTs, 6n + 2 gates) and Bell-basis (2n gates, depth 2) algorithms, the factor of about 2.3 gate reduction, the identification with Garcia-Escartin and Chamorro-Posada, and Table I RMS errors on IBM and Rigetti devices with shot counts."
  },
  {
    "title": "Measuring the Rényi entropy of a two-site Fermi-Hubbard model on a trapped ion quantum computer",
    "url": "https://arxiv.org/pdf/1712.08581",
    "publisher": "arXiv / Physical Review A (N. M. Linke, S. Johri, C. Figgatt, K. A. Landsman, A. Y. Matsuura, C. Monroe), 2018",
    "note": "Opened 24 December 2026. Full text: five-ion register (two copies of two qubits plus an ancilla), controlled-swap from 7 XX gates and 14 rotations, 86.8(3)% average success and 94.0(2)% control correctness, gate fidelities, 2,000–2,500 runs per point, and symmetry post-selection on 12 of 32 forbidden outcomes."
  },
  {
    "title": "Observation of quantum fingerprinting beating the classical limit",
    "url": "https://arxiv.org/pdf/1603.02089",
    "publisher": "arXiv / Physical Review Letters (J.-Y. Guan, F. Xu, H.-L. Yin et al.), 2016",
    "note": "Opened 24 December 2026. Full text and abstract page: inputs up to about 2 Gbit, transmitted information below the classical limit by up to 84%, maximum error 2.6×10⁻⁵, 20 km of fibre, Sagnac-type interferometer and superconducting nanowire detectors, about 1,300 photons in total; DOI 10.1103/PhysRevLett.116.240502."
  },
  {
    "title": "Entanglement spectroscopy on a quantum computer",
    "url": "https://arxiv.org/pdf/1707.07658",
    "publisher": "arXiv / Physical Review B (S. Johri, D. S. Steiger, M. Troyer), 2017",
    "note": "Opened 24 December 2026. Full text: Tr(ρ_Aⁿ) from n copies with a controlled permutation built from successive swaps, gate cost of order n log N_A, qubits of order n log N, Newton–Girard step to the largest eigenvalues, validation on the Laughlin state and a many-body-localised system, and the sampling-versus-amplitude-estimation precision remarks."
  },
  {
    "title": "Supervised quantum machine learning models are kernel methods",
    "url": "https://arxiv.org/abs/2101.11020",
    "publisher": "arXiv (M. Schuld), 2021",
    "note": "Opened 24 December 2026. Abstract page: quantum models recast as kernel methods whose kernel is an inner product of data-encoding states, rewriting as a support vector machine, and the guarantee that kernel training finds models at least as good as variational training."
  },
  {
    "title": "A quantum-inspired classical algorithm for recommendation systems",
    "url": "https://arxiv.org/abs/1807.04271",
    "publisher": "arXiv (E. Tang), 2018",
    "note": "Opened 24 December 2026. Abstract page: classical algorithm with ℓ²-norm sampling access matching the Kerenidis–Prakash quantum recommendation algorithm up to polynomial slowdown, so that algorithm gives no exponential speedup; DOI 10.1145/3313276.3316310."
  }
],
};
