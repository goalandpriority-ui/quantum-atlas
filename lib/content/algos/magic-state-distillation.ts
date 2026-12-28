import type { Algorithm } from "../algorithmTypes";

export const magicStateDistillationAlgorithm: Algorithm = {
  slug: "magic-state-distillation",
  name: "Magic State Distillation",
  year: "2005",
  inventor: "Sergei Bravyi and Alexei Kitaev",
  category: "foundational",
  speedupType: "none-proven",
  difficulty: 4,
  lastUpdated: "December 28, 2026",
  summary:
    "Magic state distillation turns many noisy copies of a non-Clifford resource state into fewer, much cleaner copies, using only Clifford gates, Pauli measurements and post-selection. Bravyi and Kitaev’s 2005 paper showed that this makes Clifford-only hardware universal once the raw states beat a threshold (error below about 0.173 for their 5-qubit routine and 0.141 for their 15-qubit routine); later codes, such as Bravyi and Haah’s triorthogonal family, cut the number of raw states needed per output.",
  problem:
    "An error-corrected computer can usually apply Clifford gates (H, S, CNOT) to its logical qubits with good protection, but Clifford circuits alone can be simulated efficiently on a classical computer, and the Eastin–Knill theorem rules out a code with a universal set of transversal gates. The missing gate, typically T = diag(1, e^(iπ/4)), can be applied by consuming a prepared resource state, a magic state, through gate teleportation. Directly prepared magic states carry roughly the physical error rate, perhaps 10⁻³ to 10⁻², while a program with 10⁸ T gates needs each one wrong with probability near 10⁻¹⁰. The task: from independent copies of a state ρ with error ε, and perfect Clifford operations, produce states with error below a target δ using as few copies as possible.",
  howItWorks:
    "Pick a stabilizer code whose logical action on the magic state is simple, for example a code with a transversal T gate. Use the noisy copies, one per physical qubit, so that each copy either enters the block directly or applies its T gate to one qubit of the block. Measure the code’s stabilizers. If any check reports an error, discard the whole batch. If all checks pass, decode the block with Clifford gates and keep its logical qubits as outputs. A wrong output now needs several faulty inputs arranged in one of a few patterns the checks cannot see, so the output error falls as a power of the input error: about 35ε³ for the 15-to-1 routine, 5ε² for the 5-to-1 routine and (1 + 3k)ε² per output for Bravyi and Haah’s (3k + 8)-to-k routines. Rounds are stacked, each feeding the next, until the error target is reached.",
  realWorldImpact:
    "Distillation, or a successor such as magic state cultivation, appears in published plans for large error-corrected machines, because those plans spend most of their non-Clifford budget on T or Toffoli gates. Rodriguez and colleagues (QuEra, Harvard and MIT, Nature, 2025) reported what they describe as the first distillation of logical magic states: a 5-to-1 round on colour-code qubits in a neutral-atom processor, with the output better than the input only after post-selection. Google Quantum AI’s December 2025 preprint reported cultivation of a T state on its Willow chip. Neither produced states at the 10⁻¹⁰ level large algorithms need.",
  overview: [
    "The name comes from Bravyi and Kitaev, who called the ideal resource states magic states and the purification procedure distillation. Their paper, posted to arXiv in March 2004 and published in Physical Review A in 2005, proved a striking statement: a machine that can do Clifford gates and Pauli measurements perfectly, but nothing else, becomes a universal quantum computer as soon as it can make noisy single-qubit states that point far enough along certain directions of the Bloch sphere.",
    "Two kinds of magic states appear in that paper. T-type states point along (1,1,1)/√3 and its seven Clifford relatives; H-type states point along (1,0,1)/√2 and its eleven relatives. The H-type state is Clifford-equivalent to T|+⟩, the state consumed to apply a T gate today, so modern papers call the 15-qubit routine 15-to-1 distillation of T states. The naming clash trips up many readers and is explained in the Magic States and Decoders lesson.",
    "This entry reproduces Bravyi and Haah’s published cost table by exact calculation, simulates the 5-to-1 routine used in the first hardware demonstration, and collects what experiments have and have not shown. The 15-to-1 enumeration behind 35ε³ is worked in the Magic States and Decoders lesson and only summarised here.",
  ],
  history: [
    "2004–2005: Bravyi and Kitaev introduce magic states and give two routines: a 5-qubit routine for T-type states with output error about 5ε² and success probability 1/6 at ε = 0, and a 15-qubit routine for H-type states with output error about 35ε³. They prove thresholds of ε ≈ 0.173 and ε ≈ 0.141 and leave open whether every non-stabilizer state can be distilled.",
    "2012: Meier, Eastin and Knill post a 10-to-2 routine built on the four-qubit error-detecting code, with output error about 9ε² per state. At 1% input error it costs 5.5 raw states per output against 17.4 for 15-to-1, though it suppresses errors only quadratically.",
    "2012: Bravyi and Haah introduce triorthogonal codes and a (3k + 8)-to-k family with output error about (1 + 3k)ε² per state. Its cost exponent approaches log₂3 ≈ 1.58, below log₃15 ≈ 2.47 for 15-to-1, and they report roughly a twofold saving at a target error of 10⁻¹².",
    "2018–2019: attention moves to physical qubits and code cycles. Gidney and Fowler design a CCZ factory with a catalysed conversion of one |CCZ⟩ into two |T⟩ states; Litinski shows that most qubits in a factory can use a small code distance.",
    "2023–2025: Ye and colleagues prepare logical magic states above the thresholds on Zuchongzhi 2.1 (2023); Gidney, Shutty and Jones propose cultivation (2024); Rodriguez and colleagues distil logical magic states on neutral atoms (Nature, 2025); Rosenfeld and colleagues at Google report cultivation on a superconducting chip (preprint, December 2025).",
  ],
  intuition: [
    "Think of each noisy input as a coin that lands wrong with probability ε. The code’s checks make the coins vouch for one another: if one or two are wrong, a check notices and the batch is thrown away. Only an error pattern that every check misses, and that also changes the logical state, survives into the output. If the smallest such pattern needs t wrong inputs, the output error scales like εᵗ.",
    "The price is paid twice. Each output consumes several inputs, and some batches are discarded. A good routine has a large t, few inputs per output, few undetectable patterns of the smallest size, and a high acceptance rate at the input error it will actually see. No single routine wins on all four, which is why practical factories chain different routines.",
  ],
  steps: [
    "Prepare raw magic states by injection: rotate a physical qubit into the target state and grow a code around it. Their error ε is set by the physical gates, not by the code distance.",
    "Optionally twirl each raw state with a random Clifford from its symmetry group, so its error becomes a probabilistic flip to the orthogonal magic state.",
    "Feed n raw states into a distillation code: either as the physical qubits of an encoded block (5-to-1) or as T gates applied transversally to an encoded block (15-to-1 and triorthogonal codes).",
    "Measure the stabilizers that detect the input errors. Discard the batch if any outcome is wrong.",
    "Decode with Clifford operations and keep the k logical qubits. Apply a fixed Clifford correction if the routine outputs a rotated version of the magic state, as the 5-to-1 routine does.",
    "Repeat in rounds, using the outputs of one round as inputs to the next, until the per-state error meets the program’s T-count budget. Choose the routine for each round from the input error it will see.",
  ],
  workedExample: [
    "Fresh example for this page: rebuild one row of Bravyi and Haah’s 2012 cost table from scratch. Raw states have error 1% (p = 0.01) and the target is 10⁻¹² per output. The paper’s Table 1 lists the chain 15-24-36 (one 15-to-1 round, then an 80-to-24 round, then a 116-to-36 round) with output error 10^(−12.01) at C = 187.9 raw states per output.",
    "Round 1, 15-to-1, by summing over all 2¹⁵ error patterns: acceptance 0.8601, output error 3.609 × 10⁻⁵, cost 15 ÷ 0.8601 = 17.44 raw states per output.",
    "Round 2, 80-to-24, from the 27 × 80 triorthogonal matrix G(24) of the paper’s Eq. 25: input 3.609 × 10⁻⁵, acceptance 0.9971, output 9.516 × 10⁻⁸ per state, cost 80 ÷ (24 × 0.9971) = 3.343. Running total 58.30.",
    "Round 3, 116-to-36: acceptance 0.99999, output 9.870 × 10⁻¹³, cost 3.222. Running total 187.86 raw states per output, and −log₁₀(9.870 × 10⁻¹³) = 12.006.",
    "Both numbers agree with the published 12.01 and 187.9. Two 15-to-1 rounds reach only 1.645 × 10⁻¹², just short of the target, and the cheapest chain of 15-to-1 and 10-to-2 rounds that does reach it (10-to-2, 10-to-2, 15-to-1) costs 418.0, so the triorthogonal codes save a factor of 2.2 here, which is the paper’s twofold claim.",
    "The 128-to-40 routine has an exact threshold of 0.0067, below the 1% raw error, which is why every chain in the table starts with 15-to-1 or 10-to-2. All values are my NumPy calculation (28 December 2026); more chains are traced in the deep sections.",
  ],
  complexity: [
    { label: "15-to-1 (Bravyi–Kitaev, H-type or T|+⟩)", value: "Output ≈ 35ε³, acceptance (1 + 15(1 − 2ε)⁸)/16, threshold ε ≈ 0.141; assumes independent Z-type flips on the inputs and perfect Clifford gates." },
    { label: "5-to-1 (Bravyi–Kitaev, T-type)", value: "Output ≈ 5ε², acceptance 1/6 at ε = 0, so about 30 inputs per output; threshold ε = (1 − √(3/7))/2 ≈ 0.173; same assumptions, inputs twirled." },
    { label: "10-to-2 (Meier–Eastin–Knill)", value: "Output ≈ 9ε² per state, acceptance ≈ 1 − 10ε, threshold ε ≈ 0.089; 5.52 inputs per output at ε = 0.01 (the paper’s polynomials, rechecked)." },
    { label: "(3k + 8)-to-k triorthogonal (Bravyi–Haah)", value: "Output ≈ (1 + 3k)ε² per state, acceptance ≈ 1 − (3k + 8)ε; the exact threshold falls with k (0.090 for k = 2, 0.0067 for k = 40, my calculation)." },
    { label: "Raw states per output over many rounds", value: "Grows as O(log^γ(1/δ)) for target δ, with γ = log(n/k)/log(d): 2.46 for 15-to-1, 2.32 for 10-to-2, approaching log₂3 ≈ 1.58 for large triorthogonal codes." },
    { label: "Physical footprint (Litinski 2019, p = 10⁻³ circuit noise)", value: "A two-level 15-to-1 factory reaching 3.3 × 10⁻¹⁴ is listed at 39,100 qubits and 97.5 code cycles per output; the author’s estimate, not a measurement." },
    { label: "Cultivation (Gidney–Shutty–Jones 2024, simulated)", value: "About 2 × 10⁻⁹ per T state at 10⁻³ depolarising circuit noise with about 99% of attempts discarded; 4 × 10⁻¹¹ at 5 × 10⁻⁴; simulation results only." },
  ],
  hardwareNeeds: [
    "Logical qubits with reliable Clifford operations. Distillation assumes the checks are much better than the inputs; if the Clifford layer is as noisy as the raw states, the output does not improve. This is what limited the 2025 neutral-atom experiment.",
    "Fast classical feedback: batches are accepted or rejected from decoded measurements, and each consumed state needs a conditional Clifford correction.",
    "Space. Factories occupy a sizeable share of a machine: Litinski’s 2019 table lists factories of 4,620 to 73,400 physical qubits at p = 10⁻³, depending on the output error required.",
    "Raw states above threshold. Ye and colleagues (2023) quote fidelity thresholds of 0.859 for H-type and 0.827 for T-type states, which are 1 − 0.141 and 1 − 0.173; their own distance-3 logical magic states, at 0.877 to 0.909, already exceeded them.",
  ],
  applications: [
    "Supplying T gates for Clifford+T circuits, the standard compiled form of fault-tolerant algorithms such as phase estimation and the modular arithmetic in Shor’s algorithm.",
    "Supplying |CCZ⟩ states for Toffoli gates directly, as in Gidney and Fowler’s CCZ factory and Litinski’s 8-to-CCZ protocols; many recent factoring and chemistry estimates count Toffolis rather than T gates.",
    "Supplying small-angle rotation states: Gidney and Fowler’s catalysed construction extends to arbitrary angles and names |√T⟩ as an efficient case, which can shorten rotation synthesis.",
  ],
  limitations: [
    "Distillation does not correct errors in the Clifford circuit that performs it. Its formulas assume perfect checks; real factories need the check qubits at a code distance high enough that their logical errors stay below the output target.",
    "Output errors of multi-output routines are correlated: in the 14-to-2 routine every weight-2 undetected pattern flips both outputs.",
    "The leading-order formulas depend on the noise model. Litinski notes that 35ε³ assumes every faulty input suffers a Z-type error; under random Pauli faults he gives 35 × (8/27)ε³ ≈ 10.37ε³.",
    "Thresholds are not all generous. Large triorthogonal codes have thresholds below 1% (0.0067 for 128-to-40 by my calculation), so they can only serve in later rounds.",
    "Whether every non-stabilizer state can be distilled is still open.",
  ],
  misconceptions: [
    "Distillation is not error correction of the T gate. It never applies T fault-tolerantly; it filters prepared states and throws bad batches away.",
    "More rounds are not always better: each multiplies the cost, and suppression beyond the target buys nothing.",
    "The first hardware demonstration did not produce better states without help. Rodriguez and colleagues report that without stabilizer post-selection the output was worse than the injected input.",
    "Magic state factories are not always the largest part of a machine. Litinski argues that the surface code’s low encoding rate, not distillation, drives most of the overhead.",
  ],
  howItCompares: [
    "Against transversal non-Clifford gates: the 15-qubit Reed–Muller code has a transversal T but no transversal Hadamard, so using it as the main code requires code switching; distillation keeps the main code simple and moves the non-Clifford cost into a separate filter.",
    "Against magic state cultivation: cultivation grows and checks a single state inside one patch rather than combining many. Its authors’ simulations at 10⁻³ noise reach about 2 × 10⁻⁹ with an order of magnitude fewer qubit-rounds than prior methods, but programs needing lower errors may still need a distillation round on top.",
    "Among distillation routines: 10-to-2 is cheapest at 1% input but suppresses only quadratically; 15-to-1 has cubic suppression and the generous 0.141 threshold; large triorthogonal codes are cheapest per output in later rounds.",
    "There is no classical competitor: distillation is a subroutine compared with other ways of obtaining non-Clifford operations, so this page lists no speedup.",
  ],
  whyItMatters: [
    "Estimates of what a fault-tolerant computer needs for a useful task contain a line for magic states, and that line has shrunk sharply: Litinski’s 2019 table lists a two-level factory with output 4.5 × 10⁻²⁰ at 9.37 million qubit-cycles, against 200 million for an earlier two-level design that reached only 3.0 × 10⁻¹⁵. Reading such estimates requires knowing which routine, which input error and which noise model sit behind each number.",
    "The idea also changed how the field thinks about universality: the classically hard part of a computation can be packaged into a resource state and checked statistically, while the gates applied to the data stay Clifford.",
  ],
  faq: [
    {
      q: "Why can’t error correction just apply the T gate directly?",
      a: "The Eastin–Knill theorem says no code that detects arbitrary single-qubit errors has a universal set of transversal gates. The surface code has no transversal T, and the 15-qubit code that does have one lacks a transversal Hadamard. Injecting a magic state through gate teleportation avoids the problem: only Clifford gates touch the data.",
    },
    {
      q: "What does 15-to-1 mean, and where does 35ε³ come from?",
      a: "Fifteen noisy inputs make one output. Thirty-five patterns of three faulty inputs pass all four checks of the 15-qubit code and flip the output, so to leading order the output error is 35ε³. The Magic States and Decoders lesson counts these patterns by enumeration.",
    },
    {
      q: "How many raw magic states does one good T gate cost?",
      a: "It depends on the raw error and the target. At 1% raw error, Bravyi and Haah’s 2012 table gives 17.44 raw states per output for one 15-to-1 round (about 3.6 × 10⁻⁵) and 187.9 for 10⁻¹²; both are reproduced on this page. At 0.1% raw error one 15-to-1 round gives 3.5 × 10⁻⁸ for about 15.2 raw states.",
    },
    {
      q: "What is the distillation threshold?",
      a: "The input error above which a round makes states worse. Bravyi and Kitaev give about 0.141 for 15-to-1 and (1 − √(3/7))/2 ≈ 0.173 for 5-to-1; Meier, Eastin and Knill give about 0.089 for 10-to-2. Large triorthogonal codes have much lower exact thresholds, under 1% for 128-to-40.",
    },
    {
      q: "Has magic state distillation been done on real hardware?",
      a: "Yes, at small scale. Rodriguez and colleagues (Nature, 2025) ran a 5-to-1 round on logical qubits in distance-3 and distance-5 colour codes on a QuEra neutral-atom machine, reporting 99.4% output fidelity at distance 3 after full post-selection against 95.1% for the error-corrected input. The gain needed post-selection, and the encoding circuit was not fault-tolerant.",
    },
    {
      q: "Does magic state cultivation replace distillation?",
      a: "Possibly for many uses. Gidney, Shutty and Jones (2024) suggest further distillation may never be needed in practice, based on simulations reaching 2 × 10⁻⁹ at 10⁻³ noise. Google’s December 2025 preprint reports cultivation on hardware with about 40-fold error reduction over injection alone. Whether cultivation covers programs with 10⁹ or more T gates without an extra round is not settled.",
    },
    {
      q: "How does distillation relate to T-count?",
      a: "Each T gate in a compiled circuit consumes one distilled state, so the T-count sets how many states the factories must make and the per-state error target: with 10⁸ T gates and a 1% failure budget, each state needs error near 10⁻¹⁰. Reducing the T-count shrinks factory size and run time directly.",
    },
  ],
  related: ["quantum-error-correction-codes", "shors-algorithm", "qubitization", "lattice-surgery", "solovay-kitaev-algorithm"],
  relatedLearnSlug: "magic-states-and-decoders",
  lessonLinks: [
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
    { slug: "the-clifford-group", title: "The Clifford Group" },
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
    { slug: "fault-tolerant-resource-estimate-worked", title: "A Fault-Tolerant Resource Estimate, Worked" },
  ],
  termLinks: [
    { slug: "magic-state-distillation", title: "Magic State Distillation" },
    { slug: "magic-state", title: "Magic State" },
    { slug: "magic-state-cultivation", title: "Magic State Cultivation" },
    { slug: "t-count", title: "T-Count" },
    { slug: "t-gate", title: "T Gate" },
  ],
};
