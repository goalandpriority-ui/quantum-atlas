import type { DeepProfile } from "../deepTypes";

export const groversAlgorithm: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The problem Grover framed, in his own example",
      body: [
        "Lov Grover's 1996 paper is titled 'A fast quantum mechanical algorithm for database search' (arXiv quant-ph/9605043). It opens with a phone-directory example: N unsorted names, and you want the name that goes with a given number. A classical algorithm, whether deterministic or probabilistic, has to look at about N/2 entries to have a 50 percent chance of finding the answer. The quantum method the paper proposes uses superposition to examine many entries at once, with phase adjustments that reinforce the correct answer and cancel the others, and it needs only O(sqrt(N)) steps.",
        "The paper also says this is within a small constant factor of the fastest possible quantum algorithm for the task. That statement is the reason Grover's algorithm is described as optimal: you cannot do much better than a square-root number of queries with any quantum method on a truly unstructured problem.",
      ],
    },
    {
      heading: "How amplitude amplification works, step by step",
      body: [
        "The algorithm starts with an equal superposition over all N possibilities, so every item has the same small amplitude. Each Grover iteration has two parts. First an oracle flips the sign of the amplitude of the marked item, which is invisible to a measurement on its own because probabilities depend on amplitude squared. Second a 'diffusion' step reflects all amplitudes about their average. Because the marked item is now below the average, that reflection pushes it up, and every other amplitude down slightly.",
        "A good geometric picture is a rotation. The state lives in a plane spanned by 'the marked item' and 'everything else', and each iteration rotates the state by a fixed small angle towards the marked item. After roughly (pi/4) times sqrt(N) iterations the state points almost exactly at the answer. This also reveals the main trap: if you keep iterating, you rotate past the target and the success probability falls again. Grover's algorithm needs the number of iterations to be chosen correctly, which requires knowing how many items are marked, or using a counting step first.",
      ],
      bullets: [
        "Start: uniform superposition over N items.",
        "Repeat about (pi/4) x sqrt(N) times: oracle phase flip, then reflection about the mean.",
        "Measure: the marked item appears with high probability.",
        "Too many iterations lowers the success probability again.",
      ],
    },
    {
      heading: "Quadratic, not exponential, and what that costs in practice",
      body: [
        "A quadratic speedup sounds large: searching a trillion items takes about a million iterations instead of a trillion lookups. In practice the comparison is harder. Each Grover iteration includes a full oracle call, and the oracle has to be built as a quantum circuit that can recognise a correct answer. On error-corrected hardware, the time per iteration is slow compared with a classical processor doing a memory lookup, so the crossover point where the quantum search is actually faster in wall-clock time can be very large. Whether a given problem benefits depends on how expensive the oracle is and how fast the quantum machine's cycles are.",
        "The speedup also applies to unstructured search. If your data is sorted, indexed or hashed, classical algorithms already answer in logarithmic or constant time, and Grover's algorithm offers nothing. The realistic use cases are problems where the best known classical approach really is to try candidates, such as certain constraint-satisfaction problems or brute-force key search, and even there the oracle is the main engineering challenge.",
      ],
    },
    {
      heading: "Grover and cryptography",
      body: [
        "A common claim is that Grover's algorithm halves the effective key length of symmetric ciphers: searching a 128-bit key space classically takes about 2^128 trials, and quantum search takes about 2^64 iterations. That is a fair first approximation of the query count. It overlooks the cost of implementing the cipher inside the oracle and the fact that the iterations are sequential and hard to parallelise, so the practical advantage is smaller than the headline. The usual security advice is to prefer larger key sizes rather than to treat symmetric encryption as broken.",
        "This is a good contrast with Shor's algorithm. Shor gives an exponential advantage on a structured problem and forces a change of public-key algorithms. Grover gives a quadratic advantage on an unstructured problem and mostly forces larger parameters.",
      ],
    },
    {
      heading: "Common misunderstandings",
      body: [
        "Grover's algorithm does not 'try all answers at once and pick the right one'. All amplitudes exist in superposition, but a measurement gives only one outcome, so without the interference steps you would find the marked item with probability 1/N. The algorithm is the interference, not the superposition. Nor does it search a database stored in a quantum memory for free: loading classical data into a form that can be queried in superposition is itself a costly step, discussed under QRAM elsewhere on this site.",
      ],
    },
  ],
  refs: [
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv (L. K. Grover)", note: "Opened. Source for the phone-directory example, the N/2 classical cost and the O(sqrt(N)) result." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv (Cleve, Ekert, Macchiavello, Mosca)", note: "Opened. Background on interference as the common mechanism." },
  ],
};
