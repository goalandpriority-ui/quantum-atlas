import type { DeepProfile } from "../deepTypes";

export const measurementBasedQuantumComputation: DeepProfile = {
  checkedOn: "December 28, 2026",
  sections: [
    {
      heading: "What the 2001 and 2003 papers established",
      body: [
        "Raussendorf and Briegel’s preprint of 7 October 2000, published in Physical Review Letters 86, 5188 (2001), makes one claim and backs it with explicit constructions: a cluster state prepared once, at the start, is enough for universal quantum computation if the only operations afterwards are single-qubit measurements and classical processing of their results. The paper uses three kinds of measurement. Measurements of σz remove qubits that a given circuit does not need. Measurements of σx move information along a wire. Measurements in the x–y plane at angles derived from Euler angles apply rotations. Its figures give an arbitrary rotation on a chain of five qubits and a minimal CNOT on four.",
        "The same paper names the bookkeeping that makes the scheme work. The accumulated byproduct is always one of 1, σx, σz or σxσz, so two classical bits describe it, and these bits are updated after every measurement. Because a byproduct changes the effect of later rotations, the basis of a qubit depends in general on earlier results, which the authors describe as a partial temporal ordering of the measurements on the whole cluster. For making the resource, the paper proposes an Ising-type interaction switched on for a fixed time on qubits that start in |+⟩, for example neutral atoms in periodic micropotentials, with the interaction coming from controlled collisions between neighbouring wells.",
        "The long paper by Raussendorf, Browne and Briegel (Physical Review A 68, 022312, 2003) supplies the proofs. It shows universality, lays out a general CNOT on 15 cluster qubits with all measurements in the X or Y basis, and proves that circuits made only of Clifford gates have unit logical depth, so Clifford gates add nothing to the time cost. Comparing resources with a circuit of width S and depth T, it shows that the number of measurement rounds is at most 3T, that the number of operations never exceeds the number of cluster qubits, and that the cluster itself can be made in a time that does not grow with its size.",
        "Michael Nielsen’s review (arXiv 2005, published 2006) is the clearest short account. It derives the model from a circuit identity called one-bit teleportation, stresses that feed-forward of classical results is part of the model and must use only polynomial classical processing, and adds two results of its own: a cluster state cannot be the exact ground state of a naturally occurring physical system, and measurements on one-dimensional states prepared in a linear sequence can be simulated efficiently on a classical computer. The second result is why every universal resource discussed below is at least two-dimensional.",
      ],
    },
    {
      heading: "The measurement calculus: five commands and a standard form",
      body: [
        "Danos, Kashefi and Panangaden’s measurement calculus (arXiv December 2004; Journal of the ACM 54(2), 2007) writes any one-way computation as a pattern, a word built from five commands read from right to left. N_i prepares qubit i in |+⟩. E_ij applies CZ between i and j. M_i^α measures qubit i in the basis |±_α⟩ = (|0⟩ ± e^(iα)|1⟩)/√2 and discards it, recording s_i = 0 for + and 1 for −. X_i^s and Z_i^s apply a Pauli when the signal s, a sum modulo 2 of earlier outcomes, equals 1. A measurement can also depend on signals: an X-type signal flips the sign of its angle and a Z-type signal adds π.",
        "The basic pattern is X₂^(s₁)·M₁^(−α)·E₁₂, with input 1 and output 2. It implements J(α) = H·diag(1, e^(iα)), the matrix (1/√2)[[1, e^(iα)], [1, −e^(iα)]]. A NumPy check for this page confirmed it on 200 random inputs and angles: each outcome had probability 0.5 and the corrected output matched J(α)|ψ⟩ with fidelity 1. Every single-qubit unitary is a product of J’s, which is why the paper’s general single-qubit pattern needs five qubits, while a pattern built directly from Euler rotations needs seven.",
        "The standardization theorem says that the rewrite rules of the calculus move every pattern into a unique form with all E commands first, then all measurements, then all corrections, the EMC form. This is the precise version of “entangle everything first”. The paper estimates a naive worst case of O(N⁵) steps for N qubits, with moving the corrections as the bottleneck. Standardization also exposes depth: the paper’s controlled-U pattern on 14 qubits finishes its measurements in 7 rounds once standardized, against at least 12 in its original form. Its Theorem 4 states that a unitary is Clifford exactly when some pattern implements it with only X and Y measurements, and its Lemma 14 that such patterns have computational depth at most 2.",
      ],
      table: {
        caption: "Pattern sizes reported in the papers opened for this page; qubit counts include inputs and outputs. Rounds for the Z–X–Z rotation and the J-chain are QuantumAtlas analysis, checked in NumPy on 28 December 2026.",
        headers: ["Operation", "Pattern", "Qubits", "Measurement rounds", "Source"],
        rows: [
          ["J(α) = H·P(α)", "X₂^(s₁) M₁^(−α) E₁₂", "2", "1", "Danos, Kashefi, Panangaden 2007"],
          ["Arbitrary single-qubit unitary", "Four J steps on a line", "5", "Up to 3; 2 in this page’s example", "Danos, Kashefi, Panangaden 2007; this page"],
          ["Arbitrary rotation on a cluster", "X–Z–X Euler angles on a line", "5", "At most 3", "Raussendorf, Browne, Briegel 2003"],
          ["CNOT", "M₂^0 M₃^0 on E₁₃E₂₃E₃₄", "4", "1", "Danos, Kashefi, Panangaden 2007"],
          ["CNOT on a square lattice", "X and Y measurements only", "15", "1", "Raussendorf, Browne, Briegel 2003"],
          ["Controlled-U", "Standardized pattern", "14", "7 (at least 12 before standardization)", "Danos, Kashefi, Panangaden 2007"],
          ["k gates J(π/4) in series", "Line of k + 1 qubits", "k + 1", "k", "This page"],
        ],
      },
      after: [
        "Sign conventions differ between papers. The measurement calculus and the 2003 paper both use e^(+iα) in the basis, so measuring at −α gives J(α). The Measurement-Based Quantum Computing lesson uses e^(−iα), which flips the sign of every angle. Checking which convention a paper uses is the first step in reproducing any pattern from it.",
      ],
    },
    {
      heading: "Worked example: one Z–X–Z rotation traced through all 16 branches",
      body: [
        "The target, chosen for this page, is U = RZ(π/2)·RX(2π/3)·RZ(π/8) acting on |ψ⟩ = cos(π/8)|0⟩ + sin(π/8)|1⟩. NumPy confirms the identity J(0)·J(a)·J(b)·J(c) = RZ(a)·RX(b)·RZ(c) up to a global phase, so U is four J steps on a five-qubit line with input on qubit 1 and output on qubit 5. The ideal output U|ψ⟩, read in the Z basis, gives 0 with probability 0.4404 and 1 with probability 0.5596.",
        "Pushing byproducts forward fixes the angles. After qubit 1 the output carries X^(s₁); since H·P(b)·X = Z·H·P(−b) up to phase, qubit 2 must be measured at −(−1)^(s₁)·2π/3. Qubit 3 sees an X^(s₂) and is measured at −(−1)^(s₂)·π/2. Qubit 4 is measured at 0, where the sign does not matter. The final byproduct on qubit 5 is X^(s₂+s₄)·Z^(s₁+s₃). The table lists every branch from a full five-qubit state-vector simulation.",
      ],
      table: {
        caption: "All 16 branches of the five-qubit pattern for U = RZ(π/2)·RX(2π/3)·RZ(π/8). Each branch has probability 0.0625; after its byproduct is removed every branch has fidelity 1.0000. QuantumAtlas state-vector calculation, run on 28 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["Outcomes s₁s₂s₃s₄", "Qubit 2 measured at", "Qubit 3 measured at", "Byproduct", "Fidelity before correction", "P(0) before correction"],
        rows: [
          ["0000", "−2π/3", "−π/2", "I", "1.0000", "0.4404"],
          ["0001", "−2π/3", "−π/2", "X", "0.5590", "0.5596"],
          ["0010", "−2π/3", "−π/2", "Z", "0.0142", "0.4404"],
          ["0011", "−2π/3", "−π/2", "XZ", "0.4268", "0.5596"],
          ["0100", "−2π/3", "+π/2", "X", "0.5590", "0.5596"],
          ["0101", "−2π/3", "+π/2", "I", "1.0000", "0.4404"],
          ["0110", "−2π/3", "+π/2", "XZ", "0.4268", "0.5596"],
          ["0111", "−2π/3", "+π/2", "Z", "0.0142", "0.4404"],
          ["1000", "+2π/3", "−π/2", "Z", "0.0142", "0.4404"],
          ["1001", "+2π/3", "−π/2", "XZ", "0.4268", "0.5596"],
          ["1010", "+2π/3", "−π/2", "I", "1.0000", "0.4404"],
          ["1011", "+2π/3", "−π/2", "X", "0.5590", "0.5596"],
          ["1100", "+2π/3", "+π/2", "XZ", "0.4268", "0.5596"],
          ["1101", "+2π/3", "+π/2", "Z", "0.0142", "0.4404"],
          ["1110", "+2π/3", "+π/2", "X", "0.5590", "0.5596"],
          ["1111", "+2π/3", "+π/2", "I", "1.0000", "0.4404"],
        ],
      },
      code: {
        caption: "Byproduct bookkeeping for the 16 branches, applying the one-step rule X^s·J(α) that the full state-vector check confirmed. Run on 28 December 2026 with Python 3.13, NumPy 2.5.3. Output: branches checked: 16, worst fidelity after correction: 1.0; P(read 0) of target: 0.4404.",
        lines: [
          "import numpy as np, itertools",
          "H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)",
          "J = lambda a: H @ np.diag([1, np.exp(1j * a)])          # J(a) = H·P(a)",
          "X, Z = np.array([[0, 1], [1, 0]]), np.diag([1, -1])",
          "psi = np.array([np.cos(np.pi / 8), np.sin(np.pi / 8)])  # input RY(π/4)|0⟩",
          "c, b, a = np.pi / 8, 2 * np.pi / 3, np.pi / 2           # Rz(a)·Rx(b)·Rz(c)",
          "target = J(0) @ J(a) @ J(b) @ J(c) @ psi",
          "worst = 1.0",
          "for s in itertools.product((0, 1), repeat=4):",
          "    out = psi.astype(complex)",
          "    for i, base in enumerate([c, b, a, 0.0]):",
          "        sign = (-1) ** (s[0] if i == 1 else s[1] if i == 2 else 0)",
          "        out = np.linalg.matrix_power(X, s[i]) @ J(sign * base) @ out  # one step",
          "    byp = np.linalg.matrix_power(X, (s[1] + s[3]) % 2) @ np.linalg.matrix_power(Z, (s[0] + s[2]) % 2)",
          "    fixed = np.linalg.solve(byp, out)",
          "    worst = min(worst, abs(np.vdot(fixed, target)) ** 2)",
          "print('branches checked:', 16, ' worst fidelity after correction:', round(worst, 12))",
          "print('P(read 0) of target:', round(abs(target[0]) ** 2, 4))",
        ],
      },
      after: [
        "Three things in the table are worth reading closely. First, the before-correction column takes only four values, one per byproduct, and the Z byproduct is the most damaging here (fidelity 0.0142), because U|ψ⟩ lies close to the equator where Z nearly flips the state. Second, the readout column shows why an X byproduct is harmless for a Z-basis answer: it swaps 0.4404 and 0.5596, so flipping the reported bit fixes it, while a Z byproduct leaves the readout statistics untouched. Third, the pattern runs in two rounds, not four. The angle ±π/2 is a Y measurement, and measuring at the wrong sign only swaps the outcome labels, so qubit 3 can be measured at a fixed −π/2 in round 1 with its recorded bit flipped when s₂ = 1. The simulation confirms fidelity 1 in all 16 branches with that rule. Qubits 1 and 4 have no dependence, so only qubit 2 waits.",
        "Without adaptation the computation degrades. Measuring every qubit at its bare angle and then choosing the best of the four Pauli corrections for each branch gives a mean fidelity of 0.928 over the 16 branches and 0.857 in the worst branch, for this input. The Measurement-Based Quantum Computing lesson runs the same experiment for its X–Z–X example with different angles; the point here is the round count and the readout bookkeeping.",
      ],
    },
    {
      heading: "The 4-qubit CNOT pattern, branch by branch",
      body: [
        "The measurement calculus builds CNOT from the identity CNOT = (I⊗H)·CZ·(I⊗H) and, after standardization, gives the pattern X₄^(s₃)·Z₄^(s₂)·Z₁^(s₂)·M₃^0·M₂^0·E₁₃·E₂₃·E₃₄. Qubit 1 is the control and is both input and output; qubit 2 is the target input and qubit 4 the target output; qubits 3 and 4 start in |+⟩. Both measurements are X measurements, so there is no adaptation and the gate takes one round. A NumPy check for this page ran the pattern on 300 random two-qubit inputs: each of the four branches had probability 0.25, and after the listed corrections the output matched CNOT applied to the input with fidelity 1 in every case.",
        "With the input |+⟩|0⟩ the correct output is the Bell state (|00⟩ + |11⟩)/√2, which makes the branches easy to read. Two branches leave the other Bell state |01⟩ + |10⟩, which the X correction on qubit 4 repairs; in the branch s₂ = 1, s₃ = 0 the correction Z⊗Z is applied but leaves this particular output unchanged.",
      ],
      table: {
        caption: "The 4-qubit CNOT pattern on input |+⟩|0⟩. Outputs are on qubits 1 and 4, written in that order. QuantumAtlas state-vector calculation, run on 28 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["s₂ s₃", "Probability", "State before correction", "Correction", "Fidelity with Bell state before / after"],
        rows: [
          ["0 0", "0.25", "(|00⟩ + |11⟩)/√2", "none", "1.00 / 1.00"],
          ["0 1", "0.25", "(|01⟩ + |10⟩)/√2", "X on qubit 4", "0.00 / 1.00"],
          ["1 0", "0.25", "(|00⟩ + |11⟩)/√2", "Z on qubit 1, Z on qubit 4", "1.00 / 1.00"],
          ["1 1", "0.25", "(|01⟩ + |10⟩)/√2", "Z on qubit 1, X·Z on qubit 4", "0.00 / 1.00"],
        ],
      },
      after: [
        "This pattern is not laid out on a square lattice: qubit 3 has three neighbours in a T shape. On a uniform lattice the same logic needs the 15-qubit layout of Raussendorf, Browne and Briegel, because the wires must be carved out with Z measurements and kept apart. The gap between 4 and 15 qubits is the price of a fixed, uniform resource, which is what hardware tends to produce.",
      ],
    },
    {
      heading: "Flow and generalized flow: which graphs compute deterministically",
      body: [
        "An open graph is a graph G with input set I and output set O. Danos and Kashefi (Physical Review A 74, 052310, 2006) define a flow as a map f from measured qubits to non-input qubits, with a partial order, such that for every measured i: f(i) is a neighbour of i; i comes before f(i); and every other neighbour of f(i) also comes after i. Their Theorem 1 states that a flow makes the pattern runnable and both uniformly and strongly deterministic, with corrections that depend only on the graph: an X on f(i) and a Z on the other neighbours of f(i), each conditioned on s_i. The depth of the flow, the number of layers of the partial order, bounds the number of rounds.",
        "Browne, Kashefi, Mhalla and Perdrix (New Journal of Physics 9, 250, 2007) replace the single neighbour f(i) by a set g(i). For a measurement in the X–Y plane the conditions are: every j in g(i) comes after i; every vertex with an odd number of neighbours in g(i), other than i, comes after i; i is not in g(i); and i itself has an odd number of neighbours in g(i). They prove that this generalized flow (gflow) exists if and only if the pattern is uniformly, strongly and stepwise deterministic. They also show that gflow can lower depth: in one of their examples any flow has depth 5 while a gflow has depth 2, and they give a family on 3n vertices where every flow has depth at least n + 1 but a gflow has depth 2. In 2007 they listed an efficient algorithm for finding gflow as an open question.",
        "To make the difference concrete, a brute-force search was run for this page over all open graphs on six vertices with inputs a, b, c, outputs d, e, f, no edges inside I or inside O, and at most 7 edges. The smallest graphs with gflow but no flow have 7 edges; 18 such graphs were found. One of them has edges a–d, a–e, a–f, b–d, b–f, c–d, c–e. A gflow is g(a) = {d, e, f}, g(b) = {d, e}, g(c) = {d, f}: a has three neighbours in {d, e, f}, while b and c each have two, so only a has odd parity, and the same check works for b and c. All three inputs can therefore be measured in one round and only output qubits receive corrections, so the gflow has depth 2. No flow exists: for example, choosing f(a) = d forces b and c to come after a, and then b’s only remaining options, d (already used) or f (whose other neighbour is a), force a to come after b.",
      ],
      bullets: [
        "Determinism check: with random X–Y measurement angles on a, b and c, and the correction X on every qubit of g(i) when s_i = 1, all 8 branches produced the same 3-qubit map up to a global phase, the map was unitary, and each branch had probability 0.125.",
        "Control check: using a single neighbour per input as the correction (d for a, f for b, e for c), the flow-style choice, the 8 branches gave different maps, so the pattern was not deterministic.",
        "Both checks: QuantumAtlas state-vector calculation on six qubits, run on 28 December 2026 with Python 3.13 and NumPy 2.5.3.",
      ],
    },
    {
      heading: "Rounds, latency and the classical controller",
      body: [
        "Rounds come only from X-type dependencies on non-Pauli measurements. In a line of k + 1 qubits applying J(π/4) k times, which is (H·T)^k, the simulation for this page confirms that qubit i must be measured with sign (−1)^(s_(i−1) + s_(i−3) + …), so every measurement waits for the previous one and the pattern needs k rounds. The same T gate placed on a fresh input, as J(0)·J(π/4) on three qubits, has no internal dependence: its first qubit is measured at −π/4 straight away and its second at 0. The dependence appears only when a byproduct arrives from an earlier part of the computation, which is the usual situation.",
        "The classical work per round is tiny, a parity of a few bits, but its latency adds up. Prevedel and colleagues reported 145 ± 3 ns per feed-forward step in 2007, with a timing budget that includes a 65 ns electro-optic driver delay and a 5 ns Pockels-cell rise time, and they stored the waiting photons in 30 m and 60 m of fibre (150 ns and 300 ns). At that speed a chain of 100 dependent steps would take 100 × 145 ns = 14.5 μs of pure waiting, during which every unmeasured photon must be held without loss. This is an illustration, not a result from their paper. It explains why designs try to measure all Pauli qubits first and to keep the non-Clifford part short.",
        "Raussendorf, Browne and Briegel’s bound of at most 3T rounds for a circuit of depth T means a depth-10 circuit needs at most 30 rounds on their layout (QuantumAtlas arithmetic). The real number is often much lower, because Clifford layers collapse into one round and only the non-Clifford layers count.",
      ],
    },
    {
      heading: "Experiments: what has been run, and what was only prepared",
      body: [
        "Four-photon experiments in Vienna are still the cleanest demonstrations of computing by measurement. Walther and colleagues (Nature, 2005) made photon pairs by type-II down-conversion in a BBO crystal pumped at 395 nm, built linear, horseshoe and box clusters from a four-qubit state with fidelity 0.63 ± 0.02, and ran single-qubit rotations, a CPhase-type two-qubit operation and Grover’s search over four items. They did not use real-time feed-forward: they made fixed measurements and applied the feed-forward to the readout afterwards, reporting about 90% success for Grover’s search, against 1/4 without the feed-forward. The horseshoe cluster produced an entangled two-qubit output with fidelity 0.84 ± 0.03 and a CHSH value of 2.47 ± 0.08.",
        "Prevedel and colleagues (Nature, 2007) added active feed-forward with electro-optic modulators. With a cluster of fidelity 0.62 ± 0.01 and four-photon events at about 1 Hz, they report a non-Clifford single-qubit rotation with fidelity 0.79 ± 0.07 with feed-forward and 0.45 ± 0.05 without, a two-qubit operation with fidelity 0.79 ± 0.04 against 0.09 ± 0.03, and Grover’s search succeeding 85 ± 3% of the time against 25 ± 2%.",
        "Continuous-variable optics produced far larger resources. Asavanant and colleagues (Science 366, 373, 2019) built a two-dimensional cluster in time with four squeezed-light sources, beam splitters and two delay lines (40 ns time bins, a 200 ns long delay), verifying 6,240 macronodes, or 24,960 temporal modes, which they describe as enough for about 5,000 operation steps on five inputs. Their nullifier variances lie between −4.82 and −5.34 dB against a −4.5 dB bound for inseparability. The experiment verified the state only; the authors state that universal computation would need extra non-Gaussian elements and that fault tolerance would need about 20.5 dB of squeezing, against roughly 5 dB achieved.",
      ],
      table: {
        caption: "Measurement-based experiments and proposals whose papers were opened for this page; all numbers are the authors’ reported values at publication.",
        headers: ["Work", "Platform", "Size", "What was shown", "Key reported numbers"],
        rows: [
          ["Walther et al., Nature 2005", "Polarisation photons, SPDC", "4 qubits", "Gates and Grover’s search, feed-forward applied after the fact", "Cluster fidelity 0.63 ± 0.02; Grover about 90%"],
          ["Prevedel et al., Nature 2007", "Polarisation photons with active switching", "4 qubits", "Real-time feed-forward, gates and Grover’s search", "145 ± 3 ns per step; Grover 85 ± 3% vs 25 ± 2%"],
          ["Asavanant et al., Science 2019", "Continuous-variable squeezed light, time bins", "24,960 temporal modes", "2D cluster state generated and verified; no computation", "Nullifiers −4.82 to −5.34 dB vs −4.5 dB bound"],
          ["Bartolucci et al., Nature Communications 2023", "Linear-optics proposal (simulation only)", "4- and 6-qubit resource states", "Fault-tolerance thresholds for fusion-based computing", "6-ring: 11.98% erasure, 1.07% Pauli error"],
        ],
      },
      after: [
        "Bartolucci and colleagues, writing from PsiQuantum, define a fusion as a projective entangling measurement on several qubits, typically a Bell measurement reading X₁X₂ and Z₁Z₂, applied to small resource states of fixed size. Their thresholds come from Monte Carlo simulations, not hardware. One result shows how encoding helps with failing fusions: with a (2,2) Shor encoding, the 6-ring network tolerates a fusion failure rate of up to 43.2%, which they compare with 14.9% previously reported for a ballistic scheme. The Fusion-Based Quantum Computing dictionary entry and the Photonic Qubits lesson cover the optics.",
      ],
    },
    {
      heading: "Classical simulation and where a quantum advantage can come from",
      body: [
        "The model draws a clean line between easy and hard. If every measurement is a Pauli measurement, the pattern implements a Clifford operation (Theorem 4 of the measurement calculus), and the whole run can be simulated efficiently with the stabilizer formalism. If the resource is one-dimensional and prepared linearly, Nielsen’s review shows that any sequence of measurements can be simulated efficiently, whatever the angles. Quantum power therefore needs both non-Pauli angles and a resource of at least two dimensions.",
        "The branch count alone is not the source of hardness. A pattern with m measured qubits has 2^m branches, 8,192 for m = 13 and about 1.27 × 10³⁰ for m = 100, but a flow guarantees that all of them give the same output after corrections, so the classical controller never tracks branches; it only tracks two parity bits per logical qubit. What is hard to simulate is the joint distribution of outcomes on a large two-dimensional graph state measured at non-Pauli angles, which is as hard as simulating the equivalent circuit. The best classical competitor for any MBQC computation is therefore the best classical simulator of the corresponding circuit, and no advantage is specific to the measurement-based form.",
      ],
    },
    {
      heading: "Open problems and how to read claims about one-way and photonic machines",
      body: [
        "The model is settled; the engineering is not. The open questions in the sources opened here are practical: producing two- and three-dimensional resources with low enough loss and error, performing feed-forward fast enough at scale, and, for continuous-variable clusters, reaching much higher squeezing and adding a non-Gaussian element. On the theory side, the 2007 gflow paper listed an efficient algorithm for finding gflow as open, and compilers that minimise rounds and qubits for a given circuit remain an active topic.",
      ],
      bullets: [
        "A large number of modes or qubits in a cluster is a resource count, not a computation. Ask whether any non-Pauli measurement with feed-forward was performed on it.",
        "Check whether feed-forward ran in real time or was applied to the data afterwards; both appear in the literature, and only the first scales.",
        "Distinguish thresholds from simulations, such as those in the fusion-based paper, from hardware error rates. A threshold says what is needed, not what has been built.",
        "Look for the fidelity of the resource state. The four-photon clusters of 2005 and 2007 had fidelities near 0.63, which limits everything computed on them.",
        "Company statements about photonic or measurement-based roadmaps are claims until a paper reports the measured numbers.",
      ],
    },
  ],
  refs: [
    { title: "Quantum computing via measurements only (published as A one-way quantum computer)", url: "https://arxiv.org/pdf/quant-ph/0010033", publisher: "R. Raussendorf, H. J. Briegel, arXiv:quant-ph/0010033 (2000); Phys. Rev. Lett. 86, 5188 (2001)", note: "Opened 28 December 2026. Read: full text, abstract page and the doi.org page for 10.1103/PhysRevLett.86.5188. Checked: the cluster as the whole resource with single-qubit measurements only; σz measurements to remove qubits, σx to propagate, x–y plane angles for rotations; minimal CNOT on four qubits; rotation on a chain of five; byproduct in {1, σx, σz, σxσz} fixed by two bits updated each measurement; partial temporal ordering; Ising-type preparation and the neutral-atom proposal; PRL received 25 October 2000." },
    { title: "Measurement-based quantum computation on cluster states", url: "https://arxiv.org/pdf/quant-ph/0301052", publisher: "R. Raussendorf, D. E. Browne, H. J. Briegel, Phys. Rev. A 68, 022312 (2003), arXiv:quant-ph/0301052", note: "Opened 28 December 2026. Read: full text in two parts and abstract page. Checked: basis (|0⟩ ± e^(iφ)|1⟩)/√2; 5-qubit rotation with adaptive angles and byproduct σx^(s₂+s₄)σz^(s₁+s₃); 15-qubit CNOT with X and Y measurements only; unit logical depth of Clifford circuits; T ≤ 3T_qln, a general CNOT in one step and a rotation in at most three; operational resources at most the spatial ones; cluster preparation time constant in its size; DOI 10.1103/PhysRevA.68.022312." },
    { title: "Cluster-state quantum computation", url: "https://www.arxiv.org/pdf/quant-ph/0504097", publisher: "M. A. Nielsen, arXiv:quant-ph/0504097 (2005); Reports on Mathematical Physics, DOI 10.1016/S0034-4877(06)80014-5", note: "Opened 28 December 2026. Read: full text and abstract page. Checked: one-bit teleportation as the basic identity; feed-forward of classical results with polynomial classical processing; efficient simulation of cluster computations by circuits; a cluster state cannot be the exact ground state of a natural system; efficient classical simulation of measurements on 1D linearly prepared states." },
    { title: "The Measurement Calculus", url: "https://www.arxiv.org/pdf/0704.1263", publisher: "V. Danos, E. Kashefi, P. Panangaden, Journal of the ACM 54(2) (2007), arXiv:0704.1263 (replacing quant-ph/0412135)", note: "Opened 28 December 2026. Read: full text first 100,000 characters and abstract page. Checked: commands N, E, M^α, X^s, Z^s with basis (|0⟩ ± e^(iα)|1⟩)/√2; J(α) pattern X₂^(s₁)M₁^(−α)E₁₂; 4-qubit CNOT X₄^(s₃)Z₄^(s₂)Z₁^(s₂)M₃^0M₂^0E₁₃E₂₃E₃₄ with inputs {1,2} and outputs {1,4}; 5-qubit general unitary versus 7 with Euler rotations; 14-qubit controlled-U in 7 rounds versus at least 12; standardization theorem and naive O(N⁵) bound; Theorem 4 and Lemma 14 on Clifford patterns." },
    { title: "Determinism in the one-way model", url: "https://arxiv.org/pdf/quant-ph/0506062", publisher: "V. Danos, E. Kashefi, Phys. Rev. A 74, 052310 (2006), arXiv:quant-ph/0506062", note: "Opened 28 December 2026. Read: full text and abstract page. Checked: open graphs (G, I, O); flow conditions F0 to F2; Theorem 1 that flow gives runnable, uniformly and strongly deterministic patterns with X corrections on f(i) and Z corrections on the other neighbours of f(i); depth of a flow as the number of layers; DOI 10.1103/PhysRevA.74.052310." },
    { title: "Generalized flow and determinism in measurement-based quantum computation", url: "https://arxiv.org/pdf/quant-ph/0702212", publisher: "D. E. Browne, E. Kashefi, M. Mhalla, S. Perdrix, New Journal of Physics 9, 250 (2007), arXiv:quant-ph/0702212", note: "Opened 28 December 2026. Read: full text and abstract page. Checked: gflow conditions for X–Y measurements using odd neighbourhoods; Theorems 2 and 3 that gflow is sufficient and necessary for uniform, strong, stepwise determinism; example with flow depth 5 and gflow depth 2; family on 3n vertices with flow depth at least n + 1 and gflow depth 2; efficient gflow finding stated as open; DOI 10.1088/1367-2630/9/8/250." },
    { title: "Experimental one-way quantum computing", url: "https://arxiv.org/pdf/quant-ph/0503126", publisher: "P. Walther et al., Nature (2005), DOI 10.1038/nature03347, arXiv:quant-ph/0503126", note: "Opened 28 December 2026. Read: full text. Checked: type-II SPDC in BBO with a 395 nm pump; linear, horseshoe and box clusters; four-qubit cluster fidelity 0.63 ± 0.02; horseshoe two-qubit output fidelity 0.84 ± 0.03 and CHSH 2.47 ± 0.08; Grover success about 90% with feed-forward applied in the readout and 1/4 without; no real-time feed-forward." },
    { title: "High-speed linear optics quantum computing using active feed-forward", url: "https://arxiv.org/pdf/quant-ph/0701017", publisher: "R. Prevedel, P. Walther, F. Tiefenbacher, P. Böhi, R. Kaltenbaek, T. Jennewein, A. Zeilinger, Nature (2007), DOI 10.1038/nature05346, arXiv:quant-ph/0701017", note: "Opened 28 December 2026. Read: full text and abstract page. Checked: 145 ± 3 ns per feed-forward step, 65 ns driver delay, 5 ns Pockels-cell rise time; fibre delays 30 m (150 ns) and 60 m (300 ns); cluster fidelity 0.62 ± 0.01; four-photon rate about 1 Hz; non-Clifford rotation 0.79 ± 0.07 vs 0.45 ± 0.05; two-qubit operation 0.79 ± 0.04 vs 0.09 ± 0.03; Grover 85 ± 3% vs 25 ± 2%." },
    { title: "Time-Domain Multiplexed 2-Dimensional Cluster State: Universal Quantum Computing Platform", url: "https://arxiv.org/pdf/1903.03918", publisher: "W. Asavanant et al., Science 366, 373 (2019), arXiv:1903.03918", note: "Opened 28 December 2026. Read: full text and abstract page. Checked: 6,240 macronodes equal to 24,960 temporal modes; about 5,000 operation steps on 5 inputs; 40 ns time bins and 200 ns long delay; nullifier variances −4.82 to −5.34 dB against a −4.5 dB bound; squeezing around −5 dB against a quoted −20.5 dB fault-tolerance threshold; non-Gaussian elements needed for universality; state verified, no computation run." },
    { title: "Fusion-based quantum computation", url: "https://www.nature.com/articles/s41467-023-36493-1", publisher: "S. Bartolucci et al., Nature Communications 14, 912 (2023)", note: "Opened 28 December 2026. Read: journal article page. Checked: fusion as a projective entangling measurement, Bell fusion reading X₁X₂ and Z₁Z₂; constant-size resource states (4-star GHZ and 6-ring); 6-ring thresholds 11.98% erasure and 1.07% Pauli error; unboosted and boosted fusion failure 50% and 25%; (2,2) Shor-encoded 6-ring failure threshold 43.2% versus 14.9% previously reported; results from simulation with no hardware demonstration; acknowledgement of PsiQuantum colleagues." },
  ],
};
