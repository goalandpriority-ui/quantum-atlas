import type { DeepProfile } from "../deepTypes";

export const daSilvaLogicalQubitsBetterThanPhysical2024Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim in one sentence, and the yardstick behind it",
      body: [
        "Stated plainly, the paper claims this: on Quantinuum’s H2 machine, a Bell pair made from encoded qubits gave the wrong parity less often than a Bell pair made from bare qubits, by a factor that ranges from about 5 to about 800 depending on how many suspicious runs are thrown away. Everything else in the paper either supports that comparison or extends it to repeated rounds of correction.",
        "The yardstick is a number the authors call Exz. A Bell pair should give equal results when both qubits are measured in the Z basis and equal results when both are measured in the X basis. Exz is the fraction of trials in which the measured parity came out wrong. The same definition is applied to the encoded and the bare circuits, so the ratio of the two is a like-for-like comparison of one task, not a comparison of qubit quality in general.",
        "The bare-qubit baseline is the same circuit with no syndrome extraction, no pre-selection and no post-selection. Because H2 has four gate zones, the authors ran four copies of the physical circuit in parallel in each shot, which is why the bare-qubit Steane baseline has 274,400 runs while the encoded experiment has 24,200. The table collects the six rows on which the result rests, as printed in Tables I and II of version 3.",
      ],
      table: {
        caption: "Bell-state results reported by Paetznick et al. (arXiv:2404.02280v3, Tables I and II). Gains are the authors’ own figures.",
        headers: ["Experiment", "Runs", "Runs kept", "Wrong outcomes", "Reported error", "Reported gain"],
        rows: [
          ["Steane, bare qubits", "274,400", "all", "1,367", "0.50%", "baseline"],
          ["Steane, pre-selection and correction", "24,200", "18,035", "9", "0.05%", "9.8"],
          ["Steane, plus post-selection", "24,200", "17,389", "0", "0.001%", "500"],
          ["Carbon, bare qubits", "16,000", "all", "125", "0.8%", "baseline"],
          ["Carbon, pre-selection and correction", "22,000", "15,483", "26", "0.17%", "4.7"],
          ["Carbon, plus post-selection", "22,000", "15,409", "0", "0.001%", "800"],
        ],
      },
      after: [
        "Two things stand out before any analysis. The encoded rows with real gains of roughly 5 to 10 rest on 9 and 26 observed errors, which is enough to estimate a rate. The rows with gains of 500 and 800 rest on zero observed errors, which is not. Later sections of this page work out what zero errors can and cannot tell you.",
      ],
    },
    {
      heading: "Carbon: twelve ions, two logical qubits, rebuilt for this page",
      body: [
        "The carbon code is the less familiar of the two, so this page rebuilt a version of it and checked its properties by computer. Knill’s C4 code is the smallest useful code that holds two logical qubits: four qubits, two checks (XXXX and ZZZZ), distance 2, so it detects any single error but cannot locate it. Knill’s C6 code does the same job one level up, holding two logical qubits in six. Nesting them means taking three C4 blocks, which together offer six logical qubits, and treating those six as the six qubits of a C6 code.",
        "In the construction used here, each C4 block uses logical operators XXII and ZIZI for its first logical qubit and XIXI and ZZII for its second, and the C6 layer uses the checks on positions 1, 4, 5, 6 and 1, 2, 3, 6, applied in both the X and Z bases. Each C6 check is then rewritten in terms of the C4 logical operators. Qubit labels in this rebuild need not match the paper’s Table IV, which lists its own generators.",
      ],
      bullets: [
        "Generators: 10 independent checks that all commute, 6 of weight 4 (two per C4 block) and 4 of weight 6 (the lifted C6 checks). The paper’s Table IV describes the same weight pattern: six weight-4 and four weight-6 generators.",
        "Logical qubits: 12 physical qubits minus 10 checks leaves 2, matching the [[12,2,4]] label.",
        "Distance: a search over every Pauli operator of weight 1 to 4 found no logical operator below weight 4 and 72 logical operators of weight exactly 4, so the distance is 4.",
        "Rate: 2 logical qubits per 12 physical qubits, a rate of 1/6, the figure the paper gives; the Steane code’s rate is 1/7.",
      ],
      after: [
        "Distance 4 is what makes the code interesting for a small experiment. It is one more than the Steane code’s 3, so the code can correct any single error and still recognise any pair of errors as something wrong. The next section shows what that buys once a decoder is allowed to refuse.",
      ],
    },
    {
      heading: "Worked example: how a distance-4 code acts like distance 5 when it may refuse",
      body: [
        "The paper says the carbon decoder reaches an effective distance of five, meaning a logical error needs at least three faults, by deleting uncorrectable syndromes from its lookup table and rejecting any run in which one appears. That sentence can be checked directly on the rebuilt code, in the simplest error model: independent Pauli errors on the 12 data qubits, with perfect checks. Real circuits have faulty checks too, so this is a code-level illustration, not a simulation of the experiment.",
        "Step 1. There are 36 single-qubit errors (X, Y or Z on any of 12 qubits). The computation gives 36 distinct, nonzero syndromes, so each single error is identified exactly and corrected.",
        "Step 2. There are 594 two-qubit errors. Every one has a nonzero syndrome, so none passes unnoticed, and none shares a syndrome with a single-qubit error. That second fact is forced by distance 4: if a pair and a single error shared a syndrome, their product would be an undetected operator of weight 3 or less, and the search found none.",
        "Step 3. Pairs can share syndromes with other pairs. For 30 of the syndromes reached by pairs, two candidate pairs differ by a logical operator, so the decoder cannot know which correction is right. Those 30 syndromes cover 132 of the 594 pairs, 22%. These are exactly the syndromes the paper’s decoder removes from its table: a run that lands on one is rejected rather than risked.",
        "Step 4. The other 462 pairs land on syndromes where every candidate leads to the same logical state, so they can be corrected safely. Either way, no error of weight 1 or 2 produces a wrong logical answer that goes unflagged. The first silent logical failures come from three errors: of the 5,940 weight-3 errors, 288, about 4.8%, have the syndrome of a single error and are miscorrected into a logical error.",
      ],
      table: {
        caption: "Code-level syndrome counts for the [[12,2,4]] rebuild, independent data-qubit errors with perfect checks. Computed for this page (Python 3.13, NumPy 2.5.3), 30 December 2026.",
        headers: ["Error weight", "Number of errors", "Corrected correctly", "Flagged and rejected", "Silent logical error"],
        rows: [
          ["1", "36", "36", "0", "0"],
          ["2", "594", "462", "132", "0"],
          ["3", "5,940", "not counted", "not counted", "288 via the single-error table"],
        ],
      },
      after: [
        "The illustration also shows why post-selection rejected so few runs: the rejected syndromes are reached only by two or more faults, a second-order event. With a toy count of 100 fault locations at 0.14% each, the chance of two faults in a run is about 0.85%, computed for this page, which is the right scale for the 74 rejections in 15,483 carbon runs, about 0.48%.",
      ],
    },
    {
      heading: "Worked example: what zero errors in 15,409 runs can support",
      body: [
        "If no error appears in n trials, the observed rate is zero, but nobody believes the true rate is zero. Any honest estimate has to come from a statistical rule, and the rule chosen sets the headline number. Paetznick and co-authors use a Beta posterior with the Jeffreys prior, Beta(1/2, 1/2), report the posterior median as the point estimate and the 2.5% and 97.5% quantiles as the error bars.",
        "With k errors in n runs, the Jeffreys posterior is Beta(k + 1/2, n − k + 1/2). For k = 0 and n = 15,409 this page’s calculation gives a median of 0.0015% and a 97.5% upper limit of 0.0163%. The paper prints 0.001% with an upper bar of +0.015%, which agrees once the median is rounded to one significant figure. The familiar rule of three, 3/n, gives 0.0195% for the same run count.",
        "The rounding matters for the ratio. The baseline of 125 errors in 16,000 runs has a Jeffreys median of 0.7823%. Dividing it by the unrounded encoded median gives a gain of about 530; dividing by the 97.5% upper limit gives about 48. The printed 800 equals the rounded figures 0.8% divided by 0.001%. The same arithmetic for the Steane experiment gives about 380 at the median and 35 at the upper limit, against the printed 500, which equals 0.50% divided by 0.001%.",
      ],
      code: {
        caption: "Jeffreys estimates for the carbon Bell-pair rows. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1).",
        lines: [
          "# Jeffreys interval for an error rate: Beta(k+1/2, n-k+1/2) posterior",
          "from scipy.stats import beta",
          "",
          "def jeffreys(k, n):",
          "    post = beta(k + 0.5, n - k + 0.5)",
          "    return post.ppf(0.5), post.ppf(0.025), post.ppf(0.975)",
          "",
          "base, lo, hi = jeffreys(125, 16000)",
          "print(f'unencoded 125/16000: {100*base:.4f}% ({100*lo:.4f} to {100*hi:.4f})')",
          "for name, k, n in [('pre-selection 26/15483', 26, 15483),",
          "                   ('pre+post 0/15409', 0, 15409)]:",
          "    m, lo, hi = jeffreys(k, n)",
          "    print(f'{name}: {100*m:.4f}% ({100*lo:.4f} to {100*hi:.4f}),'",
          "          f' gain {base/m:.0f}, gain at upper end {base/hi:.0f}')",
        ],
      },
      after: [
        "Output: unencoded 125/16000: 0.7823% (0.6536 to 0.9267). Pre-selection 26/15483: 0.1690% (0.1123 to 0.2421), gain 5, gain at upper end 3. Pre+post 0/15409: 0.0015% (0.0000 to 0.0163), gain 530, gain at upper end 48.",
        "None of this says the paper is wrong; its tables print the counts and the method, and the authors call their bars conservative. It says the size of the headline ratio is set by how many runs were taken. The table below, computed for this page, shows how the same zero-error outcome would read with other run counts, keeping the same baseline.",
      ],
      table: {
        caption: "Zero observed errors in n runs: Jeffreys median, 97.5% limit, rule of three and the implied gain over the 0.7823% Jeffreys median of the carbon baseline. Computed for this page; run counts other than 15,409 are illustrations.",
        headers: ["Runs n", "Median", "97.5% limit", "Rule of three", "Gain at median", "Gain at limit"],
        rows: [
          ["1,000", "0.0227%", "0.251%", "0.300%", "34", "3"],
          ["5,000", "0.0045%", "0.050%", "0.060%", "172", "16"],
          ["15,409 (this paper)", "0.0015%", "0.0163%", "0.0195%", "530", "48"],
          ["50,000", "0.00045%", "0.0050%", "0.0060%", "1,720", "156"],
          ["100,000", "0.00023%", "0.0025%", "0.0030%", "3,439", "311"],
        ],
      },
    },
    {
      heading: "The cost of throwing runs away",
      body: [
        "Pre-selection is where most runs were lost. Computed for this page from Tables I and II, it kept 74.5% of Steane runs and 70.4% of carbon runs. Post-selection then removed a further 646 Steane runs and 74 carbon runs, so in total 71.9% of Steane runs and 70.0% of carbon runs survived both steps. Put another way, each kept carbon result cost about 1.43 attempts.",
        "That cost is affordable for one Bell pair. It is not affordable for long computations if it compounds round after round, and the repeated-correction data show that it did. Of the encoded runs in Table III, 70.1% survived one round, 50.1% two rounds and 35.9% three. Each added round kept almost exactly 71.5% of the runs that survived the round before: 0.7154 from round one to two and 0.7156 from two to three, computed for this page.",
        "If that factor held for longer circuits, which the paper does not test, the arithmetic is unforgiving. The table extends the measured trend as a pure illustration. It is not a prediction of how the hardware or software would behave, and the authors report a 2× improvement in post-selection rejection from compiler work during the project, so the factor is not fixed.",
      ],
      table: {
        caption: "Surviving fraction if each extra round keeps 71.55% of runs, the factor fitted to Table III. Rounds 1 and 3 match the data; the rest are illustrations computed for this page.",
        headers: ["Rounds", "Runs surviving", "Attempts per kept result", "Status"],
        rows: [
          ["1", "70.1%", "1.4", "measured"],
          ["3", "35.9%", "2.8", "measured"],
          ["5", "18.4%", "5.4", "illustration"],
          ["10", "3.4%", "29", "illustration"],
          ["20", "0.12%", "825", "illustration"],
        ],
      },
      after: [
        "This is why the field distinguishes error detection from error correction. A code that can only detect is useful for short, repeatable tasks such as preparing a resource state, where a failed attempt is cheap. A long algorithm needs correction that keeps the run alive, and the authors are explicit that their post-selection relies on discarding runs.",
      ],
    },
    {
      heading: "Three rounds of correction, read as a straight line",
      body: [
        "The repeated-correction result is easier to judge with its three data points side by side. The table lists the logical error after each number of rounds, from Table III, next to the two physical baselines, and the ratios computed for this page from those printed values.",
      ],
      table: {
        caption: "Repeated carbon-code correction (Paetznick et al., Table III) with ratios computed for this page from the printed values.",
        headers: ["Rounds", "Logical error (errors / kept)", "Teleportation baseline", "CNOT baseline", "Baseline ÷ logical"],
        rows: [
          ["1", "0.017% (1 / 7,008)", "1.0%", "0.43%", "25 to 59"],
          ["2", "0.3% (22 / 7,294)", "1.7%", "0.76%", "2.5 to 5.7"],
          ["3", "0.5% (19 / 3,588)", "2.5%", "1.2%", "2.4 to 5.0"],
        ],
      },
      after: [
        "The gain falls sharply after the first round, from tens to a few, and a straight line explains why. A least-squares fit through the three raw logical rates and the printed baselines, computed for this page, gives slopes of 0.26% per round for the logical qubits, 0.39% for the CNOT chain and 0.75% for the teleportation chain, close to the paper’s 0.3% ± 0.1%, 0.42% ± 0.02% and 0.7% ± 0.1%. The logical line crosses zero rounds at about −0.23%, which no real error rate can be. In other words, the first round, with a single error in 7,008 runs, sits well below the trend set by rounds two and three.",
        "The authors read this the same way. They model the logical error after r rounds as roughly p_L(2r − 1) plus a logical SPAM term and attribute the apparently large one-round gain to differing intercepts rather than to a large per-round advantage. On the per-round comparison itself they say the differences are not statistically significant. Two physical CNOTs at the paper’s 0.14% each come to about 0.28%, computed for this page, which is the sense in which a cycle of more than 100 physical CNOTs approaches two CNOTs.",
      ],
    },
    {
      heading: "Where the result sits among logical-qubit experiments, 2021 to 2025",
      body: [
        "Logical-qubit experiments report different things, so a table of them compares headlines, not a single metric. Some measure error per cycle of a memory, some the fidelity of a prepared state, some the number of logical qubits entangled. The rows below come from the abstract pages opened for this summary, except the Ryan-Anderson per-cycle figure, which is the value Paetznick and co-authors quote for that work.",
      ],
      table: {
        caption: "Selected logical-qubit experiments, with the figures each source states. Company figures are the authors’ or companies’ reported values.",
        headers: ["Year (arXiv)", "Group", "Platform", "Headline figure", "Source"],
        rows: [
          ["2021", "Ryan-Anderson et al., Quantinuum", "Trapped ions, 10 qubits", "One [[7,1,3]] logical qubit, repeated real-time correction; about 1.75% per cycle as quoted by Paetznick et al.", "arXiv:2107.07505; 2404.02280"],
          ["2022", "Google Quantum AI", "Superconducting", "Distance-5 surface code 2.914% per cycle vs 3.028% for distance 3", "arXiv:2207.06431"],
          ["2023", "Bluvstein et al., Harvard and partners", "Neutral atoms, up to 280", "Up to 48 logical qubits; surface code d = 3 to 7", "arXiv:2312.03982"],
          ["2024", "Paetznick et al., Microsoft and Quantinuum", "Trapped ions, H2", "Logical Bell pairs 4.7 to 800 times below physical; 3 rounds of correction", "arXiv:2404.02280"],
          ["2024", "Google Quantum AI", "Superconducting, 101 qubits", "Distance 7 at 0.143% per cycle; Λ = 2.14; 2.4 times best physical lifetime", "arXiv:2408.13687"],
          ["2024", "Reichardt et al., Microsoft and Quantinuum", "Trapped ions, H2", "Tesseract code, 4 logical in 16 qubits; graph states on up to 12 logical qubits", "arXiv:2409.04628"],
          ["2024", "Reichardt et al., Microsoft and Atom Computing", "Neutral atoms, 256", "24 logical qubits entangled in 48 atoms; up to 28 logical in 112 atoms", "arXiv:2411.11822"],
        ],
      },
      after: [
        "Read across the rows, the 2024 H2 result is the one with the largest logical-over-physical ratio on a short task, while Google’s 2024 result is the one that shows errors falling as the code grows. They answer different questions, and neither result contains the other. Le Régent’s 2025 benchmarking survey makes the same point in its own way by tracking realised [[n,k,d]] parameters, and physical metrics, separately across platforms.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying, and what it shows",
      body: [
        "The press coverage and the paper differ in emphasis, and a reader who meets the result second-hand should know where. Microsoft’s announcement post by Jason Zander on 3 April 2024 reports four logical qubits with an error rate 800 times better than physical, more than 14,000 experiments without a single error, and a two-qubit fidelity of 99.8% for the hardware, and it presents the result as the industry’s step from Level 1 to Level 2 of Microsoft’s own roadmap. These are company claims and framing. The paper reports a two-qubit error of 0.14(1)%, a little better than the blog’s rounded 99.8%, and its zero-error counts are 17,389 and 15,409 runs.",
      ],
      bullets: [
        "Often quoted: logical qubits 800 times better than physical qubits. Shown: one Bell-pair task, with post-selection, with zero errors observed and a ratio that is about 48 at the conservative end of the interval.",
        "Often quoted: the error-correction era has arrived. Shown: correction with gains of 4.7 and 9.8 without post-selection, and three rounds of repeated correction whose per-round advantage the authors call not statistically significant.",
        "Often quoted: four reliable logical qubits. Shown: four logical qubits in two carbon blocks for a Bell-pair experiment; no logical non-Clifford gate and no long algorithm.",
        "Sometimes quoted: ten rounds of correction. Shown: Section IV and Table III report up to three rounds; the summary section of version 3 says up to ten, which the main text does not back.",
        "Sometimes mixed up: the tesseract code. That code belongs to the September 2024 follow-up by Reichardt and colleagues, not to this paper.",
      ],
      after: [
        "None of these caveats removes the core result. Without any post-selection after correction, both codes still beat their bare-qubit baselines, by about 10 and about 5, and those rows rest on dozens of observed errors rather than none.",
      ],
    },
    {
      heading: "Questions the experiment leaves open",
      body: [
        "The first open question is whether gains survive without discarding. A computation of thousands of logical operations cannot afford a 30% loss per preparation, so the next tests have to replace rejection by correction or make rejection rare enough to ignore. The authors’ compiler work, which they say cut syndrome-extraction time by about 15% and halved post-selection rejections, points in that direction but does not answer it.",
        "The second is scaling. Small codes such as Steane and carbon were chosen because they fit the machine. Whether the logical error keeps falling when codes grow, the property behind the threshold theorem, has to be shown with families of codes at several sizes. Knill’s 2004 analysis of the C4/C6 scheme estimated that accurate computation could be possible at gate errors above 3%, at a heavy cost in resources that falls as errors drop; the paper quotes a threshold of about 3% for its carbon construction, a theory figure rather than something this experiment measured.",
        "The third is speed. H2 moves ions between gate zones, and the paper names memory and transport error as the dominant noise source in repeated correction. The H2 description by Moses and co-authors shows a machine designed around that transport. Long error-corrected programs will need many rounds per second, and how fast shuttling-based machines can run correction cycles is a separate engineering question that this paper does not address.",
      ],
      bullets: [
        "Can logical error stay below physical over tens or hundreds of rounds without post-selection?",
        "How does the logical error change from distance 4 to larger codes on the same hardware?",
        "How much of the remaining error comes from transport and idle memory, and how much from gates?",
        "Can logical non-Clifford gates be added at a similar logical-over-physical margin?",
      ],
    },
  ],
  refs: [
    {
      title: "Demonstration of logical qubits and repeated error correction with better-than-physical error rates",
      url: "https://arxiv.org/abs/2404.02280",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: title, 32 authors in page order starting A. Paetznick, M. P. da Silva, C. Ryan-Anderson; Microsoft Azure Quantum and Quantinuum affiliations; v1 2 April 2024, v3 17 November 2024; comments on v3 changes; no journal reference; abstract figures 9.8 to 500 and 4.7 to 800.",
    },
    {
      title: "Demonstration of logical qubits and repeated error correction with better-than-physical error rates (full text, v3)",
      url: "https://arxiv.org/pdf/2404.02280",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text read: H2 error rates (0.14(1)% two-qubit, 0.15% SPAM), Exz definition and four-copy physical baseline, Tables I, II and III, pre- and post-selection definitions, Steane preparation with verification and flagged extraction, carbon definition and Table IV weights, effective distance five, Jeffreys intervals (Appendix B), per-round fits, and the summary’s mention of ten rounds.",
    },
    {
      title: "Advancing science: Microsoft and Quantinuum demonstrate the most reliable logical qubits on record with an error rate 800x better than physical qubits",
      url: "https://blogs.microsoft.com/blog/2024/04/03/advancing-science-microsoft-and-quantinuum-demonstrate-the-most-reliable-logical-qubits-on-record-with-an-error-rate-800x-better-than-physical-qubits/",
      publisher: "Microsoft (company blog; claims)",
      note: "Opened 30 December 2026. Post by Jason Zander dated 3 April 2024: four logical qubits, 800x headline, more than 14,000 experiments without an error, 99.8% two-qubit fidelity, Level 1 to Level 2 framing and plans for 100 logical qubits; all read as company claims.",
    },
    {
      title: "Demonstration of quantum computation and error correction with a tesseract code",
      url: "https://arxiv.org/abs/2409.04628",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: Reichardt and 17 co-authors, submitted 6 September 2024, v2 5 December 2024; distance-4 tesseract subsystem colour code, 4 logical in 16 physical qubits, graph states on up to 12 logical qubits, up to 5 rounds, about ten times less error than unencoded.",
    },
    {
      title: "Quantum Computing with Very Noisy Devices",
      url: "https://arxiv.org/abs/quant-ph/0410199",
      publisher: "arXiv; Nature",
      note: "Opened 30 December 2026. Abstract page: E. Knill, submitted 25 October 2004, DOI 10.1038/nature03350; threshold estimates above 3% per gate at excessive resource cost, and computation at up to 1% with practical resources. The C4/C6 details are not on this page.",
    },
    {
      title: "Realization of real-time fault-tolerant quantum error correction",
      url: "https://arxiv.org/abs/2107.07505",
      publisher: "arXiv; Physical Review X 11, 041058 (2021), as cited by Paetznick et al.",
      note: "Opened 30 December 2026. Abstract page: Ryan-Anderson and 16 co-authors, submitted 15 July 2021; one [[7,1,3]] colour-code logical qubit on a ten-qubit QCCD machine, repeated syndrome extraction, logical SPAM error 1.7(6) × 10⁻³ vs physical 2.4(8) × 10⁻³.",
    },
    {
      title: "Suppressing quantum errors by scaling a surface code logical qubit",
      url: "https://arxiv.org/abs/2207.06431",
      publisher: "arXiv; Nature",
      note: "Opened 30 December 2026. Abstract page: Google Quantum AI team led by R. Acharya, submitted 13 July 2022, DOI 10.1038/s41586-022-05434-1; distance-5 logical error 2.914% ± 0.016% per cycle vs 3.028% ± 0.023% for distance 3 over 25 cycles.",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays",
      url: "https://arxiv.org/abs/2312.03982",
      publisher: "arXiv; Nature",
      note: "Opened 30 December 2026. Abstract page: Bluvstein, Evered, Geim and 18 others, submitted 7 December 2023, DOI 10.1038/s41586-023-06927-3; up to 280 physical qubits, surface code d = 3 to 7, up to 48 logical qubits in [[8,3,2]] blocks.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "arXiv; Nature",
      note: "Opened 30 December 2026. Abstract page: Google Quantum AI, submitted 24 August 2024, DOI 10.1038/s41586-024-08449-y; distance 7 on 101 qubits at 0.143% ± 0.003% per cycle, Λ = 2.14 ± 0.02, lifetime 2.4 ± 0.3 times the best physical qubit.",
    },
    {
      title: "A Race Track Trapped-Ion Quantum Processor",
      url: "https://arxiv.org/abs/2305.03828",
      publisher: "arXiv; Physical Review X",
      note: "Opened 30 December 2026. Abstract page: Moses and 95 co-authors, submitted 5 May 2023, DOI 10.1103/PhysRevX.13.041052; H2 at launch with 32 qubits, two-qubit infidelity 1.84(5) × 10⁻³, single-qubit 2.5(3) × 10⁻⁵, SPAM 1.6(1) × 10⁻³, quantum volume 2¹⁶.",
    },
    {
      title: "Fault-tolerant quantum computation with a neutral atom processor",
      url: "https://arxiv.org/abs/2411.11822",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: Reichardt and 71 co-authors (Microsoft and Atom Computing), submitted 18 November 2024, v3 9 June 2025; 256-atom ytterbium processor, 24 logical qubits entangled in 48 atoms, up to 28 logical qubits in 112 atoms with better-than-physical error rates.",
    },
    {
      title: "Awesome Quantum Computing Experiments: Benchmarking Experimental Progress Towards Fault-Tolerant Quantum Computation",
      url: "https://arxiv.org/abs/2507.03678",
      publisher: "arXiv (review)",
      note: "Opened 30 December 2026. Abstract page: F.-M. Le Régent, submitted 4 July 2025; survey of physical metrics and of realised [[n,k,d]] codes across trapped ions, superconducting circuits, neutral atoms and other platforms, with public data and code.",
    },
  ],
};
