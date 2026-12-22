import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const teleportLesson: Lesson = {
  slug: "quantum-teleportation-lesson",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Quantum Teleportation",
  seoTitle: "Quantum Teleportation Explained Step by Step: The Protocol, Worked Numbers, Noisy Pairs, Qiskit Runs and Real Experiments",
  description:
    "A complete lesson on quantum teleportation: what is and is not transferred, the four outcomes with a worked example, a derivation of the classical limit of 2/3, how a noisy pair, noisy gates and wrong bits limit fidelity, a Qiskit run with real feed-forward on an ideal simulator and on a stored device snapshot, and what three published experiments reported.",
  intro: [
    "Quantum teleportation moves an unknown quantum state from one qubit to another, far away, using a shared entangled pair and two ordinary classical bits. No matter or energy travels with the state, the original qubit is left without it, and nothing reaches Bob faster than light. The name suggests science fiction; the protocol is four gates, two measurements and two conditional corrections.",
    "This lesson works through it as a capstone project. We check the algebra on 2,000 random states, derive the classical limit of 2/3, and compute how a noisy pair, noisy gates and wrongly received bits lower the fidelity. Then we run the protocol in Qiskit with real mid-circuit measurement and feed-forward, on an ideal simulator and on a noise model built from a stored IBM calibration snapshot, where the choice of physical qubits matters a great deal.",
    "We end with what three experiments reported: ground to satellite, between superconducting circuits 6 mm apart, and across a three-node network in Delft. You need the entanglement and gates lessons; the networking lesson is a useful companion.",
  ],
  youWillLearn: [
    "What teleportation transfers, what it uses up and what it cannot do.",
    "The protocol and its four outcomes, with the correction for each, checked on random states.",
    "Why Bob’s qubit looks completely random until the classical bits arrive.",
    "Where the classical limit of 2/3 comes from, derived for a measure-and-prepare strategy.",
    "How pair fidelity, gate errors and bit errors each lower the teleported fidelity, with numbers.",
    "How to write teleportation with if_test in Qiskit 2.6 and test it in two bases on a noisy model.",
    "How to read the reported fidelities of real experiments against the formulas in this lesson.",
  ],
  prerequisites: [
    { slug: "entanglement", title: "Entanglement" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "no-cloning-theorem", title: "The No-Cloning Theorem" },
    { slug: "quantum-networking-fundamentals", title: "Quantum Networking Fundamentals" },
  ],
  next: [
    { slug: "project-state-vector-simulator-in-numpy", title: "Project: A State-Vector Simulator in NumPy" },
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
    { slug: "project-bb84-simulation-with-noise", title: "Project: BB84 Simulation with Noise" },
    { slug: "measurement-based-quantum-computing", title: "Measurement-Based Quantum Computing" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "Explanations, worked examples and numbers on this page were written and computed for this site with NumPy 2.5.3: the four outcomes and their corrections, the test on 2,000 random states, the derivation of the 2/3 limit, the Werner-pair and gate-noise tables, the swapping check and the bit-error formula. The Qiskit listings were run on 22 December 2026 with Qiskit 2.6.3, Qiskit Aer 0.18.4 and qiskit-ibm-runtime 0.53.0; the noisy run uses the FakeTorino calibration snapshot shipped with that package, not live device data. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 22 December 2026, and its note says what was checked there. Experimental and hardware figures are the authors’ reported values at the date of their papers.",
  sections: [
    {
      id: "what",
      heading: "What teleportation is, and what it is not",
      blocks: [
        p("Suppose Alice holds a qubit in a state a|0⟩ + b|1⟩ that nobody knows. She wants Bob, far away, to end up with a qubit in the same state. She cannot measure it and phone the result: one measurement returns one bit and destroys the rest, and the no-cloning theorem rules out making copies to measure. Shipping the qubit itself runs into photon loss on long channels."),
        p("Teleportation uses a different resource. If Alice and Bob already share an entangled pair, Alice makes a joint measurement on her unknown qubit and her half of the pair and sends the two-bit result to Bob, who uses it to correct his half. The abstract of the 1993 paper by Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters frames it the same way: the unknown state is carried partly by a classical channel and partly by previously shared EPR correlations, Alice’s joint measurement destroys the original, and Bob rebuilds an exact replica."),
        ul(
          "What moves: the quantum state, meaning the information in the amplitudes a and b.",
          "What does not move: the qubit itself, any matter, or any energy carrying the state.",
          "What it consumes: one shared Bell pair, which is used up, and two classical bits.",
          "What it destroys: the state at Alice’s end. Her measurement leaves her two qubits in a random basis state, consistent with no-cloning."
        ),
        callout("Teleportation is not faster-than-light communication", "Bob cannot use his qubit until the two classical bits arrive, and those travel no faster than light. Until then, as computed below, his qubit is exactly I/2, a fair coin, whatever Alice sent."),
      ],
    },
    {
      id: "protocol",
      heading: "The protocol, step by step",
      blocks: [
        diagram("teleport-circuit", "The teleportation circuit. Qubit 0 holds the state to send. Qubits 1 and 2 become the shared pair through H and CNOT. Alice applies CNOT and H, measures qubits 0 and 1, and the dashed classical lines carry her two bits to the X and Z corrections on qubit 2."),
        ol(
          "Alice and Bob share the Bell pair (|00⟩ + |11⟩)/√2 on qubits 1 and 2, made by H on qubit 1 and a CNOT from qubit 1 to qubit 2. In a network it is made in advance.",
          "Alice applies a CNOT from qubit 0 to qubit 1, then a Hadamard on qubit 0. Together with the following measurement, these two gates measure qubits 0 and 1 in the Bell basis.",
          "Alice measures qubits 0 and 1 and gets two bits, m0 and m1.",
          "She sends m0 and m1 to Bob over any classical channel.",
          "Bob applies X to qubit 2 if m1 = 1, then Z if m0 = 1. His qubit is now in the original state."
        ),
        h3("The four outcomes"),
        p("The three-qubit state regroups into four terms, each pairing one Bell state of qubits 0 and 1 with a state of qubit 2 that differs from the original by at most a Pauli gate. Alice’s CNOT and H map each Bell state to one two-bit string."),
        table(
          ["Alice’s Bell outcome", "Bits (m0, m1)", "Bob’s qubit before correction", "Correction"],
          [
            ["Φ⁺ = (|00⟩ + |11⟩)/√2", "(0, 0)", "a|0⟩ + b|1⟩", "None"],
            ["Ψ⁺ = (|01⟩ + |10⟩)/√2", "(0, 1)", "b|0⟩ + a|1⟩", "X"],
            ["Φ⁻ = (|00⟩ − |11⟩)/√2", "(1, 0)", "a|0⟩ − b|1⟩", "Z"],
            ["Ψ⁻ = (|01⟩ − |10⟩)/√2", "(1, 1)", "−b|0⟩ + a|1⟩", "X, then Z"],
          ],
          "The four outcomes, each with probability 1/4. Bob’s states were computed by simulating the circuit in NumPy for a = 0.28, b = 0.96i and for 2,000 random states."
        ),
        p("Every one of Bob’s four possible states is the original with at most a bit flip and a sign flip. Those are exactly what X and Z undo, and Alice’s two bits tell Bob which case he is in. The order of the two corrections matters only up to a global phase: for the outcome (1, 1), X then Z turns −b|0⟩ + a|1⟩ into a|0⟩ + b|1⟩, while Z then X gives −(a|0⟩ + b|1⟩), the same physical state."),
      ],
    },
    {
      id: "algebra",
      heading: "The algebra, written out",
      blocks: [
        p("Let |ψ⟩ = a|0⟩ + b|1⟩ be Alice’s qubit (qubit 0) and let qubits 1 and 2 hold |Φ⁺⟩. Expanding the product and collecting terms by the Bell states of qubits 0 and 1 gives the central identity."),
        math([
          "|ψ⟩₀ ⊗ |Φ⁺⟩₁₂  =  ½ [ |Φ⁺⟩₀₁ (a|0⟩ + b|1⟩)₂",
          "                    + |Φ⁻⟩₀₁ (a|0⟩ − b|1⟩)₂",
          "                    + |Ψ⁺⟩₀₁ (b|0⟩ + a|1⟩)₂",
          "                    + |Ψ⁻⟩₀₁ (−b|0⟩ + a|1⟩)₂ ]",
        ], "The teleportation identity. The two sides were checked to be equal as 8-component vectors in NumPy for a = 0.28, b = 0.96i."),
        p("To see where it comes from, write |ψ⟩|Φ⁺⟩ = (1/√2)(a|000⟩ + a|011⟩ + b|100⟩ + b|111⟩), with qubits in the order 0, 1, 2. Then substitute |00⟩ = (Φ⁺ + Φ⁻)/√2, |11⟩ = (Φ⁺ − Φ⁻)/√2, |01⟩ = (Ψ⁺ + Ψ⁻)/√2 and |10⟩ = (Ψ⁺ − Ψ⁻)/√2 for the first two qubits. The term a|00⟩|0⟩ contributes a/2 to both Φ⁺|0⟩ and Φ⁻|0⟩; the term b|11⟩|1⟩ contributes b/2 to Φ⁺|1⟩ and −b/2 to Φ⁻|1⟩. Collecting all four terms this way gives the identity line by line."),
        p("The factor ½ gives each outcome probability (½)² × 1 = ¼, because each of Bob’s states has norm 1. The probabilities do not depend on a or b, so Alice’s bits alone say nothing about the state. That is the algebraic reason her two bits can travel over a public channel without revealing a and b."),
      ],
    },
    {
      id: "check",
      heading: "A worked example and a stress test",
      blocks: [
        example(
          "Teleporting the state 0.28|0⟩ + 0.96i|1⟩",
          "The amplitudes satisfy 0.28² + 0.96² = 0.0784 + 0.9216 = 1, so the state is valid. Alice does not know them; we do, so we can check the result.",
          "Simulating the circuit gives probability 0.25 for each of the four outcomes.",
          "Outcome (0, 0): Bob holds (0.28, 0.96i). It is already correct.",
          "Outcome (0, 1): Bob holds (0.96i, 0.28). X swaps the amplitudes to (0.28, 0.96i).",
          "Outcome (1, 0): Bob holds (0.28, −0.96i). Z flips the sign of the second amplitude: (0.28, 0.96i).",
          "Outcome (1, 1): Bob holds (−0.96i, 0.28). X gives (0.28, −0.96i), then Z gives (0.28, 0.96i).",
          "In all four cases Bob ends with (0.28, 0.96i), the original state, with fidelity 1."
        ),
        example(
          "A stress test on random states",
          "To rule out a lucky choice of state, I drew 2,000 random qubit states (complex Gaussian amplitudes, normalised, NumPy seed 2026). For each, I took all four outcomes, applied the matching corrections and computed the fidelity |⟨ψ|ψ_Bob⟩|² with the original.",
          "That is 8,000 checks. The smallest fidelity was 0.9999999999999993 and the largest 1.0000000000000009, which is 1 to machine precision.",
          "The protocol is exact for every state, which is what lets it transfer a state nobody knows."
        ),
        h3("Why Bob learns nothing without the bits"),
        example(
          "Bob’s qubit before the message arrives",
          "Before the bits arrive, Bob does not know which of the four cases he is in. His description is the average of the four uncorrected states, each with weight 1/4: ρ = ¼ Σ |φ_k⟩⟨φ_k|.",
          "The off-diagonal terms cancel in pairs. For example the (0, 0) and (1, 0) states contribute ab* and −ab* to the top-right entry, and the (0, 1) and (1, 1) states contribute ba* and −ba*. The diagonal entries are ¼(2|a|² + 2|b|²) = ½.",
          "For (0.28, 0.96i) the computed matrix is [[0.5, 0], [0, 0.5]] = I/2, the state of a fair coin. The same holds for every input, since the cancellation never used the values of a and b.",
          "No measurement Bob makes on I/2 can tell him anything about a and b. The information arrives only with the two bits, and so no faster than light."
        ),
        circuit({
          title: "Teleportation with deferred measurement",
          n: 3,
          cols: [[g.RY(0, Math.PI / 3)], [g.H(1)], [g.CX(1, 2)], [g.CX(0, 1)], [g.H(0)], [g.CX(1, 2)], [g.CZ(0, 2)]],
          measure: [2],
          shots: 1024,
          predict: "Qubit 0 holds RY(π/3)|0⟩, with P(1) = sin²(π/6) = 0.25. Qubits 1 and 2 become a Bell pair, Alice applies CNOT and H, and Bob’s corrections are a CNOT from qubit 1 and a CZ from qubit 0. Only qubit 2 is read. What is P(1)?",
          explain: "P(1) on qubit 2 is 0.25 (exact value from a NumPy simulation of the same gates), matching the original state of qubit 0. This widget cannot measure mid-circuit, so the corrections are controlled gates with the measurement moved to the end, which gives Bob the same statistics. Counts scatter by about ±0.014 for 1,024 shots. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The same circuit without Bob’s corrections",
          n: 3,
          cols: [[g.RY(0, Math.PI / 3)], [g.H(1)], [g.CX(1, 2)], [g.CX(0, 1)], [g.H(0)]],
          measure: [2],
          shots: 1024,
          predict: "Remove the final CNOT and CZ, so Bob never uses Alice’s bits. What does qubit 2 give now?",
          explain: "P(1) is 0.5 (exact value from NumPy), whatever angle you put on qubit 0. Without the corrections Bob holds I/2, the fair coin computed above. Change the RY angle on qubit 0 to 0 or π: the answer stays 0.5. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "classical",
      heading: "The classical limit of 2/3, derived",
      blocks: [
        p("Every experiment compares its fidelity with 2/3, the best average fidelity reachable without entanglement for a pure input drawn uniformly from the Bloch sphere. The measure-and-prepare part is short to derive."),
        example(
          "Measure along one axis, prepare the matching state",
          "Without entanglement, Alice can only measure her qubit and send the result. Suppose she measures along the z-axis and Bob prepares |0⟩ for outcome 0 and |1⟩ for outcome 1.",
          "A state with Bloch vector n gives outcome 0 with probability (1 + n_z)/2, and Bob’s |0⟩ then has fidelity (1 + n_z)/2 with it. Outcome 1 has probability (1 − n_z)/2 and fidelity (1 − n_z)/2.",
          "The average fidelity for this input is [(1 + n_z)² + (1 − n_z)²]/4 = (1 + n_z²)/2. For n_z = 1 it is 1, for n_z = 0.6 it is 0.68, and on the equator (n_z = 0) it is 0.5. An explicit NumPy check for n_z = 0.6 gave 0.68.",
          "Averaged over the sphere, ⟨n_z²⟩ = 1/3 by symmetry, since the three squared components always sum to 1. So the average fidelity is (1 + 1/3)/2 = 2/3. A Monte Carlo average over 200,000 random directions gave 0.6669.",
        ),
        p("The derivation shows that this simple strategy reaches 2/3. That nothing cleverer without entanglement can beat it is a separate result. Horodecki, Horodecki and Horodecki state it in general form in their paper on the general teleportation channel: the best fidelity of teleportation via a classical channel is 2/(d + 1), which is 2/3 for a qubit (d = 2). They support it by noting that a shared state with fully entangled fraction above 1/d must be entangled."),
        p("The same paper gives the formula that connects pair quality to teleportation quality. With F the fully entangled fraction of the shared state (its best overlap with a maximally entangled state), the optimal teleportation fidelity is f = (Fd + 1)/(d + 1), their equation (30). For qubits that is f = (2F + 1)/3. Put F = 1/2 and you get exactly 2/3: a pair whose best overlap with a Bell state is only 1/2 does no better than measuring and sending."),
        table(
          ["Strategy", "Average fidelity over random inputs", "Uses entanglement?"],
          [
            ["Bob guesses with no message", "1/2", "No"],
            ["Measure along one axis and send the bit", "2/3", "No"],
            ["Best classical strategy (Horodecki et al.)", "2/(d + 1) = 2/3", "No"],
            ["Teleportation, pair of fully entangled fraction F", "(2F + 1)/3", "Yes"],
            ["Teleportation, perfect Bell pair", "1", "Yes"],
          ],
          "Benchmarks for sending an unknown qubit. The first two rows are computed here; the last three follow from the Horodecki formulas with d = 2. Guessing gives 1/2 because the average of |⟨φ|ψ⟩|² over random ψ is 1/2 for any fixed φ (a NumPy average over 200,000 random states gave 0.5002)."
        ),
      ],
    },
    {
      id: "resources",
      heading: "The accounting: pairs, bits and qubits",
      blocks: [
        p("Teleporting one qubit costs one Bell pair and two classical bits. Teleporting n qubits costs n pairs and 2n bits. If the qubits are entangled with each other or with something else, that entanglement is carried along too, which the swapping section uses."),
        table(
          ["Protocol", "What Alice sends", "What is delivered", "Consumes"],
          [
            ["Teleportation", "2 classical bits", "1 qubit of quantum state", "1 Bell pair"],
            ["Superdense coding", "1 qubit", "2 classical bits", "1 Bell pair"],
          ],
          "Teleportation and superdense coding trade the same resources in opposite directions."
        ),
        circuit({
          title: "Superdense coding: two bits through one qubit",
          n: 2,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.X(0)], [g.Z(0)], [g.CX(0, 1)], [g.H(0)]],
          shots: 1024,
          predict: "H and CNOT make a Bell pair on qubits 0 and 1. Alice encodes a two-bit message by applying X and then Z to her qubit 0, and sends that one qubit to Bob, who decodes with CNOT then H. Results show q0 as the rightmost bit. What does Bob read?",
          explain: "Bob reads 11 in every shot (probability 1 in a NumPy simulation of the same gates). I, X, Z and X-then-Z give four orthogonal Bell states, which Bob’s CNOT and H map to four strings; remove the Z to see 01. QuantumAtlas simulation.",
        }),
        p("The pair is the expensive part. The abstract of the satellite paper by Ren and colleagues says that earlier teleportation between distant places had been limited to distances of the order of 100 km by photon loss in optical fibres or ground-level free-space links. Teleportation does not remove that loss. It moves it into the distribution of pairs, which can be retried until one is known to have arrived, before the unknown state is risked."),
      ],
    },
    {
      id: "noise",
      heading: "What if the shared pair is imperfect?",
      blocks: [
        p("Real pairs are noisy. A standard model is the Werner state: with probability w the pair is the Bell state Φ⁺, and with probability 1 − w it is the completely mixed two-qubit state I/4. Its overlap with Φ⁺ is F = w + (1 − w)/4 = (1 + 3w)/4, so w = (4F − 1)/3."),
        p("I teleported with a Werner pair in a NumPy density-matrix simulation. For each pair quality I sent the six states ±X, ±Y, ±Z (the poles of the three Bloch axes), applied the usual corrections and averaged the fidelity. For any qubit channel the six-state average equals the average over the whole sphere; a Monte Carlo check over 20,000 random inputs agreed to within 0.002. The results fall exactly on the Horodecki line (2F + 1)/3."),
        diagram("teleport-fidelity", "Average teleportation fidelity against pair fidelity F: the straight line (2F + 1)/3 runs from 0.5 at F = 0.25 to 1 at F = 1 and crosses the dashed classical limit of 2/3 at F = 1/2."),
        table(
          ["Pair fidelity F", "Werner weight w", "Average teleported fidelity", "Above 2/3?"],
          [
            ["1.00", "1.000", "1.0000", "Yes"],
            ["0.90", "0.867", "0.9333", "Yes"],
            ["0.80", "0.733", "0.8667", "Yes"],
            ["0.75", "0.667", "0.8333", "Yes"],
            ["0.50", "0.333", "0.6667", "No: exactly equal"],
            ["0.25", "0.000", "0.5000", "No"],
          ],
          "Teleportation through a Werner pair, six-state average from a NumPy density-matrix simulation. Every row matches (2F + 1)/3 to four decimal places."
        ),
        p("At F = 1/2 (w = 1/3) a Werner state stops being entangled (its partial transpose has smallest eigenvalue (1 − 3w)/4, which reaches 0 there), and teleportation is no better than measure-and-prepare. The line is gentle: F = 0.90 still gives 0.933. Run backwards, it gives a design rule: an average fidelity of 0.9 needs F = (3 × 0.9 − 1)/2 = 0.85 from the pair, before any other error."),
      ],
    },
    {
      id: "half",
      heading: "Teleporting half of an entangled pair",
      blocks: [
        p("The state Alice teleports may itself be entangled with something else. This case shows that teleportation moves not only a single state but all of its correlations."),
        example(
          "Teleportation of entanglement, checked in NumPy",
          "Charlie holds qubit 3, in a Bell pair with Alice’s qubit 0. Alice shares a second Bell pair (qubits 1 and 2) with Bob, who holds qubit 2. She teleports qubit 0 to Bob with the usual circuit.",
          "In a four-qubit state-vector simulation, each of Alice’s four outcomes had probability 0.25. After Bob’s correction, Charlie’s and Bob’s qubits gave ⟨ZZ⟩ = 1 and ⟨XX⟩ = 1 for every outcome, the correlations of Φ⁺.",
          "Charlie and Bob are now entangled although they never interacted. This is entanglement swapping, the step a repeater chain repeats: each middle node makes one Bell measurement and sends two bits."
        ),
        circuit({
          title: "Entanglement swapping with deferred corrections",
          n: 4,
          cols: [[g.H(0), g.H(2)], [g.CX(0, 1), g.CX(2, 3)], [g.CX(1, 2)], [g.H(1)], [g.CX(2, 3)], [g.CZ(1, 3)]],
          measure: [0, 3],
          shots: 1024,
          predict: "Qubits 0–1 and 2–3 start as two Bell pairs. The middle node holds qubits 1 and 2 and makes a Bell measurement on them (CNOT, H), with the corrections on qubit 3 applied as controlled gates. Only the outer qubits 0 and 3, which never touched, are read. Results show q0 as the rightmost bit. What strings appear?",
          explain: "Only 00 and 11 appear, each with probability 0.5 (exact values from NumPy), so the outer qubits are perfectly correlated. Adding H on qubits 0 and 3 still gives only 00 and 11 (X-basis correlation), so the outer pair is Φ⁺. Without the last two gates all four strings appear at 0.25. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "bits",
      heading: "When the classical bits go wrong",
      blocks: [
        p("The classical channel is usually assumed perfect. If a bit is flipped in transit, or misread at Alice’s detector, Bob applies the wrong correction and his qubit is left with an uncorrected Pauli error. The damage can be calculated exactly."),
        example(
          "The cost of a wrong correction",
          "Take the six test states ±X, ±Y, ±Z. An uncorrected Z leaves |0⟩ and |1⟩ alone (fidelity 1) and maps the four equator states to their opposites (fidelity 0). The average is 2/6 = 1/3. The same holds for an uncorrected X or Y; all three gave 1/3 in NumPy.",
          "If each bit is wrong independently with probability q, both are right with probability (1 − q)², giving fidelity 1. Otherwise the average is 1/3. So the overall average is (1 − q)² + [1 − (1 − q)²]/3.",
          "For q = 0.1% this is 0.9987. For q = 1% it is 0.9867. For q = 5% it is 0.935.",
          "Transit errors on ordinary channels are small. Misreading at Alice’s detector is the readout error of a real device, and the Qiskit run below shows it can dominate."
        ),
      ],
    },
    {
      id: "code",
      heading: "Teleportation in code, with real feed-forward",
      blocks: [
        p("The state-vector simulator project builds a general NumPy simulator with mid-circuit measurement and uses teleportation as one of its test cases, so its code is not repeated here. For this lesson a smaller check is enough: build the three-qubit state vector, apply H and CNOT for the pair and CNOT and H for Alice, then read off Bob’s two amplitudes for each of the four (m0, m1) branches. That is how the worked example and the stress test above were computed. One experiment with that script is worth doing yourself."),
        example(
          "What removing the corrections does",
          "Skip Bob’s corrections and compute each branch’s fidelity with the input 0.28|0⟩ + 0.96i|1⟩. Outcome (0, 0) still gives fidelity 1, because Bob’s state was already right.",
          "Outcome (1, 0) leaves Bob with (0.28, −0.96i). The overlap with the input is 0.28² − 0.96² = 0.0784 − 0.9216 = −0.8432, so the fidelity is 0.8432² = 0.711.",
          "Outcome (1, 1) leaves (−0.96i, 0.28), with fidelity 0.289, and outcome (0, 1) leaves (0.96i, 0.28), with fidelity 0 for this particular input.",
          "Averaged with weight 1/4 each, (1 + 0 + 0.711 + 0.289)/4 = 0.5, the guessing value. The corrections carry exactly the information the uncorrected qubit lacks."
        ),
        h3("Qiskit with real mid-circuit measurement"),
        p("In Qiskit 2.x, classically controlled gates are written with if_test blocks. The Qiskit 2.0 release notes state that c_if and condition_bits were removed from Instruction and Gate, after being deprecated in 1.3.0, in favour of the IfElseOp class, and show the migration to with ... if_test(...). The IBM Quantum guide on classical feedforward and control flow gives the single-bit form with circuit.if_test((c0, 1)), which is what the listing uses. Each measured bit has its own one-bit register, so each condition reads one bit."),
        math([
          "from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister, transpile",
          "from qiskit_aer import AerSimulator",
          "",
          "def teleport(basis):",
          "    q = QuantumRegister(3, \"q\")",
          "    m0, m1, out = ClassicalRegister(1, \"m0\"), ClassicalRegister(1, \"m1\"), ClassicalRegister(1, \"bob\")",
          "    qc = QuantumCircuit(q, m0, m1, out)",
          "    qc.ry(1.0, 0)                      # state to send",
          "    qc.h(1); qc.cx(1, 2)               # Bell pair on qubits 1 and 2",
          "    qc.cx(0, 1); qc.h(0)               # Alice's Bell-basis rotation",
          "    qc.measure(0, m0[0]); qc.measure(1, m1[0])",
          "    with qc.if_test((m1, 1)):",
          "        qc.x(2)",
          "    with qc.if_test((m0, 1)):",
          "        qc.z(2)",
          "    if basis == \"X\":",
          "        qc.h(2)                        # read Bob's qubit in the X basis",
          "    qc.measure(2, out[0])",
          "    return qc",
          "",
          "if __name__ == \"__main__\":",
          "    sim = AerSimulator(seed_simulator=7)",
          "    for basis in (\"Z\", \"X\"):",
          "        counts = sim.run(transpile(teleport(basis), sim), shots=10000).result().get_counts()",
          "        ones = sum(v for k, v in counts.items() if k.split()[0] == \"1\")   # first field = bob",
          "        print(basis, \"P(Bob reads 1) =\", ones / 10000)",
        ], "tele_aer.py. Run on 22 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4, seed_simulator=7, 10,000 shots. Output: Z P(Bob reads 1) = 0.2306, then X P(Bob reads 1) = 0.0798."),
        p("Check the output against theory. RY(1.0)|0⟩ has P(1) = sin²(0.5) = 0.2298 in the Z basis, and its Bloch vector has x-component sin(1.0) = 0.8415, so in the X basis P(1) = (1 − 0.8415)/2 = 0.0793. With 10,000 shots the binomial standard deviations are 0.0042 and 0.0027, and the results 0.2306 and 0.0798 sit well within them. Counts keys list the registers last-added first, so the first space-separated field is Bob’s bit; getting that wrong is the most common reason such a check fails."),
        callout("Test the phase, not only the populations", "A Z-basis measurement only checks |a|² and |b|². A circuit with a missing or misplaced Z correction gives the right Z-basis numbers and the wrong X-basis numbers. That is why the listing reads Bob’s qubit in both bases; for a state with a y-component you would add a third basis."),
      ],
    },
    {
      id: "device",
      heading: "The same circuit on a stored device snapshot",
      blocks: [
        p("qiskit-ibm-runtime ships fake backends that carry a stored snapshot of a real device’s calibration. FakeTorino in version 0.53.0 is a 133-qubit model whose properties report a last update of 26 February 2025. AerSimulator.from_backend builds a noise model from it; inspecting that model shows noise attached to the cz, sx, x, id, reset and measure instructions plus per-qubit readout errors, while rz is treated as noiseless. None of this is live data, and nothing here ran on hardware."),
        math([
          "from qiskit import transpile",
          "from qiskit_aer import AerSimulator",
          "from qiskit_ibm_runtime.fake_provider import FakeTorino",
          "from tele_aer import teleport                    # circuit from the first listing",
          "",
          "backend = FakeTorino()                           # stored calibration snapshot",
          "sim = AerSimulator.from_backend(backend, seed_simulator=7)",
          "ro = lambda q: backend.target[\"measure\"][(q,)].error",
          "for layout in ([0, 1, 2], [30, 29, 28]):        # [Alice's input, Alice's half, Bob]",
          "    print(\"layout\", layout, \"readout errors\", [round(ro(q), 3) for q in layout])",
          "    for basis in (\"Z\", \"X\"):",
          "        tqc = transpile(teleport(basis), sim, initial_layout=layout,",
          "                        optimization_level=1, seed_transpiler=7)",
          "        counts = sim.run(tqc, shots=10000).result().get_counts()",
          "        ones = sum(v for k, v in counts.items() if k.split()[0] == \"1\")",
          "        print(\"  \", basis, \"P(Bob reads 1) =\", ones / 10000)",
        ], "tele_noisy.py. Run on 22 December 2026 with Qiskit 2.6.3, Qiskit Aer 0.18.4 and qiskit-ibm-runtime 0.53.0 (FakeTorino stored snapshot), seeds 7, 10,000 shots per basis."),
        table(
          ["Physical qubits (input, Alice’s half, Bob)", "Readout errors in the snapshot", "P(Bob reads 1), Z basis (ideal 0.2298)", "P(Bob reads 1), X basis (ideal 0.0793)"],
          [
            ["0, 1, 2", "0.167, 0.023, 0.048", "0.2692", "0.2515"],
            ["30, 29, 28", "0.005, 0.012, 0.006", "0.2465", "0.0968"],
          ],
          "Output of tele_noisy.py. Both layouts are chains of coupled qubits; the second was picked by searching the snapshot for the chain with the smallest summed readout error."
        ),
        example(
          "Explaining the first layout with the bit-error arithmetic",
          "The X-basis result is wrecked: 0.2515 instead of 0.0793. In the X basis only the m0 bit matters, because a wrong Z correction flips Bob’s X-basis outcome while a wrong X correction does not. In the snapshot, qubit 0, which produces m0, has a readout error of 0.167.",
          "If m0 is misread with probability e, the X-basis probability becomes P + e(1 − 2P) = 0.0793 + 0.167 × 0.8414 = 0.2196. Bob’s own readout error of 0.048 then adds 0.048 × (1 − 2 × 0.2196) = 0.0269, giving 0.2465.",
          "In the Z basis only m1 matters. With e = 0.023 and then Bob’s 0.048: 0.2298 → 0.2422 → 0.2670.",
          "These predictions, 0.2465 and 0.2670, are close to the simulated 0.2515 and 0.2692; gate and measurement noise in the model make up the rest. Readout, not entanglement, is the main culprit.",
          "Assuming y = 0 for Bob’s Bloch vector (true for the ideal state), x = 1 − 2 × 0.2515 = 0.497 and z = 1 − 2 × 0.2692 = 0.4616 give a fidelity estimate (1 + 0.8415x + 0.5403z)/2 = 0.834. The second layout gives 0.976."
        ),
        p("The lesson for real runs is concrete: on this snapshot, moving the same circuit to three better-measured qubits cut the X-basis error about tenfold, from 0.172 to 0.018. Reading the calibration data before choosing a layout is part of the experiment; the calibration-data lesson shows where those numbers live."),
      ],
    },
    {
      id: "noise-on-circuit",
      heading: "How gate noise degrades the teleported state",
      blocks: [
        p("Readout is one error source; gates are another. To isolate the gates I simulated the deferred-measurement circuit from the first widget as a NumPy density matrix: RY(π/3) to prepare the state, H and CNOT for the pair, CNOT and H for Alice, then CNOT and CZ as Bob’s corrections. After every one-qubit gate a depolarising channel with probability p applies X, Y or Z (each with probability p/3); after every two-qubit gate a two-qubit depolarising channel with probability p applies one of the 15 non-identity two-qubit Paulis. This is a generic model chosen for illustration, not a model of any device."),
        table(
          ["Gate error p", "Fidelity for RY(π/3)|0⟩, all 7 gates noisy", "P(Bob reads 1), ideal 0.25", "Six-state average, 6 protocol gates noisy"],
          [
            ["0", "1.0000", "0.2500", "1.0000"],
            ["0.001", "0.9962", "0.2514", "0.9970"],
            ["0.005", "0.9813", "0.2569", "0.9851"],
            ["0.01", "0.9632", "0.2637", "0.9705"],
            ["0.02", "0.9288", "0.2768", "0.9426"],
            ["0.05", "0.8386", "0.3126", "0.8671"],
            ["0.10", "0.7245", "0.3620", "0.7656"],
          ],
          "Teleportation through noisy gates, NumPy density-matrix simulation. The last column sends the six states ±X, ±Y, ±Z with noise only on the six protocol gates, so it can be compared with the 2/3 limit."
        ),
        p("For small p the fidelity for the single state falls by 3.80 times p (computed at p = 10⁻⁵), so each gate contributes on average a little over half its error rate. The six-state average stays above 2/3 until p ≈ 0.168, found by bisection. It ignores readout and idle time, which the device section showed can matter more. The drift of P(1) towards 0.5 in the middle column is a quick sign of depolarising noise rather than a wrong correction."),
        callout("Where the error comes from", "Four of the seven gates act on two qubits: the CNOT that makes the pair, Alice’s CNOT, and both of Bob’s corrections, which are controlled gates in the deferred form. With real feed-forward Bob’s corrections become conditional one-qubit gates, but the circuit must wait for two measurements, which brings readout errors and waiting time into play instead."),
      ],
    },
    {
      id: "experiments",
      heading: "What experiments reported",
      blocks: [
        example(
          "Ground-to-satellite teleportation (Ren and colleagues, 2017)",
          "The full text on arXiv describes teleportation of single-photon qubits from a ground station at Ngari, Tibet, at 5,100 m altitude, up to the Micius satellite in an orbit of about 500 km, over distances of about 500 to 1,400 km.",
          "The uplink channel loss was reported as 41 to 52 dB. In plain transmission terms that is 10⁻⁴·¹ ≈ 7.9 × 10⁻⁵ down to 10⁻⁵·² ≈ 6.3 × 10⁻⁶ of the photons arriving.",
          "Six input states in mutually unbiased bases gave an average fidelity of 0.80 ± 0.01, from 911 four-photon counts collected over 32 orbits. A binomial estimate for 911 counts at 0.80 gives √(0.8 × 0.2/911) = 0.013, the same size as the quoted uncertainty.",
          "Against the classical limit: (0.80 − 0.667)/0.01 ≈ 13 standard deviations above 2/3.",
          "The full text describes a Bell-state analyser that distinguishes two of the four Bell states, and the phase correction was applied in data post-processing rather than by real-time feed-forward: a post-selected demonstration, not deterministic teleportation."
        ),
        example(
          "Teleportation between superconducting circuits (Steffen and colleagues, 2013)",
          "The arXiv full text reports teleportation between superconducting circuits over a distance of 6 mm, at a rate of 40 × 10³ events per second.",
          "Using a measurement that distinguished all four Bell outcomes in one shot, the reported output-state fidelity was 72.5 ± 2.6% and the process fidelity 58.8 ± 2.4%, against classical limits of 2/3 and 1/2.",
          "The Horodecki relation with the process fidelity in place of F gives (2 × 0.588 + 1)/3 = 0.7253, matching the reported 72.5%. For the post-selected modes the same formula gives 0.797 and 0.799 against reported 82.4% and 80.7%, within about 1.2 and 0.4 of their quoted uncertainties.",
          "The arXiv version leaves feed-forward to next-generation experiments, so Bob’s corrections were not applied in real time."
        ),
        example(
          "Teleportation between non-neighbouring network nodes (Hermans and colleagues, 2022)",
          "The full text describes three nodes, Alice, Bob and Charlie, each built around a nitrogen-vacancy centre in diamond, with a carbon-13 nuclear spin as memory on Bob and Charlie. Alice and Charlie are not directly linked: Bob swaps entanglement to create the Alice–Charlie pair, then Charlie’s state is teleported to Alice.",
          "The reported average fidelity over the six cardinal states was 0.702 ± 0.011, which the authors say exceeds 2/3 by more than three standard deviations; (0.702 − 0.667)/0.011 = 3.2.",
          "The estimated fidelity of the Alice–Charlie pair before teleportation was 0.61. The Werner line would predict (2 × 0.61 + 1)/3 = 0.740; the measured 0.702 is lower, a reminder that gates, readout and memory decoherence add their own errors.",
          "The reported rate was one teleportation per 117 s, about 31 per hour, including overheads. An unconditional variant reached 0.688 ± 0.010 at one per 100 s."
        ),
        table(
          ["Experiment", "Platform", "Reported fidelity", "Rate or count", "Bob’s correction"],
          [
            ["Ren et al. 2017", "Photons, ground to satellite", "0.80 ± 0.01", "911 counts in 32 orbits", "Phase applied in post-processing"],
            ["Steffen et al. 2013", "Superconducting circuits, 6 mm", "0.725 ± 0.026", "40 × 10³ per second", "Not real time (arXiv version)"],
            ["Hermans et al. 2022", "NV centres, three nodes", "0.702 ± 0.011", "1 per 117 s", "Teleporter stored in a memory qubit"],
          ],
          "Reported values from the three papers’ full texts on arXiv. All three exceed 2/3; none reaches 0.9."
        ),
      ],
    },
    {
      id: "rates",
      heading: "What limits the rate and the reach",
      blocks: [
        example(
          "The Bell measurement with linear optics",
          "Calsamiglia and Lütkenhaus showed that with linear optical elements and auxiliary modes in the vacuum state, four equiprobable Bell states cannot be discriminated unambiguously with probability above 50%.",
          "The satellite experiment’s analyser distinguishes two of the four Bell states, which sits at that bound. If the analyser succeeds half the time, the rate of usable teleportations halves too.",
          "The bound covers that restricted class only, as their abstract notes."
        ),
        example(
          "How long must the pair survive?",
          "Light in vacuum travels at exactly 299,792,458 m/s by definition. Over 1,400 km the bits need at least 1.4 × 10⁶ / 299,792,458 = 4.67 ms; over 500 km, 1.67 ms; across 1 km, 3.34 µs.",
          "Bob’s half must keep its state for at least that long, plus the time to measure and process. In the Delft experiment the teleporter was held in a nuclear-spin memory qubit for exactly this reason.",
          "On a single chip the wait is set by measurement and classical logic instead: the FakeTorino snapshot lists every measurement at 1.56 µs and most CZ gates at 68 ns (a few at 88 or 108 ns)."
        ),
        p("Teleportation does not beat loss; it reorganises it. Pairs can be attempted many times, each success announced before the state is used, so loss costs time rather than the state. The pair-generation rate is therefore the number to watch."),
      ],
    },
    {
      id: "uses",
      heading: "Where teleportation is used",
      blocks: [
        ul(
          "Quantum networks. Teleportation moves a qubit between nodes using stored entanglement, so the fragile state never crosses the lossy link. The Delft experiment above is a small example, with swapping supplying the pair between nodes that are not directly linked.",
          "Gates by teleportation. Gottesman and Chuang showed that teleporting qubits through suitable entangled states produces quantum gates, that a quantum computer could in principle be built from single-qubit operations, Bell measurements and GHZ states, and that this gives straightforward constructions for many fault-tolerant gates. The magic-states lesson develops this direction.",
          "Measurement and feed-forward. The pattern of this lesson, measure some qubits and correct others according to the outcomes, is the subject of the measurement-based computing lesson."
        ),
      ],
    },
    {
      id: "test-teleport",
      heading: "How to test a teleportation circuit properly",
      blocks: [
        p("A single run proves little, because a wrong circuit can return a plausible number. Test several inputs in several bases against predictions."),
        ol(
          "Pick at least three inputs with known statistics, for example |0⟩ (P(1) = 0), |1⟩ (P(1) = 1) and RY(π/3)|0⟩ (P(1) = 0.25). A circuit that always returns 0 passes the first and fails the others.",
          "Use enough shots. For P(1) = 0.25 and 1,024 shots the standard deviation is √(0.25 × 0.75/1,024) ≈ 0.0135, so a result between about 0.22 and 0.28 is normal.",
          "Measure in a second basis. Add H on Bob’s qubit before measuring; for RY(π/3)|0⟩ the ideal X-basis P(1) is (1 − sin(π/3))/2 = 0.0670 (NumPy gives the same value for the widget circuit with an H added). A missing Z correction shows up only here.",
          "Compare with an ideal and a noisy simulation. Near the noisy model means a correct circuit on a noisy device; far from both means a bug.",
          "Check the layout. As the FakeTorino run showed, one badly measured qubit carrying m0 can ruin the X-basis result while leaving the Z basis almost untouched.",
          "Remove the corrections on purpose. Bob’s qubit then gives P(1) = 0.5 in every basis, which confirms that the corrections do real work."
        ),
      ],
    },
    {
      id: "myths",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Claim", "Reality"],
          [
            ["Teleportation sends matter", "It sends a quantum state. The receiving qubit already exists."],
            ["It is instantaneous", "Bob needs two classical bits, which travel at most at light speed. Without them his qubit is exactly I/2."],
            ["It copies the state", "The state at Alice’s end is destroyed, consistent with no-cloning."],
            ["Alice must know the state", "She does not. The random-state test gave fidelity 1 for 2,000 random inputs."],
            ["Entanglement carries the message", "The pair carries no message by itself. The two bits are essential."],
            ["Imperfect pairs make it useless", "Fidelity falls along (2F + 1)/3 and stays above 2/3 while F is above 1/2."],
            ["Every experiment applied real-time corrections", "The satellite and the 2013 superconducting experiments applied them in post-processing or not in real time, according to their papers."],
          ],
          "Misconceptions about teleportation, with the section of this lesson that answers each."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["Alice teleports 0.28|0⟩ + 0.96i|1⟩ and gets (m0, m1) = (0, 1). What does Bob hold before correcting, and what does he do?", "From the table, outcome (0, 1) leaves b|0⟩ + a|1⟩ = 0.96i|0⟩ + 0.28|1⟩. Bob applies X, which swaps the amplitudes to 0.28|0⟩ + 0.96i|1⟩, the original. The probability of this outcome is 1/4."],
          ["For the same input, Bob forgets the Z correction after outcome (1, 0). What fidelity does he end with?", "Bob holds 0.28|0⟩ − 0.96i|1⟩. The overlap with the input is 0.28 × 0.28 + (0.96i)* × (−0.96i) = 0.0784 − 0.9216 = −0.8432, so the fidelity is 0.8432² = 0.711, as the NumPy run without corrections gave."],
          ["Show that Bob’s averaged state before the bits arrive is I/2 for any input.", "The four uncorrected states are a|0⟩ + b|1⟩, b|0⟩ + a|1⟩, a|0⟩ − b|1⟩ and −b|0⟩ + a|1⟩, each with weight 1/4. The top-left entry of the average is ¼(|a|² + |b|² + |a|² + |b|²) = ½, and likewise the bottom-right. The top-right entry is ¼(ab* + ba* − ab* − ba*) = 0. So the average is I/2, independent of a and b."],
          ["A measure-and-prepare scheme measures along z. What average fidelity does it give for an input with Bloch component n_z = 0.6, and for a random input?", "The fidelity is (1 + n_z²)/2 = (1 + 0.36)/2 = 0.68 for n_z = 0.6. For a random input, ⟨n_z²⟩ = 1/3, so the average is (1 + 1/3)/2 = 2/3, the classical limit."],
          ["A Werner pair has F = 0.8. Find w and the average teleportation fidelity.", "w = (4F − 1)/3 = (3.2 − 1)/3 = 0.733. The average fidelity is (2F + 1)/3 = 2.6/3 = 0.8667, which the six-state density-matrix simulation reproduced."],
          ["What pair fidelity is needed for an average teleported fidelity of 0.9, ignoring every other error?", "Solve (2F + 1)/3 = 0.9: 2F = 1.7, F = 0.85, which corresponds to a Werner weight w = (4 × 0.85 − 1)/3 = 0.8."],
          ["Each of Alice’s bits is wrong independently with probability 2%. What is the average fidelity with a perfect pair?", "Both bits are right with probability 0.98² = 0.9604, giving fidelity 1. Otherwise the uncorrected Pauli leaves an average of 1/3. Total: 0.9604 + (1 − 0.9604)/3 = 0.9604 + 0.0132 = 0.9736."],
          ["The satellite experiment reported 0.80 ± 0.01 from 911 four-photon counts. How far above 2/3 is it, and is the uncertainty consistent with counting statistics?", "(0.80 − 0.6667)/0.01 = 13.3 standard deviations. A binomial estimate gives √(0.8 × 0.2/911) = √0.000176 = 0.0133, the same size as the quoted ±0.01, so the quoted uncertainty is about what counting alone would give."],
          ["The Delft experiment estimated its Alice–Charlie pair at fidelity 0.61 and measured 0.702. What would the Werner line predict, and what does the gap tell you?", "(2 × 0.61 + 1)/3 = 2.22/3 = 0.740. The measured 0.702 is 0.038 lower, so errors beyond the pair itself, such as gates, readout and memory decoherence, cost about 0.04 in fidelity. The pair is also not exactly a Werner state, so the line is only a guide."],
          ["In the FakeTorino run, qubit 0 (which produces m0) has readout error 0.167. Predict Bob’s X-basis P(1) for RY(1.0)|0⟩, including Bob’s own readout error of 0.048.", "Ideal X-basis P(1) = (1 − sin 1.0)/2 = 0.0793. A misread m0 flips the X-basis outcome: 0.0793 + 0.167 × (1 − 2 × 0.0793) = 0.2196. Bob’s readout then gives 0.2196 + 0.048 × (1 − 2 × 0.2196) = 0.2465. The simulation gave 0.2515; the small remainder is gate and measurement noise in the model."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895", publisher: "C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres and W. K. Wootters, Physical Review Letters 70, 1895 (1993)", note: "Opened 22 December 2026. APS abstract page: authors, publication date 29 March 1993, and the abstract’s description of the scheme: classical information plus shared EPR correlations, a joint measurement by Alice that destroys the original, and Bob’s reconstruction of an exact replica." },
    { title: "Ground-to-satellite quantum teleportation", url: "https://arxiv.org/abs/1707.00934", publisher: "J.-G. Ren et al., arXiv 1707.00934 (Nature, DOI 10.1038/nature23675)", note: "Opened 22 December 2026, abstract page and full text (arxiv.org/pdf/1707.00934). Abstract: uplink to a low-Earth-orbit satellite over up to 1,400 km, earlier limit of order 100 km, six input states with average fidelity 0.80 ± 0.01. Full text: Micius at about 500 km, Ngari station at 5,100 m, 500–1,400 km range, uplink loss 41–52 dB, 911 four-photon counts in 32 orbits, a Bell-state analyser distinguishing two Bell states, the 0 or π phase shift applied in data post-processing." },
    { title: "General teleportation channel, singlet fraction and quasi-distillation", url: "https://arxiv.org/pdf/quant-ph/9807091", publisher: "M. Horodecki, P. Horodecki and R. Horodecki, arXiv quant-ph/9807091", note: "Opened 22 December 2026, full text. Checked equation (30), f_max = (F_max d + 1)/(d + 1), and the statement in Section IV that the best fidelity of teleportation via a classical channel is 2/(d + 1), supported by the remark that states with F > 1/d are entangled. The d = 2 values (2F + 1)/3 and 2/3 are my substitution." },
    { title: "Realization of deterministic quantum teleportation with solid state qubits", url: "https://arxiv.org/pdf/1302.5621", publisher: "L. Steffen et al., arXiv 1302.5621 (Nature, DOI 10.1038/nature12422)", note: "Opened 22 December 2026, abstract page and full text. Checked: superconducting circuits, 6 mm distance, 40 × 10³ events per second, output-state fidelities 82.4 ± 2.3%, 80.7 ± 2.0% and 72.5 ± 2.6% with process fidelities 69.6, 69.9 and 58.8%, classical limits 2/3 and 1/2, and the statement that feed-forward was left to next-generation experiments." },
    { title: "Qubit teleportation between non-neighboring nodes in a quantum network", url: "https://arxiv.org/pdf/2110.11373", publisher: "S. L. N. Hermans, M. Pompili, H. K. C. Beukers, S. Baier, J. Borregaard and R. Hanson, arXiv 2110.11373 (Nature, DOI 10.1038/s41586-022-04697-y)", note: "Opened 22 December 2026, abstract page and full text. Checked: three NV-centre nodes with carbon-13 memories on Bob and Charlie, swapping at Bob, average fidelity 0.702(11) over six cardinal states, more than three standard deviations above 2/3, teleporter fidelity estimate 0.61, rate 1/(117 s), unconditional 0.688(10) at 1/(100 s)." },
    { title: "Maximum efficiency of a linear-optical Bell-state analyzer", url: "https://arxiv.org/abs/quant-ph/0007058", publisher: "J. Calsamiglia and N. Lütkenhaus, arXiv quant-ph/0007058 (DOI 10.1007/s003400000484)", note: "Opened 22 December 2026, abstract page. Checked the bound: with linear optics and vacuum auxiliary modes, four equiprobable Bell states cannot be discriminated unambiguously with probability above 50%, and the restriction to that subclass." },
    { title: "Quantum teleportation is a universal computational primitive", url: "https://arxiv.org/abs/quant-ph/9908010", publisher: "D. Gottesman and I. L. Chuang, Nature 402, 390–393 (1999), arXiv quant-ph/9908010", note: "Opened 22 December 2026, abstract page. Checked: gates made by teleporting qubits through special entangled states, universal computation from single-qubit operations, Bell measurements and GHZ states, and constructions for a wide range of fault-tolerant gates." },
    { title: "Qiskit SDK 2.0 release notes", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0", publisher: "IBM Quantum documentation", note: "Opened 22 December 2026. Checked that c_if and condition_bits were removed from Instruction and Gate (deprecated in 1.3.0), that IfElseOp supersedes them, and the migration example using with ... if_test(...)." },
    { title: "Classical feedforward and control flow", url: "https://quantum.cloud.ibm.com/docs/en/guides/classical-feedforward-and-control-flow", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked the four control-flow context managers (if_test, switch, for_loop, while_loop), the single-bit form with circuit.if_test((c0, 1)), the else-block pattern, and the warning that hardware imposes some limitations on feedforward." },
  ],
};
