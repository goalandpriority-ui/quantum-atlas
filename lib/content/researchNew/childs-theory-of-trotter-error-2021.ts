import type { ResearchPaper } from "../researchTypes";

export const childsTheoryOfTrotterError2021: ResearchPaper = {
  slug: "childs-theory-of-trotter-error-2021",
  title: "Theory of Trotter Error with Commutator Scaling",
  authors: "Andrew M. Childs, Yuan Su, Minh C. Tran, Nathan Wiebe, Shuchen Zhu",
  institution: "University of Maryland (QuICS, UMIACS, Joint Quantum Institute); Caltech (IQIM); University of Washington and Pacific Northwest National Laboratory; Georgetown University",
  date: "2021 (preprint 2019)",
  category: "algorithms",
  difficulty: 4,
  plainSummary:
    "Product formulas, also called Trotter formulas, simulate a quantum system by applying its pieces one after another in short steps. This paper proves that the error of any such formula is controlled by nested commutators of the pieces, so pieces that commute add no error. The result gives tighter and more general step counts than earlier analyses, for many physical models at once.",
  keyFindings: [
    "Theorem 11: a pth-order formula errs by O(α̃_comm t^(p+1)), where α̃_comm sums norms of (p+1)-fold nested commutators of the Hamiltonian terms.",
    "Corollary 12: r = O(α̃_comm^(1/p) t^(1+1/p) / ε^(1/p)) steps reach error ε, proved without truncating the Baker–Campbell–Hausdorff series.",
    "Explicit bounds with small constants for first order, (t²/2)‖[B, A]‖, and for second order, with t³/12 and t³/24 terms.",
    "Plane-wave electronic structure in n^(2+o(1)) t^(1+o(1)) gates, plus improved costs for k-local, power-law and clustered Hamiltonians.",
    "For a 1D Heisenberg chain at n = 10, the fourth-order bound overestimated the needed steps about 5.1 times (even-odd ordering), by the authors’ numerics.",
  ],
  realWorldImpact:
    "In Childs and coauthors’ 2017 benchmark, step counts estimated by simulation beat the proven product-formula bounds by two to three orders of magnitude, so careful cost estimates had to rest on extrapolated numerics. This paper’s commutator bounds closed most of that gap with a proof, and later papers on interacting electrons, random input states and first-order error interference use its bounds as their starting point.",
  technicalAbstract:
    "Product formulas break the exponential of a sum of operators into a product of exponentials of the summands, but their error has been hard to pin down. The authors build an error theory that works directly with commutators of the summands instead of truncating the Baker–Campbell–Hausdorff expansion, giving tighter bounds for real- and imaginary-time evolution without assuming geometric locality. They apply it to electronic structure, k-local and power-law Hamiltonians, clustered systems and quantum Monte Carlo, show that local observables in power-law systems can be simulated at a cost independent of system size, recover tight first- and second-order bounds, and find higher-order bounds within a small factor of numerics.",
  venue: "Physical Review X, volume 11, article 011020",
  arxiv: "1912.08854",
  reference:
    "A. M. Childs, Y. Su, M. C. Tran, N. Wiebe and S. Zhu (2021), “Theory of Trotter Error with Commutator Scaling”, Physical Review X 11, 011020; arXiv:1912.08854 (titled “A Theory of Trotter Error”, v1 18 December 2019, v3 3 February 2021); DOI 10.1103/PhysRevX.11.011020.",
  lastUpdated: "December 29, 2026",
};
