import { learningLevels } from "./learning";
import { dictionaryTerms } from "./dictionary";

// Links between dictionary terms and the lessons that teach them.
// Keys are dictionary term slugs; values are lesson slugs (see learning.ts).
export const termLessons: Record<string, string[]> = {
  "qubit": ["what-is-a-qubit", "the-math-of-a-qubit"],
  "entanglement": ["entanglement", "multi-qubit-systems-tensor-products"],
  "superposition": ["superposition", "the-math-of-a-qubit"],
  "quantum-gate": ["quantum-gates"],
  "bloch-sphere": ["the-math-of-a-qubit"],
  "decoherence": ["quantum-error-correction", "density-matrices-mixed-states"],
  "bell-state": ["entanglement", "reading-a-quantum-circuit-diagram"],
  "quantum-circuit": ["reading-a-quantum-circuit-diagram", "your-first-qiskit-circuit"],
  "nisq": ["path-to-fault-tolerance", "quantum-hardware"],
  "quantum-supremacy": ["quantum-complexity-theory", "quantum-computing-explained-simply"],
  "post-quantum-cryptography": ["post-quantum-cryptography-nist-standards", "will-quantum-computers-break-bitcoin"],
  "coherence-time": ["quantum-hardware", "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "gate-fidelity": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom", "quantum-hardware"],
  "logical-qubit": ["quantum-error-correction", "path-to-fault-tolerance"],
  "quantum-advantage": ["quantum-complexity-theory", "quantum-algorithms"],
  "trapped-ion-qubit": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom", "quantum-hardware"],
  "superconducting-qubit": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom", "quantum-hardware"],
  "neutral-atom-qubit": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom", "quantum-hardware"],
  "photonic-qubit": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom", "quantum-hardware"],
  "ancilla-qubit": ["quantum-error-correction", "quantum-phase-estimation"],
  "hadamard-gate": ["quantum-gates", "superposition"],
  "cnot-gate": ["quantum-gates", "entanglement"],
  "pauli-gates": ["quantum-gates", "the-math-of-a-qubit"],
  "no-cloning-theorem": ["quantum-cryptography-lesson", "quantum-teleportation-lesson"],
  "quantum-interference": ["quantum-algorithm-design-patterns", "quantum-circuit-simulator-problems"],
  "barren-plateau": ["variational-quantum-eigensolver", "cirq-and-pennylane-introduction"],
  "algorithmic-qubits": ["quantum-hardware", "cost-of-a-quantum-computer"],
  "quantum-volume": ["quantum-hardware", "from-simulator-to-real-hardware"],
  "harvest-now-decrypt-later": ["post-quantum-cryptography-nist-standards", "will-quantum-computers-break-bitcoin"],
  "quantum-repeater": ["quantum-networking-fundamentals"],
  "rydberg-state": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "qccd-architecture": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "gkp-qubit": ["quantum-hardware", "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "ansatz": ["variational-quantum-eigensolver", "qaoa-quantum-approximate-optimization"],
  "circuit-depth": ["reading-a-quantum-circuit-diagram", "quantum-circuit-simulator-problems"],
  "random-circuit-sampling": ["quantum-complexity-theory"],
  "quantum-error-mitigation": ["from-simulator-to-real-hardware", "quantum-error-correction"],
  "fault-tolerance": ["path-to-fault-tolerance", "quantum-error-correction"],
  "quantum-walk": ["quantum-walks-explained"],
  "dilution-refrigerator": ["quantum-hardware", "cost-of-a-quantum-computer"],
  "optical-tweezers": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "quantum-chemistry-simulation": ["quantum-chemistry-introduction", "quantum-simulation-deep-dive"],
  "quantum-machine-learning": ["quantum-machine-learning-introduction"],
  "syndrome-measurement": ["quantum-error-correction"],
  "surface-code": ["quantum-error-correction", "path-to-fault-tolerance"],
  "qubit-connectivity": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom", "quantum-hardware"],
  "quantum-cloud-computing": ["from-simulator-to-real-hardware", "your-first-qiskit-circuit"],
  "quantum-sensing": ["quantum-physics-in-daily-life"],
  "measurement-collapse": ["schrodingers-cat-and-measurement"],
  "hilbert-space": ["linear-algebra-for-quantum-computing"],
  "density-matrix": ["density-matrices-mixed-states"],
  "tensor-product": ["multi-qubit-systems-tensor-products"],
  "unitary-operator": ["linear-algebra-for-quantum-computing", "quantum-gates"],
  "eigenstate": ["linear-algebra-for-quantum-computing", "quantum-phase-estimation"],
  "born-rule": ["schrodingers-cat-and-measurement", "the-math-of-a-qubit"],
  "hamiltonian": ["quantum-simulation-deep-dive", "adiabatic-quantum-computing"],
  "schrodinger-equation": ["what-is-quantum-mechanics"],
  "rotation-gate": ["quantum-gates", "cirq-and-pennylane-introduction"],
  "t-gate": ["quantum-gates", "quantum-error-correction"],
  "toffoli-gate": ["quantum-gates", "grovers-algorithm"],
  "swap-gate": ["quantum-gates", "quantum-circuit-simulator-problems"],
  "clifford-group": ["quantum-error-correction", "quantum-circuit-simulator-problems"],
  "universal-gate-set": ["quantum-gates"],
  "quantum-oracle": ["grovers-algorithm", "qiskit-deutsch-jozsa-bernstein-vazirani", "simons-algorithm-explained"],
  "transpilation": ["from-simulator-to-real-hardware"],
  "bell-inequality": ["entanglement", "quantum-circuit-simulator-problems"],
  "uncertainty-principle": ["uncertainty-principle"],
  "quantum-teleportation": ["quantum-teleportation-lesson"],
  "quantum-tunneling": ["quantum-tunnelling"],
  "transmon": ["quantum-hardware", "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "spin-qubit": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "topological-qubit": ["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "nitrogen-vacancy-center": ["quantum-hardware"],
  "cryo-cmos": ["quantum-hardware", "cost-of-a-quantum-computer"],
  "crosstalk": ["quantum-hardware", "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "t1-t2-times": ["quantum-hardware", "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "leakage-error": ["quantum-hardware"],
  "readout-error": ["from-simulator-to-real-hardware", "quantum-hardware"],
  "stabilizer-code": ["quantum-error-correction"],
  "code-distance": ["quantum-error-correction", "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "threshold-theorem": ["quantum-error-correction", "path-to-fault-tolerance"],
  "magic-state-distillation": ["quantum-error-correction", "path-to-fault-tolerance"],
  "qldpc-code": ["quantum-error-correction", "path-to-fault-tolerance"],
  "cat-qubit": ["quantum-hardware"],
  "randomized-benchmarking": ["quantum-hardware", "from-simulator-to-real-hardware"],
  "cross-entropy-benchmarking": ["quantum-complexity-theory"],
  "logical-error-rate": ["quantum-error-correction", "superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"],
  "bqp": ["quantum-complexity-theory"],
  "hybrid-quantum-classical": ["variational-quantum-eigensolver", "cirq-and-pennylane-introduction"],
  "variational-quantum-algorithm": ["variational-quantum-eigensolver", "qaoa-quantum-approximate-optimization"],
  "quantum-annealing": ["adiabatic-quantum-computing"],
  "quantum-speedup": ["quantum-algorithms", "quantum-complexity-theory"],
  "quantum-key-distribution": ["quantum-cryptography-lesson"],
  "quantum-random-number-generator": ["quantum-cryptography-lesson"],
  "quantum-internet": ["quantum-networking-fundamentals"],
  "entanglement-swapping": ["quantum-networking-fundamentals", "quantum-teleportation-lesson"],
  "quantum-simulator": ["quantum-circuit-simulator-problems", "your-first-qiskit-circuit"],
  "quantum-sdk": ["choosing-your-first-quantum-framework", "cirq-and-pennylane-introduction"],
  "pulse-level-control": ["quantum-hardware"],
};

const lessonTitle = new Map<string, string>();
for (const level of learningLevels) {
  for (const a of level.articles) lessonTitle.set(a.slug, a.title);
}

export function lessonsForTerm(termSlug: string): { slug: string; title: string }[] {
  return (termLessons[termSlug] ?? [])
    .filter((s) => lessonTitle.has(s))
    .map((s) => ({ slug: s, title: lessonTitle.get(s) as string }));
}

export function termsForLesson(lessonSlug: string): { slug: string; term: string }[] {
  const out: { slug: string; term: string }[] = [];
  for (const t of dictionaryTerms) {
    if ((termLessons[t.slug] ?? []).includes(lessonSlug)) out.push({ slug: t.slug, term: t.term });
  }
  return out;
}
