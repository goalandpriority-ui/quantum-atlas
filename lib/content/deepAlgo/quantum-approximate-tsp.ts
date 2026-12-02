import type { DeepProfile } from "../deepTypes";

export const quantumApproximateTsp: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A proven speedup, for sparse graphs",
      body: [
        "Most 'quantum travelling salesman' articles describe heuristic encodings for QAOA or annealers, which carry no proven speedup. A rigorous result is Moylett, Linden and Montanaro's 'Quantum speedup of the Travelling Salesman Problem for bounded-degree graphs' (arXiv 1612.06203, Physical Review A 95, 032323). The authors apply a quantum backtracking algorithm to a classical TSP algorithm by Xiao and Nagamochi. For graphs where every vertex has degree at most 3, this yields a quadratic speedup over that classical algorithm.",
        "They adapt similar techniques to speed up a classical algorithm for degree-4 graphs, then extend the results to higher-degree graphs through reductions to those cases. The abstract gives no explicit runtime formulas or a speedup factor for degree 4, so this page does not quote them.",
      ],
    },
    {
      heading: "What this does and does not say",
      body: [
        "The speedup is relative to a specific classical algorithm and applies to exact TSP on bounded-degree graphs. It does not mean quantum computers solve TSP in polynomial time, and it does not apply to the approximate or heuristic approaches that dominate practical routing. A quadratic speedup on an exponential-time algorithm still leaves an exponential-time algorithm.",
        "For QAOA or annealing encodings of TSP, no proven advantage exists. They need many qubits (a number growing with the square of the cities) and compete with strong classical solvers. This page did not open papers on those approaches and does not claim any result for them.",
      ],
      bullets: [
        "Proven: quadratic speedup over a specific classical algorithm for degree-at-most-3 graphs.",
        "Method: quantum backtracking.",
        "Not shown: polynomial-time TSP, or an advantage for heuristic QAOA or annealing approaches.",
      ],
    },
  ],
  refs: [
    { title: "Quantum speedup of the Travelling Salesman Problem for bounded-degree graphs", url: "https://www.arxiv.org/abs/1612.06203", publisher: "arXiv (Moylett, Linden, Montanaro)", note: "Opened. Source for the degree-3 quadratic speedup and the degree-4 extension." },
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", publisher: "arXiv (Farhi, Goldstone, Gutmann)", note: "Opened. The heuristic approach often used for TSP encodings." },
  ],
};
