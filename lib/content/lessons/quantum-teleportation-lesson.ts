import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const teleportLesson: Lesson = {
  slug: "quantum-teleportation-lesson",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Quantum Teleportation",
  seoTitle: "Quantum Teleportation Explained Step by Step: The Protocol, Worked Numbers, Noisy Pairs and the Satellite Experiment",
  description:
    "A complete lesson on quantum teleportation: what is and is not transferred, the four measurement outcomes with a worked example, the circuit, why no signal travels faster than light, how a noisy entangled pair limits fidelity, the classical bound, and the 1,400 km ground-to-satellite experiment, with every number computed.",
  intro: [
    "Quantum teleportation is one of the most misunderstood ideas in the field. The name suggests moving matter. What it actually does is move an unknown quantum state from one qubit to another, far away, using a shared entangled pair and two ordinary classical bits. The original qubit is left with no trace of the state, and nothing travels faster than light.",
    "This lesson works through the protocol in detail. We write out the algebra, check it with a worked example and a numerical test on thousands of random states, see why Bob learns nothing without the classical message, and compute how the quality of the transfer depends on the quality of the entangled pair. We end with the experiments, including teleportation to a satellite 1,400 kilometres away.",
    "You need the entanglement and gates lessons, and the networking and circuit-reading lessons are useful companions. The teleportation circuit is also a good first exercise in classically controlled gates.",
  ],
  youWillLearn: [
    "What teleportation transfers, what it uses up and what it cannot do.",
    "The protocol and its four outcomes, with the correction for each.",
    "A worked numerical example and a check on random states.",
    "Why Bob’s qubit looks random until the classical bits arrive.",
    "How the transfer quality depends on the fidelity of the entangled pair.",
    "What the classical limit of 2/3 means and why a fidelity of 0.80 beats it.",
    "How teleportation connects to networks and error correction.",
  ],
  prerequisites: [
    { slug: "entanglement", title: "Entanglement" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "quantum-networking-fundamentals", title: "Quantum Networking Fundamentals" },
  ],
  next: [
    { slug: "quantum-cryptography-lesson", title: "Quantum Cryptography" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
    { slug: "practice-problem-set", title: "Practice Problem Set" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the abstract of the 1993 teleportation paper (Physical Review Letters 70, 1895) and the abstract of the 2017 ground-to-satellite teleportation paper (arXiv 1707.00934). Everything else is my own calculation with matrices: the four outcomes and their corrections, the test on 2,000 random states (8,000 outcome checks), the average over outcomes, and the fidelity of teleportation through a noisy pair, which I computed by simulation for several pair qualities. The classical teleportation bound of 2/3 for an unknown qubit state is a standard result that I did not re-derive or look up in this session, and the gate-teleportation remark near the end is background knowledge. The Qiskit code was not run.",
  sections: [
    {
      id: "what",
      heading: "What teleportation is, and what it is not",
      blocks: [
        p("Suppose Alice has a qubit in a state a|0⟩ + b|1⟩ that neither she nor anyone else knows. She wants Bob, who is far away, to end up with a qubit in the same state. She cannot just measure it and tell Bob the result: a measurement gives one bit and destroys the rest of the information, and the no-cloning theorem forbids making copies to send. She could physically send the qubit, but that is hard if the channel is lossy, as the networking lesson showed."),
        p("Teleportation solves this with a different resource. If Alice and Bob already share an entangled pair, Alice can perform a joint measurement on her unknown qubit and her half of the pair, and send the two classical bits of the result to Bob. Bob uses those bits to correct his half, which then holds the original state. The abstract of the 1993 paper describes the same idea: the unknown state is split into classical information and nonclassical EPR correlations, and then rebuilt."),
        ul(
          "What moves: the quantum state, which is the information in the amplitudes a and b.",
          "What does not move: the qubit itself, any matter, or any energy.",
          "What it consumes: one shared Bell pair, which is used up, and two classical bits.",
          "What it destroys: the state at Alice’s end. Her measurement leaves her qubit in a random basis state, which is consistent with no-cloning."
        ),
        callout("Teleportation is not faster-than-light communication", "Bob cannot use his qubit until the two classical bits arrive, and those travel no faster than light. Until then, as we compute below, his qubit looks like a random coin to him."),
      ],
    },
    {
      id: "protocol",
      heading: "The protocol, step by step",
      blocks: [
        diagram("teleport-circuit", "The teleportation circuit. Qubit 0 holds the state to send. Qubits 1 and 2 are the shared pair. Dashed lines carry the two classical bits."),
        ol(
          "Alice and Bob share the Bell pair (|00⟩ + |11⟩)/√2 on qubits 1 and 2. In the circuit it is made by a Hadamard on qubit 1 and a CNOT from qubit 1 to qubit 2. In reality the pair is made elsewhere and each person receives one half.",
          "Alice entangles her unknown qubit with her half of the pair: a CNOT from qubit 0 to qubit 1, then a Hadamard on qubit 0. These two gates form a Bell-basis measurement when followed by a measurement in the computational basis.",
          "Alice measures qubits 0 and 1 and gets two bits, m0 and m1.",
          "She sends m0 and m1 to Bob over any classical channel.",
          "Bob applies an X gate to qubit 2 if m1 is 1, then a Z gate if m0 is 1. His qubit is now in the original state."
        ),
        h3("Why it works: the algebra"),
        p("Write the total state of the three qubits as the unknown state times the Bell pair. A direct expansion, which I verified numerically, shows that the state can be regrouped as a sum of four terms. Each term pairs one of the four Bell states of qubits 0 and 1 with a state of qubit 2 that differs from the original by a simple Pauli gate."),
        table(
          ["Alice’s Bell outcome", "Bits (m0, m1) in the circuit", "Bob’s qubit before correction", "Correction"],
          [
            ["Φ⁺ = (|00⟩ + |11⟩)/√2", "(0, 0)", "a|0⟩ + b|1⟩", "None"],
            ["Ψ⁺ = (|01⟩ + |10⟩)/√2", "(0, 1)", "b|0⟩ + a|1⟩", "X"],
            ["Φ⁻ = (|00⟩ − |11⟩)/√2", "(1, 0)", "a|0⟩ − b|1⟩", "Z"],
            ["Ψ⁻ = (|01⟩ − |10⟩)/√2", "(1, 1)", "−b|0⟩ + a|1⟩", "X, then Z"],
          ],
          "The four outcomes. Each has probability 1/4. I computed the Bob states with the circuit above and checked the mapping between bits and Bell states."
        ),
        p("The key point of the table is that every one of Bob’s four possible states is the original state with at most a bit flip and a sign flip applied. Those are exactly the two things X and Z undo. Because the four outcomes are equally likely, and Alice’s result tells Bob which case he is in, he can always restore the state."),
      ],
    },
    {
      id: "algebra",
      heading: "The algebra, written out",
      blocks: [
        p("The central identity can be written in one line. Let |ψ⟩ = a|0⟩ + b|1⟩ be Alice’s unknown qubit (qubit 0), and let qubits 1 and 2 hold the Bell pair |Φ⁺⟩. The total state, regrouped by the Bell states of qubits 0 and 1, is:"),
        math([
          "|ψ⟩ ⊗ |Φ⁺⟩₁₂  =  ½ [ |Φ⁺⟩₀₁ (a|0⟩ + b|1⟩)",
          "                  + |Φ⁻⟩₀₁ (a|0⟩ − b|1⟩)",
          "                  + |Ψ⁺⟩₀₁ (b|0⟩ + a|1⟩)",
          "                  + |Ψ⁻⟩₀₁ (−b|0⟩ + a|1⟩) ]",
        ], "The teleportation identity. Each Bell state of Alice’s two qubits goes with a state of Bob’s qubit. I verified this equality numerically for a = 0.6, b = 0.8i."),
        p("The factor ½ in front gives each outcome probability (½)² = ¼ times the norm of the Bob state, which is 1, so every outcome has probability 1/4. When Alice measures in the Bell basis, she picks one of the four terms, and Bob’s qubit is then in the state beside it. Nothing about a and b affects which term she gets, which is why her bits carry no information about the state by themselves: all four outcomes are equally likely for every state."),
        p("Notice what the identity does not say. It does not say that Bob’s qubit changed when Alice measured in any way that Bob could detect. His state is a fixed mixture of the four possibilities until Alice’s bits arrive. The identity is only a different way of writing the same total state, grouped to make Alice’s measurement easy to analyse."),
      ],
    },
    {
      id: "check",
      heading: "A worked example and a stress test",
      blocks: [
        example(
          "Teleporting the state 0.6|0⟩ + 0.8i|1⟩",
          "The amplitudes satisfy 0.6² + 0.8² = 1, so the state is valid. Alice does not know them; we do, so we can check the result.",
          "I simulated the circuit. Each of the four measurement outcomes occurs with probability 0.25.",
          "Outcome (0, 0): Bob’s qubit is (0.6, 0.8i). It is already correct.",
          "Outcome (0, 1): it is (0.8i, 0.6). Applying X swaps the amplitudes to (0.6, 0.8i).",
          "Outcome (1, 0): it is (0.6, −0.8i). Applying Z flips the sign of the second amplitude: (0.6, 0.8i).",
          "Outcome (1, 1): it is (−0.8i, 0.6). Applying X gives (0.6, −0.8i), then Z gives (0.6, 0.8i).",
          "In all four cases Bob ends with (0.6, 0.8i), the original state."
        ),
        example(
          "A stress test on random states",
          "To make sure the result does not depend on a lucky choice of state, I generated 2,000 random qubit states. For each, I ran the circuit, took all four outcomes, applied the matching corrections and computed the overlap squared (fidelity) between Bob’s final state and the original.",
          "That is 8,000 checks. The smallest fidelity was 0.9999999999999996 and the largest 1.0000000000000009, which is 1 to machine precision.",
          "So the protocol is exact for every state, which is why it can transfer an unknown state."
        ),
        h3("Why Bob learns nothing without the bits"),
        example(
          "Bob’s qubit before the message arrives",
          "Before the classical bits arrive, Bob does not know which of the four cases he is in. From his point of view his qubit is the average of the four states weighted by their probabilities, 1/4 each.",
          "For the state above, I computed that average. It is the matrix with 0.5 on the diagonal and 0 off the diagonal, which is the maximally mixed state I/2. That is the state of a perfectly random bit, and it does not depend on a and b.",
          "So Bob’s qubit carries no information about the state until he gets the two bits. And since the bits cannot travel faster than light, neither can the information."
        ),
      ],
    },
    {
      id: "resources",
      heading: "The accounting: pairs, bits and qubits",
      blocks: [
        p("The resources are easy to count. Teleporting one qubit costs one Bell pair and two classical bits. To teleport n qubits you need n pairs and 2n bits, one set per qubit. If the qubits are entangled with each other, the entanglement is carried along, which we use below."),
        table(
          ["Protocol", "What Alice sends or uses", "What is delivered", "Consumes"],
          [
            ["Teleportation", "2 classical bits, plus a shared pair", "1 qubit of quantum state", "1 Bell pair"],
            ["Superdense coding", "1 qubit, plus a shared pair", "2 classical bits", "1 Bell pair"],
          ],
          "Teleportation and superdense coding are, in a sense, opposites. Both use a Bell pair as a resource."
        ),
        p("The pair is the expensive part. It must be distributed in advance, and the networking lesson explained how: photon loss in fibre makes direct transmission impractical beyond a few hundred kilometres, so pairs are made with repeaters or satellites. Teleportation is how a quantum network turns those pairs into transmitted qubits."),
        callout("Entanglement swapping is teleportation of entanglement", "If the qubit Alice teleports is itself half of an entangled pair with a third party, the entanglement moves to Bob. This is what the networking lesson called entanglement swapping, and it is how repeaters extend entanglement over long distances."),
      ],
    },
    {
      id: "noise",
      heading: "What if the shared pair is imperfect?",
      blocks: [
        p("Real pairs are noisy. A simple and common model is the Werner state: with probability w the pair is a perfect Bell state, and with probability 1 − w it is completely random. The fidelity of the pair with the ideal Bell state is F = (1 + 3w)/4."),
        p("I computed the average fidelity of the teleported state when a Werner pair is used. For each pair quality I teleported six states spread evenly over the Bloch sphere (the six states ±X, ±Y, ±Z, which together give the average over all states for a qubit) and averaged the fidelity. The result is a straight line, (2F + 1)/3."),
        diagram("teleport-fidelity", "Average teleportation fidelity against pair fidelity F. The line (2F + 1)/3 meets the classical limit at F = 1/2."),
        table(
          ["Pair fidelity F", "Werner weight w", "Average teleported fidelity", "Better than classical (2/3)?"],
          [
            ["1.00", "1.00", "1.000", "Yes"],
            ["0.90", "0.87", "0.933", "Yes"],
            ["0.75", "0.67", "0.833", "Yes"],
            ["0.50", "0.33", "0.667", "No: exactly equal"],
            ["0.25", "0", "0.500", "No"],
          ],
          "Teleportation through a Werner pair. Computed by simulation; the closed form (2F + 1)/3 matched all five rows to four decimal places."
        ),
        p("There are two notable points. First, a pair with F = 1/2, which is w = 1/3, is exactly at the border where a Werner state stops being entangled (the networking lesson derived the same threshold). At that point teleportation is no better than the best purely classical strategy. Second, the line is gentle: a pair with fidelity 0.90 still gives 0.933, so teleportation tolerates some noise."),
        example(
          "What is the classical limit?",
          "Suppose Alice may not use entanglement. She measures the unknown qubit in some basis and sends the result, and Bob prepares a state accordingly. For an unknown state chosen uniformly at random, the best average fidelity of such a ‘measure and prepare’ strategy is 2/3. This is a standard result that I did not re-derive here.",
          "If Alice and Bob get an average fidelity above 2/3, they have shown a property that no classical scheme can reach. That is why experiments quote their fidelity and compare it with 2/3."
        ),
      ],
    },
    {
      id: "half",
      heading: "Teleporting half of an entangled pair",
      blocks: [
        p("The state Alice teleports may itself be entangled with something else. This is a useful case because it shows that teleportation moves not just a single state but all its correlations."),
        example(
          "Teleportation of entanglement",
          "Let Charlie hold a qubit c, and let Alice hold a qubit that is in a Bell pair with it. Alice also shares a second Bell pair with Bob. She teleports her half of the first pair to Bob, using the same circuit as before.",
          "I simulated this four-qubit system. After the correction, the two qubits that matter are Charlie’s and Bob’s. For all four of Alice’s outcomes, each with probability 0.25, I computed ⟨ZZ⟩ = 1 and ⟨XX⟩ = 1 between Charlie and Bob, which are the correlations of the Bell state Φ⁺.",
          "So Charlie and Bob are now entangled, though they never interacted and Alice no longer holds any part of that entanglement. This is entanglement swapping, and it is the building block of the repeater chain in the networking lesson.",
          "The same logic works for longer chains: each intermediate node performs one Bell measurement and sends two bits, and the end nodes end up entangled."
        ),
      ],
    },
    {
      id: "bits",
      heading: "When the classical bits go wrong",
      blocks: [
        p("The classical channel is usually assumed perfect. If one of the two bits is flipped in transit, Bob applies the wrong correction, and his qubit is left with an uncorrected Pauli error. The size of the damage can be calculated."),
        example(
          "The cost of a wrong correction",
          "Take the six test states ±X, ±Y, ±Z. If Bob’s state has an uncorrected Z error, the states |0⟩ and |1⟩ are unaffected (fidelity 1), while the four others are mapped to their opposites (fidelity 0). The average is 2/6 = 1/3. The same holds for an X error or a Y error: each leaves an average fidelity of 1/3.",
          "Suppose each classical bit is flipped independently with probability q. Both bits are right with probability (1 − q)², and in that case the fidelity is 1. Otherwise the fidelity averages 1/3. So the overall average is (1 − q)² + (1 − (1 − q)²)/3.",
          "For q = 0.1% this is 0.9987. For q = 1% it is 0.9867. For q = 5% it is 0.935.",
          "A one-percent error rate on the classical channel costs only about a 1.3 point loss in fidelity. In practice classical channels are protected by ordinary error-correcting codes, so this is a minor effect compared with the quantum errors in the pair."
        ),
      ],
    },
    {
      id: "rates",
      heading: "How fast can you teleport?",
      blocks: [
        p("The rate is set almost entirely by how fast pairs can be supplied, since each qubit uses up one."),
        example(
          "Rate limits",
          "The Delft three-node experiment, described in the networking lesson, produced entangled pairs at 7 to 9 Hz. At that rate, even with perfect everything else, you could teleport at most 7 to 9 qubits per second.",
          "The classical bits are trivial by comparison: 2 bits per qubit is under 20 bits per second, which any channel carries.",
          "Another limit is the Bell measurement itself. A well-known limitation of simple optical setups is that they can distinguish only some of the four Bell states, which lowers the success probability per attempt. I give this as background that I did not look up in this session; if the success probability is 1/2, the usable rate halves again.",
          "Memories also matter: the pair must survive until the bits arrive. For a 1,400 km link, 4.7 ms is the minimum wait computed above, so a memory must outlast several milliseconds, which is easy for some platforms and hard for others."
        ),
        h3("Teleportation or direct transmission?"),
        p("Teleportation does not remove loss. It moves it. A qubit sent directly through 500 km of fibre survives with probability about 10⁻⁸, as the networking lesson computed. With teleportation, the lossy distribution of pairs is attempted repeatedly until one arrives, and the loss costs time, not the state. Once a pair is in place, the unknown qubit is transferred with no further loss, because the pair’s arrival is known (heralded) before the state is sent. That is the real advantage."),
      ],
    },
    {
      id: "numpy",
      heading: "A check you can run yourself, with only NumPy",
      blocks: [
        p("The best way to trust the protocol is to run it. The script below is the one I used for the worked example. It needs only NumPy, which is installed with most Python setups, and no quantum toolkit. I ran it, and its output is shown after the code."),
        math([
"import numpy as np","H = np.array([[1, 1], [1, -1]]) / np.sqrt(2); X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1]); I = np.eye(2)","","def kron(*ms):","    out = np.array([[1.0]])","    for m in ms: out = np.kron(out, m)","    return out","","def cnot(c, t, n=3):                      # qubit k is bit k of the index (little-endian)","    M = np.zeros((2**n, 2**n))","    for i in range(2**n):","        M[i ^ (1 << t) if (i >> c) & 1 else i, i] = 1","    return M","","def on(G, q, n=3): return kron(*[G if k == q else I for k in reversed(range(n))])","","def teleport(a):                          # a = unknown state on qubit 0","    psi = np.kron(np.kron([1, 0], [1, 0]), a)          # qubits 2, 1, 0","    psi = cnot(1, 2) @ on(H, 1) @ psi                  # Bell pair on qubits 1, 2","    psi = on(H, 0) @ cnot(0, 1) @ psi                  # Alice's Bell measurement basis","    results = {}","    for m0 in (0, 1):","        for m1 in (0, 1):","            bob = np.array([psi[(q2 << 2) | (m1 << 1) | m0] for q2 in (0, 1)])","            p = np.vdot(bob, bob).real","            bob = bob / np.sqrt(p)","            if m1: bob = X @ bob                       # correction 1","            if m0: bob = Z @ bob                       # correction 2","            results[(m0, m1)] = (p, bob)","    return results","","a = np.array([0.6, 0.8j])","for bits, (p, bob) in teleport(a).items():","    print(bits, \"prob\", round(p, 3), \"Bob:\", np.round(bob, 3), \"fidelity\", round(abs(np.vdot(a, bob))**2, 6))"
        ], "A complete teleportation simulation. Qubit k is bit k of the state index, the same convention as Qiskit’s little-endian ordering."),
        math([
          "(0, 0) prob 0.25 Bob: [0.6+0.j  0. +0.8j] fidelity 1.0",
          "(0, 1) prob 0.25 Bob: [0.6+0.j  0. +0.8j] fidelity 1.0",
          "(1, 0) prob 0.25 Bob: [0.6+0.j  0. +0.8j] fidelity 1.0",
          "(1, 1) prob 0.25 Bob: [0.6+0.j  0. +0.8j] fidelity 1.0",
        ], "Output of the script. The line for outcome (m0, m1) shows its probability, Bob’s corrected state and its fidelity with the input."),
        p("Things to try. Change the input state a to any normalised pair of amplitudes and confirm that the fidelity stays 1. Remove the two correction lines and see which outcomes still give fidelity 1 (only (0, 0)) and what the others give. Swap the order of the two corrections for the outcome (1, 1) and see whether it matters (it does not change the final state up to a global phase, since X and Z anticommute, but it is a good thing to check). Finally, replace the perfect Bell pair by a noisy one and watch the fidelity fall as the noise section described."),
        example(
          "What removing the corrections does",
          "Without corrections, outcome (0, 0) still works, since Bob’s state was already right. For the other three, the fidelity with the input depends on the state.",
          "For the example state (0.6, 0.8i), outcome (1, 0) leaves Bob with (0.6, −0.8i). The overlap with the input is 0.36 − 0.64 = −0.28, so the fidelity is 0.28² = 0.078.",
          "That is a vivid way to see that the corrections are not a formality: they carry the information the quantum state alone does not."
        ),
      ],
    },
    {
      id: "experiments",
      heading: "Experiments, including a satellite",
      blocks: [
        p("The protocol was proposed in a 1993 paper in Physical Review Letters, whose abstract describes exactly the steps above: a pair of EPR-correlated particles shared in advance, a joint measurement by Alice, a classical message and a reconstruction by Bob. It has since been demonstrated with photons, atoms, ions and superconducting circuits. I opened only one experimental paper for this lesson, the 2017 ground-to-satellite result, so I describe that one."),
        example(
          "Ground-to-satellite teleportation",
          "The abstract reports teleporting independent single-photon qubits from a ground observatory up to a low-Earth-orbit satellite, over distances of up to 1,400 km, using an up-link.",
          "The average fidelity over six input states in mutually unbiased bases was 0.80 ± 0.01.",
          "The classical limit is 2/3 = 0.667. The excess is 0.80 − 0.667 = 0.133, which is 13 times the quoted uncertainty. So the result is far above what any classical scheme could do, as the authors state.",
          "The fidelity is far below 1, as the noise lesson would predict for imperfect pairs, lossy links and detectors. By the line (2F + 1)/3, a fidelity of 0.80 corresponds to an effective pair fidelity of 0.70 if the pair were the only imperfection, though real experiments have other sources of error, so this is only a rough reading.",
          "The classical message here also takes time. At the speed of light in vacuum, about 3 × 10⁸ m/s, 1,400 km takes about 4.7 ms. In fibre, at 2 × 10⁸ m/s, it would be 7 ms. The satellite link is mostly free space."
        ),
        p("The experiment is a demonstration of principle: a few qubits at a time, at low rates. It shows that the protocol can work between points that are far apart on Earth, as the networking lesson’s satellite section also described."),
      ],
    },
    {
      id: "code",
      heading: "Teleportation in code",
      blocks: [
        p("A simulator can run the protocol. Because the corrections depend on measured bits, the circuit needs classical control. In Qiskit this is written with if_test blocks, which replaced the old c_if method that was removed in version 2.0. The code below is from my knowledge of the standard usage, and I could not run it, so check it against the current documentation."),
        math([
          "from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister",
          "",
          "q = QuantumRegister(3)",
          "m0 = ClassicalRegister(1, 'm0')",
          "m1 = ClassicalRegister(1, 'm1')",
          "qc = QuantumCircuit(q, m0, m1)",
          "",
          "qc.ry(1.0, 0)            # some state to send (angle chosen arbitrarily)",
          "qc.h(1); qc.cx(1, 2)     # Bell pair on qubits 1 and 2",
          "qc.cx(0, 1); qc.h(0)     # Alice's Bell-basis measurement",
          "qc.measure(0, m0[0]); qc.measure(1, m1[0])",
          "with qc.if_test((m1, 1)):",
          "    qc.x(2)",
          "with qc.if_test((m0, 1)):",
          "    qc.z(2)",
        ], "A teleportation circuit with classical control. From memory, not run. The structure matches the circuit diagram above."),
        p("To test it, compare Bob’s final state with the input. For Ry(1.0) the input has P(1) = sin²(0.5) = 0.2298 and ⟨Z⟩ = cos(1.0) = 0.5403. After teleportation, measuring qubit 2 in the Z basis should give 1 with the same probability, up to shot noise, and the Estimator should give the same ⟨Z⟩. I computed those two numbers. If your result differs for every shot count, check the order of the corrections and the bit order of the registers."),
        callout("An important test", "Measuring qubit 2 in the Z basis only checks the populations. To check the phase too, repeat with a basis change before measuring, or compare ⟨X⟩ and ⟨Y⟩ as well. A teleportation that gets the populations right but the phase wrong would pass the first test and fail the others, as in the Z-gate mistake from the beginner lesson."),
        C.teleport,
      ],
    },
    {
      id: "uses",
      heading: "Where teleportation is used",
      blocks: [
        ul(
          "Quantum networks. Teleportation is the standard way to move a qubit between nodes using stored entanglement, so that the fragile qubit never has to travel through lossy fibre. The repeater chain in the networking lesson delivers the pairs this requires.",
          "Linking processors. A remote two-qubit gate between two machines can be built from a shared pair, local operations and two classical bits, as the networking lesson described. This is sometimes called gate teleportation, and I give it as background that I did not look up in this session.",
          "Error-correction architectures. Some designs move logical qubits around a chip by teleportation-style operations, which is again background knowledge and not a claim I checked for a particular device.",
          "Quantum cryptography and communication proofs. Teleportation is a building block in security proofs and in protocols such as entanglement swapping."
        ),
        p("Notice that none of these is about transporting people or objects. All are about moving or acting on quantum information with the help of entanglement."),
        C.superdense,
      ],
    },
    {
      id: "noise-on-circuit",
      heading: "How noise degrades the teleported state",
      blocks: [
        p("The protocol is perfect on paper. On a real device each of its gates adds error, and the state that arrives at Bob's qubit is no longer exactly the one Alice sent. I measured how much by running a NumPy density-matrix simulation of the deferred-measurement circuit used in the widget on this page: a rotation to prepare the state, a Hadamard and a CNOT to make the Bell pair, a CNOT and a Hadamard for Alice's operations, and then a CNOT and a controlled-Z that apply Bob's corrections. After every gate the simulation applies depolarising noise with probability p on the qubits the gate touches. The code is mine, in NumPy, a generic noise model and not a model of a particular device."),
        p("The state being sent is RY(π/3)|0⟩, which has probability 0.25 of reading 1. The table reports the fidelity of Bob's qubit with the intended state, and the probability that Bob's qubit reads 1."),
        table(
          ["Gate error p", "Fidelity of Bob's qubit with the intended state", "P(Bob reads 1), ideal 0.25"],
          [
            ["0", "1.0000", "0.2500"],
            ["0.001", "0.9962", "0.2514"],
            ["0.005", "0.9813", "0.2569"],
            ["0.01", "0.9632", "0.2637"],
            ["0.02", "0.9288", "0.2768"],
            ["0.05", "0.8386", "0.3126"],
            ["0.10", "0.7245", "0.3620"],
          ],
          "Teleportation of RY(π/3)|0⟩ with depolarising noise p after each of 7 gates. My own density-matrix simulation. P(1) drifts towards 0.5 as the noise rises."),
        p("The fidelity falls roughly linearly for small p, losing about 3.8 percentage points per percentage point of gate error at the low end. At one percent per gate, which is a typical order of magnitude for two-qubit gates on current hardware, fidelity is 0.963. At ten percent it is 0.72."),
        p("There is a tempting comparison with the classical limit. If Alice and Bob could use only classical communication, the best average fidelity for sending an unknown qubit state is 2/3. A fidelity above 2/3 therefore shows a genuine quantum effect. The caveat is that 2/3 is an average over all possible input states, and the table above is for one particular state, so the comparison is only indicative. Experiments on real devices average over several input states for that reason."),
        callout("Where the error comes from", "Of the seven gates, three act on two qubits: two CNOTs and a controlled-Z in the corrections. These dominate the error budget on most hardware, so the number of two-qubit gates is the number to minimise when you compile a teleportation circuit."),
        h3("Fidelity and the probability of reading 1"),
        p("Notice that the probability of reading 1 moves from 0.25 to 0.36 as p increases to 0.10. Depolarising noise pushes the qubit towards the maximally mixed state, which has P(1) = 0.5. So a drift of the measured P(1) towards one half is a quick diagnostic that noise is eating your state. If you teleport a state with P(1) = 0.25 and your device reports 0.35 over thousands of shots, the corrections are not the problem; the gates are."),
      ],
    },
    {
      id: "test-teleport",
      heading: "How to test a teleportation circuit properly",
      blocks: [
        p("A single successful run proves little, because a wrong circuit can return the right answer by luck. A convincing test uses several input states and compares statistics. Here is a checklist that follows from the arithmetic above."),
        ol(
          "Pick at least three different input states with known probabilities, for example |0⟩ (P(1) = 0), |1⟩ (P(1) = 1) and RY(π/3)|0⟩ (P(1) = 0.25). A circuit that always returns 0 passes the first and fails the others.",
          "Run enough shots that the statistical error is small. For P(1) = 0.25 and 1,024 shots, the standard deviation is √(0.25 × 0.75 / 1,024) ≈ 0.0135, so a result between about 0.22 and 0.28 is normal.",
          "Test a phase-sensitive state too. Measuring in the standard basis cannot see a relative phase, so add a Hadamard on Bob's qubit before measuring (that measures X) and check the result matches the same rotation applied directly.",
          "Compare with the ideal simulation and with a noisy one. If the device result sits below the ideal but near the noisy simulation, the circuit is right and the hardware is noisy. If it sits far from both, suspect a bug in the corrections.",
          "Remove the corrections on purpose. With no CNOT and CZ corrections, Bob's qubit is maximally mixed and P(1) comes out near 0.5 for any input. Seeing that failure confirms the corrections are doing real work.",
        ),
        p("The last test is the most instructive. Without the corrections, the teleported qubit carries no information about the input, because the measurement results that Alice would send are what tell Bob which fix to apply. That is the physical content of the statement that teleportation needs classical communication."),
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
            ["It is instantaneous", "Bob needs two classical bits, which travel at most at light speed. Without them his qubit is random, as computed above."],
            ["It copies the state", "The state at Alice’s end is destroyed. This is consistent with no-cloning."],
            ["Alice must know the state", "She does not. The protocol works for any unknown state, which the random-state test confirmed."],
            ["Entanglement carries the message", "The pair carries no message by itself. The two classical bits are essential."],
            ["The pair can be reused", "The Bell pair is consumed. Each teleported qubit needs a fresh pair."],
            ["Imperfect pairs make it useless", "Fidelity falls gradually as (2F + 1)/3 for Werner pairs, and stays above the classical limit while F is above 1/2."],
          ],
          "Misconceptions about teleportation."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["How many classical bits and how many Bell pairs does it take to teleport one qubit?", "Two bits and one pair."],
          ["For the outcome (m0, m1) = (0, 1), what is Bob’s qubit before correction, and what fixes it?", "It is b|0⟩ + a|1⟩ and an X gate fixes it."],
          ["For the outcome (1, 0), what happens?", "Bob’s qubit is a|0⟩ − b|1⟩ and a Z gate fixes it."],
          ["What is the probability of each of the four outcomes?", "1/4 each."],
          ["What is Bob’s state, averaged over outcomes, before he receives the bits?", "The maximally mixed state I/2."],
          ["What is the average teleportation fidelity when the pair has fidelity 0.8 with a Bell state (Werner pair)?", "(2 × 0.8 + 1)/3 = 0.867."],
          ["At what pair fidelity does teleportation through a Werner pair equal the classical limit of 2/3?", "(2F + 1)/3 = 2/3 gives F = 1/2."],
          ["The satellite experiment found 0.80 ± 0.01. How many uncertainties above 2/3 is that?", "(0.80 − 0.667)/0.01 ≈ 13."],
          ["How long does the classical message take over 1,400 km at 3 × 10⁸ m/s?", "About 4.7 ms."],
          ["How many pairs and classical bits are needed to teleport 5 qubits?", "Five pairs and ten bits."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels", url: "https://ui.adsabs.harvard.edu/abs/10.1103/PhysRevLett.70.1895/abstract", publisher: "Physical Review Letters 70, 1895 (1993)", note: "Abstract opened. The protocol: a shared EPR pair, Alice’s joint measurement, a classical message, Bob’s reconstruction, and destruction of the original." },
    { title: "Ground-to-satellite quantum teleportation", url: "https://arxiv.org/abs/1707.00934", publisher: "arXiv 1707.00934, J.-G. Ren et al., Nature 2017", note: "Abstract opened. Up to 1,400 km, independent single-photon qubits, average fidelity 0.80 ± 0.01 over six states." },
    { title: "Qiskit SDK 2.0 release notes", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0", publisher: "IBM Quantum documentation", note: "Opened (first part). c_if removed; if_test blocks replace it." },
  ],
};
