import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const leakageReductionUnit: DictionaryTerm = {
  slug: "leakage-reduction-unit",
  term: "Leakage-Reduction Unit (LRU)",
  shortDefinition: "An operation inserted into an error-correction circuit that returns a qubit which has leaked out of its two computational levels back into them, converting a long-lived leakage error into an ordinary error the code can correct.",
  category: "Error Correction",
  definition: "Real qubits are usually built from systems with more than two levels. A transmon, for example, has a third level just above the two used for computing, and gates sometimes push population there. That is leakage. Error-correcting codes are designed for errors that keep the qubit inside its two levels, so a leaked qubit is a problem: it can stay leaked for many rounds, give misleading check results, and disturb its neighbours through the gates it takes part in, producing errors that are correlated in space and time. A leakage-reduction unit is any operation that puts a leaked qubit back into the computational space, ideally without disturbing a qubit that has not leaked. The leakage then shows up as at most an ordinary error, which the code handles. The idea was introduced in theory, with teleportation as an example, and hardware groups now implement LRUs with drive pulses, resets and conditional operations built into each error-correction cycle.",
  technicalDefinition: "Aliferis and Terhal (Quant. Inf. Comp. 7, 139, 2007) analysed fault tolerance with local leakage faults and showed that leakage can be handled by inserting leakage-reduction units, such as teleporting a qubit into a fresh one. An LRU maps any state with support on leakage levels into the computational subspace, acting on computational states at most as a Pauli-type error. In a Markov description of leakage per QEC cycle with leakage rate Γ_C→L and seepage rate Γ_L→C, the average leakage lifetime is 1/Γ_L→C and the steady-state leaked population is Γ_C→L/(Γ_C→L + Γ_L→C). An LRU adds a seepage channel, raising Γ_L→C; Battistel, Varbanov and Terhal (PRX Quantum 2, 030314, 2021) show in distance-3 surface-code density-matrix simulations that two LRUs (a microwave drive that transfers data-qubit leakage to the readout resonator, and a |1⟩↔|2⟩ π pulse on ancillas conditioned on a measurement outcome reporting |2⟩) reduce the average leakage lifetime to almost one QEC cycle.",
  analogy: "A shopping trolley that has rolled off the car park into a ditch. The car park attendant does not need to know which trolley left; they sweep the ditch every few minutes and push whatever is there back into the rows. A trolley may end up in the wrong row, which is a small, ordinary problem, but none stays in the ditch for long.",
  useCases: [
    "Keeping leakage from building up during long surface-code runs",
    "Preventing leakage-induced correlated errors that break the code's assumptions",
    "Raising the effective threshold of codes on multi-level qubits",
    "Designing error-correction cycles for transmons and other weakly anharmonic qubits",
  ],
  relatedTerms: [
    { slug: "leakage-error", term: "Leakage Error" },
    { slug: "correlated-errors", term: "Correlated Errors" },
    { slug: "transmon", term: "Transmon" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "readout-resonator", term: "Readout Resonator" },
  ],
  misconceptions: [
    "An LRU does not stop leakage from happening. It shortens how long a leaked qubit stays leaked.",
    "An LRU does not have to know whether the qubit leaked. Some are applied unconditionally and are designed to act trivially on unleaked qubits.",
    "A plain reset is an LRU only if it returns the qubit to ground from all relevant higher levels, not just from |1⟩.",
    "Post-selecting runs where leakage is detected is not a substitute. It throws data away and does not scale to long computations.",
  ],
  comparison: [
    "Leakage detection: tells you a qubit leaked; does not fix it.",
    "LRU: returns the qubit to the computational space; leakage becomes an ordinary error.",
    "Teleportation LRU: moves the state to a fresh qubit; general but costs extra qubits and operations.",
    "Hardware LRUs (drives, multi-level resets, conditional π pulses): cheap and fast but specific to the qubit type.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Introduced in", value: "Aliferis and Terhal, Quant. Inf. Comp. 7, 139 (2007)" },
    { label: "Example LRU", value: "Quantum teleportation into a fresh qubit" },
    { label: "Leakage lifetime (Markov model)", value: "1 / Γ_L→C cycles" },
    { label: "Simulated lifetime with two LRUs", value: "Almost 1 QEC cycle (Battistel et al., distance 3)" },
    { label: "Hardware demonstration", value: "Multi-level reset in a bit-flip code (McEwen et al. 2021)" },
  ],
  article: [
    {
      h: "Why leakage needs its own fix",
      p: [
        "A Pauli error flips a bit or a phase and stays local; the next round of checks sees it and the decoder corrects it. A leaked qubit is different. Battistel, Varbanov and Terhal note, citing earlier experimental work, that once a qubit leaks it tends to stay leaked for 10–15 QEC cycles on average. During that time each check it takes part in can return random results, and the two-qubit gates it takes part in can disturb its neighbours. McEwen et al. describe leakage states as long-lived and mobile, and say this opens a path to errors correlated in space and time. Error-correcting codes suppress errors only if they are sufficiently uncorrelated, so leakage attacks the code's assumptions directly.",
        "An LRU breaks the chain. It does not need to be perfect: what matters is that the time a qubit spends leaked becomes short and independent of the code size. Battistel et al. put it this way: an LRU converts leakage into regular Pauli errors, and shortening the leakage lifetime to a constant number of cycles is a scalable approach, unlike post-selecting the runs where leakage was detected.",
      ],
    },
    {
      h: "A simple Markov model",
      p: [
        "Battistel et al. describe leakage per QEC cycle with a two-state Markov process: a computational qubit leaks with probability Γ_C→L per cycle and a leaked one returns with probability Γ_L→C. The average time spent leaked is then 1/Γ_L→C cycles, and the leaked population approaches the steady state Γ_C→L / (Γ_C→L + Γ_L→C) within about 1/(Γ_C→L + Γ_L→C) cycles. Natural seepage comes from relaxation and from the gates themselves. An LRU adds an extra seepage channel, raising Γ_L→C.",
        "The table below plugs in illustrative values, not figures from any device: a leakage rate of 10⁻³ per cycle and a natural lifetime of 12 cycles (inside the 10–15 range quoted above). An LRU that removes leakage with probability R per cycle raises the return probability to 1 − (1 − 1/12)(1 − R).",
      ],
      formula: [
        "Lifetime: l_avg = 1 / Γ_L→C  (cycles)",
        "p_L(n) = Γ_C→L / (Γ_C→L + Γ_L→C) · [1 − e^{−(Γ_C→L + Γ_L→C) n}]",
        "Steady state: p_L,ss = Γ_C→L / (Γ_C→L + Γ_L→C)",
      ],
      table: {
        head: ["LRU removal R per cycle", "Γ_L→C", "Lifetime (cycles)", "Steady-state leaked fraction", "Expected leaked qubits out of 97"],
        rows: [
          ["0 (no LRU)", "0.083", "12.0", "1.19 × 10⁻²", "1.15"],
          ["0.5", "0.542", "1.85", "1.84 × 10⁻³", "0.18"],
          ["0.9", "0.908", "1.10", "1.10 × 10⁻³", "0.11"],
        ],
        caption: "Markov model with illustrative Γ_C→L = 10⁻³ per cycle and a natural lifetime of 12 cycles, computed with NumPy for this page. 97 qubits is a distance-7 rotated surface code (49 data + 48 ancilla).",
      },
    },
    {
      h: "How LRUs are built",
      p: [
        "Teleportation, the example Aliferis and Terhal give, is universal: the logical state is moved into a fresh qubit by a Bell measurement and corrections, and whatever level the old qubit was in is left behind. The cost is extra qubits and operations. Their paper also discusses limiting how often LRUs are used while keeping the circuit fault-tolerant, and notes that measurement-based computation performs leakage reduction by teleportation naturally.",
        "For transmons, Battistel et al. propose two cheaper LRUs that need no extra hardware and no longer QEC cycle. For data qubits, a microwave drive transfers leakage from the |2⟩ level to the readout resonator, where it decays quickly; the drive is designed so that it barely affects the computational levels for realistic parameters. For ancilla qubits, which are measured every cycle anyway, the measurement can report a |2⟩ outcome, and a |1⟩↔|2⟩ π pulse is applied conditioned on that outcome, moving the population back to |1⟩.",
        "On hardware, McEwen et al. (Nature Communications 12, 1761, 2021) reported a reset protocol that returns a qubit to the ground state from all relevant higher levels, tested in the bit-flip (repetition) code. With it they found lower logical error rates and better scaling and stability of error suppression as the number of qubits grew.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Leakage lifetime with and without an LRU",
      setup: "A qubit leaks with Γ_C→L = 10⁻³ per cycle and returns naturally with Γ_L→C = 1/12. An LRU adds removal with R = 0.9 per cycle. Find the lifetime and steady state in both cases.",
      steps: [
        "No LRU: lifetime = 12 cycles; steady state = 0.001 / (0.001 + 0.0833) = 1.19 × 10⁻²",
        "With LRU: Γ_L→C = 1 − (11/12)(0.1) = 0.908",
        "Lifetime = 1 / 0.908 = 1.10 cycles; steady state = 0.001 / 0.909 = 1.10 × 10⁻³",
      ],
      result: "The LRU cuts the time a leaked qubit stays leaked by a factor of about 11 and the leaked population by the same factor. The leakage rate itself is unchanged. (Illustrative parameters, page's own computation.)",
    },
    {
      title: "How many qubits are leaked at once?",
      setup: "A distance-7 rotated surface code has 49 data and 48 ancilla qubits. Using the steady states above, how many qubits are expected to be leaked at any moment?",
      steps: [
        "Total qubits: 49 + 48 = 97",
        "No LRU: 97 × 1.19 × 10⁻² ≈ 1.15",
        "With R = 0.9: 97 × 1.10 × 10⁻³ ≈ 0.11",
      ],
      result: "Without an LRU, a distance-7 patch would typically carry about one leaked qubit at all times, each spoiling checks for many rounds. With the LRU, most rounds have none.",
    },
    {
      title: "Probability of staying leaked for five more cycles",
      setup: "For a qubit that is leaked now, compare the probability that it is still leaked after five more cycles with Γ_L→C = 0.083 and with 0.908.",
      steps: [
        "No LRU: (1 − 0.0833)⁵ = 0.647",
        "With LRU: (1 − 0.908)⁵ = 6.5 × 10⁻⁶",
      ],
      result: "Without an LRU, nearly two thirds of leakage events last more than five cycles, long enough to produce error chains in time. With the LRU, almost none do, which is what keeps errors local.",
    },
    {
      title: "Time to reach steady state",
      setup: "Starting with no leakage, how many cycles until the leaked fraction is within 1/e of its steady value, with and without the LRU?",
      steps: [
        "Time constant: 1 / (Γ_C→L + Γ_L→C)",
        "No LRU: 1 / 0.0843 ≈ 11.9 cycles",
        "With LRU: 1 / 0.909 ≈ 1.1 cycles",
      ],
      result: "Short experiments of a few cycles can hide leakage, because it has not built up yet. Leakage matters most in long runs, which is exactly where LRUs are needed.",
    },
  ],
  practice: [
    { q: "What does an LRU change: the leakage rate or the leakage lifetime?", a: "The lifetime. It adds a way back to the computational space; the rate at which qubits leak is unchanged." },
    { q: "In the Markov model, what is the average leakage lifetime?", a: "1/Γ_L→C QEC cycles." },
    { q: "What example of an LRU did Aliferis and Terhal give?", a: "Quantum teleportation of the qubit into a fresh one." },
    { q: "Which LRU did Battistel et al. propose for transmon ancilla qubits?", a: "A |1⟩↔|2⟩ π pulse applied when the measurement reports |2⟩." },
    { q: "Why is post-selection on detected leakage not scalable?", a: "The fraction of runs kept falls as the code and the run get larger, so most data is discarded." },
    { q: "With Γ_C→L = 2 × 10⁻³ and Γ_L→C = 0.5, what is the steady leaked fraction?", a: "0.002 / 0.502 ≈ 4.0 × 10⁻³." },
    { q: "Why are leakage errors harmful to codes beyond being errors?", a: "They last many cycles and spread through gates to neighbours, producing errors correlated in space and time, which codes are not designed to handle." },
  ],
  tryIt: [
    { label: "Leakage Error", href: "/dictionary/leakage-error" },
    { label: "Correlated Errors", href: "/dictionary/correlated-errors" },
  ],
  sources: [
    { label: "P. Aliferis and B. M. Terhal, “Fault-Tolerant Quantum Computation for Local Leakage Faults”, Quant. Inf. Comp. 7, 139 (2007)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/quant-ph/0511065" },
    { label: "F. Battistel, B. M. Varbanov and B. M. Terhal, “A hardware-efficient leakage-reduction scheme for quantum error correction with superconducting transmon qubits”, PRX Quantum 2, 030314 (2021)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the two LRUs, the Markov model (Eqs. 20–23) and the 10–15 cycle lifetime remark.", href: "https://arxiv.org/abs/2102.08336" },
    { label: "M. McEwen et al., “Removing leakage-induced correlated errors in superconducting quantum error correction”, Nat. Commun. 12, 1761 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2102.06131" },
    { label: "QuantumAtlas calculation", note: "Markov-model numbers with illustrative rates, computed with NumPy on 9 December 2026." },
  ],
};
