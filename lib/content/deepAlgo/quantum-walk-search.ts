import type { DeepProfile } from "../deepTypes";

export const quantumWalkSearch: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What a quantum walk is",
      body: [
        "A quantum walk is the quantum counterpart of a random walk on a graph. Instead of a particle moving to one neighbour at random, the walker is in a superposition of positions, and interference makes some paths reinforce each other and others cancel. This changes how quickly the walker spreads and how likely it is to reach particular vertices, which is the source of the algorithmic speedups.",
        "A landmark result is 'Exponential algorithmic speedup by quantum walk' by Childs, Cleve, Deotto, Farhi, Gutmann and Spielman (arXiv quant-ph/0209131). It defines a black-box (oracle) problem that a quantum algorithm solves by using a continuous-time quantum walk to traverse a graph quickly, a technique that differs from earlier algorithms based on the quantum Fourier transform. The authors claim exponential speedup over any classical approach and prove that no classical algorithm can solve the problem with high probability in subexponential time.",
      ],
    },
    {
      heading: "From that result to search",
      body: [
        "That paper is about a specific oracle problem, not about general search. For search, quantum walks are used to find a marked vertex on a graph, and on well-connected graphs the quadratic speedup matches Grover's algorithm. This page did not open the individual search papers, so details such as which graph families reach the optimal quadratic bound should be checked in the original literature. The honest summary is that walks give a flexible framework that includes Grover search as a special case and offers a route to new algorithms, and that exponential speedups are known only for contrived oracle problems like the one above.",
      ],
      bullets: [
        "Continuous-time walk: evolves under the graph's adjacency structure as a Hamiltonian.",
        "Discrete-time walk: uses a coin and a shift operator at each step.",
        "Known exponential speedup: oracle problem from Childs et al. (not a practical problem).",
        "Search use: marked-vertex finding with Grover-like quadratic gains on suitable graphs.",
      ],
    },
  ],
  refs: [
    { title: "Exponential algorithmic speedup by quantum walk", url: "https://arxiv.org/abs/quant-ph/0209131", publisher: "arXiv (Childs, Cleve, Deotto, Farhi, Gutmann, Spielman)", note: "Opened. Source for the oracle problem, the exponential-speedup claim and the classical lower bound." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv (L. K. Grover)", note: "Opened. The quadratic search benchmark walks are compared with." },
  ],
};
