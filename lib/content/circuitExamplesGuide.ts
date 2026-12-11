// Long-form guide shown on /circuit-builder/examples around the worked circuits.
// Every source in EXAMPLES_REFERENCES was opened and checked in December 2026.

import type { GuideSection, Reference } from "./gatesGuide";

export const examplesIntro: GuideSection[] = [
  {
    id: "reading-diagrams",
    heading: "How to read the circuits on this page",
    paragraphs: [
      "Every example on this page is a circuit diagram that you can open in the Circuit Builder. Each horizontal line is a qubit, numbered from q0 at the top. Time runs from left to right, so the gates on the left act first. All qubits start in the state |0⟩ unless a gate changes them. A filled dot on one wire joined by a vertical line to a gate on another wire means a controlled gate: the gate on the target wire acts only when the qubit with the dot is 1. A measurement box at the end of a wire turns the qubit's state into an ordinary bit.",
      "Each example is written up in the same order. The summary says what the circuit is for. The step-by-step section walks through the gates column by column and says what the state looks like after each one, which is the part to read slowly. The expected result tells you what a correct run should show, and it was checked by running the same simulator that powers the builder. The Qiskit code lets you run the circuit outside this site. The try-this list gives small changes that test whether you have understood the idea, and the questions at the end answer the points people most often ask about.",
      "The line of numbers under each title is a quick profile of the circuit. It gives the number of qubits, the number of gates, how many of those gates act on two qubits, the number of T gates and the depth. Depth is the number of time steps the circuit needs if every gate that can run at the same time does. These numbers are not decoration. On real hardware, two-qubit gates and depth are the main sources of error, so they are a fair guide to how hard a circuit would be to run well on a physical machine.",
      "If you are new to all of this, read the beginner examples in order before moving on. Superposition introduces the Hadamard gate, interference shows why phase matters, the Bell and GHZ states introduce entanglement, and the random bit generator shows that the randomness in quantum measurement is useful in its own right. The intermediate and advanced examples build directly on those ideas.",
    ],
  },
  {
    id: "probabilities",
    heading: "Probabilities, shots and why your results vary",
    paragraphs: [
      "A quantum circuit does not usually produce one fixed answer. It produces a state, and measuring that state gives each possible bitstring with some probability. The builder shows those probabilities exactly, because it simulates the state directly. A real device, or a simulator run in sampling mode, can only report what happened in a finite number of runs, which are called shots. If a result has probability one half and you take 100 shots, you will rarely see exactly 50. Values in the forties or fifties are normal.",
      "As a rule of thumb, the typical spread of an estimated probability shrinks roughly in proportion to one over the square root of the number of shots. Four times as many shots halves the typical error. This is why a Bell-state experiment with a few dozen shots can look lopsided and one with many thousands looks close to the ideal 50–50 split. When an expected result on this page says a bitstring should appear about half the time, that is the meaning of about.",
      "Some examples are designed to give a single answer with certainty. Deutsch–Jozsa, Bernstein–Vazirani and the two-qubit Grover search all end in a state where one bitstring has probability one on an ideal simulator. On real hardware the same circuits give the right answer most of the time, with a few wrong results caused by noise. A useful habit is to decide in advance which result you expect and how often, then compare. If the right answer is not the most common one, something in the circuit is wrong.",
    ],
  },
  {
    id: "bit-order",
    heading: "Bit order between the builder and Qiskit",
    paragraphs: [
      "The builder prints qubit 0 as the leftmost character of a bitstring. Qiskit prints qubit 0 as the rightmost character. The Qiskit code on this page is generated from the same circuit, so the physics is identical, but a result shown as 10 in the builder will be shown as 01 in Qiskit. The note under each expected result repeats this, because it is the single most common reason people think an example is broken.",
      "For symmetric results such as the Bell state, which gives 00 and 11, the ordering makes no difference. For the hidden-string example it does. If the hidden string in the builder is 101, Qiskit will also show 101 because that string reads the same in both directions, but a string such as 110 would appear as 011. Reverse the string before comparing and the two tools agree.",
    ],
  },
  {
    id: "simulator-vs-hardware",
    heading: "What changes on real hardware",
    paragraphs: [
      "The builder runs an ideal simulation: every gate is perfect and qubits never lose their state. Real processors are not like that. Each gate has a small chance of error, qubits slowly lose their quantum information while they wait, and measurement itself sometimes reports the wrong bit. The longer and wider a circuit is, the more those small errors add up. That is why the beginner examples, which use few gates, usually look close to ideal on real machines, while teleportation and the quantum Fourier transform look noticeably noisier.",
      "Before a circuit runs on hardware it is rewritten by a transpiler. IBM's documentation describes the stages: it chooses which physical qubits to use, inserts SWAP gates when two qubits that need to interact are not connected, translates every gate into the processor's native set and then optimizes the result. Its guide notes that a SWAP gate that is not native needs three CNOT gates and that a Toffoli gate can need up to six. The SWAP and Toffoli examples on this page let you see those constructions at small scale before a compiler does it for you.",
      "Because of this rewriting, the gate counts shown on this page are a lower bound. The count after transpilation is usually higher, sometimes much higher, depending on how the chosen qubits are connected. When you move an example to real hardware, run the transpiler, print the new two-qubit gate count and depth, and compare them with the numbers here. That comparison is often more informative than the final histogram.",
    ],
  },
  {
    id: "entanglement-examples",
    heading: "Background: the entanglement examples",
    paragraphs: [
      "The Bell state example creates (|00⟩ + |11⟩)/√2 with one Hadamard gate and one CNOT. It is the smallest entangled state and the starting point for teleportation, superdense coding and many tests of quantum mechanics. The GHZ example extends the same idea to three qubits by adding a second CNOT, giving (|000⟩ + |111⟩)/√2. All three qubits agree every time, but no single qubit has a definite value until it is measured.",
      "GHZ states are named after Greenberger, Horne and Zeilinger. In their paper Going beyond Bell's theorem they consider the case in which the result of a measurement can be predicted with certainty, which Einstein called an element of reality, and show that even then deterministic local models generally cannot account for the quantum predictions. The three-qubit circuit here is the simplest way to prepare the kind of state that argument is about.",
      "When you run these examples, measuring gives only two of the possible outcomes, all zeros and all ones, each about half the time. A useful exercise from the try-this lists is to add a Hadamard gate to every qubit before measuring. The outcomes change completely, which shows that the entanglement is not only a correlation in the standard basis but a property of the whole state.",
    ],
  },
  {
    id: "communication-examples",
    heading: "Background: teleportation and superdense coding",
    paragraphs: [
      "Superdense coding and teleportation are two sides of the same idea. Both start with a shared Bell pair. In superdense coding, the sender applies one of four operations to their half of the pair and sends that one qubit; the receiver measures both qubits together and learns two classical bits. Bennett and Wiesner described this in 1992 in Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states, where they show that two classical bits can be conveyed by a single spin-one-half particle in this way.",
      "Teleportation runs the trade in the other direction. Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters described it in 1993. Alice and Bob share an entangled pair. Alice makes a joint measurement of her half and the unknown state, which destroys the original state, and sends Bob the two-bit result over an ordinary channel. Bob then applies a correction to his half of the pair and ends up with the original state. Nothing travels faster than light, because Bob cannot complete the protocol until the two classical bits arrive.",
      "The teleportation example on this page uses deferred measurement. Instead of measuring in the middle of the circuit and then applying a correction that depends on the result, it applies controlled gates and measures everything at the end. The two versions give the same statistics, and the deferred version runs on simulators and devices that do not support mid-circuit measurement. The question at the end of that example explains the rule in one sentence.",
    ],
  },
  {
    id: "oracle-examples",
    heading: "Background: Deutsch–Jozsa and Bernstein–Vazirani",
    paragraphs: [
      "These two examples use an oracle, a black-box gate that computes a function the algorithm is trying to learn about. In Deutsch–Jozsa the function is promised to be either constant, giving the same output for every input, or balanced, giving 0 for exactly half of the inputs and 1 for the rest. A deterministic classical method may need to check just over half of the inputs to be sure. The quantum circuit decides with a single call to the oracle. Deutsch and Jozsa published the idea in 1992 in Rapid solution of problems by quantum computation in the Proceedings of the Royal Society A.",
      "Bernstein–Vazirani asks a different question. The oracle computes the dot product of the input with a hidden bit string, and the goal is to find that string. Classically each query reveals one bit, so a string of n bits needs n queries. The quantum circuit finds the whole string with one query. The problem comes from Bernstein and Vazirani's paper Quantum complexity theory, which studies the power of quantum Turing machines and the Fourier sampling problem.",
      "Both circuits have the same shape: Hadamard gates on every input qubit, one call to the oracle with an ancilla qubit prepared in |−⟩, and Hadamard gates again before measuring. The ancilla in |−⟩ is what turns the oracle's bit flip into a phase on the input qubits, the phase kickback effect described in the gate reference. The final Hadamard gates then turn that pattern of phases into a bitstring you can read.",
    ],
  },
  {
    id: "grover-qft",
    heading: "Background: Grover search and the quantum Fourier transform",
    paragraphs: [
      "Grover's algorithm searches for a marked item among N possibilities. Lov Grover's 1996 paper A fast quantum mechanical algorithm for database search showed that a quantum computer can find it in roughly √N steps, while a classical search must look at about half the entries on average. The method marks the correct item by flipping its phase and then reflects all amplitudes about their average, which makes the marked item more likely and the others less likely. Repeating the two steps the right number of times makes the marked item very likely.",
      "With two qubits there are four items, and one round of marking and reflection is exactly enough to make the marked item certain on an ideal simulator. That is what the two-qubit example shows. With more qubits the number of rounds grows with the square root of the number of items, and doing too many rounds makes the answer less likely again. The amplitude amplification lab on this site lets you explore that behaviour in detail.",
      "The quantum Fourier transform is the circuit at the heart of phase estimation and Shor's factoring algorithm. It uses Hadamard gates and controlled phase rotations, followed by SWAP gates that reverse the order of the qubits. Coppersmith's paper An approximate Fourier transform useful in quantum factoring defines an approximate version that drops the smallest rotations, which makes the circuit cheaper while keeping it accurate enough for factoring. The three-qubit example here is small enough to follow every phase by hand, which is the best way to understand what the larger circuits are doing.",
    ],
  },
  {
    id: "randomness",
    heading: "Background: quantum random numbers",
    paragraphs: [
      "The random bit generator is the simplest useful quantum circuit: a Hadamard gate followed by a measurement. Under ideal conditions it gives 0 or 1 with equal probability, and the result is not determined by any hidden information that a more careful observer could know. Herrero-Collantes and Garcia-Escartin's review Quantum random number generators, published in Reviews of Modern Physics, surveys practical devices that use this kind of quantum randomness, from early designs based on radioactive decay to modern optical ones, and explains how raw bits are processed into usable random numbers.",
      "A real device is never perfectly balanced. Small biases in the gate or the measurement mean that one outcome may appear slightly more often than the other. Practical generators therefore pass their raw bits through a randomness extractor that removes bias, and some protocols are designed to give trustworthy random numbers even when the device itself is not trusted. When you run the example on hardware, count how often each outcome appears over many shots and you will usually see a small bias of exactly this kind.",
    ],
  },
  {
    id: "study-plan",
    heading: "A suggested way to work through the examples",
    paragraphs: [
      "Open each example in the builder and step through it one column at a time before you read the explanation. Write down what you expect the state to be after each column, then check against the step-by-step section. This is slower than reading, but it is the quickest way to build the intuition that lets you design circuits of your own.",
      "Then do at least one item from each try-this list. Most of them change a single gate and ask you to predict the effect. The predictions you get wrong are the most valuable part of the exercise, because each one points to an idea from the gate reference that is not yet clear. When a prediction fails, look up the gates involved on the gate reference page and read their identities.",
      "Finally, run one or two examples outside this site with the Qiskit code. Compare the results with the expected result here, taking the bit order into account, and look at what the transpiler does to the circuit. That last step connects the ideal circuits on this page with the way quantum computers are actually used.",
    ],
  },
];

export const EXAMPLES_REFERENCES: Reference[] = [
  { label: "Greenberger, Horne and Zeilinger, Going beyond Bell's theorem (arXiv 2007)", url: "https://arxiv.org/abs/0712.0921", note: "The GHZ argument against deterministic local models." },
  { label: "Bennett and Wiesner, Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states, Physical Review Letters 69, 2881 (1992)", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.69.2881", note: "Superdense coding: two classical bits with one particle of an entangled pair." },
  { label: "Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters, Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels, Physical Review Letters 70, 1895 (1993)", url: "https://ui.adsabs.harvard.edu/abs/10.1103/PhysRevLett.70.1895/abstract", note: "The teleportation protocol." },
  { label: "Deutsch and Jozsa, Rapid solution of problems by quantum computation, Proceedings of the Royal Society A 439, 553 (1992)", url: "https://ui.adsabs.harvard.edu/abs/1992RSPSA.439..553D/abstract", note: "The constant-or-balanced problem." },
  { label: "Bernstein and Vazirani, Quantum complexity theory (1997)", url: "https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf", note: "Quantum Turing machines and the Fourier sampling problem." },
  { label: "Grover, A fast quantum mechanical algorithm for database search (1996)", url: "https://arxiv.org/abs/quant-ph/9605043", note: "Search among N items in about √N steps." },
  { label: "Coppersmith, An approximate Fourier transform useful in quantum factoring (2002, from a 1994 IBM report)", url: "https://arxiv.org/abs/quant-ph/0201067", note: "The approximate quantum Fourier transform." },
  { label: "Herrero-Collantes and Garcia-Escartin, Quantum random number generators, Reviews of Modern Physics 89, 015004 (2017)", url: "https://arxiv.org/abs/1604.03304", note: "Review of quantum random number generation, extraction and device-independent protocols." },
  { label: "IBM Quantum documentation, Transpiler stages", url: "https://quantum.cloud.ibm.com/docs/guides/transpiler-stages", note: "How circuits are rewritten for hardware; SWAP and Toffoli costs in CNOTs." },
];
