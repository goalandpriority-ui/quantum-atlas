import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumRepeater: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Why fibre alone cannot go far",
      p: [
        "Classical networks cross oceans by amplifying light every 50–100 km. Quantum signals cannot be amplified, because an amplifier would have to copy an unknown quantum state, which the no-cloning theorem forbids. So a photon sent through fibre is simply lost with a probability that grows exponentially with distance. A quantum repeater gets around this without ever copying: it breaks the distance into short links, creates entanglement on each link, stores it in quantum memories, and joins the links by entanglement swapping.",
      ],
    },
    {
      h: "The three ingredients",
      list: [
        "Heralded entanglement on short links: nodes a few tens of kilometres apart try repeatedly to share an entangled pair, and a detection event tells them when they have succeeded.",
        "Quantum memory: each node holds its half of the pair until the neighbouring links also succeed. Memories must outlast the waiting time and the classical signalling time.",
        "Entanglement swapping: a Bell measurement at an intermediate node joins two short pairs into one longer pair. Repeating this doubles the distance at each level.",
        "Entanglement purification (distillation): several noisy pairs are combined into fewer, better pairs, because swapping multiplies the noise.",
      ],
    },
    {
      h: "Generations of repeater designs",
      table: {
        head: ["Generation", "How losses are handled", "How errors are handled", "Main requirement"],
        rows: [
          ["First", "Heralded entanglement, retry until success", "Purification with two-way classical communication", "Long-lived memories"],
          ["Second", "Heralded entanglement", "Quantum error correction on encoded pairs", "Good local gates"],
          ["Third", "Loss-tolerant error-correcting codes, sent one way", "Quantum error correction", "Many high-quality qubits per node; very fast"],
        ],
        caption: "Classification from Muralidharan et al. (2016).",
      },
    },
    {
      h: "Purification: trading quantity for quality",
      p: [
        "Each swap multiplies the noise of the two links it joins, so a long chain of imperfect links ends with a pair too noisy to use. Purification takes two noisy pairs shared by the same two nodes, applies local CNOT gates and measures one pair. If the measured results agree, the surviving pair is kept and is closer to a perfect Bell state; if they disagree, both are thrown away. The price is at least half the pairs, plus waiting time for classical messages, which is again why memory lifetime matters so much.",
      ],
      formula: [
        "BBPSSW recurrence for Werner pairs of fidelity F:",
        "F′ = (F² + ((1 − F)/3)²) / (F² + 2F(1 − F)/3 + 5((1 − F)/3)²)",
      ],
    },
    {
      h: "Where things stand",
      p: [
        "Elements of repeaters have been demonstrated in laboratories: a three-node network of NV centres in Delft with entanglement swapping through the middle node (2021), and a single spin memory in a diamond nanophotonic resonator that raised an MDI-QKD key rate four-fold over loss-equivalent direct transmission (2020). A repeater chain that beats direct transmission over long distances at useful rates has not yet been built. In the meantime, long-distance QKD relies on trusted nodes and satellites.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Direct transmission over 1,000 km",
      setup: "Fibre loss 0.2 dB/km. A source emits 10⁹ photons per second.",
      steps: [
        "Loss: 200 dB, so η = 10⁻²⁰",
        "Expected arrivals: 10⁹ × 10⁻²⁰ = 10⁻¹¹ per second",
        "One photon every 10¹¹ s ≈ 3,200 years",
      ],
      result: "Direct transmission over continental distances is hopeless. This is the problem repeaters exist to solve.",
    },
    {
      title: "Splitting into links",
      setup: "Split the same 1,000 km into 10 links of 100 km.",
      steps: [
        "Each link: 20 dB, η = 0.01, so about 100 attempts per success",
        "Links succeed independently and are held in memory; then swaps join them",
      ],
      result: "The cost now grows roughly polynomially with distance instead of exponentially, if the memories and swaps are good enough.",
    },
    {
      title: "How long must the memory last?",
      setup: "A 100 km link. Light in fibre travels at about 2 × 10⁸ m/s. A node must wait at least for a heralding signal to come back.",
      steps: [
        "One-way signalling time: 100 km / (2 × 10⁸ m/s) = 0.5 ms",
        "With about 100 attempts per success and one round trip each: of order 100 × 1 ms = 0.1 s",
      ],
      result: "Memories need coherence of tenths of a second or more, or must use multiplexing to make many attempts at once.",
    },
    {
      title: "One round of purification",
      setup: "Two Werner pairs, each with fidelity F = 0.85, are purified with the BBPSSW recurrence.",
      steps: [
        "(1 − F)/3 = 0.05",
        "Success probability: 0.7225 + 2 × 0.85 × 0.05 + 5 × 0.0025 = 0.82",
        "Numerator: 0.7225 + 0.0025 = 0.725",
        "F′ = 0.725 / 0.82 ≈ 0.884",
      ],
      result: "Fidelity rises from 0.85 to about 0.88, but two pairs become one and the round fails 18% of the time. Several rounds are usually needed.",
    },
  ],
  practice: [
    { q: "Why can't a quantum repeater just amplify the signal?", a: "Amplification would copy an unknown state, which no-cloning forbids." },
    { q: "What joins two short entangled links into a longer one?", a: "Entanglement swapping (a Bell measurement at the middle node)." },
    { q: "Why is purification needed?", a: "Swapping multiplies the imperfections of the links, so noisy pairs must be distilled into better ones." },
    { q: "What does 'heralded' mean here?", a: "A detection signal announces that entanglement was successfully created." },
    { q: "What is the transmission of 50 km of 0.2 dB/km fibre?", a: "10 dB, so 10%." },
  ],
  tryIt: [
    { label: "Photon loss budget calculator", href: "/calculators/photon-loss-budget-calculator" },
    { label: "QKD key rate vs distance calculator", href: "/calculators/qkd-key-rate-distance-calculator" },
    { label: "Dictionary: entanglement swapping", href: "/dictionary/entanglement-swapping" },
    { label: "Dictionary: quantum internet", href: "/dictionary/quantum-internet" },
  ],
  sources: [
    { label: "H.-J. Briegel, W. Dür, J. I. Cirac and P. Zoller, “Quantum repeaters for communication”, arXiv:quant-ph/9803056 (Physical Review Letters 81, 5932, 1998)", note: "Opened 12 Dec 2026. A repeater scheme that overcomes the exponential growth of error probability with channel length.", href: "https://arxiv.org/abs/quant-ph/9803056" },
    { label: "L.-M. Duan, M. D. Lukin, J. I. Cirac and P. Zoller, “Long-distance quantum communication with atomic ensembles and linear optics”, arXiv:quant-ph/0105105 (Nature 414, 413–418, 2001)", note: "Opened 12 Dec 2026. Atomic ensembles, beam splitters and single-photon detectors; the communication efficiency scales polynomially with channel length.", href: "https://arxiv.org/abs/quant-ph/0105105" },
    { label: "S. Muralidharan, L. Li, J. Kim, N. Lütkenhaus, M. D. Lukin and L. Jiang, “Efficient long distance quantum communication”, arXiv:1509.08435 (Scientific Reports 6, 20463, 2016)", note: "Opened 12 Dec 2026. Three generations: the first uses heralded entanglement generation and purification, the second heralded generation plus error correction, the third error correction for both loss and operation errors with one-way signalling and high-fidelity gates.", href: "https://arxiv.org/abs/1509.08435" },
    { label: "M. Pompili, S. L. N. Hermans, S. Baier et al., “Realization of a multinode quantum network of remote solid-state qubits”, arXiv:2102.04471 (Science, 2021)", note: "Opened 12 Dec 2026. A three-node network of diamond qubits; entanglement swapping through the middle node and three-node multipartite states without post-selection.", href: "https://arxiv.org/abs/2102.04471" },
    { label: "M. K. Bhaskar et al., “Experimental demonstration of memory-enhanced quantum communication”, arXiv:1909.01323 (Nature 580, 2020)", note: "Opened 12 Dec 2026. A single solid-state spin memory in a nanophotonic diamond resonator gave a four-fold increase in MDI-QKD key rate over loss-equivalent direct transmission.", href: "https://arxiv.org/abs/1909.01323" },
    { label: "S. Wehner, D. Elkouss and R. Hanson, “Quantum internet: A vision for the road ahead” (2018)", note: "", href: "/research/wehner-quantum-internet-vision-2018" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
