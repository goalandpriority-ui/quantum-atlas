import type { DeepProfile } from "../deepTypes";

export const litinskiGameOfSurfaceCodes2019Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The rulebook: what each move on the tile board costs",
      body: [
        "The paper’s central claim is that a surface-code computer can be designed and costed with a handful of rules, without tracking individual stabilizers. A tile is a square of the board big enough for one d × d patch. A patch is a logical qubit whose edges expose its X and Z operators. Time is counted in time steps, one step standing for about d code cycles, the time a lattice-surgery merge needs so that measurement errors cannot fool it. The table lists the rules as this page read them in the arXiv full text (version 3), with their costs.",
        "Two consequences follow straight from the table. First, anything that touches one patch alone is free in time, so time is spent only on measurements that join patches. Second, the cost of a layout to leading order is tiles × time steps × d³, which counts physical data qubits × code cycles.",
      ],
      table: {
        caption: "Litinski’s game rules and their time costs, from Section “Surface codes as a game” of arXiv:1808.02892v3 (full text opened 30 December 2026). One time step ≈ d code cycles.",
        headers: ["Move", "What it does", "Cost in time steps"],
        rows: [
          ["Initialise a patch", "One-qubit patch in |0⟩ or |+⟩; two-qubit patch in |0⟩⊗|0⟩ or |+⟩⊗|+⟩", "0"],
          ["Initialise an arbitrary state", "Any single-patch state, with an undetected Pauli error of probability p", "0"],
          ["Single-patch measurement", "Measure one patch in the X or Z basis", "0"],
          ["Two-patch measurement", "Measure the product of operators on two adjacent edges, such as Z⊗Z", "1"],
          ["Multi-patch measurement", "An ancilla region measures the product of any number of reachable edge operators", "1"],
          ["Move an edge outward", "Deform a patch onto a free tile", "1"],
          ["Move an edge inward or a corner", "Shrink a patch (free) or move a corner (one step)", "0 or 1"],
        ],
      },
    },
    {
      heading: "Worked example: turning a three-qubit circuit into π/8 rotations",
      body: [
        "The rules only make sense once a circuit has been rewritten in the paper’s form: a list of π/8 rotations about Pauli products, then measurements. This page compiled a small circuit by hand and checked the result numerically. The circuit is an illustration chosen for this page, not one from the paper. On qubits q1, q2 and q3, in time order, it applies: T on q1; CNOT from q1 to q2; T on q2; H on q2; T on q2; CNOT from q2 to q3; T on q3; S on q1; T on q1; CNOT from q3 to q1; T on q1. That is six T gates and five Clifford gates.",
        "The rule is Litinski’s: a T gate on qubit q is the rotation Z_π/8 on q, and moving all Clifford gates C that precede it to the far end turns its Pauli Z into C†ZC, read off with the usual conjugation rules (a CNOT copies Z from target to control and X from control to target; H swaps X and Z; S leaves Z alone). Pauli strings below are written in the order q1 q2 q3, with I for no action.",
      ],
      bullets: [
        "T number 1 on q1 has no Clifford before it: rotation ZII.",
        "T number 2 on q2 follows the first CNOT, which turns Z on its target into Z on both qubits: ZZI.",
        "T number 3 on q2 follows H on q2 (Z becomes X) and then the first CNOT, which leaves X on the target alone: IXI.",
        "T number 4 on q3 follows the second CNOT (Z on q3 becomes Z on q2 and q3), then H (q2 becomes X), then the first CNOT (no change): IXZ.",
        "T number 5 on q1 follows S, the second CNOT, H and the first CNOT, none of which changes Z on q1: ZII again.",
        "T number 6 on q1 follows the third CNOT (Z on its target q1 becomes Z on q1 and q3), then S (no change), the second CNOT (Z on q3 picks up Z on q2), H (q2 becomes X) and the first CNOT (no change): ZXZ.",
      ],
      table: {
        caption: "The six rotations and a greedy grouping into commuting layers. Compiled for this page and checked on 30 December 2026 with NumPy: the product of the six rotations followed by the five Cliffords equals the original 8 × 8 circuit unitary up to a global phase.",
        headers: ["Rotation", "Pauli product (q1 q2 q3)", "Anticommutes with", "Greedy layer"],
        rows: [
          ["1", "Z I I", "none of the others", "1"],
          ["2", "Z Z I", "3, 4, 6", "1"],
          ["3", "I X I", "2", "2"],
          ["4", "I X Z", "2", "2"],
          ["5", "Z I I", "none of the others", "1 (merges with rotation 1)"],
          ["6", "Z X Z", "2", "2"],
        ],
      },
      after: [
        "Two things appear that the circuit hides. Rotation 5 commutes with rotations 2, 3 and 4, so it can slide back next to rotation 1, and two Z_π/8 rotations about the same Pauli make one Z_π/4, which is an S gate and therefore a Clifford. The paper notes this kind of merging as a way to lower the T count. The compiled program has five π/8 rotations, not six, and the extra S commutes with everything after it, so it joins the other Cliffords at the end. Second, the five rotations fall into two layers of mutually commuting rotations, {ZZI} and {IXI, IXZ, ZXZ}, so the T depth is 2.",
        "On the game board, each rotation becomes one multi-patch measurement of P⊗Z with a magic-state patch. In a fast block that is one time step per rotation, five steps in all, or 65 code cycles at the paper’s d = 13. None of the five involves a Y operator, which the paper names as the source of the compact block’s extra steps. In the time-optimal scheme only the two layers would matter.",
      ],
    },
    {
      heading: "Three ways to store data qubits, and why Y operators cost time",
      body: [
        "A data block is the region that holds the n logical qubits of the algorithm, arranged so that the ancilla region can reach the patch edges a rotation needs. The three blocks differ in how much of each patch they expose. In the compact block, 1.5n + 3 tiles, only the Z edge of each patch borders the ancilla region. Rotations involving other operators, above all Y, need extra π/4 rotations and patch rotations (3 steps per row), so one magic state can take up to 9 steps.",
        "The intermediate block removes one row of the compact layout so that all patch rotations can run at the same time. Its 2n + 4 tiles spend up to 5 steps per magic state: in the paper’s breakdown, 2 for up to two π/4 rotations, 2 for patch rotations and 1 for the Pauli product measurement itself. The fast block stores qubits in two-qubit patches, which use two tiles for two qubits and expose every Pauli operator, so every rotation is a single measurement: 1 step, at about 2n + √(8n) tiles. For n = 100 the formula gives about 229 tiles; the paper’s fast setup for the benchmark counts 231 tiles for its data block.",
        "At the small end the paper gives a proof-of-principle layout of six tiles that a device of (3d − 1) × 2d data qubits could run. This page checked the arithmetic: (3 × 3 − 1) × 6 = 48, (3 × 5 − 1) × 10 = 140 and (3 × 7 − 1) × 14 = 280, the paper’s 48, 140 and 280 data qubits at d = 3, 5 and 7.",
      ],
    },
    {
      heading: "Factories on the board: distillation priced in d³",
      body: [
        "Magic states are prepared noisily and then distilled. Litinski lays each known protocol out as a block of tiles and counts its steps, so a factory’s cost becomes tiles × steps × d³, divided by the number of states it outputs. The table collects the protocols this page found in the full text, with the output error to leading order in the input error p as the paper gives it, and with this page’s check of each product.",
        "The 116-to-12 entry shows why rates matter as much as error. The block makes 12 states every 99 steps, but only succeeds with probability (1 − p)^116, which is 0.890 at p = 10⁻³. That gives 99 / (12 × 0.890) = 9.27 steps per good state, the figure the paper uses for its minimal p = 10⁻³ setup. Compared with earlier layouts, the paper reports 7-to-1 at 28d³ against 70d³ (hole braiding) and 140d³ (an earlier lattice-surgery layout), 15-to-1 at 121d³ against 750d³ and 540d³, and 20-to-4 at 238d³ against 2,344d³ and 1,134d³. The reductions against braiding are 60.0%, 83.9% and 89.8% (computed here), which the paper rounds to 60%, 84% and 90%.",
      ],
      table: {
        caption: "Distillation blocks as reported in arXiv:1808.02892 (full text, Section 3). Space-time products recomputed for this page on 30 December 2026; per-state values divide by the number of outputs.",
        headers: ["Protocol", "Output error (leading order)", "Tiles", "Time steps", "Space-time cost"],
        rows: [
          ["15-to-1", "35p³", "11", "11", "121d³ per state"],
          ["20-to-4", "22p² for four states (5.5p² each)", "14", "17", "238d³ per run"],
          ["116-to-12 (compact)", "41.25p⁴", "44", "99", "363d³ per state"],
          ["116-to-12 (81-tile)", "41.25p⁴", "81", "50", "337.5d³ per state"],
          ["225-to-1 (15-to-1 twice)", "35(35p³)³ = 1,500,625p⁹", "176", "15", "2,640d³ per state"],
          ["912-to-112", "10.63p⁶", "440", "424", "about 1,666d³ per state"],
        ],
      },
      after: [
        "The 15-to-1 row explains the choice of factory in the benchmark. At p = 10⁻⁴ its output error is 35 × 10⁻¹² = 3.5 × 10⁻¹¹, so 10⁸ T gates expect 0.0035 faulty states, inside the 1% budget. At p = 10⁻³ the output error is 3.5 × 10⁻⁸ and 10⁸ T gates would expect 3.5 faulty states, so the run would almost surely fail; the 116-to-12 block, at 41.25 × 10⁻¹² per state, expects 0.004. The companion page on Litinski’s later factory paper covers how these costs fell further in 2019.",
      ],
    },
    {
      heading: "Rechecking the 100-qubit benchmark from its own tile counts",
      body: [
        "The site’s Resource Estimation lesson reproduces the smallest setup step by step. This section instead rebuilds all six Section 4 setups from their tile counts and steps per T gate, and tests two claims: each meets the 1% logical budget, and the fast setups cut space-time cost by factors of 5 and 2.8.",
        "Method, using only the paper’s inputs: physical qubits = tiles × 2d²; run time = 10⁸ × steps per T × d × 1 µs; logical failure ≈ tiles × steps per T × 10⁸ × d × 0.1(100p)^((d+1)/2). Since d is the same within each error rate, the space-time ratio between two setups is just the ratio of tiles × steps per T gate.",
      ],
      table: {
        caption: "Tile counts and steps per T gate are the author’s (Section 4); every other column was computed for this page on 30 December 2026. Factory share counts distillation and storage tiles.",
        headers: ["Setup", "p, d", "Tiles", "Steps per T", "Tile-steps per T", "Physical qubits", "Run time", "Logical failure", "Factory share of tiles"],
        rows: [
          ["Compact + one 15-to-1", "10⁻⁴, 13", "164", "11", "1,804", "55,432", "3.97 h", "0.23%", "6.7%"],
          ["Intermediate + two 15-to-1", "10⁻⁴, 13", "226", "5.5", "1,243", "76,388", "1.99 h", "0.16%", "9.7%"],
          ["Fast + eleven 15-to-1", "10⁻⁴, 13", "363", "1", "363", "122,694", "21 min 40 s", "0.05%", "36.4%"],
          ["Compact + 116-to-12", "10⁻³, 27", "210", "9.27", "1,947", "306,180", "6.95 h", "0.53%", "27.1%"],
          ["Intermediate + 116-to-12 (81 tiles)", "10⁻³, 27", "322", "5", "1,610", "469,476", "3.75 h", "0.43%", "29.2%"],
          ["Fast + five 116-to-12", "10⁻³, 27", "696", "1", "696", "1,014,768", "45 min", "0.19%", "66.8%"],
        ],
      },
      after: [
        "Every row lands inside the 1% budget, and the qubit counts and times match the paper’s rounded values (55,400; 76,400; 123,000; 306,000; 469,000; 1,020,000). The space-time ratios come out as 1,804 / 363 = 4.97 at p = 10⁻⁴ and 1,947 / 696 = 2.80 at p = 10⁻³, confirming the paper’s factors of 5 and 2.8. At p = 10⁻⁴, distance 11 would give a failure probability of 19.8% for the compact setup, and at p = 10⁻³ distance 25 would give 4.9%, which is why the paper steps up to 13 and 27.",
        "The last column answers a question the paper does not tabulate. In the slowest design at p = 10⁻⁴ the factory is under 7% of the machine; in the fastest design at p = 10⁻³ it is two thirds. Whether “distillation dominates the cost” depends on which corner of the trade-off one is in, and on the error rate.",
      ],
    },
    {
      heading: "Applying the same rules to other T counts",
      body: [
        "Because the rules are explicit, they can be reused. The listing keeps the paper’s smallest p = 10⁻⁴ machine (164 tiles, one T gate per 11 steps, 100 logical qubits) and changes only the T count, choosing the smallest odd distance that meets the 1% logical budget. These workloads are illustrations chosen for this page.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (the listing itself uses plain Python). Its four output lines are given after the code.",
        lines: [
          "p, tiles, steps_per_T = 1e-4, 164, 11",
          "pL = lambda d: 0.1 * (100 * p) ** ((d + 1) / 2)",
          "for NT in (1e6, 1e7, 1e8, 1e9):",
          "    d = 3",
          "    while tiles * steps_per_T * NT * d * pL(d) >= 0.01:",
          "        d += 2",
          "    qubits = tiles * 2 * d * d",
          "    hours = d * steps_per_T * NT * 1e-6 / 3600",
          "    bad_states = 35 * p**3 * NT",
          "    print(f\"T={NT:.0e} d={d} qubits={qubits:,} hours={hours:.2f} faulty T states={bad_states:.4f}\")",
        ],
      },
      after: [
        "Output: T=1e+06 d=11 qubits=39,688 hours=0.03 faulty T states=0.0000 / T=1e+07 d=13 qubits=55,432 hours=0.40 faulty T states=0.0004 / T=1e+08 d=13 qubits=55,432 hours=3.97 faulty T states=0.0035 / T=1e+09 d=15 qubits=73,800 hours=45.83 faulty T states=0.0350.",
        "Two patterns stand out. The qubit count barely moves over three orders of magnitude in T count: the distance rises by one step of 2 per factor of about 100 in work at p = 10⁻⁴, because each step of 2 cuts the logical error rate by 100p = 0.01. The run time, by contrast, grows in proportion to the T count, so a 10⁹-T-gate job on the smallest machine takes almost two days.",
        "At 10⁹ T gates the 15-to-1 factory stops being good enough: 0.035 expected faulty magic states is 3.5 times the 1% budget. The minimal design would have to switch to a stronger protocol, such as the 116-to-12 or 225-to-1 blocks in the table above, which changes the tile count and the step rate. This is the kind of design decision the paper’s rules make visible in a few lines of arithmetic.",
      ],
    },
    {
      heading: "Units and the arithmetic behind “1 second on 330 million qubits”",
      body: [
        "One T gate per time step is the fastest a single data block can go. To go faster, the paper’s Section 5 uses units. Each unit prepares, in advance, the entangled resources for one whole T layer: in the paper’s count, 11 steps (√n + 1) to prepare Bell states, 100 steps for the layer’s T gates, and 2 steps for the Bell measurements, so t_u = n_T + √n + 3 = 113 steps for n = 100 qubits with 100 T gates per layer. At d = 13 that is 1,469 µs; at d = 27 it is 3,051 µs. If finishing a layer, by measuring and processing the results, takes t_m = 1 µs, then t_u / t_m + 1 units working in rotation keep the machine at one layer per microsecond: 1,470 units at p = 10⁻⁴ and 3,052 at p = 10⁻³.",
        "The paper states that with n_u units, n_T × (n_u − 1) T gates are performed every t_u. Compared with the fast setup’s one T gate per step, the time therefore scales as 113 / (100 × (n_u − 1)). The table applies this rule to the p = 10⁻⁴ benchmark, with the fast setup’s 1,300 seconds as the reference and the paper’s figure of about 260,000 qubits per unit.",
      ],
      table: {
        caption: "Unit trade-off at p = 10⁻⁴ computed for this page from the rule stated in Section 5.2 of arXiv:1808.02892; qubits are units × 260,000 (the paper’s per-unit figure) and ignore the paper’s cheaper distributed layout of about 220,000 per unit.",
        headers: ["Units n_u", "Time relative to fast setup", "Run time", "Approximate qubits"],
        rows: [
          ["2", "113%", "about 24.5 min", "520,000"],
          ["3", "56.5%", "about 12.2 min", "780,000"],
          ["5", "28.3%", "about 6.1 min", "1.3 million"],
          ["10", "12.6% (paper prints 11%)", "about 2.7 min", "2.6 million"],
          ["100", "1.1%", "about 15 s", "26 million"],
          ["1,470", "0.08%", "about 1.0 s", "about 382 million"],
        ],
      },
      after: [
        "Three things are worth noticing. Two units are slower than one fast block, because one unit is always busy being prepared while the other computes. The rule reproduces the paper’s 56.5% for three units exactly, but for ten units it gives 113 / 900 = 12.6%, while the text says 11%, which equals 100 / 900; the printed figure looks like it drops the 13 extra steps. And the headline 330 million comes from 1,500 units × 220,000 qubits in the distributed layout (1,470 × 220,000 would be 323 million); with the non-distributed units the total is nearer 382 million. At p = 10⁻³, 3,000 units × 1.5 million gives the paper’s 4.5 billion.",
        "The whole regime rests on t_m. With 10⁶ layers, a 1 µs measure-and-process time gives 1 second; the paper notes that a more conservative 10 µs gives 10 seconds, and by the same formula it would need about 148 units rather than 1,470 (computed here).",
      ],
    },
    {
      heading: "What later papers and experiments changed",
      body: [
        "A selection of follow-up work, with the numbers each reports; the Quantum journal page listed more than 280 citing works when checked.",
      ],
      table: {
        caption: "Later work bearing on the paper’s methods and numbers, as reported by the authors on the arXiv pages opened 30 December 2026.",
        headers: ["Year", "Work", "What it reports"],
        rows: [
          ["2018", "Fowler and Gidney, Low overhead quantum computation using lattice surgery", "For 100 qubits and 10⁸ T gates at p ≈ 10⁻³: 3.7 × 10⁵ qubits for 4.2 h with lattice surgery, against 1.8 × 10⁶ for 4.5 h with defects; prepared in parallel with Litinski’s paper"],
          ["2019", "Litinski, Magic State Distillation: Not as Costly as You Think", "Most distillation qubits can use a low code distance; in some cases a magic state costs less than a full-distance logical Clifford gate"],
          ["2020", "Erhard and colleagues, Entangling logical qubits with lattice surgery", "Two encoded logical qubits entangled and teleported on a 10-qubit trapped-ion processor"],
          ["2022", "Litinski and Nickerson, Active volume", "With O(log N) non-local links per site, cost tracks logical operations; 2048-bit factoring 44 times faster than a 2D-local design"],
          ["2022", "Beverland and colleagues, Assessing requirements", "Several hundred thousand to a few million physical qubits for practical quantum advantage in three applications"],
          ["2023", "Gidney, Inplace access to the surface code Y basis", "Y-basis measurement inside the patch in ⌊d/2⌋ + 2 rounds, nearly ten times cheaper"],
          ["2025", "Besedin and colleagues, Lattice surgery on two distance-3 repetition codes", "Superconducting qubits; a distance-3 surface code split into two repetition codes; decoded ZZ value better than an unencoded circuit"],
          ["2026", "Wang, Shen and colleagues (Zhejiang University), surface-code processor with lattice surgery", "125 transmons; two distance-3 patches merged into a 7 × 3 code and split; logical Bell state 0.925 after post-selection keeping about 0.5% of runs"],
        ],
      },
      after: [
        "Computed for this page: Fowler and Gidney’s 3.7 × 10⁵ qubits × 4.2 h is about 1.55 million qubit-hours, against about 1.76 million for Litinski’s intermediate p = 10⁻³ setup; with different assumptions, the two agree in size rather than in detail. The Gidney Y-basis result matters directly here, because Y operators are what slow the compact block; the 2019 factory paper matters because factories are a third to two thirds of the fast setups in the recheck above.",
        "Chatterjee, Das and Ghosh’s 2024 tutorial Lattice Surgery for Dummies teaches the same viewpoint, writing gates as Pauli rotations with a citation to Litinski.",
      ],
    },
    {
      heading: "Misreadings to avoid, and what is still open",
      body: [
        "Quoting the abstract’s numbers alone hides the assumptions behind them.",
      ],
      bullets: [
        "“A useful quantum computer needs 55,000 qubits.” The figure is for a generic 100-qubit circuit with 10⁸ T gates at p = 10⁻⁴; at p = 10⁻³ the same plan is about 306,000 qubits, and no particular application is costed.",
        "“Clifford gates are free.” They cost no time only because they are pushed into the final measurements; the price is that every T gate becomes a measurement of a long Pauli product, and Clifford corrections from measurement outcomes must be tracked classically.",
        "“The game is a simulation.” It is an accounting model. Its logical error rate is a fitted formula, and costs are leading-order in d.",
        "“One second for 10⁸ T gates is realistic.” It needs about 1,500 units and a 1 µs measure-and-process loop; the paper itself calls classical processing the main roadblock.",
        "“Distillation is always the dominant cost.” In the recheck above the factory is 7% of the smallest p = 10⁻⁴ machine and 67% of the fastest p = 10⁻³ one.",
      ],
      after: [
        "The open questions the paper names are still partly open: running several T gates in parallel inside one data block, sharing tiles between blocks, better distillation protocols (much improved since), and layouts for arbitrary-angle rotations, for which its Section 6 estimates about 8 measurement times per layer of 100 rotations. The largest gap is experimental: as of the 2026 work in the table, lattice surgery has been shown between two small patches with heavy post-selection, while the game assumes hundreds of patches at distance 13 or more running for hours.",
      ],
    },
  ],
  refs: [
    {
      title: "A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery",
      url: "https://arxiv.org/abs/1808.02892",
      publisher: "arXiv; Quantum 3, 128 (2019)",
      note: "Opened 30 December 2026. Abstract page: sole author Daniel Litinski, submitted 8 August 2018, version 3 of 3 February 2019, DOI 10.22331/q-2019-03-05-128; abstract’s 55,000 qubits for 4 hours, 120,000 for 22 minutes and 330,000,000 for 1 second at p = 10⁻⁴ and 1 µs cycles. Also opened the full text at arxiv.org/pdf/1808.02892 (version 3): game rules, Section 1 rotations, data-block tile counts, distillation blocks and Table 1, Section 4 setups, Section 5 units (113 steps, 1,470 and 3,052 units, 56.5% and 11%), Section 6 and the conclusion; the appendices were not part of this reading. Also opened the paper’s page on the Quantum journal site: published 5 March 2019, volume 3, page 128, Freie Universität Berlin affiliation, a cited-by list running past 280 entries.",
    },
    {
      title: "Surface code quantum computing by lattice surgery",
      url: "https://arxiv.org/abs/1111.4022",
      publisher: "arXiv; New Journal of Physics 14, 123011 (2012)",
      note: "Opened 30 December 2026. Abstract page: Horsman, Fowler, Devitt and Van Meter, submitted 17 November 2011, version 3 of 21 February 2013, DOI 10.1088/1367-2630/14/12/123011; merging and splitting planar patches, encoded CNOT between distance-3 qubits with 53 physical qubits.",
    },
    {
      title: "Lattice Surgery with a Twist: Simplifying Clifford Gates of Surface Codes",
      url: "https://arxiv.org/abs/1709.02318v2",
      publisher: "arXiv; journal DOI 10.22331/q-2018-05-04-62",
      note: "Opened 30 December 2026. Abstract page: Litinski and von Oppen, submitted 7 September 2017, version 2 of 17 April 2018, DOI 10.22331/q-2018-05-04-62; single-qubit Cliffords tracked classically, twist-based long-range CNOTs with time cost growing logarithmically with distance.",
    },
    {
      title: "Low overhead quantum computation using lattice surgery",
      url: "https://arxiv.org/abs/1808.06709v4",
      publisher: "arXiv (Fowler and Gidney)",
      note: "Opened 30 December 2026. Abstract page: submitted 20 August 2018, version 4 of 30 August 2019; storage overhead cut by over 4 times and distillation by nearly 5 times against defects; about 370,000 qubits for 10⁸ T gates near p = 10⁻³. Also opened the full text (version 2): 4.2 h and 3.7 × 10⁵ qubits against 4.5 h and 1.8 × 10⁶, 100 logical qubits, 1 µs cycle, CNOT in 2d cycles, and the statement that it was prepared in parallel with and is consistent with arXiv:1808.02892.",
    },
    {
      title: "Magic State Distillation: Not as Costly as You Think",
      url: "https://web3.arxiv.org/abs/1905.06903v2",
      publisher: "arXiv (Daniel Litinski)",
      note: "Opened 30 December 2026. Abstract page (arXiv mirror): Litinski, version 1 of 16 May 2019, version 2 of 24 July 2019 (protocol fix), version 3 of 6 November 2019; most distillation qubits can use low code distance; in some cases one magic state costs less than a full-distance logical Clifford gate.",
    },
    {
      title: "Active volume: An architecture for efficient fault-tolerant quantum computers with limited non-local connections",
      url: "https://arxiv.org/abs/2211.15465",
      publisher: "arXiv (Litinski and Nickerson)",
      note: "Opened 30 December 2026. Abstract page: submitted 28 November 2022; cost set by the active volume of logical operations, O(log N) links per site, 44 times faster 2048-bit factoring than a general-purpose design without non-local links, photonic fusion-based implementation.",
    },
    {
      title: "Assessing requirements to scale to practical quantum advantage",
      url: "https://arxiv.org/abs/2211.07629",
      publisher: "arXiv (Beverland and colleagues)",
      note: "Opened 30 December 2026. Abstract page: ten authors led by Beverland, Murali and Troyer, submitted 14 November 2022; layered resource-estimation framework; several hundred thousand to a few million physical qubits for practical advantage in three applications.",
    },
    {
      title: "Inplace Access to the Surface Code Y Basis",
      url: "https://arxiv.org/abs/2302.07395",
      publisher: "arXiv; journal DOI 10.22331/q-2024-04-08-1310",
      note: "Opened 30 December 2026. Abstract page: Gidney, submitted 14 February 2023, version 2 of 1 April 2024, DOI 10.22331/q-2024-04-08-1310; Y-basis measurement and initialisation in ⌊d/2⌋ + 2 rounds within the patch, nearly an order of magnitude cheaper.",
    },
    {
      title: "Entangling logical qubits with lattice surgery",
      url: "https://arxiv.org/abs/2006.03071",
      publisher: "arXiv; journal version DOI 10.1038/s41586-020-03079-6",
      note: "Opened 30 December 2026. Abstract page: Erhard, Poulsen Nautrup, Meth and colleagues (11 authors), submitted 4 June 2020, DOI 10.1038/s41586-020-03079-6; lattice surgery between two topologically encoded qubits on a 10-qubit trapped-ion processor, logical entanglement and teleportation.",
    },
    {
      title: "Realizing Lattice Surgery on Two Distance-Three Repetition Codes with Superconducting Qubits",
      url: "https://arxiv.org/abs/2501.04612",
      publisher: "arXiv; journal version DOI 10.1038/s41567-025-03090-6",
      note: "Opened 30 December 2026. Abstract page: Besedin, Kerschbaum, Knoll and 12 others, submitted 8 January 2025, DOI 10.1038/s41567-025-03090-6; lattice surgery between two distance-3 repetition codes made by splitting a distance-3 surface code; decoded ZZ value better than an unencoded circuit; logical Pauli transfer matrix by tomography.",
    },
    {
      title: "A superconducting surface-code processor with lattice-surgery logical operations",
      url: "https://arxiv.org/html/2606.06598",
      publisher: "arXiv (Zhejiang University and collaborators, 2026)",
      note: "Opened 30 December 2026. HTML full text: 125-qubit transmon array, median CZ fidelity 0.996; two distance-3 rotated surface-code patches merged into a 7 × 3 code and split; per-cycle logical error 0.0365 and 0.0282; logical Bell fidelity 0.372 raw and 0.925 with post-selection keeping about 0.5%; authors’ caveats on post-selection and leakage. Peer-review status not shown on the page.",
    },
    {
      title: "Lattice Surgery for Dummies",
      url: "https://arxiv.org/html/2404.13202v2",
      publisher: "arXiv (Chatterjee, Das and Ghosh, 2024)",
      note: "Opened 30 December 2026. HTML full text (version 2 of 24 April 2024): tutorial on surface codes and lattice surgery; Section V-B writes gates as Pauli rotations citing Litinski’s paper and schedules a five-qubit circuit; no treatment of the tile game itself.",
    },
  ],
};
