import type { DeepProfile } from "../deepTypes";

export const quantumErrorCorrectionCodes: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Why error correction was thought impossible, and how it was shown possible",
      body: [
        "Classical error correction copies information: store a bit three times and take a majority vote. Quantum states cannot be copied (the no-cloning theorem), and measuring a qubit to check it destroys its superposition. For a time this seemed to make protecting quantum information impossible. Calderbank and Shor's paper 'Good quantum error-correcting codes exist' (arXiv quant-ph/9512032, submitted September 1995) is one of the results that settled the question.",
        "The paper defines a quantum error-correcting code as a unitary encoding of k qubits into n qubits such that the original state can be rebuilt even if any t of the qubits suffer arbitrary, possibly correlated, decoherence. Instead of copying the state, the code spreads the information across all n qubits, so that measuring up to t of them reveals nothing about the encoded state, yet the state can be recovered.",
      ],
    },
    {
      heading: "The CSS construction and the rate result",
      body: [
        "The construction builds on two classical linear codes C1 and C2, with C2 contained in C1. If both have minimum distance d, the quantum code corrects t = floor((d - 1)/2) errors and covers both bit-flip and phase-flip errors. A counting argument in the style of the classical Gilbert-Varshamov bound shows that good codes exist. The paper states an asymptotic rate of 1 - 2 H2(2t/n), where H2 is the binary entropy function, and also gives upper bounds on the rate.",
        "In plain terms: you can protect quantum data at a non-zero rate, meaning a fixed fraction of the qubits can carry information, if the number of errors you must correct is a small enough fraction of n. The existence proof does not say how to build an efficient decoder or how many qubits a useful machine needs, which is where much later work, including surface codes and qLDPC codes, comes in.",
      ],
      bullets: [
        "Encode: k logical qubits into n physical qubits.",
        "Detect: measure parity-like checks (syndromes) that reveal the error but not the data.",
        "Correct: apply a fix based on the syndrome, repeated every cycle.",
        "Threshold idea: below some physical error rate, adding more qubits makes things better rather than worse.",
      ],
    },
    {
      heading: "Where this meets real hardware",
      body: [
        "Practical machines need codes that tolerate realistic noise, have fast decoders and fit the chip's wiring. Company roadmaps on this site (for example IBM's qLDPC plan) are attempts to turn the existence results into hardware. This page did not open those engineering papers, so it makes no claim about the best code today.",
      ],
    },
  ],
  refs: [
    { title: "Good quantum error-correcting codes exist", url: "https://arxiv.org/pdf/quant-ph/9512032", publisher: "arXiv (A. R. Calderbank, P. W. Shor)", note: "Opened. Source for the code definition, the CSS-style construction and the rate 1 - 2H2(2t/n)." },
  ],
};
