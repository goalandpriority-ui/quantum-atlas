import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const bellInequality: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "The question Bell answered",
      p: [
        "In 1935 Einstein, Podolsky and Rosen argued that quantum mechanics might be incomplete: perhaps entangled particles carry hidden instructions, fixed when they are created, that decide every measurement result. In 1964 John Bell showed that this idea can be tested. Any theory in which results are set by such local instructions (local hidden variables) must satisfy certain limits on correlations between distant measurements. Quantum mechanics predicts correlations that break those limits.",
        "A Bell inequality is one such limit. Experiments since the 1970s have found the quantum prediction and violated the inequalities. The 2022 Nobel Prize in Physics went to Alain Aspect, John Clauser and Anton Zeilinger for this experimental work.",
      ],
    },
    {
      h: "The CHSH inequality",
      p: [
        "The version used in almost all experiments is due to Clauser, Horne, Shimony and Holt (1969). Alice chooses between two measurement settings, a or a′; Bob chooses b or b′. Each measurement gives ±1. From many runs they estimate the correlations E(x, y), the average product of their results, and combine them into S. If every result were fixed in advance by local instructions, |S| could never exceed 2. Quantum mechanics allows up to 2√2 ≈ 2.83 (Tsirelson's bound).",
      ],
      formula: [
        "S = E(a, b) + E(a, b′) + E(a′, b) − E(a′, b′)",
        "local hidden variables:  |S| ≤ 2",
        "quantum mechanics:  |S| ≤ 2√2 ≈ 2.828",
      ],
    },
    {
      h: "Why the classical limit is 2",
      p: [
        "Suppose each particle pair carries fixed answers A, A′ for Alice's two settings and B, B′ for Bob's, each ±1. Then S for that pair is A(B + B′) + A′(B − B′). Either B = B′, so the second bracket is 0 and the first is ±2, or B = −B′, so the first is 0 and the second is ±2. Every pair contributes ±2, and the average over many pairs cannot exceed 2 in magnitude. All 16 combinations of answers can be checked by hand.",
      ],
    },
    {
      h: "Loopholes and how they were closed",
      list: [
        "Locality loophole: if Bob's setting could influence Alice's result through a signal slower than light, the test is not fair. Fix: choose settings randomly and fast, and place detectors far enough apart that no signal could arrive in time.",
        "Detection loophole: if many particles are lost, the detected subset could be biased. Fix: high-efficiency detectors. With maximally entangled pairs and the CHSH test, efficiency must exceed about 82.8%.",
        "Freedom of choice: the setting choices must not be correlated with the hidden variables. Experiments have used random number generators, human choices and light from distant stars to make this as implausible as possible.",
      ],
    },
    {
      h: "Loophole-free tests",
      p: [
        "In 2015 three experiments (in Delft, Vienna and at NIST in Boulder) closed the locality and detection loopholes at the same time, each reporting a statistically significant violation.",
      ],
    },
    {
      h: "Uses beyond philosophy",
      list: [
        "Device-independent key distribution: a CHSH violation certifies that the key is private even if the devices are untrusted.",
        "Certified randomness: a violation guarantees that the outcomes could not have been predetermined.",
        "Benchmarking: the measured S is a quick check of entanglement quality between two qubits or two network nodes.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Reaching 2√2",
      setup: "Shared state (|00⟩ + |11⟩)/√2, measurements in the x–z plane, so E = cos(θ_A − θ_B). Use a = 0°, a′ = 90°, b = 45°, b′ = −45°.",
      steps: [
        "E(a, b) = cos(−45°) = 0.707",
        "E(a, b′) = cos(45°) = 0.707",
        "E(a′, b) = cos(45°) = 0.707",
        "E(a′, b′) = cos(135°) = −0.707",
        "S = 0.707 + 0.707 + 0.707 + 0.707 = 2.828",
      ],
      result: "S = 2√2, the largest value quantum mechanics allows.",
    },
    {
      title: "How many runs are needed to be confident?",
      setup: "Each correlation is estimated from N = 1,000 runs. Estimate the uncertainty in S and how far 2.828 is above 2.",
      steps: [
        "Each E has standard deviation √((1 − E²)/N) = √(0.5/1000) ≈ 0.022",
        "Four independent estimates: SD(S) = √(4 × 0.5/1000) ≈ 0.045",
        "(2.828 − 2)/0.045 ≈ 18.5 standard deviations",
      ],
      result: "A few thousand runs give an overwhelming violation with a clean source. Real experiments need more, because noise lowers S toward 2.",
    },
    {
      title: "Noise wipes out the violation",
      setup: "With a Werner state of visibility p, S = 2√2·p. Find the smallest p that still violates CHSH.",
      steps: [
        "2√2·p > 2",
        "p > 1/√2 ≈ 0.707",
      ],
      result: "A pair with p = 0.7 is entangled but gives S ≈ 1.98, no violation.",
    },
  ],
  practice: [
    { q: "What is the largest |S| any local hidden-variable model can give?", a: "2." },
    { q: "Can a Bell violation be used to send a message faster than light?", a: "No. Each side's own results are random; the correlation only shows when the records are compared." },
    { q: "A test gives S = 2.4 ± 0.1. Is that a violation?", a: "Yes, by 4 standard deviations, assuming the loopholes are addressed." },
    { q: "Why do product states never violate CHSH?", a: "Their correlations can be reproduced by each particle carrying local instructions, so |S| ≤ 2." },
    { q: "Which three groups reported loophole-free violations in 2015?", a: "Delft (Hensen et al.), Vienna (Giustina et al.) and NIST Boulder (Shalm et al.)." },
  ],
  tryIt: [
    { label: "Bell Inequality Lab: choose angles and watch S change", href: "/bell-inequality-lab" },
    { label: "CHSH Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
    { label: "E91 Key Distribution Lab: CHSH as a security check", href: "/e91-qkd-lab" },
    { label: "Dictionary: Bell state", href: "/dictionary/bell-state" },
    { label: "Dictionary: entanglement", href: "/dictionary/entanglement" },
  ],
  sources: [
    { label: "J. S. Bell, “On the Einstein Podolsky Rosen paradox,” Physics 1, 195 (1964)", note: "Cited from memory." },
    { label: "J. F. Clauser, M. A. Horne, A. Shimony and R. A. Holt, “Proposed experiment to test local hidden-variable theories,” Physical Review Letters 23 (1969)", note: "The CHSH inequality. Cited from memory." },
    { label: "B. S. Cirel'son (Tsirelson), “Quantum generalizations of Bell's inequality” (1980)", note: "The 2√2 bound. Cited from memory." },
    { label: "B. Hensen et al., Nature 526 (2015); M. Giustina et al. and L. K. Shalm et al., Physical Review Letters 115 (2015)", note: "Loophole-free tests. Cited from memory." },
    { label: "Nobel Prize in Physics 2022 (Aspect, Clauser, Zeilinger)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Correlations and the classical bound (all 16 cases) recomputed in NumPy on 8 December 2026." },
  ],
};
