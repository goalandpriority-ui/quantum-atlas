import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const linearOpticalQuantumComputing: DictionaryTerm = {
  slug: "linear-optical-quantum-computing",
  term: "Linear Optical Quantum Computing (LOQC)",
  shortDefinition: "Quantum computing with photons as qubits, using only beam splitters, phase shifters, single-photon sources and photon detectors. Photons do not interact, so two-qubit gates are made probabilistic by measurement, and the art of LOQC is turning those probabilistic gates into a scalable computer.",
  category: "Hardware & Errors",
  definition: "A photon is a good qubit: it barely interacts with its surroundings, travels at the speed of light and can be encoded in its polarisation or in which of two paths it takes (dual-rail encoding). Single-qubit gates are easy, because a beam splitter or a wave plate rotates the qubit with high accuracy. The difficulty is the two-qubit gate. Photons pass through each other without interacting, and the optical nonlinearities that could make them interact are extremely weak at the single-photon level. Linear optical quantum computing (LOQC) avoids the need for nonlinearity. In 2001 Knill, Laflamme and Milburn (KLM) showed that single-photon sources, passive linear optics and photodetectors are enough for efficient quantum computing, provided that detector outcomes are fed forward to change later optical elements. The trick is that measuring some photons projects the remaining ones into an entangled state, but only for some measurement outcomes, so the gates succeed with a probability below one and the success is announced (heralded) by the detector pattern. KLM showed how to push the success probability towards one with teleportation and extra photons. Later schemes replaced gate teleportation with cluster states built by 'fusion', which needs far fewer resources and led to today's fusion-based architectures.",
  technicalDefinition: "In the dual-rail encoding a qubit is one photon in two modes: |0⟩_L = |1,0⟩ and |1⟩_L = |0,1⟩. Any single-qubit unitary is a 2 × 2 transformation of the two modes. Entangling gates rely on measurement-induced nonlinearity. KLM's nonlinear-sign gate succeeds with probability 1/4; two of them make a controlled-Z (Kok et al. 2007). To make gates near-deterministic, KLM teleport the gate into the circuit using a prepared entangled state |t_n⟩; according to Kok et al., the teleportation succeeds with probability n/(n + 1), and a two-qubit gate, which needs two teleportations, with n²/(n + 1)². Browne and Rudolph (2005) dropped gate teleportation and built cluster states for measurement-based computing, using 'fusion' gates (parity measurements on two photons) that succeed with probability 1/2 and whose failures can be absorbed by redundant encoding.",
  analogy: "Imagine needing two people to shake hands while they are only allowed to walk past each other without touching. You can still arrange a clever crossing pattern and watch who ends up where; in some fraction of the runs the pattern tells you the handshake 'happened' after all. LOQC is the engineering of making those lucky runs common enough, and announced reliably enough, to build a computer from them.",
  useCases: [
    "Photonic quantum processors on integrated chips",
    "Generating cluster states for measurement-based quantum computing",
    "Bell-state measurements in quantum communication and repeaters",
    "Small demonstrations of entangling gates and quantum algorithms with photons",
  ],
  relatedTerms: [
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "beam-splitter", term: "Beam Splitter" },
    { slug: "fusion-based-quantum-computing", term: "Fusion-Based Quantum Computing" },
    { slug: "measurement-based-quantum-computing", term: "Measurement-Based Quantum Computing" },
    { slug: "cluster-state", term: "Cluster State" },
    { slug: "single-photon-source", term: "Single-Photon Source" },
    { slug: "single-photon-detector", term: "Single-Photon Detector" },
    { slug: "hong-ou-mandel-effect", term: "Hong-Ou-Mandel Effect" },
  ],
  misconceptions: [
    "'Linear optics' does not mean the computation is classical. The quantum resource is single photons and their interference; the measurement supplies the effective nonlinearity.",
    "A probabilistic gate is not useless. When failure is heralded, the computer knows which attempts failed and can repeat or route around them.",
    "KLM did not claim that its scheme was cheap in practice; it proved that the resources scale efficiently. Later schemes, starting with cluster-state approaches such as Browne and Rudolph's, cut the overhead substantially.",
    "Photon loss is not the same as gate failure. Loss removes a qubit outright and must be handled by error correction designed for erasures.",
  ],
  comparison: [
    "KLM (2001): gate teleportation with n-mode entangled states; success n/(n + 1) per teleportation; requires feed-forward (Kok et al.).",
    "Browne–Rudolph (2005): cluster states from Bell pairs using type-I and type-II fusion, each succeeding with probability 1/2; no teleported gates.",
    "Fusion-based quantum computing (Bartolucci et al.): small fixed-size resource states plus fusions, with fusion failure handled directly by the error-correcting code.",
    "Matter-qubit platforms (ions, superconducting circuits): deterministic two-qubit gates, but qubits do not travel and need cooling or trapping.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "KLM claim", value: "Single-photon sources, passive linear optics and photodetectors suffice for efficient QC, with detector feed-forward (KLM abstract)" },
    { label: "Teleported-gate success", value: "n/(n + 1) per teleportation; n²/(n + 1)² for a two-qubit gate (Kok et al.)" },
    { label: "NS gate", value: "1/4 (KLM); bound 1/4 without feed-forward, 1/2 in general (Kok et al.)" },
    { label: "Fusion (Browne–Rudolph)", value: "Succeeds with probability 1/2; ~7 Bell pairs per qubit of a long linear cluster" },
    { label: "Bell pair from single photons", value: "Probability 3/16 from four single photons (Browne and Rudolph, citing earlier work)" },
  ],
  article: [
    {
      h: "The problem: photons do not talk to each other",
      p: [
        "Kok et al. review the two common photonic encodings. In polarisation encoding the qubit is a photon's horizontal or vertical polarisation; in dual-rail encoding it is which of two spatial modes holds the photon. Both are easy to rotate: a beam splitter with a phase shifter, or a set of wave plates, applies any single-qubit gate. Two-qubit gates are a different matter. The review notes that optical Kerr nonlinearities, which could in principle make one photon impose a phase on another, are extremely weak, with χ⁽³⁾ of order 10⁻²² m²V⁻².",
        "KLM's abstract states the alternative: single-photon sources, passive linear optics and photodetectors are sufficient for reliable quantum algorithms, with feedback from the detectors to the optical elements. Without feedback, the authors note, non-deterministic quantum computation is still possible.",
      ],
    },
    {
      h: "Measurement-induced nonlinearity and gate teleportation",
      p: [
        "The basic KLM element is the nonlinear-sign (NS) gate, a three-mode network with one ancilla photon. It flips the sign of the two-photon component of a mode when the detectors see one photon in one ancilla mode and none in the other, which happens with probability 1/4. Two NS gates acting on the two-photon component created by Hong-Ou-Mandel interference give a controlled-Z between two dual-rail qubits.",
        "A gate that works one time in sixteen cannot be applied directly inside a long circuit. KLM instead apply it offline to a prepared entangled state and then teleport qubits through it. Kok et al. explain that with an entangled resource |t_n⟩ spread over 2n modes, the teleportation succeeds with probability n/(n + 1), and failures are heralded by counting zero or n + 1 photons. Because a two-qubit gate needs two teleportations, its success probability is n²/(n + 1)². Larger n gives higher success at the cost of larger resource states.",
      ],
      formula: ["P(teleportation) = n / (n + 1)", "P(two-qubit gate) = n² / (n + 1)²", "P(NS) = 1/4"],
    },
    {
      h: "From gates to cluster states",
      p: [
        "Browne and Rudolph (2005) took the measurement-based route. Instead of making gates near-deterministic, they build a large entangled cluster state first and then compute by single-photon measurements. Their building block is a fusion gate: a parity measurement on one photon from each of two small clusters, made with a polarising beam splitter and detectors. Type-I fusion succeeds with probability 1/2 and joins two linear clusters; a failure measures the photons in the computational basis and splits a qubit off, which is wasteful but known.",
        "They give the bookkeeping explicitly. Two Bell pairs fuse into a three-qubit cluster with probability 1/2, so a three-qubit cluster costs 4 Bell pairs on average. Fusing three-qubit clusters onto a growing chain adds two qubits on success and loses one on failure, an average gain of half a qubit per attempt, so a long linear cluster costs about 7 Bell pairs per qubit. Building five-qubit clusters first costs 14 Bell pairs each. Their type-II fusion, used to join chains into two-dimensional clusters, also succeeds half the time. With redundantly encoded qubits, a failure acts as σx measurements that leave both clusters usable, so the fusion can be re-attempted at once; on average it takes two attempts.",
      ],
    },
    {
      h: "Where the field went",
      p: [
        "The cluster-state approach led to fusion-based quantum computing (FBQC), in which every qubit is created in a small resource state of fixed size and then consumed by fusions whose failures and photon losses are treated by the error-correcting code (Bartolucci et al.). The hardware requirements in every version are the same three items: sources that produce identical single photons on demand, low-loss circuits of beam splitters and phase shifters, and efficient detectors, ideally with fast feed-forward. The pages on single-photon sources, beam splitters and single-photon detectors cover the numbers for each.",
      ],
      table: {
        head: ["Scheme", "Key probabilistic step", "Success probability", "Source"],
        rows: [
          ["KLM NS gate", "NS on one mode", "1/4", "Kok et al."],
          ["KLM teleported CZ", "two teleportations with |t_n⟩", "n²/(n + 1)²", "Kok et al."],
          ["Ralph et al. CNOT", "post-selected", "1/9", "Kok et al."],
          ["Browne–Rudolph fusion", "type-I or type-II fusion", "1/2", "Browne and Rudolph"],
          ["Boosted fusion", "fusion with an extra Bell pair", "3/4 (25% failure)", "Bartolucci et al."],
        ],
        caption: "Success probabilities as reported in the cited sources.",
      },
    },
  ],
  workedExamples: [
    {
      title: "How fast does KLM's success probability approach one?",
      setup: "Compute n/(n + 1) for one teleportation and n²/(n + 1)² for a two-qubit gate, for n = 1, 2, 3, 10 and 100.",
      steps: [
        "n = 1: 0.50 and 0.25.",
        "n = 2: 0.667 and 0.444.",
        "n = 3: 0.75 and 0.563.",
        "n = 10: 0.909 and 0.826.",
        "n = 100: 0.990 and 0.980.",
      ],
      result: "The failure probability falls only as about 2/n for a gate, so high success needs large entangled resources. This slow convergence is why later schemes moved to fusion with error correction. QuantumAtlas arithmetic.",
    },
    {
      title: "Single photons per cluster qubit (Browne–Rudolph bookkeeping)",
      setup: "Browne and Rudolph note that a Bell pair can be made from four single photons with probability 3/16, and that a long linear cluster costs about 7 Bell pairs per qubit. How many single photons does that imply?",
      steps: [
        "Expected attempts per Bell pair: 16/3 = 5.33.",
        "Photons per Bell pair: 4 × 5.33 = 21.3.",
        "Photons per cluster qubit: 7 × 21.3 ≈ 149.",
        "A five-qubit cluster at 14 Bell pairs: 14 × 21.3 ≈ 299 photons.",
      ],
      result: "Roughly 150 single photons for each qubit of a linear cluster, if Bell pairs are made this way and nothing else is lost. QuantumAtlas arithmetic from the paper's numbers; it ignores loss and source inefficiency, which make it worse.",
    },
    {
      title: "Why boosted fusion matters",
      setup: "If a small cluster needs four independent fusions to succeed, compare plain fusion (failure 50%) with boosted fusion (failure 25%, Bartolucci et al.) and a hypothetical 12.5%.",
      steps: [
        "Plain: 0.5⁴ = 0.0625.",
        "Boosted: 0.75⁴ = 0.316.",
        "12.5% failure: 0.875⁴ = 0.586.",
        "For six fusions: 0.016, 0.178 and 0.449.",
      ],
      result: "Halving the failure probability raises the chance of a six-fusion success eleven-fold. QuantumAtlas arithmetic.",
    },
    {
      title: "Teleportation failures are heralded",
      setup: "In KLM teleportation, Kok et al. explain that counting zero or n + 1 photons signals failure. For n = 3, what fraction of attempts fail, and does the computer know which ones?",
      steps: [
        "Success probability 3/4, so 1/4 of attempts fail.",
        "Each failure shows up as a specific photon count, so it is known immediately.",
        "In a failure, the qubit has been measured in the computational basis, which is why KLM add error correction on top.",
      ],
      result: "One in four attempts fails at n = 3, but never silently.",
    },
  ],
  practice: [
    { q: "What three hardware ingredients does KLM require?", a: "Single-photon sources, passive linear optics (beam splitters and phase shifters) and photodetectors, plus feed-forward of detector results." },
    { q: "With n = 4, what is the success probability of a teleported two-qubit gate?", a: "(4/5)² = 0.64." },
    { q: "Why does a dual-rail qubit make single-qubit gates easy?", a: "A single-qubit gate is just a 2 × 2 unitary on two modes, which a beam splitter and phase shifter implement directly." },
    { q: "What happens to a type-I fusion when it fails?", a: "The two photons are measured in the computational basis, which removes a qubit from the cluster, but the failure is heralded." },
    { q: "Why are optical Kerr gates not used for single photons?", a: "The nonlinearity is extremely weak at the single-photon level (Kok et al. quote χ⁽³⁾ of order 10⁻²² m²V⁻²)." },
  ],
  tryIt: [
    { label: "Photonic Qubit Lab", href: "/photonic-lab" },
    { label: "Guide: the nonlinear sign gate and KLM", href: "/photonic-lab/the-nonlinear-sign-gate-and-klm" },
    { label: "Guide: fusion and measurement-based photonic computing", href: "/photonic-lab/fusion-and-measurement-based-photonic-computing" },
  ],
  sources: [
    { label: "E. Knill, R. Laflamme and G. J. Milburn, “Efficient linear optics quantum computation” (arXiv:quant-ph/0006088)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/0006088" },
    { label: "P. Kok et al., “Linear optical quantum computing”, Rev. Mod. Phys. 79, 135 (2007)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of encodings, Kerr strength, NS and teleportation success probabilities.", href: "https://arxiv.org/abs/quant-ph/0512071" },
    { label: "D. E. Browne and T. Rudolph, “Resource-efficient linear optical quantum computation”, Phys. Rev. Lett. 95, 010501 (2005)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of fusion probabilities and Bell-pair counts.", href: "https://arxiv.org/abs/quant-ph/0405157" },
    { label: "S. Bartolucci et al., “Fusion-based quantum computation” (arXiv:2101.09310)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 25% boosted fusion failure.", href: "https://arxiv.org/abs/2101.09310" },
    { label: "QuantumAtlas calculation", note: "Success-probability tables and photon counts computed with NumPy on 9 December 2026." },
  ],
};
