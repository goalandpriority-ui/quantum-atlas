import type { DeepProfile } from "../deepTypes";

export const linearCombinationOfUnitaries: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Simulation as a weighted sum, not a sequence",
      body: [
        "Childs and Wiebe's 'Hamiltonian Simulation Using Linear Combinations of Unitary Operations' (arXiv 1202.5822, Quantum Information and Computation 12, 2012) takes a different route from product formulas. Product formulas approximate the dynamics with a sequence of unitary operations applied one after another. This paper builds the simulation from a weighted sum of unitaries.",
        "The authors introduce a general method for implementing such sums of nearby unitaries that succeeds with near certainty, and argue it is optimal among a broad class of methods. They say the algorithm scales better with the simulation error than any Hamiltonian simulation technique known at the time. The abstract gives no explicit formulas, so this page does not quote a scaling expression; read the paper for the exact bounds.",
      ],
    },
    {
      heading: "The idea in plain terms",
      body: [
        "A quantum computer can only apply unitaries directly, but it can apply a sum of them using an ancilla register: prepare the ancilla in a superposition whose amplitudes are the weights, apply each unitary controlled on the ancilla, and then undo the ancilla preparation. Measuring the ancilla in the right outcome leaves the system with the weighted sum applied. Because the outcome is probabilistic, 'oblivious' amplitude amplification, a variant of Grover-style amplification that works without knowing the input state, is used to make success near certain.",
        "This approach is a conceptual ancestor of the block-encoding and polynomial-transformation methods in the QSVT framework, which is why it appears often in later simulation algorithms.",
      ],
      bullets: [
        "Core operation: apply a weighted sum of unitaries using an ancilla register.",
        "Fix for probabilistic success: amplification that works without knowing the input state.",
        "Main gain: much better scaling as the required accuracy tightens, compared with product formulas.",
      ],
    },
  ],
  refs: [
    { title: "Hamiltonian Simulation Using Linear Combinations of Unitary Operations", url: "https://www.arxiv.org/abs/1202.5822", publisher: "arXiv (A. M. Childs, N. Wiebe)", note: "Opened. Source for the weighted-sum technique and the better-error-scaling claim; no explicit formulas in the abstract." },
    { title: "Quantum singular value transformation and beyond", url: "https://arxiv.org/abs/1806.01838v1", publisher: "arXiv (Gilyen, Su, Low, Wiebe)", note: "Opened. A later unifying framework." },
  ],
};
