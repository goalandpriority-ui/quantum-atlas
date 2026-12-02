import type { DeepProfile } from "../deepTypes";

export const quantumCollisionFinding: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The collision problem and the one-third exponent",
      body: [
        "A collision in a function is a pair of different inputs with the same output. Brassard, Hoyer and Tapp's 'Quantum Algorithm for the Collision Problem' (arXiv quant-ph/9705002, 1997) gives a quantum algorithm that finds a collision in an arbitrary r-to-one function using about (N/r)^(1/3) expected function evaluations. In the black-box model, the authors say this beats the best possible classical algorithm, even a randomised one.",
        "For comparison, a classical birthday-style search needs on the order of the square root of N/r evaluations. So the quantum gain here is a move from an exponent of one half to one third, a smaller improvement than Grover's quadratic gain, and not an exponential one.",
      ],
    },
    {
      heading: "Why cryptographers care",
      body: [
        "Finding collisions is the generic attack on hash functions, so this result is the basis for estimating how much quantum computers weaken collision resistance. The usual advice is to choose longer hash outputs. Later research examines whether the quantum gain survives once memory and hardware costs are counted, which can reduce its practical value. This page did not open that work, so it does not state a final conclusion on real-world hash security.",
      ],
      bullets: [
        "Quantum cost: about (N/r)^(1/3) function evaluations.",
        "Classical cost: about (N/r)^(1/2) by the birthday argument (standard background).",
        "Model: black-box (oracle) setting.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Algorithm for the Collision Problem", url: "https://arxiv.org/abs/quant-ph/9705002", publisher: "arXiv (Brassard, Hoyer, Tapp)", note: "Opened. Source for the (N/r)^(1/3) figure and the black-box comparison." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv (L. K. Grover)", note: "Opened. The quadratic search the collision result is compared against." },
  ],
};
