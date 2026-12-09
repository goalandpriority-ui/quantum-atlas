import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const erasureConversion: DictionaryTerm = {
  slug: "erasure-conversion",
  term: "Erasure Conversion",
  shortDefinition: "Designing a qubit and its gates so that the most common physical errors leave a detectable signature, turning silent errors into erasures with known locations, which error-correcting codes handle far better.",
  category: "Error Correction",
  definition: "Error-correcting codes cope with erasures, errors at known positions, about twice as well as with unknown errors, and their thresholds for erasures are much higher. Erasure conversion is the hardware idea of making that happen on purpose. You choose an encoding in which the dominant failure takes the system out of the qubit's two levels and into a state you can spot without disturbing healthy qubits. In neutral atoms, a qubit stored in a metastable level that decays to a different level can be checked by fluorescence. In superconducting circuits, a 'dual-rail' qubit stored as one photon shared between two resonators turns photon loss into a detectable 'no photon' state. Once flagged, the qubit is treated as erased, and usually reset or replaced. The gain is large if most errors are converted and the detection step is itself clean. If detection is slow, noisy or misses many events, the advantage shrinks or disappears.",
  technicalDefinition: "Erasure conversion engineers the error channel so that a fraction R_e of all faults map the qubit into a subspace orthogonal to the computational one, which a check measurement can flag without measuring the qubit's state. The remaining faults (1 − R_e) stay as Pauli errors. For a distance-d code, erasures cost one unit of distance each and Pauli errors two, so a fault pattern with t_e erasures and t_p Pauli errors is guaranteed correctable when t_e + 2 t_p < d. Wu, Kolkowitz, Puri and Thompson proposed encoding ¹⁷¹Yb atoms in a metastable level so that gate errors mostly cause transitions to disjoint, fluorescence-monitored subspaces; they estimated R_e = 98% and found in circuit-level surface-code simulations a threshold increase from 0.937% to 4.15%. Kubica et al. proposed superconducting qubits in which amplitude damping is detected and converted into erasures, so that the dephasing time T_φ, rather than T₁, limits fault-tolerant performance.",
  analogy: "A bakery adds a dye to its dough that turns burnt spots bright red. The same number of loaves still burn, but now inspectors can see exactly which ones and throw them out, instead of tasting every loaf.",
  useCases: [
    "Neutral-atom processors using metastable-level qubits",
    "Dual-rail superconducting qubits and cavities",
    "Photonic systems where photon loss is heralded",
    "Raising surface-code thresholds and lowering qubit overhead",
  ],
  relatedTerms: [
    { slug: "erasure-error", term: "Erasure Error" },
    { slug: "biased-noise", term: "Biased Noise" },
    { slug: "neutral-atom-qubit", term: "Neutral Atom Qubit" },
    { slug: "leakage-error", term: "Leakage Error" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "union-find-decoder", term: "Union-Find Decoder" },
  ],
  misconceptions: [
    "Erasure conversion does not reduce the number of errors. It changes their kind, and may even add a few through the detection step.",
    "Not every error can be converted. The leftover Pauli errors (1 − R_e) often dominate the logical error rate once most errors are erasures.",
    "Detection is not instant or free. Check measurements take time and can disturb neighbouring qubits.",
    "A converted error still needs fixing. The flagged qubit must be reset or replaced, and the decoder must be told about it.",
  ],
  comparison: [
    "Erasure conversion versus biased noise: both shape the noise to suit the code; erasure conversion reveals the location, biased noise restricts the type.",
    "Erasure conversion versus leakage reduction: leakage reduction pumps leaked qubits back without telling the decoder; erasure conversion reports the event.",
    "Erasure conversion versus better hardware: lowering the error rate helps every code; erasure conversion helps more per unit of error but needs a specific qubit design.",
    "Erasure qubits versus ordinary qubits: a dual-rail qubit needs two physical modes per qubit, trading component count for better error structure.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Goal", value: "Make the dominant error detectable without measuring the qubit" },
    { label: "Yb-171 proposal (estimate)", value: "98% of errors converted (Wu et al. 2022)" },
    { label: "Reported threshold change", value: "0.937% → 4.15% (circuit-level surface code, Wu et al.)" },
    { label: "Distance accounting", value: "t_e + 2t_p < d is always correctable" },
  ],
  article: [
    {
      h: "Spending distance more wisely",
      p: [
        "With unknown errors, each error uses up two units of distance, because the decoder needs a margin to tell the true error from its logical partner. An erasure uses up only one. So if a fraction R_e of errors become erasures, the effective distance grows. At R_e near 1, a distance-5 code behaves against erasures much like a distance-9 code against unknown errors. The leftover Pauli errors still count double, which is why the converted fraction matters so much: going from 90% to 98% conversion can matter more than lowering the total error rate.",
        "Detection must not create new problems. A check that flags erasures needs some interaction or measurement, which can introduce its own Pauli errors, miss some erasures, or take time during which other qubits idle. Proposals therefore aim for checks that act on states disjoint from the qubit, such as fluorescence from a level that healthy qubits never occupy.",
      ],
      formula: [
        "p_total = p_e + p_p,  R_e = p_e / p_total",
        "Correctable if t_e + 2 t_p < d",
        "Leading failure ∝ sum over patterns with t_e + 2t_p ≥ d",
      ],
    },
    {
      h: "Effect of the converted fraction (repetition codes, total error 1% per qubit)",
      table: {
        head: ["Fraction converted R_e", "d = 3", "d = 5", "d = 7"],
        rows: [
          ["0%", "3.0 × 10⁻⁴", "9.9 × 10⁻⁶", "3.4 × 10⁻⁷"],
          ["50%", "1.5 × 10⁻⁴", "3.1 × 10⁻⁶", "6.5 × 10⁻⁸"],
          ["90%", "3.0 × 10⁻⁵", "1.5 × 10⁻⁷", "7.4 × 10⁻¹⁰"],
          ["98%", "6.5 × 10⁻⁶", "7.9 × 10⁻⁹", "9.8 × 10⁻¹²"],
          ["100%", "5.0 × 10⁻⁷", "5.0 × 10⁻¹¹", "5.0 × 10⁻¹⁵"],
        ],
        caption: "Exact failure probabilities for a bit-flip repetition code with majority vote over unerased qubits; erased qubits are replaced by random bits. Computed in NumPy.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How much conversion is enough?",
      setup: "A distance-5 repetition code has total error 1% per qubit. Using the table above, compare 0%, 90% and 98% conversion.",
      steps: [
        "0%: failure 9.9 × 10⁻⁶ (three or more unknown flips needed)",
        "90%: 1.5 × 10⁻⁷, a 65-fold improvement",
        "98%: 7.9 × 10⁻⁹, a further 19-fold improvement, about 1,250 times better than no conversion",
        "100%: 5.0 × 10⁻¹¹, only possible if every one of the 5 qubits is erased",
      ],
      result: "The last few percent of conversion matter enormously, because the leftover Pauli errors set the leading failure term. This is why proposals quote the converted fraction so carefully.",
    },
    {
      title: "What the Yb-171 threshold shift buys",
      setup: "Wu et al. report a surface-code threshold of 0.937% without and 4.15% with erasure conversion. With a physical error of 0.5%, use the rough scaling p_L ∝ (p/p_th)^{(d+1)/2} at d = 11 to compare suppression factors. (The scaling is a QuantumAtlas illustration, not a result of the paper.)",
      steps: [
        "Without conversion: p/p_th = 0.5/0.937 = 0.53; 0.53⁶ = 0.023",
        "With conversion: p/p_th = 0.5/4.15 = 0.12; 0.12⁶ = 3.1 × 10⁻⁶",
        "Ratio: about 7,500 times stronger suppression at the same distance",
      ],
      result: "A hardware error of 0.5% sits uncomfortably close to a 0.94% threshold but comfortably below a 4% one. The same code distance then buys far more protection, or a smaller distance suffices.",
    },
    {
      title: "Erasure fraction of a dual-rail-style qubit",
      setup: "A qubit stores one photon in either of two resonators. Photon loss (T₁ = 100 µs per resonator) leaves both empty, which a check can detect; dephasing (T_φ = 1 ms) stays as an ordinary Z error. Compute both error probabilities for a 100 ns gate.",
      steps: [
        "Loss: 1 − e^{−0.1/100} = 1.0 × 10⁻³ (detected, an erasure)",
        "Dephasing: (1 − e^{−0.1/1000})/2 = 5.0 × 10⁻⁵ (undetected Pauli Z)",
        "Converted fraction: 1.0 × 10⁻³ / (1.0 × 10⁻³ + 5.0 × 10⁻⁵) = 95%",
      ],
      result: "The qubit's total error rate is set by T₁, but most of it arrives as erasures, which the code handles far more easily. Its logical performance is then limited by T_φ and by how well the 'empty' state is detected, which is the shift in priorities Kubica et al. describe.",
    },
    {
      title: "When the check costs too much",
      setup: "Distance-5 repetition code, total error 1% with 98% conversion (failure 7.9 × 10⁻⁹ with a perfect check). Now let the erasure check add an extra Pauli error of 0.05% or 0.2% per qubit.",
      steps: [
        "Extra 0.05%: failure rises to 8.2 × 10⁻⁸, ten times worse",
        "Extra 0.2%: failure rises to 8.4 × 10⁻⁷",
        "Still better than no conversion (9.9 × 10⁻⁶), but most of the gain is gone",
      ],
      result: "Detection must be gentle. A check that adds Pauli errors at even a tenth of the converted rate wipes out most of the benefit, so erasure checks are designed to touch only states outside the qubit subspace.",
    },
  ],
  practice: [
    { q: "What fraction of errors did Wu et al. estimate could be converted?", a: "98%." },
    { q: "Units of distance used by one erasure and one Pauli error?", a: "1 and 2." },
    { q: "Is a pattern of 2 erasures and 1 Pauli error correctable at d = 5?", a: "Yes: 2 + 2 × 1 = 4 < 5." },
    { q: "What limits performance once T₁ errors become erasures (Kubica et al.)?", a: "The dephasing time T_φ and control quality." },
    { q: "Does erasure conversion lower the total error rate?", a: "No. It changes the error type to one that is easier to correct." },
    { q: "Converted fraction if erasures occur at 2 × 10⁻³ and Pauli errors at 10⁻⁴?", a: "About 95%." },
  ],
  tryIt: [
    { label: "Neutral Atom Lab", href: "/neutral-atom-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Decoherence T1/T2 Lab", href: "/decoherence-t1-t2-lab" },
    { label: "Dictionary: erasure error", href: "/dictionary/erasure-error" },
  ],
  sources: [
    { label: "Y. Wu, S. Kolkowitz, S. Puri and J. D. Thompson, “Erasure conversion for fault-tolerant quantum computing in alkaline earth Rydberg atom arrays”, Nature Communications 13, 4657 (2022)", note: "arXiv abstract page opened 9 December 2026. Source of the 98% estimate and the 0.937% → 4.15% thresholds.", href: "https://arxiv.org/abs/2201.03540" },
    { label: "A. Kubica, A. Haim, Y. Vaknin, F. Brandão and A. Retzker, “Erasure qubits: Overcoming the T₁ limit in superconducting circuits”, Physical Review X 13, 041022 (2023)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2208.05461" },
    { label: "QuantumAtlas worked-example check", note: "Repetition-code failure tables and error splits computed in NumPy on 9 December 2026." },
  ],
};
