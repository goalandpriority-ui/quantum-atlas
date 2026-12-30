import type { ResearchPaper } from "../researchTypes";

export const raussendorfHarringtonHighThreshold2007: ResearchPaper = {
  slug: "raussendorf-harrington-high-threshold-2007",
  title: "Fault-tolerant quantum computation with high threshold in two dimensions",
  authors: "Robert Raussendorf, Jim Harrington",
  institution: "Perimeter Institute for Theoretical Physics; Los Alamos National Laboratory",
  date: "2007 (preprint 2006)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "Raussendorf and Harrington showed how a flat sheet of qubits, each acting only with its neighbours, can run a complete fault-tolerant quantum computer. They build a three-dimensional cluster state one slice at a time, store logical qubits in holes of a surface code, and report that the computation still succeeds when each of four error sources fails about 0.75% of the time.",
  keyFindings: [
    "The scheme needs only nearest-neighbour Ising interactions in a plane plus single-qubit preparation and measurement; one axis of a 3D cluster state becomes time.",
    "Logical qubits are pairs of holes in a surface code; a CNOT comes from winding one kind of hole around the other, so it is protected by topology.",
    "Simulations with a matching decoder give a threshold of 7.5 × 10⁻³ per source for preparation, Hadamard, controlled-Z and measurement errors.",
    "Non-Clifford gates use injected magic states purified by Bravyi–Kitaev distillation, whose own threshold is 1/(6√35) ≈ 2.8%, so the topological part sets the limit.",
    "Resources grow as S log³ S for a circuit of S gates, a polylogarithmic overhead.",
  ],
  realWorldImpact: "The paper turned the surface code from a quantum memory into a plan for a whole computer laid out on a chip: a square grid, repeated check measurements, and logical gates made by moving holes in the code. Fowler, Stephens and Groszkowski rewrote it in 2008 as a scheme acting directly on the surface code, and the 2021 photonic blueprint of Bourassa and colleagues is built on the three-dimensional lattice from the same group.",
  technicalAbstract: "The authors give a fault-tolerant scheme for a local architecture in two spatial dimensions. It starts from a three-dimensional cluster state, created slice by slice so that one dimension of the lattice is real time. Measuring most qubits in the X basis performs topological error correction; thick lines of Z measurements carve defects that encode qubits and fix the Clifford part of the circuit, where CNOT arises from linking primal and dual defects; isolated qubits measured in the Y or (X+Y)/√2 basis inject states for magic-state distillation. In a model where preparation, gate and measurement steps each fail with probability p, the threshold is 0.75% per source, and the overhead is polylogarithmic in circuit size.",
  venue: "Physical Review Letters 98, 190504 (2007)",
  arxiv: "quant-ph/0610082",
  reference: "R. Raussendorf and J. Harrington (2007). Fault-tolerant quantum computation with high threshold in two dimensions. Physical Review Letters, 98, 190504. DOI: 10.1103/PhysRevLett.98.190504. arXiv:quant-ph/0610082.",
  lastUpdated: "December 30, 2026",
};
