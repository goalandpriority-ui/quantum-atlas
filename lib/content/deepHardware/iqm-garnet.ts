import type { DeepProfile } from "../deepTypes";

export const iqmGarnet: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What the IQM benchmark paper reports",
      body: [
        "IQM's paper 'Technology and Performance Benchmarks of IQM's 20-Qubit Quantum Computer' (arXiv 2408.12433) describes IQM's superconducting technology and a 20-qubit system built around the Garnet QPU, which the authors plan to scale to 150 qubits. The key results are a median two-qubit gate fidelity of 99.5% and genuine entanglement of all 20 qubits in a Greenberger-Horne-Zeilinger (GHZ) state. The benchmarks cover both the QPU and system-level performance.",
        "The abstract page I opened does not describe the qubit layout or connectivity, so this page does not summarise the topology. The site's hardware table lists a median CZ fidelity of 99.51% across 30 pairs, median T1 of about 40 microseconds and median T2* of about 25 microseconds from a 2024 benchmark; the 99.5% in the paper's abstract is consistent with that, but I did not open the body to confirm the other numbers.",
      ],
    },
    {
      heading: "Why a 20-qubit GHZ state matters",
      body: [
        "A GHZ state across all qubits is a demanding test because it needs good gates, good connectivity and low crosstalk simultaneously, and its fidelity falls quickly as noise accumulates. It is a standard benchmark for checking that a chip is genuinely entangling all of its qubits, not just pairs. It is not a test of useful computation.",
        "For users, Garnet is a mid-size research and education machine. Its main value is access to a well-characterised European superconducting system, not raw scale.",
      ],
      bullets: [
        "Qubits: 20 (Garnet QPU); scale-up target 150 qubits.",
        "Median two-qubit gate fidelity: 99.5% (paper abstract).",
        "GHZ test: all 20 qubits genuinely entangled.",
        "Topology: not stated in the abstract.",
      ],
    },
  ],
  refs: [
    { title: "Technology and Performance Benchmarks of IQM's 20-Qubit Quantum Computer", url: "https://arxiv.org/abs/2408.12433", publisher: "arXiv (IQM)", note: "Opened. Source for the 99.5% median fidelity and the 20-qubit GHZ result." },
  ],
};
