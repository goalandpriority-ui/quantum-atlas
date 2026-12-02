import type { DeepProfile } from "../deepTypes";

export const ibmEagle: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The 127-qubit utility experiment",
      body: [
        "Eagle is best known for IBM's 2023 'utility' experiment. IBM's own blog on the result says the experiment used all 127 qubits of the Eagle processor, running circuits 60 steps deep, which IBM describes as among the longest and most complex circuits run successfully up to that point. The model was the quantum Ising model, with the average magnetisation as the measured quantity.",
        "IBM used error mitigation, not error correction. The blog names two methods: probabilistic error cancellation, which learns a representative noise model, and zero-noise extrapolation, which amplifies noise at several levels (partly by stretching pulses) and extrapolates to zero. IBM also states that error mitigation is not a panacea and that full-scale error correction is still needed.",
      ],
    },
    {
      heading: "What the comparison with classical methods showed",
      body: [
        "For circuits small enough, exact classical calculation served as the reference, and Eagle matched it. UC Berkeley researchers used two tensor-network methods on supercomputers as classical approximations; as the problem became harder those approximations began to falter while the quantum results still agreed with exact methods. Beyond the range of exact calculation, IBM says the quantum results were more likely to be correct than the approximations, but also that it cannot prove they are correct.",
        "IBM itself says the work does not claim that today's quantum computers exceed classical computers in general, and it anticipated that other classical methods may soon reproduce the calculation. Later classical simulations of this specific experiment exist in the literature, but this page did not open them, so it makes no claim about their details.",
      ],
      bullets: [
        "Processor: 127-qubit Eagle, all qubits used.",
        "Circuit depth: 60 steps (as described by IBM).",
        "Mitigation: probabilistic error cancellation and zero-noise extrapolation.",
        "IBM's own caveat: results cannot be proven correct beyond exact-solvable sizes.",
      ],
    },
  ],
  refs: [
    { title: "Utility toward useful quantum", url: "https://www.ibm.com/quantum/blog/utility-toward-useful-quantum", publisher: "IBM Quantum blog", note: "Opened. Source for the 127-qubit, 60-step, mitigation and classical-comparison statements." },
    { title: "Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/abs/1612.02058v1", publisher: "arXiv (Temme, Bravyi, Gambetta)", note: "Opened. The origin of the two mitigation methods." },
  ],
};
