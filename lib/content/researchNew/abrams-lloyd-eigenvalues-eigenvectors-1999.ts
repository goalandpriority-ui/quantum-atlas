import type { ResearchPaper } from "../researchTypes";

export const abramsLloydEigenvaluesEigenvectors1999: ResearchPaper = {
  slug: "abrams-lloyd-eigenvalues-eigenvectors-1999",
  title: "Quantum algorithm providing exponential speed increase for finding eigenvalues and eigenvectors",
  authors: "Daniel S. Abrams, Seth Lloyd",
  institution: "Department of Physics and d’Arbeloff Laboratory for Information Sciences and Technology, Department of Mechanical Engineering, Massachusetts Institute of Technology",
  date: "1999 (preprint 1998)",
  category: "algorithms",
  difficulty: 3,
  plainSummary: "Abrams and Lloyd join two ideas: simulating a Hamiltonian’s time evolution on a quantum computer, and reading a phase with a quantum Fourier transform. Started from a rough guess of an energy eigenstate, the circuit returns one energy eigenvalue and leaves the matching eigenvector in the register, with a success rate set by how much the guess overlaps that eigenstate.",
  keyFindings: [
    "Each run returns eigenvalue k with probability |⟨guess|k⟩|², so the method is efficient only when the guess’s overlap with the wanted state is not exponentially small.",
    "Measuring the energy collapses the system register onto the matching eigenvector, which can then be measured for other properties.",
    "Eigenvalue accuracy improves as 1/M, where M = 2^m is the number of Fourier-transform points; 6 or 7 index qubits are suggested.",
    "For a five-electron boron atom the authors estimate about 60 qubits in an orbital basis, or about 100 on a position grid.",
    "Gate counts and the effect of errors are left as open questions.",
  ],
  realWorldImpact: "This letter is the usual citation for using phase estimation to compute energies of physical systems, the plan later worked out for molecules by Aspuru-Guzik and co-workers in 2005 and run on two-qubit photonic and NMR devices for molecular hydrogen in 2010. Its main caveat, that the starting state must overlap the ground state well, is still the central open question about quantum advantage in chemistry.",
  technicalAbstract: "The authors give a polynomial-time quantum algorithm that finds eigenvalues and eigenvectors of a Hamiltonian. It simulates the evolution operator e^(−iHt) with local product steps, applies it a controlled number of times to an approximate eigenvector, and uses the quantum fast Fourier transform on an index register to read the eigenphase. The method fits problems in ab initio physics and chemistry for which the known classical algorithms take exponential time. For concrete atomic-physics problems they estimate that classically intractable instances could be handled with roughly 50 to 100 qubits.",
  venue: "Physical Review Letters, volume 83, page 5162 (1999)",
  arxiv: "quant-ph/9807070",
  reference: "Abrams, D. S., and Lloyd, S. (1999). Quantum algorithm providing exponential speed increase for finding eigenvalues and eigenvectors. Physical Review Letters, 83, 5162. DOI 10.1103/PhysRevLett.83.5162. arXiv:quant-ph/9807070.",
  lastUpdated: "December 29, 2026",
};
