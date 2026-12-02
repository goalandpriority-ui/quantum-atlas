import type { DeepProfile } from "../deepTypes";

export const aliceBobCatQubit: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "The cat-qubit result in the literature",
      body: [
        "The key peer-reviewed result behind Alice & Bob's approach is 'Quantum control of a cat-qubit with bit-flip times exceeding ten seconds' (Reglade et al., arXiv 2307.06617, published in Nature in 2024). The abstract reports a superconducting-circuit cat qubit with bit-flip times above 10 seconds, about four orders of magnitude better than earlier cat-qubit implementations, and phase-flip times above 490 nanoseconds.",
        "The qubit is encoded in the manifold of metastable states of a quantum dynamical system, which gives continuous, autonomous protection against bit flips. The researchers prepared and imaged superposition states and controlled their phase without breaking the bit-flip protection, showing that quantum control and inherent bit-flip protection can coexist.",
      ],
    },
    {
      heading: "Why a lopsided error profile is useful",
      body: [
        "A cat qubit trades symmetric errors for asymmetric ones: bit flips are suppressed exponentially while phase flips stay frequent. Error-correcting codes can then be tailored to correct mainly one type of error, which can reduce the number of physical qubits needed per logical qubit. That is the strategy, and it remains to be shown at the scale of a full logical qubit.",
        "The site's hardware table describes a Boson 4 chip with bit-flip lifetimes over 7 minutes and a newer result of over an hour. The paper opened for this page is the earlier Nature result, with bit-flip times above 10 seconds, and it is not about Boson 4. I did not open a source for the Boson 4 figures, so check Alice & Bob's own publications before quoting them.",
      ],
      bullets: [
        "Paper result: bit-flip time above 10 seconds; phase-flip time above 490 ns.",
        "Improvement claimed: about four orders of magnitude over earlier cat qubits.",
        "Strategy: suppress bit flips in hardware, correct phase flips with a code.",
        "Not verified here: the Boson 4 minute-scale and hour-scale figures.",
      ],
    },
  ],
  refs: [
    { title: "Quantum control of a cat-qubit with bit-flip times exceeding ten seconds", url: "https://arxiv.org/abs/2307.06617v1", publisher: "arXiv (Reglade et al.), Nature 2024", note: "Opened. Source for the 10-second and 490-nanosecond figures." },
    { title: "Good quantum error-correcting codes exist", url: "https://arxiv.org/pdf/quant-ph/9512032", publisher: "arXiv (Calderbank, Shor)", note: "Opened. Background on codes." },
  ],
};
