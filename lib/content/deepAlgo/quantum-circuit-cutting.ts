import type { DeepProfile } from "../deepTypes";

export const quantumCircuitCutting: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "Clustered circuits and the eight-term wire identity",
      body: [
        "Peng, Harrow, Ozols and Wu start from the circuit’s tensor network rather than from a list of qubits. A circuit is (K, d)-clustered if that network can be grouped into clusters, each needing at most d qubits at any time, with at most K edges (qubit wires) running between clusters. Their Theorem 1 says that any such circuit has a (2^O(K), d)-simulator: a d-qubit machine plus classical processing can estimate the circuit’s output expectation values, with total running time growing as 2^O(K) times a polynomial in the numbers of qubits and gates. The full text (version 1) gives the sample count as about O(2^{4K}/ε²) for additive error ε, which is 16^K.",
        "The cut itself rests on a fact about 2 × 2 matrices: any matrix A equals ½[Tr(A)I + Tr(AX)X + Tr(AY)Y + Tr(AZ)Z]. Applied to the state flowing along a wire, this says the identity channel is a sum of eight measure-and-prepare maps. Each map measures one of I, X, Y, Z on the upstream side and prepares one eigenstate of that operator on the downstream side, with weight +½ or −½ given by the eigenvalue. The absolute weights add to γ = 4, so the variance factor per wire is 16.",
        "QuantumAtlas checked the identity directly: for 20 random single-qubit density matrices, summing the eight terms reproduced the input with a largest entry error of 1.2 × 10⁻¹⁶, which is floating-point rounding. The dictionary entry on circuit cutting walks through this identity on a one-qubit example, so this page uses its space for gate cuts instead.",
        "Why define clusters on the tensor network and not on qubits? The paper’s Figure 2 example makes the point: a circuit built from dense blocks can be (2, n + 1)-clustered, so two wire cuts separate it, even though every split of its qubits into two groups has Ω(n) two-qubit gates crossing between them. Cutting wires at the right moment can therefore be exponentially cheaper than cutting gates for some circuits, and the reverse holds for others.",
      ],
      bullets: [
        "Theorem 2 of the paper tightens the cost to 2^O(cc(g)), where cc(g) is the contraction complexity of the graph of clusters, for observables that decompose well.",
        "Theorem 3 treats Hamiltonian simulation and gives 2^O((ht)² cc(g)/ε) for evolution time t and interaction strength h between clusters, so weakly coupled clusters are cheap to simulate this way.",
        "The version 1 numerics are a 6-qubit VQE with a random 50-term Hamiltonian optimised by SPSA, in which weakening the entangling layers between clusters did not greatly change performance. The abstract of the published version adds a hardware run estimating a BeH₂ energy with half the usual qubits.",
      ],
    },
    {
      heading: "The six-term CZ decomposition, written out and checked",
      body: [
        "A CZ gate flips the sign of |11⟩ and nothing else, so CZ = exp(iπ|11⟩⟨11|), and since |11⟩⟨11| = (I − Z₁ − Z₂ + Z₁Z₂)/4 the gate is a ZZ rotation by π/4 dressed with single-qubit phase gates. That structure lets the CZ channel ρ ↦ CZ ρ CZ be written with single-qubit pieces only. Write 𝒮 for the map ρ ↦ SρS†, 𝒮† for ρ ↦ S†ρS, 𝒵 for ρ ↦ ZρZ, ℐ for doing nothing, and ℳ for a signed Z measurement, ρ ↦ P₀ρP₀ − P₁ρP₁, which means ‘measure Z and multiply the shot’s final value by +1 for outcome 0 and −1 for outcome 1’.",
        "With that notation the CZ channel equals the six-term sum listed below. This is the form Mitarai and Fujii describe, single-qubit π/2 rotations and Pauli measurements, and the qiskit-addon-cutting documentation lists the same overhead, 3² = 9, for CX, CY, CZ, CH and ECR gates.",
      ],
      bullets: [
        "+½ (𝒮 ⊗ 𝒮): an S gate on each side.",
        "+½ (𝒮† ⊗ 𝒮†): an S† gate on each side.",
        "+½ (ℳ ⊗ ℐ): signed Z measurement on the first qubit, nothing on the second.",
        "−½ (ℳ ⊗ 𝒵): signed Z measurement on the first qubit, a Z gate on the second.",
        "+½ (ℐ ⊗ ℳ) and −½ (𝒵 ⊗ ℳ): the mirror image.",
      ],
      after: [
        "The weights add to 1, as they must for a trace-preserving map, and their absolute values add to γ = 3. Applied to 20 random two-qubit density matrices, the sum reproduced CZ ρ CZ with a largest entry error of 1.1 × 10⁻¹⁶ (QuantumAtlas check in NumPy). Piveteau and Sutter prove in their Corollary 4.4 that 3 is the smallest possible γ for a CNOT (and so for the locally equivalent CZ) whether or not the two sides may exchange classical messages: ‘there is no advantage in using classical communication for a single gate instance’. The same corollary covers all two-qubit Clifford gates, controlled rotations and two-qubit Pauli rotations.",
      ],
    },
    {
      heading: "Tracing one cut CZ through a four-qubit circuit",
      body: [
        "The worked example in the core section above uses device A = {q0, q1} and device B = {q2, q3}. Before the CZ, the state is a product of a state on A and a state on B, because the only gates so far act inside each device: RY(0.8) on q0, RX(1.3) on q1, CNOT q0 → q1 on A; RX(0.5) on q2, RY(2.1) on q3, CNOT q3 → q2 on B. After the CZ come RX(0.9) on q1 and RX(−1.4) on q2, and the observable is Z0 Z1 Z2 Z3, which is (Z0 Z1) on A times (Z2 Z3) on B.",
        "Because both the state before the cut and the observable factorise, each of the six terms gives a device-A number times a device-B number: run piece A with its local operation inserted on q1 just after the CNOT, measure Z0 Z1 (multiplying in the mid-circuit sign when the term is ℳ), and do the same for piece B on q2. The table traces every term. The RX(1.3) and RX(0.5) rotations were chosen to give the qubits complex amplitudes; with only RY rotations the state stays real, and in a first trial with real amplitudes pairs of terms cancelled exactly, which hides how the S terms contribute.",
      ],
      table: {
        caption: "Term-by-term reconstruction of ⟨Z0 Z1 Z2 Z3⟩ for one cut CZ. QuantumAtlas calculation in NumPy, 28 December 2026; exact uncut value 0.294177 (also from Qiskit 2.6.3 Statevector).",
        headers: ["Term", "Weight", "Piece A ⟨Z0 Z1⟩", "Piece B ⟨Z2 Z3⟩", "Weight × A × B"],
        rows: [
          ["S on q1, S on q2", "+0.5", "+0.166280", "+0.149160", "+0.012401"],
          ["S† on q1, S† on q2", "+0.5", "+0.166280", "+0.149160", "+0.012401"],
          ["Signed Z measurement on q1, nothing on q2", "+0.5", "+0.433080", "+0.621610", "+0.134603"],
          ["Signed Z measurement on q1, Z on q2", "−0.5", "+0.433080", "−0.323290", "+0.070005"],
          ["Nothing on q1, signed Z measurement on q2", "+0.5", "−0.588501", "−0.085807", "+0.025249"],
          ["Z on q1, signed Z measurement on q2", "−0.5", "+0.921061", "−0.085807", "+0.039517"],
          ["Sum", "γ = 3", "", "", "0.294176"],
        ],
      },
      after: [
        "The sum matches the exact value to the sixth decimal place, the difference being rounding in the displayed products (the unrounded difference is below 10⁻¹⁶). The same six runs also give ⟨Z1 Z2⟩ = −0.246366 exactly, the value the uncut circuit gives. In this circuit the S and S† terms happen to return equal numbers; nothing in the method relies on that, and a sampler has to run both because it cannot know in advance.",
        "Two features of the trace are worth noticing. The third term alone contributes 0.1346, almost half the answer, while the first two contribute 0.0124 each; the weights are equal, but the circuit decides which terms matter. And deleting the CZ outright would give −0.365818, not a slightly perturbed 0.294: the cut is exact, dropping the gate is not.",
      ],
    },
    {
      heading: "Finite shots: how the factor of nine shows up",
      body: [
        "On hardware the six numbers in the table are not known; they are estimated from shots. The simplest estimator draws, for each shot, term i with probability |cᵢ|/γ (here 1/6 each), runs piece A and piece B once with that term, multiplies their ±1 outcomes (including the mid-circuit sign), and records γ × sign(cᵢ) × that product. Each recorded value is +3 or −3, and their average is an unbiased estimate of ⟨O⟩. A direct run of the uncut circuit records +1 or −1 per shot.",
        "The variance of one recorded value is therefore γ² − ⟨O⟩² for the cut estimator and 1 − ⟨O⟩² for a direct run. QuantumAtlas simulated both estimators with NumPy: 10,000 shots per estimate, repeated 2,000 times with seed 2026, using the exact term probabilities from the table.",
      ],
      table: {
        caption: "Direct run against one cut CZ, ⟨Z0 Z1 Z2 Z3⟩ = 0.294177. QuantumAtlas simulation in NumPy, 28 December 2026.",
        headers: ["Quantity", "Direct run", "One cut CZ"],
        rows: [
          ["Values recorded per shot", "±1", "±3"],
          ["Per-shot variance, formula", "1 − 0.294² = 0.9135", "9 − 0.294² = 8.9135"],
          ["Predicted spread at 10,000 shots", "0.00956", "0.02986"],
          ["Observed spread over 2,000 repeats", "0.00953", "0.03011"],
          ["Mean over 2,000 repeats", "0.2940", "0.2941"],
          ["Shots for a standard error of 0.01", "about 9,135", "about 89,135"],
        ],
      },
      after: [
        "The spread ratio is 3.16 observed against √9.76 = 3.12 predicted, so the shot ratio for equal precision is 9.76 here rather than exactly 9; the extra comes from ⟨O⟩² being subtracted from a larger number in the cut case. For an observable whose true value is 0 the ratio is exactly γ² = 9.",
        "Running all six variants with fixed shot budgets in proportion to |cᵢ| instead of picking terms at random removes the randomness of the term choice and can only lower the variance. Here it lowers the per-shot variance from 8.913 to 8.847 (QuantumAtlas calculation), a saving under 1%; the γ² scaling stays.",
      ],
    },
    {
      heading: "The twelve subcircuits in Qiskit Aer",
      body: [
        "To check that the pieces can really be run as separate circuits with mid-circuit measurements, the listing builds the six device-A and six device-B variants in Qiskit, runs each on the Aer simulator with 200,000 shots, and combines them. Each piece is a two-qubit circuit with three classical bits; the third bit stores the mid-circuit outcome when a term needs a signed measurement, and the parity of all three bits gives the ±1 value. qiskit-addon-cutting was not used; the decomposition is written out by hand.",
      ],
      code: {
        caption: "Run on 28 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4.",
        lines: [
          "from qiskit import QuantumCircuit",
          "from qiskit_aer import AerSimulator",
          "def half(pre, cnot, cut, post, op):          # one 2-qubit piece; op = local term",
          "    qc = QuantumCircuit(2, 3)",
          "    for q, g, t in pre: getattr(qc, g)(t, q)",
          "    qc.cx(*cnot)",
          "    if op == 'meas': qc.measure(cut, 2)       # mid-circuit Z measurement, sign kept",
          "    elif op != 'id': getattr(qc, op)(cut)     # s, sdg or z",
          "    qc.rx(post, cut); qc.measure([0, 1], [0, 1])",
          "    return qc",
          "A = lambda op: half([(0, 'ry', 0.8), (1, 'rx', 1.3)], (0, 1), 1, 0.9, op)",
          "B = lambda op: half([(0, 'rx', 0.5), (1, 'ry', 2.1)], (1, 0), 0, -1.4, op)",
          "terms = [(0.5, 's', 's'), (0.5, 'sdg', 'sdg'), (0.5, 'meas', 'id'),",
          "         (-0.5, 'meas', 'z'), (0.5, 'id', 'meas'), (-0.5, 'z', 'meas')]",
          "sim = AerSimulator(seed_simulator=11)",
          "def parity(qc, shots=200_000):                # mean of (-1)^(sum of all bits)",
          "    c = sim.run(qc, shots=shots).result().get_counts()",
          "    return sum((-1) ** k.count('1') * n for k, n in c.items()) / shots",
          "total = 0",
          "for c, a, b in terms:",
          "    pa, pb = parity(A(a)), parity(B(b))",
          "    total += c * pa * pb",
          "    print(f'{c:+.1f}  {a:>4} {b:>4}  A={pa:+.4f}  B={pb:+.4f}')",
          "print('reconstructed <Z0Z1Z2Z3> =', round(total, 4), ' exact = 0.2942')",
        ],
      },
      after: [
        "Output, as printed: +0.5 s s A=+0.1661 B=+0.1499; +0.5 sdg sdg A=+0.1661 B=+0.1499; +0.5 meas id A=+0.4352 B=+0.6244; −0.5 meas z A=+0.4352 B=−0.3226; +0.5 id meas A=−0.5876 B=−0.0818; −0.5 z meas A=+0.9210 B=−0.0818; reconstructed <Z0Z1Z2Z3> = 0.2927, exact = 0.2942.",
        "The difference, 0.0015, is about 0.94 of the estimate’s standard error of 0.0016, computed from the per-piece shot variances, so the Aer run agrees with the exact value within shot noise. In local index order, piece B’s qubit 0 is q2 (the cut qubit) and qubit 1 is q3, which is why its CNOT is written (1, 0).",
      ],
    },
    {
      heading: "Overhead against the number of cuts",
      body: [
        "Per-cut factors multiply when cuts are treated one at a time. Brenner, Piveteau and Sutter show that for wires the LO optimum is exactly multiplicative, γ = 4ⁿ for n wires, while with classical communication the optimum is γ = 2^{n+1} − 1, which grows more slowly than 3ⁿ: cutting wires together and letting the sides talk saves more the more wires are cut. Their optimal LOCC protocol needs only one-way communication, from the side sending the qubit to the side receiving it, and uses one ancilla qubit per cut. Piveteau and Sutter found the same 2^{n+1} − 1 for n CNOT gates cut jointly with LOCC, through the cost of locally preparing n Bell pairs.",
      ],
      table: {
        caption: "Sampling overhead (γ²) against number of cuts k. Formulas from the papers named; values computed by QuantumAtlas in Python, 28 December 2026.",
        headers: ["k", "Wires, LO: 16^k", "Wires jointly, LOCC: (2^{k+1} − 1)²", "Separate CZ or CNOT cuts: 9^k", "LO wire cost ÷ joint LOCC cost"],
        rows: [
          ["1", "16", "9", "9", "1.78"],
          ["2", "256", "49", "81", "5.22"],
          ["3", "4,096", "225", "729", "18.2"],
          ["4", "65,536", "961", "6,561", "68.2"],
          ["5", "1,048,576", "3,969", "59,049", "264"],
          ["8", "4.29 × 10⁹", "261,121", "4.30 × 10⁷", "16,448"],
          ["10", "1.10 × 10¹²", "4,190,209", "3.49 × 10⁹", "262,400"],
        ],
      },
      after: [
        "The effective cost per wire in the joint LOCC scheme, (2^{k+1} − 1)^{1/k}, falls from 3 at k = 1 to 2.646 at k = 2, 2.466 at k = 3, 2.290 at k = 5 and 2.143 at k = 10, approaching 2. Even at that limit the overhead is 4^k, still exponential.",
        "To put the third column in time units, as an illustration: if a direct estimate needs 10⁴ shots and the hardware delivers 10⁴ shots per second, the direct run takes 1 second, 3 separate CZ cuts take 729 seconds, 5 take about 16.4 hours and 8 take about 1.37 years. These rates are this page’s assumption, not a device specification.",
      ],
    },
    {
      heading: "Gate-by-gate costs in qiskit-addon-cutting",
      body: [
        "Gates that entangle less cost less to cut. The documentation of IBM’s qiskit-addon-cutting lists the sampling overhead (Σ|aᵢ|)² for each instruction it can cut; the table repeats those formulas with values QuantumAtlas computed from them. The documentation describes a wire cut as cutting a two-qubit Move instruction (reset the second qubit, then swap), so wire and gate cuts share one framework.",
      ],
      table: {
        caption: "Sampling overheads as listed in the qiskit-addon-cutting explanation page (opened 28 December 2026); numerical values computed by QuantumAtlas.",
        headers: ["Instruction", "Listed overhead", "Value"],
        rows: [
          ["CX, CY, CZ, CH, ECR", "3²", "9"],
          ["CS, CS†, CSX", "3 + 2√2", "5.828"],
          ["iSWAP, DCX", "7²", "49"],
          ["RZZ, RXX, RYY, RZX at angle θ", "(1 + 2|sin θ|)²", "5.828 at θ = π/4; 3.117 at π/8; 1.439 at 0.1"],
          ["CRX, CRY, CRZ, CPhase at angle θ", "(1 + 2|sin(θ/2)|)²", "9 at θ = π (CPhase(π) is CZ); 5.828 at π/2 (CS)"],
          ["Move (wire cut), LO", "4²", "16"],
        ],
      },
      after: [
        "The formulas are consistent with one another, which is a useful check on the table: CPhase(π) is CZ and the controlled-phase formula gives 9; CPhase(π/2) is CS and gives (1 + √2)² = 3 + 2√2. The same page states that LOCC wire cutting is not yet supported by the package and cites Brenner, Piveteau and Sutter for the O(16ⁿ) and O(4ⁿ) wire costs. Small-angle gates, as in Trotterised time evolution, are the cheap end of this table, which is why weakly coupled clusters are the natural target.",
      ],
    },
    {
      heading: "LO against LOCC on two linked IBM processors",
      body: [
        "Carrera Vazquez, Tornow, Riste, Woerner, Takita and Egger (arXiv 2402.17833, published in Nature) tested gate cutting on IBM hardware. Their goal was graph states with periodic boundary conditions, whose long-range edges the chips’ nearest-neighbour couplings cannot provide directly. They compared four ways to handle those edges: SWAP chains, dropping the edge (a benchmark that is native to the chip), LO cuts of the CZ gates, and LOCC cuts in which the CZ is applied by teleportation-style circuits that consume ‘cut Bell pairs’, themselves produced by quasi-probability sampling, with real-time feed-forward. All numbers below are the authors’ reported values.",
      ],
      table: {
        caption: "Reported results from Carrera Vazquez et al., arXiv 2402.17833 version 2 (full text opened 28 December 2026). Ratios marked computed are QuantumAtlas arithmetic.",
        headers: ["Item", "Reported value"],
        rows: [
          ["Processors", "Two 127-qubit Eagle QPUs joined by a real-time classical link; ibm_kyiv for the single-chip 103-node test"],
          ["Feed-forward latency of the link", "Of the order of 0.5 µs"],
          ["Cuts in the 103-node graph", "Four long-range CZ edges"],
          ["Overhead, LO", "γ = 3 per cut CZ, γ² = 9"],
          ["Overhead, LOCC", "γ = 7 for two cut Bell pairs (√7 ≈ 2.646 per pair, computed)"],
          ["Predicted LO ÷ LOCC variance for two cuts", "81 ÷ 49 ≈ 1.65 (computed)"],
          ["Measured LO ÷ LOCC variance, 103 nodes", "1.48(8)"],
          ["Sum of absolute stabilizer errors, 103 nodes", "SWAP 44.3; dropped edge 13.1; LOCC 8.9; LO 7.0"],
          ["Entanglement witness, 103 nodes", "SWAP fails on 35 of 116 edges at 99% confidence; LO and LOCC pass on all edges"],
          ["Sum of absolute stabilizer errors, 134 nodes", "Dropped edge 21.0; LOCC 19.2; LO 12.6"],
          ["Compile time, 105-node LOCC case", "206 s with parametric circuits, against an estimated 19.30 hours compiling each circuit separately"],
        ],
      },
      after: [
        "What this shows: on real devices, both cutting schemes produced graph states whose measured stabilizers were closer to ideal than the SWAP-based version, and the LOCC variance saving roughly matched the prediction for the 103-node graph. On the 134-node graph the authors report a variance ratio of 0.91(6) and attribute it to device drift, since the two datasets were taken 22 days apart.",
        "What it does not show: graph states are stabilizer states, which classical computers simulate efficiently, so the experiment demonstrates the cutting machinery, not a computational advantage. The cuts were few (four long-range gates), which is the regime where cutting is cheap. And the qubit count needs care: the abstract says up to 142 qubits, while the paper’s section on the two-processor run and its conclusion describe a 134-node graph.",
      ],
    },
    {
      heading: "Joint cuts, software and the scaling question",
      body: [
        "Two results refine the cost picture without removing the exponential. Schmitt, Piveteau and Sutter (Quantum 9, 1634, 2025) derive a closed formula for the optimal overhead of cutting any number of arbitrary two-qubit unitaries and report that cutting several together is cheaper than cutting them one by one, and that, for this joint cutting, classical communication between the subcircuits gives no advantage. Brenner, Piveteau and Sutter leave open whether their optimal LOCC wire cost can be reached without ancilla qubits for arbitrary cuts.",
        "On the software side, Tang, Tomesh, Suchara, Larson and Martonosi’s CutQC (ASPLOS 2021) cuts circuits into subcircuits and reconstructs outputs classically; its abstract claims a significant runtime speedup over purely classical simulation and higher evaluation fidelity on small prototype devices than on large noisy ones. Those are the authors’ claims for the circuits and devices they tested.",
        "Yang and Murali (arXiv 2411.17756, 2024) asked whether cutting stays useful for fault-tolerant workloads. Using IBM’s Qiskit cutting tool and Microsoft’s Azure Quantum Resource Estimator on Hamiltonian simulation and kernels such as the quantum Fourier transform, they conclude that cutting works at small scale but that quantum runtime and classical post-processing grow exponentially, making it impractical for larger systems with current strategies. Their study is a resource estimate, not a hardware run. A 2024 review of distributed quantum computing by Barral and co-authors places cutting alongside quantum networking: it emulates entanglement between partitions with classical resources only, and its sampling overhead grows exponentially with the number of cuts The review also notes that local operations with classical communication need less demanding hardware than a full quantum network.",
      ],
      bullets: [
        "Open: how to find the cheapest mix of wire cuts, gate cuts and joint cuts for a large circuit within a time budget.",
        "Open: how cutting interacts with noise; each piece is noisy, and error mitigation multiplies its own sampling factor onto the cutting factor.",
        "Open: whether algorithms of practical value have the few-cut structure that makes cutting affordable at sizes beyond classical simulation.",
      ],
    },
    {
      heading: "Reading a claim that a circuit was cut onto smaller hardware",
      body: [
        "Announcements of ‘running an n-qubit circuit on an m-qubit device’ are usually accurate and usually incomplete. A few questions turn such a claim into a checkable statement.",
      ],
      bullets: [
        "How many cuts, of which kind, and in which setting (LO or LOCC)? The overhead follows from these: 9 per CZ, 16 per LO wire, (2^{n+1} − 1)² for n wires cut jointly with communication.",
        "What was estimated? Cutting yields expectation values; a claim about sampling bit strings from the full circuit needs a different explanation.",
        "How many shots and circuit variants were run in total, and was the error bar computed from the cut estimator’s variance?",
        "Could the full circuit be simulated classically? Stabilizer circuits and small or weakly entangled circuits can, in which case the run tests the method, not the limits of classical computing.",
        "Is the qubit count the size of the largest piece, the size of the whole cut circuit, or the number of physical qubits used across devices? Papers do not always use the same count throughout.",
      ],
    },
  ],
  refs: [
    {
      title: "Simulating large quantum circuits on a small quantum computer (full text, version 1)",
      url: "https://arxiv.org/pdf/1904.00102v1.pdf",
      publisher: "T. Peng, A. W. Harrow, M. Ozols, X. Wu, arXiv 1904.00102 (Physical Review Letters 125, 150504, 2020)",
      note: "Opened 28 December 2026. Read the full text of version 1: the Pauli expansion of a 2 × 2 matrix and the eight-term measure-and-prepare decomposition with weights ±½; the (K, d)-clustered definition; Theorem 1, (2^O(K), d)-simulator; sample count about O(2^{4K}/ε²); Theorems 2 and 3; the Figure 2 dense-block example; the 6-qubit VQE numerics. The BeH₂ hardware run and the PRL DOI 10.1103/PhysRevLett.125.150504 were checked on the abstract page of version 2 (arxiv.org/abs/1904.00102v2), opened the same day.",
    },
    {
      title: "Constructing a virtual two-qubit gate by sampling single-qubit operations",
      url: "https://arxiv.org/abs/1909.07534",
      publisher: "K. Mitarai, K. Fujii, arXiv 1909.07534 (DOI 10.1088/1367-2630/abd7bc)",
      note: "Opened 28 December 2026. Read the abstract page. Checked: submitted 17 September 2019, version 2 dated 6 January 2021; decomposition of a two-qubit gate into Pauli-basis measurements and π/2 rotations sampled from a quasi-probability distribution; cost about O(9^k/ε²) for k cuts; virtual gates between distant qubits as an alternative to SWAPs; the DOI.",
    },
    {
      title: "Circuit knitting with classical communication",
      url: "https://arxiv.org/pdf/2205.00016",
      publisher: "C. Piveteau, D. Sutter, arXiv 2205.00016 (version 3, October 2023)",
      note: "Opened 28 December 2026. Read the full text. Checked: Corollary 4.4, γ_LO(CNOT) = γ_LOCC(CNOT) = 3 and the statement that classical communication gives no advantage for a single gate instance, covering two-qubit Clifford gates, controlled rotations and two-qubit rotations; Corollary 3.4, γ_LOCC = 2^{n+1} − 1 for locally preparing n Bell pairs; the reduction from O(9ⁿ) to O(4ⁿ) for n CNOTs with classical communication.",
    },
    {
      title: "Optimal wire cutting with classical communication",
      url: "https://www.arxiv.org/abs/2302.03366",
      publisher: "L. Brenner, C. Piveteau, D. Sutter, arXiv 2302.03366 (IEEE Transactions on Information Theory 71, 2025)",
      note: "Opened 28 December 2026. Read the abstract page and the full text at www.arxiv.org/pdf/2302.03366. Checked: journal reference IEEE TIT vol. 71, issue 10, pp. 7742–7752; Proposition 4.1, γ_LO = 4ⁿ for n wires; Proposition 4.2, γ_LOCC = 2^{n+1} − 1; one-way communication suffices; one ancilla per cut in the general LOCC protocol, with ancilla-free optimality left open; comparison with Peng et al.’s γ = 4 per wire.",
    },
    {
      title: "Cutting circuits with multiple two-qubit unitaries",
      url: "https://quantum-journal.org/papers/q-2025-02-18-1634/",
      publisher: "L. Schmitt, C. Piveteau, D. Sutter, Quantum 9, 1634 (2025)",
      note: "Opened 28 December 2026. Read the journal page. Checked: closed formula for the optimal sampling overhead of cutting an arbitrary number of two-qubit unitaries; joint cutting cheaper than individual cutting; classical communication gives no advantage for this task; publication date 18 February 2025.",
    },
    {
      title: "CutQC: Using Small Quantum Computers for Large Quantum Circuit Evaluations",
      url: "https://arxiv.org/abs/2012.02333v3",
      publisher: "W. Tang, T. Tomesh, M. Suchara, J. Larson, M. Martonosi, ASPLOS 2021",
      note: "Opened 28 December 2026. Read the abstract page. Checked: authors; ASPLOS ’21, 19–23 April 2021; CutQC cuts large circuits into subcircuits run on smaller devices with classical reconstruction; the authors’ claims of runtime speedup over classical simulation and higher fidelity on small prototype devices.",
    },
    {
      title: "Explanatory material: qiskit-addon-cutting",
      url: "https://qiskit.github.io/qiskit-addon-cutting/explanation",
      publisher: "Qiskit (IBM), documentation",
      note: "Opened 28 December 2026. Checked: sampling overhead defined as (Σ|aᵢ|)²; the per-instruction overhead table (CX-class 9, CS-class 3 + 2√2, iSWAP and DCX 49, RZZ-class (1 + 2|sin θ|)², controlled rotations (1 + 2|sin(θ/2)|)², Move 16); wire cut as a two-qubit Move; O(16ⁿ) LO and O(4ⁿ) LOCC wire costs; LOCC wire cutting not yet supported.",
    },
    {
      title: "Combining quantum processors with real-time classical communication",
      url: "https://arxiv.org/pdf/2402.17833v2",
      publisher: "A. Carrera Vazquez, C. Tornow, D. Riste, S. Woerner, M. Takita, D. J. Egger, arXiv 2402.17833 (Nature, DOI 10.1038/s41586-024-08178-2)",
      note: "Opened 28 December 2026. Read the full text of version 2; the abstract page arxiv.org/abs/2402.17833 was opened the same day for the DOI and the ‘up to 142 qubits’ wording. Checked: two 127-qubit Eagle QPUs with a real-time classical link and latency of the order of 0.5 µs; ibm_kyiv 103-node graph with four cut CZs; LO γ = 3 and LOCC γ = 7 for two cut Bell pairs; predicted 1.65 and measured 1.48(8) variance ratio; stabilizer error sums and witness results; 134-node results and the 0.91(6) ratio attributed to drift; 206 s versus 19.30 hours compile time; 2.5% of 278 stabilizers above 1.",
    },
    {
      title: "Understanding the Scalability of Circuit Cutting Techniques for Practical Quantum Applications",
      url: "https://arxiv.org/abs/2411.17756",
      publisher: "S. Yang, P. Murali, arXiv 2411.17756 (2024)",
      note: "Opened 28 December 2026. Read the abstract page. Checked: resource-estimation study using IBM’s Qiskit cutting tool and the Azure Quantum Resource Estimator on Hamiltonian simulation and kernels such as the QFT; conclusion that cutting works at small scale but quantum runtime and classical post-processing grow exponentially with qubit count under current strategies.",
    },
    {
      title: "Review of Distributed Quantum Computing. From single QPU to High Performance Quantum Computing",
      url: "https://arxiv.org/pdf/2404.01265",
      publisher: "D. Barral, F. J. Cardama, G. Díaz and ten co-authors, arXiv 2404.01265 (2024)",
      note: "Opened 28 December 2026. Read the full text, first 100,000 characters. Checked: circuit cutting treated in Section 4.1.2 as a classical way to emulate entanglement between partitions without quantum links; overhead stated as O(κ^{2Nc}) for Nc virtual gates with κ = 3 for common two-qubit gates; multi-wire κ = 2^{Nc+1} − 1; cutting a SWAP directly described as cheaper than cutting three CNOTs.",
    },
  ],
};
