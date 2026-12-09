import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const correlatedErrors: DictionaryTerm = {
  slug: "correlated-errors",
  term: "Correlated Errors",
  shortDefinition: "Errors that strike several qubits (or several time steps) together rather than independently, such as crosstalk, leakage spreading, or bursts from cosmic rays; they undermine the exponential suppression that error correction relies on.",
  category: "Error Correction",
  definition: "Error-correcting codes are built on a quiet assumption: errors on different qubits are mostly independent, so the chance of k errors at once falls like p^k. That is what lets a larger code push the logical error rate down exponentially. Correlated errors break the assumption. If one physical event can flip two neighbouring qubits, a code that needed four independent failures may fail after only two events. If one event can disturb the whole chip, no code distance helps at all. Sources range from the mundane, like crosstalk between neighbouring qubits or a two-qubit gate that fails on both qubits, to the dramatic, like high-energy particles from cosmic rays or natural radioactivity that briefly disturb every qubit on a superconducting chip. Experiments now observe these effects directly, and they set floors on logical error rates. Mitigation combines hardware (shielding, phonon and quasiparticle management), circuit design and decoders that model the correlations.",
  technicalDefinition: "Independent (local stochastic) noise assigns each fault set F a probability at most p^{|F|}; threshold theorems are proved under this or similar assumptions, and some versions allow correlations that decay fast enough in space and time (Aliferis, Gottesman and Preskill's proof covers faults correlated in space and time under such conditions). Correlated errors are events whose joint probability greatly exceeds the product of marginals: two-qubit Pauli errors from CNOT failures, crosstalk, leakage that propagates through gates, and system-wide bursts. In decoding graphs, a two-qubit correlated fault becomes a hyperedge or a single edge of lower weight than two independent faults. McEwen et al. observed cosmic-ray-like events causing chip-wide failure in a superconducting processor. Google Quantum AI reported a distance-25 repetition code limited to 1.7 × 10⁻⁶ logical error per round by a single high-energy event (1.6 × 10⁻⁷ excluding it), and later a floor set by rare correlated events about once per hour, or 3 × 10⁹ cycles.",
  analogy: "Ten guards each fall asleep now and then, independently, so the chance all ten sleep at once is tiny. But if they all drink from the same drugged coffee pot, one event puts them all to sleep together, and having ten guards no longer helps.",
  useCases: [
    "Explaining error floors in large error-correction experiments",
    "Building decoders that include correlated (hyperedge) faults",
    "Hardware design: radiation shielding, phonon traps, crosstalk reduction",
    "Setting assumptions in threshold proofs and resource estimates",
  ],
  relatedTerms: [
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "leakage-error", term: "Leakage Error" },
    { slug: "circuit-level-noise", term: "Circuit-Level Noise" },
    { slug: "error-budget", term: "Error Budget" },
    { slug: "threshold-theorem", term: "Threshold Theorem" },
    { slug: "repetition-code", term: "Repetition Code" },
  ],
  misconceptions: [
    "Correlations are not always exotic. Every two-qubit gate that fails can produce a two-qubit error.",
    "A higher code distance does not automatically fix correlated errors. If one event damages d qubits, distance d buys nothing against it.",
    "Correlated errors do not mean error correction is impossible. Threshold theorems tolerate correlations that decay fast enough; the trouble is long-range or system-wide events.",
    "Averaging hides them. A rare burst barely changes the average physical error rate but can dominate the logical error rate.",
  ],
  comparison: [
    "Correlated versus independent errors: independent errors give failure ∝ p^{(d+1)/2}; correlated pairs can halve the exponent.",
    "Correlated errors versus leakage: leakage is one mechanism that creates correlations over time and across neighbours.",
    "Local versus global correlations: local ones (crosstalk, gate failures) are handled by decoders and thresholds; global ones (radiation bursts) need hardware mitigation.",
    "Correlated errors versus measurement errors: measurement errors are ordinary independent faults in time; correlated errors couple several locations.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Repetition code floor (2022)", value: "1.7 × 10⁻⁶ per round from one high-energy event; 1.6 × 10⁻⁷ without it" },
    { label: "Rare correlated events (2024)", value: "About once per hour, or 3 × 10⁹ cycles" },
    { label: "Observed mechanism", value: "Quasiparticle bursts from high-energy impacts (McEwen et al.)" },
    { label: "Effect on a code", value: "Reduces the effective distance" },
  ],
  article: [
    {
      h: "How correlations eat distance",
      p: [
        "In a distance-7 repetition code with majority voting, four bit flips are needed for failure. With independent flips at rate p, failure scales as p⁴. If instead an event can flip two neighbouring qubits at once with probability c, two such events already make four flips, so failure scales as c². The code behaves as if its distance were roughly halved against that error source. A decoder that knows about pair events can weigh them correctly, but it cannot restore the lost distance.",
        "The most extreme case is a burst that disturbs most of a chip at once. McEwen et al. tracked such events in a superconducting processor: a particle impact ionises the substrate, high-energy phonons spread, and the resulting quasiparticles damage qubit coherence across the device. Google Quantum AI's 2022 and 2024 experiments both found that rare correlated events, not ordinary gate errors, set the lowest logical error rates their repetition codes could reach.",
      ],
      formula: [
        "Independent: P(F) ≤ p^{|F|}",
        "Pair events at rate c on a distance-d repetition code: failure ∝ c^{⌈(d+1)/4⌉}",
        "Burst every N cycles ⇒ logical floor ≳ 1/N per cycle",
      ],
    },
    {
      h: "Distance-7 repetition code with pair errors (exact calculation)",
      table: {
        head: ["Single flips p", "Neighbour-pair flips c", "Logical failure"],
        rows: [
          ["1%", "0", "3.4 × 10⁻⁷"],
          ["1%", "10⁻⁴", "1.0 × 10⁻⁶"],
          ["1%", "10⁻³", "1.6 × 10⁻⁵"],
          ["1%", "10⁻²", "9.9 × 10⁻⁴"],
          ["10⁻³", "0", "3.5 × 10⁻¹¹"],
          ["0", "10⁻³", "1.0 × 10⁻⁵"],
        ],
        caption: "Majority vote over 7 qubits with perfect checks; every combination of 7 single and 6 pair events enumerated in NumPy.",
      },
    },
  ],
  workedExamples: [
    {
      title: "A small correlation, a big effect",
      setup: "A distance-7 repetition code has independent flips at p = 1%. Add pair flips on neighbouring qubits at only c = 10⁻³, a tenth of p. Compare logical failure.",
      steps: [
        "Without pairs: 3.4 × 10⁻⁷",
        "With pairs at 10⁻³: 1.6 × 10⁻⁵, about 46 times worse",
        "The new failures mostly need two pair events (or one pair and two singles) instead of four singles",
      ],
      result: "A correlated rate ten times below the independent rate still raises the logical error by more than an order of magnitude. Correlations matter far more than their share of the raw error rate suggests.",
    },
    {
      title: "Same rate, different structure",
      setup: "Compare a distance-7 repetition code with only independent flips at 10⁻³ against one with only pair flips at 10⁻³.",
      steps: [
        "Independent only: 3.5 × 10⁻¹¹ (four flips needed)",
        "Pairs only: 1.0 × 10⁻⁵ (two pair events needed)",
        "Ratio: about 290,000",
      ],
      result: "At the same event rate, correlated errors are hundreds of thousands of times more damaging here, because they effectively halve the code's distance. This is why gate designs that avoid two-qubit failures, and decoders that know about them, both matter.",
    },
    {
      title: "An error floor from one event",
      setup: "Google Quantum AI's distance-25 repetition code reached 1.7 × 10⁻⁶ logical error per round, but 1.6 × 10⁻⁷ when one high-energy event was excluded. How much did one event change the result?",
      steps: [
        "Ratio: 1.7 × 10⁻⁶ / 1.6 × 10⁻⁷ ≈ 10.6",
        "One event raised the average logical error rate about tenfold",
        "Adding more qubits to the repetition code would not remove this floor",
      ],
      result: "Rare correlated events are invisible in average physical error rates but dominate the best logical performance. Experiments now report results with and without such events to separate the two.",
    },
    {
      title: "Once an hour",
      setup: "Google's 2024 paper reports rare correlated events about once per hour, or 3 × 10⁹ cycles, with a 1.1 µs cycle. Check the arithmetic and find the floor it implies if each event caused one logical failure.",
      steps: [
        "3 × 10⁹ × 1.1 µs = 3,300 s ≈ 55 minutes",
        "Floor ≈ 1 / (3 × 10⁹) ≈ 3 × 10⁻¹⁰ logical error per cycle",
        "An algorithm running for a day (about 8 × 10¹⁰ cycles) would see about 26 such events",
      ],
      result: "For long algorithms, events this rare still occur many times, so they must be suppressed in hardware or survived by the architecture (for example by detecting bursts and rolling back). Code distance alone cannot handle them.",
    },
  ],
  practice: [
    { q: "Why do correlated errors reduce effective distance?", a: "One event creates several errors, so fewer events are needed to complete a logical operator." },
    { q: "What physical process did McEwen et al. track?", a: "Bursts of quasiparticles after high-energy impacts, causing chip-wide errors." },
    { q: "Distance-25 repetition code floor with and without the event (2022)?", a: "1.7 × 10⁻⁶ and 1.6 × 10⁻⁷ per round." },
    { q: "How often were rare correlated events seen in the 2024 experiment?", a: "About once per hour (3 × 10⁹ cycles)." },
    { q: "Failure exponent for pair-only errors on a distance-7 repetition code?", a: "2 (two pair events make four flips)." },
    { q: "Name a common, local source of correlated errors.", a: "A failed two-qubit gate (or crosstalk, or leakage)." },
  ],
  tryIt: [
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: crosstalk", href: "/dictionary/crosstalk" },
    { label: "Dictionary: leakage error", href: "/dictionary/leakage-error" },
  ],
  sources: [
    { label: "M. McEwen et al., “Resolving catastrophic error bursts from cosmic rays in large arrays of superconducting qubits”, Nature Physics 18, 107 (2022)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2104.05219" },
    { label: "Google Quantum AI (R. Acharya et al.), “Suppressing quantum errors by scaling a surface code logical qubit”, Nature 614, 678 (2023)", note: "arXiv abstract page opened 9 December 2026. Source of the 1.7 × 10⁻⁶ and 1.6 × 10⁻⁷ figures.", href: "https://arxiv.org/abs/2207.06431" },
    { label: "Google Quantum AI (R. Acharya et al.), “Quantum error correction below the surface code threshold”, Nature 638, 920 (2025)", note: "arXiv abstract page opened 9 December 2026. Source of the once-per-hour (3 × 10⁹ cycles) figure.", href: "https://arxiv.org/abs/2408.13687" },
    { label: "P. Aliferis, D. Gottesman and J. Preskill, “Quantum accuracy threshold for concatenated distance-3 codes”, Quant. Inf. Comput. 6, 97 (2006)", note: "arXiv abstract page opened 9 December 2026. Threshold proof covering faults correlated in space and time.", href: "https://arxiv.org/abs/quant-ph/0504218" },
    { label: "QuantumAtlas worked-example check", note: "Exact enumeration of the repetition code with pair errors in NumPy on 9 December 2026." },
  ],
};
