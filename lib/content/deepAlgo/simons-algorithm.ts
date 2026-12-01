import type { DeepProfile } from "../deepTypes";

export const simonsAlgorithm: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The problem: finding a hidden XOR mask",
      body: [
        "Simon's problem gives a function f from n bits to n bits with a promise: there is a hidden string s such that f(x) = f(y) exactly when y equals x or x XOR s. In other words f is two-to-one, and the two inputs that collide differ by the fixed mask s. The task is to find s. This is a hidden-subgroup problem over the group of n-bit strings under XOR.",
        "Classically, finding s amounts to finding a collision, and by a birthday-style argument that takes on the order of 2^(n/2) queries even for randomized algorithms. The quantum algorithm needs only about n queries plus some classical linear algebra. This is an exponential gap against randomized classical algorithms, which is what made the problem historically important.",
      ],
    },
    {
      heading: "How the quantum part works",
      body: [
        "Prepare an equal superposition of all inputs in one register, query the oracle to write f(x) into a second register, and measure the second register. The first register collapses to a superposition of the two inputs x and x XOR s that share that value. Applying Hadamard gates and measuring then gives a random string y with the property that y . s = 0 mod 2. Each run yields one such linear equation on the bits of s.",
        "Repeating roughly n times gives n - 1 independent equations with high probability, and a classical Gaussian elimination over the two-element field solves for s. The quantum computer supplies the equations, the classical computer solves them, another example of the hybrid pattern also seen in Shor's algorithm.",
      ],
      bullets: [
        "Quantum queries: about n (each gives one equation y . s = 0).",
        "Classical randomized queries: on the order of 2^(n/2).",
        "Classical post-processing: solving a system of linear equations mod 2.",
      ],
    },
    {
      heading: "Why Simon's problem shaped Shor's algorithm",
      body: [
        "Shor's paper (arXiv quant-ph/9508027) solves factoring and discrete logarithms in polynomial time on a quantum computer, and Kitaev's paper (arXiv quant-ph/9511026) generalises to the Abelian stabilizer problem. Both are hidden-subgroup problems over larger groups. Simon's problem is the cleanest small case: the group is the n-bit strings under XOR, the Fourier transform is the Hadamard transform, and the hidden structure is a subgroup of size two. It is widely described as having inspired the period-finding approach, though this page did not verify that history from Shor's own text, so check the original if the attribution matters to you.",
        "As with Deutsch-Jozsa, the problem itself has no practical use. Its role is to prove, in the oracle (black-box) model, that quantum computers can separate from randomized classical ones by an exponential factor, and to supply the template that later algorithms followed.",
      ],
    },
    {
      heading: "Limits of what it proves",
      body: [
        "The separation is relative to an oracle. It shows that no classical algorithm can find s quickly using only queries to f, but it does not prove anything about unrelated, concrete functions where the classical algorithm can inspect how f is computed. That is a standard caveat for all query-complexity results.",
      ],
    },
  ],
  refs: [
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "arXiv (P. W. Shor)", note: "Opened. Source for the polynomial-time factoring and discrete-log result." },
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev)", note: "Opened. Source for the generalisation to Abelian groups." },
  ],
};
