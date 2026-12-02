import type { DeepProfile } from "../deepTypes";

export const quantumImaginaryTimeEvolution: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "A different route to ground states",
      body: [
        "Imaginary-time evolution is a classical technique that drives a state toward the lowest-energy state of a Hamiltonian. Motta and colleagues' paper 'Determining eigenstates and thermal states on a quantum computer using quantum imaginary time evolution' (arXiv 1901.07653, published in Nature Physics in 2020) proposes quantum imaginary time evolution (QITE) and a quantum Lanczos method, both quantum analogues of classical algorithms, for finding ground and excited states. QITE is also used as a subroutine for thermal (Gibbs) averages.",
        "The authors say the methods avoid both deep circuits and ancillary qubits, and avoid the high-dimensional classical optimisation that variational methods need. They contrast this with phase estimation, which requires deep circuits with ancillas that are hard to run reliably without error correction.",
      ],
    },
    {
      heading: "What was actually shown",
      body: [
        "The algorithms were tested with exact classical emulation and with small prototype circuits on the Rigetti quantum virtual machine and the Aspen-1 quantum processor. These are proof-of-concept runs, not evidence of large-scale performance. The abstract does not spell out limitations; in general, the cost of each step depends on how far quantum correlations spread, which can make the classical bookkeeping grow quickly for strongly entangled states, so check the full paper before relying on the efficiency claim.",
      ],
      bullets: [
        "No ancilla qubits and no deep phase-estimation circuits (as claimed).",
        "No classical optimiser loop, unlike VQE.",
        "Demonstrated: small prototypes on Rigetti hardware and a simulator.",
      ],
    },
  ],
  refs: [
    { title: "Determining eigenstates and thermal states on a quantum computer using quantum imaginary time evolution", url: "https://www.arxiv.org/abs/1901.07653", publisher: "arXiv (Motta et al.)", note: "Opened. Source for the methods, the no-ancilla claim and the prototype demonstrations." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al.)", note: "Opened. The variational alternative." },
  ],
};
