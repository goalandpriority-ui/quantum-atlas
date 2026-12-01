import type { DeepProfile } from "../deepTypes";

export const quantumAmplitudeAmplification: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Grover's idea, generalised",
      body: [
        "Brassard, Hoyer, Mosca and Tapp's paper 'Quantum Amplitude Amplification and Estimation' (arXiv quant-ph/0005055, May 2000) extends Grover's search to a general setting. Instead of a black-box oracle over a list, you have any quantum algorithm A that produces a superposition, and a is the probability that measuring its output gives a good element. Amplitude amplification finds a good element using roughly 1/sqrt(a) applications of A and its inverse, whereas classical repetition needs about 1/a runs.",
        "This is the same quadratic speedup as Grover's, now applicable to any procedure that succeeds with some probability. The abstract notes that the method works whether or not a is known in advance, and that if a is known the 1/sqrt(a) scaling holds even in the worst case. The authors also extend the quadratic speedup to a family of search problems that have good classical heuristics.",
      ],
    },
    {
      heading: "The geometric picture and the over-rotation trap",
      body: [
        "As with Grover's algorithm, each round rotates the state vector by a fixed angle toward the 'good' subspace. The angle depends on a: a smaller success probability means smaller steps and more rounds. If you do not know a you do not know when to stop, and over-rotating lowers the success probability again. The paper's contribution includes strategies for the unknown-a case, which is what makes the technique usable in real algorithm design.",
      ],
      bullets: [
        "Input: a quantum algorithm A with unknown or known success probability a.",
        "Cost: about 1/sqrt(a) uses of A, versus about 1/a classically.",
        "Risk: too many rounds reduces success again; use a stopping strategy when a is unknown.",
      ],
    },
    {
      heading: "Why it matters beyond search",
      body: [
        "Amplitude amplification is a standard building block. Many quantum algorithms for optimisation, sampling and Monte Carlo are described as 'wrap amplitude amplification around a classical-style subroutine'. The practical limits are the same as for Grover: the speedup is quadratic, not exponential, and each application of A must be run coherently on error-corrected hardware, so the constant factors decide whether any real advantage appears.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv (Brassard, Hoyer, Mosca, Tapp)", note: "Opened. Source for the 1/sqrt(a) versus 1/a statement." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv (L. K. Grover)", note: "Opened. The algorithm being generalised." },
  ],
};
