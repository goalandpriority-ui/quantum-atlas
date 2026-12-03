import type { LessonBlock } from "./lessonTypes";
import type { Op } from "../quantum/sim";
import { circuit, g } from "./lessonBuild";

// Shared interactive circuits. Lessons reference these as C.<name>.
// Qubit 0 is the top wire in the drawing; result strings are shown Qiskit-style (q0 rightmost).

const ccz = (a: number, b: number, c: number): Op[][] => [[g.H(c)], [g.CCX(a, b, c)], [g.H(c)]];

// Grover on 3 qubits, marked item |101> (q2=1, q1=0, q0=1). k iterations.
const grover3 = (k: number): Op[][] => {
  const cols: Op[][] = [[g.H(0), g.H(1), g.H(2)]];
  for (let i = 0; i < k; i++) {
    cols.push([g.X(1), g.H(2)], [g.CCX(0, 1, 2)], [g.H(2), g.X(1)]);
    cols.push([g.H(0), g.H(1), g.H(2)], [g.X(0), g.X(1), g.X(2)]);
    cols.push(...ccz(0, 1, 2));
    cols.push([g.X(0), g.X(1), g.X(2)], [g.H(0), g.H(1), g.H(2)]);
  }
  return cols;
};


// Quantum Fourier transform on n qubits (Qiskit bit order), including the final swaps.
const qftCols = (n: number): Op[][] => {
  const cols: Op[][] = [];
  for (let j = n - 1; j >= 0; j--) {
    cols.push([g.H(j)]);
    for (let k = j - 1; k >= 0; k--) cols.push([g.CP(k, j, Math.PI / 2 ** (j - k))]);
  }
  for (let a = 0; a < Math.floor(n / 2); a++) cols.push([g.SWAP(a, n - 1 - a)]);
  return cols;
};

// Inverse QFT on qubits 0..n-1 (reverse of qftCols with negated angles).
const iqftCols = (n: number): Op[][] => {
  const fwd = qftCols(n);
  return fwd
    .slice()
    .reverse()
    .map((col) => col.map((op) => (op.id === "CP" ? { ...op, angle: -(op.angle as number) } : op)));
};

// Phase estimation of a phase gate with eigenphase 2*pi*phi on |1>, using t counting qubits (0..t-1) and the target on qubit t.
const qpeCols = (t: number, theta: number): Op[][] => {
  const cols: Op[][] = [[g.X(t)], Array.from({ length: t }, (_, j) => g.H(j))];
  for (let j = 0; j < t; j++) cols.push([g.CP(j, t, theta * 2 ** j)]);
  cols.push(...iqftCols(t));
  return cols;
};

export const C: Record<string, LessonBlock> = {
  coin: circuit({
    title: "One Hadamard: a fair quantum coin",
    n: 1,
    cols: [[g.H(0)]],
    predict: "Starting from |0⟩, one H gate. What fractions of 0 and 1 do you expect over many shots?",
    explain: "H turns |0⟩ into (|0⟩+|1⟩)/√2, so each outcome has probability 1/2. Every single shot gives a definite 0 or 1; only the long-run fractions show the 50/50 split. The red ticks mark the exact 50% value, and the blue bars wobble around it by shot noise.",
  }),
  xflip: circuit({
    title: "X gate: the quantum NOT",
    n: 1,
    cols: [[g.X(0)]],
    predict: "X swaps |0⟩ and |1⟩. What do you expect to read out?",
    explain: "The state is exactly |1⟩, so every shot returns 1 and no randomness appears. A basis state is not a superposition, so measuring it is deterministic.",
  }),
  hh: circuit({
    title: "H then H: interference undoes the superposition",
    n: 1,
    cols: [[g.H(0)], [g.H(0)]],
    predict: "Two Hadamards in a row. If H made the qubit truly random, a second H should keep it random. Does it?",
    explain: "H is its own inverse, so H·H = I and the qubit returns to |0⟩: probability of 0 is 100%. The two paths to |1⟩ carry opposite signs and cancel (destructive interference), while the paths to |0⟩ add (constructive). A classical coin flipped twice would stay 50/50.",
  }),
  hzh: circuit({
    title: "H, Z, H: a phase becomes a bit",
    n: 1,
    cols: [[g.H(0)], [g.Z(0)], [g.H(0)]],
    predict: "Z does nothing to |0⟩ and only flips the sign of |1⟩. Sandwiched between two H gates, will it matter?",
    explain: "H gives |+⟩, Z turns it into |−⟩ (a pure sign change, invisible to measurement on its own), and the final H maps |−⟩ to |1⟩. Result: 1 with probability 100%. The relative phase has been converted into a measurable bit, which is the core trick behind interference-based algorithms.",
  }),
  hth: circuit({
    title: "H, T, H: a partial phase",
    n: 1,
    cols: [[g.H(0)], [g.T(0)], [g.H(0)]],
    predict: "T adds a 45° phase (π/4) to |1⟩. Halfway between 'no phase' (result 0) and 'sign flip' (result 1). Guess the split.",
    explain: "The exact probabilities are P(0) = cos²(π/8) ≈ 0.8536 and P(1) = sin²(π/8) ≈ 0.1464. A phase of φ gives P(1) = sin²(φ/2), so φ = π (Z) gives 1 and φ = π/4 gives 0.146.",
  }),
  ry: circuit({
    title: "RY(π/3): rotating the Bloch vector",
    n: 1,
    cols: [[g.RY(0, Math.PI / 3)]],
    predict: "RY(θ) rotates the Bloch vector by θ about the y axis. For θ = π/3 (60°), P(1) = sin²(θ/2). Estimate it.",
    explain: "sin²(π/6) = 0.25, so about 25% of shots read 1 and 75% read 0. Rotation gates let you dial in any probability, which is how variational algorithms encode numbers into amplitudes.",
  }),
  uniform3: circuit({
    title: "H on three qubits: 8 equal outcomes",
    n: 3,
    cols: [[g.H(0), g.H(1), g.H(2)]],
    predict: "Three qubits, one H each. How many distinct outcomes will you see, and how likely is each?",
    explain: "The register holds all 2³ = 8 basis states with amplitude 1/√8, so each bitstring has probability 12.5%. Three gates created eight amplitudes: the register's state space grows exponentially while the gate count grows linearly. A measurement still returns only one string per shot.",
  }),
  bell: circuit({
    title: "Bell pair: H then CNOT",
    n: 2,
    cols: [[g.H(0)], [g.CX(0, 1)]],
    predict: "H puts qubit 0 in superposition; CNOT copies its value onto qubit 1 as an XOR. Which of 00, 01, 10, 11 can appear?",
    explain: "Only 00 and 11 appear, about half each; 01 and 10 never do. Each qubit alone looks like a fair coin, but the two always agree. That correlation is the entangled state (|00⟩+|11⟩)/√2. The single-shot results are random, the agreement is not.",
  }),
  ghz: circuit({
    title: "GHZ state across three qubits",
    n: 3,
    cols: [[g.H(0)], [g.CX(0, 1)], [g.CX(1, 2)]],
    predict: "Extend the Bell circuit with one more CNOT. Which strings appear now?",
    explain: "Only 000 and 111, each near 50%. All three qubits agree in every shot, though none of them is individually predictable. The chain of CNOTs spreads one qubit's fate across the whole register.",
  }),
  toffoli: circuit({
    title: "Toffoli (CCX) with both controls set",
    n: 3,
    cols: [[g.X(0), g.X(1)], [g.CCX(0, 1, 2)]],
    predict: "X on qubits 0 and 1 sets both controls to 1. What does the Toffoli do to qubit 2?",
    explain: "Qubit 2 flips from 0 to 1, so every shot reads 111. Remove either X and the target stays 0. The Toffoli is a reversible AND gate: target ⊕= (control₁ AND control₂).",
  }),
  czAsCx: circuit({
    title: "CZ sandwiched by H equals CNOT",
    n: 2,
    cols: [[g.X(0), g.H(1)], [g.CZ(0, 1)], [g.H(1)]],
    predict: "Qubit 0 is set to 1. Wrapping CZ in Hadamards on the target should behave like a CNOT. What is the final string?",
    explain: "The result is 11: the control (1) flipped the target. CZ only changes a phase when both qubits are 1; the Hadamards convert that phase change into a bit flip, so H·CZ·H = CNOT. This identity is why hardware with native CZ can still run CNOT circuits.",
  }),
  kickback: circuit({
    title: "Phase kickback",
    n: 2,
    cols: [[g.X(1)], [g.H(0), g.H(1)], [g.CX(0, 1)], [g.H(0), g.H(1)]],
    predict: "Qubit 1 is prepared in |−⟩ and used as the target of a CNOT. The target is untouched by a CNOT on |−⟩ (it only gets a sign). Which qubit changes?",
    explain: "The result is 11. The CNOT leaves |−⟩ unchanged, but its eigenvalue −1 is 'kicked back' as a phase onto the control, turning |+⟩ into |−⟩; the final H reads that as 1 on qubit 0. Qubit 1 ends as 1 only because we undid its |−⟩ preparation. This is the mechanism inside Deutsch–Jozsa, Grover and phase estimation.",
  }),
  djBalanced: circuit({
    title: "Deutsch–Jozsa, balanced f(x) = x₀ ⊕ x₁",
    n: 3,
    cols: [[g.X(2)], [g.H(0), g.H(1), g.H(2)], [g.CX(0, 2)], [g.CX(1, 2)], [g.H(0), g.H(1)]],
    measure: [0, 1],
    predict: "Qubit 2 is the ancilla in |−⟩. Only the two input qubits are read out. If f is constant you would read 00. This f is balanced.",
    explain: "You read 11, never 00. One oracle call (here two CNOTs) tells a constant function from a balanced one with certainty; a classical algorithm needs up to 3 queries for two input bits in the worst case. The ancilla is not measured.",
  }),
  djConstant: circuit({
    title: "Deutsch–Jozsa, constant f(x) = 0",
    n: 3,
    cols: [[g.X(2)], [g.H(0), g.H(1), g.H(2)], [g.H(0), g.H(1)]],
    measure: [0, 1],
    predict: "The oracle does nothing (f = 0 for every input). What do the input qubits read?",
    explain: "00 with certainty. With no oracle, the H gates cancel and the inputs go back to |00⟩. Compare with the balanced circuit, which gives 11: the readout differs in every shot, so one run decides.",
  }),
  bv: circuit({
    title: "Bernstein–Vazirani, secret s = 101",
    n: 4,
    cols: [[g.X(3)], [g.H(0), g.H(1), g.H(2), g.H(3)], [g.CX(0, 3)], [g.CX(2, 3)], [g.H(0), g.H(1), g.H(2)]],
    measure: [0, 1, 2],
    predict: "The oracle computes f(x) = s·x with CNOTs from qubits 0 and 2 into the ancilla. What does the 3-bit readout look like?",
    explain: "You read 101 with probability 100%: the secret string appears directly (q2 q1 q0 = 1 0 1). A classical solver needs 3 queries, one per bit; here one oracle call suffices because all the bits are extracted in parallel by interference.",
  }),
  grover1: circuit({
    title: "Grover, 3 qubits, one iteration",
    n: 3,
    cols: grover3(1),
    predict: "Eight items, one marked (101). A random guess succeeds 12.5% of the time. After one Grover iteration, what is P(101)?",
    explain: "P(101) = 0.78125 (25/32) in theory, so about 78% of shots read 101 and the rest is spread over the other seven strings. The oracle flipped the sign of 101; the diffuser reflected all amplitudes about their average, boosting the marked one.",
  }),
  grover2: circuit({
    title: "Grover, 3 qubits, two iterations",
    n: 3,
    cols: grover3(2),
    predict: "One more iteration. Does the success probability rise again?",
    explain: "P(101) ≈ 0.9453, close to the best possible for N = 8 (the optimum is about 2 iterations). A third iteration would overshoot and drop to about 0.33, because Grover rotates the state by a fixed angle each step and can pass the target.",
  }),
  grover3: circuit({
    title: "Grover, 3 qubits, three iterations (overshoot)",
    n: 3,
    cols: grover3(3),
    predict: "If two iterations were good, three should be better. Right?",
    explain: "P(101) falls to about 0.3301. Grover is a rotation, not a search that always improves: after about (π/4)√N iterations you must stop. For N = 8 that is 2.",
  }),
  superdense: circuit({
    title: "Superdense coding: two bits through one qubit",
    n: 2,
    cols: [[g.H(0)], [g.CX(0, 1)], [g.X(0)], [g.Z(0)], [g.CX(0, 1)], [g.H(0)]],
    predict: "A Bell pair is shared; Alice applies X then Z to her qubit (qubit 0) to encode a 2-bit message and sends it to Bob, who decodes with CNOT then H. What does Bob read?",
    explain: "Bob reads one fixed 2-bit string with probability 100%, even though only one qubit travelled. The four Pauli choices (I, X, Z, XZ) map the Bell pair onto four orthogonal Bell states, which Bob's decoder turns into the four basis strings.",
  }),
  teleport: circuit({
    title: "Teleportation with deferred measurement",
    n: 3,
    cols: [[g.RY(0, Math.PI / 3)], [g.H(1)], [g.CX(1, 2)], [g.CX(0, 1)], [g.H(0)], [g.CX(1, 2)], [g.CZ(0, 2)]],
    measure: [2],
    predict: "Qubit 0 holds RY(π/3)|0⟩, which gives P(1) = 0.25. Qubits 1–2 form a Bell pair. After the circuit, qubit 2 is read. What should P(1) be?",
    explain: "P(1) on qubit 2 ≈ 0.25, the same as the original state of qubit 0. The corrections (CX, CZ) are applied as controlled gates instead of waiting for classical bits, which gives the same statistics. Qubit 0's original state has been destroyed; only its statistics moved.",
  }),
  bitflipOne: circuit({
    title: "Three-qubit bit-flip code: error on qubit 1",
    n: 3,
    cols: [[g.X(0)], [g.CX(0, 1)], [g.CX(0, 2)], [g.X(1)], [g.CX(0, 1)], [g.CX(0, 2)], [g.CCX(1, 2, 0)]],
    measure: [0],
    predict: "The logical |1⟩ is encoded as 111, then an X error hits qubit 1. After decoding with CNOTs and a Toffoli, is qubit 0 still 1?",
    explain: "Yes: qubit 0 reads 1 in every shot. The decoder turns the error into a syndrome on qubits 1 and 2 and the Toffoli only corrects qubit 0 when both syndrome bits are set. One flip is always repaired.",
  }),
  bitflipTwo: circuit({
    title: "Three-qubit bit-flip code: two errors",
    n: 3,
    cols: [[g.X(0)], [g.CX(0, 1)], [g.CX(0, 2)], [g.X(1), g.X(2)], [g.CX(0, 1)], [g.CX(0, 2)], [g.CCX(1, 2, 0)]],
    measure: [0],
    predict: "Now two qubits (1 and 2) are flipped. The code only promises to fix one error. What happens to qubit 0?",
    explain: "Qubit 0 reads 0 every time: the logical bit flipped. Two errors look like one error on the third qubit, so the majority vote picks the wrong value. This is why error correction helps only when the physical error rate is low enough that double errors are rarer than single ones.",
  }),
  qftPeriod2: circuit({
    title: "QFT on a state with period 2",
    n: 3,
    cols: [[g.H(1), g.H(2)], ...qftCols(3)],
    predict: "The input is an equal superposition of the values 0, 2, 4 and 6 out of 8, a pattern that repeats every 2. The QFT turns a period r into peaks spaced N/r = 4 apart. Which outputs do you expect?",
    explain: "Only 000 (value 0) and 100 (value 4) appear, each about 50%. A period of 2 in the input becomes spikes at multiples of N/2 = 4 in the output, and every other value cancels. This is how Shor's algorithm turns a hidden period into a number you can read.",
  }),
  qftPeriod4: circuit({
    title: "QFT on a state with period 4",
    n: 3,
    cols: [[g.H(2)], ...qftCols(3)],
    predict: "Now the input is an equal superposition of 0 and 4, which repeats every 4. Peaks should be spaced N/4 = 2 apart. Which outputs?",
    explain: "Four outputs appear, 000, 010, 100 and 110 (values 0, 2, 4 and 6), about 25% each. A longer period in the input gives closer spikes in the output: from the spacing N/r you recover r = 4.",
  }),
  grover2q: circuit({
    title: "Grover on two qubits: one iteration is exact",
    n: 2,
    cols: [[g.H(0), g.H(1)], [g.CZ(0, 1)], [g.H(0), g.H(1)], [g.X(0), g.X(1)], [g.CZ(0, 1)], [g.X(0), g.X(1)], [g.H(0), g.H(1)]],
    predict: "Four items, marked item 11. A random guess succeeds 25% of the time. After one Grover iteration, how likely is 11?",
    explain: "11 appears every time (100%). For N = 4 one iteration rotates the state exactly onto the marked item, because θ = arcsin(1/2) = 30° and one iteration turns by 2θ = 60°, from 30° to 90°. This is the one case where Grover's algorithm is exact.",
  }),
  qpeExact: circuit({
    title: "Phase estimation of the T gate (exact case)",
    n: 4,
    cols: qpeCols(3, Math.PI / 4),
    measure: [0, 1, 2],
    predict: "The T gate multiplies |1⟩ by e^(iπ/4) = e^(2πi·φ) with φ = 1/8. With 3 counting qubits we can write φ exactly as 001 in binary (1/8). What do the counting qubits read?",
    explain: "They read 001 every time: the binary fraction 0.001 = 1/8, so the phase is recovered exactly. When φ is an exact multiple of 1/2³ the inverse QFT sends all the probability to one outcome. The target qubit (an eigenstate) is left untouched.",
  }),
  qpeInexact: circuit({
    title: "Phase estimation when the phase does not fit (φ = 1/3)",
    n: 4,
    cols: qpeCols(3, (2 * Math.PI) / 3),
    measure: [0, 1, 2],
    predict: "Now φ = 1/3, which has no exact 3-bit binary form (0.0101…). The best 3-bit guesses are 3/8 = 0.375 and 2/8 = 0.25. What do you expect?",
    explain: "The result 011 (3/8 = 0.375, the closest value) appears about 69% of the time, and 010 (2/8) about 17%, with small leftovers elsewhere. Phase estimation is probabilistic when φ is not a multiple of 1/2^t; adding counting qubits sharpens the answer but never makes the neighbours vanish entirely.",
  }),
  qaoaEdge: circuit({
    title: "One QAOA layer on a single edge (γ = π/2, β = π/8)",
    n: 2,
    cols: [
      [g.H(0), g.H(1)],
      [g.CX(0, 1)],
      [g.RZ(1, -Math.PI / 2)],
      [g.CX(0, 1)],
      [g.RX(0, Math.PI / 4), g.RX(1, Math.PI / 4)],
    ],
    predict: "Two vertices joined by one edge. The best cuts are 01 and 10 (the two ends in different groups). After H on both, a cost layer built from CX, RZ(−γ) and CX with γ = π/2, and a mixer RX(2β) = RX(π/4) on each qubit, which strings do you expect, and how likely is each?",
    explain: "Only 01 and 10 appear, about 50% each, and 00 and 11 never appear. The cost layer put a phase on the strings that cut the edge, and the mixer turned that phase into probability. Every shot is a best cut, so the average cut value is 1.0. This is the one-edge result from the lesson. Change β to π/4 in your head and the benefit disappears.",
  }),
};
