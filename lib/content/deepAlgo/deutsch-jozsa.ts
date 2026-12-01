import type { DeepProfile } from "../deepTypes";

export const deutschJozsa: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The problem and the promise",
      body: [
        "The Deutsch-Jozsa problem gives you a black-box function f that takes n bits and returns one bit, with a promise: f is either constant (the same output for every input) or balanced (output 0 for exactly half the inputs and 1 for the other half). Your task is to decide which. Classically, a deterministic algorithm may need to check just over half of the 2^n inputs, 2^(n-1) + 1 queries in the worst case, to be certain. The quantum algorithm answers with a single query.",
        "The promise is essential. If the function is allowed to be anything, the clean separation disappears. This is the first thing a careful reader should note: the algorithm solves a problem designed to show a difference, not a problem anyone needed solved.",
      ],
    },
    {
      heading: "How a single query suffices",
      body: [
        "Prepare n qubits in an equal superposition with a Hadamard on each, put the output qubit in a state that turns the oracle into a phase flip, call the oracle once, and apply Hadamards again. If f is constant, every path interferes so that the all-zeros outcome has probability 1. If f is balanced, the all-zeros amplitude cancels exactly, so any other outcome signals balanced. Measuring the n qubits therefore decides the question with certainty.",
        "Cleve, Ekert, Macchiavello and Mosca's 'Quantum Algorithms Revisited' (arXiv quant-ph/9708016) presents algorithms of this type as multi-particle interference, and shows how they relate to phase estimation. The paper's improved version removes some of the shortcomings of the original formulation, and the interference view is the clearest way to understand why the amplitudes cancel.",
      ],
      bullets: [
        "Quantum queries: 1 (exact, no error).",
        "Classical deterministic queries: 2^(n-1) + 1 in the worst case.",
        "Classical randomized: a few queries give a very small error probability, which weakens the practical separation.",
      ],
    },
    {
      heading: "Why its importance is historical rather than practical",
      body: [
        "A randomized classical algorithm can tell constant from balanced with a handful of random queries and an error probability that shrinks exponentially, so the exponential gap holds only against deterministic algorithms with zero error. That is why researchers treat Deutsch-Jozsa as a proof that quantum query complexity can differ from classical, not as evidence of a useful speedup.",
        "Its value is as a teaching example and as a stepping stone. Bernstein-Vazirani and Simon's problem refine the idea into separations against randomized algorithms, and Shor's algorithm then moves the same interference pattern to a problem of real consequence.",
      ],
    },
    {
      heading: "Running it on hardware",
      body: [
        "The algorithm is small enough that it is a common first test on real devices, which makes it a good way to see noise at work: on a noiseless simulator the all-zeros result is certain for constant functions, while on hardware you see a distribution with leakage into other outcomes. The size of that leakage is a quick, rough check on circuit fidelity, not a benchmark of computational power.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv (Cleve, Ekert, Macchiavello, Mosca)", note: "Opened. Source for the interference framing and the link to phase estimation." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "arXiv (P. W. Shor)", note: "Opened. Shows how the same interference idea reaches a practical problem." },
  ],
};
