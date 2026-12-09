import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const layerFidelity: DictionaryTerm = {
  slug: "layer-fidelity",
  term: "Layer Fidelity",
  shortDefinition: "A scalable benchmark that measures the fidelity of a full layer of two-qubit gates connecting N qubits, such as a 100-qubit chain, with all gates running in parallel. It is built from simultaneous randomized benchmarking of disjoint gate layers, so it captures crosstalk, and it can be normalised to an error per layered gate (EPLG).",
  category: "Benchmarks & Metrics",
  definition: "Quantum volume, a common benchmark, asks whether a device can run random square circuits of a given size, and answers pass or fail. McKay and colleagues at IBM point out two weaknesses for large processors: it tends to probe the best subset of qubits, and a pass/fail result does not reflect steady improvements or say how well a large algorithm will run. Layer fidelity measures something continuous and directly useful: how likely is it that one layer of two-qubit gates spanning N connected qubits runs without error? The layer is split into a few sub-layers whose gates do not share qubits, each sub-layer is benchmarked with randomized benchmarking while all its gates run at once, and the fidelities of all gates and idle qubits are multiplied together. Because the gates run simultaneously, crosstalk between neighbours is included. Dividing out the number of gates gives an error per layered gate (EPLG), a single number that can be compared across devices and chain lengths. IBM reported layer fidelities on 80- and 100-qubit chains of its Eagle and Heron processors in 2023.",
  technicalDefinition: "McKay et al. (arXiv:2311.05933) choose a connected set of two-qubit gates {U_ij} on N qubits (typically a 1D chain), split it into M disjoint layers (two for a chain), and run simultaneous direct randomized benchmarking on each layer, including the idle qubits. Each decay α gives a process fidelity F = [1 + (d² − 1)α]/d², with d = 4 for two-qubit and d = 2 for one-qubit decays. The layer fidelity is LF = ∏_m ∏_j F_(j,m) and the error per layered gate is EPLG = 1 − LF^(1/n_2q), where n_2q is the number of two-qubit gates (N − 1 for a chain). They relate LF to the error-mitigation cost parameter γ of a Pauli–Lindblad noise model; for depolarising noise γ ≈ 1/LF² over the measured disjoint layers.",
  analogy: "Measuring a relay team rather than timing each runner alone. A runner who is fast alone may stumble when a teammate is running in the next lane. Layer fidelity times everyone running at once across the whole track, then divides by the number of handovers to give a 'per-handover' quality that does not depend on how long the relay is.",
  useCases: [
    "Comparing large processors on a continuous, size-normalised quality number (EPLG)",
    "Finding the best long chain of qubits for a wide circuit on a given device",
    "Estimating the sampling cost of error mitigation for layered circuits",
    "Detecting crosstalk that isolated two-qubit benchmarking misses",
  ],
  relatedTerms: [
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "process-fidelity", term: "Process Fidelity" },
    { slug: "cycle-benchmarking", term: "Cycle Benchmarking" },
    { slug: "quantum-volume", term: "Quantum Volume" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "quantum-error-mitigation", term: "Quantum Error Mitigation" },
    { slug: "heavy-hex-lattice", term: "Heavy-Hex Lattice" },
    { slug: "clops", term: "CLOPS" },
  ],
  misconceptions: [
    "A layer fidelity of 0.2 does not mean gates are 80% wrong. It is the probability that a layer of about 100 gates all succeed; the per-gate error (EPLG) is about 1.7%.",
    "EPLG is not the same as the backend-reported two-qubit error. McKay et al. compare layered (simultaneous) errors with isolated ones and use the difference to show the effect of crosstalk.",
    "Layer fidelity is not a replacement for every benchmark. McKay et al. place it in a suite of benchmarks covering quality, speed and scale, which also includes quantum volume and the speed benchmark CLOPS.",
    "Measuring every possible chain is not required. They note it is impossible to measure all 100-qubit chains on a 127-qubit device and describe a heuristic for choosing and measuring sub-chains.",
  ],
  comparison: [
    "Layer fidelity vs quantum volume: QV is pass/fail on the best subset; layer fidelity is continuous and spans many qubits (McKay et al.).",
    "Layer fidelity vs isolated two-qubit RB: isolated RB runs one pair at a time; layer fidelity runs disjoint layers simultaneously, so crosstalk appears in the numbers.",
    "Layer fidelity vs cycle benchmarking: both measure many-qubit layers; layer fidelity combines simultaneous direct RB on disjoint sub-layers into a product, CB repeats one cycle dressed with random Paulis.",
    "EPLG vs layer fidelity: LF depends on chain length; EPLG = 1 − LF^(1/n_2q) is normalised per gate and can be compared across lengths.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced by", value: "McKay, Hincks, Pritchett, Carroll, Govia, Merkel (IBM Quantum), arXiv:2311.05933" },
    { label: "Definitions", value: "LF = ∏ F_j over all gates and idles; EPLG = 1 − LF^(1/n_2q)" },
    { label: "Eagle (ibm_sherbrooke)", value: "LF 0.26 (N = 80), 0.19 (N = 100); EPLG 1.7 × 10⁻²" },
    { label: "Heron (ibm_montecarlo)", value: "LF 0.61 (N = 80), 0.26 (N = 100); EPLG 6.2 × 10⁻³ and 1.2 × 10⁻²" },
    { label: "Link to mitigation", value: "γ ≈ 1/LF² for depolarising noise" },
  ],
  article: [
    {
      h: "The protocol",
      p: [
        "Step one is to choose a set of two-qubit gates that connects N qubits; with arbitrary single-qubit gates added, this forms a universal set on those qubits. On a 1D chain the natural choice is every nearest-neighbour pair. Step two splits the set into disjoint layers whose gates share no qubits: for a chain, the gates on bonds (1,2), (3,4), … form one layer and (2,3), (4,5), … the other. Qubits not used in a layer are idle and are also benchmarked.",
        "Step three runs simultaneous direct randomized benchmarking on each disjoint layer, so every pair and every idle qubit gives its own decay, but all are measured with their neighbours active. Step four converts each decay α into a process fidelity and multiplies them all. McKay et al. recommend long 1D chains as the densest layout to measure and note that, for other geometries, the number of disjoint layers needed is an edge-colouring problem; Vizing's theorem guarantees no more than the graph's degree plus one.",
      ],
      formula: [
        "F_j = [1 + (d² − 1)·α_j] / d²   (d = 4 for a pair, d = 2 for an idle qubit)",
        "LF = ∏_(m=1..M) ∏_j F_(j,m)",
        "EPLG = 1 − LF^(1/n_2q),   n_2q = N − 1 for a chain",
      ],
    },
    {
      h: "Measured values on Eagle and Heron",
      p: [
        "McKay et al. measured chains up to 100 qubits on a 127-qubit fixed-coupling Eagle processor (ibm_sherbrooke) and a 133-qubit tunable-coupling Heron processor (ibm_montecarlo). For 80- and 100-qubit chains they report the values in the table. They also compared the individual gate errors from the layered measurement with the errors reported for isolated gates on the same chain, as a way to see the impact of crosstalk.",
        "They describe a practical procedure: pick a set of long chains, measure the longest, and extract shorter sub-chains from the same data (for example, 150 sub-chains of length 50 from a 100-qubit set), then convert to EPLG and plot against chain length.",
      ],
      table: {
        head: ["Processor", "N = 80: LF", "N = 100: LF", "EPLG (80 / 100)"],
        rows: [
          ["127-qubit Eagle, ibm_sherbrooke", "0.26", "0.19", "1.7 × 10⁻² / 1.7 × 10⁻²"],
          ["133-qubit Heron, ibm_montecarlo", "0.61", "0.26", "6.2 × 10⁻³ / 1.2 × 10⁻²"],
        ],
        caption: "From the abstract of McKay et al., arXiv:2311.05933 (November 2023). Device performance changes over time; these are the values reported then.",
      },
    },
    {
      h: "From layer fidelity to error-mitigation cost",
      p: [
        "McKay et al. link layer fidelity to γ, a quantity defined from the Pauli–Lindblad model of Pauli-twirled noise, which they describe as usable to estimate how many circuits error mitigation needs. Measuring γ directly requires learning many Pauli error rates; for depolarising noise they derive γ ≈ 1/LF² over the disjoint layers used to measure LF, and give a depth-one estimate γ = (1 − EPLG)^(−N_γ) for an N_γ-qubit layer. A single, quickly measured LF therefore doubles as a rough forecast of how expensive it will be to mitigate errors in a layered circuit.",
      ],
      formula: ["γ ≈ 1 / LF²   (depolarising noise)", "γ_(δ=1) = (1 − EPLG)^(−N_γ)"],
    },
  ],
  workedExamples: [
    {
      title: "From layer fidelity to EPLG",
      setup: "Recompute EPLG from the rounded LF values in the abstract, with n_2q = N − 1.",
      steps: [
        "Eagle, N = 80: 1 − 0.26^(1/79) = 0.0169.",
        "Eagle, N = 100: 1 − 0.19^(1/99) = 0.0166.",
        "Heron, N = 80: 1 − 0.61^(1/79) = 0.0062.",
        "Heron, N = 100: 1 − 0.26^(1/99) = 0.0135.",
      ],
      result: "Three of the four match the quoted EPLGs (1.7 × 10⁻², 1.7 × 10⁻², 6.2 × 10⁻³). The Heron 100-qubit value comes out as 1.35 × 10⁻² against the quoted 1.2 × 10⁻²; LF is given to two digits only, and a small change in LF moves EPLG noticeably at this length. QuantumAtlas calculation.",
    },
    {
      title: "From an RB decay to a process fidelity",
      setup: "Convert RB decay parameters to process fidelities with F = [1 + (d² − 1)α]/d² for a pair (d = 4) and an idle qubit (d = 2), for α = 0.99, 0.995, 0.999.",
      steps: [
        "Pair: α = 0.99 → F = (1 + 15 × 0.99)/16 = 0.9906; α = 0.995 → 0.9953; α = 0.999 → 0.99906.",
        "Idle qubit: α = 0.99 → (1 + 3 × 0.99)/4 = 0.9925; 0.995 → 0.99625; 0.999 → 0.99925.",
      ],
      result: "For the same α, the two-qubit process fidelity is slightly lower because the decay is spread over 15 rather than 3 non-trivial directions. QuantumAtlas arithmetic.",
    },
    {
      title: "What EPLG means for mitigating a deep circuit",
      setup: "Use γ_(δ=1) = (1 − EPLG)^(−N) for a 100-qubit, depth-one layer and compare EPLG = 0.017 and 0.0062. Then, as an illustration, assume γ multiplies across 20 such layers.",
      steps: [
        "EPLG 0.017: γ = 0.983^(−100) = 5.6 per layer; over 20 layers 5.6²⁰ ≈ 7.8 × 10¹⁴.",
        "EPLG 0.0062: γ = 0.9938^(−100) = 1.86 per layer; over 20 layers ≈ 2.5 × 10⁵.",
      ],
      result: "A factor of under three in EPLG becomes a factor of about 3 × 10⁹ in γ after 20 layers, which is why small gains in per-gate error matter enormously for error-mitigated experiments at the 100-qubit scale. Illustrative; QuantumAtlas calculation using McKay et al.'s Eq. 8 and the assumption that γ multiplies across layers.",
    },
  ],
  practice: [
    { q: "Why must the gate layer be split into disjoint layers?", a: "Randomized benchmarking is run simultaneously on gates that share no qubits; each disjoint layer then gives an independent decay per pair and per idle qubit." },
    { q: "A 50-qubit chain has LF = 0.5. What is the EPLG?", a: "1 − 0.5^(1/49) ≈ 0.0140." },
    { q: "Why is layer fidelity sensitive to crosstalk while isolated RB is not?", a: "All gates in a disjoint layer run at the same time, so errors caused by neighbouring operations are included." },
    { q: "What is the approximate γ for LF = 0.61 under depolarising noise?", a: "1/0.61² ≈ 2.7." },
    { q: "What two weaknesses of quantum volume does McKay et al.'s paper point out?", a: "It focuses on the best subset of qubits rather than average performance over many, and it is pass/fail rather than continuous." },
  ],
  tryIt: [
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
    { label: "Quantum Volume Lab", href: "/quantum-volume-lab" },
    { label: "What quantum volume does not tell you (guide)", href: "/quantum-volume-lab/what-quantum-volume-does-not-tell-you" },
  ],
  sources: [
    { label: "D. C. McKay, I. Hincks, E. J. Pritchett, M. Carroll, L. C. G. Govia, S. T. Merkel, “Benchmarking Quantum Processor Performance at Scale”, arXiv:2311.05933", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the protocol, the LF and EPLG definitions, the Eagle and Heron values, the γ relations (Eqs. 5–9), the sub-chain procedure and the comments on quantum volume.", href: "https://arxiv.org/abs/2311.05933" },
    { label: "QuantumAtlas calculation", note: "EPLG recomputations, α-to-F conversions and γ estimates computed with NumPy on 9 December 2026. The 20-layer extrapolation is illustrative." },
  ],
};
