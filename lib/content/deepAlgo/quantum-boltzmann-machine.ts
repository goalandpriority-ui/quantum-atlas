import type { DeepProfile } from "../deepTypes";

export const quantumBoltzmannMachine: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A Boltzmann machine with quantum terms",
      body: [
        "Amin, Andriyash, Rolfe, Kulchytskyy and Melko's 'Quantum Boltzmann Machine' (arXiv 1601.02036, Physical Review X, 2018) describes a machine-learning model modelled on classical Boltzmann machines, but using the quantum Boltzmann distribution of a transverse-field Ising Hamiltonian in place of the classical one.",
        "Training is harder than in the classical case because quantum operators do not commute. The authors work around this by deriving bounds on the quantum probabilities, which let them train the model efficiently by sampling. They demonstrate training with and without the bounds using exact diagonalisation, compare it to classical Boltzmann machine training, and discuss whether quantum annealing hardware such as D-Wave processors could be used for training and applications.",
      ],
    },
    {
      heading: "No advantage claimed",
      body: [
        "The abstract does not claim that quantum Boltzmann machines outperform classical ones. It presents a training approach, compares it with classical training on small examples, and discusses hardware possibilities. Any advantage is a question for future work, and exact diagonalisation limits the demonstrations to small systems. This matches the general pattern in quantum machine learning: proposals are plentiful, demonstrated advantages are not.",
      ],
      bullets: [
        "Model: Boltzmann distribution of a transverse-field Ising Hamiltonian.",
        "Training trick: bounds on quantum probabilities, so sampling can be used.",
        "Evidence: small exact-diagonalisation experiments, not hardware advantage.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Boltzmann Machine", url: "https://arxiv.org/abs/1601.02036", publisher: "arXiv (Amin, Andriyash, Rolfe, Kulchytskyy, Melko)", note: "Opened. Source for the model, the training bounds and the no-advantage-claimed statement." },
    { title: "Quantum algorithms for Gibbs sampling and hitting-time estimation", url: "https://arxiv.org/abs/1603.02940v1", publisher: "arXiv (Chowdhury, Somma)", note: "Opened. Background on thermal-state preparation." },
  ],
};
