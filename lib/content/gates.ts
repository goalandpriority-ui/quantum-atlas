import type { GateId } from "../quantum/sim";

export type GateInfo = {
  slug: string;
  id: GateId;
  name: string;
  symbol: string;
  qubits: number;
  kind: string;
  oneLine: string;
  matrix: string[];
  effects: { input: string; output: string }[];
  explain: string[];
  identities: string[];
  uses: string[];
  qiskit: string;
  qasm: string;
  related: string[];
  faq: { q: string; a: string }[];
};

export const GATES_REVIEWED = "November 2026";

export const gates: GateInfo[] = [
  {
    slug: "h", id: "H", name: "Hadamard gate", symbol: "H", qubits: 1, kind: "Superposition",
    oneLine: "Turns a definite 0 or 1 into an equal superposition, and back again.",
    matrix: ["1/√2 · [ 1   1 ]", "       [ 1  −1 ]"],
    effects: [{ input: "|0⟩", output: "(|0⟩ + |1⟩)/√2" }, { input: "|1⟩", output: "(|0⟩ − |1⟩)/√2" }],
    explain: [
      "The Hadamard gate is the standard way to start a quantum computation. Applied to |0⟩ it gives equal amplitude to 0 and 1. Applied to |1⟩ it gives the same probabilities but with a minus sign on the |1⟩ part, which is a different state.",
      "It swaps the Z basis (0 and 1) with the X basis (plus and minus). That is why H sandwiches appear so often: H, then a Z, then H acts like an X.",
    ],
    identities: ["H·H = I (it undoes itself)", "H·Z·H = X and H·X·H = Z", "H·S·H = a rotation by 90° about the X axis, up to a global phase"],
    uses: ["Creating superposition at the start of nearly every algorithm", "Interference steps in Grover, Deutsch–Jozsa and Bernstein–Vazirani", "Basis changes before measuring in the X basis"],
    qiskit: "qc.h(0)", qasm: "h q[0];", related: ["x", "z", "cx"],
    faq: [{ q: "Is the Hadamard gate its own inverse?", a: "Yes. Applying it twice returns the original state exactly." }],
  },
  {
    slug: "x", id: "X", name: "Pauli-X gate (quantum NOT)", symbol: "X", qubits: 1, kind: "Bit flip",
    oneLine: "Swaps the amplitudes of |0⟩ and |1⟩, the quantum version of NOT.",
    matrix: ["[ 0  1 ]", "[ 1  0 ]"],
    effects: [{ input: "|0⟩", output: "|1⟩" }, { input: "|1⟩", output: "|0⟩" }],
    explain: ["On a definite state X is exactly a classical NOT. On a superposition it swaps the two amplitudes. On the Bloch sphere it is a half-turn about the X axis."],
    identities: ["X·X = I", "X = H·Z·H", "X = RX(π) up to a global phase"],
    uses: ["Setting a register to a starting value", "Flipping controls so a gate acts on 0 instead of 1", "Building oracles"],
    qiskit: "qc.x(0)", qasm: "x q[0];", related: ["h", "cx", "ccx"],
    faq: [{ q: "Is X the same as NOT?", a: "On computational basis states yes. On superpositions it also acts, swapping the two amplitudes." }],
  },
  {
    slug: "y", id: "Y", name: "Pauli-Y gate", symbol: "Y", qubits: 1, kind: "Bit and phase flip",
    oneLine: "Flips the bit and adds a phase of ±i, a half-turn about the Y axis.",
    matrix: ["[ 0  −i ]", "[ i   0 ]"],
    effects: [{ input: "|0⟩", output: "i|1⟩" }, { input: "|1⟩", output: "−i|0⟩" }],
    explain: ["Y equals i·X·Z. It does both a bit flip and a phase flip, and it is the third of the Pauli gates together with X and Z. Any single-qubit error can be written as a mix of I, X, Y and Z, which is why error correction focuses on them."],
    identities: ["Y·Y = I", "Y = i·X·Z", "Y = RY(π) up to a global phase"],
    uses: ["Modelling errors", "Completing the set of Pauli rotations", "Measuring in the Y basis with the help of S† and H"],
    qiskit: "qc.y(0)", qasm: "y q[0];", related: ["x", "z", "ry"],
    faq: [{ q: "Why is Y used less than X and Z?", a: "Algorithms can usually be written with X and Z flips and rotations, so Y shows up mostly in analysis and error models." }],
  },
  {
    slug: "z", id: "Z", name: "Pauli-Z gate (phase flip)", symbol: "Z", qubits: 1, kind: "Phase flip",
    oneLine: "Leaves |0⟩ alone and multiplies |1⟩ by −1. Probabilities do not change, but interference does.",
    matrix: ["[ 1   0 ]", "[ 0  −1 ]"],
    effects: [{ input: "|0⟩", output: "|0⟩" }, { input: "|1⟩", output: "−|1⟩" }, { input: "|+⟩", output: "|−⟩" }],
    explain: ["Z has no visible effect on a basis state, which is why it can seem useless at first. Its power is on superpositions: it turns the plus state into the minus state, and those two are fully distinguishable after a Hadamard."],
    identities: ["Z·Z = I", "Z = H·X·H", "Z = S·S", "Z = RZ(π) up to a global phase"],
    uses: ["Phase kickback in oracles", "Marking a state in Grover’s algorithm", "Correcting phase errors in teleportation"],
    qiskit: "qc.z(0)", qasm: "z q[0];", related: ["h", "s", "cz"],
    faq: [{ q: "If Z changes no probabilities, why does it matter?", a: "Because a later Hadamard turns the changed phase into a changed probability. The H–Z–H example in the builder shows it." }],
  },
  {
    slug: "s", id: "S", name: "S gate (√Z)", symbol: "S", qubits: 1, kind: "Phase",
    oneLine: "A quarter-turn of phase: |1⟩ is multiplied by i.",
    matrix: ["[ 1  0 ]", "[ 0  i ]"],
    effects: [{ input: "|0⟩", output: "|0⟩" }, { input: "|1⟩", output: "i|1⟩" }, { input: "|+⟩", output: "(|0⟩ + i|1⟩)/√2" }],
    explain: ["S is the square root of Z, so two S gates make a Z. It is a Clifford gate, which means it is cheap in most error-correction schemes."],
    identities: ["S·S = Z", "S·S† = I", "S = T·T"],
    uses: ["Changing measurement basis to Y", "Building Clifford circuits", "Creating complex amplitudes"],
    qiskit: "qc.s(0)", qasm: "s q[0];", related: ["sdg", "t", "z"],
    faq: [{ q: "What is a Clifford gate?", a: "A gate that maps Pauli operators to Pauli operators. Circuits of only Clifford gates can be simulated efficiently on a classical computer, so a non-Clifford gate such as T is needed for universal quantum computing." }],
  },
  {
    slug: "sdg", id: "SDG", name: "S-dagger gate", symbol: "S†", qubits: 1, kind: "Phase",
    oneLine: "The inverse of S: |1⟩ is multiplied by −i.",
    matrix: ["[ 1   0 ]", "[ 0  −i ]"],
    effects: [{ input: "|1⟩", output: "−i|1⟩" }, { input: "|+⟩", output: "(|0⟩ − i|1⟩)/√2" }],
    explain: ["S† undoes S. It is used to rotate the Y basis onto the Z basis before measuring."],
    identities: ["S·S† = I", "S†·S† = Z"],
    uses: ["Undoing an S", "Measuring in the Y basis (S† then H then measure)"],
    qiskit: "qc.sdg(0)", qasm: "sdg q[0];", related: ["s", "z"],
    faq: [{ q: "Why have a dagger gate at all?", a: "Every unitary gate has an inverse, and circuits often need to run an operation backwards, as in uncomputation." }],
  },
  {
    slug: "t", id: "T", name: "T gate (π/8 gate)", symbol: "T", qubits: 1, kind: "Phase",
    oneLine: "An eighth-turn of phase. The gate that makes the Clifford set universal.",
    matrix: ["[ 1   0        ]", "[ 0   e^(iπ/4) ]"],
    effects: [{ input: "|1⟩", output: "e^(iπ/4)|1⟩" }],
    explain: ["T is the square root of S. Clifford gates plus T can approximate any single-qubit operation to any accuracy, which is why the T count is the standard cost measure in fault-tolerant estimates. In most error-correction schemes each T gate needs a costly extra resource called a magic state."],
    identities: ["T·T = S", "T·T† = I", "T⁸ = I"],
    uses: ["Universal gate sets", "Resource estimates for fault-tolerant machines", "Quantum Fourier transforms"],
    qiskit: "qc.t(0)", qasm: "t q[0];", related: ["tdg", "s", "ccx"],
    faq: [{ q: "Why do people count T gates?", a: "In error-corrected machines T gates are far more expensive than Clifford gates, so the T count roughly sets the cost of an algorithm." }],
  },
  {
    slug: "tdg", id: "TDG", name: "T-dagger gate", symbol: "T†", qubits: 1, kind: "Phase",
    oneLine: "The inverse of T: an eighth-turn of phase in the opposite direction.",
    matrix: ["[ 1   0         ]", "[ 0   e^(−iπ/4) ]"],
    effects: [{ input: "|1⟩", output: "e^(−iπ/4)|1⟩" }],
    explain: ["T† undoes T. It appears in the standard decomposition of the Toffoli gate, which uses both T and T† gates."],
    identities: ["T·T† = I", "T†·T† = S†"],
    uses: ["Toffoli decomposition", "Undoing a T"],
    qiskit: "qc.tdg(0)", qasm: "tdg q[0];", related: ["t", "ccx"],
    faq: [{ q: "Does T† cost the same as T?", a: "In standard schemes yes, both count towards the T count." }],
  },
  {
    slug: "rx", id: "RX", name: "RX rotation", symbol: "Rx(θ)", qubits: 1, kind: "Rotation",
    oneLine: "Rotates the qubit by an angle θ about the X axis of the Bloch sphere.",
    matrix: ["[ cos(θ/2)     −i·sin(θ/2) ]", "[ −i·sin(θ/2)    cos(θ/2)  ]"],
    effects: [{ input: "|0⟩, θ = π", output: "−i|1⟩" }, { input: "|0⟩, θ = π/2", output: "(|0⟩ − i|1⟩)/√2" }],
    explain: ["Rotation gates give a continuous knob. RX at θ = π is an X gate up to a global phase. Variational algorithms tune the angles to minimise a cost function."],
    identities: ["RX(θ)·RX(−θ) = I", "RX(π) = −i·X"],
    uses: ["Variational circuits", "Preparing arbitrary single-qubit states", "Pulse-level calibration"],
    qiskit: "qc.rx(theta, 0)", qasm: "rx(theta) q[0];", related: ["ry", "rz", "x"],
    faq: [{ q: "Why θ/2 inside the cosine?", a: "A Bloch-sphere rotation by θ corresponds to a state rotation by θ/2, because states of opposite Bloch direction are orthogonal, a half-angle apart in state space." }],
  },
  {
    slug: "ry", id: "RY", name: "RY rotation", symbol: "Ry(θ)", qubits: 1, kind: "Rotation",
    oneLine: "Rotates about the Y axis. Real amplitudes only, so it is the easiest way to prepare a state with chosen probabilities.",
    matrix: ["[ cos(θ/2)  −sin(θ/2) ]", "[ sin(θ/2)   cos(θ/2) ]"],
    effects: [{ input: "|0⟩", output: "cos(θ/2)|0⟩ + sin(θ/2)|1⟩" }],
    explain: ["RY(θ) on |0⟩ gives a state with probability sin²(θ/2) of reading 1. It is the usual way to load a single number into a qubit, and the builder’s teleportation example uses RY(π/3) as the message."],
    identities: ["RY(θ)·RY(−θ) = I", "RY(π/2)·|0⟩ = |+⟩"],
    uses: ["State preparation", "Amplitude encoding", "Ansatz circuits"],
    qiskit: "qc.ry(theta, 0)", qasm: "ry(theta) q[0];", related: ["rx", "rz", "h"],
    faq: [{ q: "How do I get a 30% chance of reading 1?", a: "Choose θ so that sin²(θ/2) = 0.3, which gives θ ≈ 1.159 radians." }],
  },
  {
    slug: "rz", id: "RZ", name: "RZ rotation", symbol: "Rz(θ)", qubits: 1, kind: "Rotation",
    oneLine: "Rotates about the Z axis, which changes relative phase and leaves probabilities alone.",
    matrix: ["[ e^(−iθ/2)   0        ]", "[ 0        e^(iθ/2) ]"],
    effects: [{ input: "|+⟩, θ = π/2", output: "a state on the equator, a quarter-turn from |+⟩" }],
    explain: ["RZ is a pure phase rotation. On many real devices it is implemented in software by changing the reference frame, so it is nearly free and error-free."],
    identities: ["RZ(π) = −i·Z", "RZ(θ) differs from a phase gate only by a global phase"],
    uses: ["Phase control", "Virtual Z gates on hardware", "Quantum Fourier transform pieces"],
    qiskit: "qc.rz(theta, 0)", qasm: "rz(theta) q[0];", related: ["rx", "ry", "z", "cp"],
    faq: [{ q: "Why is RZ often free on hardware?", a: "Because it can be absorbed into the phase of later drive pulses, so no physical operation is needed." }],
  },
  {
    slug: "cx", id: "CX", name: "CNOT gate (controlled-X)", symbol: "CX", qubits: 2, kind: "Entangling",
    oneLine: "Flips the target qubit only when the control qubit is 1. With a Hadamard it creates entanglement.",
    matrix: ["[ 1 0 0 0 ]", "[ 0 1 0 0 ]", "[ 0 0 0 1 ]", "[ 0 0 1 0 ]"],
    effects: [{ input: "|00⟩", output: "|00⟩" }, { input: "|10⟩", output: "|11⟩" }, { input: "|+0⟩", output: "(|00⟩ + |11⟩)/√2" }],
    explain: ["CNOT is the workhorse two-qubit gate. On basis states it is a classical XOR: the target becomes control XOR target. On superpositions it creates entanglement.", "Together with single-qubit gates, CNOT is universal for quantum computing. Many hardware platforms implement a CNOT or an equivalent such as CZ or iSWAP natively, so counting two-qubit gates is a good way to estimate error."],
    identities: ["CX·CX = I", "CX with H on both sides of the target = CZ", "Three alternating CX gates = SWAP"],
    uses: ["Creating Bell and GHZ states", "Parity checks in error correction", "Oracles"],
    qiskit: "qc.cx(0, 1)", qasm: "cx q[0],q[1];", related: ["cz", "swap", "ccx", "h"],
    faq: [{ q: "In this builder, which click is the control?", a: "The first qubit you click is the control and the second is the target, both in the same column." }],
  },
  {
    slug: "cz", id: "CZ", name: "Controlled-Z gate", symbol: "CZ", qubits: 2, kind: "Entangling",
    oneLine: "Flips the sign of |11⟩ only. Symmetric: it does not matter which qubit is the control.",
    matrix: ["[ 1 0 0  0 ]", "[ 0 1 0  0 ]", "[ 0 0 1  0 ]", "[ 0 0 0 −1 ]"],
    effects: [{ input: "|11⟩", output: "−|11⟩" }, { input: "|++⟩", output: "(|00⟩ + |01⟩ + |10⟩ − |11⟩)/2" }],
    explain: ["CZ adds a phase of −1 to the one basis state where both qubits are 1. Because of that symmetry, many superconducting devices use CZ as their native gate. It is also the oracle in the two-qubit Grover example."],
    identities: ["CZ = (I⊗H)·CX·(I⊗H)", "CZ·CZ = I"],
    uses: ["Native gate on some hardware", "Oracles in Grover search", "Cluster states"],
    qiskit: "qc.cz(0, 1)", qasm: "cz q[0],q[1];", related: ["cx", "z", "cp"],
    faq: [{ q: "Is CZ different from CNOT?", a: "They are equivalent up to Hadamards on the target. Which one is native depends on the hardware." }],
  },
  {
    slug: "cp", id: "CP", name: "Controlled-phase gate", symbol: "CP(θ)", qubits: 2, kind: "Entangling",
    oneLine: "Multiplies |11⟩ by e^(iθ). The building block of the quantum Fourier transform.",
    matrix: ["[ 1 0 0 0      ]", "[ 0 1 0 0      ]", "[ 0 0 1 0      ]", "[ 0 0 0 e^(iθ) ]"],
    effects: [{ input: "|11⟩", output: "e^(iθ)|11⟩" }],
    explain: ["CP generalises CZ, which is CP at θ = π. The QFT uses a ladder of CP gates with halving angles. This builder exports CP to OpenQASM 2.0 as cu1, the name used by that version."],
    identities: ["CP(π) = CZ", "CP(θ) is symmetric in its two qubits"],
    uses: ["Quantum Fourier transform", "Phase estimation", "Shor’s algorithm"],
    qiskit: "qc.cp(theta, 0, 1)", qasm: "cu1(theta) q[0],q[1];", related: ["cz", "rz"],
    faq: [{ q: "Why does QASM use cu1 here?", a: "OpenQASM 2.0 had no cp gate in its core library; cu1 is the same operation." }],
  },
  {
    slug: "swap", id: "SWAP", name: "SWAP gate", symbol: "SWAP", qubits: 2, kind: "Permutation",
    oneLine: "Exchanges the states of two qubits.",
    matrix: ["[ 1 0 0 0 ]", "[ 0 0 1 0 ]", "[ 0 1 0 0 ]", "[ 0 0 0 1 ]"],
    effects: [{ input: "|01⟩", output: "|10⟩" }, { input: "|10⟩", output: "|01⟩" }],
    explain: ["SWAP is built from three CNOTs. On hardware where only some pairs of qubits can interact, compilers insert SWAPs to bring distant qubits together, and each one costs three two-qubit gates."],
    identities: ["SWAP = CX(0,1)·CX(1,0)·CX(0,1)", "SWAP·SWAP = I"],
    uses: ["Routing on limited connectivity", "Reordering outputs of the QFT"],
    qiskit: "qc.swap(0, 1)", qasm: "swap q[0],q[1];", related: ["cx"],
    faq: [{ q: "Does SWAP create entanglement?", a: "No. It only exchanges two qubits, so a product state stays a product state." }],
  },
  {
    slug: "ccx", id: "CCX", name: "Toffoli gate (CCX)", symbol: "CCX", qubits: 3, kind: "Reversible logic",
    oneLine: "Flips the target only when both controls are 1: a reversible AND.",
    matrix: ["8×8 identity, except that the |110⟩ and |111⟩ rows are swapped"],
    effects: [{ input: "|110⟩", output: "|111⟩" }, { input: "|111⟩", output: "|110⟩" }, { input: "any other basis state", output: "unchanged" }],
    explain: ["The Toffoli gate shows that classical logic fits inside quantum computing. It needs six CNOTs and several T gates in its standard decomposition, so it is expensive on early hardware."],
    identities: ["CCX·CCX = I", "With the target at 0, the output is control1 AND control2"],
    uses: ["Reversible arithmetic", "Error-correction syndrome logic", "Grover oracles on more qubits"],
    qiskit: "qc.ccx(0, 1, 2)", qasm: "ccx q[0],q[1],q[2];", related: ["cx", "t", "x"],
    faq: [{ q: "Is the Toffoli gate universal?", a: "For classical reversible computation yes. With the Hadamard it is universal for quantum computation." }],
  },
  {
    slug: "m", id: "M", name: "Measurement", symbol: "M", qubits: 1, kind: "Readout",
    oneLine: "Reads a qubit and returns 0 or 1 with probabilities set by the amplitudes.",
    matrix: ["Not a unitary gate: probabilities are |amplitude|²"],
    effects: [{ input: "(|0⟩ + |1⟩)/√2", output: "0 or 1, 50% each, and the qubit is then in that state" }],
    explain: ["Measurement is where quantum becomes classical. In this builder, measurement gates choose which qubits appear in the shot histogram. If you place none, all qubits are read at the end. The simulator does not model mid-circuit measurement followed by classical control."],
    identities: ["Measuring in another basis = apply a basis-change gate first (H for X, S† then H for Y)"],
    uses: ["Producing the final answer", "Sampling output distributions"],
    qiskit: "qc.measure(0, 0)", qasm: "measure q[0] -> c[0];", related: ["h"],
    faq: [{ q: "Can I measure in the middle of the circuit here?", a: "A measurement gate selects what is read out at the end. The simulator keeps the full ideal state, so use the deferred-measurement trick shown in the teleportation example for protocols that need mid-circuit logic." }],
  },
];

export function getGate(slug: string) {
  return gates.find((g) => g.slug === slug);
}
