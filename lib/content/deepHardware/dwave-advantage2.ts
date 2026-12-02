import type { DeepProfile } from "../deepTypes";

export const dwaveAdvantage2: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The annealer's headline paper",
      body: [
        "The D-Wave paper 'Beyond-classical computation in quantum simulation' (arXiv 2403.00910; published in Science in 2025) uses superconducting quantum annealing processors to model quench dynamics of spin glasses in two, three and infinite dimensions. The authors study entanglement scaling and sample from distributions close to solutions of the Schrodinger equation, and report that several leading approximate classical methods, based on tensor networks and neural networks, cannot match the annealer's accuracy within a reasonable time.",
        "The abstract does not state how many qubits were used or give specific timings, so this page does not quote them, and it does not say which D-Wave processor generation was used. It should therefore not be read as a result specifically about the Advantage2 machine.",
      ],
    },
    {
      heading: "Reading the claim carefully",
      body: [
        "The claim is limited to particular approximate classical methods, not all classical approaches, and the conclusion is hedged: the problems 'may remain out of reach' for classical computation. It is also about simulating a physical quantum system, which is what an annealer physically is, and not about solving a business optimisation problem faster. That distinction is important, because most D-Wave marketing for logistics and scheduling relies on a different and still contested comparison.",
        "The site's hardware table lists Advantage2 at about 4,400 qubits with a general-availability date in 2025 and about twice the coherence of the previous generation per D-Wave. This page did not open a D-Wave datasheet, so check D-Wave's product page for current specifications. An annealer does not use a gate set, so gate-error figures do not apply.",
      ],
      bullets: [
        "Task in the paper: spin-glass quench dynamics (quantum simulation).",
        "Claim: tensor-network and neural-network approximations did not match accuracy in reasonable time.",
        "Hedge: problems 'may remain out of reach' classically.",
        "Not the same as: faster practical optimisation.",
      ],
    },
  ],
  refs: [
    { title: "Beyond-classical computation in quantum simulation", url: "https://arxiv.org/abs/2403.00910", publisher: "arXiv (D-Wave authors), Science 2025", note: "Opened. Source for the task, the classical-comparison claim and the hedge." },
    { title: "Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/abs/quant-ph/0001106", publisher: "arXiv (Farhi, Goldstone, Gutmann, Sipser)", note: "Opened. The principle behind annealing." },
  ],
};
