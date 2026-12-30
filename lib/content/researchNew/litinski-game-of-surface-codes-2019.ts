import type { ResearchPaper } from "../researchTypes";

export const litinskiGameOfSurfaceCodes2019: ResearchPaper = {
  slug: "litinski-game-of-surface-codes-2019",
  title: "A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery",
  authors: "Daniel Litinski",
  institution: "Dahlem Center for Complex Quantum Systems, Freie Universität Berlin",
  date: "2019 (preprint 2018)",
  category: "error-correction",
  difficulty: 4,
  plainSummary: "Litinski turns a surface-code quantum computer into a board game of tiles, patches and measurements, with a price in time steps for every move. With those rules he designs layouts that trade qubits for speed, and estimates that one example computation could take 4 hours on about 55,000 qubits or 22 minutes on about 120,000.",
  keyFindings: [
    "Any Clifford+T circuit can be rewritten as a sequence of π/8 Pauli product rotations, each done by one multi-qubit measurement that consumes a magic state.",
    "Lattice surgery is reduced to a few priced rules: one time step (about d code cycles) per multi-patch measurement, zero for single-patch preparation and readout.",
    "Three data-block layouts (compact, intermediate, fast) use 1.5n + 3, 2n + 4 and about 2n + √(8n) tiles and consume a magic state every 9, 5 or 1 time steps at most.",
    "His 15-to-1 distillation block uses 11 tiles for 11 time steps, 121d³ in space-time, against 750d³ for an earlier hole-braiding layout.",
    "For 100 qubits, 10⁸ T gates and p = 10⁻⁴, the estimates run from 55,400 qubits for about 4 hours down to about 330 million qubits for 1 second.",
  ],
  realWorldImpact: "The tile rules became a shared language for surface-code resource estimates, and Litinski’s own later factory and architecture papers count cost the same way. Together with Fowler and Gidney’s parallel 2018 paper, it made lattice surgery rather than defect braiding the default. Its numbers are estimates under a stated error model, not measurements; the experiments checked here, up to 2026, show lattice surgery only between two small code patches.",
  technicalAbstract: "The paper asks how to run a gate circuit on a surface-code architecture with as little overhead as possible. It presents schemes for small, intermediate and large machines that trade computation time for qubit count. All schemes are built from surface-code patches, which keep the space cost low, joined by lattice surgery. The design rules are stated as a tile-based game, so the schemes can be followed with only the notions of qubits and measurements. As a worked case, at a physical error rate of 10⁻⁴ and a 1 µs code cycle, a 100-qubit computation with T count 10⁸ and T depth 10⁶ is estimated to need 55,000 qubits for 4 hours, 120,000 qubits for 22 minutes, or 330 million qubits for 1 second.",
  venue: "Quantum, volume 3, article 128 (2019)",
  arxiv: "1808.02892",
  reference: "Litinski, D. (2019). A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery. Quantum, 3, 128. DOI: 10.22331/q-2019-03-05-128. arXiv:1808.02892.",
  lastUpdated: "December 30, 2026",
};
