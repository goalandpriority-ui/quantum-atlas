import type { DeepProfile } from "../deepTypes";

export const iterativePhaseEstimation: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Phase estimation with one ancilla qubit",
      body: [
        "Standard phase estimation uses a register of control qubits. Kitaev's procedure for measuring an eigenvalue of a unitary (arXiv quant-ph/9511026) already points to a cheaper form, and the iterative version reuses a single ancilla qubit many times, learning the phase one bit at a time and feeding earlier results into later rotations.",
        "Dobsicek, Johansson, Shumeiko and Wendin's paper (arXiv quant-ph/0610214; the version I opened is titled 'Arbitrary accuracy iterative phase estimation algorithm as a two qubit benchmark', published in Physical Review A 76, 030306) presents an iterative method that needs only one ancillary qubit. The authors propose it as a benchmark for testing quantum processors with several qubits, describe the smallest version using two qubits, and illustrate it with a superconducting circuit.",
      ],
    },
    {
      heading: "Robustness and trade-offs",
      body: [
        "The paper's analysis finds the method reasonably robust under gate errors, reaching about 7 bits of precision even when gate accuracy is modest. That is a statement from the abstract about a small benchmark circuit, not about large chemistry problems.",
        "The trade-off is time: each extra bit needs a longer controlled evolution, so the total number of applications of the unitary is still roughly the same as in the standard version, about 2^n for n bits. What you save is qubits and some circuit width, and you gain a measurement-and-feedback loop that must run fast. This is why iterative phase estimation is the form most often discussed for early fault-tolerant machines.",
      ],
      bullets: [
        "Qubits: one ancilla plus the system register.",
        "Precision: set by the number of rounds; each round gives one more bit.",
        "Needs: mid-circuit measurement and classical feedback.",
        "Benchmark use: a small, demanding test of gate quality.",
      ],
    },
  ],
  refs: [
    { title: "Arbitrary accuracy iterative phase estimation algorithm as a two qubit benchmark", url: "https://arxiv.org/abs/quant-ph/0610214", publisher: "arXiv (Dobsicek, Johansson, Shumeiko, Wendin), Phys. Rev. A 76, 030306", note: "Opened. Source for the single-ancilla scheme, the benchmark framing and the 7-bit statement." },
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev)", note: "Opened. Origin of the eigenvalue-measurement procedure." },
  ],
};
