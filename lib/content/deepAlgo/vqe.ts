import type { DeepProfile } from "../deepTypes";

export const vqe: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Where VQE came from",
      body: [
        "The variational quantum eigensolver was introduced in 'A variational eigenvalue solver on a quantum processor' by Alberto Peruzzo, Jarrod McClean, Peter Shadbolt, Man-Hong Yung, Xiao-Qi Zhou, Peter J. Love, Alan Aspuru-Guzik and Jeremy L. O'Brien (arXiv 1304.3061). The paper's motivation is that finding eigenvalues of certain operators for large quantum systems is intractable on conventional computers, and that quantum phase estimation can solve the problem but needs fully coherent evolution.",
        "The authors propose an alternative that greatly reduces the coherence required, combined with a state-preparation method based on ansatz states tuned by classical optimisation. They implemented it with a small photonic quantum processor working together with a conventional computer, and used it to calculate the ground-state energy of the He-H+ molecule to within chemical accuracy. That demonstration is small, but it established the hybrid pattern that most near-term quantum chemistry work follows.",
      ],
    },
    {
      heading: "The loop: prepare, measure, update",
      body: [
        "VQE rests on the variational principle: the expected energy of any trial state is never lower than the true ground-state energy. So if you can prepare a family of states controlled by a few parameters and measure their energy, you can search for the parameters that minimise it, and the minimum is an upper bound on the ground-state energy.",
        "In practice the quantum computer prepares the parametrised state with a short circuit (the ansatz), measures the expectation value of each term of the Hamiltonian, and returns a number. A classical optimiser such as gradient descent or a gradient-free method proposes new parameters. The loop repeats until the energy stops improving. The quantum part stays shallow, which is the whole point on noisy hardware, and the classical part carries the iteration.",
      ],
      bullets: [
        "Ansatz: a parametrised circuit that defines which states can be reached.",
        "Measurement: the Hamiltonian is split into Pauli terms, each measured many times to estimate its average.",
        "Optimiser: a classical routine that updates the parameters; noisy objective functions make this hard.",
        "Result: an upper bound on the ground-state energy, only as good as the ansatz allows.",
      ],
    },
    {
      heading: "Why VQE is difficult in practice",
      body: [
        "Three problems recur in the research literature. First, the measurement cost: a molecule's Hamiltonian can have thousands or more Pauli terms, and each needs many repeated shots to reduce statistical noise, so the number of circuit executions grows quickly. Second, the optimisation landscape: for expressive ansatz circuits on many qubits the gradients can become extremely small, a phenomenon called barren plateaus, so the optimiser has nothing to follow. Third, ansatz choice: a chemically motivated ansatz tends to be deep, and a hardware-efficient ansatz may not contain the true ground state at all.",
        "These issues are why VQE is best described as a promising method for the noisy era rather than a guaranteed route to quantum advantage. The original paper presents it as a way to make today's hardware more useful by lowering coherence requirements, and that claim is about feasibility, not about beating classical chemistry methods.",
      ],
    },
    {
      heading: "VQE compared with quantum phase estimation",
      body: [
        "Quantum phase estimation can in principle give the ground-state energy to arbitrary precision, but it needs long, coherent circuits that only fault-tolerant machines can run. VQE trades that precision and the formal guarantees for shallow circuits. A reasonable summary is that VQE is the near-term approach and phase estimation is the long-term one. Many researchers expect that, once error-corrected hardware exists, VQE-style methods will be used mainly to prepare good starting states for phase estimation.",
      ],
    },
  ],
  refs: [
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (Peruzzo et al.)", note: "Opened. Source for the authors, motivation, He-H+ demonstration and chemical accuracy statement." },
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev)", note: "Opened. Background on the eigenvalue-measurement procedure behind phase estimation." },
  ],
};
