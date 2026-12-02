import type { DeepProfile } from "../deepTypes";

export const agriculture: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The one clear chemistry target: nitrogen fixation",
      body: [
        "The strongest sourced link between quantum computing and agriculture is fertiliser chemistry. Reiher and co-authors (2016) study the iron-molybdenum cofactor FeMoco, the active site where the nitrogenase enzyme converts dinitrogen to ammonia at room temperature. They state that the mechanism of nitrogen fixation at FeMoco is not known and that classical quantum-chemistry methods are limited for this system.",
        "Their estimates, at 0.1 millihartree accuracy, range from about 130 days with roughly 111 logical qubits to about 110 hours with roughly 1,982 logical qubits, and they estimate around 10^8 physical qubits at a 10^-3 error rate. They say these figures are likely to exceed the actual requirements, because they extrapolate from smaller molecules. The paper concerns a mechanism, not a new fertiliser.",
      ],
    },
    {
      heading: "How the estimates have shrunk",
      body: [
        "A 2021 paper by Lee and co-authors using tensor hypercontraction reports about 2,142 logical qubits and 5.3 x 10^9 Toffoli gates for the Reiher active space (2,196 and 3.2 x 10^10 for the Li et al. active space). Its surface-code analysis estimates about four million physical qubits and under four days of runtime at a 0.1% gate error and 1 microsecond cycle time, or about one million physical qubits and under two days at 0.01%.",
        "No agriculture-specific economic sources were opened for this page. Claims about crop yield optimisation or supply chain savings should be treated as unverified here.",
      ],
    },
  ],
  refs: [
    {"title": "Elucidating Reaction Mechanisms on Quantum Computers", "url": "https://arxiv.org/abs/1605.03590", "publisher": "arXiv:1605.03590, Reiher et al. (2016)", "note": "Opened (first part). Source for the FeMoco framing and the 2016 estimates."},
    {"title": "Even more efficient quantum computations of chemistry through tensor hypercontraction", "url": "https://arxiv.org/abs/2011.03494", "publisher": "arXiv:2011.03494, Lee et al.", "note": "Opened (first part). Source for the 2021 estimates."},
  ],
};
