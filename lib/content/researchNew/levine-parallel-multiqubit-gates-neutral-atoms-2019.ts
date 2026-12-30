import type { ResearchPaper } from "../researchTypes";

export const levineParallelMultiqubitGatesNeutralAtoms2019: ResearchPaper = {
  slug: "levine-parallel-multiqubit-gates-neutral-atoms-2019",
  title: "Parallel implementation of high-fidelity multi-qubit gates with neutral atoms",
  authors: "Harry Levine, Alexander Keesling, Giulia Semeghini and 8 others",
  institution: "Harvard University, MIT, University of Chicago, Gordon College and ITAMP (Harvard-Smithsonian Center for Astrophysics)",
  date: "2019",
  category: "hardware",
  difficulty: 3,
  plainSummary:
    "The Harvard group ran two- and three-qubit entangling gates on rubidium atoms held in a line of optical tweezers, using Rydberg interactions and laser beams that shine on all atoms at once. A new two-pulse controlled-phase gate gave a Bell-state fidelity of at least 95.0%, or at least 97.4% after removing preparation and readout errors, on five atom pairs in parallel.",
  keyFindings: [
    "A controlled-Z gate made from two global laser pulses with a phase jump between them, taking 0.4 µs and needing no beam aimed at a single atom.",
    "Bell states on five separate pairs at once: raw fidelity 95.9(2)%, rigorous lower bound 95.0(2)%, and 97.4(3)% after SPAM correction in the main text.",
    "A CNOT built from the gate reached a SPAM-corrected truth-table fidelity of at least 96.5(3)%.",
    "A three-qubit CCZ gate from one shaped 1.2 µs pulse, run on four triplets in parallel and turned into a Toffoli gate with local rotations.",
    "The Toffoli truth table reached at least 87.0(4)% after SPAM correction, and an X-basis phase check gave at least 86.2(6)%.",
  ],
  realWorldImpact:
    "The paper moved Rydberg gates on long-lived hyperfine qubits from the 70% range of 2010 to the mid-90s, and showed that one global laser could drive many gates at once. Its two-pulse gate became a standard reference protocol that later time-optimal gates were measured against, and the same group’s 99.5% gates and logical-qubit processor of 2023 grew out of this line of work.",
  technicalAbstract:
    "The authors report universal two- and three-qubit entangling gates on neutral-atom qubits stored in long-lived hyperfine ground states. The gates use excitation to strongly interacting Rydberg states and are applied in parallel to separate clusters of atoms in a one-dimensional tweezer array. They introduce a fast controlled-phase protocol that needs only global driving, and measure a Bell-state fidelity of at least 95.0(2)% and an entangling-operation fidelity of at least 97.4(3)% after correcting state preparation and measurement errors, averaged over five pairs. They also show a proof-of-principle Toffoli gate built from a single optimized three-atom pulse.",
  venue: "Physical Review Letters, volume 123, article 170503 (2019); DOI 10.1103/PhysRevLett.123.170503",
  arxiv: "1908.06101",
  reference:
    "Levine, H., Keesling, A., Semeghini, G., Omran, A., Wang, T. T., Ebadi, S., Bernien, H., Greiner, M., Vuletić, V., Pichler, H., and Lukin, M. D. (2019). Parallel implementation of high-fidelity multi-qubit gates with neutral atoms. Physical Review Letters, 123, 170503. DOI 10.1103/PhysRevLett.123.170503. Preprint arXiv:1908.06101 (16 August 2019).",
  lastUpdated: "December 30, 2026",
};
