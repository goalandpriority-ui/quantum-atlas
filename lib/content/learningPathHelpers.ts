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
