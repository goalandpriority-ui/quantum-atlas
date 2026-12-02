import type { DeepProfile } from "../deepTypes";

export const swapTest: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Comparing two quantum states",
      body: [
        "The SWAP test estimates how similar two unknown quantum states are, using an ancilla qubit, a Hadamard gate, a controlled swap and another Hadamard. The ancilla is measured, and the probability of getting 0 is one half plus one half times the squared overlap of the two states. Repeating the test many times gives an estimate of that overlap.",
        "A closely related use appears in Buhrman, Cleve, Watrous and de Wolf's 'Quantum fingerprinting' (arXiv quant-ph/0102001). The paper proposes quantum fingerprints that are exponentially shorter than the original strings, without requiring correlation or entanglement between the parties, and gives a test that distinguishes any two unknown quantum fingerprints with high probability. The authors say this yields an exponential quantum/classical gap for the equality problem in the simultaneous message passing model. The abstract page I opened does not mention the SWAP test by name or describe its circuit, so the circuit description above is standard background that you should check in a textbook.",
      ],
    },
    {
      heading: "Strengths and limits",
      body: [
        "The test needs only one controlled swap and a single measured qubit, so it is cheap on small devices. But it gives an estimate of the overlap, with statistical error that shrinks as one over the square root of the number of repetitions, so high precision needs many runs. It also destroys the states it measures and tells you only the overlap, not the states themselves. It is a standard building block in quantum machine-learning proposals for distances and kernels.",
      ],
      bullets: [
        "Input: two copies of unknown states, one of each.",
        "Output: an estimate of their squared overlap from repeated measurements of one ancilla.",
        "Precision: error falls as 1/sqrt(shots).",
      ],
    },
  ],
  refs: [
    { title: "Quantum fingerprinting", url: "https://arxiv.org/abs/quant-ph/0102001", publisher: "arXiv (Buhrman, Cleve, Watrous, de Wolf)", note: "Opened. Source for the exponentially shorter fingerprints and the equality-problem gap; it does not describe the SWAP circuit." },
  ],
};
