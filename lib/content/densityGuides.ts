export const DENSITY_REVIEWED = "December 2026";

export type DSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "qubit" | "reduced" | "distance" | "chord" | "measure";
};

export type DensityGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: DSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 2 and chapter 9", note: "Standard treatment of density operators, partial trace, fidelity and trace distance. Cited from memory." },
  { label: "J. Preskill, Lecture Notes on Quantum Information and Computation, chapter 3", note: "Free lecture notes covering density operators and the ensemble ambiguity. Cited from memory." },
  { label: "A. Uhlmann, “The transition probability in the state space of a *-algebra” (1976)", note: "Origin of the fidelity defined here. Cited from memory." },
  { label: "C. Fuchs and J. van de Graaf, “Cryptographic distinguishability measures for quantum-mechanical states” (1999)", note: "Source of the inequality between fidelity and trace distance. Cited from memory." },
  { label: "L. Hughston, R. Jozsa and W. Wootters, “A complete classification of quantum ensembles having a given density matrix” (1993)", note: "The theorem behind the ensemble ambiguity. Cited from memory." },
];

const DEMO = `import numpy as np
from scipy.linalg import sqrtm

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)

def rho_from_bloch(x, y, z):
    return (np.eye(2) + x * X + y * Y + z * Z) / 2

def entropy(r):
    w = np.linalg.eigvalsh(r)
    w = w[w > 1e-12]
    return float(-(w * np.log2(w)).sum())

def fidelity(a, b):
    s = sqrtm(a)
    return float(np.real(np.trace(sqrtm(s @ b @ s))) ** 2)

def trace_distance(a, b):
    return float(0.5 * np.abs(np.linalg.eigvalsh(a - b)).sum())

r1 = rho_from_bloch(0.3, -0.4, 0.5)
r2 = rho_from_bloch(-0.2, 0.1, 0.6)
print("purity", round(float(np.real(np.trace(r1 @ r1))), 4), "entropy", round(entropy(r1), 4))
print("fidelity", round(fidelity(r1, r2), 4), "trace distance", round(trace_distance(r1, r2), 4))
print("outcome chances for Z, X, Y = +1:", [round(float(np.real(np.trace(r1 @ (np.eye(2) + P) / 2))), 3) for P in (Z, X, Y)])

def ket(n, entries):
    v = np.zeros(2 ** n, dtype=complex)
    for i, a in entries:
        v[i] = a
    return v

def reduced(psi, n, keep):
    t = psi.reshape([2] * n)
    t = np.moveaxis(t, keep, list(range(len(keep)))).reshape(2 ** len(keep), -1)
    return t @ t.conj().T

ghz = ket(3, [(0, 2 ** -0.5), (7, 2 ** -0.5)])
w = ket(3, [(1, 3 ** -0.5), (2, 3 ** -0.5), (4, 3 ** -0.5)])
for name, psi in (("GHZ", ghz), ("W", w)):
    for keep in ([0], [0, 1]):
        r = reduced(psi, 3, keep)
        print(name, "keep", keep, "purity", round(float(np.real(np.trace(r @ r))), 4), "entropy", round(entropy(r), 4))

zero, one = np.array([1, 0]), np.array([0, 1])
plus, minus = (zero + one) / 2 ** 0.5, (zero - one) / 2 ** 0.5
e1 = 0.5 * np.outer(zero, zero) + 0.5 * np.outer(one, one)
e2 = 0.5 * np.outer(plus, plus) + 0.5 * np.outer(minus, minus)
print("two ensembles give the same matrix:", bool(np.allclose(e1, e2)))
`;

export const guides: DensityGuide[] = [
  {
    slug: "what-is-a-density-matrix",
    title: "What is a density matrix?",
    summary: "A density matrix describes a quantum state that may be mixed, uncertain or part of a larger system. This guide gives its three defining properties and the qubit form in terms of the Bloch vector.",
    minutes: 8,
    sections: [
      {
        h: "Why a state vector is not enough",
        p: [
          "A state vector |ψ⟩ describes a system whose state is known exactly. Many real situations are not like that. A qubit may have come from a source that prepares |0⟩ half the time and |1⟩ half the time. It may be one half of an entangled pair, in which case it has no state vector of its own. It may have been disturbed by noise. In every case the right description is a density matrix ρ, which covers all of these with one formalism.",
          "For a pure state, ρ = |ψ⟩⟨ψ|. For a mixture that is |ψ_i⟩ with chance p_i, ρ is the sum of p_i |ψ_i⟩⟨ψ_i|. The matrix collects everything that can be predicted from the state: the chance of any measurement outcome is a trace of ρ with an operator.",
        ],
        formula: ["ρ = Σ_i p_i |ψ_i⟩⟨ψ_i|"],
      },
      {
        h: "Three properties",
        list: [
          "Hermitian: ρ equals its conjugate transpose, so its eigenvalues are real.",
          "Trace one: the diagonal entries sum to 1, since the chances of the basis outcomes sum to 1.",
          "Positive semidefinite: no eigenvalue is negative, since each eigenvalue is a chance.",
        ],
        p: [
          "Any matrix with these three properties is a valid state, and its eigenvalues are the weights of a mixture of orthogonal pure states. The lab’s first tab builds ρ from a Bloch vector and reads the eigenvalues back from the matrix. Its test compares purity, entropy, fidelity and trace distance with SciPy, and they agree to about 10⁻¹⁵.",
        ],
      },
      {
        h: "The qubit case",
        p: [
          "Every qubit state can be written ρ = (I + xX + yY + zZ)/2, where X, Y and Z are the Pauli matrices and (x, y, z) is the Bloch vector, whose length is at most 1. The averages of the three Pauli observables are x, y and z. Length 1 is a pure state, on the surface of the ball. Shorter vectors are mixed states inside it, and the centre is the maximally mixed state I/2.",
          "For a state with Bloch vector (0.3, −0.4, 0.5), ρ has eigenvalues 0.8536 and 0.1464, as follows from the length √0.5 = 0.7071 and the formula (1 ± r)/2. The table lists states along the z axis.",
        ],
        table: "qubit",
      },
      {
        h: "What the matrix tells you",
        list: [
          "The diagonal gives the chances of the basis outcomes. For a qubit these are (1 ± z)/2.",
          "The off-diagonal entries are coherences. They carry the relative phase of a superposition, and noise reduces them. A diagonal ρ is a classical mixture.",
          "The spectrum tells you how mixed the state is, through the purity and the entropy, the subject of the next guide.",
        ],
        callout: "A density matrix is Hermitian, has trace 1 and has no negative eigenvalues. For a qubit it is (I + x X + y Y + z Z)/2 with a Bloch vector of length at most 1.",
      },
    ],
    tryIt: [
      { label: "Lab, One qubit tab: choose a state and read the matrix", href: "/density-matrix-lab" },
      { label: "Dictionary: Density matrix", href: "/dictionary/density-matrix" },
      { label: "Learn: Density matrices and mixed states", href: "/learn/density-matrices-mixed-states" },
    ],
    faq: [
      { q: "Is a density matrix the same as a density of states?", a: "No. The name comes from the operator’s use in describing ensembles. It is unrelated to the density of states of solid-state physics." },
      { q: "Can ρ have a negative eigenvalue?", a: "No. A negative eigenvalue would give a negative probability for some measurement." },
      { q: "Do I need density matrices for circuits?", a: "Not for ideal circuits on pure states. They become necessary with noise, with measurement of part of a system, and for entangled subsystems." },
    ],
    related: ["bloch-ball-purity-and-entropy", "mixtures-and-the-ensemble-ambiguity", "partial-trace-and-reduced-states"],
  },
  {
    slug: "bloch-ball-purity-and-entropy",
    title: "The Bloch ball, purity and entropy",
    summary: "Mixed qubit states fill the inside of the Bloch sphere. Their purity and entropy follow from the length of the Bloch vector. This guide gives the formulas and checks them against the lab.",
    minutes: 8,
    sections: [
      {
        h: "Inside the sphere",
        p: [
          "A pure qubit state is a point on the Bloch sphere. A mixed state is a point inside it, and the length r of its Bloch vector measures how pure it is. The eigenvalues of ρ are (1 + r)/2 and (1 − r)/2, so r = 1 gives (1, 0) and r = 0 gives (1/2, 1/2). The lab’s table lists six values of r, each computed from the matrix and agreeing with this formula.",
        ],
        table: "qubit",
      },
      {
        h: "Purity",
        p: [
          "The purity is Tr ρ², the sum of the squared eigenvalues. For a qubit it equals (1 + r²)/2. It is 1 for a pure state and 1/2 for the maximally mixed state, and for a state with r = 0.5 it is 0.625. In general the purity of a d-dimensional state runs from 1/d to 1.",
          "Purity is easy to compute and easy to measure indirectly, which is why it is used as a quick test of whether a state is pure. It does not by itself say how the mixedness arose.",
        ],
        formula: ["purity = Tr ρ² = (1 + r²)/2 for a qubit"],
      },
      {
        h: "Von Neumann entropy",
        p: [
          "The von Neumann entropy is S(ρ) = −Tr ρ log₂ ρ, which equals −Σ λ log₂ λ over the eigenvalues. For a qubit it is the binary entropy of (1 + r)/2. It is 0 for a pure state and 1 bit for the maximally mixed state. The values 0.9544, 0.8113, 0.5436 and 0.2864 for r = 0.25, 0.5, 0.75 and 0.9 are in the table above, and the lab’s code matches SciPy for a general qubit state: Bloch vector (0.3, −0.4, 0.5) has purity 0.75 and entropy 0.6009 in both.",
          "Entropy is flatter than purity near the pure end. At r = 0.9 the purity is 0.905, only 9.5% below 1, while the entropy is already 0.2864 bits, which shows that entropy is the more sensitive measure of small amounts of mixing. Both are 'functions of the eigenvalues', so two states with the same spectrum have the same purity and entropy even if they point in different directions.",
        ],
      },
      {
        h: "Where mixedness comes from",
        list: [
          "Classical ignorance: the state is one of several pure states and we do not know which.",
          "Entanglement: the qubit is part of a larger pure state and we ignore the rest. The partial-trace guide shows this.",
          "Noise: a pure state is passed through a channel that loses information. The Quantum Channels Lab covers this.",
        ],
        p: [
          "The density matrix alone does not say which of these happened. Two states with the same matrix are physically identical for every measurement, which is the point of the next guide.",
        ],
        callout: "Qubit with Bloch vector length r: eigenvalues (1 ± r)/2, purity (1 + r²)/2, entropy equal to the binary entropy of (1 + r)/2. Pure at r = 1, maximally mixed at r = 0.",
      },
    ],
    tryIt: [
      { label: "Lab, One qubit tab: slide r from 1 to 0", href: "/density-matrix-lab" },
      { label: "Bloch sphere: limits, mixed and entangled states", href: "/bloch-sphere/bloch-sphere-limits-mixed-and-entangled" },
    ],
    faq: [
      { q: "Why log base 2?", a: "It gives the entropy in bits. With natural logarithms the unit is nats, and the values differ by a constant factor." },
      { q: "Is purity enough to tell mixed from pure?", a: "Yes for that question. It equals 1 only for pure states." },
      { q: "What is the maximum entropy of n qubits?", a: "n bits, reached by the maximally mixed state I/2ⁿ." },
    ],
    related: ["what-is-a-density-matrix", "partial-trace-and-reduced-states", "fidelity-and-trace-distance"],
  },
  {
    slug: "mixtures-and-the-ensemble-ambiguity",
    title: "Mixtures and the ensemble ambiguity",
    summary: "Many different mixtures of pure states give the same density matrix, and no measurement can tell them apart. This guide shows three equal mixtures of I/2 and a family of decompositions of one mixed state.",
    minutes: 8,
    sections: [
      {
        h: "Same matrix, different recipes",
        p: [
          "Take a qubit that is |0⟩ half the time and |1⟩ half the time. Its density matrix is I/2. Take another that is |+⟩ half the time and |−⟩ half the time. Its density matrix is also I/2. A third, |+i⟩ and |−i⟩ in equal parts, gives I/2 again. The lab computes all three and finds the same matrix.",
          "The three sources differ in how they were made, and no experiment on a single qubit distinguishes them. Every prediction about measurement outcomes comes from ρ, so the recipe is not part of the state. For this reason the density matrix, and not the list of pure states in a mixture, is the physical description.",
        ],
      },
      {
        h: "A whole family of decompositions",
        p: [
          "The ambiguity is not limited to I/2. Take the mixed state with Bloch vector (0, 0, 0.6). Any chord of the Bloch ball through that point gives two pure states at its ends. With weights chosen so that the weighted average of the two Bloch vectors is (0, 0, 0.6), the mixture reproduces ρ. The table gives four chords. The weights vary from 0.20 to 0.44 for the first state as the chord turns from 0° to 80°, and in every row the largest difference between the mixture’s matrix and ρ is at the level of 10⁻¹⁶.",
        ],
        table: "chord",
      },
      {
        h: "What the theorem says",
        p: [
          "As I recall, Hughston, Jozsa and Wootters showed in 1993 that every ensemble with a given density matrix can be reached from every other by a unitary mixing of the pure-state vectors, so the ensembles with a given ρ form a connected family, and they can have more members than the dimension. I state this from memory and the lab does not test it beyond the examples above.",
          "The physical consequence is that a distant party cannot change which ensemble you hold. If Alice and Bob share an entangled pair, Alice’s choice of measurement basis steers Bob’s qubit into different ensembles, but Bob’s density matrix does not change, so Alice cannot signal to Bob this way. That is the usual argument, and I give it in outline.",
        ],
      },
      {
        h: "What to take away",
        list: [
          "Use ρ, not the mixture, as the state. Two preparations with the same ρ are the same state.",
          "A mixture’s weights are not uniquely defined. Only the eigen-decomposition has orthogonal pure states, and even that is ambiguous when eigenvalues are equal, as in I/2.",
          "Talking about 'which pure state the system is really in' has no meaning for a mixed state, except as a statement about how it was prepared.",
        ],
        callout: "Equal mixtures of |0⟩ and |1⟩, of |+⟩ and |−⟩, and of |+i⟩ and |−i⟩ are the same state, I/2. A mixed state has infinitely many pure-state decompositions.",
      },
    ],
    tryIt: [
      { label: "Lab, Ensembles tab: turn the chord direction and watch the weights", href: "/density-matrix-lab" },
      { label: "Dictionary: Density matrix", href: "/dictionary/density-matrix" },
    ],
    faq: [
      { q: "Is the mixture I/2 the same as a random pure state?", a: "A state drawn at random from all directions with equal chance averages to I/2, so yes in terms of what any measurement gives." },
      { q: "Does the ambiguity matter in practice?", a: "It matters when someone says a source emits one thing. For predictions, only ρ matters." },
      { q: "Are the chord weights unique for a direction?", a: "Yes. Given a chord, the weights are fixed by the requirement that the average of the two Bloch vectors equals the target." },
    ],
    related: ["what-is-a-density-matrix", "partial-trace-and-reduced-states", "bloch-ball-purity-and-entropy"],
  },
  {
    slug: "partial-trace-and-reduced-states",
    title: "Partial trace and reduced states",
    summary: "To describe part of a larger system, trace out the rest. For a pure whole, a mixed part means entanglement. This guide computes GHZ and W reductions and checks them against NumPy.",
    minutes: 9,
    sections: [
      {
        h: "Tracing out",
        p: [
          "Suppose a system of several qubits is in the state ρ, and we care about only some of them. The state of those qubits alone is the reduced density matrix, found by the partial trace: sum over the basis states of the qubits that are ignored. Entry by entry, the reduced matrix at (a, b) is the sum over c of the entries of ρ at ((a, c), (b, c)), with c running over the ignored qubits. The result is a valid density matrix, and it gives the correct chance of every measurement on the kept qubits.",
          "The lab computes it from the definition for up to four qubits, and compares with a separate NumPy implementation based on reshaping the state into a tensor and contracting indices. For the GHZ and W states of three qubits, both give the numbers in the table.",
        ],
      },
      {
        h: "Whole pure, part mixed",
        p: [
          "If the whole is in a pure state and the part is a product with the rest, the part is pure. If the part is entangled with the rest, the part is mixed, and its entropy measures how much. The Bell state gives a single qubit with entropy 1 bit, the maximum, and the part is as mixed as it can be.",
          "For three qubits, the GHZ state (|000⟩ + |111⟩)/√2 gives purity 1/2 and entropy 1 bit for every single qubit and every pair. The W state gives purity 5/9 = 0.5556 and entropy 0.9183 for every single qubit and every pair. They differ in what survives losing a qubit: tracing out one qubit of GHZ leaves a classical mixture of |00⟩ and |11⟩ with no entanglement, but tracing out one qubit of W leaves a pair that is still entangled, a property I do not compute here.",
        ],
        table: "reduced",
      },
      {
        h: "Four qubits",
        p: [
          "The four-qubit rows show how the values depend on size and the way the rest is traced. GHZ stays at purity 1/2 for every part. For W with four qubits, one qubit has purity 0.625, which is (3/4)² + (1/4)², and entropy 0.8113 bits, which is the binary entropy of 1/4, while two qubits have purity 0.5 and entropy 1 bit. These come from the lab’s calculation and the structure of the W state, which has a single excitation spread equally over the qubits.",
        ],
      },
      {
        h: "Why it matters",
        list: [
          "Every real subsystem is part of something larger, and the reduced state is what you can predict about it.",
          "Decoherence is partial trace in disguise: a qubit interacts with an environment, and tracing out the environment leaves a mixed qubit.",
          "Entropy of a reduced state is a measure of entanglement for pure wholes, taken up in the Entanglement Measures Lab.",
        ],
        callout: "Partial trace gives the state of part of a system. For a pure whole, GHZ gives purity 1/2 and W gives 5/9 for any one or two of three qubits. A mixed part signals entanglement.",
      },
    ],
    tryIt: [
      { label: "Lab, Subsystems tab: GHZ, then W, with three qubits", href: "/density-matrix-lab" },
      { label: "Dictionary: Partial trace", href: "/dictionary/partial-trace" },
      { label: "Entanglement Visualizer: GHZ, W states and monogamy", href: "/entanglement-visualizer/ghz-w-states-and-monogamy" },
    ],
    faq: [
      { q: "Does the order of qubits matter?", a: "Only for labelling. The lab numbers qubits from 0, with qubit 0 as the most significant bit." },
      { q: "Is tracing out the same as measuring and forgetting?", a: "It gives the same state for the kept part as measuring the rest and ignoring the result." },
      { q: "Why is the maximally entangled pair’s part maximally mixed?", a: "Each qubit’s state is I/2, so it carries no information on its own. All the information is in the correlations." },
    ],
    related: ["bloch-ball-purity-and-entropy", "mixtures-and-the-ensemble-ambiguity", "measurement-and-expectation-values"],
  },
  {
    slug: "fidelity-and-trace-distance",
    title: "Fidelity and trace distance",
    summary: "Two ways to compare quantum states. This guide defines both, gives the qubit shortcuts, and checks the inequality between them on 2,000 random pairs.",
    minutes: 8,
    sections: [
      {
        h: "Fidelity",
        p: [
          "The fidelity of two states is F(ρ, σ) = (Tr √(√ρ σ √ρ))². It is 1 when the states are equal and 0 when they are orthogonal. If one of them is pure, |ψ⟩, it reduces to ⟨ψ|σ|ψ⟩, the chance that σ passes a test for |ψ⟩. Careful: some papers define fidelity without the square, and the values then differ. The lab uses the squared form.",
          "For qubits there is a closed form, F = Tr(ρσ) + 2√(det ρ det σ). The lab computes the fidelity both ways, with the matrix square root from an eigendecomposition and with this formula, and they agree to 10⁻¹⁵. For Bloch vectors (0.3, −0.4, 0.5) and (−0.2, 0.1, 0.6) both give 0.8716, as SciPy does.",
        ],
        formula: ["F(ρ, σ) = ( Tr √( √ρ σ √ρ ) )²", "qubits: F = Tr(ρσ) + 2 √(det ρ · det σ)"],
      },
      {
        h: "Trace distance",
        p: [
          "The trace distance is T(ρ, σ) = ½ Σ |λ_i|, where λ_i are the eigenvalues of ρ − σ. It is 0 for equal states and 1 for perfectly distinguishable ones. Its operational meaning is the largest difference between the chances of any measurement outcome under the two states. For qubits it equals half the distance between the Bloch vectors, which the lab confirms.",
        ],
        table: "distance",
      },
      {
        h: "The two are tied together",
        p: [
          "As I recall from Fuchs and van de Graaf, 1 − √F ≤ T ≤ √(1 − F). The table’s last two columns show the bounds, and every row respects them. For two pure states the upper bound is an equality: pure states 60° apart on the Bloch sphere give F = 0.75 and T = 0.5 = √0.25. The lab also tested the inequality on 2,000 random pairs of qubit states and found no violation. That test is numerical evidence for the qubit case, not a proof.",
          "The two measures answer different questions. A small trace distance means no measurement can tell the states apart much. A high fidelity means the states overlap a lot. The inequality says they cannot disagree strongly.",
        ],
      },
      {
        h: "Which to use",
        list: [
          "Fidelity for 'how close is the state I made to the state I wanted', the usual figure of merit for state preparation and for gates.",
          "Trace distance for 'how well could anyone distinguish these two states', as in security proofs and error bounds.",
          "Always state which convention is used, squared or not, since a fidelity of 0.99 in one convention is 0.98 in the other.",
        ],
        callout: "F is the overlap, T is the best-case distinguishability. 1 − √F ≤ T ≤ √(1 − F), with equality on the right for pure states.",
      },
    ],
    tryIt: [
      { label: "Lab, Fidelity and distance tab: move state B away from A", href: "/density-matrix-lab" },
      { label: "Dictionary: Quantum state fidelity", href: "/dictionary/quantum-state-fidelity" },
      { label: "Calculator: Teleportation fidelity", href: "/calculators/teleportation-fidelity-calculator" },
    ],
    faq: [
      { q: "Why is fidelity sometimes quoted as a square root?", a: "Uhlmann’s original definition has no square. Many texts use the squared version, as here, so check each source." },
      { q: "Is fidelity a distance?", a: "No. It is a similarity. Functions of it, such as the arccosine of its square root, are distances." },
      { q: "Can T and F both be zero and one?", a: "Only at the extremes: equal states give F = 1 and T = 0, orthogonal pure states give F = 0 and T = 1." },
    ],
    related: ["bloch-ball-purity-and-entropy", "measurement-and-expectation-values", "run-a-density-matrix-calculation-in-code"],
  },
  {
    slug: "measurement-and-expectation-values",
    title: "Measurement and expectation values",
    summary: "The chance of an outcome is a trace of ρ with a projector, and the average of an observable is Tr(ρA). This guide works an example, and shows how dephasing removes the off-diagonal terms.",
    minutes: 8,
    sections: [
      {
        h: "Born rule for density matrices",
        p: [
          "If a measurement has a projector P for one outcome, the chance of that outcome is Tr(ρP). The average of an observable A is Tr(ρA). For a pure state these reduce to the familiar ⟨ψ|P|ψ⟩ and ⟨ψ|A|ψ⟩. After the measurement, the state for outcome P is PρP divided by its chance.",
          "For a qubit with Bloch vector (x, y, z), the average of Pauli Z is z, of X is x and of Y is y. The chance of the +1 outcome of each is (1 + average)/2.",
        ],
        formula: ["Pr(outcome) = Tr(ρ P)", "⟨A⟩ = Tr(ρ A)"],
      },
      {
        h: "A worked example",
        p: [
          "Take the state with Bloch vector (0.3, −0.4, 0.5), the same one used elsewhere in the lab. The table gives the averages and outcome chances for the three Pauli measurements. A Z measurement gives +1 with chance 0.75, an X measurement with chance 0.65 and a Y measurement with chance 0.30. The NumPy script in the last guide computes the same three numbers from the matrix.",
          "Measuring all three bases on many copies gives estimates of x, y and z, and therefore of ρ. That is quantum state tomography for one qubit, the subject of a later lab.",
        ],
        table: "measure",
      },
      {
        h: "Coherence and dephasing",
        p: [
          "Write a qubit’s density matrix in the Z basis. The diagonal entries are the chances of 0 and 1, and the off-diagonal entries are the coherences, proportional to x and y. A Z measurement sees only the diagonal. An X or Y measurement sees the off-diagonal entries.",
          "Dephasing noise shrinks the off-diagonal entries and leaves the diagonal alone. The state moves along a line toward the z axis in the Bloch ball. For the |+⟩ state, with Bloch vector (1, 0, 0), a Z measurement gives 0 and 1 equally often and an X measurement gives +1 every time. After full dephasing the Z statistics are the same, but the X measurement gives +1 and −1 equally often. The information about the phase is gone, and it is gone from the matrix, whatever else happens to the qubit.",
        ],
      },
      {
        h: "Measurement and mixedness",
        list: [
          "Measuring a qubit and not recording the result turns a state into the diagonal mixture of the outcomes in the measured basis. That is a mixed state even if the start was pure.",
          "Recording the result gives a pure state again, one of the basis states.",
          "The same ρ describes both before the choice of whether to look. Which description applies depends on what the observer knows.",
        ],
        callout: "Probabilities are Tr(ρP) and averages are Tr(ρA). Dephasing removes the off-diagonal entries, which are what X and Y measurements see.",
      },
    ],
    tryIt: [
      { label: "Lab, One qubit tab: set |+⟩ and shrink r", href: "/density-matrix-lab" },
      { label: "Dictionary: Quantum state tomography", href: "/dictionary/quantum-state-tomography" },
      { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Why is Tr(ρP) a probability?", a: "ρ is positive with trace 1 and P is a projector, so the trace is between 0 and 1, and the outcome chances of a complete set of projectors sum to 1." },
      { q: "What does ‘decoherence’ do to ρ?", a: "It shrinks the coherences, the off-diagonal entries, in the basis the environment ‘measures’." },
      { q: "Can I get ρ from Z measurements alone?", a: "No. They give only the diagonal. Three bases are needed for a qubit." },
    ],
    related: ["what-is-a-density-matrix", "fidelity-and-trace-distance", "density-matrices-in-practice"],
  },
  {
    slug: "density-matrices-in-practice",
    title: "Density matrices in practice",
    summary: "Where density matrices show up: noisy qubits, tomography, entanglement between subsystems, and simulation cost. A short map of what the next labs build on, with the lab’s own numbers for size.",
    minutes: 8,
    sections: [
      {
        h: "Noisy qubits",
        p: [
          "A real qubit is never exactly in a pure state. Preparation errors, noise during gates and idle decay all push it toward mixed states. A density matrix is the natural way to describe the result, and quantities such as purity and fidelity with the intended state are the usual figures of merit. The Quantum Noise Lab on this site covers specific noise models, and the Quantum Channels Lab, next in this batch, treats general noise as maps on density matrices.",
        ],
      },
      {
        h: "Tomography",
        p: [
          "Quantum state tomography reconstructs ρ from measurements in several bases, as the previous guide described for one qubit. For n qubits the matrix has 4ⁿ − 1 independent real parameters, so the number of measurement settings and the data needed grow fast. For two qubits it is 15 parameters, and for five it is 1,023, this page’s arithmetic. Practical methods try to reduce this, and a later lab in this series covers tomography.",
        ],
      },
      {
        h: "Entangled parts",
        p: [
          "When part of a system is entangled with the rest, only the reduced density matrix describes it. The lab shows that the reduced state of one qubit in a GHZ or Bell state is maximally mixed or close to it. Measures of entanglement are built from such quantities, and the Entanglement Measures Lab develops them.",
        ],
      },
      {
        h: "The cost of storing ρ",
        p: [
          "A pure state of n qubits needs 2ⁿ complex amplitudes. A density matrix needs 4ⁿ complex entries, the square of that. The lab’s engine works with at most four qubits, a 16 by 16 matrix with 256 entries, and the eigenvalue routine embeds it in a real 32 by 32 matrix. For ten qubits the matrix would have about a million entries, and for thirty it would have more than 10¹⁸. That is why density-matrix simulation of noisy circuits is limited to fewer qubits than state-vector simulation, as I recall, and why other methods, such as sampling noise trajectories, are used for larger noisy simulations.",
        ],
      },
      {
        h: "A checklist for reading claims",
        list: [
          "Is the figure a fidelity, and is it squared or not?",
          "Is the state compared with the ideal target, or with a noisy reference?",
          "Is a purity or entropy quoted for the whole system or for a part?",
          "How many measurement settings and repetitions went into a reconstructed ρ, and was it forced to be a valid state?",
        ],
        callout: "Density matrices are the language of noise, subsystems and tomography. Storing one costs the square of what a pure state costs.",
      },
    ],
    tryIt: [
      { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
      { label: "Dictionary: Decoherence", href: "/dictionary/decoherence" },
      { label: "Lab, Subsystems tab: four qubits", href: "/density-matrix-lab" },
    ],
    faq: [
      { q: "Why 4ⁿ − 1?", a: "A Hermitian 2ⁿ by 2ⁿ matrix has 4ⁿ real parameters, and fixing the trace to 1 removes one." },
      { q: "Do quantum computers store density matrices?", a: "No. A quantum computer holds a physical state. Density matrices are how we describe it, or simulate noisy ones classically." },
      { q: "Where do I go next?", a: "The Quantum Channels Lab shows how noise acts on density matrices, and the Entanglement Measures Lab uses reduced states." },
    ],
    related: ["measurement-and-expectation-values", "partial-trace-and-reduced-states", "run-a-density-matrix-calculation-in-code"],
  },
  {
    slug: "run-a-density-matrix-calculation-in-code",
    title: "Run a density matrix calculation in code",
    summary: "A NumPy and SciPy program builds a qubit density matrix, computes purity, entropy, fidelity and trace distance, takes partial traces of GHZ and W states, and checks the ensemble ambiguity. The numbers match the lab.",
    minutes: 8,
    sections: [
      {
        h: "The program",
        p: [
          "The program builds ρ from a Bloch vector, finds eigenvalues with the Hermitian eigenvalue routine, uses SciPy’s matrix square root for the fidelity, and computes the partial trace by reshaping the state into a tensor. It needs NumPy and SciPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: purity 0.75 and entropy 0.6009 for the Bloch vector (0.3, −0.4, 0.5); fidelity 0.8716 and trace distance 0.3571 against (−0.2, 0.1, 0.6); outcome chances 0.75, 0.65 and 0.3; GHZ reductions with purity 0.5 and entropy 1.0; W reductions with purity 0.5556 and entropy 0.9183; and True for the equality of the two ensembles. All agree with the lab.",
      },
      {
        h: "Reading the output",
        list: [
          "Purity 0.75 means r² = 0.5, so the Bloch vector has length 0.7071.",
          "The fidelity and trace distance equal the lab’s values and the entries in the distance table.",
          "The three outcome chances equal the measurement table.",
          "GHZ and W reductions equal the reduced-states table.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change the Bloch vector to length 1 and check that the purity is 1 and the entropy 0.",
          "Compare the fidelity from SciPy with Tr(ρσ) + 2√(det ρ det σ).",
          "Compute the trace distance of two Bloch vectors and compare it with half their separation.",
          "Take the partial trace of the four-qubit W state and compare with the table: purity 0.625 for one qubit and 0.5 for two.",
        ],
        p: [
          "The reshape-based partial trace depends on the order of the tensor axes. If you change the number of qubits, check the result on a state whose answer you know, such as a Bell pair.",
        ],
        callout: "A short NumPy program reproduces the lab’s purity, entropy, fidelity, trace distance and reductions.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Subsystems and Fidelity tabs", href: "/density-matrix-lab" },
      { label: "Guide: Partial trace and reduced states", href: "/density-matrix-lab/partial-trace-and-reduced-states" },
    ],
    faq: [
      { q: "Why do I need SciPy?", a: "For the matrix square root in the fidelity. NumPy has no matrix square root, though one can be written with an eigendecomposition, as the lab does." },
      { q: "Does the code scale?", a: "It stores the full matrix, so memory limits it to about a dozen qubits, since 4¹² is about 17 million entries." },
      { q: "Is the partial trace code general?", a: "It works for any number of qubits and any list of kept qubits, provided the state is given as a vector with the qubit order matching the reshape." },
    ],
    related: ["fidelity-and-trace-distance", "partial-trace-and-reduced-states", "what-is-a-density-matrix"],
  },
];
