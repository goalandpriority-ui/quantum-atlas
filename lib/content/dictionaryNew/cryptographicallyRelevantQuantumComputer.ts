import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const cryptographicallyRelevantQuantumComputer: DictionaryTerm = {
  slug: "cryptographically-relevant-quantum-computer",
  term: "Cryptographically Relevant Quantum Computer (CRQC)",
  shortDefinition: "A fault-tolerant quantum computer large and reliable enough to run Shor's algorithm against key sizes actually used today, such as 2048-bit RSA or 256-bit elliptic-curve keys, in a practical time. Published estimates have fallen from about 20 million noisy qubits (2019) to under one million (2025) for RSA-2048. No such machine exists yet.",
  category: "Cryptography & Communication",
  definition: "Shor's algorithm breaks RSA, Diffie–Hellman and elliptic-curve cryptography in polynomial time, but only on a quantum computer that can carry out billions of error-free logical operations. The phrase 'cryptographically relevant quantum computer' marks the threshold that matters for security: a machine that can break a deployed key size within hours or days rather than centuries. Whether a machine qualifies depends on the number of physical qubits, their error rates, the error-correction code, the speed of the error-correction cycle and the speed of the classical control system. Researchers express the requirement as resource estimates: given assumptions about the hardware, how many qubits and how much time does it take to factor a 2048-bit number or recover a 256-bit elliptic-curve key? These estimates have dropped repeatedly as algorithms and error-correction techniques improved. A Google estimate from 2019 needed 20 million noisy qubits for eight hours; a 2025 update by one of its authors needs fewer than a million qubits for under a week. The planning question for organisations is not whether a CRQC exists today, but whether data they encrypt now must stay secret beyond the time one might arrive, which is the logic of harvest-now-decrypt-later attacks and Mosca's inequality.",
  technicalDefinition: "There is no single numeric definition; the threshold is set by a target problem and a time budget. For RSA-n, Gidney and Ekerå (arXiv:1905.09749) give an abstract-circuit cost of 3n + 0.002n lg n logical qubits and 0.3n³ + 0.0005n³ lg n Toffoli gates, and estimate 20 million physical qubits and about 8 hours for n = 2048, assuming a planar nearest-neighbour grid, physical gate error 10⁻³, surface-code cycle time 1 μs and reaction time 10 μs. Gidney (arXiv:2505.15917), with the same physical assumptions, uses approximate residue arithmetic, yoked surface codes for idle qubits and magic state cultivation to reach 1,399 logical qubits and 6.5 × 10⁹ Toffoli gates, 897,864 physical qubits and under a week of runtime. For elliptic curves over n-bit prime fields, Roetteler, Naehrig, Svore and Lauter (arXiv:1706.06752) give at most 9n + 2⌈log₂ n⌉ + 10 logical qubits and 448n³ log₂ n + 4090n³ Toffoli gates; for P-256 this is 2,330 logical qubits and about 1.26 × 10¹¹ Toffoli gates.",
  analogy: "A lock is safe from a thief who has to try every key, but not from one with a master key machine. Today's quantum computers are a few parts of that machine on a workbench. A CRQC is the assembled machine, fast and reliable enough to open a real lock before the owner notices.",
  useCases: [
    "Setting deadlines for migrating to post-quantum cryptography",
    "Assessing harvest-now-decrypt-later risk for long-lived secrets",
    "Benchmarking quantum hardware roadmaps against a concrete, security-relevant target",
    "Comparing attack costs for RSA, finite-field and elliptic-curve cryptography",
  ],
  relatedTerms: [
    { slug: "shors-algorithm", term: "Shor's Algorithm" },
    { slug: "resource-estimation", term: "Resource Estimation" },
    { slug: "post-quantum-cryptography", term: "Post-Quantum Cryptography" },
    { slug: "harvest-now-decrypt-later", term: "Harvest Now, Decrypt Later" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
    { slug: "logical-qubit", term: "Logical Qubit" },
  ],
  misconceptions: [
    "Qubit count alone does not make a CRQC. Gidney and Ekerå's estimate assumes specific error rates (10⁻³), cycle times (1 μs) and reaction times (10 μs); a machine with more qubits but worse errors or slower cycles would need far more.",
    "More Toffoli gates do not always mean a worse estimate. Gidney's 2025 design uses 2.5 times more Toffolis than the 2019 one but 22 times fewer physical qubits; its runtime grows mainly because it uses fewer magic-state factories.",
    "Elliptic-curve keys are not safer than RSA against a CRQC. Roetteler et al. find P-256 needs fewer logical qubits (2,330) than RSA-3072 (6,146), so ECC may fall first.",
    "Lower estimates are not hype by default; they come from published algorithmic improvements. But each rests on stated hardware assumptions that have not yet been demonstrated at scale.",
  ],
  comparison: [
    "CRQC vs today's error-correction demonstrations: the 2024 Google experiment ran one distance-7 logical memory on a 105-qubit processor; a CRQC needs over a thousand logical qubits running Toffoli gates for hours or days.",
    "CRQC for RSA vs for ECC: ECC uses smaller numbers, so fewer logical qubits; Roetteler et al. give 2,330 for P-256 versus 6,146 for RSA-3072.",
    "2D-local vs non-local architectures: Litinski estimates that non-local connections cut the cost per 256-bit ECC key by a factor of 300–700, from one key per 38 hours to one per 10 minutes.",
    "Logical vs physical qubit counts: Gidney (2025) uses 1,399 logical qubits for RSA-2048 but 897,864 physical qubits once error correction and magic-state production are included.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "RSA-2048, 2019 estimate", value: "20 million noisy qubits, about 8 hours (Gidney–Ekerå, arXiv:1905.09749)" },
    { label: "RSA-2048, 2025 estimate", value: "Under 1 million noisy qubits (897,864), under a week (Gidney, arXiv:2505.15917)" },
    { label: "Shared hardware assumptions", value: "Gate error 10⁻³, 1 μs surface-code cycle, 10 μs reaction time, 2D nearest-neighbour grid" },
    { label: "ECC P-256 logical cost", value: "2,330 logical qubits, about 1.26 × 10¹¹ Toffoli gates (Roetteler et al. 2017)" },
    { label: "Error correction demonstrated (2024)", value: "Distance-7 surface code, 0.143% error per cycle, Λ = 2.14 (Google, arXiv:2408.13687)" },
  ],
  article: [
    {
      h: "How the estimates have moved",
      p: [
        "A resource estimate turns Shor's algorithm into a concrete circuit, counts its logical qubits and non-Clifford gates (Toffoli or T gates), and then lays it out on an error-corrected architecture to get physical qubits and time. Gidney and Ekerå's 2019 paper (arXiv:1905.09749) combined techniques from Shor 1994 through Gidney 2019, including the Ekerå–Håstad variant of period finding, and estimated that RSA-2048 could be factored in about 8 hours with 20 million noisy qubits. They describe their spacetime volume as a hundredfold less than comparable earlier estimates.",
        "In 2025 Gidney (arXiv:2505.15917) kept the same physical assumptions and cut the qubit count by a factor of about 22. The main changes, in his words, are approximate residue arithmetic (from Chevignard, Fouque and Schrottenloher 2024), storing idle logical qubits in denser yoked surface codes and producing magic states by cultivation rather than large distillation factories. The price is a longer runtime: more Toffoli gates (6.5 × 10⁹ versus 2.6 × 10⁹) and fewer factories, giving under a week instead of 8 hours.",
        "Elliptic-curve cryptography has its own line of estimates. Roetteler, Naehrig, Svore and Lauter (arXiv:1706.06752) simulated reversible point-addition circuits for the NIST curves and give 2,330 logical qubits and about 1.26 × 10¹¹ Toffoli gates for P-256. Litinski (arXiv:2306.08585), for a photonics-inspired architecture with non-local connections, estimates one 256-bit key every 10 minutes with 6,000 modules of 1,152 physical qubits each, against one key every 38 hours for a strictly 2D-local device.",
      ],
      table: {
        head: ["Target", "Paper", "Logical qubits", "Toffoli gates", "Physical qubits", "Time"],
        rows: [
          ["RSA-2048", "Gidney–Ekerå 2019", "≈ 6,189 (3n + 0.002n lg n)", "≈ 2.6 × 10⁹", "20 million", "≈ 8 hours"],
          ["RSA-2048", "Gidney 2025", "1,399", "6.5 × 10⁹", "897,864", "< 1 week"],
          ["RSA-3072", "Roetteler et al. 2017 (comparison)", "6,146", "1.86 × 10¹³", "—", "—"],
          ["ECC P-256", "Roetteler et al. 2017", "2,330", "≈ 1.26 × 10¹¹", "—", "—"],
          ["ECC 256-bit", "Litinski 2023 (active volume)", "—", "50 million per key (title)", "6,000 × 1,152", "1 key / 10 min"],
        ],
        caption: "From the opened arXiv papers. The Gidney–Ekerå logical-qubit and Toffoli figures are QuantumAtlas evaluations of their formulas at n = 2048.",
      },
    },
    {
      h: "What the hardware has shown so far",
      p: [
        "Every estimate above assumes surface-code error correction below threshold: adding more physical qubits per logical qubit must reduce the logical error rate. Google Quantum AI and collaborators (arXiv:2408.13687) reported this in 2024: a distance-7 surface code using 101 qubits on a 105-qubit processor, with a logical error of 0.143% per cycle and a suppression factor Λ = 2.14 each time the distance increased by two. The logical qubit outlived the best physical qubit by a factor of 2.4, and real-time decoding ran with an average latency of 63 μs at distance 5, with a 1.1 μs cycle time.",
        "This is one logical memory, not a computer running thousands of logical qubits and billions of Toffoli gates. Gidney's 2025 estimate targets a logical error rate of 10⁻¹⁵ per logical qubit per round, so that a 12-hour shot over fewer than 1,600 logical qubits succeeds about 93% of the time. The gap between 10⁻³ per cycle today and 10⁻¹⁵ is what code distance, physical error rates and qubit count have to close.",
        "The estimates also assume a 10 μs reaction time: the classical decoder must respond to measurements that fast. The 2024 experiment's 63 μs average decoder latency at distance 5 shows this is a live engineering constraint, not a detail. QuantumAtlas note: the comparison of 63 μs with the assumed 10 μs is ours; the two papers measure related but not identical quantities.",
      ],
    },
    {
      h: "Why the timing matters now",
      p: [
        "Pirandola et al.'s review of quantum cryptography (arXiv:1906.01645) states Mosca's inequality: let x be the number of years data must remain secret, y the years needed to migrate infrastructure to quantum-safe cryptography, and z the years until a large quantum computer is built. If x + y > z, there is reason to worry.",
        "The point is that an attacker can record encrypted traffic today and decrypt it once a CRQC exists. QuantumAtlas reading of the inequality: some data must stay confidential for decades, and migrating large systems takes years, so a falling resource estimate matters well before any CRQC exists.",
        "No one can give z with confidence, and this entry does not try. What can be said from the opened sources is the size of the target: on the order of a million physical qubits at 10⁻³ error, running for days, with error correction working at scales far beyond the one logical memory demonstrated in 2024.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Evaluating the Gidney–Ekerå formulas at n = 2048",
      setup: "Abstract-circuit costs from arXiv:1905.09749: logical qubits 3n + 0.002n lg n; Toffolis 0.3n³ + 0.0005n³ lg n; measurement depth 500n² + n² lg n. lg 2048 = 11.",
      steps: [
        "Logical qubits: 3 × 2048 + 0.002 × 2048 × 11 = 6,144 + 45 = 6,189.",
        "n³ = 8.59 × 10⁹. Toffolis: 0.3 × 8.59 × 10⁹ + 0.0005 × 8.59 × 10⁹ × 11 = 2.58 × 10⁹ + 4.7 × 10⁷ ≈ 2.62 × 10⁹.",
        "Measurement depth: 500 × 2048² + 2048² × 11 = 2.10 × 10⁹ + 4.6 × 10⁷ ≈ 2.14 × 10⁹.",
        "Gidney 2025 uses 1,399 logical qubits (4.4 times fewer) but 6.5 × 10⁹ Toffolis (2.5 times more).",
      ],
      result: "The 2025 estimate trades more gates for far fewer qubits; physical qubits fall from 20 million to 897,864, about 22 times fewer. QuantumAtlas calculation.",
    },
    {
      title: "Checking the P-256 Toffoli count",
      setup: "Roetteler et al. bound: 448n³ log₂ n + 4090n³ Toffoli gates and 9n + 2⌈log₂ n⌉ + 10 qubits, with n = 256.",
      steps: [
        "n³ = 1.68 × 10⁷, log₂ n = 8.",
        "448 × 1.68 × 10⁷ × 8 = 6.01 × 10¹⁰; 4090 × 1.68 × 10⁷ = 6.86 × 10¹⁰.",
        "Sum: about 1.29 × 10¹¹, an upper bound consistent with the paper's interpolated 1.26 × 10¹¹.",
        "Qubits: 9 × 256 + 2 × 8 + 10 = 2,330, matching the paper.",
      ],
      result: "Breaking a 256-bit elliptic-curve key needs fewer logical qubits than RSA-2048 under the 2019 construction (2,330 vs about 6,189), but more Toffoli gates. QuantumAtlas calculation.",
    },
    {
      title: "How far is 10⁻¹⁵ from the 2024 memory?",
      setup: "Illustrative extrapolation only. Start from the 2024 distance-7 result (0.143% per cycle, Λ = 2.14) and assume Λ stays constant as distance grows, which no paper claims.",
      steps: [
        "Each +2 in distance divides the logical error by 2.14.",
        "To go from 1.43 × 10⁻³ to 10⁻¹⁵ is a factor of 1.43 × 10¹².",
        "Steps needed: ln(1.43 × 10¹²)/ln(2.14) ≈ 28.0/0.761 ≈ 37, so distance about 7 + 2 × 37 = 81.",
        "Using the 2(d + 1)² physical qubits per logical qubit that Gidney assumes for normal ('hot') storage, d = 81 means 2 × 82² ≈ 13,400 physical qubits per logical qubit.",
        "Gidney's 2025 design reaches 10⁻¹⁵ with much smaller patches because it assumes a uniform 0.1% physical error rate, which gives a larger Λ than the 2024 hardware.",
      ],
      result: "With 2024-level Λ, a CRQC would need far larger codes than published estimates assume; better physical error rates are as important as more qubits. QuantumAtlas calculation with an illustrative assumption.",
    },
  ],
  practice: [
    {
      q: "What logical qubit count does Gidney–Ekerå's formula give for RSA-1024 (lg 1024 = 10)?",
      a: "3 × 1024 + 0.002 × 1024 × 10 = 3,072 + 20.5 ≈ 3,093.",
    },
    {
      q: "Name three hardware assumptions shared by the 2019 and 2025 RSA-2048 estimates.",
      a: "Physical gate error 10⁻³ (0.1%), surface-code cycle time 1 μs, control reaction time 10 μs, on a square grid with nearest-neighbour connections.",
    },
    {
      q: "State Mosca's inequality.",
      a: "If x + y > z, worry: x is how long data must stay secret, y the migration time, z the time until a large quantum computer exists.",
    },
    {
      q: "Why can ECC keys fall to a smaller quantum computer than RSA keys of similar classical security?",
      a: "Roetteler et al. cite NIST's 2016 view that a 256-bit curve resists classical attack about as well as RSA-3072. ECC uses much smaller numbers, so Shor's algorithm needs fewer logical qubits: 2,330 for P-256 versus 6,146 for RSA-3072 in Roetteler et al.",
    },
    {
      q: "What logical error per cycle did the 2024 distance-7 surface code achieve?",
      a: "0.143% ± 0.003% per cycle, with Λ = 2.14.",
    },
  ],
  tryIt: [
    { label: "Shor Resource Lab", href: "/shor-resource-lab" },
    { label: "Guide: what the published estimates say", href: "/shor-resource-lab/what-the-published-estimates-say-and-where-this-model-differs" },
    { label: "Post-Quantum Crypto Lab", href: "/post-quantum-crypto-lab" },
  ],
  sources: [
    {
      label: "Gidney and Ekerå, How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits, arXiv:1905.09749",
      note: "arXiv abstract page and PDF opened 9 December 2026. Assumptions, cost formulas, 20 million qubits and 8 hours, hundredfold reduction.",
      href: "https://arxiv.org/abs/1905.09749",
    },
    {
      label: "Gidney, How to factor 2048 bit RSA integers with less than a million noisy qubits, arXiv:2505.15917",
      note: "arXiv abstract page and PDF opened 9 December 2026. Techniques, 1,399 logical qubits, 6.5 × 10⁹ Toffolis (Table 5), 897,864 physical qubits, 10⁻¹⁵ target, 93.3% shot success.",
      href: "https://arxiv.org/abs/2505.15917",
    },
    {
      label: "Roetteler, Naehrig, Svore and Lauter, Quantum resource estimates for computing elliptic curve discrete logarithms, arXiv:1706.06752",
      note: "arXiv abstract page and PDF opened 9 December 2026. Qubit and Toffoli bounds, P-256 and RSA-3072 figures.",
      href: "https://arxiv.org/abs/1706.06752",
    },
    {
      label: "Litinski, How to compute a 256-bit elliptic curve private key with only 50 million Toffoli gates, arXiv:2306.08585",
      note: "arXiv abstract page and PDF opened 9 December 2026. Active-volume architecture, one key per 10 minutes vs 38 hours.",
      href: "https://arxiv.org/abs/2306.08585",
    },
    {
      label: "Google Quantum AI and collaborators, Quantum error correction below the surface code threshold, arXiv:2408.13687",
      note: "arXiv abstract page and PDF opened 9 December 2026. Distance-7 code, 0.143% per cycle, Λ = 2.14, 2.4× break-even, 63 μs decoder latency.",
      href: "https://arxiv.org/abs/2408.13687",
    },
    {
      label: "Pirandola et al., Advances in quantum cryptography, arXiv:1906.01645",
      note: "arXiv abstract page and PDF opened 9 December 2026. Statement of Mosca's inequality.",
      href: "https://arxiv.org/abs/1906.01645",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Formula evaluations at n = 2048 and n = 256, and the illustrative code-distance extrapolation, computed with NumPy on 9 December 2026.",
    },
  ],
};
