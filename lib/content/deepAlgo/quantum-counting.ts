import type { DeepProfile } from "../deepTypes";

export const quantumCounting: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "From finding to counting",
      body: [
        "Grover's algorithm finds a marked item, but choosing the right number of iterations requires knowing how many items are marked. Quantum counting answers that question. It applies phase estimation to the Grover iteration, whose rotation angle depends on the number of marked items, so reading the angle gives an estimate of the count.",
        "The idea is covered under amplitude estimation in Brassard, Hoyer, Mosca and Tapp's paper (arXiv quant-ph/0005055), which applies it to approximate counting and calls the resulting algorithms optimal in several settings. The abstract does not give a single formula for the cost, so this page does not quote one.",
      ],
    },
    {
      heading: "Why counting matters in practice",
      body: [
        "A count lets you run Grover's algorithm with the correct number of rounds, avoiding the over-rotation problem. It also answers decision questions such as whether any solution exists at all, and supplies estimates for counting problems that are hard classically. Like all Grover-type methods, the oracle cost and error-correction overhead decide whether the quadratic gain survives in practice.",
      ],
      bullets: [
        "Method: phase estimation on the Grover iteration.",
        "Output: an estimate of the number of marked items, with accuracy set by the number of control qubits.",
        "Use: choose the Grover iteration count, or answer counting questions directly.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv (Brassard, Hoyer, Mosca, Tapp)", note: "Opened. Source for approximate counting via amplitude estimation." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv (L. K. Grover)", note: "Opened. The iteration being analysed." },
  ],
};
