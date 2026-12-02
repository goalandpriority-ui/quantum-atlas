import type { DeepProfile } from "../deepTypes";

export const quantumCounterfeitCoin: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Weighing coins in superposition",
      body: [
        "Iwama, Nishimura, Raymond and Teruyama's 'Quantum Counterfeit Coin Problems' (arXiv 1009.0416, Springer 2010) takes a classic puzzle: among N coins, some are counterfeit, and a balance scale reports only whether two sides are even or uneven. The number of fakes, k, is known beforehand, and cost is counted in weighings, treated as queries in the quantum setting.",
        "For k less than N/2, the paper gives a quantum algorithm needing O(k^(1/4)) queries, independent of N. Classically, identifying the fakes requires on the order of k log(N/k) weighings, which grows with N. The paper describes this as a quartic speedup in this setting.",
      ],
    },
    {
      heading: "How strong is the evidence",
      body: [
        "The authors do not prove a matching lower bound for every algorithm. They show that algorithms with certain properties, including theirs, need on the order of k^(1/4) queries, which is evidence that the upper bound is tight. So the claim is a proven upper bound with partial evidence of optimality, not a complete optimality proof.",
        "Like other query-model results, this is a statement about an oracle problem. It shows how superposition can search a large set of weighings at once, but it is a puzzle-style example, and no practical application is claimed here.",
      ],
      bullets: [
        "Quantum queries: O(k^(1/4)) for k < N/2, independent of N.",
        "Classical weighings: order k log(N/k).",
        "Optimality: shown for algorithms with certain properties, not in full generality.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Counterfeit Coin Problems", url: "https://arxiv.org/abs/1009.0416", publisher: "arXiv (Iwama, Nishimura, Raymond, Teruyama)", note: "Opened. Source for the O(k^(1/4)) and k log(N/k) figures and the partial lower bound." },
  ],
};
