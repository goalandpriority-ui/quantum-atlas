import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const bornRule: Partial<DictionaryTerm> = {
  lastUpdated: "December 11, 2026",
  article: [
    {
      h: "The rule",
      p: [
        "The Born rule connects the mathematics of quantum states to the numbers seen in experiments. If a system is in the state |ψ⟩ and you measure in a basis {|k⟩}, the probability of outcome k is the squared magnitude of the amplitude ⟨k|ψ⟩. Max Born proposed it in 1926, in his papers on scattering, where he first tied the probabilities to collision processes rather than to measurement.",
        "For mixed states and general measurements the same rule reads P(k) = Tr(Πₖ ρ), where Πₖ is the projector (or measurement operator) for outcome k. Every quantum prediction that is compared with lab data, from a single qubit readout to a whole circuit's output histogram, goes through this rule.",
      ],
      formula: [
        "P(k) = |⟨k|ψ⟩|²",
        "P(k) = Tr(Πₖ ρ)   (general form)",
        "Σₖ P(k) = 1  ⇔  ⟨ψ|ψ⟩ = 1",
      ],
    },
    {
      h: "What it implies",
      list: [
        "Normalisation: probabilities must add to 1, so state vectors must have length 1. Gates are unitary because they must preserve that length.",
        "Global phase does not matter: multiplying |ψ⟩ by e^(iθ) leaves every |⟨k|ψ⟩|² unchanged.",
        "Relative phase does matter, but only in some bases: 0.6|0⟩ + 0.8|1⟩ and 0.6|0⟩ − 0.8|1⟩ give the same Z statistics but different X statistics.",
        "Expectation values follow: ⟨A⟩ = Σ aₖ P(k) = ⟨ψ|A|ψ⟩, where aₖ are the eigenvalues of A.",
        "Results are random, but their frequencies are predictable. A single shot tells you one outcome; many shots estimate the probabilities.",
      ],
    },
    {
      h: "Why squared magnitudes?",
      p: [
        "In standard quantum mechanics the Born rule is a postulate, not something derived from the other postulates. There are arguments that it is the only sensible choice. Gleason's theorem (1957) shows that in Hilbert spaces of dimension 3 or more, any way of assigning probabilities to measurement outcomes that is consistent across bases must take the form Tr(Πρ) for some density matrix. Other derivations, from decision theory in the many-worlds interpretation or from symmetry arguments ('envariance'), have been proposed and are still debated. Experiments have tested for deviations, such as interference between three paths that would not reduce to pairs, and found none within their precision.",
      ],
    },
    {
      h: "Shots, statistics and error bars",
      p: [
        "A quantum computer returns samples, not probabilities. If an outcome has true probability p and you run N shots, the observed frequency has standard deviation √(p(1 − p)/N). The worst case is p = 0.5. Halving the error bar needs four times as many shots, which is why estimating expectation values to high precision, as in variational algorithms, can take millions of circuit runs.",
      ],
      formula: [
        "standard error = √(p(1 − p) / N)",
        "N needed for error ε (worst case) ≈ 1 / (4ε²)",
      ],
      table: {
        head: ["Shots N", "Standard error at p = 0.5"],
        rows: [["100", "0.05"], ["1,000", "0.0158"], ["2,500", "0.01"], ["10,000", "0.005"], ["1,000,000", "0.0005"]],
      },
    },
  ],
  workedExamples: [
    {
      title: "Probabilities with a complex amplitude",
      setup: "Measure |ψ⟩ = 0.6|0⟩ + 0.8i|1⟩ in the Z basis, then find ⟨Z⟩ and P(+) in the X basis.",
      steps: [
        "Check normalisation: 0.36 + 0.64 = 1",
        "P(0) = |0.6|² = 0.36,  P(1) = |0.8i|² = 0.64",
        "⟨Z⟩ = 0.36 − 0.64 = −0.28",
        "⟨+|ψ⟩ = (0.6 + 0.8i)/√2, so P(+) = (0.36 + 0.64)/2 = 0.5",
      ],
      result: "The factor i changes nothing in Z, and in X it makes the outcomes equally likely. With a real 0.8 instead, P(+) would be (0.6 + 0.8)²/2 = 0.98.",
    },
    {
      title: "A three-level system",
      setup: "A qutrit is in (|0⟩ + i|1⟩ − |2⟩)/√3. What are the outcome probabilities?",
      steps: [
        "Each amplitude has magnitude 1/√3",
        "P(0) = P(1) = P(2) = 1/3",
      ],
      result: "The phases 1, i and −1 are invisible in this basis, but would show up after a basis change such as a three-level Fourier transform.",
    },
    {
      title: "How many shots to check a probability?",
      setup: "You expect P(1) = 0.5 and want a standard error of 0.01.",
      steps: [
        "Standard error = √(0.25/N) = 0.01",
        "0.25/N = 10⁻⁴, so N = 2,500",
        "For 0.001 you would need 250,000 shots",
      ],
      result: "Precision costs quadratically in shots, which sets the run time of many near-term algorithms.",
    },
    {
      title: "Born rule for a two-qubit state",
      setup: "|ψ⟩ = (|00⟩ + |01⟩ + √2|11⟩)/2. Find all four probabilities and P(first qubit = 1).",
      steps: [
        "Amplitudes: ½, ½, 0, √2/2",
        "P(00) = 0.25, P(01) = 0.25, P(10) = 0, P(11) = 0.5",
        "P(first = 1) = P(10) + P(11) = 0.5",
      ],
      result: "Marginal probabilities come from summing the joint ones, exactly as in classical probability. The quantum part is only in how the joint ones are computed.",
    },
  ],
  practice: [
    { q: "A state has amplitudes 0.5 and 0.5. Is it a valid qubit state?", a: "No. 0.25 + 0.25 = 0.5, not 1. Normalised, it is (|0⟩ + |1⟩)/√2." },
    { q: "Does −|ψ⟩ give different measurement results from |ψ⟩?", a: "No. A global sign is a global phase and every |⟨k|ψ⟩|² is the same." },
    { q: "If P(0) = 0.9, what is ⟨Z⟩?", a: "0.9 − 0.1 = 0.8." },
    { q: "You ran 400 shots and got 0 in 220 of them. Estimate P(0) with an error bar.", a: "0.55 ± √(0.55 × 0.45/400) ≈ 0.55 ± 0.025." },
    { q: "Does the Born rule say what happens to the state after measurement?", a: "No. That is a separate postulate (the state is updated to the measured outcome). The Born rule only gives the probabilities." },
  ],
  tryIt: [
    { label: "Shot count calculator: how many runs for a given precision", href: "/calculators/shot-count-calculator" },
    { label: "Quantum Noise Lab: sampling noise and readout errors", href: "/quantum-noise-lab" },
    { label: "Bloch Sphere: probabilities from the angle θ", href: "/bloch-sphere" },
    { label: "Readout error correction calculator", href: "/calculators/readout-error-correction-calculator" },
    { label: "Dictionary: measurement collapse", href: "/dictionary/measurement-collapse" },
  ],
  sources: [
    { label: "IBM Quantum Learning, Basics of quantum information: Single systems, “Quantum information”", note: "Opened 11 Dec 2026. Defines a qubit as a system whose classical states are 0 and 1, quantum state vectors as unit vectors with complex entries, the Born rule (probability = absolute value squared) for standard basis measurements, unitary operations, and the matrices of X, Y, Z, H, S and T. Shows that H tells |+⟩ and |−⟩ apart.", href: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information" },
    { label: "A. Neumaier, “The Born rule – 100 years ago and today”, arXiv:2502.08545", note: "Opened 11 Dec 2026. Born's two 1926 papers on scattering introduced the probabilistic interpretation, first tied to collision processes rather than to measurement.", href: "https://arxiv.org/abs/2502.08545" },
    { label: "P. Busch, “Quantum states and generalized observables: a simple proof of Gleason's theorem”, arXiv:quant-ph/9909073 (Physical Review Letters 91, 120403, 2003)", note: "Opened 11 Dec 2026. Cites Gleason (J. Math. Mech. 6, 885, 1957): if the Hilbert space dimension is at least 3, all states are density operators and probabilities are tr[ρE]; Busch extends this with generalised observables.", href: "https://arxiv.org/abs/quant-ph/9909073" },
    { label: "U. Sinha, C. Couteau, T. Jennewein, R. Laflamme and G. Weihs, “Ruling out multi-order interference in quantum mechanics”, arXiv:1007.4193", note: "Opened 11 Dec 2026. A three-slit photon experiment bounds third-order interference below 10⁻² of the two-path interference, as the Born rule predicts.", href: "https://arxiv.org/abs/1007.4193" },
    { label: "W. H. Zurek, “Probabilities from entanglement, Born's rule from envariance”, arXiv:quant-ph/0405161 (Physical Review A 71, 052105, 2005)", note: "Opened 11 Dec 2026. Derives the Born rule from a symmetry of entangled states that Zurek calls envariance.", href: "https://arxiv.org/abs/quant-ph/0405161" },
    { label: "QuantumAtlas worked-example check", note: "All probabilities and shot counts on this page were recomputed in NumPy on 8 December 2026." },
  ],
};
