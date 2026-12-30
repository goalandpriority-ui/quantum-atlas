import type { ResearchPaper } from "../researchTypes";

export const omalleyScalableMolecularEnergies2016: ResearchPaper = {
  slug: "omalley-scalable-molecular-energies-2016",
  title: "Scalable Quantum Simulation of Molecular Energies",
  authors: "P. J. J. O’Malley, R. Babbush, I. D. Kivlichan and 27 others (including J. Romero, J. R. McClean, P. J. Love, H. Neven, A. Aspuru-Guzik and J. M. Martinis)",
  institution: "University of California, Santa Barbara; Google Inc.; Harvard University; Lawrence Berkeley National Laboratory; Tufts University; University College London",
  date: "2016 (preprint 2015)",
  category: "hardware",
  difficulty: 3,
  plainSummary: "A Google and UC Santa Barbara team, with chemists from Harvard and elsewhere, computed the energy of the hydrogen molecule at many bond lengths on superconducting qubits, using two different quantum algorithms. The variational method reached chemical accuracy; phase estimation did not. The comparison suggested that the variational loop can soak up some calibration errors that ruin phase estimation.",
  keyFindings: [
    "VQE with a one-parameter unitary coupled cluster state on two Xmon qubits gave the H₂ dissociation energy within (8 ± 5) × 10⁻⁴ hartree, below the 1.6 × 10⁻³ target.",
    "Running the theoretically best angle instead of the experimentally best one raised that error to 1.1 × 10⁻² hartree, evidence that the classical loop absorbs systematic errors.",
    "Trotterised phase estimation on three qubits, with one Trotter step, gave an error of (1 ± 1) × 10⁻² hartree.",
    "One VQE sequence used 11 single-qubit gates and two CZ gates; phase estimation needed at least 51 single-qubit and 14 two-qubit gates.",
    "The Hamiltonian came from efficiently computable coefficients, avoiding the classical exponentiation of the full matrix used in earlier demonstrations.",
  ],
  realWorldImpact: "The authors describe it as the first electronic structure calculation on a quantum computer without exponentially costly precompilation. Its finding that VQE tolerates some systematic errors became a standard argument for variational methods on noisy hardware. Larger-molecule VQE by Kandala and coauthors in 2017, trapped-ion chemistry by Hempel and coauthors in 2018 and a 12-qubit superconducting Hartree–Fock run in 2020 built on the same recipe.",
  technicalAbstract: "The authors present an electronic structure calculation on a quantum processor that does not rely on exponentially expensive classical precompilation. On a programmable array of superconducting qubits they compute the potential energy curve of molecular hydrogen in two ways: with the unitary coupled cluster ansatz optimised by the variational quantum eigensolver, which reproduces the dissociation energy to chemical accuracy, and with the canonical approach of Trotterised time evolution read out by quantum phase estimation. Comparing the two, they find the variational method more robust to certain errors, and argue that variational simulation of molecules beyond classical reach could become feasible on near-term devices.",
  venue: "Physical Review X, volume 6, article 031007 (2016)",
  arxiv: "1512.06860",
  reference: "O’Malley, P. J. J., Babbush, R., Kivlichan, I. D., Romero, J., McClean, J. R., Barends, R., Kelly, J., Roushan, P., Tranter, A., Ding, N., Campbell, B., Chen, Y., Chen, Z., Chiaro, B., Dunsworth, A., Fowler, A. G., Jeffrey, E., Megrant, A., Mutus, J. Y., Neill, C., Quintana, C., Sank, D., Vainsencher, A., Wenner, J., White, T. C., Coveney, P. V., Love, P. J., Neven, H., Aspuru-Guzik, A., and Martinis, J. M. (2016). Scalable quantum simulation of molecular energies. Physical Review X, 6, 031007. DOI 10.1103/PhysRevX.6.031007. arXiv:1512.06860.",
  lastUpdated: "December 29, 2026",
};
