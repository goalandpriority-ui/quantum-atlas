import { Circuit, GateId, circuit, H, X, Z, S, CX, CCX, RY } from "../quantum/sim";

export type Challenge = {
  id: string;
  title: string;
  level: "Easy" | "Medium" | "Hard";
  n: number;
  init: number[];
  goal: string;
  target: [number, number][];
  maxGates: number;
  forbid?: GateId[];
  hint: string;
  solution: Circuit;
  why: string;
};

const r = Math.SQRT1_2;
const basis = (n: number, idx: number): [number, number][] => Array.from({ length: 1 << n }, (_, i) => [i === idx ? 1 : 0, 0] as [number, number]);
const uniform = (n: number): [number, number][] => Array.from({ length: 1 << n }, () => [1 / Math.sqrt(1 << n), 0] as [number, number]);

export const challenges: Challenge[] = [
  {
    id: "flip", title: "Flip a bit", level: "Easy", n: 1, init: [0],
    goal: "Turn |0⟩ into |1⟩.", target: basis(1, 1), maxGates: 1,
    hint: "The quantum NOT gate is the Pauli-X.", solution: circuit(1, [[X(0)]]),
    why: "X is the quantum version of a classical NOT. It is the simplest useful gate.",
  },
  {
    id: "coin", title: "A fair coin", level: "Easy", n: 1, init: [0],
    goal: "Put the qubit in an equal superposition (|0⟩ + |1⟩)/√2.", target: [[r, 0], [r, 0]], maxGates: 1,
    hint: "One gate does it.", solution: circuit(1, [[H(0)]]),
    why: "The Hadamard gate creates an equal superposition from |0⟩.",
  },
  {
    id: "minus", title: "The minus state", level: "Easy", n: 1, init: [0],
    goal: "Prepare (|0⟩ − |1⟩)/√2 using at most 2 gates.", target: [[r, 0], [-r, 0]], maxGates: 2,
    hint: "Flip first, then create superposition.", solution: circuit(1, [[X(0)], [H(0)]]),
    why: "The minus state has the same measurement probabilities as the plus state, but a different phase. Phase matters for interference.",
  },
  {
    id: "phase-i", title: "A quarter-turn of phase", level: "Medium", n: 1, init: [0],
    goal: "Prepare (|0⟩ + i|1⟩)/√2 using at most 2 gates.", target: [[r, 0], [0, r]], maxGates: 2,
    hint: "Superposition first, then a phase gate that multiplies |1⟩ by i.", solution: circuit(1, [[H(0)], [S(0)]]),
    why: "The S gate adds a quarter-turn of phase to |1⟩. This state points along the Y axis of the Bloch sphere.",
  },
  {
    id: "five-zero-one", title: "Write 101", level: "Easy", n: 3, init: [0, 0, 0],
    goal: "Prepare the basis state |101⟩ using at most 2 gates.", target: basis(3, 0b101), maxGates: 2,
    hint: "Two independent flips can go in the same column.", solution: circuit(3, [[X(0), X(2)]]),
    why: "Setting a classical register uses X gates, exactly like setting bits.",
  },
  {
    id: "all-four", title: "Four-way superposition", level: "Easy", n: 2, init: [0, 0],
    goal: "Make all four two-qubit outcomes equally likely, with equal phases, using at most 2 gates.", target: uniform(2), maxGates: 2,
    hint: "One gate per qubit.", solution: circuit(2, [[H(0), H(1)]]),
    why: "n Hadamards give 2^n equally likely outcomes. This is the starting point of many algorithms.",
  },
  {
    id: "bell", title: "Make a Bell pair", level: "Medium", n: 2, init: [0, 0],
    goal: "Prepare (|00⟩ + |11⟩)/√2 using at most 2 gates.", target: [[r, 0], [0, 0], [0, 0], [r, 0]], maxGates: 2,
    hint: "Superposition on one qubit, then a two-qubit gate.", solution: circuit(2, [[H(0)], [CX(0, 1)]]),
    why: "Entanglement needs a two-qubit gate. H then CNOT is the standard recipe.",
  },
  {
    id: "singlet", title: "The singlet state", level: "Hard", n: 2, init: [0, 0],
    goal: "Prepare (|01⟩ − |10⟩)/√2 using at most 4 gates.", target: [[0, 0], [r, 0], [-r, 0], [0, 0]], maxGates: 4,
    hint: "Start from the minus state on one qubit, entangle, then fix the other qubit.", solution: circuit(2, [[X(0)], [H(0)], [CX(0, 1)], [X(1)]]),
    why: "The singlet is a Bell state with a minus sign. It is unchanged under identical rotations of both qubits.",
  },
  {
    id: "ghz", title: "Three-qubit GHZ", level: "Medium", n: 3, init: [0, 0, 0],
    goal: "Prepare (|000⟩ + |111⟩)/√2 using at most 3 gates.", target: [[r, 0], ...Array.from({ length: 6 }, () => [0, 0] as [number, number]), [r, 0]], maxGates: 3,
    hint: "One Hadamard and two CNOTs.", solution: circuit(3, [[H(0)], [CX(0, 1)], [CX(1, 2)]]),
    why: "Chaining CNOTs spreads entanglement across more qubits.",
  },
  {
    id: "swap-no-swap", title: "Swap without a SWAP", level: "Medium", n: 2, init: [1, 0],
    goal: "Starting from |10⟩, reach |01⟩ without using the SWAP gate, in at most 3 gates.", target: basis(2, 0b01), maxGates: 3, forbid: ["SWAP"],
    hint: "Alternate the direction of the CNOTs.", solution: circuit(2, [[CX(0, 1)], [CX(1, 0)], [CX(0, 1)]], [1, 0]),
    why: "Three CNOTs make a SWAP. Hardware compilers do this all the time.",
  },
  {
    id: "and", title: "Quantum AND", level: "Easy", n: 3, init: [1, 1, 0],
    goal: "Starting from |110⟩, compute the AND of the first two bits into the third qubit in one gate.", target: basis(3, 0b111), maxGates: 1,
    hint: "You need a gate with two controls.", solution: circuit(3, [[CCX(0, 1, 2)]], [1, 1, 0]),
    why: "The Toffoli gate is a reversible AND, and it is universal for classical logic.",
  },
  {
    id: "rotate", title: "Tilt by 60 degrees", level: "Medium", n: 1, init: [0],
    goal: "Prepare cos(π/6)|0⟩ + sin(π/6)|1⟩ using one rotation gate.", target: [[Math.cos(Math.PI / 6), 0], [Math.sin(Math.PI / 6), 0]], maxGates: 1,
    hint: "A rotation about the Y axis by π/3. Set the angle first.", solution: circuit(1, [[RY(0, Math.PI / 3)]]),
    why: "Rotation gates move the state to any point on the Bloch sphere, which is how algorithms prepare custom inputs.",
  },
];
