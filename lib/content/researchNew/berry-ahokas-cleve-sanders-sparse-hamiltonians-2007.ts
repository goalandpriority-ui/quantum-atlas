import type { ResearchPaper } from "../researchTypes";

export const berryAhokasCleveSandersSparseHamiltonians2007: ResearchPaper = {
  slug: "berry-ahokas-cleve-sanders-sparse-hamiltonians-2007",
  title: "Efficient quantum algorithms for simulating sparse Hamiltonians",
  authors: "Dominic W. Berry, Graeme Ahokas, Richard Cleve, Barry C. Sanders",
  institution: "University of Calgary (Institute for Quantum Information Science); University of Queensland; University of Waterloo; Macquarie University",
  date: "2007 (preprint 2005)",
  category: "algorithms",
  difficulty: 4,
  plainSummary:
    "The authors showed how to simulate a sparse Hamiltonian, one whose matrix has only a few nonzero entries per row, using Suzuki’s higher-order product formulas and a graph-colouring trick. The cost grows almost linearly with the evolution time, and only by an iterated-logarithm factor with the number of qubits. They also proved that no general method can beat linear growth in time.",
  keyFindings: [
    "Theorem 1: an order-2k Suzuki formula needs at most 2m · 5^(2k) · (mτ)^(1+1/2k) / ε^(1/2k) exponentials for m terms, scaled time τ = ‖H‖t and error ε.",
    "Choosing k near ½√(log₅(mτ/ε)) gives the k-free bound 4m²τ · e^(2√(ln 5 · ln(mτ/ε))), close to linear in τ.",
    "Lemma 2: a d-sparse Hamiltonian splits into 6d² one-sparse pieces, each costing O(log* n) oracle queries.",
    "Theorem 2: total queries O((log* n) d² 5^(2k) (d²τ)^(1+1/2k) / ε^(1/2k)), replacing the polynomial n-dependence of earlier methods.",
    "Theorem 3: some 2-sparse Hamiltonians need at least τ/2π queries, so sublinear time scaling is impossible in general.",
  ],
  realWorldImpact:
    "The paper set the yardstick that later sparse-simulation papers measure themselves against: black-box query counts in terms of d, τ and ε, plus the no-fast-forwarding lower bound. Berry and Childs (2009), Childs and Kothari (2010), the truncated Taylor series (2014) and Low and Chuang’s signal-processing method (2016) all improved on its d⁴ and ε^(−1/2k) factors, while keeping its linear-in-time floor.",
  technicalAbstract:
    "The paper gives a quantum algorithm for simulating the evolution of a sparse Hamiltonian for time t, given only a black box that returns the nonzero matrix entries of each column. For Hamiltonians on n qubits with a constant number of nonzero entries per row and bounded norm, and for any chosen positive integer k, the number of black-box calls grows as (log* n) times t raised to the power 1 + 1/2k. The authors also show that the time dependence cannot be pushed much lower, because no general simulation method can run in time sublinear in t.",
  venue: "Communications in Mathematical Physics, volume 270, page 359",
  arxiv: "quant-ph/0508139",
  reference:
    "D. W. Berry, G. Ahokas, R. Cleve and B. C. Sanders (2007), “Efficient quantum algorithms for simulating sparse Hamiltonians”, Communications in Mathematical Physics 270, 359; arXiv:quant-ph/0508139 (v1 18 August 2005, v2 8 February 2006); DOI 10.1007/s00220-006-0150-x.",
  lastUpdated: "December 29, 2026",
};
