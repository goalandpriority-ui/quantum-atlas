import type { DeepProfile } from "../deepTypes";

export const quantinuumH2: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "56 qubits with any-to-any connectivity",
      body: [
        "The paper 'The computational power of random quantum circuits in arbitrary geometries' (arXiv 2406.02501) reports that Quantinuum upgraded its H2 trapped-ion computer to run up to 56 qubits with arbitrary connectivity, meaning any qubit can interact directly with any other. The two-qubit gate fidelity is reported as 99.843(5)%.",
        "The team ran random circuit sampling on densely connected qubit layouts and reports high fidelity at a scale the authors say is beyond what current state-of-the-art classical algorithms can handle. They argue that H2 is very difficult to simulate classically and that this difficulty is likely limited mainly by qubit number, which they present as evidence that the QCCD (quantum charge-coupled device) architecture can scale to larger machines.",
      ],
    },
    {
      heading: "How to read the advantage claim",
      body: [
        "These are the authors' claims, and the abstract does not independently verify them. As with Google's 2019 result, random circuit sampling has no known practical application, and classical researchers often respond to such claims with improved simulation methods; this page did not open any rebuttal. The more durable facts are the 56-qubit all-to-all connectivity and the 99.843% two-qubit fidelity, which are measurements of the machine and can be compared with other vendors' published figures.",
        "The site's hardware table lists H2 at 99.87% to 99.94% two-qubit fidelity and uses ytterbium and barium ions; I did not open a primary source for those ranges, so the paper's 99.843% is the figure to quote for the 56-qubit sampling experiment.",
      ],
      bullets: [
        "Qubits: up to 56, arbitrary connectivity.",
        "Two-qubit gate fidelity: 99.843(5)% (paper).",
        "Experiment: random circuit sampling, claimed beyond classical simulation by the authors.",
        "Architecture: QCCD trapped ions.",
      ],
    },
  ],
  refs: [
    { title: "The computational power of random quantum circuits in arbitrary geometries", url: "https://arxiv.org/abs/2406.02501", publisher: "arXiv (Quantinuum)", note: "Opened. Source for the 56 qubits, the 99.843% fidelity and the classical-simulation claim." },
    { title: "Quantum Supremacy using a Programmable Superconducting Processor", url: "https://research.google/pubs/pub48651/", publisher: "Google Research", note: "Opened. The earlier sampling experiment for comparison." },
  ],
};
