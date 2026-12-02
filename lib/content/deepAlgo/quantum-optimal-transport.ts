import type { DeepProfile } from "../deepTypes";

export const quantumOptimalTransport: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A distance between quantum states",
      body: [
        "Optimal transport asks how to move one distribution into another at least cost, and the Wasserstein distance measures that cost. De Palma, Marvian, Trevisan and Lloyd's 'The Quantum Wasserstein Distance of Order 1' (arXiv 2009.04469, September 2020) extends the order-1 Wasserstein distance to quantum states of n qudits. For basis vectors it reduces to the Hamming distance, and for states diagonal in the computational basis it matches the classical Wasserstein distance.",
        "The distance is unchanged by permuting qudits and by unitaries on a single qudit, and it is additive under tensor products. The authors define a quantum analogue of the Lipschitz constant for observables, which lets them compute the distance with a semidefinite program.",
      ],
    },
    {
      heading: "Results, and what is not claimed",
      body: [
        "Main results include a continuity bound for von Neumann entropy in terms of this distance that is substantially tighter than the best existing bound based on trace distance, a quantum version of Marton's transportation inequality, a Gaussian concentration inequality for the spectra of quantum Lipschitz observables, and bounds on contraction coefficients for shallow quantum circuits and for tensor products of single-qudit channels.",
        "The abstract names quantum machine learning only as one of several possible application areas, alongside quantum Shannon theory and many-body systems, and does not develop learning algorithms or experiments. This site's algorithm entry also mentions a quantum Wasserstein GAN and quantum-computer approaches to the classical transport linear program; this page did not open those papers, so it makes no claim about speedups for logistics or learning.",
      ],
      bullets: [
        "Defines: order-1 Wasserstein distance for n-qudit quantum states.",
        "Computable: through a semidefinite program using quantum Lipschitz observables.",
        "Shown: tighter entropy continuity, transportation and concentration inequalities.",
        "Not shown here: practical quantum speedups for transport problems.",
      ],
    },
  ],
  refs: [
    { title: "The Quantum Wasserstein Distance of Order 1", url: "https://arxiv.org/abs/2009.04469v1", publisher: "arXiv (De Palma, Marvian, Trevisan, Lloyd)", note: "Opened. Source for the definition, properties and results." },
    { title: "Quantum generative adversarial learning", url: "https://www.arxiv.org/abs/1804.09139", publisher: "arXiv (Lloyd, Weedbrook)", note: "Opened. A related learning framework; not the Wasserstein-GAN paper." },
  ],
};
