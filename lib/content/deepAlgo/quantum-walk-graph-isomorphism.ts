import type { DeepProfile } from "../deepTypes";

export const quantumWalkGraphIsomorphism: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Telling graphs apart with walking particles",
      body: [
        "Gamble, Friesen, Zhou, Joynt and Coppersmith's 'Two-particle quantum walks applied to the graph isomorphism problem' (arXiv 1002.3003, University of Wisconsin-Madison) asks whether quantum walks can tell non-isomorphic graphs apart. The central finding is that interaction matters: two-particle walks with interacting bosons can distinguish non-isomorphic graphs that non-interacting particles cannot.",
        "The authors prove that two non-interacting bosons or fermions cannot distinguish certain pairs of non-isomorphic strongly regular graphs (SRGs), which are graphs sharing the same family parameters. They say an earlier claim that non-interacting fermions beat bosons came from an ambiguity in basis choice, and that once this is handled, fermions do no better than bosons.",
      ],
    },
    {
      heading: "What the numerical evidence shows",
      body: [
        "In numerical checks of every tabulated non-isomorphic SRG pair up to 64 vertices, two hard-core bosons distinguished them all, which required more than 500 million comparisons. This is strong numerical evidence on a finite family, not a proof that the method works for all graphs, and it does not by itself give a polynomial-time algorithm for graph isomorphism. The paper also gives an analytic short-time expansion that suggests distinguishing operators at fourth and sixth order in time.",
        "Graph isomorphism is not known to be in P or NP-complete, and this work does not change that. It is a research direction on whether physical dynamics can serve as a graph invariant.",
      ],
      bullets: [
        "Non-interacting particles: provably fail on some pairs of strongly regular graphs.",
        "Two interacting hard-core bosons: distinguished every tested pair up to 64 vertices.",
        "Status: numerical evidence on a finite family; no general proof of efficiency.",
      ],
    },
  ],
  refs: [
    { title: "Two-particle quantum walks applied to the graph isomorphism problem", url: "https://arxiv.org/pdf/1002.3003", publisher: "arXiv (Gamble, Friesen, Zhou, Joynt, Coppersmith)", note: "Opened. Source for the non-interacting limits, the fermion correction and the 64-vertex numerical test." },
    { title: "Exponential algorithmic speedup by quantum walk", url: "https://arxiv.org/abs/quant-ph/0209131", publisher: "arXiv (Childs et al.)", note: "Opened. Background on quantum walks." },
  ],
};
