import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const fockState: DictionaryTerm = {
  slug: "fock-state",
  term: "Fock State",
  shortDefinition: "A state of a harmonic oscillator or light mode with an exact number of quanta, |n⟩; the single-photon state |1⟩ is the basic carrier of photonic qubits, and Fock states are strongly non-classical.",
  category: "Core Principles",
  definition: "A Fock state, or number state, has a definite number of photons (or phonons, or microwave quanta) in a mode: zero for the vacuum |0⟩, exactly one for |1⟩, and so on. They are the energy eigenstates of the harmonic oscillator. Although they sound simple, they are very hard to make for n > 1 and very different from the light of lasers or lamps. A single photon, split on a beam splitter, never triggers both output detectors at once, something no classical wave can do. Fock states with n = 1 carry photonic qubits; higher Fock states are used in bosonic error-correcting codes and in precision measurements with superconducting cavities and trapped ions.",
  technicalDefinition: "For a mode with ladder operators a, a†, the Fock states are eigenstates of the number operator: a†a|n⟩ = n|n⟩, with |n⟩ = (a†)ⁿ|0⟩/√(n!). They form an orthonormal basis of the oscillator's Hilbert space. Each quadrature has zero mean and variance (2n + 1)/2 in vacuum units of ½ (ħ = 1). The phase is completely undefined: the state is invariant under e^{iθa†a}. The second-order coherence g⁽²⁾(0) = ⟨a†a†aa⟩/⟨a†a⟩² equals 1 − 1/n, below the classical bound g⁽²⁾ ≥ 1 for light. The Wigner function at the origin is W(0, 0) = (−1)ⁿ/π, negative for odd n. Under loss with transmission η, |n⟩ becomes a binomial mixture: P(k) = C(n, k) ηᵏ(1 − η)^{n−k}.",
  analogy: "Picture a sealed bag known to contain exactly three marbles. You know the count perfectly but nothing else, for instance where the marbles are or how they are arranged. A coherent state is the opposite: a bag where you know how the contents are moving, but the count varies each time you open it.",
  useCases: [
    "Single-photon qubits in photonic quantum computing and QKD",
    "Bosonic codes (binomial and Fock-state encodings) in superconducting cavities",
    "Tests of quantum optics: antibunching and Hong–Ou–Mandel interference",
    "Calibrating single-photon detectors",
  ],
  relatedTerms: [
    { slug: "quantum-harmonic-oscillator", term: "Quantum Harmonic Oscillator" },
    { slug: "coherent-state", term: "Coherent State" },
    { slug: "squeezed-state", term: "Squeezed State" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "boson", term: "Boson" },
    { slug: "eigenstate", term: "Eigenstate" },
  ],
  misconceptions: [
    "A dim laser is not a Fock state. It has Poisson-distributed photon numbers; |1⟩ needs a true single-photon source or heralding.",
    "A Fock state with large n is not classical. It has no defined phase and huge quadrature noise; classical-looking light is a coherent state.",
    "The vacuum |0⟩ is not “nothing”. It has quadrature fluctuations of variance ½ and is a valid quantum state.",
  ],
  comparison: [
    "Fock versus coherent state: exact number and undefined phase versus Poisson number and well-defined phase.",
    "Fock versus squeezed state: Fock states (n ≥ 1) are non-Gaussian with negative Wigner regions for odd n; squeezed states are Gaussian.",
    "Single-photon versus heralded source: a heralded source (from pair generation) gives |1⟩ conditioned on detecting a partner photon, with a small multiphoton contamination.",
    "Photon Fock states versus atomic number states: the same mathematics describes a fixed number of phonons in an ion trap or quanta in a superconducting cavity.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Definition", value: "a†a|n⟩ = n|n⟩" },
    { label: "Quadrature variance", value: "(2n + 1)/2 (vacuum = ½)" },
    { label: "Antibunching", value: "g⁽²⁾(0) = 1 − 1/n" },
    { label: "Wigner at origin", value: "(−1)ⁿ/π" },
  ],
  article: [
    {
      h: "How to recognise a Fock state",
      p: [
        "The cleanest test for |1⟩ is a beam splitter followed by two detectors (the Hanbury Brown–Twiss setup). A single photon goes one way or the other, so the two detectors never fire together. Classical light, including coherent light, gives coincidences in proportion to the product of the two intensities. The measured quantity is g⁽²⁾(0): it is 1 for coherent light, 2 for thermal light and 0 for an ideal single photon. Practical sources report g⁽²⁾(0) values of a few percent or below.",
        "A second signature is the Wigner function. For |1⟩ it is a ring with a negative dip in the middle, W(0, 0) = −1/π ≈ −0.318. Negative quasi-probability cannot arise for any classical mixture of coherent states, so measuring it (by homodyne tomography) proves the state is non-classical.",
      ],
      formula: [
        "|n⟩ = (a†)ⁿ|0⟩ / √(n!)",
        "g⁽²⁾(0) = 1 − 1/n",
        "W_n(0, 0) = (−1)ⁿ / π",
        "Loss:  |n⟩ → Σ_k C(n,k) ηᵏ(1−η)^{n−k} |k⟩⟨k|",
      ],
    },
    {
      h: "Fock, coherent and thermal light at the same mean",
      table: {
        head: ["State (mean n̄ = 1)", "P(1)", "Var(n)", "g⁽²⁾(0)"],
        rows: [
          ["Fock |1⟩", "1", "0", "0"],
          ["Coherent |α = 1⟩", "0.368", "1", "1"],
          ["Thermal, n̄ = 1", "0.25", "2", "2"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Quadrature noise of a single photon",
      setup: "Compare the x-quadrature variance of |0⟩, |1⟩ and |3⟩ (vacuum = ½).",
      steps: [
        "Var(x) = (2n + 1)/2",
        "|0⟩: 0.5;  |1⟩: 1.5;  |3⟩: 3.5",
        "The mean ⟨x⟩ is zero in every case",
      ],
      result: "A single photon has three times the vacuum quadrature noise and no preferred phase. Homodyne measurement of a Fock state gives a symmetric, structured distribution rather than a shifted Gaussian.",
    },
    {
      title: "Three photons through a lossy channel",
      setup: "Send |3⟩ through a channel with transmission η = 0.9. Find the output photon-number distribution.",
      steps: [
        "P(k) = C(3, k) 0.9ᵏ 0.1^{3−k}",
        "P(3) = 0.729, P(2) = 0.243, P(1) = 0.027, P(0) = 0.001",
      ],
      result: "Only 73% of the time do all three photons arrive. Multi-photon Fock states degrade quickly with loss, which is why photonic experiments with many photons need very low-loss components.",
    },
    {
      title: "Heralded single photons and their contamination",
      setup: "A pair source produces photon pairs in one mode pair with thermal statistics, mean μ per pulse. Detecting one photon (the herald) tells you the partner mode is non-empty. Find the multiphoton share given a herald for μ = 0.01 and 0.1, assuming a number-resolving herald is not available.",
      steps: [
        "Thermal P(n) = μⁿ/(1 + μ)^{n+1}",
        "μ = 0.01: P(1 | ≥1) = 0.990, P(≥2 | ≥1) = 0.0099",
        "μ = 0.1: P(1 | ≥1) = 0.909, P(≥2 | ≥1) = 0.091",
      ],
      result: "Heralded sources give a good approximation to |1⟩ only at low pair rates. Raising μ tenfold raises the multiphoton contamination roughly tenfold, the same trade-off between rate and purity that weak coherent pulses face.",
    },
    {
      title: "Single photon versus weak laser on a beam splitter",
      setup: "Send |1⟩ or a coherent state with n̄ = 1 onto a 50:50 beam splitter with ideal click detectors on both outputs. Find the probability that both detectors click.",
      steps: [
        "|1⟩: the photon exits one port only, so P(both) = 0",
        "Coherent: each output is a coherent state with n̄ = 0.5; P(click) = 1 − e^{−0.5} = 0.393 each, independently",
        "P(both) = 0.393² = 0.155",
      ],
      result: "Zero coincidences is the operational signature of a single photon. Real experiments measure a small non-zero value and quote it as g⁽²⁾(0); the closer to zero, the better the source.",
    },
    {
      "title": "How fast a cavity Fock state decays",
      "setup": "A superconducting cavity has single-photon lifetime T₁ = 1 ms. Find the initial decay time of |1⟩ and of |5⟩.",
      "steps": [
        "Photon loss from |n⟩ happens at rate nκ, with κ = 1/T₁",
        "|1⟩: lifetime 1 ms",
        "|5⟩: lifetime of the exact state = 1 ms / 5 = 200 µs",
        "After one loss, |5⟩ becomes |4⟩, which decays at rate 4κ, and so on"
      ],
      "result": "Higher Fock states decay faster in proportion to n, which is the price of storing more photons. Bosonic codes based on Fock states use this predictable structure: a single photon loss changes n by exactly one, which can be detected by measuring photon-number parity."
    },
    {
      "title": "Splitting two photons that arrive together",
      "setup": "Send |2⟩ into one input of a 50:50 beam splitter, with vacuum in the other. Find the probabilities of the output photon numbers.",
      "steps": [
        "Each photon independently goes left or right with probability ½",
        "P(2, 0) = ¼, P(1, 1) = ½, P(0, 2) = ¼",
        "Mean in each output: 1 photon; the outputs are correlated, not independent coherent states"
      ],
      "result": "This binomial splitting of a single-input Fock state is classical-looking. The striking quantum effect appears when the two photons enter through different inputs: then P(1, 1) drops to zero (Hong–Ou–Mandel interference), which is the core of photonic two-qubit gates and boson sampling."
    },
  ],
  practice: [
    { q: "g⁽²⁾(0) of |2⟩?", a: "1 − 1/2 = 0.5." },
    { q: "Sign of the Wigner function of |3⟩ at the origin?", a: "Negative: −1/π." },
    { q: "Variance of the photon number in a Fock state?", a: "Zero." },
    { q: "What does 50% loss do to |1⟩?", a: "It becomes ½|0⟩⟨0| + ½|1⟩⟨1|." },
    { q: "Is the vacuum a Fock state?", a: "Yes, n = 0." },
    { q: "Which experiment shows that a source emits single photons?", a: "A Hanbury Brown–Twiss g⁽²⁾ measurement showing no coincidences." },
    {"q": "Lifetime of |4⟩ if |1⟩ lives 2 ms?", "a": "0.5 ms."},
    {"q": "What does a single photon loss do to photon-number parity?", "a": "It flips it."},
  ],
  tryIt: [
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    { label: "Quantum Random Number Lab", href: "/quantum-random-number-lab" },
    { label: "Dictionary: photonic qubit", href: "/dictionary/photonic-qubit" },
    { label: "Dictionary: boson", href: "/dictionary/boson" },
  ],
  sources: [
    { label: "F. Bouchard, A. Sit, Y. Zhang et al., “Two-photon interference: the Hong–Ou–Mandel effect”, arXiv:2006.09335 (Reports on Progress in Physics, DOI 10.1088/1361-6633/abcd7a)", note: "Opened 13 Dec 2026. Credits Hong, Ou and Mandel with the two-photon interference at a beam splitter; for identical photons the terms with photons leaving by opposite ports cancel, so the coincidence rate dips to zero when they arrive together (Sec. I.B, Fig. 2); generalisations of this interference underlie boson sampling (Sec. VII.B).", href: "https://arxiv.org/abs/2006.09335" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
