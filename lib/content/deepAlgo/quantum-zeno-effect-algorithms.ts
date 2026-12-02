import type { DeepProfile } from "../deepTypes";

export const quantumZenoEffectAlgorithms: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Measurement as a computational tool",
      body: [
        "The quantum Zeno effect is the observation that frequent measurement can suppress a quantum system's evolution, effectively freezing it. Algorithms use the idea to steer a state into a wanted subspace by repeating carefully designed measurements.",
        "A computational example is 'Quantum search by measurement' by Childs, Deotto, Farhi, Goldstone, Gutmann and Landahl (arXiv quant-ph/0204013, Physical Review A 66, 032314). It proposes a quantum algorithm for combinatorial search that relies only on a sequence of measurements, related in spirit to adiabatic quantum computation. The authors show that the running times of the measurement and adiabatic algorithms are closely related, and that it reaches the quadratic speedup of Grover's unstructured search using only two measurements.",
      ],
    },
    {
      heading: "What the sources do and do not say",
      body: [
        "The abstract I opened does not mention the Zeno effect by name and gives no explicit query count, so this page does not state that this paper is a Zeno-effect algorithm in the strict sense or quote a number. It is a measurement-driven algorithm related to the adiabatic approach, and it sits next to Zeno-style protocols in the literature. This site's catalogue also cites the 1977 Misra-Sudarshan Zeno paper and the 1993 Elitzur-Vaidman interaction-free measurement; this page did not open those, so check the originals for their exact claims.",
        "The practical point is that measurement is not only an end-of-circuit read-out step. In modern hardware, mid-circuit measurement with feedback is a core resource for error correction and for iterative phase estimation.",
      ],
      bullets: [
        "Zeno idea: repeated measurement confines evolution to a chosen subspace.",
        "Search by measurement: Grover-like quadratic speedup using only two measurements.",
        "Link: running times of the measurement and adiabatic versions are closely related.",
      ],
    },
  ],
  refs: [
    { title: "Quantum search by measurement", url: "https://arxiv.org/abs/quant-ph/0204013", publisher: "arXiv (Childs, Deotto, Farhi, Goldstone, Gutmann, Landahl), Phys. Rev. A 66, 032314", note: "Opened. Source for the measurement-only search and the adiabatic link; the abstract does not mention Zeno by name." },
    { title: "Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/abs/quant-ph/0001106", publisher: "arXiv (Farhi, Goldstone, Gutmann, Sipser)", note: "Opened. The adiabatic approach it is compared with." },
  ],
};
