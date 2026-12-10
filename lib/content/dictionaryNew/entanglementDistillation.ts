import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const entanglementDistillation: DictionaryTerm = {
  slug: "entanglement-distillation",
  term: "Entanglement Distillation",
  shortDefinition: "Turning many noisy entangled pairs into fewer, better ones using only local operations and classical messages. Also called entanglement purification. Bennett et al. (1995) showed that Werner pairs of any fidelity above 1/2 can be distilled toward a perfect Bell pair; the price is that most pairs are consumed.",
  category: "Cryptography & Communication",
  definition: "Entangled pairs sent through fibre or stored in memories pick up noise. A pair that should be the Bell state Φ+ arrives as a mixture: mostly Φ+, with some of the other three Bell states mixed in. The overlap with the target is called the fidelity F. Noisy pairs are weak resources: teleportation through them is unreliable, and a key generated from them leaks information. You cannot fix a single pair by local action alone, and you cannot copy it. But two parties who share many noisy pairs can sacrifice some of them to learn about the errors in the others. In the basic recurrence step, Alice and Bob each apply a CNOT from their half of pair 1 onto their half of pair 2, measure pair 2, and compare results by phone. If the results agree, pair 1 is kept and its fidelity has gone up; if they disagree, both pairs are thrown away. Repeating the step pushes fidelity toward 1, at the cost of losing at least half the pairs per round. Distillation is one of the three tools that make quantum repeaters work, alongside entanglement swapping and quantum memory.",
  technicalDefinition: "Bennett, Brassard, Popescu, Schumacher, Smolin and Wootters (BBPSSW, arXiv:quant-ph/9511027) first twirl each pair into a Werner state W_F (fidelity F with the singlet, the rest spread equally over the other three Bell states) by random bilateral rotations. Two Werner pairs are converted to mostly-Φ+ form, a bilateral XOR (CNOT) is applied with one pair as source and one as target, and the target is measured along z on both sides. If the outcomes are parallel the source is kept. The kept pair has fidelity F′ = [F² + (1−F)²/9] / [F² + 2F(1−F)/3 + 5(1−F)²/9], and the denominator is the success probability. F′ > F for all 1/2 < F < 1. Deutsch, Ekert, Jozsa, Macchiavello, Popescu and Sanpera (DEJMPS, arXiv:quant-ph/9604039) drop the twirl and add local rotations before the CNOTs. With Bell-diagonal entries {A, B, C, D} in the order {Φ+, Ψ−, Ψ+, Φ−}, one round maps them to {(A²+B²)/N, 2CD/N, (C²+D²)/N, 2AB/N}, with N = (A+B)² + (C+D)². BBPSSW also give a hashing protocol whose asymptotic yield is 1 − S(W), with S the von Neumann entropy of the Werner state.",
  analogy: "Two friends each hold a long list of coin flips that should match but have some errors. They cannot see each other's list, but they can compare the parity of a pair of entries by phone. If the parities disagree, at least one entry is wrong, so they cross out both. If they agree, they keep one entry and throw away the other, because the compared one is now public. The kept entries agree more often than before. Distillation does the same with entangled pairs, except the 'parity check' is a CNOT and a measurement.",
  useCases: [
    "Raising the fidelity of long-distance entangled pairs inside a quantum repeater chain",
    "Removing an eavesdropper's correlations before entanglement-based QKD (the DEJMPS motivation)",
    "Preparing high-fidelity Bell pairs for teleporting gates between modules of a distributed quantum computer",
    "Speeding up heralded entanglement on networks where photon detection probability is small, as in the Kalb et al. experiment",
  ],
  relatedTerms: [
    { slug: "entanglement-swapping", term: "Entanglement Swapping" },
    { slug: "quantum-repeater", term: "Quantum Repeater" },
    { slug: "heralded-entanglement", term: "Heralded Entanglement" },
    { slug: "quantum-memory", term: "Quantum Memory" },
    { slug: "bell-state", term: "Bell State" },
    { slug: "von-neumann-entropy", term: "Von Neumann Entropy" },
    { slug: "quantum-error-correction", term: "Quantum Error Correction" },
  ],
  misconceptions: [
    "Distillation does not create entanglement from nothing. Local operations and classical communication cannot increase the total entanglement; they concentrate it into fewer pairs. Our worked example shows six BBPSSW rounds keep only about 0.3% of the input pairs.",
    "It does not work on every noisy pair. BBPSSW show the recurrence step improves Werner pairs for 1/2 < F < 1; by our calculation, at F = 1/2 the formula returns exactly 1/2.",
    "Fidelity does not have to rise in every DEJMPS round. The DEJMPS paper notes that A need not increase monotonically, although A = 1 is the only fixed point for A > 1/2 and, in their simulations, the iteration always converged to it.",
    "Distillation is not the same as quantum error correction, although they are related. Error correction protects unknown data with a fixed code; distillation works on many copies of a known target state and discards the failures.",
  ],
  comparison: [
    "BBPSSW vs DEJMPS: BBPSSW twirls every kept pair back into Werner form, which throws away information; DEJMPS keep the full Bell-diagonal state and rotate it so the next round targets the dominant error. In our example from F = 0.7, DEJMPS reaches 0.997 after five rounds; BBPSSW reaches 0.884.",
    "Recurrence vs hashing: recurrence works for any F > 1/2 but its yield goes to zero as the target fidelity goes to 1. Hashing has a finite yield 1 − S(W), but only for states whose entropy is below 1. For Werner states that means F above about 0.811 by our calculation.",
    "Distillation vs entanglement swapping: swapping stretches entanglement over longer distances but multiplies the errors; distillation trades many pairs for fewer, better ones over the same distance. Repeaters alternate the two.",
    "Distillation vs filtering a single pair: no local operation on one copy of a Werner state can raise its fidelity; distillation needs at least two copies and classical communication.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "First protocols", value: "BBPSSW, arXiv:quant-ph/9511027 (1995); DEJMPS, arXiv:quant-ph/9604039 (1996)" },
    { label: "Threshold (Werner states)", value: "F > 1/2 for the recurrence method" },
    { label: "Pairs lost per round", value: "At least half (the measured pairs), plus failed rounds" },
    { label: "Hashing yield", value: "1 − S(W) pairs out per pair in, in the limit of many pairs" },
    { label: "Between separate network nodes", value: "Kalb et al. (2017), NV-centre nodes 2 m apart, distilled fidelity 0.65(3)" },
  ],
  article: [
    {
      h: "The recurrence step, written out",
      p: [
        "Start from two pairs, each in the state ρ, and write ρ in the Bell basis. Alice holds the first qubit of each pair and Bob the second. Each applies a CNOT with their qubit of pair 1 as control and their qubit of pair 2 as target. Then both measure their pair-2 qubit in the z basis and tell each other the result.",
        "Why this helps: the bilateral CNOT copies the bit-parity of pair 1 onto pair 2. If pair 1 is Φ±, its two halves have equal bits; if it is Ψ±, they differ. When both pairs are Φ+, the target bits come out equal. When exactly one pair has a bit-flip error, the target bits differ and the round is rejected. Two bit-flips cancel and are wrongly accepted, but that is a second-order event. So acceptance filters out first-order bit-flip errors.",
        "Phase errors are not caught directly. Each protocol deals with them by changing basis between rounds. BBPSSW twirl the kept pair back to a Werner state, which spreads every error type equally; DEJMPS apply local π/2 rotations that swap the roles of phase and bit-flip errors, so the next round catches the other type.",
        "A full density-matrix check of the bilateral CNOT step, run by QuantumAtlas with NumPy on two Werner pairs of F = 0.7, gives success probability 0.68 and kept fidelity 0.7353, matching the BBPSSW formula exactly.",
      ],
      formula: [
        "F′ = [F² + (1−F)²/9] / [F² + 2F(1−F)/3 + 5(1−F)²/9]   (BBPSSW)",
        "P_success = F² + 2F(1−F)/3 + 5(1−F)²/9",
        "DEJMPS: A′ = (A² + B²)/N,  B′ = 2CD/N,  C′ = (C² + D²)/N,  D′ = 2AB/N,  N = (A+B)² + (C+D)²",
      ],
    },
    {
      h: "Yield: what distillation costs",
      p: [
        "Every recurrence round measures one of the two pairs, so at most half the pairs survive, and failures remove more. If p_k is the success probability in round k, the fraction of the original pairs left after r rounds is the product of p_k/2. BBPSSW describe the yield of pure recurrence as 'rather poor', tending to zero as the output fidelity goes to one. DEJMPS write that their procedure is 'rather wasteful in terms of discarded particles', losing at least half of them every iteration.",
        "The cure for small yields is the hashing protocol. Alice and Bob compare the parities of random subsets of many pairs to locate the errors, like a classical error-locating code. BBPSSW show the number of tests per pair approaches the entropy S(W), so the yield tends to 1 − S(W). For a Werner state, S(W) is the Shannon entropy of the four Bell weights {F, (1−F)/3, (1−F)/3, (1−F)/3}. QuantumAtlas calculation: this is negative (hashing fails) for F below about 0.811, 0.373 at F = 0.9 and 0.903 at F = 0.99.",
        "BBPSSW combine the two: their hashing-type method uses a supply of prepurified pairs made by the recurrence method. Their Fig. 1 compares the yields of several such methods against the entanglement of formation.",
      ],
      table: {
        head: ["Round", "BBPSSW F", "BBPSSW yield", "DEJMPS F", "DEJMPS yield"],
        rows: [
          ["0", "0.700", "1", "0.700", "1"],
          ["1", "0.735", "0.340", "0.735", "0.340"],
          ["2", "0.773", "0.121", "0.846", "0.109"],
          ["3", "0.812", "0.045", "0.934", "0.042"],
          ["4", "0.850", "0.017", "0.972", "0.019"],
          ["5", "0.884", "0.0072", "0.997", "0.0089"],
          ["6", "0.913", "0.0031", "0.9998", "0.0044"],
        ],
        caption: "QuantumAtlas calculation: iterating the two published maps from Werner pairs with F = 0.7. Yield = fraction of the original pairs still held. Ideal, noiseless local gates assumed.",
      },
    },
    {
      h: "Distillation between real network nodes",
      p: [
        "Kalb, Reiserer, Humphreys and colleagues at Delft (arXiv:1703.03244) performed distillation between two nitrogen-vacancy centre nodes in diamond, two metres apart. Each node has an electron spin as the communication qubit and a carbon-13 nuclear spin as the memory. They generated one remote entangled state, swapped it into the nuclear spins, generated a second remote state on the electrons, then applied local gates and measured. The readout combination (0, 0) heralded success.",
        "With θ = π/6 and at most 50 entangling attempts in the second round, the distilled state had fidelity 0.65(3) with the ideal Bell state, above the 0.5 that proves entanglement. The paper reports that for small separable admixtures the gain is offset by the errors of the extra gates, while for larger θ the distilled fidelity significantly exceeds both raw-state fidelities. Their model points to memory dephasing, control errors and a two-photon interference visibility of 0.73(3) as the main limits.",
        "The experiment also shows a less obvious benefit. Two-photon-coincidence schemes need two photons to be detected in the same attempt, so success scales as p_det². In the distillation protocol the second link can succeed in any of many attempts after the first, so success scales linearly with p_det in the ideal case. With p_det ≈ 10⁻³ in their setup, the paper reports that distillation outperforms the Barrett–Kok two-photon protocol in entangled-bit rate under the same conditions.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "One BBPSSW round from F = 0.7",
      setup: "Two Werner pairs of fidelity F = 0.7. Apply the BBPSSW formula, then check it against a full four-qubit density-matrix simulation of the bilateral CNOT and measurement.",
      steps: [
        "F² = 0.49. 2F(1−F)/3 = 2 × 0.7 × 0.3 / 3 = 0.14. 5(1−F)²/9 = 5 × 0.09 / 9 = 0.05.",
        "P_success = 0.49 + 0.14 + 0.05 = 0.68.",
        "Numerator: F² + (1−F)²/9 = 0.49 + 0.01 = 0.50.",
        "F′ = 0.50 / 0.68 = 0.7353.",
        "The NumPy density-matrix simulation gives P = 0.6800 and F′ = 0.7353.",
        "Pairs kept per input pair: 0.68 / 2 = 0.34.",
      ],
      result: "Fidelity rises from 0.700 to 0.735 and one third of the pairs survive. QuantumAtlas calculation.",
    },
    {
      title: "How many rounds to reach F ≥ 0.99?",
      setup: "QuantumAtlas calculation. Start from Bell-diagonal weights A = 0.7, B = C = D = 0.1 and iterate the DEJMPS map, tracking the surviving fraction.",
      steps: [
        "Round 1: A = 0.7353, N = 0.680, yield 0.340.",
        "Round 2: A = 0.8459, N = 0.640, yield 0.109.",
        "Round 3: A = 0.9344, N = 0.766, yield 0.042.",
        "Round 4: A = 0.9720, N = 0.898, yield 0.019.",
        "Round 5: A = 0.9970, N = 0.948, yield 0.0089.",
        "Five rounds reach F > 0.99 and need about 1/0.0089 ≈ 113 input pairs per output pair. BBPSSW, from the same start, are only at 0.884 after five rounds.",
      ],
      result: "About 113 noisy pairs buy one pair above 0.99, with perfect local gates. QuantumAtlas calculation.",
    },
    {
      title: "Why the Delft protocol is faster",
      setup: "Illustrative numbers based on p_det ≈ 10⁻³ reported by Kalb et al. Compare the expected attempts for a protocol that needs two detections in the same attempt with one that needs them in sequence.",
      steps: [
        "Same-attempt coincidence: probability per attempt ≈ p_det² = 10⁻⁶, so about 1,000,000 attempts on average.",
        "Sequential with memory: first link needs about 1/p_det = 1,000 attempts; the second, again about 1,000 attempts, while the first state waits in the nuclear-spin memory.",
        "Total ≈ 2,000 attempts, roughly 500 times fewer. QuantumAtlas simplification: this ignores memory decay, which in the paper limits the second round to 50 or 500 attempts.",
        "The memory is what turns a squared probability into a sum, which is the same reason quantum repeaters need memories.",
      ],
      result: "Storing the first link turns p² scaling into roughly 2/p. Illustrative QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "Use the BBPSSW formula at F = 0.5. What is F′?",
      a: "Numerator 0.25 + 0.25/9 = 0.2778; denominator 0.25 + 0.1667 + 0.1389 = 0.5556; F′ = 0.5. Nothing improves at the threshold.",
    },
    {
      q: "In a recurrence round the measured outcomes disagree. What happens to the two pairs?",
      a: "Both are discarded; the kept pair would likely carry a bit-flip error.",
    },
    {
      q: "Why can a single noisy pair never be distilled by local operations?",
      a: "Distillation needs to compare at least two copies to learn about errors; local operations on one copy plus classical messages cannot raise its fidelity to the target Bell state in general.",
    },
    {
      q: "What is the hashing yield for Werner pairs with F = 0.95?",
      a: "1 − S = 1 − H(0.95, 0.0167, 0.0167, 0.0167) ≈ 0.634 pairs per input pair. QuantumAtlas calculation.",
    },
    {
      q: "In Kalb et al., what fidelity did the distilled state reach, and why is it above 0.5 significant?",
      a: "0.65(3). A fidelity above 0.5 with a Bell state proves the two-qubit state is entangled.",
    },
  ],
  tryIt: [
    { label: "Dictionary: entanglement swapping", href: "/dictionary/entanglement-swapping" },
    { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
  ],
  sources: [
    {
      label: "Bennett, Brassard, Popescu, Schumacher, Smolin and Wootters, Purification of noisy entanglement and faithful teleportation via noisy channels, arXiv:quant-ph/9511027",
      note: "arXiv abstract page and PDF opened 9 December 2026. Werner twirl, recurrence formula, F > 1/2 threshold, hashing yield 1 − S(W), 'rather poor' yield remark.",
      href: "https://arxiv.org/abs/quant-ph/9511027",
    },
    {
      label: "Deutsch, Ekert, Jozsa, Macchiavello, Popescu and Sanpera, Quantum privacy amplification and the security of quantum cryptography over noisy channels, arXiv:quant-ph/9604039",
      note: "arXiv abstract page and PDF opened 9 December 2026. Bell-diagonal map, N formula, non-monotonic A, convergence by simulation, 'rather wasteful' remark.",
      href: "https://arxiv.org/abs/quant-ph/9604039",
    },
    {
      label: "Kalb et al., Entanglement distillation between solid-state quantum network nodes, arXiv:1703.03244",
      note: "arXiv abstract page and PDF opened 9 December 2026. NV nodes 2 m apart, fidelity 0.65(3), visibility 0.73(3), p_det ≈ 10⁻³, linear vs quadratic scaling.",
      href: "https://arxiv.org/abs/1703.03244",
    },
    {
      label: "QuantumAtlas calculation",
      note: "BBPSSW and DEJMPS iterations, yields, hashing yields and threshold, and the four-qubit density-matrix check of one round, computed with NumPy on 9 December 2026.",
    },
  ],
};
