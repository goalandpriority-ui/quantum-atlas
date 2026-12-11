import { Circuit, circuit, H, X, Z, S, CX, CZ, CP, SW, CCX, RY, M } from "../quantum/sim";

export const CIRCUITS_REVIEWED = "November 2026";

export type CircuitExample = {
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  qubits: number;
  summary: string;
  circuit: Circuit;
  explain: string[];
  steps: { title: string; text: string }[];
  expected: string;
  tryThis: string[];
  misconceptions?: { myth: string; fact: string }[];
  links: { label: string; href: string }[];
  faq: { q: string; a: string }[];
};

const THETA = Math.PI / 3;

export const examples: CircuitExample[] = [
  {
    slug: "superposition",
    title: "Superposition with one Hadamard gate",
    level: "Beginner",
    qubits: 1,
    summary: "The smallest interesting circuit: one qubit, one gate, and a perfectly fair quantum coin.",
    circuit: circuit(1, [[H(0)], [M(0)]]),
    explain: [
      "A qubit starts in the state |0⟩. The Hadamard gate turns it into an equal blend of |0⟩ and |1⟩, usually written |+⟩. When you measure it, the result is 0 half the time and 1 half the time.",
      "This is not a hidden coin that was already heads or tails. Before the measurement the qubit has amplitudes for both outcomes, and the measurement picks one with probability given by the square of each amplitude.",
    ],
    steps: [
      { title: "Start in |0⟩", text: "Every qubit in the builder begins in |0⟩ unless you flip its starting value." },
      { title: "Apply H", text: "The Hadamard gate maps |0⟩ to (|0⟩ + |1⟩)/√2. Both amplitudes are about 0.707, so each outcome has probability 0.707² = 50%." },
      { title: "Measure", text: "The shot histogram shows roughly half 0 and half 1. The exact split varies from run to run, just as a real coin does." },
    ],
    expected: "Statevector: 0.707|0⟩ + 0.707|1⟩. Probabilities: 50% and 50%.",
    tryThis: ["Add a second H after the first. What happens, and why?", "Replace H with RY at π/2 and compare the probabilities.", "Turn on gate noise and see how the split changes."],
    misconceptions: [{ myth: "Superposition means the qubit is both 0 and 1 at the same time, like a spinning coin.", fact: "It is a state with definite amplitudes for each outcome. The word “both” hides the fact that the amplitudes can interfere, which a spinning coin cannot do." }],
    links: [{ label: "Superposition", href: "/dictionary/superposition" }, { label: "Hadamard gate reference", href: "/circuit-builder/gates#h" }],
    faq: [{ q: "Is a Hadamard-based random number truly random?", a: "On real hardware the outcome of an ideal measurement is believed to be fundamentally random, though real devices have noise and bias. This simulator uses a pseudo-random generator, so its results are not truly random." }],
  },
  {
    slug: "interference-hzh",
    title: "Interference: why H, Z, H flips a bit",
    level: "Beginner",
    qubits: 1,
    summary: "Two Hadamards with a phase flip between them turn |0⟩ into |1⟩. Probabilities cannot explain this, but amplitudes can.",
    circuit: circuit(1, [[H(0)], [Z(0)], [H(0)], [M(0)]]),
    explain: [
      "The first Hadamard splits |0⟩ into two equal paths. The Z gate flips the sign of the |1⟩ path, which changes no probabilities. The second Hadamard recombines the paths, and because of the sign change the |0⟩ contributions cancel while the |1⟩ contributions add.",
      "Quantum algorithms are built from exactly this idea: arrange the phases so that wrong answers cancel and the right answer reinforces.",
    ],
    steps: [
      { title: "H", text: "State becomes (|0⟩ + |1⟩)/√2." },
      { title: "Z", text: "State becomes (|0⟩ − |1⟩)/√2. Probabilities are still 50/50, but the relative phase is now −1." },
      { title: "H", text: "The two paths to |0⟩ have opposite signs and cancel. The paths to |1⟩ add up. The result is |1⟩ with probability 100%." },
    ],
    expected: "Final state |1⟩ with 100% probability. Remove the Z and the result is |0⟩ with certainty instead.",
    tryThis: ["Delete the Z gate and compare.", "Swap Z for S then S again. Is the result the same as Z?", "Use the step slider to watch the phase appear in the state vector table."],
    links: [{ label: "Quantum interference", href: "/dictionary/quantum-interference" }, { label: "Z gate reference", href: "/circuit-builder/gates#z" }],
    faq: [{ q: "Why does a gate that changes no probabilities matter?", a: "Because later gates can convert phase differences into probability differences. Phase is where much of a quantum algorithm’s power comes from." }],
  },
  {
    slug: "bell-state",
    title: "Bell state: your first entangled pair",
    level: "Beginner",
    qubits: 2,
    summary: "H on one qubit then CNOT creates two qubits whose measurement results always agree.",
    circuit: circuit(2, [[H(0)], [CX(0, 1)], [M(0), M(1)]]),
    explain: [
      "After H, qubit 0 is in superposition. The CNOT copies its value into qubit 1 in a quantum way: it flips qubit 1 only on the branch where qubit 0 is |1⟩. The result is (|00⟩ + |11⟩)/√2, the Bell state often written Φ+.",
      "Neither qubit has a definite value on its own, yet the two always match when measured. This is entanglement, and it is a resource for teleportation, superdense coding and quantum key distribution.",
    ],
    steps: [
      { title: "H on q0", text: "q0 becomes (|0⟩ + |1⟩)/√2 while q1 stays |0⟩. The register is (|00⟩ + |10⟩)/√2." },
      { title: "CNOT with q0 as control", text: "On the |10⟩ branch q1 is flipped, so |10⟩ becomes |11⟩. The register is (|00⟩ + |11⟩)/√2." },
      { title: "Measure", text: "Only 00 and 11 appear, each about half the time. 01 and 10 never appear in an ideal run." },
    ],
    expected: "Probabilities: 50% for |00⟩ and 50% for |11⟩. The Qubits tab shows both qubits as fully mixed, which is the sign of entanglement.",
    tryThis: ["Add an X on q1 before the CNOT. Which Bell state do you get?", "Turn noise on and watch 01 and 10 start to appear.", "Open the Qubits tab and compare each qubit’s Bloch length to 1."],
    misconceptions: [{ myth: "Measuring one qubit instantly sends a signal to the other.", fact: "The outcomes are correlated, but each one on its own is random, so no message can be sent this way." }],
    links: [{ label: "Bell state", href: "/dictionary/bell-state" }, { label: "Entanglement", href: "/dictionary/entanglement" }, { label: "CNOT reference", href: "/circuit-builder/gates#cx" }, { label: "Entanglement visualiser", href: "/entanglement-visualizer" }],
    faq: [{ q: "How many Bell states are there?", a: "Four: Φ+, Φ−, Ψ+ and Ψ−. They form a basis for two qubits, and each can be made by adding X or Z gates before the CNOT." }],
  },
  {
    slug: "ghz-state",
    title: "GHZ state: three-qubit entanglement",
    level: "Beginner",
    qubits: 3,
    summary: "Chain CNOTs after a Hadamard to entangle three qubits so they all agree.",
    circuit: circuit(3, [[H(0)], [CX(0, 1)], [CX(1, 2)], [M(0), M(1), M(2)]]),
    explain: [
      "The GHZ state (|000⟩ + |111⟩)/√2 extends the Bell idea to three qubits. Measuring any one qubit fixes the other two. GHZ states are used to test quantum hardware, because they are fragile: noise on any qubit shows up as outcomes other than 000 and 111.",
    ],
    steps: [
      { title: "H on q0", text: "Creates superposition on the first qubit." },
      { title: "CNOT q0 to q1", text: "Entangles the first two qubits into a Bell pair." },
      { title: "CNOT q1 to q2", text: "Extends the correlation to the third qubit, giving (|000⟩ + |111⟩)/√2." },
    ],
    expected: "Probabilities: 50% for |000⟩ and 50% for |111⟩.",
    tryThis: ["Increase the noise to 3% and measure how much probability leaks to other outcomes.", "Extend to five qubits with more CNOTs.", "Change the second CNOT to start from q0 and compare the result."],
    links: [{ label: "Entanglement", href: "/dictionary/entanglement" }, { label: "Bell state example", href: "/circuit-builder/examples#bell-state" }],
    faq: [{ q: "Why are GHZ states used as hardware benchmarks?", a: "Because creating them needs many two-qubit gates in sequence, so the fraction of correct outcomes drops quickly as noise increases." }],
  },
  {
    slug: "swap-with-cnots",
    title: "SWAP built from three CNOT gates",
    level: "Intermediate",
    qubits: 2,
    summary: "Three alternating CNOTs exchange two qubits’ states. Many chips have no native SWAP, so compilers do this constantly.",
    circuit: circuit(2, [[CX(0, 1)], [CX(1, 0)], [CX(0, 1)], [M(0), M(1)]], [1, 0]),
    explain: [
      "Start with q0 = 1 and q1 = 0. The three CNOTs, alternating direction, leave q0 = 0 and q1 = 1. The same sequence swaps any two states, including superpositions and entangled ones.",
      "This matters in practice: on a device where only neighbouring qubits can interact, moving information around costs SWAPs, and each SWAP costs three two-qubit gates with their errors.",
    ],
    steps: [
      { title: "CNOT q0 → q1", text: "q1 becomes q0 XOR q1. With input |10⟩ the state becomes |11⟩." },
      { title: "CNOT q1 → q0", text: "q0 becomes q0 XOR q1, which is 0. The state is |01⟩." },
      { title: "CNOT q0 → q1", text: "q1 becomes q1 XOR q0. The state stays |01⟩, so the values have swapped." },
    ],
    expected: "Final state |01⟩ with 100% probability.",
    tryThis: ["Change the starting values with the toggles and check all four inputs.", "Replace the three CNOTs with the SWAP gate and compare.", "Set q0 into superposition with H first and see that the swap still works."],
    links: [{ label: "SWAP reference", href: "/circuit-builder/gates#swap" }, { label: "Qubit connectivity", href: "/learn/from-simulator-to-real-hardware" }],
    faq: [{ q: "Why not just use a SWAP gate?", a: "Hardware has a small native gate set, often including a CNOT-like gate. A SWAP is compiled into three of them." }],
  },
  {
    slug: "toffoli-and-gate",
    title: "Toffoli gate as a reversible AND",
    level: "Intermediate",
    qubits: 3,
    summary: "A gate with two controls computes the AND of two bits while keeping the inputs, which is what makes it reversible.",
    circuit: circuit(3, [[CCX(0, 1, 2)], [M(0), M(1), M(2)]], [1, 1, 0]),
    explain: [
      "The Toffoli, or CCX, flips the target only when both controls are 1. With the target starting at 0, the target ends up as the AND of the controls. The inputs remain on their wires, so the operation can be undone.",
      "Reversibility is needed because quantum gates are unitary. Any classical computation can be written with Toffoli gates, which is why quantum computers can run classical logic as a special case.",
    ],
    steps: [
      { title: "Inputs 1, 1, 0", text: "Both controls are 1 and the target is 0." },
      { title: "CCX", text: "Both controls are 1, so the target flips to 1. The output is |111⟩." },
    ],
    expected: "|111⟩ with 100% probability. Change either control to 0 and the target stays 0.",
    tryThis: ["Put H on both controls and see the four-way superposition produce the AND truth table in the amplitudes.", "Check how many CNOTs and T gates a Toffoli needs on real hardware: six CNOTs and seven T-type gates in the standard decomposition."],
    links: [{ label: "Toffoli reference", href: "/circuit-builder/gates#ccx" }, { label: "T gate", href: "/circuit-builder/gates#t" }],
    faq: [{ q: "Why are T gates expensive?", a: "In most error-correction schemes, T gates need extra resources called magic states, so the T count is a key cost measure." }],
  },
  {
    slug: "superdense-coding",
    title: "Superdense coding: two bits in one qubit",
    level: "Intermediate",
    qubits: 2,
    summary: "With a shared Bell pair, sending one qubit can carry two classical bits.",
    circuit: circuit(2, [[H(0)], [CX(0, 1)], [Z(0)], [X(0)], [CX(0, 1)], [H(0)], [M(0), M(1)]]),
    explain: [
      "Alice and Bob share a Bell pair. Alice applies Z, X, both or neither to her half, choosing one of four messages, and sends her qubit to Bob. Bob undoes the entanglement with a CNOT and an H and reads two bits.",
      "In this circuit Alice applies Z then X, which encodes the message 11. The mapping is: nothing for 00, X for 01, Z for 10, and Z then X for 11. The sender transmits only one qubit, but the shared entanglement was prepared in advance.",
    ],
    steps: [
      { title: "Share a Bell pair", text: "H then CNOT creates (|00⟩ + |11⟩)/√2." },
      { title: "Alice encodes", text: "Z and X on her qubit turn the shared state into another Bell state." },
      { title: "Bob decodes", text: "CNOT then H maps each Bell state back to a distinct basis state, which he measures." },
    ],
    expected: "|11⟩ with 100% probability, the message Alice encoded.",
    tryThis: ["Remove the X to send 10.", "Remove both Alice gates to send 00.", "Use only X to send 01."],
    links: [{ label: "Bell state", href: "/circuit-builder/examples#bell-state" }, { label: "Quantum communication", href: "/learn/quantum-networking-fundamentals" }],
    faq: [{ q: "Does superdense coding beat the limits of communication?", a: "No. It uses previously shared entanglement as a resource, and the total resource count is consistent with known limits." }],
  },
  {
    slug: "quantum-teleportation",
    title: "Quantum teleportation (deferred measurement)",
    level: "Advanced",
    qubits: 3,
    summary: "Move an unknown qubit state from q0 to q2 using entanglement and two controlled corrections.",
    circuit: circuit(3, [[RY(0, THETA), H(1)], [CX(1, 2)], [CX(0, 1)], [H(0)], [CX(1, 2)], [CZ(0, 2)]]),
    explain: [
      "Qubit q0 holds the state to be sent, prepared here with a rotation. Qubits q1 and q2 are made into a Bell pair. A Bell-basis measurement of q0 and q1 would normally give two classical bits that tell the receiver which correction to apply to q2.",
      "Here the measurement is replaced by controlled gates, a trick called deferred measurement. The CNOT from q1 and the CZ from q0 apply the correction coherently, so q2 ends in the original state of q0 without any mid-circuit measurement. The Qubits tab should show q2 with the same Bloch vector that q0 started with.",
    ],
    steps: [
      { title: "Prepare the message", text: "RY(π/3) puts q0 in cos(π/6)|0⟩ + sin(π/6)|1⟩. H on q1 starts the Bell pair." },
      { title: "Finish the Bell pair", text: "CNOT from q1 to q2 entangles them." },
      { title: "Bell-basis rotation", text: "CNOT from q0 to q1 and H on q0 prepare the Bell-state measurement." },
      { title: "Corrections", text: "CNOT from q1 to q2 fixes a possible bit flip, and CZ from q0 to q2 fixes a possible phase flip." },
    ],
    expected: "Open the Qubits tab: q2 has Bloch x ≈ 0.866, z ≈ 0.5 and length 1, the same as q0 had before the circuit. q0 and q1 end up in an unrelated uniform state.",
    tryThis: ["Change the RY angle and check that q2 follows.", "Delete the CZ and see how the phase of q2 goes wrong.", "Turn on noise and watch the Bloch length of q2 fall."],
    misconceptions: [{ myth: "Teleportation moves matter or sends information faster than light.", fact: "Only a quantum state is transferred, and in the standard protocol two classical bits must travel to the receiver by ordinary means. Here the classical step is replaced by controlled gates within one machine." }],
    links: [{ label: "Quantum teleportation lesson", href: "/learn/quantum-teleportation-lesson" }, { label: "No-cloning theorem", href: "/dictionary/no-cloning-theorem" }, { label: "Charles Bennett", href: "/people/charles-bennett" }],
    faq: [{ q: "What is deferred measurement?", a: "A rule that a measurement followed by a classically controlled gate can be replaced by a controlled quantum gate followed by a measurement at the end. It lets us simulate the protocol without mid-circuit measurement." }],
  },
  {
    slug: "deutsch-jozsa",
    title: "Deutsch–Jozsa: constant or balanced in one query",
    level: "Intermediate",
    qubits: 3,
    summary: "A small instance of the first algorithm with a proven quantum advantage in query count.",
    circuit: circuit(3, [[X(2)], [H(0), H(1), H(2)], [CX(0, 2)], [H(0), H(1)], [M(0), M(1)]]),
    explain: [
      "The algorithm decides whether a hidden function is constant (same output for every input) or balanced (half 0, half 1). A classical computer may need many queries. The quantum version needs one.",
      "Here q0 and q1 are the input register and q2 is the helper. The CNOT from q0 to q2 is the oracle for the balanced function f(x) = x0. If the final measurement of the inputs is all zeros the function is constant, otherwise it is balanced. Our result is 10, so the function is balanced.",
    ],
    steps: [
      { title: "Prepare", text: "X then H on the helper puts it in |−⟩. H on the inputs makes an equal superposition of all inputs." },
      { title: "Oracle", text: "CNOT from q0 to the helper writes f(x) into the phase of each input through phase kickback." },
      { title: "Interfere", text: "H on the inputs turns the phase pattern into a single measurable outcome." },
    ],
    expected: "Measuring q0 and q1 gives 10 with 100% probability, which signals a balanced function. Delete the CNOT to model a constant function and the outcome becomes 00.",
    tryThis: ["Delete the oracle CNOT and rerun.", "Make a different balanced function with a CNOT from q1.", "Use both CNOTs and work out which function you made."],
    links: [{ label: "Deutsch–Jozsa algorithm", href: "/algorithms/deutsch-jozsa" }, { label: "David Deutsch", href: "/people/david-deutsch" }],
    faq: [{ q: "Is Deutsch–Jozsa useful in practice?", a: "No, it is a teaching example. The gap exists only against deterministic classical algorithms in a query model, but it was the first clear demonstration of quantum advantage in principle." }],
  },
  {
    slug: "bernstein-vazirani",
    title: "Bernstein–Vazirani: finding a hidden string",
    level: "Intermediate",
    qubits: 4,
    summary: "A single quantum query recovers a hidden three-bit string that classical methods find one bit at a time.",
    circuit: circuit(4, [[X(3)], [H(0), H(1), H(2), H(3)], [CX(0, 3)], [CX(2, 3)], [H(0), H(1), H(2)], [M(0), M(1), M(2)]]),
    explain: [
      "The oracle computes the inner product of the input with a secret string s, modulo 2. A classical program must query once for each bit of s. The quantum circuit extracts the whole string in one query.",
      "The secret here is 101, encoded by CNOTs from q0 and q2 to the helper qubit. The measurement of the three input qubits returns 101.",
    ],
    steps: [
      { title: "Set up", text: "The helper q3 goes to |−⟩, and the three inputs go into superposition." },
      { title: "Oracle", text: "One CNOT for each 1 in the secret string. Bits that are 0 get no gate." },
      { title: "Read the answer", text: "H on the inputs and measurement reveal the secret string directly." },
    ],
    expected: "Measured bits: 101 with 100% probability.",
    tryThis: ["Change the secret to 110 by moving the second CNOT to q1.", "Make the secret 111.", "Count the gates for a 5-bit secret."],
    links: [{ label: "Bernstein–Vazirani algorithm", href: "/algorithms/bernstein-vazirani" }, { label: "Umesh Vazirani", href: "/people/umesh-vazirani" }],
    faq: [{ q: "How does it differ from Deutsch–Jozsa?", a: "It uses the same circuit shape with a different oracle, and it recovers a whole string, not just a yes-or-no property." }],
  },
  {
    slug: "grover-two-qubits",
    title: "Grover search on two qubits",
    level: "Intermediate",
    qubits: 2,
    summary: "Find the marked item among four with a single Grover iteration, which is exact for N = 4.",
    circuit: circuit(2, [[H(0), H(1)], [CZ(0, 1)], [H(0), H(1)], [X(0), X(1)], [CZ(0, 1)], [X(0), X(1)], [H(0), H(1)], [M(0), M(1)]]),
    explain: [
      "Grover’s algorithm amplifies the amplitude of a marked state. Here the oracle marks |11⟩ by flipping its sign using a CZ gate. The diffusion step, H, X, CZ, X, H, reflects every amplitude about the average, which raises the marked one.",
      "For four items one iteration is exact, and the marked state has probability 100%. For larger N the best success needs about the square root of N iterations.",
    ],
    steps: [
      { title: "Uniform superposition", text: "H on both qubits gives every basis state amplitude ½." },
      { title: "Oracle", text: "CZ flips the sign of |11⟩ only." },
      { title: "Diffusion", text: "H, X, CZ, X, H reflect the amplitudes about their mean, which turns the sign difference into a probability difference." },
    ],
    expected: "|11⟩ with 100% probability.",
    tryThis: ["Mark |01⟩ by wrapping the oracle CZ with X gates on q0.", "Run two iterations and see the success probability fall again.", "Compare with the Grover builder."],
    links: [{ label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" }, { label: "Grover builder", href: "/grovers-builder" }, { label: "Lov Grover", href: "/people/lov-grover" }],
    faq: [{ q: "Why does a second iteration make it worse?", a: "Grover’s algorithm rotates the state toward the target by a fixed angle each time. Past the optimal count it rotates beyond the target." }],
  },
  {
    slug: "quantum-fourier-transform",
    title: "Quantum Fourier transform on three qubits",
    level: "Advanced",
    qubits: 3,
    summary: "The subroutine inside Shor’s algorithm and phase estimation, built from H and controlled-phase gates.",
    circuit: circuit(3, [[H(0)], [CP(1, 0, Math.PI / 2)], [CP(2, 0, Math.PI / 4)], [H(1)], [CP(2, 1, Math.PI / 2)], [H(2)], [SW(0, 2)]], [0, 0, 1]),
    explain: [
      "The QFT maps a basis state into an equal superposition with phases that wind around at a rate set by the input. The probabilities are all 1/8, so the Probabilities tab looks flat. The information is in the phases, which you can read in the State vector tab.",
      "The input here is |001⟩, a value of 1. The output amplitude for k carries the phase e^(2πi·k/8). Doubling the input value doubles the winding rate, which is how the QFT turns a hidden period into something measurable.",
    ],
    steps: [
      { title: "H and controlled phases on q0", text: "Each later qubit rotates q0’s phase by a smaller angle (π/2, then π/4)." },
      { title: "Repeat on q1", text: "H on q1 then a controlled phase of π/2 from q2." },
      { title: "H on q2 and a SWAP", text: "The final SWAP reverses the qubit order so that the output reads in the usual order." },
    ],
    expected: "All eight outcomes have probability 12.5%. In the State vector tab the phase of |k⟩ increases by 1/4 of a half-turn (π/4) with each step of k.",
    tryThis: ["Change the input to |010⟩ and see the phases wind twice as fast.", "Apply the circuit twice with the gates inverted in between to recover the input.", "Read the Qiskit code and compare it with Qiskit’s built-in QFT."],
    links: [{ label: "Shor’s algorithm lesson", href: "/learn/shors-algorithm" }, { label: "Controlled-phase reference", href: "/circuit-builder/gates#cp" }, { label: "Peter Shor", href: "/people/peter-shor" }],
    faq: [{ q: "Why does the QFT need so few gates?", a: "For n qubits it needs about n²/2 gates, much fewer than the cost of a classical fast Fourier transform on 2^n values, though reading the result out is limited by measurement." }],
  },
  {
    slug: "random-number-generator",
    title: "A quantum random bit generator",
    level: "Beginner",
    qubits: 3,
    summary: "Three Hadamards and three measurements give a random number from 0 to 7.",
    circuit: circuit(3, [[H(0), H(1), H(2)], [M(0), M(1), M(2)]]),
    explain: [
      "Each qubit produces an independent fair bit. Together the three bits give a number from 0 to 7 with equal probability. On real hardware this is the principle behind quantum random number generators.",
      "In this simulator the “randomness” comes from a seeded pseudo-random number generator, so it is repeatable, which helps with teaching but is not secure randomness.",
    ],
    steps: [
      { title: "Hadamard on every qubit", text: "Each qubit is an independent fair coin." },
      { title: "Measure", text: "Reading the three bits left to right gives a binary number." },
    ],
    expected: "Eight outcomes, each about 12.5% in the shot histogram.",
    tryThis: ["Increase the shots to 4096 and see the counts even out.", "Use fewer shots and see how uneven small samples look.", "Add an X on one qubit to bias the first bit."],
    links: [{ label: "Superposition example", href: "/circuit-builder/examples#superposition" }, { label: "Hype cycle: random numbers", href: "/hype-cycle#atomic-clocks-and-quantum-random-numbers" }],
    faq: [{ q: "Can I use this for passwords or keys?", a: "No. This simulator is not a source of secure randomness." }],
  },
];

export function getExample(slug: string) {
  return examples.find((e) => e.slug === slug);
}
