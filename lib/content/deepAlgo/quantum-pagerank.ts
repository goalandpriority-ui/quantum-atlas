import type { DeepProfile } from "../deepTypes";

export const quantumPagerank: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A quantum version of the ranking algorithm",
      body: [
        "Paparo and Martin-Delgado's 'Google in a Quantum Network' (arXiv 1112.2079, December 2011; Scientific Reports, DOI 10.1038/srep00444) defines a class of quantum versions of Google's PageRank algorithm, which ranks web pages by importance. The paper assumes that a quantum network could be built on top of the existing classical internet, even though no quantum computer is available. The authors report one instance of the class that 'outperforms its classical counterpart' and suggest it could alter the classical ranking of web pages depending on the web's topology.",
      ],
    },
    {
      heading: "What the claim means",
      body: [
        "The abstract I opened does not say how the performance claim was established, whether through numerical simulation, analysis or hardware, and it mentions no quantum hardware demonstration. 'Outperforms' here refers to how the quantum ranking behaves on networks, such as resolving differences between nodes, not to a proven faster running time. Check the full paper before quoting it as a speedup.",
        "PageRank itself is computed classically at huge scale with simple iterative methods, and a quantum version would need a quantum network that does not exist. This page therefore treats the work as a theoretical proposal and makes no claim of a practical advantage.",
      ],
      bullets: [
        "Proposal: a class of quantum PageRank algorithms on a hypothetical quantum network.",
        "Claim: one instance outperforms the classical ranking (nature of the evidence not stated in the abstract).",
        "Status: theoretical; no hardware demonstration mentioned.",
      ],
    },
  ],
  refs: [
    { title: "Google in a Quantum Network", url: "https://arxiv.org/abs/1112.2079", publisher: "arXiv (G. D. Paparo, M. A. Martin-Delgado), Sci. Rep.", note: "Opened. Source for the proposal and the outperforms claim; evidence type not stated in the abstract." },
    { title: "Exponential algorithmic speedup by quantum walk", url: "https://arxiv.org/abs/quant-ph/0209131", publisher: "arXiv (Childs et al.)", note: "Opened. Background on quantum walks on graphs." },
  ],
};
