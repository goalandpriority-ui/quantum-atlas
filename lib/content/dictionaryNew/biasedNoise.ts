import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const biasedNoise: DictionaryTerm = {
  slug: "biased-noise",
  term: "Biased Noise",
  shortDefinition: "Noise in which one type of Pauli error, usually phase flips (Z), is much more likely than the others; codes and gates tailored to the bias can reach higher thresholds with fewer qubits.",
  category: "Error Correction",
  definition: "Standard error-correcting codes are designed for a worst case in which bit flips, phase flips and their combination are all equally likely. Real qubits are rarely like that. In many systems, losing phase coherence is much easier than flipping the bit, so Z errors dominate. If one error type is rare, a code does not need to spend as much effort on it. In the extreme, a simple repetition code against phase flips can do the work of a full two-dimensional code. Some qubits, such as stabilised cat qubits, are designed so that bit flips are exponentially suppressed, deliberately creating a large bias. The catch is that the bias must survive the gates. An ordinary CNOT between two-level qubits can turn a phase flip into a bit flip partway through the gate, destroying the bias it was supposed to exploit. This is why bias-preserving gates are an active topic.",
  technicalDefinition: "For a Pauli channel with probabilities p_X, p_Y, p_Z, the bias is commonly defined as η = p_Z / (p_X + p_Y); depolarising noise has η = 1/2, and pure dephasing has η = ∞. Under amplitude and phase damping, the Pauli-twirled probabilities for an idle of length t are p_X = p_Y = (1 − e^{−t/T₁})/4 and p_Z = (1 − e^{−t/T₂})/2 − p_X. Codes tailored to bias include repetition codes for large η, rectangular or asymmetric surface codes, and the XZZX surface code, whose threshold Bonilla Ataides et al. show matches the hashing bound for every single-qubit Pauli noise channel. Aliferis and Preskill showed that a fault-tolerant scheme built from preparations, measurements and biased CPHASE gates can improve a rigorous threshold lower bound by a factor of five when dephasing dominates by four orders of magnitude. Puri et al. showed that a bias-preserving CNOT is not possible in strictly two-level systems, but can be built with stabilised cat qubits.",
  analogy: "A city where almost all crime is bicycle theft. Spreading police evenly across every kind of crime wastes effort; putting most officers on bicycle theft, with a few on everything else, protects people better for the same budget.",
  useCases: [
    "Cat-qubit architectures with repetition codes",
    "Tailored surface codes such as the XZZX code",
    "Raising thresholds and reducing overhead when dephasing dominates",
    "Designing bias-preserving gates",
  ],
  relatedTerms: [
    { slug: "cat-qubit", term: "Cat Qubit" },
    { slug: "repetition-code", term: "Repetition Code" },
    { slug: "dephasing", term: "Dephasing" },
    { slug: "pauli-errors", term: "Pauli Errors" },
    { slug: "erasure-conversion", term: "Erasure Conversion" },
    { slug: "surface-code", term: "Surface Code" },
  ],
  misconceptions: [
    "Biased noise is not always Z-dominated. Qubits limited by energy relaxation (T₂ close to 2T₁) have more X and Y errors than Z errors.",
    "A biased idle qubit does not mean a biased computer. Gates that do not commute with Z can convert phase flips into bit flips.",
    "Infinite bias is not needed. Tailored codes improve thresholds already at moderate bias, though the gain grows with η.",
    "A repetition code alone is not enough unless the rare errors are truly negligible. Every remaining bit flip goes uncorrected.",
  ],
  comparison: [
    "Biased versus depolarising noise: depolarising has η = 1/2; biased noise has η ≫ 1 (or ≪ 1).",
    "Biased noise versus erasures: bias restricts the error type; erasures reveal the error location.",
    "XZZX versus CSS surface code: same qubit layout, but XZZX checks mix X and Z on each plaquette, which is what lets the code be tuned to biased noise.",
    "Bias-preserving CNOT versus ordinary CNOT: a bias-preserving CNOT only produces Z-type errors on the dominant channel; an ordinary two-level CNOT can turn Z into X or Y.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Bias", value: "η = p_Z / (p_X + p_Y)" },
    { label: "Depolarising noise", value: "η = 1/2" },
    { label: "Rigorous threshold gain (Aliferis–Preskill)", value: "×5 at four orders of magnitude bias" },
    { label: "Bias-preserving CNOT", value: "Impossible with strictly two-level qubits (Puri et al.)" },
  ],
  article: [
    {
      h: "Where bias comes from and where it goes",
      p: [
        "Bias is a property of the physical noise. Dephasing, from fluctuating fields that shift the qubit frequency, produces Z errors. Energy relaxation produces a mix of X and Y after Pauli twirling. Which one wins depends on T₁ and T₂: when pure dephasing is fast (T₂ ≪ 2T₁), Z errors dominate; when the qubit is relaxation-limited (T₂ ≈ 2T₁), the noise is biased towards X and Y. Cat qubits, built from superpositions of coherent states in an oscillator, are engineered to make bit flips exponentially rare in the size of the cat, while phase flips grow only linearly.",
        "Bias is easily destroyed by gates. A CNOT is generated by an interaction that does not commute with Z on the target. If a Z error strikes the target halfway through, the rest of the gate rotates it into a combination that includes Y, a bit flip. Puri et al. showed that this is unavoidable for strictly two-level systems; they designed a CNOT for stabilised cat qubits in which phase flips stay phase flips and bit flips remain exponentially suppressed.",
      ],
      formula: [
        "η = p_Z / (p_X + p_Y)",
        "p_X = p_Y = (1 − e^{−t/T₁})/4,  p_Z = (1 − e^{−t/T₂})/2 − p_X",
        "Depolarising: p_X = p_Y = p_Z = p/3 ⇒ η = 1/2",
      ],
    },
    {
      h: "Splitting a 1% error rate at different biases",
      table: {
        head: ["Bias η", "p_Z", "p_X = p_Y"],
        rows: [
          ["1/2 (depolarising)", "0.33%", "0.33%"],
          ["10", "0.91%", "4.5 × 10⁻⁴"],
          ["100", "0.99%", "5.0 × 10⁻⁵"],
          ["1,000", "0.999%", "5.0 × 10⁻⁶"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "How biased are ordinary qubits?",
      setup: "Compute the Pauli-twirled error probabilities and η for a 1 µs idle with (T₁, T₂) = (100 µs, 50 µs), (100 µs, 200 µs) and (1 ms, 20 µs).",
      steps: [
        "(100, 50): p_X = p_Y = 2.5 × 10⁻³, p_Z = 7.4 × 10⁻³, η = 1.5",
        "(100, 200): p_X = p_Y = 2.5 × 10⁻³, p_Z = 6 × 10⁻⁶, η ≈ 0.001 (relaxation-limited)",
        "(1 ms, 20 µs): p_X = p_Y = 2.5 × 10⁻⁴, p_Z = 2.4 × 10⁻², η = 48",
      ],
      result: "Typical transmon parameters give only a mild bias, sometimes in the opposite direction. Large Z bias needs a qubit with very long T₁ and comparatively short T₂, or an engineered encoding such as a cat qubit.",
    },
    {
      title: "Can a repetition code do the whole job?",
      setup: "A phase-flip repetition code of length d corrects Z errors by majority vote but cannot correct any X or Y error. With total error 1% per qubit, compare phase-flip failure with the chance of any X or Y error, for d = 7 and 11.",
      steps: [
        "Phase-flip failure barely depends on η here: about 3.4 × 10⁻⁷ at d = 7 and 4.4 × 10⁻¹⁰ at d = 11",
        "Any X/Y error on 11 qubits: 1.1 × 10⁻³ at η = 100, 1.1 × 10⁻⁴ at η = 1,000, 1.1 × 10⁻⁵ at η = 10⁴",
        "Even at η = 10⁴, unprotected bit flips exceed phase-flip failures by about 25,000 times",
      ],
      result: "A plain repetition code needs the rare errors to be suppressed far beyond ordinary bias, which is exactly what cat qubits aim for, with bit-flip rates falling exponentially in cat size. At moderate bias, a two-dimensional tailored code such as XZZX is the better choice.",
    },
    {
      title: "A phase flip in the middle of a CNOT",
      setup: "Write CNOT = exp(−i π/4 (I − Z_c)(I − X_t)) as a continuous rotation. A Z error hits the target halfway (and a quarter of the way) through. Decompose the resulting error, moved to the end of the gate, into Paulis.",
      steps: [
        "Halfway: IZ, ZZ, IY and ZY each with weight 25%",
        "So 50% of the time the target ends up with Y, which includes a bit flip",
        "A quarter of the way: ZZ 72.9%, IY 12.5%, ZY 12.5%, IZ 2.1%, so 25% include a bit flip",
      ],
      result: "Even a pure-dephasing qubit picks up bit flips through an ordinary CNOT, so the bias seen by the code is far lower than the bias of the idle qubit. This is the effect bias-preserving gates are designed to remove.",
    },
    {
      title: "What bias is worth in thresholds",
      setup: "Aliferis and Preskill analysed a scheme with biased CPHASE gates; Bonilla Ataides et al. analysed the XZZX surface code. Summarise what each reports.",
      steps: [
        "Aliferis–Preskill: when dephasing dominates all other noise in the CPHASE gates by four orders of magnitude, their rigorous lower bound on the threshold is five times higher than for unbiased noise",
        "Bonilla Ataides et al.: the XZZX code's threshold matches the hashing bound for every single-qubit Pauli channel, and their numerics suggest it can exceed it for a relevant range of noise",
        "Puri et al.: bias-preserving CX gates between cat qubits with mean photon number below 10 improve a rigorous threshold bound by a factor of two and cut logical Clifford overhead by a factor of five in their concatenated scheme",
      ],
      result: "Different analyses measure different things (rigorous bounds, numerical thresholds, overheads), but all point the same way: when hardware has a strong, preserved bias, tailored codes need fewer qubits.",
    },
  ],
  practice: [
    { q: "Bias of depolarising noise?", a: "η = 1/2." },
    { q: "p_X for η = 100 and total error 1%?", a: "About 5 × 10⁻⁵ (p_X = p_Y)." },
    { q: "Which way is a relaxation-limited qubit biased?", a: "Towards X and Y, with η ≪ 1/2." },
    { q: "Why can an ordinary CNOT destroy bias?", a: "Its generator does not commute with Z on the target, so mid-gate Z errors are rotated into Y." },
    { q: "Which qubits are designed to have exponentially suppressed bit flips?", a: "Stabilised cat qubits." },
    { q: "What is special about the XZZX code's threshold?", a: "It matches the hashing bound for every single-qubit Pauli channel." },
  ],
  tryIt: [
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: cat qubit", href: "/dictionary/cat-qubit" },
  ],
  sources: [
    { label: "P. Aliferis and J. Preskill, “Fault-tolerant quantum computation against biased noise”, Phys. Rev. A 78, 052331 (2008)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/0710.1301" },
    { label: "J. P. Bonilla Ataides, D. K. Tuckett, S. D. Bartlett, S. T. Flammia and B. J. Brown, “The XZZX surface code”, Nat. Commun. 12, 2172 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2009.07851" },
    { label: "S. Puri et al., “Bias-preserving gates with stabilized cat qubits”, Science Advances, DOI 10.1126/sciadv.aay5901", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/1905.00450" },
    { label: "QuantumAtlas worked-example check", note: "Twirled error rates, repetition-code failures and the mid-gate error decomposition computed in NumPy on 9 December 2026." },
  ],
};
