import type { ResearchPaper } from "../researchTypes";

export const bravyiKitaevCodesLatticeWithBoundary1998: ResearchPaper = {
  slug: "bravyi-kitaev-codes-lattice-with-boundary-1998",
  title: "Quantum codes on a lattice with boundary",
  authors: "Sergey B. Bravyi and Alexei Yu. Kitaev",
  institution: "L. D. Landau Institute for Theoretical Physics, Moscow; California Institute of Technology",
  date: "1998",
  category: "error-correction",
  difficulty: 3,
  plainSummary: "Kitaev’s toric code needs qubits on a closed surface such as a torus, which no flat chip can provide. Bravyi and Kitaev showed that a flat patch works if its edge is cut into pieces of two kinds, alternating around the border. The simplest patch, with two pieces of each kind, stores one logical qubit protected by local checks: the planar surface code.",
  keyFindings: [
    "Qubits sit on the edges of a flat square lattice; vertex checks are products of σˣ and face checks products of σᶻ, as in the toric code.",
    "The border has two boundary types, an x-boundary and a z-boundary; checks next to the border simply lose their missing edges.",
    "An n × m patch has 2nm + n + m + 1 qubits and 2nm + n + m independent checks, so it encodes exactly one qubit.",
    "The code distance is the shortest path joining two border pieces of the same type: min{n + 1, m + 1} for the n × m patch.",
    "A disk whose border alternates k times between the two types encodes k − 1 qubits, counted by a relative homology group.",
  ],
  realWorldImpact: "Surface-code memory experiments store their logical qubit in a flat patch with two boundary types alternating around the border, the pattern this paper set out. Examples are the 17-qubit distance-3 experiment posted by Krinner and colleagues in 2021 and Google Quantum AI’s 101-qubit distance-7 memory reported in 2024. Later work changed the lattice orientation and added decoders, gates and thresholds, none of which are in this short preprint.",
  technicalAbstract: "The authors define a new family of additive quantum codes with local checks. Qubits are placed on the edges of a two-dimensional lattice, and each vertex and each face contributes one stabilizer generator. The lattice has a boundary made of alternating segments with two different boundary conditions. The logical operators, and hence the number of encoded qubits and the code distance, are described using relative homology groups of the surface with respect to the boundary segments.",
  venue: "arXiv preprint quant-ph/9811052, submitted 20 November 1998 (the arXiv page lists no journal reference)",
  arxiv: "quant-ph/9811052",
  reference: "Bravyi, S. B., & Kitaev, A. Yu. (1998). Quantum codes on a lattice with boundary. arXiv preprint quant-ph/9811052.",
  lastUpdated: "December 30, 2026",
};
