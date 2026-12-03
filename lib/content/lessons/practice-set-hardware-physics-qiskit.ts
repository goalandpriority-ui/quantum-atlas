import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const practiceHardwareLesson: Lesson = {
  slug: "practice-set-hardware-physics-qiskit",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Practice Set 3: Qiskit, Noise, Error Correction and Quantum Physics with Worked Solutions",
  seoTitle: "Quantum Computing Practice Problems with Solutions: Qiskit Bit Order, Shot Noise, Decoherence, Repetition Code, Purity and Entanglement Entropy (Set 3)",
  description: "Thirteen solved problems on Qiskit measurement output and bit order, shot statistics, decoherence, gate-error accumulation, the repetition code, purity, entropy and non-commuting measurements, with computed answers.",
  intro: [
    "The third practice set covers the practical side: how Qiskit prints results, how many shots you need, how errors add up, how a simple error-correcting code behaves, and a few ideas from quantum physics.",
    "Answers are hidden until you open a question. All numbers were computed in Python. The Qiskit problems use Qiskit’s documented bit order, and I simulated them myself because Qiskit was not installed here.",
    "The noise models are deliberately simple (independent errors, exponential decay). They are good for building intuition, not for predicting a particular device.",
  ],
  youWillLearn: [
    "Read Qiskit output strings correctly.",
    "Estimate how many shots a measurement needs.",
    "Estimate how gate errors and decoherence limit circuit size.",
    "Work out the logical error rate of a 3-qubit repetition code.",
    "Compute purity and entropy for simple states.",
  ],
  prerequisites: [
    { slug: "your-first-qiskit-circuit", title: "Your First Qiskit Circuit" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
  ],
  next: [
    { slug: "practice-set-foundations-math-qubits-gates", title: "Practice Set 1" },
    { slug: "practice-set-algorithms", title: "Practice Set 2" },
    { slug: "from-simulator-to-real-hardware", title: "From Simulator to Real Hardware" },
  ],
  checkedOn: "December 3, 2026",
  refsNote: "All answers are my own calculations or simulations. The decoherence and error-accumulation models are simplified textbook-style models, and I did not check them against data from any specific device.",
  sections: [
    {
      id: "qiskit",
      heading: "Qiskit and measurement",
      blocks: [
        p("Qiskit was not installed in my environment, so these answers come from my own simulation using Qiskit’s documented bit order (qubit 0 is the rightmost character). Please check them on your own machine."),
        check(
          ["A1. A 3-qubit Qiskit circuit applies X to qubit 0 only, then measures all qubits. Which bit string is printed?", "'001'. Qiskit prints qubit 0 as the rightmost character, so flipping qubit 0 gives 001, not 100. My simulation, which uses the same bit order, gives 001 with probability 1. This is the most common source of confusion for beginners."],
          ["A2. A 2-qubit circuit applies H to qubit 0, then CX with control 0 and target 1. What counts do you expect from 1000 shots?", "The state is (|00⟩ + |11⟩)/√2, so the outcomes are '00' and '11', each with probability 0.5, about 500 shots each, and '01' and '10' never appear in an ideal run. On real hardware you will see a few counts of '01' and '10' from errors."],
          ["A3. A circuit applies X to qubit 2, then CX with control 2 and target 0, on 3 qubits. What is printed?", "X on qubit 2 gives 100 (qubit 2 is the leftmost). The CX then flips qubit 0 because the control is 1, giving 101. I simulated it to confirm."],
          ["A4. You estimate P(1) = 0.5 from 1000 shots. What is the standard error, and how many shots give a standard error of 0.01?", "The standard error is √(p(1−p)/S) = √(0.25/1000) = 0.0158. For 0.01 you need S = 0.25 / 0.01² = 2500 shots. Four times the shots halves the error."],
        ),
      ],
    },
    {
      id: "hardware",
      heading: "Noise and error correction",
      blocks: [
        check(
          ["B1. A simple model says coherence decays as e^(−t/T₂). For T₂ = 100 µs, what fraction remains after 50 µs and 200 µs?", "After 50 µs: e^(−0.5) = 0.6065. After 200 µs: e^(−2) = 0.1353. This is a simplified model; real qubits can deviate from a pure exponential, so treat it as an estimate."],
          ["B2. If every gate succeeds with probability 0.999, what is the chance that a circuit of 1000 gates has no error? What about 0.99 with 100 gates?", "0.999¹⁰⁰⁰ = 0.3677. 0.99¹⁰⁰ = 0.366. Both are near 37%. This independent-error picture is a rough guide, and it shows why a 0.1% error rate limits circuits to about a thousand gates."],
          ["B3. A 3-qubit repetition code protects a bit by majority vote and assumes each qubit flips independently with probability p. What is the logical error rate for p = 0.1 and p = 0.01?", "Majority vote fails when two or three qubits flip: 3p²(1−p) + p³. For p = 0.1: 3(0.01)(0.9) + 0.001 = 0.028. For p = 0.01: 3(0.0001)(0.99) + 0.000001 = 0.000298. The code helps (0.028 < 0.1 and 0.000298 < 0.01) only because p is small. If p were above 0.5 it would hurt. This models bit flips only; real codes must also handle phase errors."],
          ["B4. At what p does the 3-qubit repetition code stop helping?", "Set 3p²(1−p) + p³ = p, which simplifies to 3p² − 2p³ = p, so 2p² − 3p + 1 = 0 after dividing by p, giving p = ½ or p = 1. For 0 < p < ½ the code helps. So the break-even point of this simple model is p = 0.5."],
        ),
      ],
    },
    {
      id: "physics",
      heading: "Quantum physics ideas",
      blocks: [
        check(
          ["C1. Compute the purity Tr(ρ²) of |+⟩⟨+| and of the maximally mixed state I/2.", "For |+⟩⟨+| = [[½, ½], [½, ½]], ρ² = ρ, so Tr(ρ²) = 1.0: a pure state. For I/2, ρ² = I/4 and Tr = 0.5. Purity ranges from ½ (single qubit, maximally mixed) to 1 (pure)."],
          ["C2. A Bell pair is shared by Alice and Bob. What is Alice’s reduced state, and what is its entropy?", "Tracing out Bob gives I/2, the maximally mixed state, so Alice alone sees random bits. Its entropy is −2·(½·log₂½) = 1 bit. All the information is in the correlation between the two qubits, none in either alone."],
          ["C3. What is the fidelity |⟨a|b⟩|² between |0⟩ and |+⟩?", "⟨0|+⟩ = 1/√2, so the fidelity is 0.5. Two states that give 50/50 statistics in each other’s basis are said to be mutually unbiased."],
          ["C4. A state has ⟨Z⟩ = 0.6 and sits in a pure single-qubit state. What are the possible values of ⟨X⟩² + ⟨Y⟩²?", "For a pure state the Bloch vector has length 1, so ⟨X⟩² + ⟨Y⟩² + ⟨Z⟩² = 1. Then ⟨X⟩² + ⟨Y⟩² = 1 − 0.36 = 0.64, so the transverse length is 0.8."],
          ["C5. Can you measure X and Z exactly at the same time?", "No. They do not commute: XZ = −ZX, so [X, Z] = XZ − ZX = −2iY ≠ 0. Measuring one disturbs the other. That is the single-qubit version of the uncertainty principle."],
        ),
      ],
    },
    {
      id: "key",
      heading: "Answer key",
      blocks: [
        table(
          ["Problem", "Final answer"],
          [
            ["A1", "001"],
            ["A2", "≈500 each of 00 and 11"],
            ["A3", "101"],
            ["A4", "0.0158; 2,500 shots"],
            ["B1", "0.6065; 0.1353"],
            ["B2", "0.3677; 0.366"],
            ["B3", "0.028; 0.000298"],
            ["B4", "p = 0.5"],
            ["C1", "1 and 0.5"],
            ["C2", "I/2; 1 bit"],
            ["C3", "0.5"],
            ["C4", "0.64"],
            ["C5", "No; [X,Z] = −2iY"],
          ],
          "Quick answer key."
        ),
      ],
    },
  ],
  refs: [
  ],
};
