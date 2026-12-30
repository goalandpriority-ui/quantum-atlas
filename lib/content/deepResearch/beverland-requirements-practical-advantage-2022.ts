import type { DeepProfile } from "../deepTypes";

export const beverlandRequirementsPracticalAdvantage2022Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Six assumed qubits and the clock each one sets",
      body: [
        "The paper’s results are a grid: three workloads run on six qubit models. Before reading any physical number it helps to see what each model contributes. A model is a handful of numbers: how long a gate or measurement takes, how often a Clifford operation fails, and how good a raw T state is. The error-correction scheme then turns those into a cost per patch and a length for one logical time step, the unit in which the whole algorithm is scheduled.",
        "The table lists the six models from the authors’ Table II, the scheme the estimator selected for each, and the length of one logical time step per unit of code distance, computed for this page from the Table V formulas. The gate-based surface code takes (4 t_gate + 2 t_meas) per unit of distance. The Hastings–Haah code, selected for both Majorana models in the factoring example of Table III, takes 3 t_meas per unit of distance and needs 4d² + 8(d − 1) physical qubits per patch instead of the surface code’s 2d².",
      ],
      table: {
        caption: "Qubit models as reported in Beverland and colleagues’ Table II (arXiv:2211.07629, full text opened 30 December 2026). The last column is computed for this page from the Table V time-step formulas.",
        headers: ["Model", "Gate / measurement time", "Clifford error", "T-state error", "Scheme used", "Time step per unit of d"],
        rows: [
          ["(µs, 10⁻³)", "100 µs / 100 µs", "10⁻³", "10⁻⁶", "Surface code, gate-based", "600 µs"],
          ["(µs, 10⁻⁴)", "100 µs / 100 µs", "10⁻⁴", "10⁻⁶", "Surface code, gate-based", "600 µs"],
          ["(ns, 10⁻³)", "50 ns / 100 ns", "10⁻³", "10⁻³", "Surface code, gate-based", "400 ns"],
          ["(ns, 10⁻⁴)", "50 ns / 100 ns", "10⁻⁴", "10⁻⁴", "Surface code, gate-based", "400 ns"],
          ["(ns, 10⁻⁴)*", "100 ns measurements", "10⁻⁴", "0.05", "Hastings–Haah", "300 ns"],
          ["(ns, 10⁻⁶)*", "100 ns measurements", "10⁻⁶", "0.01", "Hastings–Haah", "300 ns"],
        ],
      },
      after: [
        "Two things stand out. The slow and fast gate-based models differ by a factor of 1,500 in the time step (600 µs against 400 ns) but not at all in the distance they need, because distance depends only on error rates. So the slow models carry the same qubit counts, to within the factory differences, and runtimes about 1,500 times longer. And the Majorana models pay for their short clock with bigger patches: at d = 15 a Hastings–Haah patch uses 1,012 physical qubits, three times the 338 that a surface-code patch uses at d = 13 (computed for this page).",
      ],
    },
    {
      heading: "How Table I is assembled from a program",
      body: [
        "Everything in the physical tables starts from four logical numbers per workload: the patch count Q, the number of logical time steps C, the number of T states M and the failure budget ε. The estimator obtains them from the compiled program. Its compilation scheme rotates every single-qubit rotation into a Z rotation, rewrites each Toffoli as a CCZ, moves all Clifford gates to the end of the circuit and turns what remains into multi-qubit Pauli measurements. One measurement is one logical time step; a CCZ costs three steps and four T states; an arbitrary rotation costs a synthesised run of T gates.",
        "Appendix D writes the depth and the T-state count as sums. The minimum number of steps C_min adds the measurements, rotations and T gates, the synthesis depth times the number of layers that contain a rotation, and three steps per Toffoli. The T-state count M adds the synthesis cost times the number of rotations, four per Toffoli and the explicit T gates. Appendix E then shares ε equally, so each patch may fail with probability at most (ε/3)/(Q·C) per step and each T state with at most (ε/3)/M.",
        "For the chemistry workload, with Q = 2,740, C = 4.1 × 10¹¹, M = 5.4 × 10¹¹ and ε = 0.01, those targets come to 2.97 × 10⁻¹⁸ per patch per step and 6.17 × 10⁻¹⁵ per T state (computed for this page). The second matches the 6.1 × 10⁻¹⁵ printed in Table I. The first does not match the 3.0 × 10⁻¹⁷ that the HTML rendering of Table I shows; that value would follow from ε = 0.1. The distances settle which is meant: with a target of 3.0 × 10⁻¹⁷ the surface-code rule would choose d = 31 on the 10⁻³ models and d = 15 on the 10⁻⁴ models, while Table IV reports 33 and 17, exactly what 2.97 × 10⁻¹⁸ gives.",
      ],
      bullets: [
        "Patches: Q = 2Q_alg + ⌈√(8Q_alg)⌉ + 1, so 1,318 algorithm qubits for chemistry become 2,740 patches.",
        "If all of chemistry’s 5.4 × 10¹¹ T states came from Toffolis at four each, that would be 1.35 × 10¹¹ Toffolis (computed for this page; the paper does not split M by source).",
        "The Resource Estimation lesson reproduces the dynamics and factoring targets and four Table IV runtimes; this page uses the chemistry workload and the Majorana rows instead.",
      ],
    },
    {
      heading: "Worked example: rebuilding the 1.9-million-qubit chemistry estimate",
      body: [
        "This section rebuilds one cell of Table IV, chemistry on the (ns, 10⁻⁴) gate-based model, from the paper’s published formulas and inputs. Microsoft’s reported answer is d = 17, 17 factories, 15% of qubits in factories, 1.9 million physical qubits and 1.0 month. Every step below was checked in check.py for this page.",
      ],
      bullets: [
        "Step 1, the target. Each of the 2,740 patches may fail with probability at most 2.97 × 10⁻¹⁸ per logical time step, from the equal three-way split of ε = 0.01 over 4.1 × 10¹¹ steps.",
        "Step 2, the distance. The gate-based surface code fails with P(d) = 0.03 (p/0.01)^((d+1)/2). At p = 10⁻⁴ the ratio p/0.01 is 0.01, so P(15) = 0.03 × 10⁻¹⁶ = 3.0 × 10⁻¹⁸. That misses the target by 1.1%. P(17) = 3.0 × 10⁻²⁰ passes, so d = 17, as reported. Because the table rounds C to two figures, d = 15 against d = 17 is a near tie here, and a slightly smaller C would have flipped it.",
        "Step 3, data qubits. A patch uses 2d² = 578 physical qubits, so 2,740 patches use 1,583,720.",
        "Step 4, the clock. One logical time step is (4 × 50 ns + 2 × 100 ns) × 17 = 6.8 µs, and 4.1 × 10¹¹ steps take 2.79 × 10⁶ seconds, or 32.3 days. Table IV reports 1.0 month.",
        "Step 5, the factory. Each T state must fail with probability at most 6.17 × 10⁻¹⁵. In Table VII the factory with output error 2.1 × 10⁻¹⁵ qualifies: two rounds of distillation, 16,000 physical qubits and 83.2 µs per output state.",
        "Step 6, how many factories. In 2.79 × 10⁶ seconds one factory makes 2.79 × 10⁶ / 83.2 × 10⁻⁶ = 3.35 × 10¹⁰ states. The run needs 5.4 × 10¹¹, so 16.1 factories, rounded up to 17, as reported. This ignores the chance that a distillation round is rejected, which would add to the count.",
        "Step 7, the total. 1,583,720 + 17 × 16,000 = 1,855,720 physical qubits, which rounds to the reported 1.9 million, with 272,000 or 14.7% in factories against the reported 15%.",
      ],
      after: [
        "Two lessons come out of the rebuild. First, the estimate is transparent: with Tables I, V and VII and two pages of appendix, a reader can reproduce Microsoft’s number to the precision printed. Second, a distance step is coarse. Had d = 15 been enough, patches would shrink to 450 qubits and the machine to about 1.5 million, so a 1% change in an input can move the headline by a fifth (computed for this page). Published estimates near such a step should be read with that in mind.",
      ],
    },
    {
      heading: "Checking the Majorana rows against their own formulas",
      body: [
        "The two Majorana models are the paper’s most distinctive feature and the hardest to check, because the Hastings–Haah row of Table V is partly garbled in the text available. Its prefactor reads as 0.07 and its threshold is unreadable. Table III settles which code is used: for factoring on the 10⁻⁴ Majorana model it selects Hastings–Haah at d = 15 with 1,012 qubits per patch, which matches 4d² + 8(d − 1). Taking the time step as 3 t_meas × d with 100 ns measurements, every Majorana runtime in Table IV can be recomputed.",
      ],
      table: {
        caption: "Majorana rows of Table IV as reported by Beverland and colleagues, beside values computed for this page from 4d² + 8(d − 1) qubits per patch and a 3 × 100 ns × d time step. Data-patch qubits exclude factories.",
        headers: ["Workload, model", "d", "Reported qubits", "Data-patch qubits (computed)", "Reported runtime", "Runtime (computed)"],
        rows: [
          ["Dynamics, 10⁻⁴*", "9", "5.8M", "89,240", "0.42 s", "0.41 s"],
          ["Dynamics, 10⁻⁶*", "5", "0.62M", "30,360", "0.23 s", "0.23 s"],
          ["Chemistry, 10⁻⁴*", "17", "4.5M", "3.52M", "24 mins (as extracted)", "24.2 days"],
          ["Chemistry, 10⁻⁶*", "9", "1.3M", "1.06M", "12 days", "12.8 days"],
          ["Factoring, 10⁻⁴*", "15", "26M", "25.8M", "15 hours", "15.0 hours"],
          ["Factoring, 10⁻⁶*", "7", "6.2M", "6.22M", "7.1 hours", "7.0 hours"],
        ],
      },
      after: [
        "Five of the six runtimes match. The sixth cannot be right as extracted: 24 minutes for 4.1 × 10¹¹ steps would mean 3.5 ns per logical step, shorter than a single 100 ns measurement. The formulas give 24.2 days, and the factory share (22%, so 3.52 million data qubits of 4.5 million) fits that row. This page reports it as about 24 days and flags the discrepancy.",
        "The rows also say something about the measurement-based surface code, the third scheme in Table V, whose time step is listed as 20 t_meas × d. Had the factoring row used it, the runtime would have been 100 hours, not 15 (computed for this page). The estimator evidently picked the Hastings–Haah code for both Majorana models, which is why they look fast.",
        "Finally, the distances bound the missing threshold. Assuming the 0.07 prefactor, the three distances chosen at 10⁻⁴ (9, 17 and 15) are all consistent only if the threshold p* lies between 0.94% and 1.10% (computed for this page). A value of 1% fits every Majorana row, and is what this page used.",
      ],
    },
    {
      heading: "All six chemistry rows from four formulas",
      body: [
        "The same reasoning fits in a short program. It takes the chemistry inputs from Table I, the error formula and patch size for each scheme from Table V, and the clock from Table II, and prints the distance, the data-patch qubits and the runtime for every model. It leaves out factories, which add 6% to 22% for this workload.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (the listing needs only the standard library). Saved as chem_rows.py for this page; the output is shown below.",
        lines: [
          "Q, C, eps = 2740, 4.1e11, 0.01",
          "P = (eps / 3) / (Q * C)",
          "sets = [(\"(us,1e-3)\", 1e-3, 0.03, 2, 600e-6), (\"(us,1e-4)\", 1e-4, 0.03, 2, 600e-6),",
          "        (\"(ns,1e-3)\", 1e-3, 0.03, 2, 400e-9), (\"(ns,1e-4)\", 1e-4, 0.03, 2, 400e-9),",
          "        (\"Maj 1e-4 HH\", 1e-4, 0.07, 4, 300e-9), (\"Maj 1e-6 HH\", 1e-6, 0.07, 4, 300e-9)]",
          "for name, p, a, k, step in sets:",
          "    d = 3",
          "    while a * (p / 0.01) ** ((d + 1) / 2) > P:",
          "        d += 2",
          "    n = 2*d*d if k == 2 else 4*d*d + 8*(d - 1)",
          "    print(name, d, round(Q*n/1e6, 2), round(C*step*d/86400, 1))",
          "# output:",
          "# (us,1e-3) 33 5.97 93958.3",
          "# (us,1e-4) 17 1.58 48402.8",
          "# (ns,1e-3) 33 5.97 62.6",
          "# (ns,1e-4) 17 1.58 32.3",
          "# Maj 1e-4 HH 17 3.52 24.2",
          "# Maj 1e-6 HH 9 1.06 12.8",
        ],
      },
      after: [
        "The last column is in days. 93,958 days is 257 years and 48,403 days is 133 years, against the reported 260 and 130 years; 62.6 days is the reported 2.0 months and 32.3 days the reported 1.0 month. Every distance matches Table IV. The spread from the slowest to the fastest model is about 7,900 times in runtime (260 years against 12 days), while between those two rows the qubit count changes by about five times (6.4 million against 1.3 million), which is the paper’s speed argument in one line of output.",
      ],
    },
    {
      heading: "Trading runtime for factories: the tenfold slowdown",
      body: [
        "Table IV includes a second version of the dynamics workload, scheduled over ten times its minimum number of steps. Fewer T states are then needed per step, so fewer factories run in parallel. The cost is a longer run and, because the per-step target shrinks when C grows, sometimes a larger distance. The table puts the two versions side by side.",
      ],
      table: {
        caption: "Quantum dynamics workload at minimum depth and at ten times minimum depth, as reported in Beverland and colleagues’ Table IV. Ratios in the last column are computed for this page.",
        headers: ["Model", "d at C_min / 10 C_min", "Factories", "Physical qubits", "Runtime", "Qubits saved, time added"],
        rows: [
          ["(µs, 10⁻³)", "19 / 21", "199 / 18", "3.0M / 0.46M", "29 min / 5.3 h", "6.5× fewer, 11× longer"],
          ["(µs, 10⁻⁴)", "9 / 11", "199 / 17", "0.68M / 0.11M", "14 min / 2.8 h", "6.2× fewer, 12× longer"],
          ["(ns, 10⁻³)", "19 / 21", "242 / 22", "8.2M / 0.94M", "1.1 s / 13 s", "8.7× fewer, 12× longer"],
          ["(ns, 10⁻⁴)", "9 / 11", "199 / 17", "0.68M / 0.11M", "0.56 s / 6.7 s", "6.2× fewer, 12× longer"],
          ["(ns, 10⁻⁴)*", "9 / 11", "260 / 22", "5.8M / 0.61M", "0.42 s / 5.0 s", "9.5× fewer, 12× longer"],
          ["(ns, 10⁻⁶)*", "5 / 5", "224 / 23", "0.62M / 0.09M", "0.23 s / 2.3 s", "6.9× fewer, 10× longer"],
        ],
      },
      after: [
        "Runtimes grow by slightly more than ten wherever the distance goes up by two, because each step is then longer as well. Qubits fall by six to ten times rather than by ten, because data patches do not shrink and in fact grow: on the (ns, 10⁻⁴) model, 230 patches at d = 11 use 55,660 qubits, about half of the slowed machine, against 37,260 at d = 9 (computed for this page). For a workload that already finishes in seconds the slower schedule is plainly the better buy, which is the paper’s point: the headline qubit count depends on a scheduling choice, not only on the algorithm.",
      ],
    },
    {
      heading: "Size, speed and controllability in numbers",
      body: [
        "Section IV turns the grid into three requirements. On speed the argument is the chemistry column. Logical inputs are fixed, so runtime is the number of steps times the length of a step, and only fast physical operations bring 4.1 × 10¹¹ steps inside a month. The authors write that a month or less on about a million physical qubits needs operations in under a microsecond, and that the chemistry case needs logical steps under 10 µs built from physical operations of about 100 ns. The worked example above lands at 6.8 µs per step.",
        "On size, the authors estimate that 10 million superconducting transmons would occupy about 10 square metres, about 1 mm² per qubit, and argue for qubits tens of microns across, with about 10 µm as a sweet spot, so that a machine fits on one wafer. The arithmetic for the 1.9-million-qubit chemistry machine shows why the scale matters (an illustration computed for this page, square grids assumed).",
      ],
      bullets: [
        "At a 10 µm pitch: 190 mm², a square about 1.4 cm on a side.",
        "At a 100 µm pitch: 0.019 m², about 14 cm on a side, larger than many chips but within a 300 mm wafer.",
        "At a 1 mm pitch, the transmon-like footprint implied by the paper’s 10 m² figure: 1.9 m², about 1.4 m on a side.",
      ],
      after: [
        "On control, the requirement is more than a million well-connected qubits run in parallel with every operation failing less than once in a thousand, plus a classical link carrying several terabytes per second for a few million qubits and decoding the authors put at petascale classical computing. These are the parts of the stack that the estimator does not cost, and the paper says so by listing them as requirements rather than results.",
      ],
    },
    {
      heading: "The factoring figure beside other RSA-2048 estimates",
      body: [
        "The most quoted number from the paper is its factoring cost, but it was never meant as a record. The estimator compiles a general Rust implementation of Shor’s algorithm with one layout and one compilation scheme. Hand-built designs use tricks the tool does not search for, so comparisons should be read as how much specialisation is worth, not as competing claims about the same machine.",
      ],
      table: {
        caption: "Published RSA-2048 estimates, each under its own assumptions, as reported by the authors on the pages opened 30 December 2026.",
        headers: ["Source", "Hardware assumption", "Physical qubits", "Runtime"],
        rows: [
          ["Gidney and Ekerå 2019", "0.1% gate error, 1 µs cycle, 10 µs reaction", "20 million", "8 hours"],
          ["Beverland et al. 2022, (ns, 10⁻³)", "10⁻³ error, 400 ns × d per step", "37 million", "1.5 days"],
          ["Beverland et al. 2022, (ns, 10⁻⁴)", "10⁻⁴ error, 400 ns × d per step", "8.7 million", "18 hours"],
          ["Beverland et al. 2022, (ns, 10⁻⁶)*", "Majorana, 10⁻⁶, Hastings–Haah", "6.2 million", "7.1 hours"],
          ["Gidney 2025", "0.1% gate error, 1 µs cycle, 10 µs reaction", "under 1 million", "under 1 week"],
        ],
      },
      after: [
        "Against Gidney and Ekerå, the (ns, 10⁻³) row uses a similar error rate and a faster clock, yet needs 1.85 times the qubits and four to five times the runtime (computed for this page). Against Gidney’s 2025 design it needs more than 37 times the qubits. Gidney attributes his reduction to approximate residue arithmetic, yoked surface codes for idle qubits and magic-state cultivation, none of which the 2022 tool models. Factories are only about 1% of the paper’s factoring machine; the 25,481 data patches at d = 27 hold nearly all 37 million qubits, so savings had to come from fewer or cheaper logical qubits.",
      ],
    },
    {
      heading: "What the paper is taken to say, and what it shows",
      body: [
        "The paper is often cited as Microsoft’s estimate of what a useful quantum computer needs. That is fair for its headline, a few hundred thousand to millions of physical qubits, but the specific numbers carry conditions that tend to be dropped in retelling.",
      ],
      bullets: [
        "It does not show that Majorana qubits are better. Their good rows follow from assumed error rates of 10⁻⁴ and 10⁻⁶; Microsoft’s own 2025 Majorana 1 announcement reports an initial readout error of 1%.",
        "It does not show a quantum advantage for chemistry or dynamics. It costs the quantum side only; whether classical methods can match these instances is outside its scope.",
        "It does not set a lower bound. Its figures are upper estimates for one compilation path, and the factoring cost has since fallen by more than an order of magnitude.",
        "It does show, with reproducible arithmetic, that the same logical program can cost seconds or centuries depending on physical speed, and that factory overhead ranges from almost nothing to almost everything depending on the workload’s T-state rate.",
      ],
      after: [
        "Later work kept the framing. Hoefler, Häner and Troyer (2023) assume a future machine of 10,000 logical qubits with 10 µs logical gates and conclude that quadratic speedups will not pay off, pointing to the Beverland framework for detailed follow-up estimates. Dalzell and co-authors’ survey of end-to-end complexities, first posted in 2023, cites the paper as a source for transverse-field Ising dynamics costs. Van Dam, Mykhailova and Soeken (2023, revised 2024) describe the open-source tool, now with user-defined qubits and distillation units, and Microsoft’s documentation, last updated in October 2026, describes Pareto-frontier output of qubits against runtime.",
        "Open questions remain where the paper left them. Real decoders and reaction times, correlated errors such as those Google Quantum AI reported about once an hour in its 2024 below-threshold experiment, and codes with lower overhead than the surface code would all move these estimates, and the tool’s value is that such changes can be fed in and the effect read off.",
      ],
    },
  ],
  refs: [
    {
      title: "Assessing requirements to scale to practical quantum advantage",
      url: "https://arxiv.org/abs/2211.07629",
      publisher: "arXiv (M. E. Beverland, P. Murali, M. Troyer, K. M. Svore, T. Hoefler, V. Kliuchnikov, G. H. Low, M. Soeken, A. Sundaram, A. Vaschillo)",
      note: "Opened 30 December 2026. Abstract page: confirmed title, ten authors, single version v1 submitted 14 November 2022, no journal reference, and the abstract’s conclusion of hundreds of thousands to millions of physical qubits. Also opened the full text at arxiv.org/pdf/2211.07629v1 and read Tables I, II, IV, V, VI and VII and Appendices D and E, the source of every Table IV figure on this page.",
    },
    {
      title: "Assessing requirements to scale to practical quantum advantage (HTML rendering)",
      url: "https://ar5iv.labs.arxiv.org/html/2211.07629",
      publisher: "ar5iv, arXiv Labs",
      note: "Opened 30 December 2026. Checked the author affiliations (Microsoft Quantum Redmond and Zürich; ETH Zürich), the Table I chemistry logical-error entry shown as 3.0 × 10⁻¹⁷, the Table III factoring example (Hastings–Haah selected for the Majorana model at d = 15, 1,012 qubits per patch), the one-month runtime sentence and the body text’s 200 logical qubits for dynamics.",
    },
    {
      title: "Quantum computing enhanced computational catalysis",
      url: "https://arxiv.org/abs/2007.14460",
      publisher: "arXiv (V. von Burg, G. H. Low, T. Häner, D. S. Steiger, M. Reiher, M. Roetteler, M. Troyer); Physical Review Research 3, 033055 (2021)",
      note: "Opened 30 December 2026. Abstract page: the ruthenium catalyst that turns CO₂ into methanol, double-factorized integrals and DOI 10.1103/PhysRevResearch.3.033055; this is the source of the chemistry workload’s complex XVIII.",
    },
    {
      title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits",
      url: "https://arxiv.org/abs/1905.09749",
      publisher: "arXiv (C. Gidney, M. Ekerå); Quantum 5, 433 (2021)",
      note: "Opened 30 December 2026. Abstract page: 0.1% gate error, 1 µs surface-code cycle and 10 µs reaction time assumed; 20 million qubits and 8 hours from the title; journal reference Quantum 5, 433.",
    },
    {
      title: "How to factor 2048 bit RSA integers with less than a million noisy qubits",
      url: "https://arxiv.org/abs/2505.15917",
      publisher: "arXiv (C. Gidney)",
      note: "Opened 30 December 2026. Abstract page, submitted 21 May 2025: under a million noisy qubits and under a week, the same error, cycle and reaction-time assumptions as 2019, and the three techniques credited for the reduction.",
    },
    {
      title: "Dynamically Generated Logical Qubits",
      url: "https://arxiv.org/abs/2107.02194",
      publisher: "arXiv (M. B. Hastings, J. Haah); Quantum 5, 564 (2021)",
      note: "Opened 30 December 2026. Abstract page: logical qubits generated by a measurement sequence of two-qubit Pauli measurements, close to the two-dimensional toric code; DOI 10.22331/q-2021-10-19-564. This is the Hastings–Haah scheme in the paper’s Table V.",
    },
    {
      title: "Disentangling Hype from Practicality: On Realistically Achieving Quantum Advantage",
      url: "https://arxiv.org/html/2307.00523v1",
      publisher: "arXiv (T. Hoefler, T. Häner, M. Troyer); Communications of the ACM (2023)",
      note: "Opened 30 December 2026. HTML full text: the assumed future machine of 10,000 logical qubits with 10 µs logical gates, the conclusion that quadratic speedups are insufficient, chemistry and materials as most promising, and the citation of Beverland and colleagues for more precise estimates.",
    },
    {
      title: "Using Azure Quantum Resource Estimator for Assessing Performance of Fault Tolerant Quantum Computation",
      url: "https://arxiv.org/html/2311.05801v2",
      publisher: "arXiv (W. van Dam, M. Mykhailova, M. Soeken), Microsoft Quantum",
      note: "Opened 30 December 2026. Version 2, May 2024: the tool described as open source, predefined transmon-like, ion-like and Majorana models in realistic and optimistic regimes, surface and Floquet (Hastings–Haah) codes, custom distillation units, and input from Q#, Qiskit and QIR.",
    },
    {
      title: "Overview of the resource estimator",
      url: "https://learn.microsoft.com/azure/quantum/overview-resources-estimator",
      publisher: "Microsoft Learn (company documentation)",
      note: "Opened 30 December 2026. Page metadata shows last updated 22 October 2026; it describes error budgets, architecture models, Pareto-frontier output of qubits against runtime, and points to the estimator’s source in the QDK repository.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "arXiv (R. Acharya and co-authors, Google Quantum AI); Nature (2024)",
      note: "Opened 30 December 2026. Abstract page: distance-7 memory on 101 qubits with 0.143% logical error per cycle, suppression factor 2.14 per distance step, 1.1 µs cycle, 63 µs average decoder latency at distance 5, and correlated error bursts about once an hour.",
    },
    {
      title: "Microsoft unveils Majorana 1, the world’s first quantum processor powered by topological qubits",
      url: "https://azure.microsoft.com/en-us/blog/quantum/2025/02/19/microsoft-unveils-majorana-1-the-worlds-first-quantum-processor-powered-by-topological-qubits/",
      publisher: "Microsoft Azure Quantum Blog (C. Nayak), company claims",
      note: "Opened 30 December 2026. Dated 19 February 2025: Microsoft’s claims of eight topological qubits on a chip designed for a million, measurement-based control and an initial readout error of 1%; labelled on this page as company claims.",
    },
    {
      title: "Quantum algorithms: A survey of applications and end-to-end complexities",
      url: "https://arxiv.org/pdf/2310.03011",
      publisher: "arXiv (A. M. Dalzell, S. McArdle, M. Berta, P. Bienias and others); Cambridge University Press (2025)",
      note: "Opened 30 December 2026. Full text, front matter and early sections: first posted October 2023 with content as of roughly mid-2024; it cites Beverland and colleagues as a source for two-dimensional transverse-field Ising dynamics costs.",
    },
  ],
};
