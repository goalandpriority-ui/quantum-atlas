import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const weakMeasurement: DictionaryTerm = {
  slug: "weak-measurement",
  term: "Weak Measurement",
  shortDefinition: "A measurement that extracts only a little information per run and disturbs the state only a little; repeated or continuous weak measurements are used to track qubits in real time, and combined with post-selection they define “weak values”.",
  category: "Core Principles",
  definition: "A weak measurement is a gentle look at a quantum system. An ordinary (strong) measurement gives a definite answer and collapses the state. A weak measurement couples the system only slightly to a meter, so each reading is noisy and only slightly favours one outcome, and the state is nudged rather than collapsed. Many weak measurements in a row add up to a strong one, and watching them one by one shows the state gradually settling on an answer. This is how continuous readout of superconducting qubits works. A separate use, with post-selection, produces “weak values” that can lie far outside an observable's eigenvalue range.",
  technicalDefinition: "A weak measurement of an observable A is an instrument with Kraus operators M_r close to (but not equal to) multiples of the identity, for example M_± = √((1 ± ε)/2) P₀ + √((1 ∓ ε)/2) P₁ for a qubit Z measurement with small strength ε. Each outcome updates the state by ρ → M_r ρ M_r†/p_r with only a small change. A Gaussian-meter model couples H = g A ⊗ p̂_meter and reads the meter position; the readout is A plus Gaussian noise of width σ, with measurement strength set by g/σ. In continuous measurement, the state follows a stochastic master equation. With pre-selection |ψ⟩ and post-selection |φ⟩, the meter shift is set by the weak value A_w = ⟨φ|A|ψ⟩/⟨φ|ψ⟩ (Aharonov, Albert and Vaidman, 1988).",
  analogy: "A strong measurement is like opening a box to see whether a cat is asleep. A weak measurement is like listening at the box through a thick wall: each listen tells you very little, and the cat is hardly disturbed. Listen long enough and you become sure, and by then your listening has, little by little, settled the matter.",
  useCases: [
    "Continuous readout and real-time tracking of superconducting qubits",
    "Feedback control: stabilising a qubit state using a stream of weak results",
    "Studying quantum trajectories and the dynamics of collapse",
    "Weak-value amplification for sensing tiny shifts (with known limits)",
  ],
  relatedTerms: [
    { slug: "measurement-collapse", term: "Measurement Collapse" },
    { slug: "povm", term: "POVM (Positive Operator-Valued Measure)" },
    { slug: "kraus-operators", term: "Kraus Operators" },
    { slug: "quantum-non-demolition-measurement", term: "Quantum Non-Demolition Measurement" },
    { slug: "quantum-zeno-effect", term: "Quantum Zeno Effect" },
    { slug: "readout-error", term: "Readout Error" },
  ],
  misconceptions: [
    "A weak measurement does not get information for free. Less information per run means less disturbance, but the trade-off is strict: to learn the answer fully, you disturb the state fully.",
    "A weak value outside the eigenvalue range is not an impossible measurement result. It is a shift of the meter's average, conditioned on a rare post-selection, and each individual meter reading remains noisy.",
    "Weak-value amplification does not beat fundamental noise limits. Discarding most runs in post-selection costs at least as much information as the amplification gains, in the ideal case.",
  ],
  comparison: [
    "Weak versus strong measurement: a strong measurement maps outcomes to orthogonal meter states and collapses the system in one step; a weak one maps them to overlapping meter states and changes the system only slightly.",
    "Weak measurement versus noisy readout: noisy readout collapses the state but reports the result unreliably; a weak measurement may report reliably what it learned, but it learns little and leaves the superposition mostly intact.",
    "Weak measurement versus QND measurement: QND is about not disturbing the measured observable on repetition; weakness is about how much information a single run takes. A measurement can be both, as in dispersive qubit readout.",
    "Weak value versus expectation value: the expectation value ⟨ψ|A|ψ⟩ uses no post-selection and always lies within the eigenvalue range; the weak value uses post-selection and can be anywhere, even complex.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Idea", value: "Small information gain, small disturbance per run" },
    { label: "Kraus form", value: "M_r close to a multiple of I" },
    { label: "Weak value", value: "A_w = ⟨φ|A|ψ⟩/⟨φ|ψ⟩" },
    { label: "Where used", value: "Continuous qubit readout, feedback, sensing" },
  ],
  article: [
    {
      h: "How a weak measurement nudges a state",
      p: [
        "Take a qubit Z measurement with two outcomes and Kraus operators M₀ = diag(√0.6, √0.4) and M₁ = diag(√0.4, √0.6). For |+⟩, each outcome is equally likely, but after outcome 0 the state tilts slightly towards |0⟩: its amplitudes become proportional to (√0.6, √0.4). It is still a pure superposition, not a collapsed basis state. A string of results moves the state like a random walk on the Bloch sphere, and the walk ends at the poles: given enough weak measurements, the qubit always ends up in |0⟩ or |1⟩, with the Born-rule probabilities.",
        "The probability of ending at |0⟩ is exactly |α|², the same as for a single strong measurement. Weak measurement does not change the statistics of the final answer; it reveals the process of getting there, one small step at a time.",
      ],
      formula: [
        "M_r†M_r summed over r = I",
        "ρ → M_r ρ M_r† / Tr(M_r ρ M_r†)",
        "weak value:  A_w = ⟨φ|A|ψ⟩ / ⟨φ|ψ⟩",
        "meter shift (weak limit):  δx ≈ g Re(A_w)",
      ],
    },
    {
      h: "Continuous readout of superconducting qubits",
      p: [
        "Dispersive readout of a transmon sends microwaves through a resonator whose frequency depends slightly on the qubit state. The outgoing signal is amplified and recorded continuously. Over a few hundred nanoseconds, the integrated signal separates into two clusters, one per qubit state. Viewed over short windows, each slice of the signal is a weak measurement. Experiments in 2012 and 2013 used near-quantum-limited amplifiers to stabilise a qubit's Rabi oscillations by feedback (Vijay et al.) and to track individual quantum trajectories of a qubit as it was gradually measured (Murch et al.).",
      ],
    },
    {
      h: "Weak values and their controversy",
      p: [
        "Weak values arise when a weak measurement is followed by a strong post-selection, and only runs with the chosen final outcome are kept. If the initial and final states are nearly orthogonal, the denominator ⟨φ|ψ⟩ is small and the weak value can be very large. Aharonov, Albert and Vaidman's 1988 paper was titled to emphasise that a spin-½ measurement could give 100. Since then, weak values have been used to amplify small optical beam deflections and to discuss paradoxes such as Hardy's. Their interpretation remains debated: some see them as revealing properties between preparation and post-selection; others see them as a consequence of conditioning on rare events.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Ten weak measurements on |+⟩",
      setup: "Apply the weak Z measurement M₀ = diag(√0.6, √0.4), M₁ = diag(√0.4, √0.6) ten times to |+⟩. The record shows 8 zeros and 2 ones.",
      steps: [
        "Each 0 multiplies the |0⟩ amplitude by √0.6 and the |1⟩ amplitude by √0.4; each 1 does the opposite",
        "Ratio of probabilities after the record: (0.6/0.4)^(8 − 2) = 1.5⁶ = 11.39",
        "P(0) = 11.39/(1 + 11.39) = 0.919",
        "The state is still a pure superposition, about 0.959|0⟩ + 0.284|1⟩",
      ],
      result: "Only the difference between the counts matters. After ten gentle looks the qubit is 92% of the way to |0⟩, but a run of ones could still pull it back.",
    },
    {
      title: "How much coherence survives one weak measurement?",
      setup: "Apply the same weak measurement once to |+⟩ without recording the outcome.",
      steps: [
        "ρ′ = M₀ρM₀† + M₁ρM₁†",
        "Off-diagonal entry: ½(√0.24 + √0.24) = 0.4899, compared with 0.5 before",
        "Coherence retained: 0.98",
      ],
      result: "Each weak measurement costs only 2% of the coherence here. A strong measurement in the Z basis would remove all of it. Information gained and coherence lost always go together.",
    },
    {
      title: "A weak value of 11",
      setup: "Pre-select |ψ⟩ = |+⟩ and post-select |φ⟩ = cos 40°|0⟩ − sin 40°|1⟩. Find the weak value of Z and the post-selection probability.",
      steps: [
        "⟨φ|Z|ψ⟩ = (cos 40° + sin 40°)/√2",
        "⟨φ|ψ⟩ = (cos 40° − sin 40°)/√2",
        "Z_w = (0.766 + 0.643)/(0.766 − 0.643) = 11.43",
        "Post-selection succeeds with probability |⟨φ|ψ⟩|² = 0.0076",
      ],
      result: "Z has eigenvalues ±1, yet the weak value is 11.4. The price is that only about 0.76% of runs survive post-selection, which is why weak-value amplification does not beat noise limits.",
    },
  ],
  practice: [
    { q: "Can repeated weak measurements end with a qubit in a superposition forever?", a: "No. With enough of them the state is driven to an eigenstate, with Born-rule probabilities." },
    { q: "What happens to the weak value as ⟨φ|ψ⟩ → 0?", a: "It grows without bound, while the post-selection probability goes to zero." },
    { q: "Is M = I a weak measurement?", a: "It is the limit of zero strength: no information and no disturbance." },
    { q: "Give one hardware use of weak measurement.", a: "Continuous dispersive readout and feedback on superconducting qubits." },
    { q: "What is the weak value of Z when |φ⟩ = |ψ⟩?", a: "The ordinary expectation value ⟨ψ|Z|ψ⟩." },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Lesson: Schrödinger's cat and measurement", href: "/learn/schrodingers-cat-and-measurement" },
    { label: "Dictionary: measurement collapse", href: "/dictionary/measurement-collapse" },
    { label: "Dictionary: POVM", href: "/dictionary/povm" },
  ],
  sources: [
    { label: "K. W. Murch, S. J. Weber, C. Macklin and I. Siddiqi, “Observing single quantum trajectories of a superconducting quantum bit”, arXiv:1305.7270 (Nature, DOI 10.1038/nature12539)", note: "Opened 13 Dec 2026. Weak monitoring of a cavity with a near-quantum-limited parametric amplifier tracks a superconducting qubit's individual quantum trajectory, checked by tomography.", href: "https://arxiv.org/abs/1305.7270" },
    { label: "R. Vijay, C. Macklin, D. H. Slichter et al., “Quantum feedback control of a superconducting qubit: Persistent Rabi oscillations”, arXiv:1205.5591 (Nature, DOI 10.1038/nature11505)", note: "Opened 13 Dec 2026. The output of weak measurement through a near-noiseless amplifier is fed back to keep the phase of a qubit's Rabi oscillations stable indefinitely.", href: "https://arxiv.org/abs/1205.5591" },
    { label: "J. Dressel, M. Malik, F. M. Miatto, A. N. Jordan and R. W. Boyd, “Colloquium: Understanding quantum weak values: basics and applications”, arXiv:1305.7154 (Reviews of Modern Physics, DOI 10.1103/RevModPhys.86.307)", note: "Opened 13 Dec 2026. Introduces weak values through measurable quantities and covers their uses in amplifying small signals and in direct state determination.", href: "https://arxiv.org/abs/1305.7154" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
