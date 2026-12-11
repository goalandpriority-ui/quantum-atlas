// Long-form guide shown on /circuit-builder/gates around the per-gate reference.
// Every source in GATES_REFERENCES was opened and checked in December 2026.

export type GuideSection = { id: string; heading: string; paragraphs: string[] };
export type Reference = { label: string; url: string; note: string };

export const gatesIntro: GuideSection[] = [
  {
    id: "how-to-read",
    heading: "How to read this reference",
    paragraphs: [
      "A quantum gate is an operation on one or more qubits. On a classical computer a gate takes bits that are definitely 0 or 1 and returns bits that are definitely 0 or 1. A quantum gate instead acts on a state that is described by a list of complex numbers called amplitudes, one amplitude for each possible bitstring. A single qubit has two amplitudes, one for |0⟩ and one for |1⟩. Two qubits have four amplitudes, for |00⟩, |01⟩, |10⟩ and |11⟩, and every extra qubit doubles the length of the list.",
      "The symbols |0⟩ and |1⟩ are called kets. They are just labels for the two basis states that a measurement in the standard basis can return. When you see a state written as (|0⟩ + |1⟩)/√2, read it as: the amplitude for 0 is 1/√2, the amplitude for 1 is 1/√2, and every other amplitude is zero. The chance of seeing a particular result when you measure is the squared size of its amplitude, so in this example each result has probability one half.",
      "Each gate entry below gives the same set of facts in the same order. First comes a one-line summary, then the matrix, then a table that shows what the gate does to the basis states, then a plain-language explanation. After that come identities that are useful when you simplify circuits, a list of places where the gate is used, the code that writes it in Qiskit and in OpenQASM 2.0, the worked examples on this site that use it, and short answers to common questions. If you only want the intuition, read the summary and the plain-language part. If you are checking a calculation, the matrix and the effects table are the parts to trust.",
      "Two conventions matter throughout. The first is qubit order. In the Circuit Builder qubit 0 is the leftmost character of a printed bitstring, so the string 10 means qubit 0 is 1 and qubit 1 is 0. Qiskit prints the same result as 01, because it puts qubit 0 on the right. Neither is wrong, but mixing them up is the most common source of confusion when people compare results. The second convention is global phase. Two states that differ only by an overall factor such as −1 or i give identical measurement results in every possible experiment, so identities on this page are often stated up to a global phase.",
    ],
  },
  {
    id: "matrices",
    heading: "Reading a gate matrix",
    paragraphs: [
      "Every gate in this reference except measurement is a unitary matrix. For a single qubit the matrix is two by two. The first column tells you what the gate turns |0⟩ into and the second column tells you what it turns |1⟩ into. For the Pauli-X gate the first column is (0, 1), which is the state |1⟩, and the second column is (1, 0), which is |0⟩. That is the whole content of the statement that X flips the bit. Once you can read columns like this, every effects table on this page can be checked by eye.",
      "Unitary means that the matrix preserves the total probability of all outcomes and that it has an inverse which is also a gate. In practice this means every gate here can be undone. Some gates are their own inverse, such as H, X, Y, Z, CNOT, CZ, SWAP and Toffoli. Others have a partner that undoes them: S is undone by S†, T is undone by T†, and a rotation by an angle is undone by the same rotation with the opposite angle. Measurement is the one operation listed here that is not reversible, which is why it is grouped separately.",
      "When several gates act one after another, their matrices multiply, but the order is easy to get backwards. A circuit is read from left to right in time, while the matrix product is written from right to left. If you apply H and then Z, the combined matrix is Z times H, not H times Z. The identities on this page are written in matrix order, so H·Z·H means apply H first, then Z, then H again. Because this particular product is symmetric the order does not change the answer, but for most combinations it does.",
      "For gates on two or more qubits the matrix grows to four by four or eight by eight, and the order of the basis states depends on the qubit-ordering convention. That is why this page gives effects tables in words, such as |10⟩ → |11⟩ for CNOT with qubit 0 as control, instead of relying only on large matrices. The tables follow the builder's convention. If you copy a matrix into Qiskit and the result looks scrambled, check the ordering before you check anything else.",
    ],
  },
  {
    id: "bloch-sphere",
    heading: "The Bloch sphere picture of single-qubit gates",
    paragraphs: [
      "Any pure state of one qubit can be drawn as a point on the surface of a sphere called the Bloch sphere. The north pole is |0⟩ and the south pole is |1⟩. The point on the equator in the +x direction is the state (|0⟩ + |1⟩)/√2, often written |+⟩, and the opposite point is |−⟩. Points elsewhere on the equator are equal superpositions with different relative phases. Global phase does not appear on the sphere at all, which is one reason the picture is so useful.",
      "In this picture every single-qubit gate is a rotation of the sphere. X is a half-turn about the x axis, which swaps the poles. Z is a half-turn about the z axis, which leaves the poles where they are but moves |+⟩ to |−⟩. Y is a half-turn about the y axis. S is a quarter-turn about the z axis and T is an eighth of a turn about the same axis. The Hadamard gate is a half-turn about an axis that lies halfway between x and z, which is why it exchanges the poles with the points |+⟩ and |−⟩ on the equator.",
      "The rotation gates RX, RY and RZ make the picture explicit: each rotates the sphere by a chosen angle about one axis. The fixed gates are special cases of them, up to a global phase. RX with an angle of π acts like X, RZ with an angle of π/2 acts like S, and RZ with an angle of π/4 acts like T. Because any rotation of a sphere can be built from rotations about two fixed axes, a sequence of RZ, RY and RZ with suitable angles can produce any single-qubit gate. OpenQASM 2.0 uses exactly this fact to define its general single-qubit gate.",
      "The sphere also explains why some gate sequences cancel and others do not. Two half-turns about the same axis return every point to where it started, so X·X, Z·Z and H·H are all the identity. A quarter-turn about z followed by another quarter-turn is a half-turn about z, so S·S equals Z. Rotations about different axes do not commute in general, so X then Z is not the same as Z then X. They differ by a global phase of −1, which is a small example of how careful you have to be with order.",
    ],
  },
  {
    id: "phase",
    heading: "Why phase gates matter even though measurement cannot see them",
    paragraphs: [
      "Z, S, T and their inverses only change the relative phase between |0⟩ and |1⟩. If you apply any of them to |0⟩ or |1⟩ and measure straight away, nothing changes: a state that was certainly 0 is still certainly 0. New learners often conclude that these gates do nothing useful. In fact they are some of the most important gates in the set, because phase becomes visible as soon as two paths of a computation are brought together.",
      "The interference example on this site shows this directly. Start with |0⟩, apply H, apply Z, then apply H again. The first H creates an equal superposition. Z changes the sign of the |1⟩ part. The second H then combines the two parts, and because of the sign change the paths that lead to 0 cancel while the paths that lead to 1 add up. The result is |1⟩ with certainty. A gate that could not be seen on its own has decided the outcome of the whole circuit.",
      "This pattern of creating a superposition, marking some paths with a phase and then interfering them is the core of most quantum algorithms. Grover search marks the answer with a phase flip and then uses interference to make it more likely. The quantum Fourier transform is built almost entirely from Hadamard gates and controlled phase rotations. Phase estimation reads out a phase by turning it into a bitstring. When you see S, T or a controlled phase gate in a circuit, it is usually preparing an interference step that comes later.",
      "Phase gates also let you measure in other bases. A measurement on hardware almost always asks whether each qubit is 0 or 1. To ask instead whether a qubit is |+⟩ or |−⟩, apply H just before measuring. To measure in the Y basis, apply S† and then H before measuring. These are the same basis changes described in the measurement entry below, and they are why phase gates appear at the ends of many circuits.",
    ],
  },
  {
    id: "two-qubit",
    heading: "Controlled gates, entanglement and phase kickback",
    paragraphs: [
      "A controlled gate has one or more control qubits and a target. If every control is 1, the gate applies an operation to the target. If any control is 0, the target is left alone. CNOT applies X to the target, CZ applies Z, the controlled phase gate applies a phase, and Toffoli applies X only when both of its two controls are 1. On basis states this behaves like classical logic. CNOT computes the exclusive OR of control and target into the target, and Toffoli computes the AND of its two controls into the target.",
      "The interesting behaviour appears when the control is in superposition. Put qubit 0 into (|0⟩ + |1⟩)/√2 with a Hadamard gate, then apply CNOT with qubit 0 as control and qubit 1 as target. The |0⟩ part leaves qubit 1 as 0 and the |1⟩ part flips it to 1, so the result is (|00⟩ + |11⟩)/√2. This is a Bell state. Neither qubit has a definite value on its own, yet the two results always agree. That correlation cannot be described by giving each qubit its own separate state, which is what entanglement means.",
      "It is tempting to say that CNOT copies the control onto the target. On basis states it does, but it cannot copy an unknown superposition. The output of the Bell-state circuit is not two independent copies of (|0⟩ + |1⟩)/√2. It is a single shared state of two qubits. This is consistent with the no-cloning theorem, which says that no physical process can copy an arbitrary unknown quantum state.",
      "Controlled-Z has an unusual symmetry. Its only effect is to multiply the amplitude of |11⟩ by −1, and that description does not depend on which qubit you call the control. This is a small example of a wider effect called phase kickback. When the target of a controlled operation is already in a state that the operation only multiplies by a phase, that phase appears on the control qubit instead of the target. Deutsch–Jozsa, Bernstein–Vazirani and phase estimation all rely on phase kickback, and the examples on this site let you watch it happen step by step.",
    ],
  },
  {
    id: "universality",
    heading: "Universal gate sets: why this small set is enough",
    paragraphs: [
      "A natural question is how many different gates a quantum computer needs. The answer was settled in 1995 by Barenco and colleagues in the paper Elementary gates for quantum computation. They showed that the set of all one-qubit gates together with the two-qubit exclusive-or gate, which is CNOT, is universal: any unitary operation on any number of qubits can be built from them. The same paper counts how many elementary gates are needed for several useful operations, including controlled operations with many controls of the kind the Toffoli gate belongs to.",
      "All one-qubit gates is an infinite set, since the rotation angles can be any real number. Real fault-tolerant machines prefer a finite set of gates that can each be implemented and checked very reliably. A common choice is the Clifford+T set, made of H, S, CNOT and T. Any single-qubit gate can be approximated as closely as needed by a sequence from such a set. The Solovay–Kitaev theorem guarantees that the sequence does not have to be very long. In their 2005 paper on the Solovay–Kitaev algorithm, Dawson and Nielsen give a concrete classical procedure that produces a sequence of length O(log^3.97(1/ε)) for accuracy ε, so making the approximation ten times more accurate only adds a modest number of gates.",
      "The T gate is not optional in that set. Circuits made only of Clifford gates, which are H, S, CNOT and the Pauli gates, keep stabilizer states as stabilizer states. Gottesman's 1998 paper The Heisenberg representation of quantum computers develops this stabilizer description and notes that its group structure allows many quantum effects but falls short of the full power of quantum computation. This is the basis of the Gottesman–Knill theorem: such circuits can be simulated efficiently on an ordinary computer. Adding T breaks that limit, which is why T is sometimes called a magic gate.",
      "This explains the structure of the reference below. The Pauli, Hadamard, S and CNOT gates are the Clifford part. T and T† are the non-Clifford part. The rotation gates are a convenient continuous family that real compilers break down into whatever the hardware supports. Toffoli, SWAP, CZ and the controlled phase gate are composite gates that can be rewritten in terms of the others, and the identities listed with each of them show how.",
    ],
  },
  {
    id: "t-count",
    heading: "T count and the cost of a gate",
    paragraphs: [
      "On today's noisy hardware the most expensive operations are usually two-qubit gates, because they have the highest error rates. In the fault-tolerant machines that error-correction research is aiming at, the cost picture changes. Clifford gates can often be carried out cheaply on encoded qubits, while each T gate needs extra resources. For that reason researchers measure fault-tolerant circuits by their T count, the number of T and T† gates, and by their T depth, the number of layers of T gates that cannot run in parallel.",
      "The Toffoli gate is a standard example. In 2012 Amy, Maslov, Mosca and Roetteler described a meet-in-the-middle search for depth-optimal circuits and used it to find a decomposition of Toffoli over Clifford and T gates with a total T depth of three, which they reported as a 40 percent improvement on the previous best known decomposition. Their paper also notes that the search is practical only for small circuits, which is why compiling large programs efficiently is still an active research area.",
      "Each worked example on the circuit examples page lists its T count next to its gate count and depth, and you can explore the idea by hand. Build a Toffoli from CNOT, H, T and T† gates using a published decomposition, then check with the simulator that it gives the same results on all eight inputs as the single Toffoli block. The exercise shows how one convenient gate in a diagram can stand for many physical operations.",
    ],
  },
  {
    id: "hardware",
    heading: "From the builder to real hardware",
    paragraphs: [
      "The gates in the Circuit Builder are the gates people use to design circuits. They are not, in general, the gates that a physical processor runs. IBM's documentation on native gates and operations lists the gates its processors support directly. For the Heron family the single-qubit gates are rz, sx, x and id, and the two-qubit gate is cz. For the Eagle family the single-qubit gates are the same and the two-qubit gate is ecr. The same page states that every gate in a circuit must be translated by the transpiler to the elements of this set before it can run.",
      "That translation is the job of the transpiler, and IBM's guide to transpiler stages describes it in order. An init stage breaks gates on more than two qubits into smaller ones. A layout stage chooses which physical qubit will hold each qubit of your circuit, which matters because a good choice reduces the number of SWAP operations needed. A routing stage inserts SWAP gates when a two-qubit gate acts on qubits that are not physically connected. A translation stage rewrites everything in the native gate set. An optimization stage then removes as much of the added cost as it can.",
      "The same guide gives two numbers that are worth remembering. A SWAP gate that is not native to the hardware needs three CNOT gates, which is exactly the construction in the SWAP example on this site. A Toffoli gate can need up to six CNOT gates once it has been decomposed. Each of those extra two-qubit gates adds noise, so a circuit that looks short in the builder can become much longer on a real device. This is why the example pages report the number of two-qubit gates and the circuit depth alongside the result.",
      "Phase gates are often the cheapest operations on real hardware, because many processors implement rotations about the z axis by adjusting how later pulses are timed rather than by applying a physical pulse. Whether that is true for a given machine is a property of its control system, so the reliable way to find out is the provider's own documentation. The practical lesson is the same everywhere: count your two-qubit gates first, then your depth, then everything else.",
    ],
  },
  {
    id: "openqasm",
    heading: "What the OpenQASM code means",
    paragraphs: [
      "Each gate entry includes a line of OpenQASM 2.0. OpenQASM was introduced by Cross, Bishop, Smolin and Gambetta in their 2017 paper Open Quantum Assembly Language as a simple text format for quantum circuits that can be written by hand or generated by tools. The paper states that the built-in universal gate basis is CNOT plus U(2). In other words the language itself only knows two gates: a general single-qubit gate U and the two-qubit gate CX.",
      "The general gate is defined as U(θ, φ, λ) = RZ(φ) RY(θ) RZ(λ), which is the rotation-sequence idea from the Bloch sphere section written as a formula. Every other gate is defined in terms of U and CX in a standard header file named qelib1.inc. In the version described in the 2017 paper, that header defines the hardware primitives u3, u2, u1, cx and id, the standard gates x, y, z, h, s, sdg, t and tdg, the rotations rx, ry and rz, and composite gates including cz, cy, ch, ccx, crz, cu1 and cu3. Tools such as Qiskit ship their own version of this file with some extra gates.",
      "Measurement is written as measure q -> c;, which measures qubits in the standard basis and stores the results in classical bits. The barrier instruction tells the compiler not to move gates across that line, which is useful when you want to keep a circuit's structure intact for teaching or for timing experiments. If you export a circuit from the builder and open it in another tool, these are the lines to look for first.",
      "Qiskit's own circuit library lists the same gates as Python classes, such as HGate, CXGate, CCXGate and SwapGate, grouped by how many qubits they act on. The library notes that these standard gates are reversible unitary gates with methods that return their matrix, their powers and controlled versions of them. The one-line Qiskit calls in each entry below, such as qc.h(0) and qc.cx(0, 1), add these gates to a circuit.",
    ],
  },
  {
    id: "mistakes",
    heading: "Common mistakes and how to avoid them",
    paragraphs: [
      "Reading bitstrings in the wrong order is the most frequent problem. If a Bell-state circuit gives 00 and 11 in both tools, ordering does not matter, but if you build a circuit that should output 01 and you see 10 in Qiskit, the circuit is probably right and the display is reversed. Check the convention before you change any gates.",
      "The second mistake is treating a global phase as a real difference. RZ(π/2) and S differ by a global phase, so they produce exactly the same measurement statistics, even though their matrices look different. A global phase does start to matter when you turn a gate into a controlled gate, because the phase then applies only when the control is 1 and so becomes a relative phase. This is why controlled-RZ and the controlled phase gate are not the same.",
      "The third mistake is assuming that gates commute. X followed by Z is not the same as Z followed by X, and a CNOT followed by a Hadamard on the control is not the same as the reverse order. The identities in each entry are a reliable way to move gates past each other. If an identity is not listed, the safest assumption is that the order matters.",
      "The last mistake is forgetting the cost of composite gates. A Toffoli or a multi-controlled gate looks like one box in a diagram, but it can become many physical operations. If you are designing for real hardware, rewrite composite gates in terms of CNOT and single-qubit gates early, and look at the two-qubit gate count the builder reports after each change.",
    ],
  },
];

export const GATES_REFERENCES: Reference[] = [
  { label: "Barenco, Bennett, Cleve, DiVincenzo, Margolus, Shor, Sleator, Smolin and Weinfurter, Elementary gates for quantum computation, Physical Review A 52, 3457 (1995)", url: "https://arxiv.org/abs/quant-ph/9503016", note: "CNOT plus all one-qubit gates is universal; gate counts for controlled operations." },
  { label: "Dawson and Nielsen, The Solovay–Kitaev algorithm (2005)", url: "https://arxiv.org/abs/quant-ph/0505030", note: "Approximating any single-qubit gate from a finite set with sequences of length O(log^3.97(1/ε))." },
  { label: "Gottesman, The Heisenberg representation of quantum computers (1998)", url: "https://arxiv.org/abs/quant-ph/9807006", note: "The stabilizer description behind the classical simulation of Clifford circuits." },
  { label: "Amy, Maslov, Mosca and Roetteler, A meet-in-the-middle algorithm for fast synthesis of depth-optimal quantum circuits, IEEE TCAD 32(6) (2013)", url: "https://arxiv.org/abs/1206.0758", note: "Toffoli over Clifford+T with T depth three." },
  { label: "Cross, Bishop, Smolin and Gambetta, Open Quantum Assembly Language (2017)", url: "https://arxiv.org/abs/1707.03429", note: "Built-in U and CX gates, the definition of U, qelib1.inc, measure and barrier." },
  { label: "IBM Quantum documentation, Native gates and operations", url: "https://docs.quantum.ibm.com/guides/native-gates", note: "Native gate sets of the Heron and Eagle processor families." },
  { label: "IBM Quantum documentation, Transpiler stages", url: "https://quantum.cloud.ibm.com/docs/guides/transpiler-stages", note: "Init, layout, routing, translation, optimization and scheduling; SWAP and Toffoli costs in CNOTs." },
  { label: "Qiskit API documentation, Circuit library", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/circuit_library", note: "Standard gate classes such as HGate, CXGate and CCXGate." },
];
