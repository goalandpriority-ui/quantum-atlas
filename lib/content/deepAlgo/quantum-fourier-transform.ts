import type { DeepProfile } from "../deepTypes";

export const quantumFourierTransform: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What the quantum Fourier transform does",
      body: [
        "The quantum Fourier transform (QFT) is the quantum version of the discrete Fourier transform. It maps the amplitudes of an n-qubit state, which describe 2^n values, into their frequency-domain amplitudes. A classical fast Fourier transform on 2^n values takes on the order of n times 2^n steps. The QFT can be implemented with a circuit of order n squared gates, which is exponentially fewer in terms of the number of values.",
        "The catch is the same as elsewhere in quantum computing. The QFT acts on amplitudes, and you cannot read them all out. Measurement gives one sample, so the transform is useful only when the structure you need shows up as a peak you can sample, as in period finding.",
      ],
    },
    {
      heading: "Why it appears inside so many algorithms",
      body: [
        "Kitaev's paper (arXiv quant-ph/9511026) notes that his eigenvalue-measurement procedure yields a polynomial quantum Fourier transform for any finite Abelian group, tying the transform directly to the Abelian stabilizer problem, of which factoring and the discrete logarithm are special cases. Shor's period-finding applies the QFT to the register that holds the exponent. Phase estimation uses the inverse QFT to turn phase information stored in the control register into a readable binary number.",
        "The Cleve, Ekert, Macchiavello and Mosca paper (arXiv quant-ph/9708016) frames this as interference: the QFT is the step that makes the correct periodic contributions add up and the others cancel.",
      ],
      bullets: [
        "Shor's algorithm: QFT over the exponent register exposes the period.",
        "Phase estimation: inverse QFT converts stored phase into measurable bits.",
        "Hidden-subgroup algorithms (Simon, Deutsch-Jozsa as special cases): Fourier transforms over different groups.",
      ],
    },
    {
      heading: "Circuit structure and cost",
      body: [
        "The standard circuit applies a Hadamard to each qubit followed by controlled phase rotations whose angles halve with each step, then reverses the order of the qubits with swaps. The smallest rotation angles are extremely fine, and a known practical trick is to drop the tiniest rotations, giving an approximate QFT that has almost the same accuracy with fewer gates. That matters on real hardware, where very small rotations are harder to implement than their benefit justifies.",
        "For an n-qubit QFT the gate count grows as n squared in the exact version. This is polynomial, and it is why the QFT is considered cheap relative to the rest of Shor's algorithm, where the modular exponentiation dominates the cost.",
      ],
    },
    {
      heading: "A note on 'exponentially faster than the FFT'",
      body: [
        "You will often read that the QFT is exponentially faster than the classical FFT. That is true only for the narrow task of applying the transform to a quantum state. If the data starts in a classical array, loading it into amplitudes and reading the result back already costs more than the FFT itself. The QFT is a building block for larger algorithms, not a replacement for signal-processing software.",
      ],
    },
  ],
  refs: [
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev)", note: "Opened. Source for the polynomial QFT over finite Abelian groups." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv (Cleve, Ekert, Macchiavello, Mosca)", note: "Opened. Source for the interference description." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "arXiv (P. W. Shor)", note: "Opened. Where the QFT is used for period finding." },
  ],
};
