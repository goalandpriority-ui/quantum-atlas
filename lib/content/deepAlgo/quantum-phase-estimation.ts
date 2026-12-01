import type { DeepProfile } from "../deepTypes";

export const quantumPhaseEstimation: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Two papers that define the idea",
      body: [
        "Phase estimation has two classic references that this page opened. Alexei Kitaev's 'Quantum measurements and the Abelian Stabilizer Problem' (arXiv quant-ph/9511026) presents a polynomial-time quantum algorithm for the Abelian stabilizer problem, which includes factoring and the discrete logarithm, and relies on a procedure for measuring an eigenvalue of a unitary operator. The same procedure yields a polynomial quantum Fourier transform for any finite Abelian group.",
        "Cleve, Ekert, Macchiavello and Mosca's 'Quantum Algorithms Revisited' (arXiv quant-ph/9708016) argues that quantum algorithms work by interference among computational paths, amplifying correct results and cancelling incorrect ones. Treating quantum computation as multi-particle interference reveals a shared structure, and the authors show how several known algorithms relate to different forms of phase estimation.",
        "Taken together, they give a useful way to think: phase estimation is the common subroutine, and many famous algorithms are special cases or close relatives.",
      ],
    },
    {
      heading: "What the algorithm computes",
      body: [
        "Given a unitary operator U and an eigenvector |u> with U|u> = e^(2 pi i phi)|u>, phase estimation finds phi to n bits of precision. It uses a register of n control qubits, each controlling a power of U (U, U^2, U^4 and so on), which writes the phase into the control register in a Fourier-transformed form. An inverse quantum Fourier transform then converts that into a binary number that can be measured.",
        "The precision grows with the number of control qubits, and the cost grows too, since reaching n bits requires applying U about 2^n times in total. That is why high-precision phase estimation needs long coherent circuits, which is hard on noisy hardware and the reason shallower variational methods exist.",
      ],
      bullets: [
        "Input: a unitary U and a state that is (or overlaps with) an eigenvector.",
        "Output: the eigenphase phi to n bits, with some probability of error that can be reduced with extra qubits.",
        "Key ingredients: controlled powers of U and the inverse quantum Fourier transform.",
        "Cost: roughly 2^n applications of U for n bits of precision.",
      ],
    },
    {
      heading: "Where it is used",
      body: [
        "Shor's algorithm is period finding, which can be phrased as phase estimation of a modular-multiplication operator. HHL uses phase estimation to read out the eigenvalues of a matrix. Quantum chemistry proposes phase estimation on the molecular Hamiltonian's time-evolution operator to obtain ground-state energies with guaranteed precision, which is the long-term alternative to VQE. Quantum counting and amplitude estimation are phase estimation applied to the Grover iteration.",
        "A practical point on the chemistry use case: phase estimation gives the energy of whichever eigenstate your input state overlaps with. If the input has poor overlap with the ground state, the success probability is low. That is why high-quality state preparation is an active research area, and why VQE is expected to supply starting states for phase estimation on future hardware.",
      ],
    },
    {
      heading: "Iterative variants for smaller machines",
      body: [
        "Kitaev's style of procedure can be run with a single control qubit reused many times, measuring and feeding the result forward. This iterative form trades extra classical processing for far fewer qubits, and it is the version that fits early fault-tolerant hardware best. This site has a separate page on iterative phase estimation.",
      ],
    },
  ],
  refs: [
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev)", note: "Opened. Source for the eigenvalue-measurement procedure and the Abelian-group Fourier transform." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv (Cleve, Ekert, Macchiavello, Mosca)", note: "Opened. Source for the interference view and the link between algorithms and phase estimation." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al.)", note: "Opened. Source for phase estimation's coherence requirement versus VQE." },
  ],
};
