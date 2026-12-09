import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const blindQuantumComputing: DictionaryTerm = {
  slug: "blind-quantum-computing",
  term: "Blind Quantum Computing",
  shortDefinition: "A way to run a computation on someone else's quantum computer without the server learning the input, the output or even which algorithm was run. In the Broadbent–Fitzsimons–Kashefi protocol (2009), the client only prepares single qubits at random angles and sends classical measurement instructions; the server sees angles that are uniformly random.",
  category: "Cryptography & Communication",
  definition: "Early quantum computers are likely to be shared machines in data centres, reached over a network. That raises a privacy question: can you use a remote quantum computer without trusting its owner with your data and your algorithm? Blind quantum computing hides the computation with information-theoretic security, using measurement-based quantum computing. In that model a computation is a large entangled resource state, such as a cluster or brickwork state, plus a sequence of single-qubit measurements at chosen angles. The angles carry the program. In the Broadbent–Fitzsimons–Kashefi (BFK) protocol, the client prepares each qubit of the resource state with a secret random phase θ and sends it to the server, who entangles them all in a fixed, universal pattern. The client then tells the server, qubit by qubit, which angle δ to measure at. Each δ is the true angle plus θ plus a random flip of π. Because θ and the flip are secret and uniform, every δ the server sees is uniformly random among eight values, whatever the program. The client undoes the random flips when interpreting the results. The server learns only the size of the computation. An extension lets the client hide trap qubits to check whether the server is cheating.",
  technicalDefinition: "BFK (arXiv:0807.4154), Protocol 1: the client (Alice) prepares qubits |+_θ⟩ = (|0⟩ + e^{iθ}|1⟩)/√2 with θ chosen uniformly from {0, π/4, …, 7π/4} and sends them to the server (Bob), who applies controlled-Z gates to create a brickwork state G_{n×m}. For each qubit in order, Alice computes the corrected angle φ′ from the target angle φ and earlier outcomes, picks r ∈ {0,1} at random, and sends δ = φ′ + θ + πr. Bob measures in the basis {|+_δ⟩, |−_δ⟩} and returns the outcome s; Alice uses s ⊕ r as the true outcome. Since θ is uniform and secret, δ is uniformly distributed and independent of φ′; since r is uniform and secret, s is uniformly distributed. The brickwork state is universal with measurement angles in {0, ±π/4, ±π/2}, so the entangling pattern reveals only upper bounds on the circuit's width n and depth m. The paper also gives an authentication protocol that detects a deviating server, and a version with a purely classical client and two non-communicating entangled servers.",
  analogy: "Sending a recipe to a cook in a cipher you change for every line. The cook follows each instruction exactly (turn the dial to setting 5) but every setting is shifted by a secret amount only you know. The cook sees a stream of random-looking numbers, and only you can tell what dish was made.",
  useCases: [
    "Using cloud quantum computers without revealing proprietary algorithms or data",
    "Delegating computations from clients that can only prepare and send single qubits",
    "Verifying that a remote quantum computer did what it was asked, using hidden trap qubits",
    "A theoretical route to interactive proofs for BQP with a classical verifier and two entangled servers",
  ],
  relatedTerms: [
    { slug: "measurement-based-quantum-computing", term: "Measurement-Based Quantum Computing" },
    { slug: "cluster-state", term: "Cluster State" },
    { slug: "graph-state", term: "Graph State" },
    { slug: "quantum-cloud-computing", term: "Quantum Cloud Computing" },
    { slug: "quantum-money", term: "Quantum Money" },
    { slug: "grovers-algorithm", term: "Grover's Algorithm" },
    { slug: "bqp", term: "BQP" },
  ],
  misconceptions: [
    "Blindness is not the same as correctness. A blind server learns nothing, but could still return wrong answers; BFK add an authentication protocol with hidden traps to detect that.",
    "The server does learn something: the size of the brickwork state, which bounds the number of qubits and the depth of the computation. BFK say this is unavoidable.",
    "The client does not need a quantum computer. In BFK it only prepares single qubits in one of eight states and sends them; no quantum memory or gates are required.",
    "The protocol is not one-shot. BFK describe it as interactive: after the qubits are sent, client and server exchange classical messages for every measurement, with each angle depending on earlier outcomes.",
  ],
  comparison: [
    "Blind QC vs classical delegated computation: classical schemes hide data with computational assumptions; BFK blindness is information-theoretic, because the angles the server sees are uniformly random.",
    "Single client qubits vs classical client: with one server the BFK client must send qubits; with two non-communicating entangled servers a purely classical client suffices, per the paper.",
    "Brickwork vs cluster states: BFK introduce the brickwork state because measurements in the XY plane alone, at angles that are multiples of π/4, make it universal; this keeps the client's preparation set small.",
    "Blind QC vs QKD: both get security from the client's secret random choices; QKD protects a key in transit, blind QC protects a whole computation on a remote machine.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Protocol", value: "Broadbent, Fitzsimons and Kashefi, arXiv:0807.4154 (2009)" },
    { label: "Client's resources", value: "Prepare |+_θ⟩ with θ ∈ {kπ/4}, k = 0…7; classical communication" },
    { label: "What the server learns", value: "Only the dimensions of the brickwork state" },
    { label: "First experiment", value: "Barz et al., photonic four-qubit blind cluster states, arXiv:1110.1381 (2011)" },
    { label: "Algorithms run blindly", value: "One- and two-qubit gates, Deutsch's and Grover's algorithms" },
  ],
  article: [
    {
      h: "How hiding the angle hides the program",
      p: [
        "In measurement-based computing, measuring a qubit of a cluster state at angle φ applies a rotation by φ to the logical information, followed by a Hadamard and a known Pauli correction that depends on the outcome. The list of angles is the program. If the server chooses the angles, it knows the program.",
        "BFK move the angle's secret into the qubit itself. The client prepares |+_θ⟩, which is |+⟩ already rotated by a secret θ. When the server measures at δ = φ + θ, the extra θ cancels the qubit's built-in rotation, and the logical effect is the same as measuring |+⟩ at φ. The server sees δ, but since θ is uniform over eight values, δ is uniform over eight values for any φ. A further random bit r adds π to δ and flips the meaning of the outcome, so the outcomes are uniform too.",
        "The server also builds the entanglement, but in a fixed pattern, the brickwork state. BFK prove the brickwork state is universal with angles in {0, ±π/4, ±π/2}, so its shape is the same for every program of a given size. Their blindness theorem says the server's view, the angles and the state it holds, is independent of the client's input, computation and output, given the brickwork dimensions.",
      ],
      formula: [
        "|+_θ⟩ = (|0⟩ + e^{iθ}|1⟩)/√2,  θ ∈ {0, π/4, …, 7π/4}",
        "δ = φ′ + θ + πr,  r ∈ {0, 1}",
        "True outcome = s ⊕ r",
      ],
    },
    {
      h: "Checking the server: authentication and traps",
      p: [
        "Blindness alone does not stop a server from answering wrongly. BFK give an authentication protocol: the client inserts trap qubits into the brickwork state, whose correct measurement results she can predict, at positions the server cannot identify because every qubit looks the same. The paper repeats the protocol with traps re-positioned each time, so a server that interferes is caught with a probability the client can make high.",
        "They also generalise to a purely classical client talking to two servers that share entanglement but cannot communicate. Combined with authentication, this gives an entangled two-prover interactive proof for any problem in BQP with a classical verifier. The paper describes its protocol as the first universal scheme that detects a cheating server and the first that needs no quantum computation on the client's side.",
        "Fault tolerance is possible too. The paper states the scheme can be made fault-tolerant, so blindness can in principle extend to error-corrected computations.",
      ],
    },
    {
      h: "The first experiment",
      p: [
        "Barz, Kashefi, Broadbent, Fitzsimons, Zeilinger and Walther (arXiv:1110.1381) demonstrated blind quantum computing with photons in a paper posted to arXiv in October 2011. The client prepared and sent individual photonic qubits; the server combined them into four-qubit blind cluster states. They report preparing various blind cluster states and implementing 1,962 different four-qubit measurement settings with 31,392 measured outcomes.",
        "The blind computations included one- and two-qubit gates and the Deutsch and Grover algorithms. For Grover's search over two qubits, the choice of measurement angles on two of the four qubits sets which of |00⟩, |01⟩, |10⟩, |11⟩ is tagged; because those qubits are blind, the server cannot tell which element was searched for.",
        "The best blind cluster-state fidelities were 67.9 ± 0.4%. The authors note that imperfections on the server side affect only correctness, while imperfections in the client's preparation could weaken the assumption that the states are unbiased, so the client's devices need careful characterisation.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The angle the server sees is uniform",
      setup: "QuantumAtlas simulation: target angle φ = π/4 (index 1 in units of π/4). The client draws θ index k ∈ {0,…,7} and r ∈ {0,1} uniformly, and sends δ index (1 + k + 4r) mod 8. Repeat 80,000 times; then repeat with φ = 6π/4.",
      steps: [
        "φ = π/4: the eight δ values occur with frequencies 0.1231 to 0.1268.",
        "φ = 6π/4: frequencies 0.1230 to 0.1267.",
        "Both are consistent with the uniform value 1/8 = 0.125.",
        "So the server cannot tell φ = π/4 from φ = 6π/4 by looking at δ. Adding the π flip from r already covers half the values; θ spreads δ over all eight.",
      ],
      result: "The distribution of δ is the same for every program angle. QuantumAtlas simulation.",
    },
    {
      title: "Checking that the blind measurement does the right computation",
      setup: "QuantumAtlas calculation. Input ψ = (0.6, 0.8i). Ordinary one-step MBQC: entangle ψ with |+⟩ by CZ, measure the first qubit at φ = π/4, outcome s; the second qubit becomes X^s H Rz(−φ) ψ. Blind version: the first qubit is Rz(θ)ψ (the effect of the client's |+_θ⟩), measured at δ = φ + θ + πr; the true outcome is s ⊕ r.",
      steps: [
        "Target state: H Rz(−π/4) ψ.",
        "For each of the 8 values of θ, 2 values of r and 2 outcomes s, apply X^{s⊕r} to the second qubit and compare with the target.",
        "All 32 cases give fidelity 1 to numerical precision.",
        "So the client gets exactly the computation it wanted, while the server only saw δ and s.",
      ],
      result: "Hiding θ and r changes nothing about the computation and everything about what the server learns. QuantumAtlas calculation.",
    },
    {
      title: "What the server can infer from the brickwork size",
      setup: "Illustrative example. A client runs a computation on a brickwork state G_{n×m} with n = 4 rows and m = 13 columns (BFK require m ≡ 5 mod 8).",
      steps: [
        "The server knows n = 4, so the computation acts on at most 4 logical qubits.",
        "It knows m = 13, which bounds the circuit depth that can be encoded.",
        "It does not know which gates were used, the input or the output: any circuit fitting in 4 × 13 gives the same view.",
        "QuantumAtlas suggestion: to hide the true size, the client could run on a larger brickwork than needed, with the extra part implementing identity operations; this is our reasoning, not a step in the BFK paper.",
      ],
      result: "Blindness hides everything except an upper bound on size. QuantumAtlas example.",
    },
  ],
  practice: [
    {
      q: "How many different states does the BFK client need to be able to prepare?",
      a: "Eight: |+_θ⟩ for θ = kπ/4, k = 0, …, 7.",
    },
    {
      q: "The client wants φ = π/2, picks θ = 3π/4 and r = 1. What δ is sent?",
      a: "δ = π/2 + 3π/4 + π = 9π/4, which is π/4 mod 2π.",
    },
    {
      q: "If the server reports s = 0 and r = 1, what outcome does the client use?",
      a: "s ⊕ r = 1.",
    },
    {
      q: "Why is the brickwork state used instead of an arbitrary graph state?",
      a: "Its shape is fixed for a given size and it is universal, so building it reveals nothing about which computation will run.",
    },
    {
      q: "What is the role of trap qubits?",
      a: "They are hidden among the computation qubits with outcomes the client can predict; a cheating server disturbs them and is detected.",
    },
  ],
  tryIt: [
    { label: "Dictionary: measurement-based quantum computing", href: "/dictionary/measurement-based-quantum-computing" },
    { label: "Dictionary: cluster state", href: "/dictionary/cluster-state" },
    { label: "Grover Builder", href: "/grovers-builder" },
  ],
  sources: [
    {
      label: "Broadbent, Fitzsimons and Kashefi, Universal blind quantum computation, arXiv:0807.4154",
      note: "arXiv abstract page and PDF opened 9 December 2026. Protocol 1, angle set, δ formula, brickwork universality (Theorem 1), blindness, authentication, two-server classical client.",
      href: "https://arxiv.org/abs/0807.4154",
    },
    {
      label: "Barz, Kashefi, Broadbent, Fitzsimons, Zeilinger and Walther, Experimental demonstration of blind quantum computing, arXiv:1110.1381",
      note: "arXiv abstract page and PDF opened 9 December 2026. Four-qubit blind cluster states, 1,962 settings, 31,392 outcomes, 67.9% fidelity, Deutsch and Grover.",
      href: "https://arxiv.org/abs/1110.1381",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Uniformity of δ (80,000 trials per angle) and the 32-case check of the blind measurement identity, computed with NumPy on 9 December 2026.",
    },
  ],
};
