import type { DeepProfile } from "../deepTypes";

export const qramArchitecture: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What qRAM is for",
      body: [
        "Many quantum algorithms for machine learning and linear algebra assume you can load data into a quantum state quickly. Quantum random access memory (qRAM) is the proposed hardware that would let a computer look up memory cells in superposition. Giovannetti, Lloyd and Maccone's 'Quantum random access memory' (arXiv 0708.1879) proposes a 'bucket-brigade' architecture for accessing quantum or classical memory cells.",
        "According to the paper, the bucket-brigade design reduces the cost of a memory call compared with conventional designs and makes qRAM algorithms more robust, since fewer gates must be entangled. It also substantially lowers the power needed for addressing. For N memory cells, the abstract cites O(N) switches for conventional designs, while the body gives O(N^(1/d)) for a d-dimensional array and O(log N) switches per call for the bucket-brigade.",
      ],
    },
    {
      heading: "The caveats the authors themselves state",
      body: [
        "On errors, the paper says that if a fraction epsilon of gates decoheres, fidelity falls roughly as 1 - epsilon x log N, much more resilient than conventional qRAM, with the benefit largest when few memory cells are accessed in superposition. The authors warn that the many idle 'wait' elements could still cause significant overall error even if their individual error rates are much lower.",
        "On energy, they note that current RAMs spend most of their power on leakage and refreshing, not decoding, so savings matter mainly for future non-CMOS memories. The design also adds delay and extra memory elements, and the optical implementation is described as an illustrative proof of principle, not an experimental proposal.",
      ],
      bullets: [
        "Cost per call: O(log N) switches thrown (bucket-brigade) versus O(N^(1/d)) for a d-dimensional conventional array.",
        "Error: fidelity falls about as 1 - epsilon x log N.",
        "Status: proposal; the optical version is an illustration, not an experiment.",
      ],
    },
    {
      heading: "Why it matters for speedup claims",
      body: [
        "Algorithms such as HHL and quantum recommendation systems quote speed in terms of log N, which assumes fast qRAM. If the memory has N physical cells, building it takes at least N hardware elements, and the dequantization work by Ewin Tang shows that comparable classical sampling access can erase some of the advantage. So whether qRAM can be built at scale, and at what error rate, is a central open question behind many quantum machine-learning claims. This page makes no claim that large qRAM exists today.",
      ],
    },
  ],
  refs: [
    { title: "Quantum random access memory", url: "https://arxiv.org/pdf/0708.1879", publisher: "arXiv (Giovannetti, Lloyd, Maccone)", note: "Opened. Source for the bucket-brigade costs, the error scaling and the stated caveats." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv (E. Tang)", note: "Opened. Context on data-access assumptions." },
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "arXiv (Harrow, Hassidim, Lloyd)", note: "Opened. An algorithm whose speed assumes fast data loading." },
  ],
};
