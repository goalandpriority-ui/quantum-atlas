import type { DeepProfile } from "../deepTypes";

export const quantumMinimumFinding: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Finding the smallest entry in a table",
      body: [
        "Durr and Hoyer's 'A Quantum Algorithm for Finding the Minimum' (arXiv quant-ph/9607014) finds the position of the smallest entry in a table of N items in time O(c sqrt(N)), where increasing the constant c pushes the chance of returning the correct position toward certainty. The abstract gives the success probability as at least 1 - 1/2^c. The page I opened does not say explicitly whether this bound counts queries or all steps.",
        "The method repeatedly uses Grover-style search: pick a random threshold item, search for any item smaller than it, move the threshold to what you find, and repeat. Each round shrinks the set of items that are still smaller, and the total cost stays at order sqrt(N).",
      ],
    },
    {
      heading: "Where it is used and its limits",
      body: [
        "Minimum finding is a subroutine for optimisation, clustering and graph algorithms that need a smallest value. As with all Grover-based methods, the speedup is quadratic, the oracle for comparing values must be built as a quantum circuit, and the advantage on real hardware depends on error-correction overhead. It does not solve NP-hard optimisation in general, because the number of candidate solutions N is itself exponential.",
      ],
      bullets: [
        "Cost: about sqrt(N), against about N classical comparisons.",
        "Error: failure probability at most 1/2^c for running time scaling with c.",
        "Building block: repeated threshold search using Grover iterations.",
      ],
    },
  ],
  refs: [
    { title: "A Quantum Algorithm for Finding the Minimum", url: "https://arxiv.org/abs/quant-ph/9607014", publisher: "arXiv (C. Durr, P. Hoyer)", note: "Opened. Source for the O(c sqrt N) time and the 1 - 1/2^c success probability." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv (L. K. Grover)", note: "Opened. The search routine used inside." },
  ],
};
