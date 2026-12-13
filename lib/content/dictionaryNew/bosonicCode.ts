import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const bosonicCode: DictionaryTerm = {
  slug: "bosonic-code",
  term: "Bosonic Code",
  shortDefinition: "A quantum error-correcting code that stores a logical qubit in a single harmonic oscillator, such as a microwave cavity or a mode of light, using its many energy levels as redundancy; cat, binomial and GKP codes are the main families.",
  category: "Error Correction",
  definition: "Ordinary codes spread one logical qubit over many physical qubits, each with its own wiring and control. A bosonic code instead uses one oscillator, which already has an infinite ladder of energy levels (photon numbers). The logical |0⟩ and |1⟩ are chosen as carefully designed combinations of those levels, so that the oscillator's most common error, usually losing a photon, moves the state to a place where it can be recognised and repaired without disturbing the stored information. Superconducting microwave cavities are a natural home: they can have lifetimes of milliseconds, far longer than transmons, and their dominant error is simple. Different choices give different trade-offs. Cat codes use superpositions of coherent states and make bit flips exponentially rare; binomial codes use a few Fock states to correct photon loss exactly to some order; GKP codes use grid-like states that correct small shifts in position and momentum. Bosonic codes are often used as the bottom layer of a larger architecture, with a qubit code on top.",
  technicalDefinition: "A bosonic code is a two-dimensional subspace of an oscillator's Hilbert space, spanned by |0̄⟩ and |1̄⟩, chosen so that the Knill–Laflamme conditions ⟨ī|E_a† E_b|j̄⟩ = c_{ab} δ_{ij} hold for the relevant errors, typically powers of the annihilation operator a (photon loss), a† (gain) and the number operator n̂ (dephasing). Examples: the two-component cat code |±⟩ ∝ |α⟩ ± |−α⟩; four-component cat codes using photon-number parity mod 4; binomial codes such as the 'kitten' code |0̄⟩ = (|0⟩ + |4⟩)/√2, |1̄⟩ = |2⟩, which detects and corrects single photon loss because both codewords have mean photon number 2 and loss maps them to orthogonal odd-parity states; and GKP codes, superpositions of position eigenstates on a lattice with spacing 2√π. Error syndromes are typically photon-number parity or modular position/momentum, measured through a dispersively coupled ancilla qubit. Break-even, a logical lifetime longer than that of the best physical component in the system, has been reported with a cat-state encoding (Ofek et al.), a photon-number encoding (Ni et al.) and a fully stabilised logical qubit in a cavity (Sivak et al.).",
  analogy: "Instead of writing a message on many cheap pieces of paper, you carve it into a single block of marble in a pattern designed so that the most common kind of chipping only ever knocks off a predictable piece, which you can then put back.",
  useCases: [
    "Hardware-efficient logical qubits in superconducting cavities",
    "Biased-noise qubits (cat qubits) for repetition-code architectures",
    "GKP qubits for optical and microwave continuous-variable systems",
    "Quantum memories with lifetimes beyond those of transmons",
  ],
  relatedTerms: [
    { slug: "cat-qubit", term: "Cat Qubit" },
    { slug: "gkp-qubit", term: "GKP Qubit" },
    { slug: "fock-state", term: "Fock State" },
    { slug: "quantum-harmonic-oscillator", term: "Quantum Harmonic Oscillator" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "concatenated-code", term: "Concatenated Code" },
  ],
  misconceptions: [
    "One oscillator is not automatically better than many qubits. More photons mean more chances to lose one, so the code must be corrected often enough to come out ahead.",
    "Bosonic codes are not usually complete solutions. Most architectures still put a qubit code (repetition, surface or qLDPC) on top.",
    "Photon loss is not the only error. Dephasing, heating and the ancilla used to read syndromes also introduce errors.",
    "'Break-even' does not mean fault tolerance. It means the logical memory outlives the best uncorrected component, not that errors can be made arbitrarily small.",
  ],
  comparison: [
    "Cat codes versus GKP codes: cat codes give biased noise with exponentially suppressed bit flips; GKP codes correct small displacements in both quadratures.",
    "Binomial versus cat codes: binomial codes use a few exact Fock states and correct photon loss to a set order; cat codes use coherent-state superpositions and rely on size for protection.",
    "Bosonic codes versus qubit codes: bosonic codes need fewer components and wires; qubit codes scale distance more simply by adding qubits.",
    "Bosonic codes versus Fock-state qubits: a plain |0⟩/|1⟩ Fock qubit in a cavity has no protection; bosonic codes use higher levels to detect and correct loss.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Physical system", value: "One harmonic oscillator (cavity or optical mode)" },
    { label: "Main families", value: "Cat, binomial, GKP" },
    { label: "Typical syndrome", value: "Photon-number parity or modular quadratures" },
    { label: "Kitten code", value: "|0̄⟩ = (|0⟩ + |4⟩)/√2, |1̄⟩ = |2⟩" },
  ],
  article: [
    {
      h: "Correcting photon loss with parity",
      p: [
        "The kitten code shows the idea in its simplest form. Both codewords contain only even photon numbers, and both have an average of exactly two photons. If one photon leaks out, the state jumps to odd photon number: (|0⟩ + |4⟩)/√2 becomes |3⟩ and |2⟩ becomes |1⟩ (with equal weights, because the average photon numbers match). Measuring photon-number parity reveals that a loss happened without revealing which codeword was stored, and because |3⟩ and |1⟩ are still orthogonal, the information survives and a unitary can map it back into the code.",
        "Equal average photon number is the crucial condition. If one codeword had more photons than the other, a photon loss would be more likely for that codeword, and merely learning that a loss happened would tell you something about the stored state, which damages superpositions. This is the Knill–Laflamme condition for the loss operator a.",
      ],
      formula: [
        "|0̄⟩ = (|0⟩ + |4⟩)/√2,   |1̄⟩ = |2⟩",
        "a|0̄⟩ = √2 |3⟩,   a|1̄⟩ = √2 |1⟩",
        "⟨0̄|n̂|0̄⟩ = ⟨1̄|n̂|1̄⟩ = 2",
        "P(loss in time t) ≈ 1 − e^{−n̄ t/T₁}",
      ],
    },
    {
      h: "Bosonic code families",
      table: {
        head: ["Code", "Codewords", "Main error corrected", "Syndrome"],
        rows: [
          ["Two-component cat", "|α⟩ ± |−α⟩", "Bit flips suppressed exponentially in |α|²", "Engineered dissipation or parity"],
          ["Four-component cat", "Cat states with parity mod 4", "Single photon loss", "Photon-number parity"],
          ["Binomial (kitten)", "(|0⟩ + |4⟩)/√2, |2⟩", "Single photon loss", "Photon-number parity"],
          ["GKP", "Grid states in phase space", "Small displacements", "Modular position and momentum"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the kitten code",
      setup: "Compute the mean photon number of both kitten codewords and the states after one photon loss.",
      steps: [
        "⟨n̂⟩ = 0.5 × 0 + 0.5 × 4 = 2 for |0̄⟩; ⟨n̂⟩ = 2 for |1̄⟩",
        "a|0̄⟩ = √2|3⟩ and a|1̄⟩ = √2|1⟩: equal norms (2) and zero overlap",
        "Both error states have odd parity, so a parity measurement flags the loss",
      ],
      result: "All the conditions for correcting single photon loss hold, using only one oscillator and its first five levels. It is the smallest binomial code, and a binomial-code logical qubit was later run with repeated error correction and a universal gate set (Hu et al.).",
    },
    {
      title: "Encoding raises the error rate before it lowers it",
      setup: "A cavity has T₁ = 1 ms, and error correction runs every 20 µs. Compare the chance of a photon loss per round for the kitten code (n̄ = 2) and for a plain Fock qubit |0⟩/|1⟩ in an equal superposition (n̄ = 0.5).",
      steps: [
        "Kitten: 1 − e^{−2 × 0.02} = 3.9% per round",
        "Fock qubit: 1 − e^{−0.5 × 0.02} = 1.0% per round",
        "The encoded state loses photons four times more often, so each correction must succeed with high probability to come out ahead",
      ],
      result: "Bosonic codes trade more frequent but correctable errors for fewer uncorrectable ones. Break-even requires fast, accurate parity measurements and recovery; slow or noisy ancillas can make the encoded memory worse than the plain one.",
    },
    {
      title: "One oscillator versus many qubits",
      setup: "A distance-3 surface code needs 17 transmons with about 17 control lines and 17 readout channels. A kitten-code memory needs one cavity plus one ancilla transmon. Compare component counts.",
      steps: [
        "Surface code d = 3: 9 data + 8 ancilla transmons",
        "Kitten code: 1 cavity + 1 ancilla (+ readout resonator)",
        "Protection: the surface code corrects any single error; the kitten code corrects single photon loss but not, for example, dephasing to the same order",
      ],
      result: "Bosonic codes are 'hardware-efficient': much less wiring per logical qubit. The price is narrower protection, which is why they are usually concatenated with a qubit code rather than used alone.",
    },
    {
      title: "Why cat qubits favour repetition codes",
      setup: "A cat qubit with |α|² = 8 has a bit-flip rate that falls exponentially as the cat grows while its phase-flip rate grows only linearly (Lescanne et al. measured this). Take the illustrative model e^{−2|α|²} for the bit-flip suppression. Compute the suppression factor.",
      steps: [
        "e^{−16} ≈ 1.1 × 10⁻⁷",
        "Doubling |α|² from 4 to 8 suppresses bit flips by a further factor e^{−8} ≈ 3.4 × 10⁻⁴, while roughly doubling phase flips",
        "Bit flips become negligible, leaving one error type for a repetition code to handle",
      ],
      result: "Bosonic codes can shape the noise, not just reduce it. Biased noise from cat qubits is what allows a one-dimensional repetition code to replace a two-dimensional surface code in some proposals.",
    },
  ],
  practice: [
    { q: "What physical system stores a bosonic code?", a: "A single harmonic oscillator, such as a microwave cavity mode." },
    { q: "Mean photon number of the kitten codewords?", a: "2 for both." },
    { q: "What does photon-number parity detect in the kitten code?", a: "A single photon loss." },
    { q: "Name the three main families.", a: "Cat, binomial and GKP codes." },
    { q: "Loss probability per 20 µs round with n̄ = 3 and T₁ = 1 ms?", a: "1 − e^{−0.06} ≈ 5.8%." },
    { q: "What do GKP codes correct?", a: "Small displacements in position and momentum." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Dictionary: cat qubit", href: "/dictionary/cat-qubit" },
    { label: "Dictionary: GKP qubit", href: "/dictionary/gkp-qubit" },
  ],
  sources: [
    { label: "M. H. Michael, M. Silveri, R. T. Brierley et al., “New class of quantum error-correcting codes for a bosonic mode”, arXiv:1602.00008 (Physical Review X 6, 031006, 2016)", note: "Opened 13 Dec 2026. Binomial codes: superpositions of Fock states with binomial weights that exactly correct photon loss, gain and dephasing to a set order, detected through generalised parity measurements.", href: "https://arxiv.org/abs/1602.00008" },
    { label: "D. Gottesman, A. Kitaev and J. Preskill, “Encoding a qubit in an oscillator”, arXiv:quant-ph/0008040 (DOI 10.1103/PhysRevA.64.012310)", note: "Opened 13 Dec 2026. Codes in an oscillator that protect against small shifts in position and momentum, with fault-tolerant gates from linear optics, squeezing and homodyne detection.", href: "https://arxiv.org/abs/quant-ph/0008040" },
    { label: "M. Mirrahimi, Z. Leghtas, V. V. Albert et al., “Dynamically protected cat-qubits: a new paradigm for universal quantum computation”, arXiv:1312.2017 (DOI 10.1088/1367-2630/16/4/045014)", note: "Opened 13 Dec 2026. Two-photon driven dissipation stabilises two-component cat qubits; four-component cats with parity measurement protect against single photon loss.", href: "https://arxiv.org/abs/1312.2017" },
    { label: "R. Lescanne, M. Villiers, T. Peronnin et al., “Exponential suppression of bit-flips in a qubit encoded in an oscillator”, arXiv:1907.11729 (Nature Physics, 2020)", note: "Opened 13 Dec 2026. Increasing the phase-space separation of the two cat states decreased the bit-flip rate exponentially while increasing the phase-flip rate only linearly.", href: "https://arxiv.org/abs/1907.11729" },
    { label: "L. Hu, Y. Ma, W. Cai et al., “Demonstration of quantum error correction and universal gate set on a binomial bosonic logical qubit”, arXiv:1805.09072 (Nature Physics, DOI 10.1038/s41567-018-0414-3)", note: "Opened 13 Dec 2026. Encoding, repeated error correction and a universal gate set on a binomial-code logical qubit, which lived 2.8 times longer than an unprotected one.", href: "https://arxiv.org/abs/1805.09072" },
    { label: "N. Ofek, A. Petrenko, R. Heeres et al., “Demonstrating quantum error correction that extends the lifetime of quantum information”, arXiv:1602.04768", note: "Opened 13 Dec 2026. A cat-state encoding in a resonator with real-time feedback reaches the break-even point: 320 µs, about 10% longer than the best physical element.", href: "https://arxiv.org/abs/1602.04768" },
    { label: "Z. Ni, S. Li, X. Deng et al., “Beating the break-even point with a discrete-variable-encoded logical qubit”, arXiv:2211.09319 (DOI 10.1038/s41586-023-05784-4)", note: "Opened 13 Dec 2026. A photon-number encoding in a cavity, corrected repeatedly, lives about 16% longer than the best physical qubit in the system.", href: "https://arxiv.org/abs/2211.09319" },
    { label: "V. V. Sivak, A. Eickbusch, B. Royer et al., “Real-time quantum error correction beyond break-even”, arXiv:2211.09116 (DOI 10.1038/s41586-023-05782-6)", note: "Opened 13 Dec 2026. A fully stabilised, error-corrected logical qubit with a coherence gain of 2.27 ± 0.07 over its best component.", href: "https://arxiv.org/abs/2211.09116" },
    { label: "QuantumAtlas worked-example check", note: "Kitten-code conditions and loss probabilities computed in NumPy on 9 December 2026." },
  ],
};
