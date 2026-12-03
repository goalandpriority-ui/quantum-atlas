import type { PathStep, StepKind } from "./learningPathTypes";

/* ---------- helpers used by the path data files ---------- */

type Meta = { title: string; level: string; min: number };

/** Title, level and reading time (words / 230) of every Learning Centre lesson. */
export const LESSON_META: Record<string, Meta> = {
  "linear-algebra-for-quantum-computing": { title: "Linear Algebra for Quantum Computing", level: "Level 0", min: 20 },
  "the-math-of-a-qubit": { title: "The Math of a Qubit", level: "Level 0", min: 19 },
  "multi-qubit-systems-tensor-products": { title: "Multi-Qubit Systems and Tensor Products", level: "Level 0", min: 20 },
  "what-is-quantum-computing": { title: "What is Quantum Computing?", level: "Level 1", min: 23 },
  "what-is-a-qubit": { title: "What is a Qubit?", level: "Level 1", min: 22 },
  "bit-vs-qubit": { title: "Bit vs Qubit", level: "Level 1", min: 21 },
  superposition: { title: "Superposition", level: "Level 2", min: 21 },
  entanglement: { title: "Entanglement", level: "Level 2", min: 22 },
  "quantum-gates": { title: "Quantum Gates", level: "Level 2", min: 21 },
  "quantum-algorithms": { title: "Quantum Algorithms", level: "Level 3", min: 21 },
  "shors-algorithm": { title: "Shor’s Algorithm", level: "Level 3", min: 21 },
  "grovers-algorithm": { title: "Grover’s Algorithm", level: "Level 3", min: 21 },
  "quantum-error-correction": { title: "Quantum Error Correction", level: "Level 4", min: 23 },
  "quantum-hardware": { title: "Quantum Hardware", level: "Level 4", min: 21 },
  "quantum-complexity-theory": { title: "Quantum Complexity Theory", level: "Level 5", min: 20 },
  "density-matrices-mixed-states": { title: "Density Matrices and Mixed States", level: "Level 5", min: 20 },
  "quantum-simulation-deep-dive": { title: "Quantum Simulation Deep Dive", level: "Level 5", min: 20 },
  "adiabatic-quantum-computing": { title: "Adiabatic Quantum Computing", level: "Level 5", min: 20 },
  "quantum-networking-fundamentals": { title: "Quantum Networking Fundamentals", level: "Level 5", min: 19 },
  "path-to-fault-tolerance": { title: "The Path to Fault Tolerance", level: "Level 5", min: 20 },
  "your-first-qiskit-circuit": { title: "Your First Qiskit Circuit", level: "Level 6", min: 21 },
  "reading-a-quantum-circuit-diagram": { title: "Reading a Quantum Circuit Diagram", level: "Level 6", min: 19 },
  "common-beginner-mistakes": { title: "Common Beginner Mistakes", level: "Level 6", min: 19 },
  "choosing-your-first-quantum-framework": { title: "Choosing Your First Quantum Framework", level: "Level 6", min: 17 },
  "from-simulator-to-real-hardware": { title: "From Simulator to Real Hardware", level: "Level 6", min: 18 },
  "quantum-teleportation-lesson": { title: "Quantum Teleportation", level: "Level 7", min: 18 },
  "quantum-cryptography-lesson": { title: "Quantum Cryptography", level: "Level 7", min: 16 },
  "quantum-algorithm-design-patterns": { title: "Quantum Algorithm Design Patterns", level: "Level 7", min: 16 },
  "practice-problem-set": { title: "Practice Problem Set", level: "Level 7", min: 9 },
  "quantum-computing-explained-simply": { title: "Quantum Computing Explained Simply", level: "Level 9", min: 22 },
  "how-a-quantum-computer-works": { title: "How a Quantum Computer Works", level: "Level 9", min: 22 },
  "why-we-need-quantum-computers": { title: "Why We Need Quantum Computers", level: "Level 9", min: 23 },
  "cost-of-a-quantum-computer": { title: "How Much Does a Quantum Computer Cost?", level: "Level 9", min: 25 },
  "quantum-computing-stocks-explained": { title: "Quantum Computing Stocks Explained", level: "Level 9", min: 23 },
  "quantum-books-and-resources": { title: "Best Books and Free Resources for Learning Quantum Computing", level: "Level 9", min: 24 },
  "india-national-quantum-mission-explained": { title: "India’s National Quantum Mission Explained", level: "Level 9", min: 34 },
  "can-you-learn-quantum-computing-without-physics": { title: "Can You Learn Quantum Computing Without Physics?", level: "Level 9", min: 22 },
  "will-quantum-computers-replace-classical-computers": { title: "Will Quantum Computers Replace Classical Computers?", level: "Level 9", min: 23 },
  "is-quantum-computing-real-or-hype": { title: "Is Quantum Computing Real or Hype?", level: "Level 9", min: 23 },
  "qaoa-quantum-approximate-optimization": { title: "QAOA: Quantum Approximate Optimization", level: "Level 5", min: 24 },
  "quantum-phase-estimation": { title: "Quantum Phase Estimation", level: "Level 3", min: 26 },
  "practice-set-algorithms": { title: "Practice Set 2: Quantum Algorithms", level: "Level 7", min: 20 },
  "practice-set-foundations-math-qubits-gates": { title: "Practice Set 1: Qubits, Gates and Entanglement", level: "Level 7", min: 20 },
  "practice-set-hardware-physics-qiskit": { title: "Practice Set 3: Qiskit, Noise and Physics", level: "Level 7", min: 21 },
  "quantum-chemistry-introduction": { title: "Quantum Chemistry: An Introduction", level: "Level 5", min: 23 },
  "quantum-machine-learning-introduction": { title: "Quantum Machine Learning: An Introduction", level: "Level 5", min: 23 },
  "variational-quantum-eigensolver": { title: "The Variational Quantum Eigensolver (VQE)", level: "Level 5", min: 25 },
  "hhl-algorithm-explained": { title: "The HHL Algorithm", level: "Level 3", min: 24 },
  "quantum-amplitude-estimation-explained": { title: "Quantum Amplitude Estimation", level: "Level 3", min: 25 },
  "quantum-walks-explained": { title: "Quantum Walks", level: "Level 3", min: 24 },
  "simons-algorithm-explained": { title: "Simon’s Algorithm", level: "Level 3", min: 25 },
  "post-quantum-cryptography-nist-standards": { title: "Post-Quantum Cryptography (NIST Standards)", level: "Level 7", min: 27 },
  "will-quantum-computers-break-bitcoin": { title: "Will Quantum Computers Break Bitcoin?", level: "Level 7", min: 24 },
  "how-to-start-a-quantum-computing-career": { title: "How to Start a Career in Quantum Computing", level: "Level 6", min: 24 },
  "quantum-computing-careers-and-salary": { title: "Quantum Computing Careers and Salary", level: "Level 6", min: 24 },
  "cirq-and-pennylane-introduction": { title: "Cirq and PennyLane for Qiskit Users", level: "Level 6", min: 25 },
  "quantum-circuit-simulator-problems": { title: "Quantum Circuit Simulator Problems", level: "Level 7", min: 23 },
  "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom": { title: "Superconducting vs Trapped Ion vs Photonic vs Neutral Atom", level: "Level 4", min: 24 },
};

type Detail = { why: string; focus: string[]; check: string };

/** A Learning Centre lesson step. Title, level and time come from LESSON_META. */
export function lesson(slug: string, d: Detail, extraMinutes = 0): PathStep {
  const m = LESSON_META[slug];
  if (!m) throw new Error(`Unknown lesson slug: ${slug}`);
  return { href: `/learn/${slug}`, label: m.title, kind: "lesson", tag: m.level, minutes: m.min + extraMinutes, ...d };
}

/** Any other page on the site. */
export function page(href: string, label: string, kind: StepKind, tag: string, minutes: number, d: Detail): PathStep {
  return { href, label, kind, tag, minutes, ...d };
}
