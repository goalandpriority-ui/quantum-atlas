import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const depolarizingChannel: DictionaryTerm = {
  slug: "depolarizing-channel",
  term: "Depolarizing Channel",
  shortDefinition: "The noise model that, with some probability, replaces a quantum state by the maximally mixed state; for a qubit it is equivalent to applying X, Y or Z at random with equal probability, and it shrinks the Bloch vector uniformly.",
  category: "Core Principles",
  definition: "The depolarizing channel is the simplest and most widely used model of generic gate noise. It says: with probability λ the qubit is scrambled completely, and with probability 1 − λ nothing happens. Because it has no preferred direction, it shrinks the Bloch vector by the same factor in every direction, unlike amplitude damping (which pulls towards |0⟩) or dephasing (which only shrinks X and Y). Real hardware noise is rarely exactly depolarizing, but randomized compiling and Pauli twirling can turn many noise processes into Pauli channels that are close to it. Its single parameter makes it the default in error-correction threshold studies, in randomized benchmarking fits and in noisy simulators.",
  technicalDefinition: "For a d-dimensional system, D_λ(ρ) = (1 − λ)ρ + λ I/d, with 0 ≤ λ ≤ d²/(d² − 1) for complete positivity. For a qubit this equals the Pauli channel D(ρ) = (1 − p)ρ + (p/3)(XρX + YρY + ZρZ) with p = 3λ/4, the total probability of a Pauli error. The Bloch vector maps as r → (1 − λ)r. Its Kraus operators are √(1 − 3λ/4) I and √(λ/4) X, Y, Z. The average gate fidelity is F_avg = 1 − λ(d − 1)/d (= 1 − λ/2 for a qubit) and the process (entanglement) fidelity is 1 − λ(d² − 1)/d². Composition is multiplicative: (1 − λ_total) = Π(1 − λ_k). In randomized benchmarking, the decay parameter of the survival curve is exactly 1 − λ for a depolarizing channel.",
  analogy: "Think of a photograph that, every time you copy it, has a small chance of being replaced by a grey square. After many copies, the average copy looks like a faded version of the original mixed with grey. The fading is the same everywhere in the picture: no colour is favoured. That uniform fading is depolarization.",
  useCases: [
    "Default gate-noise model in simulators and noisy benchmarks",
    "Error-correction threshold calculations",
    "Interpreting randomized benchmarking and cross-entropy benchmarking results",
    "Error mitigation: probabilistic error cancellation and zero-noise extrapolation models",
  ],
  relatedTerms: [
    { slug: "quantum-channel", term: "Quantum Channel" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "amplitude-damping", term: "Amplitude Damping" },
    { slug: "dephasing", term: "Dephasing" },
  ],
  misconceptions: [
    "The parameter is not used consistently. Some texts write p for λ, others for the Pauli-error probability 3λ/4. Always check which convention a paper uses before comparing numbers.",
    "Real noise is not depolarizing by default. Coherent over-rotations, leakage and amplitude damping behave differently; twirling only makes the average look depolarizing.",
    "A depolarizing channel does not destroy all entanglement at once. A Bell pair stays entangled until the two-qubit λ reaches 2/3.",
  ],
  comparison: [
    "Depolarizing versus amplitude damping: depolarizing is unital (fixes I/2) and symmetric; amplitude damping is non-unital and biased towards |0⟩.",
    "Depolarizing versus dephasing: dephasing shrinks only X and Y components of the Bloch vector; depolarizing shrinks all three equally.",
    "Depolarizing versus a general Pauli channel: a Pauli channel has separate probabilities p_X, p_Y, p_Z; depolarizing sets them all equal. Biased-noise codes exploit unequal ones.",
    "Single-qubit versus two-qubit depolarizing: the two-qubit channel mixes towards I/4 and includes 15 non-identity Pauli errors, not just products of single-qubit ones.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Map", value: "D(ρ) = (1 − λ)ρ + λ I/d" },
    { label: "Qubit Pauli form", value: "p_X = p_Y = p_Z = λ/4" },
    { label: "Bloch vector", value: "r → (1 − λ) r" },
    { label: "Average gate fidelity (qubit)", value: "F_avg = 1 − λ/2" },
  ],
  article: [
    {
      h: "Two ways of writing the same channel",
      p: [
        "The “replace with I/2” form and the “random Pauli” form are the same map for a qubit. The reason is an identity: averaging a qubit state over all four Paulis gives (ρ + XρX + YρY + ZρZ)/4 = I/2. So “with probability λ replace ρ by I/2” is the same as “with probability λ apply a uniformly random Pauli, including the identity”. The identity part of that random choice does nothing, so the probability of an actual X, Y or Z error is 3λ/4.",
        "This double description causes most of the confusion around depolarizing noise. A simulator that applies “depolarizing error 0.01” may mean λ = 0.01 or a Pauli-error probability of 0.01 (λ = 0.0133). The difference is small for one gate but adds up over thousands.",
      ],
      formula: [
        "D_λ(ρ) = (1 − λ)ρ + λ I/2",
        "= (1 − 3λ/4)ρ + (λ/4)(XρX + YρY + ZρZ)",
        "r → (1 − λ) r",
        "F_avg = 1 − λ/2,   F_process = 1 − 3λ/4",
      ],
    },
    {
      h: "Why such a crude model is so useful",
      p: [
        "Depolarizing noise is a worst case in one sense (it hits every basis equally) and a convenient average in another. Randomized benchmarking averages a gate's error over random Clifford sequences; the result is mathematically the error of a depolarizing channel with the same average fidelity. Pauli twirling, inserting random Paulis before and after a gate and undoing them in software, converts any noise into a Pauli channel, which for many purposes behaves like depolarizing noise. This is why so many headline numbers (error per Clifford, error per layered gate, threshold estimates) are quoted in depolarizing terms, even though no lab measures exactly that noise.",
        "Depolarizing noise also has a clean information-theoretic meaning. The hashing bound gives a positive rate of quantum communication through the channel as long as 1 − H(1 − p, p/3, p/3, p/3) > 0, which holds for Pauli-error probability p below about 0.189.",
      ],
    },
    {
      h: "Conventions at a glance",
      table: {
        head: ["Quantity", "In terms of λ", "Value for λ = 0.02"],
        rows: [
          ["Probability of an X, Y or Z error", "3λ/4", "0.015"],
          ["Each individual Pauli", "λ/4", "0.005"],
          ["Bloch-vector shrink factor", "1 − λ", "0.98"],
          ["Average gate fidelity", "1 − λ/2", "0.99"],
          ["Process fidelity", "1 − 3λ/4", "0.985"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Translating between conventions",
      setup: "A paper reports a single-qubit depolarizing parameter λ = 0.02. Express it as a Pauli-error probability and an average gate fidelity.",
      steps: [
        "Pauli-error probability: 3λ/4 = 0.015 (0.005 each for X, Y and Z)",
        "Average gate fidelity: 1 − λ/2 = 0.99",
        "Process fidelity: 1 − 3λ/4 = 0.985",
      ],
      result: "The same noise can be quoted as 2%, 1.5% or 1% depending on the convention. When comparing hardware, convert to one convention first; the average-gate-fidelity form is what randomized benchmarking reports.",
    },
    {
      title: "Noise compounding over a circuit",
      setup: "A circuit applies 200 gates to one qubit, each followed by depolarizing noise with λ = 0.002. How much of the Bloch vector survives?",
      steps: [
        "Shrink factors multiply: (1 − 0.002)²⁰⁰ = 0.998²⁰⁰ = 0.670",
        "Total λ = 1 − 0.670 = 0.330",
        "A Z-basis expectation that should be +1 is measured as 0.670",
      ],
      result: "A per-gate error of 0.2% removes a third of the signal after 200 gates. Error-mitigation methods such as zero-noise extrapolation use exactly this exponential shape to estimate the noise-free value.",
    },
    {
      title: "A Bell pair under two-qubit depolarizing noise",
      setup: "A CNOT that prepares |Φ⁺⟩ is followed by two-qubit depolarizing noise with λ = 0.05. Find the Bell-state fidelity and the λ at which entanglement disappears.",
      steps: [
        "ρ = (1 − λ)|Φ⁺⟩⟨Φ⁺| + λ I/4",
        "Fidelity = (1 − λ) + λ/4 = 1 − 0.75 × 0.05 = 0.9625",
        "This is a Werner state with weight 1 − λ; it is entangled while 1 − λ > 1/3, i.e. λ < 2/3",
      ],
      result: "The pair keeps 96% fidelity and stays entangled with a large margin. Entanglement is robust to depolarizing noise in this sense, although its usefulness for protocols falls much earlier.",
    },
    {
      title: "Where a depolarizing channel stops carrying quantum information",
      setup: "Find the Pauli-error probability p at which the hashing rate 1 − H(1 − p, p/3, p/3, p/3) reaches zero.",
      steps: [
        "Evaluate the Shannon entropy of the four Pauli probabilities on a fine grid of p",
        "The rate crosses zero at p ≈ 0.1893",
        "In λ terms: λ = 4p/3 ≈ 0.252",
      ],
      result: "Below about 19% Pauli error, random stabilizer codes can send quantum information at a positive rate. The true quantum capacity of the depolarizing channel is known to be slightly above this bound for some p, and is still not known exactly.",
    },
  ],
  practice: [
    { q: "λ = 0.04. What is the probability of a Z error?", a: "λ/4 = 0.01." },
    { q: "What does a depolarizing channel with λ = 1 do to any qubit state?", a: "It outputs I/2." },
    { q: "Average gate fidelity for λ = 0.004?", a: "0.998." },
    { q: "Is the depolarizing channel unital?", a: "Yes: it maps I/2 to I/2." },
    { q: "Ten gates with λ = 0.01 each: total shrink factor?", a: "0.99¹⁰ ≈ 0.904." },
    { q: "Why do threshold papers often assume depolarizing noise?", a: "It has one parameter, treats X, Y and Z equally, and twirling makes many real noise processes look like it on average." },
  ],
  tryIt: [
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Quantum Channels Lab", href: "/quantum-channels-lab" },
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Dictionary: Pauli transfer matrix", href: "/dictionary/pauli-transfer-matrix" },
    { label: "Dictionary: quantum error mitigation", href: "/dictionary/quantum-error-mitigation" },
  ],
  sources: [
    { label: "Y.-Z. You, PHYS 130B lecture notes, “Quantum channels” (section 6.3.3)", note: "Opened 13 Dec 2026. Every physical channel has a Kraus (operator-sum) form, with the completeness relation ensuring trace preservation; amplitude damping has two Kraus operators with decay probability γ = 1 − e^(−t/T₁); phase damping removes coherences and keeps populations; the depolarising channel replaces the state with the maximally mixed state with probability p.", href: "https://everettyou.github.io/teaching/PHYS130B/notes/ch6_quantum-foundations/6-3-3-quantum-channels.html" },
    { label: "C. H. Bennett, D. P. DiVincenzo, J. A. Smolin and W. K. Wootters, “Mixed state entanglement and quantum error correction”, arXiv:quant-ph/9604024 (DOI 10.1103/PhysRevA.54.3824)", note: "Opened 13 Dec 2026. Links entanglement purification and quantum codes, gives hashing-based codes with rate 1 − S where S is the error entropy, and presents a simple 5-qubit single-error-correcting code.", href: "https://arxiv.org/abs/quant-ph/9604024" },
    { label: "J. J. Wallman and J. Emerson, “Noise tailoring for scalable quantum computation via randomized compiling”, arXiv:1512.01098 (Physical Review A 94, 052325, 2016)", note: "Opened 11 Dec 2026. Inserting random single-qubit gates that cancel logically turns coherent errors into stochastic Pauli errors and sharply lowers worst-case error.", href: "https://arxiv.org/abs/1512.01098" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
