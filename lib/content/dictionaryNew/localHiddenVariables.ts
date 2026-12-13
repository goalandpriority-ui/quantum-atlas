import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const localHiddenVariables: DictionaryTerm = {
  slug: "local-hidden-variables",
  term: "Local Hidden Variables",
  shortDefinition: "Theories in which measurement outcomes are fixed in advance by shared information (the hidden variables) and each outcome depends only on local settings; Bell's theorem shows they cannot reproduce all quantum predictions, and experiments rule them out.",
  category: "Core Principles",
  definition: "A local hidden-variable theory tries to explain quantum correlations the ordinary way. When two particles are created together, they carry some shared instructions, the hidden variables. Later, each particle's measurement result is decided by those instructions and by the setting of its own detector only, never by the setting of the faraway detector. Many correlations can be explained like this. Bell proved in 1964 that the correlations of entangled quantum states, measured with suitably chosen settings, cannot: they violate inequalities that every local hidden-variable theory must obey. Experiments since the 1970s, and loophole-free tests in 2015, agree with quantum mechanics and violate the inequalities.",
  technicalDefinition: "A local hidden-variable (LHV) model for a bipartite experiment with settings x, y and outcomes a, b specifies a probability distribution ρ(λ) over hidden variables and local response functions, so that P(a, b | x, y) = ∫ dλ ρ(λ) P_A(a | x, λ) P_B(b | y, λ). Without loss of generality the responses can be taken deterministic, so the set of LHV correlations is the convex hull of finitely many deterministic strategies (the local polytope). Bell inequalities are its facets. For CHSH, with ±1 outcomes, S = E(0,0) + E(0,1) + E(1,0) − E(1,1) satisfies |S| ≤ 2 for LHV models, while quantum mechanics reaches 2√2 (Tsirelson's bound). Assumptions: locality (outcome independence and parameter independence), measurement independence (settings uncorrelated with λ) and fair sampling or full detection.",
  analogy: "LHV theories treat entangled particles like twins given matching instruction cards at birth: “if asked question A, say yes; if asked B, say no…”. Each twin answers from its own card, whatever its sibling is asked. Bell's theorem is a quiz design for which no set of instruction cards, however clever, can produce the answers quantum twins actually give.",
  useCases: [
    "Defining what Bell tests rule out",
    "Benchmarking device-independent protocols: certified randomness and QKD require beating every LHV model",
    "Understanding loopholes in experiments",
    "Teaching the difference between classical and quantum correlations",
  ],
  relatedTerms: [
    { slug: "bell-inequality", term: "Bell Inequality" },
    { slug: "epr-paradox", term: "EPR Paradox" },
    { slug: "quantum-nonlocality", term: "Quantum Nonlocality" },
    { slug: "quantum-contextuality", term: "Quantum Contextuality" },
    { slug: "entanglement", term: "Entanglement" },
    { slug: "quantum-random-number-generator", term: "Quantum Random Number Generator" },
  ],
  misconceptions: [
    "Bell's theorem does not rule out all hidden variables. Non-local theories such as Bohmian mechanics reproduce quantum predictions; only local ones are excluded.",
    "Some entangled states do have LHV models. Werner states with enough noise are entangled yet admit local models for all projective measurements, so entanglement and Bell nonlocality are not the same.",
    "Superdeterminism is not ruled out by experiment. It denies measurement independence, an assumption Bell tests rely on; most physicists consider it implausible, but it is a logical loophole rather than a refuted model.",
  ],
  comparison: [
    "Local versus non-local hidden variables: local ones let each outcome depend only on its own setting; non-local ones allow dependence on distant settings and can reproduce quantum mechanics.",
    "Local hidden variables versus non-contextual hidden variables: locality is a special kind of non-contextuality, justified by space-like separation. Kochen–Specker excludes the broader non-contextual class without needing two parties.",
    "Deterministic versus stochastic LHV: allowing randomness in each local response does not help, because any stochastic local model is a mixture of deterministic ones.",
    "LHV bound versus quantum bound versus no-signalling bound: for CHSH these are 2, 2√2 ≈ 2.83 and 4.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Factorisation", value: "P(a,b|x,y) = ∫ ρ(λ) P(a|x,λ) P(b|y,λ) dλ" },
    { label: "CHSH bound", value: "|S| ≤ 2" },
    { label: "Deterministic strategies (CHSH)", value: "2⁴ = 16" },
    { label: "Loophole-free refutation", value: "2015 (Delft, Vienna, Boulder)" },
  ],
  article: [
    {
      h: "What the hidden variables can and cannot do",
      p: [
        "An LHV model can reproduce perfect correlation along any single axis: give both particles a shared random direction and let each answer according to it. It can even reproduce the singlet's perfect anticorrelation along every axis, by letting the hidden variable be a random direction λ and having each side answer with the sign of its setting's projection on λ (with opposite signs). What it cannot reproduce is how the correlation varies with the angle between settings. The model above gives E(θ) = −1 + 2θ/π, a straight line, while quantum mechanics gives −cos θ, a curve that is stronger at intermediate angles. At 45° the two predictions are −0.5 and −0.707. CHSH is designed to add up exactly those intermediate-angle correlations.",
        "Because each party's response is local, any LHV model is a mixture of deterministic strategies. For CHSH with two settings and two outcomes per side, each side has 4 deterministic strategies, giving 16 combinations. Checking all of them shows that the largest possible |S| is 2. No mixture can exceed the largest member, so 2 is the bound.",
      ],
      formula: [
        "P(a, b | x, y) = ∫ dλ ρ(λ) P_A(a | x, λ) P_B(b | y, λ)",
        "S = E(0,0) + E(0,1) + E(1,0) − E(1,1)",
        "LHV: |S| ≤ 2,   quantum: |S| ≤ 2√2,   no-signalling: |S| ≤ 4",
        "deterministic:  a₀b₀ + a₀b₁ + a₁b₀ − a₁b₁ = a₀(b₀ + b₁) + a₁(b₀ − b₁) ∈ {±2}",
      ],
    },
    {
      h: "Loopholes and how they were closed",
      p: [
        "Real experiments add assumptions. If detectors miss many particles, an LHV model can arrange for the “inconvenient” particles to go undetected (detection loophole). If the settings are chosen early enough for a signal to travel between the stations, a local model can use that signal (locality loophole). If the settings are correlated with the hidden variables, everything breaks (freedom-of-choice loophole). In 2015, groups in Delft (electron spins in diamond), Vienna and Boulder (entangled photons) reported Bell violations with detection and locality loopholes closed at the same time (Hensen et al.; Giustina et al.; Shalm et al.). Later experiments used cosmic sources and human choices to push the freedom-of-choice assumption further back in time.",
        "Closing the detection loophole for maximally entangled states with the CH/Eberhard approach needs overall efficiency above 2(√2 − 1) ≈ 82.8%, and Eberhard showed that this efficiency requirement is tied to the background level, so both must be controlled together.",
      ],
    },
    {
      h: "Bounds for common Bell expressions",
      table: {
        head: ["Expression", "LHV bound", "Quantum maximum", "No-signalling maximum"],
        rows: [
          ["CHSH S", "2", "2√2 ≈ 2.828", "4"],
          ["CHSH game win probability", "0.75", "cos²(π/8) ≈ 0.854", "1"],
          ["Mermin (3 qubits)", "2", "4", "4"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Enumerating all deterministic strategies for CHSH",
      setup: "Each side outputs ±1 for each of its two settings: a₀, a₁, b₀, b₁. Compute S = a₀b₀ + a₀b₁ + a₁b₀ − a₁b₁ for all 16 combinations.",
      steps: [
        "Rewrite: S = a₀(b₀ + b₁) + a₁(b₀ − b₁)",
        "One of (b₀ + b₁) and (b₀ − b₁) is ±2 and the other is 0",
        "So |S| = 2 for every strategy (checked by listing all 16)",
      ],
      result: "Every deterministic local strategy reaches exactly |S| = 2 and none exceed it. Shared randomness only mixes strategies, so it cannot beat 2 either. This is the whole proof of the CHSH inequality.",
    },
    {
      title: "A local model that almost works",
      setup: "Hidden variable: a random direction λ in the plane. Alice outputs sign(cos(α − λ)); Bob outputs −sign(cos(β − λ)). Compare its correlation with the singlet's.",
      steps: [
        "Same axis: always opposite, E = −1, matching the singlet",
        "Angle θ between axes: the outputs differ except when λ falls in a wedge of width 2θ out of 2π, giving E(θ) = −1 + 2θ/π",
        "At θ = 45°: model −0.5, quantum −cos 45° = −0.707",
        "CHSH with angles 0°, 90° (Alice) and 45°, −45° (Bob): model |S| = 2.00, quantum 2√2 = 2.83 (a million-sample simulation of the model gives 2.00)",
      ],
      result: "The model gets the perfect correlations right and fails only at intermediate angles, by exactly the amount the CHSH inequality is designed to catch.",
    },
    {
      title: "Detection efficiency threshold",
      setup: "For a maximally entangled pair, find the minimum detection efficiency needed to close the detection loophole with the CH/Eberhard inequality.",
      steps: [
        "Threshold: η > 2/(1 + √2) = 2(√2 − 1)",
        "Numerically: 0.8284",
        "Eberhard (1993): counters need not exceed this 82.8% if the signal-to-noise ratio is very high",
      ],
      result: "Photon experiments needed superconducting detectors with efficiencies above about 90% to close this loophole, which became available only in the 2010s.",
    },
  ],
  practice: [
    { q: "What is the LHV bound for CHSH?", a: "2." },
    { q: "Does Bell's theorem rule out Bohmian mechanics?", a: "No. It is non-local." },
    { q: "How many deterministic strategies does one CHSH party have?", a: "4: two outputs for each of two settings." },
    { q: "Can an entangled state admit an LHV model?", a: "Yes, for example sufficiently noisy Werner states." },
    { q: "Which assumption does superdeterminism deny?", a: "Measurement independence (free choice of settings)." },
  ],
  tryIt: [
    { label: "Bell Inequality Lab", href: "/bell-inequality-lab" },
    { label: "Quantum Game Theory Lab", href: "/quantum-game-theory-lab" },
    { label: "Quantum Random Number Lab", href: "/quantum-random-number-lab" },
    { label: "Dictionary: Bell inequality", href: "/dictionary/bell-inequality" },
    { label: "Lesson: quantum interpretations", href: "/learn/quantum-interpretations" },
  ],
  sources: [
    { label: "J. F. Clauser, M. A. Horne, A. Shimony and R. A. Holt, “Proposed experiment to test local hidden-variable theories”, Physical Review Letters 23, 880 (1969)", note: "Opened 13 Dec 2026. Abstract page: generalises Bell's theorem to experiments that can be carried out, proposing a photon-polarisation test.", href: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.23.880" },
    { label: "B. Hensen et al., “Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km”, arXiv:1508.05949 (Nature 526, 2015)", note: "Opened 11 Dec 2026. Closes the detection and locality loopholes, with the two laboratories on the Delft University of Technology campus 1,280 m apart, and measures S = 2.42 ± 0.20 against the local bound S ≤ 2.", href: "https://arxiv.org/abs/1508.05949" },
    { label: "M. Giustina et al., “Significant-loophole-free test of Bell's theorem with entangled photons”, arXiv:1511.03190 (Physical Review Letters 115, 250401, 2015)", note: "Opened 11 Dec 2026. A Bell test that closes the most significant loopholes at the same time; the setup was in a sub-basement of the Hofburg in Vienna.", href: "https://arxiv.org/abs/1511.03190" },
    { label: "L. K. Shalm et al., “A strong loophole-free test of local realism”, arXiv:1511.03189 (Physical Review Letters 115, 250402, 2015)", note: "Opened 11 Dec 2026. All relevant events are spacelike separated (locality loophole) and high-efficiency detectors remove the need for fair sampling (detection loophole); the lead affiliation is NIST in Boulder, Colorado.", href: "https://arxiv.org/abs/1511.03189" },
    { label: "P. H. Eberhard, “Background level and counter efficiencies required for a loophole-free Einstein–Podolsky–Rosen experiment”, Physical Review A 47, R747 (1993)", note: "Opened 13 Dec 2026. Abstract page: background level and counter efficiency requirements are linked; counters need not exceed 82.8% efficiency if the signal-to-noise ratio is very high.", href: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.47.R747" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
