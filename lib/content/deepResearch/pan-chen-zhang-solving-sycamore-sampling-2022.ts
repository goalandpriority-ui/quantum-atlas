import type { DeepProfile } from "../deepTypes";

export const panChenZhangSolvingSycamoreSampling2022Deep: DeepProfile = {
  "checkedOn": "December 29, 2026",
  "sections": [
    {
      "heading": "What counted as solving the 2019 task",
      "body": [
        "The paper’s title makes a specific claim, and it is worth stating it narrowly. The task is the one Google ran in 2019: take the 53-qubit, 20-cycle Sycamore circuit, produce about a million bitstrings, and make their distribution overlap the ideal one at least as well as the chip did. Pan, Chen and Zhang add one condition that earlier classical attempts had not met: the samples must be independent, as the chip’s were, rather than a pile of near-copies that share most of their bits.",
        "Under that reading the paper’s claim is that the task was performed, on real hardware, with every condition met and the fidelity estimated rather than measured at full size. The table sets the paper’s reported numbers beside the figures it attributes to the 2019 experiment. Ratios in the last column are computed for this page."
      ],
      "table": {
        "caption": "The 2019 chip and Pan, Chen and Zhang’s classical run, as reported in the paper (arXiv:2111.03011v2); ratios computed for this page",
        "headers": [
          "Quantity",
          "Sycamore chip (2019, as summarised in the paper)",
          "Pan, Chen and Zhang (2021–22)",
          "Ratio"
        ],
        "rows": [
          [
            "Samples",
            "about one million",
            "2²⁰ = 1,048,576",
            "about 1"
          ],
          [
            "Fidelity with the ideal state",
            "about 0.002",
            "about 0.0037 (estimated)",
            "about 1.85 times higher"
          ],
          [
            "Samples independent?",
            "yes",
            "yes, one per independent group",
            "same"
          ],
          [
            "Wall-clock time",
            "about 200 s",
            "about 15 h",
            "270 times slower"
          ],
          [
            "Hardware",
            "53 working superconducting qubits",
            "512 NVIDIA V100 GPUs",
            "not comparable"
          ],
          [
            "Earlier classical estimate",
            "10,000 years (Google, one method)",
            "done, not estimated",
            "about 5.8 million times less than the estimate"
          ]
        ]
      },
      "after": [
        "The last ratio, 10,000 years against 15 hours, is about 5.8 × 10⁶ (computed for this page). That number, not any race against 200 seconds, is what the paper changed. It turned a cost estimate that had carried the supremacy headline into a measured run, which is a stronger kind of evidence than either side had before."
      ]
    },
    {
      "heading": "Breaking edges on a 12-qubit circuit: watching fidelity halve",
      "body": [
        "The central trick is that a tensor-network contraction is a sum, and keeping part of the sum gives a state whose fidelity with the true state is the share of the sum you kept. The paper does this by fixing both inputs of four fSim gates, which breaks K = 8 edges. Fixing an index to 0 inserts the projector |0⟩⟨0| = ½I + ½σz, and the paper’s argument is that the I half carries the state while the σz half scrambles it.",
        "To see this with numbers, we built a small stand-in, chosen for this page and much simpler than Sycamore: 12 qubits in a line, 14 layers of random single-qubit gates followed by CZ gates on alternating neighbouring pairs. After layer 7 we fix k wires to 0, which is exactly the paper’s kind of cut on a smaller scale, run the remaining 7 layers, and compare the result with the uncut circuit. Because the second half of the circuit is unitary, the slices with different values on the cut wires stay orthogonal, and the fidelity of the normalised cut state equals the weight of the slice that was kept. That weight is a squared norm, which is the quantity the paper checks in its Fig. 3.",
        "The listing below was run for this page and averages over 40 random circuits."
      ],
      "code": {
        "caption": "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Toy model of edge breaking: 12 qubits, 14 layers, k wires fixed to 0 after layer 7, 40 random circuits.",
        "lines": [
          "import numpy as np",
          "n, depth, cut_at, trials = 12, 14, 7, 40",
          "def haar2(rng):",
          "    q, r = np.linalg.qr(rng.normal(size=(2, 2)) + 1j * rng.normal(size=(2, 2)))",
          "    return q * (np.diag(r) / abs(np.diag(r)))",
          "def run(psi, layers, rng):                   # random 1-qubit gates, then CZ bricks",
          "    psi = psi.reshape([2] * n)",
          "    for t in layers:",
          "        for q in range(n): psi = np.moveaxis(np.tensordot(haar2(rng), psi, axes=([1], [q])), 0, q)",
          "        for q in range(t % 2, n - 1, 2): psi[(slice(None),) * q + (1, 1)] *= -1",
          "    return psi",
          "F = np.zeros((trials, 5))",
          "for s in range(trials):",
          "    mid = run(np.eye(1, 2**n, 0, dtype=complex), range(cut_at), np.random.default_rng(s))",
          "    exact = run(mid.copy(), range(cut_at, depth), np.random.default_rng(1000 + s)).ravel()",
          "    for k in range(1, 6):                    # break k wires: keep only the slice where they read 0",
          "        cut = mid.copy(); cut[(1,) + (slice(None),) * (n - 1)] = 0",
          "        for q in range(1, k): cut[(slice(None),) * q + (1,)] = 0",
          "        part = run(cut, range(cut_at, depth), np.random.default_rng(1000 + s)).ravel()",
          "        F[s, k - 1] = abs(np.vdot(exact, part))**2 / np.vdot(part, part).real",
          "for k in range(1, 6):",
          "    print(f'k={k}  kept 1/{2**k:<2}  mean F={F[:, k-1].mean():.4f}  (2^-k={2**-k:.4f})  min {F[:, k-1].min():.4f}  max {F[:, k-1].max():.4f}')"
        ]
      },
      "table": {
        "caption": "Output of the listing (computed for this page): fidelity of the cut circuit with the exact one, over 40 random 12-qubit circuits",
        "headers": [
          "Wires cut k",
          "Share of slices kept",
          "2⁻ᵏ",
          "Mean fidelity",
          "Lowest",
          "Highest"
        ],
        "rows": [
          [
            "1",
            "1/2",
            "0.5000",
            "0.5223",
            "0.2179",
            "0.8185"
          ],
          [
            "2",
            "1/4",
            "0.2500",
            "0.2494",
            "0.0840",
            "0.4449"
          ],
          [
            "3",
            "1/8",
            "0.1250",
            "0.1178",
            "0.0285",
            "0.2777"
          ],
          [
            "4",
            "1/16",
            "0.0625",
            "0.0594",
            "0.0128",
            "0.1601"
          ],
          [
            "5",
            "1/32",
            "0.0312",
            "0.0296",
            "0.0049",
            "0.0986"
          ]
        ]
      },
      "after": [
        "Step by step for k = 3: the cut keeps one of 2³ = 8 slices, so on average the kept slice holds 1/8 = 0.125 of the state’s weight, and the 40 circuits average 0.1178. The spread is wide, from 0.0285 to 0.2777: in a 12-qubit toy the weight of one slice varies a lot from one random circuit to the next.",
        "Two lessons carry over to the paper. The average follows 2⁻ᵏ closely, which is the basis for its 2⁻⁸ factor. And a single circuit can sit far from the average, which is why the authors compute the norm of their kept part for the actual 53-qubit circuit instead of trusting 2⁻⁸ alone. For the real circuit, the paper’s Fig. 3 shows the kept weight matching the expected fraction. The 0.9565 factor has a different source: at 21 further edges the fSim gate is nearly rank-one, so dropping its weaker part loses only a little, a factor (sin²θ + 1)/2 per edge according to the paper."
      ]
    },
    {
      "heading": "The sparse state: 67 million amplitudes instead of 9 quadrillion",
      "body": [
        "A sampler needs probabilities, and the obvious ways to get them are both bad. Computing the whole 53-qubit state means 2⁵³ ≈ 9.007 × 10¹⁵ amplitudes. Computing one amplitude per contraction is cheap per run, but a million samples then need many millions of contractions. Earlier batch methods sat in between: one contraction with a few qubits left open gives a group of correlated amplitudes, and the paper says that getting uncorrelated samples this way means repeating the contraction thousands of times, which it calls unaffordable, noting that one earlier attempt contracted 2,000 batches and padded them with 998,000 random bitstrings.",
        "The sparse state turns the requested list into the output boundary of the network. The paper asks for L = 2²⁰ random settings of 47 closed qubits, each paired with all 2⁶ = 64 settings of 6 open qubits. The arithmetic below is computed for this page from the paper’s sizes, using its complex64 data type of 8 bytes per number."
      ],
      "bullets": [
        "Amplitudes requested: 2²⁰ × 2⁶ = 2²⁶ = 67,108,864, which is 2⁻²⁷ ≈ 7.45 × 10⁻⁹ of all 2⁵³.",
        "Memory for the sparse state: 2²⁶ × 8 bytes = 512 MiB.",
        "Memory for the full state at the same precision: 2⁵³ × 8 bytes ≈ 7.2 × 10¹⁶ bytes, about 72 PB.",
        "Head tensor before slicing: 2⁴⁵ entries × 8 bytes = 256 TiB, which no GPU holds.",
        "Head piece after enumerating 16 indices: 2⁴⁵ ÷ 2¹⁶ = 2²⁹ entries, 4 GiB; the largest intermediate per subtask, 2³⁰ entries, is 8 GiB, inside a 32 GB V100.",
        "Chance that two of the 2²⁰ random closed-bit settings coincide: about (2²⁰)² ÷ (2 × 2⁴⁷) = 1/256, so in practice every group is distinct."
      ],
      "after": [
        "The reason one contraction is enough is the head and tail split. The head is the part of the network away from the output, identical for every requested bitstring, and it costs the most. The tail connects the head piece to the sparse boundary. Because the tail is contracted against all 2²⁶ requested entries at once, the expensive head work is paid once per subtask, not once per group. In Table I the head and tail of one subtask cost about the same, 2.38 × 10¹³ and 2.94 × 10¹³ operations, even though the tail serves 67 million amplitudes. That balance is the whole economy of the method."
      ]
    },
    {
      "heading": "Why one draw per group keeps the score honest",
      "body": [
        "Inside a group of 64 bitstrings the authors run a Metropolis chain on the approximate probabilities and keep one bitstring. A different rule, keeping the most probable bitstring of each group, would give a much higher XEB from the same amplitudes. The difference matters because Pan and Zhang’s March 2021 preprint reported XEB 0.739 from correlated bitstrings, and readers needed to know whether the new 0.0037 meant the same kind of thing.",
        "A short calculation, done for this page, separates the two. Model the ideal probabilities of random-circuit outputs as Porter–Thomas, so that N·p has an exponential distribution with mean 1, and model the approximate amplitudes as correlated with the ideal ones so that their fidelity is F. If one bitstring is drawn per group of size l in proportion to the approximate probabilities, the expected linear XEB, the average of N·p − 1 over samples, works out to F × (l − 1)/(l + 1). If instead the most probable member is kept, it works out to F × (H_l − 1), where H_l = 1 + 1/2 + … + 1/l.",
        "For l = 64: (l − 1)/(l + 1) = 63/65 = 0.9692, and H₆₄ − 1 = 3.7439. With the paper’s F = 0.0037362, drawing gives an expected XEB of 0.00362 and keeping the top member gives 0.01399. A Monte Carlo run of 15 million simulated groups at F = 0.0037 gave 0.00364 ± 0.00026 and 0.01360, against formula values at that F of 0.00359 and 0.01385, a match within noise."
      ],
      "table": {
        "caption": "Expected linear XEB from one bitstring per group, Porter–Thomas model (computed for this page and checked by Monte Carlo)",
        "headers": [
          "Group size l",
          "Draw in proportion, exact state (F = 1)",
          "Keep the top one, exact state (F = 1)",
          "Draw in proportion, F = 0.0037362"
        ],
        "rows": [
          [
            "1",
            "0",
            "0",
            "0"
          ],
          [
            "2",
            "0.333",
            "0.500",
            "0.00125"
          ],
          [
            "8",
            "0.778",
            "1.718",
            "0.00291"
          ],
          [
            "64",
            "0.969",
            "3.744",
            "0.00362"
          ],
          [
            "1,024",
            "0.998",
            "6.509",
            "0.00373"
          ]
        ]
      },
      "after": [
        "Read across the l = 64 row. Drawing in proportion recovers about 97 percent of the true fidelity as the score, which is why the paper can say a group of 64 is enough and why its estimated fidelity and sample XEB agree on small circuits (its Fig. 11). Keeping the top member would report a score 3.7 times the real overlap. That kind of inflation is legitimate when the target is only the XEB number, and the 2024 Leapfrogging Sycamore preprint uses top-k post-processing on purpose, but it means the score no longer measures fidelity. The 2022 paper chose the rule under which the two stay equal."
      ]
    },
    {
      "heading": "Fidelity is a dial: cost at other targets",
      "body": [
        "Because the kept share of the network sets the fidelity, the authors could have aimed lower or higher. The figures below are an illustration computed for this page, not results from the paper. They assume that run time scales in proportion to the kept share, as the paper’s path-counting argument suggests, and that the 15-hour run is the reference point. Real costs would also shift because different cuts change the best contraction order.",
        "The exaflop projection can be read the same way. The paper’s Discussion gives about 2.79 × 10¹⁹ floating-point operations, which is 8 times the 3.489 × 10¹⁸ complex operations of Table I, one complex multiply-add counting as 8 real operations."
      ],
      "table": {
        "caption": "Illustration computed for this page from the paper’s 15 h, 0.0037 and 2.79 × 10¹⁹ flops; assumes cost proportional to the kept share",
        "headers": [
          "Scenario",
          "Assumption",
          "Estimated time"
        ],
        "rows": [
          [
            "Paper’s run, F ≈ 0.0037",
            "512 V100 GPUs, as reported",
            "15 h"
          ],
          [
            "Match the chip, F = 0.002",
            "keep 0.002 ÷ 0.0037 of the work",
            "about 8.0 h"
          ],
          [
            "F = 0.001",
            "keep 0.001 ÷ 0.0037 of the work",
            "about 4.0 h"
          ],
          [
            "No broken edges, F ≈ 0.9565",
            "256 times the work",
            "about 3,840 h, or 160 days"
          ],
          [
            "Exaflop machine at 100 percent efficiency",
            "2.79 × 10¹⁹ ÷ 10¹⁸ per s",
            "27.9 s"
          ],
          [
            "Exaflop machine at 50 percent",
            "same work",
            "55.8 s"
          ],
          [
            "Exaflop machine at 18.85 percent, the paper’s measured GPU efficiency",
            "same work",
            "about 148 s"
          ]
        ]
      },
      "after": [
        "Two readings follow. The 160-day row shows what the low fidelity bought: a near-exact simulation of the same circuit by the same method would have taken months, so the classical run depended on the chip being noisy. And the exaflop rows show that a few dozen seconds needs efficiency well above what the authors reached on their own cluster; at their measured rate the projection comes out near 148 seconds, still under the chip’s 200 seconds but not by much."
      ]
    },
    {
      "heading": "The same task on classical hardware, 2019 to 2024",
      "body": [
        "The 2019 circuit drew a run of classical attempts. The table lists those whose pages were opened for this summary, with each source’s own figures. They are not directly comparable: some are estimates, some produce correlated samples, and the target fidelity and hardware differ. GPU-hours are computed for this page as GPUs × time."
      ],
      "table": {
        "caption": "Classical work on Google’s 53-qubit, 20-cycle sampling task, as reported by each source; GPU-hours computed for this page",
        "headers": [
          "Date",
          "Group",
          "What was reported",
          "Hardware and time",
          "Run or estimate"
        ],
        "rows": [
          [
            "Oct 2019",
            "Google (Martinis and Boixo blog)",
            "classical cost of a similar output",
            "10,000 years on the fastest supercomputer",
            "estimate"
          ],
          [
            "Oct 2019",
            "Pednault et al., IBM",
            "all amplitudes, high fidelity, using disk storage",
            "a matter of days on Summit",
            "estimate"
          ],
          [
            "May 2020",
            "Huang et al.",
            "tensor-network simulation of the task",
            "under 20 days on a Summit-comparable cluster",
            "estimate"
          ],
          [
            "Mar 2021",
            "Pan and Zhang",
            "10⁶ correlated bitstrings, XEB 0.739",
            "60 GPUs, about 5 days (7,200 GPU-hours)",
            "run"
          ],
          [
            "Oct 2021",
            "Liu et al., Sunway",
            "sampling time for the task",
            "304 s on the new Sunway supercomputer; samples correlated, per Zhao et al.",
            "run"
          ],
          [
            "Nov 2021",
            "Pan, Chen and Zhang",
            "10⁶ uncorrelated samples, F ≈ 0.0037",
            "512 V100 GPUs, about 15 h (7,680 GPU-hours)",
            "run"
          ],
          [
            "Dec 2021",
            "Kalachev et al.",
            "10⁶ samples, fidelity bounded at 0.002",
            "32 V100 GPUs, about 14.5 days (11,136 GPU-hours)",
            "run"
          ],
          [
            "Dec 2021",
            "Gao et al.",
            "XEB 2 to 12 percent of experiment, no full simulation",
            "one GPU, about 2 s",
            "run (spoof of the score)"
          ],
          [
            "Jun 2024",
            "Zhao et al., Leapfrogging Sycamore",
            "3 × 10⁶ uncorrelated samples, XEB 0.002, 13.7 kWh",
            "1,432 A100 GPUs, 86.4 s (about 34 GPU-hours)",
            "run"
          ]
        ]
      },
      "after": [
        "Per million samples, the 2024 run used about 11.5 GPU-hours against the 2022 paper’s 7,680, a factor of about 670 (computed for this page), on newer GPUs and with top-k selection. Zhao and coauthors also compare energy, citing 4.3 kWh for the chip’s run against their 13.7 kWh. Both figures are their reported values. The 2022 paper sits in the middle of this history: the first run to meet all three conditions of the original task, and the template its own authors later sped up."
      ]
    },
    {
      "heading": "What the paper overturned and what it left standing",
      "body": [
        "The brief version is that one cost estimate fell and the broader argument moved to larger circuits. The lists separate the two."
      ],
      "bullets": [
        "Overturned: the 10,000-year estimate for the 2019 task. It was a forecast for one algorithm, and this paper replaced it with a 15-hour measured run.",
        "Overturned: the idea that a classical answer would need exact or high-fidelity simulation. A noisy chip is matched by a noisy simulation, and fidelity is a dial on cost.",
        "Overturned: the objection that tensor-network answers only produced correlated samples. Groups are independent and one sample is drawn per group.",
        "Left standing: the chip was faster in wall-clock time. 200 seconds against 15 hours, until the 2024 preprint reported 86.4 seconds for three million samples.",
        "Left standing: the exponential cost. The method beat one circuit size; Google Quantum AI’s 2023 paper argues its 67-qubit, 32-cycle circuits are out of reach for existing supercomputers.",
        "Left standing: the chip did perform a quantum computation with measurable signal. Nothing in the paper questions the device’s fidelity of about 0.002.",
        "Left open: how to define a fair classical match. The paper meets fidelity and independence, but its samples come from a different wrong distribution than the chip’s."
      ],
      "after": [
        "The paper also never claims to settle the theory. Its argument is practical: for this circuit, with this noise level, the classical cost is hours on a modest cluster."
      ]
    },
    {
      "heading": "Common misreadings of the result",
      "body": [
        "The result is quoted often and usually in one line, which lets several mistakes in. Three are common enough to address.",
        "First, it is not a proof that quantum supremacy is impossible. The method is exponential in circuit size, and its cost grows quickly with qubits and depth. The 2023 phase-transition paper from Google Quantum AI uses this very run as the benchmark to beat and argues that its larger circuits do.",
        "Second, the 0.0037 is not a measured XEB at 53 qubits. It is an estimate from the cut count and the rank-one losses, cross-checked by the norm of the kept part and by agreement at 30, 38 and 45 qubits. The authors are explicit that the full-size XEB was too costly to compute.",
        "Third, faster than the chip refers only to the projection. The measured run was 270 times slower than the chip. The few-dozen-seconds figure assumes an exaflop machine at high efficiency, and the paper reports no such run.",
        "A smaller point: the 2021 Sunway result of 304 seconds is sometimes listed as the same achievement. Zhao and coauthors report that those samples were correlated, so it met a weaker version of the task."
      ]
    }
  ],
  "refs": [
    {
      "title": "Solving the sampling problem of the Sycamore quantum circuits (arXiv:2111.03011)",
      "url": "https://arxiv.org/abs/2111.03011",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Confirmed the title, the three authors Feng Pan, Keyang Chen and Pan Zhang, submission on 4 November 2021 and version 2 of 28 August 2022, the DOI 10.1103/PhysRevLett.129.090502, and the abstract’s claims: one contraction, one million samples at fidelity about 0.0037, about 15 hours on 512 GPUs, a few dozen seconds on an efficient exaflop machine, public code and samples."
    },
    {
      "title": "Solving the sampling problem of the Sycamore quantum circuits, full text (PDF)",
      "url": "https://arxiv.org/pdf/2111.03011",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Full text read: affiliations; 455 tensors; K = 8 broken edges at 4 fSim gates and the ½I + ½σz argument; 21 companion edges and the 0.9565 factor; 47 closed and 6 open qubits (11, 19, 28, 29, 37, 44), 2²⁰ groups of 64; Metropolis sampling per group; head size 2⁴⁵ and 2¹⁶ subtasks; Table I counts, efficiencies and 112 s plus 315 s per subtask; V100 GPUs with 32 GB; 2.79 × 10¹⁹ flops; validation at 30, 38 and 45 qubits; Google’s 0.002, 200 s and 10,000 years as summarised; the batch method padded with 998,000 random bitstrings."
    },
    {
      "title": "Quantum Supremacy Using a Programmable Superconducting Processor (blog post)",
      "url": "https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/",
      "publisher": "Google Research",
      "note": "Opened 29 December 2026. Checked the date (23 October 2019), the authors Martinis and Boixo, 54 qubits with 53 used, the 200-second run and the 10,000-year estimate with its assumption of a million CPU cores. Treated as the company’s claims."
    },
    {
      "title": "Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits (arXiv:1910.09534)",
      "url": "https://arxiv.org/abs/1910.09534",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Checked the authors Pednault, Gunnels, Nannicini, Horesh and Wisnieff, the dates 21 and 22 October 2019, and the abstract’s estimate that Summit could simulate the 53- and 54-qubit circuits to high fidelity and arbitrary depth in a matter of days, outputting all amplitudes."
    },
    {
      "title": "Classical Simulation of Quantum Supremacy Circuits (arXiv:2005.06787)",
      "url": "https://arxiv.org/abs/2005.06787",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Checked the thirteen authors led by Cupjin Huang and ending with Jianxin Chen, submission on 14 May 2020, and the abstract’s estimate of under 20 days on a Summit-comparable cluster."
    },
    {
      "title": "Simulating the Sycamore quantum supremacy circuits (arXiv:2103.03074)",
      "url": "https://arxiv.org/abs/2103.03074",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Checked the authors Feng Pan and Pan Zhang, submission on 4 March 2021, and the abstract’s 60-GPU cluster, one million correlated bitstrings with some entries fixed, and XEB 0.739."
    },
    {
      "title": "Closing the “Quantum Supremacy” Gap: Achieving Real-Time Simulation of a Random Quantum Circuit Using a New Sunway Supercomputer (arXiv:2110.14502)",
      "url": "https://arxiv.org/abs/2110.14502",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Checked the authors led by Yong Liu, submission on 27 October 2021, the DOI 10.1145/3458817.3487399, and the abstract’s 304-second sampling time, 1.2 Eflops single precision and about 42 million cores."
    },
    {
      "title": "Limitations of Linear Cross-Entropy as a Measure for Quantum Advantage (arXiv:2112.01657)",
      "url": "https://arxiv.org/abs/2112.01657",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Checked the authors Gao, Kalinowski, Chou, Lukin, Barak and Choi, submission on 3 December 2021, the PRX Quantum DOI, and the abstract’s one-GPU, 2-second algorithm reaching 2 to 12 percent of experimental XEB without simulating the circuits."
    },
    {
      "title": "Classical Sampling of Random Quantum Circuits with Bounded Fidelity (arXiv:2112.15083)",
      "url": "https://arxiv.org/abs/2112.15083",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Checked the authors Kalachev, Panteleev, Zhou and Yung, submission on 30 December 2021, and the abstract’s one million samples at fidelity bounded at 0.002 in about 14.5 days on 32 V100 GPUs, plus the Zuchongzhi projection of about 4 days on 4,480 A100 GPUs."
    },
    {
      "title": "Leapfrogging Sycamore (arXiv:2406.18889), HTML full text",
      "url": "https://arxiv.org/html/2406.18889v1",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Full text read: authors including Pan Zhang, Feng Pan, Chao-Yang Lu and Jian-Wei Pan; three million uncorrelated samples in 86.4 s on 1,432 A100 GPUs at XEB 0.002 using 13.7 kWh; the cited 4.3 kWh for the chip; top-k post-processing; 0.03 percent of 2²⁴ subtasks contracted; the statement that earlier Sunway samples were correlated and the listing of Pan et al. at 15 hours, 512 GPUs and 0.0037. Preprint claims."
    },
    {
      "title": "Phase transition in Random Circuit Sampling, full text (arXiv:2304.11119)",
      "url": "https://arxiv.org/pdf/2304.11119",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Full text read: the statement that Ref. 16, Pan, Chen and Zhang, classically sampled the 2019 experiment in 15 hours using 512 GPUs; the 67-qubit, 32-cycle experiment with estimated fidelity 1.5 × 10⁻³; the claim that its cost is beyond existing supercomputers; the Nature DOI 10.1038/s41586-024-07998-6."
    },
    {
      "title": "Computational advantage of quantum random sampling (arXiv:2206.04079)",
      "url": "https://arxiv.org/abs/2206.04079",
      "publisher": "arXiv",
      "note": "Opened 29 December 2026. Checked the authors Hangleiter and Eisert, the dates (June 2022 to March 2023), the journal reference Rev. Mod. Phys. 95, 035001 (2023), and the abstract’s coverage of complexity, verification, experiments and classical simulation."
    }
  ]
};
