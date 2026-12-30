import type { DeepProfile } from "../deepTypes";

export const fowlerGidneyLowOverheadLatticeSurgery2018Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "One algorithm priced twice: defects against patches",
      body: [
        "The paper’s claim is a controlled comparison. Hold the workload fixed at 10⁸ T gates on 100 logical qubits, hold the hardware fixed at a physical gate error of about 10⁻³ and 1 µs per round of error detection, and change only the way logical qubits are stored and made to interact. The defect-and-braid numbers come from the group’s earlier chemistry estimate (Babbush and colleagues, 2018), as restated in the conclusion; the lattice-surgery numbers come from this paper and its spreadsheet.",
        "The table puts the two side by side and adds three derived columns computed for this page. The point to notice is that the saving is almost entirely in space. Time gets slightly worse, so the honest single-number summary is the space-time product: about four times fewer qubit-hours, not five.",
      ],
      table: {
        caption: "Fowler and Gidney 2018, conclusion: the same 10⁸-T-gate, 100-logical-qubit algorithm at p = 10⁻³ and a 1 µs cycle. Qubits and hours are the authors’ reported values; the last three columns are computed for this page.",
        headers: ["Architecture", "Physical qubits", "Runtime", "Qubits per logical qubit (total ÷ 100)", "Qubit-hours", "Time per T gate"],
        rows: [
          ["Defects and braids (earlier estimate)", "1.8 × 10⁶", "4.5 h", "18,000", "8.1 × 10⁶", "162 µs"],
          ["Lattice surgery (this paper)", "3.7 × 10⁵", "5.4 h", "3,700", "2.0 × 10⁶", "194 µs"],
          ["Ratio", "4.9 times fewer", "1.2 times longer", "4.9", "4.05", "1.2"],
        ],
      },
      after: [
        "The per-logical-qubit column divides the whole machine, factories included, by the 100 data qubits. It is not the storage cost of one qubit; it is what each useful qubit carries in total. Seen that way, the lattice-surgery machine spends about 3,700 physical qubits per logical qubit at p = 10⁻³, which is the scale later Google estimates kept working to reduce.",
      ],
    },
    {
      heading: "Why a defect qubit costs 12.5d² and a patch about 3d²",
      body: [
        "A double-defect logical qubit is two holes in a large sheet of code. Each hole must be big enough, and far enough from every other hole, that no error chain shorter than d can join them or wrap around one. Packed regularly, the paper counts 12.5d² physical qubits per logical qubit. Much of that is code that holds no information and exists only to keep defects apart and leave room to braid.",
        "A rotated patch is the smallest square of surface code with distance d: d² data qubits and d² − 1 measurement qubits, so 2d² − 1 in all. On its own it cannot reach its neighbours, so the authors lay patches out in rows separated by empty columns, their shared workspace. Charging each logical qubit its share of that workspace gives about 3d². The extra d² per qubit is the price of being able to merge with any other qubit.",
      ],
      table: {
        caption: "Physical qubits per stored logical qubit from the paper’s three counts, evaluated at two illustrative distances (arithmetic computed for this page).",
        headers: ["Distance d", "Packed double defect, 12.5d²", "Lattice surgery with workspace, 3d²", "Bare rotated patch, 2d² − 1", "Workspace share, 3d² − (2d² − 1)"],
        rows: [
          ["15", "2,812.5", "675", "449", "226"],
          ["25", "7,812.5", "1,875", "1,249", "626"],
          ["Any d", "12.5d²", "3d²", "≈ 2d²", "≈ d²"],
        ],
      },
      after: [
        "The ratio 12.5/3 ≈ 4.17 does not depend on d, which is why the authors can state the storage saving as a single factor, better than 4. It also explains why the whole-machine saving (4.9) is a little larger than the storage saving: the factory shrank by more, close to a factor of 5 by the abstract’s count, and the whole machine is storage plus factory.",
      ],
    },
    {
      heading: "Worked example: the 5.4 hours from the T-state clock",
      body: [
        "The paper assumes the algorithm is limited by magic-state supply, with one |T⟩ state distilled at a time and Clifford work done in parallel. If that is right, the runtime is simply the number of T gates times the time to make one. We can run that logic backwards from the reported 5.4 hours, then forwards again, using only numbers in the paper.",
        "Step 1. 5.4 hours is 5.4 × 3,600 = 19,440 seconds, or 1.944 × 10¹⁰ µs. Step 2. Dividing by 10⁸ T gates gives 194.4 µs per T gate. Step 3. At 1 µs per round of error detection that is about 194 rounds. Step 4. The paper fixes d = 15 inside its factory, so 194.4 rounds is 12.96d, within half a percent of 13d. Step 5. The paper states that each layer of the distillation structure takes 6.5d, and Fig. 20 shows two rounds of a two-level scheme; 13d is exactly two such layers. Step 6. Forwards: 10⁸ × 13 × 15 µs = 1.95 × 10¹⁰ µs = 5.42 hours, which rounds to the paper’s 5.4.",
        "So the headline runtime is consistent with one finished T state every two 6.5d layers. This is this page’s reconstruction: the text never states the period, and the spreadsheet may reach 5.4 hours another way. It does make one thing plain. With one factory, halving the period halves the runtime, which is exactly the lever Gidney and Fowler pulled in their next paper.",
        "Next, the error budget for the 100 data qubits. Over 1.944 × 10¹⁰ rounds, 100 qubits see 1.944 × 10¹² qubit-rounds. With the paper’s model p_L = 0.1(100p)^((d+1)/2) at p = 10⁻³, each step of 2 in distance cuts p_L by a factor of 10. The table shows the expected number of logical failures in storage alone and the storage qubits at 3d².",
      ],
      table: {
        caption: "Illustration computed for this page: expected storage failures over the 5.4-hour run for 100 logical qubits, using the paper’s per-round model at p = 10⁻³. The paper does not state which distance its spreadsheet uses for data qubits.",
        headers: ["Distance d", "p_L per qubit per round", "Expected failures in 1.944 × 10¹² qubit-rounds", "Storage, 100 × 3d²"],
        rows: [
          ["19", "1 × 10⁻¹¹", "19.4", "108,300"],
          ["21", "1 × 10⁻¹²", "1.94", "132,300"],
          ["23", "1 × 10⁻¹³", "0.194", "158,700"],
          ["25", "1 × 10⁻¹⁴", "0.0194", "187,500"],
          ["27", "1 × 10⁻¹⁵", "0.0019", "218,700"],
        ],
      },
      after: [
        "Distance 23 leaves about a 1 in 5 chance of a storage failure, distance 25 about 1 in 50. At d = 25 the data region alone is 187,500 qubits, about half of the 3.7 × 10⁵ total; the factory, ancilla patches and routing make up the rest. That split is a sketch under stated assumptions, not the paper’s breakdown, but it shows why the result is plausible: both the memory and the factory are of the same order, and neither can be ignored.",
      ],
    },
    {
      heading: "Turning 15-to-1 distillation into merges",
      body: [
        "Bravyi and Kitaev’s 15-to-1 protocol takes 15 noisy |T⟩ states and returns one cleaner one. Drawn as a circuit, it encodes a state into a 16-qubit code with columns of CNOTs, applies T† to 15 of the qubits, and checks parities. Fowler and Gidney note that each CNOT column corresponds to one X-type stabilizer generator, so the whole column can be replaced by a single multi-body X measurement done with lattice surgery. A circuit of many two-qubit gates becomes a few merges, each d rounds long, and a 16th qubit carries the output.",
        "The error accounting stays the textbook one. A Z error on any one input is caught, so a run is rejected with probability about 15p. The 35 weight-3 patterns that slip through give an output error of 35p³; at p_i = 10⁻³ this is 3.5 × 10⁻⁸. The lesson Magic States and Decoders on this site derives the 35 by enumeration, so this page does not repeat it. What matters here is how rejection drives the layout.",
        "The second level needs 15 good first-level outputs. If each first-level attempt passes with probability 1 − 15p = 0.985, starting exactly 15 succeeds only 79.7 percent of the time. The paper says at least 16 attempts are needed to get 15 reliably, and the listing below shows why: 16 attempts give 97.7 percent, and a 17th would give 99.8 percent. The authors pack 8 first-level attempts into one structure (Fig. 18), so two such structures supply the 16.",
      ],
      code: {
        caption: "First-level yield, runtime and single-level error budget. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (standard library only for this listing).",
        lines: [
          "from math import comb",
          "p = 1e-3                      # physical error, the paper's p ~ 10^-3",
          "q = 15 * p                    # first-level rejection, about 15p",
          "for n in (15, 16, 17):        # first-level attempts started",
          "    ok = sum(comb(n, k) * (1-q)**k * q**(n-k) for k in range(15, n+1))",
          "    print(f\"{n} attempts: P(at least 15 good) = {ok:.4f}\")",
          "d, cycle_us, T = 15, 1.0, 1e8",
          "per_T = 13 * d * cycle_us     # two 6.5d layers per output (this page's reading)",
          "print(f\"time per T = {per_T:.0f} us, runtime = {T*per_T/3.6e9:.2f} h\")",
          "print(f\"one-level bad T states expected: {T*35*p**3:.1f}\")",
          "# output:",
          "# 15 attempts: P(at least 15 good) = 0.7972",
          "# 16 attempts: P(at least 15 good) = 0.9765",
          "# 17 attempts: P(at least 15 good) = 0.9980",
          "# time per T = 195 us, runtime = 5.42 h",
          "# one-level bad T states expected: 3.5",
        ],
      },
      after: [
        "The last line is the reason for two levels. Calling 3.5 × 10⁻⁸ “sufficient for medium-term algorithms”, as the paper does, is fair for 10⁶ or 10⁷ T gates, but 10⁸ of them would contain about 3.5 bad states on average, and one is enough to spoil the answer. A 1 percent failure budget needs about 10⁻¹⁰ per T state. Stacking a second 15-to-1 round with the naive formula 35(3.5 × 10⁻⁸)³ gives about 1.5 × 10⁻²¹, far below what is needed; the paper’s second level uses its own circuits (Fig. 12b and c), so this figure is an illustration of the margin, not the paper’s output error.",
      ],
    },
    {
      heading: "Injection clusters, short-cut gates and the half-distance rotation",
      body: [
        "Raw |T⟩ states have to enter the code somewhere. The paper injects them into small distance-7 patches and relies on post-selection: following Ying Li’s 2015 analysis, a heralded success rate of about 50 percent with an error close to the physical two-qubit error. One injection takes two rounds of error detection plus one more to check it. To turn a coin flip into a dependable supply, 20 injection sites share one cluster, which fits into 15 rounds of a distance-15 code (Fig. 10).",
        "The cluster failure follows directly: if each attempt fails with probability 0.5, all 20 fail with probability 0.5²⁰ ≈ 9.5 × 10⁻⁷, which the paper rounds to order 10⁻⁶ (arithmetic checked for this page). A successful injection is then grown from distance 7 to distance 15 (Fig. 11), and the caption warns that the full protection is only reached after the enlarged pattern has been measured 15 times.",
        "Two other gates are built with similar shortcuts. The S gate uses a corner-moving method of Brown and colleagues that the authors assume runs in 15 cycles at d = 15 while keeping the distance at least 7. The 90-degree patch rotation, needed when a qubit faces the wrong way for a merge, halves the distance while it runs in 7-round phases. How much risk do such moments add? With the paper’s model at p = 10⁻³, seven rounds at distance 7 cost about 7 × 10⁻⁵, while fifteen rounds at distance 15 cost about 1.5 × 10⁻⁸ (illustration computed for this page). A reduced-distance step is thousands of times riskier than a normal one, so a design can afford it only rarely or on qubits whose errors are caught later, as inside a distillation block.",
      ],
    },
    {
      heading: "How later factories compared with this one",
      body: [
        "The factory from this paper had a short life as the state of the art. Gidney and Fowler describe it in their 2019 Quantum paper as a 12d × 8d × 6.5d factory: 12d by 8d of chip area for 6.5d of time, which this page reads as one T state per 6.5d, and use it as the baseline for a CCZ factory that, with one catalyst |T⟩ state, converts each CCZ state into two T states. The table compares the published footprints; the volume per T state is computed for this page by multiplying footprint by time and dividing by outputs.",
      ],
      table: {
        caption: "Factory footprints as reported in Gidney and Fowler’s 2019 abstract (arXiv 1812.01238), with space-time volume per T state computed for this page in units of d³. Litinski’s 2019 numbers are not tabled because his abstract gives none.",
        headers: ["Factory", "Footprint", "Time per output", "Outputs", "Volume per T state (computed)"],
        rows: [
          ["Fowler and Gidney 2018 T factory", "12d × 8d", "6.5d", "1 T", "624 d³"],
          ["Gidney and Fowler 2019 CCZ factory", "12d × 6d", "5.5d", "1 CCZ, or 2 T with a catalyst", "198 d³"],
          ["Ratio", "25 percent smaller", "—", "—", "about 3.2 times less"],
        ],
      },
      after: [
        "The 25 percent footprint saving matches the abstract’s claim exactly (72 against 96 in units of d²). The abstract describes the T output as twice as fast; the raw period ratio is 6.5d against 2.75d per T, or 2.36, so the authors’ “twice” is a rounded or more conservative figure. The same abstract says Toffoli-heavy algorithms such as Shor’s could run up to about five times faster than with the 2018 factory, and that at p = 10⁻³ the CCZ factory makes about 10¹⁰ states before an error on average.",
        "The 6.5d in this table is the time the 2019 abstract assigns to the 2018 factory. It is half of the 13d period that this page found consistent with the 2018 runtime, which suggests that the 2018 spreadsheet allowed more than one layer per delivered state. The source documents do not settle this, so treat the factor of 2 as an open detail.",
        "Litinski’s “Magic State Distillation: Not as Costly as You Think” (Quantum 2019) took a different route: most qubits inside a factory only need to detect errors, so they can be encoded at much lower distance than the data. In extreme cases, his abstract says, a distilled magic state costs less than one full-distance logical Clifford gate. By 2025 Gidney’s RSA estimate used magic-state cultivation for most of this job, which grows a good T state inside a single patch instead of distilling many.",
      ],
    },
    {
      heading: "From layout diagrams to hardware, 2020 to 2026",
      body: [
        "The paper assumes patches of distance 15 and more on hardware with p ≈ 10⁻³. The experiments since then are much smaller, and it helps to see them on one scale. Only the first two rows are lattice surgery; the Google row is a memory experiment, included because it tests the logical error model the paper relies on.",
      ],
      table: {
        caption: "Selected experiments, as reported in each paper’s arXiv abstract (opened 30 December 2026). Values are the authors’ reported numbers.",
        headers: ["Year", "Group", "Platform", "What was shown", "Reported figures"],
        rows: [
          ["2020", "Erhard and colleagues", "Trapped ions, 10 qubits", "Lattice surgery between two topologically encoded qubits; logical entanglement and teleportation", "10-qubit processor; distance not given in the abstract"],
          ["2024", "Acharya and colleagues (Google Quantum AI)", "Superconducting, 101 qubits for d = 7", "Surface-code memory below threshold, no lattice surgery", "0.143 percent error per cycle at d = 7; Λ = 2.14; 1.1 µs cycle"],
          ["2026", "Wang, Shen, Xie and colleagues (Zhejiang University)", "Superconducting, 125 qubits", "Joint logical XX measurement by merge and split of two d = 3 surface-code patches; logical Bell state; injection", "Per-cycle logical errors 0.0365 and 0.0282 with leakage-flagged runs discarded"],
        ],
      },
      after: [
        "The Google row allows a useful check on the paper’s model. The formula 0.1(100p)^((d+1)/2) at p = 10⁻³ predicts a factor of 10 improvement per step of 2 in distance; the chip measured 2.14. Read through the same formula, that is like running at about 47 percent of threshold rather than 10 percent. A naive extrapolation from 1.43 × 10⁻³ at d = 7 with Λ = 2.14 would need about d = 75 to reach 10⁻¹⁴ per round, where the paper’s model needs d = 25 (illustration computed for this page; real devices are expected to improve, and Λ is not guaranteed to stay constant). The paper’s qubit counts assume hardware noticeably better than the best surface code reported in 2024.",
      ],
    },
    {
      heading: "What the paper is often misquoted as saying",
      body: [
        "Short summaries of this preprint tend to drop its conditions. These are the corrections that come up most often.",
      ],
      bullets: [
        "“Lattice surgery is faster than braiding.” The paper’s own comparison is 20 percent slower (5.4 against 4.5 hours). The gain is in qubits.",
        "“A useful quantum computer needs only 370,000 qubits.” That figure is for one generic workload of 10⁸ T gates and 100 logical qubits at p = 10⁻³, with a 1 µs cycle. Factoring RSA-2048 is far larger; Gidney’s 2025 estimate for it is 897,864 physical qubits, rounded to one million, for less than a week.",
        "“Each logical qubit costs 3d².” That includes a share of routing workspace; a bare patch is about 2d², and the whole machine averages about 3,700 physical qubits per data qubit once the factory is included.",
        "“The paper simulated the full machine.” It gives layouts and a spreadsheet estimate; the components rely on earlier simulations, partly of different patch shapes.",
        "“The 5× is the qubit saving.” Nearly 5 is the distillation saving and the whole-machine qubit ratio (4.9); storage alone is better than 4, and the space-time saving is about 4.",
      ],
    },
    {
      heading: "Open questions the 2018 layouts left behind",
      body: [
        "Decoding speed was the quiet assumption. The authors chose simpler decoding to keep pace with superconducting hardware and accepted the weaker error model that comes with it. Whether a real-time decoder can hold that pace at distance 25 across hundreds of patches, with lattice-surgery merges changing the decoding graph every few dozen rounds, is still being engineered; Google’s 2024 chip reported an average decoder latency of 63 µs at distance 5.",
        "Injection and the S gate were the weakest links in the evidence. The 50 percent injection rate came from simulations of a different patch shape, and the S gate was an assumption that may need stabilizers heavier than four qubits. Later designs replaced both: Gidney and Fowler’s catalysed factory changed how T states are produced, and cultivation in 2024 and 2025 changed how they are injected and cleaned.",
        "Finally, the paper studies a single factory working serially. The trade between more factories and shorter runtime, which Litinski charted in the same month with options from four hours on 55,000 qubits to one second on 330 million at p = 10⁻⁴, is left open here. How a real machine should choose along that curve depends on hardware cost and cycle time, and no experiment has yet run a factory of either design.",
      ],
    },
  ],
  refs: [
    {
      title: "Low overhead quantum computation using lattice surgery",
      url: "https://arxiv.org/abs/1808.06709",
      publisher: "A. G. Fowler and C. Gidney, arXiv:1808.06709 (quant-ph), 2018",
      note: "Opened 30 December 2026. Abstract page and the full text PDF (arxiv.org/pdf/1808.06709, version 4), plus the version 2 abstract page. Checked the title, authors and Google Santa Barbara affiliation; submission on 20 August 2018 and v4 on 30 August 2019; no journal reference listed; 12.5d² against 3d² storage; 35p³ = 3.5 × 10⁻⁸ at 10⁻³ and rejection about 15p; 20 injection attempts in 15 rounds of d = 15 with about 50 percent success and cluster failure of order 10⁻⁶; 16 first-level attempts for 15 inputs; 6.5d layers at d = 15; S in 15 cycles; CNOT 2d, SWAP 3d; p_L = 0.1(100p)^((d+1)/2); single-factory assumption; the conclusion’s 1.8 × 10⁶ qubits and 4.5 h against 3.7 × 10⁵ and 5.4 h.",
    },
    {
      title: "AU2019316554B2: Low overhead quantum computation using lattice surgery",
      url: "https://patents.google.com/patent/AU2019316554B2/en",
      publisher: "Google Patents (assignee Google LLC)",
      note: "Opened 30 December 2026. Checked inventors Austin Greig Fowler and Craig Gidney, assignee Google LLC, priority date 8 August 2018, grant in 2022, family members including US12450514B2, and that claim 1 recites rows of rotated logical qubits separated by inactive qubits forming a shared workspace.",
    },
    {
      title: "Encoding Electronic Spectra in Quantum Circuits with Linear T Complexity",
      url: "https://arxiv.org/abs/1805.03662",
      publisher: "R. Babbush, C. Gidney, D. W. Berry and others, arXiv:1805.03662; Physical Review X 8, 041015 (2018)",
      note: "Opened 30 December 2026. Abstract page. Checked the author list, the DOI 10.1103/PhysRevX.8.041015, and the abstract’s claim of runs in a matter of hours on about a million superconducting qubits at per-gate error of one part in a thousand, the defect-based baseline Fowler and Gidney compare against.",
    },
    {
      title: "Surface code quantum computing by lattice surgery",
      url: "https://arxiv.org/abs/1111.4022",
      publisher: "D. Horsman, A. G. Fowler, S. Devitt and R. Van Meter, arXiv:1111.4022; New Journal of Physics 14, 123011 (2012)",
      note: "Opened 30 December 2026. Abstract page. Checked that lattice surgery couples planar codes by splitting and merging, keeps a two-dimensional nearest-neighbour layout, and that an encoded CNOT between two distance-3 qubits needs 53 physical qubits; DOI 10.1088/1367-2630/14/12/123011.",
    },
    {
      title: "A Game of Surface Codes: Large-Scale Quantum Computing with Lattice Surgery",
      url: "https://arxiv.org/abs/1808.02892",
      publisher: "D. Litinski, arXiv:1808.02892; Quantum (2019), DOI 10.22331/q-2019-03-05-128",
      note: "Opened 30 December 2026. Abstract page. Checked submission on 8 August 2018, the DOI 10.22331/q-2019-03-05-128, and the abstract’s options for a 100-qubit, 10⁸-T-count computation at p = 10⁻⁴ and 1 µs: about 4 hours on 55,000 qubits, 22 minutes on 120,000, and 1 second on 330 million.",
    },
    {
      title: "Efficient magic state factories with a catalyzed |CCZ⟩ to 2|T⟩ transformation",
      url: "https://arxiv.org/abs/1812.01238",
      publisher: "C. Gidney and A. G. Fowler, arXiv:1812.01238; Quantum (2019), DOI 10.22331/q-2019-04-30-135",
      note: "Opened 30 December 2026. Abstract page. Checked the 12d × 6d CCZ factory with one output every 5.5d cycles, the description of the earlier Fowler et al. factory as 12d × 8d × 6.5d, the T factory about 25 percent smaller and twice as fast, up to about five times faster Toffoli-heavy algorithms, and about 10¹⁰ states before an error at p = 10⁻³.",
    },
    {
      title: "Magic State Distillation: Not as Costly as You Think",
      url: "https://arxiv.org/abs/1905.06903",
      publisher: "D. Litinski, arXiv:1905.06903; Quantum 3, 205 (2019)",
      note: "Opened 30 December 2026. Abstract page. Checked the journal reference, the idea of encoding most distillation qubits at low code distance, and the claim that in extreme cases a magic state costs less than a full-distance logical Clifford gate; the abstract gives no overhead numbers.",
    },
    {
      title: "Entangling logical qubits with lattice surgery",
      url: "https://arxiv.org/abs/2006.03071",
      publisher: "A. Erhard, H. Poulsen Nautrup, M. Meth and others, arXiv:2006.03071; Nature, DOI 10.1038/s41586-020-03079-6",
      note: "Opened 30 December 2026. Abstract page. Checked the author list, the 10-qubit trapped-ion processor, lattice surgery between two topologically encoded logical qubits, logical entanglement and logical state teleportation; the abstract gives no code distance.",
    },
    {
      title: "A superconducting surface-code processor with lattice-surgery logical operations",
      url: "https://arxiv.org/abs/2606.06598",
      publisher: "Y. Wang, F. Shen, H. Xie and others (Zhejiang University and partners), arXiv:2606.06598 (2026)",
      note: "Opened 30 December 2026. Abstract page and full text PDF. Checked submission on 4 June 2026 with no journal reference, the 125-qubit processor, the merge-and-split joint logical XX measurement between two distance-3 surface-code qubits, per-cycle logical errors 0.0365 and 0.0282 with leakage-detected runs discarded, the logical Bell state and magic-state injection.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "R. Acharya and others (Google Quantum AI), arXiv:2408.13687; Nature, DOI 10.1038/s41586-024-08449-y",
      note: "Opened 30 December 2026. Abstract page. Checked the distance-7, 101-qubit memory with 0.143 percent error per cycle, Λ = 2.14 per step of 2 in distance, the 1.1 µs cycle, and the 63 µs average decoder latency at distance 5.",
    },
    {
      title: "How to factor 2048 bit RSA integers with less than a million noisy qubits",
      url: "https://arxiv.org/abs/2505.15917",
      publisher: "C. Gidney, arXiv:2505.15917 (2025)",
      note: "Opened 30 December 2026. Abstract page and full text PDF. Checked under a million qubits and under a week at 0.1 percent gate error, 1 µs cycle and 10 µs reaction time; use of yoked surface codes and magic-state cultivation; that the compute region and factory are described in layers of lattice surgery; the citation of Fowler and Gidney 2018 as [FG18]; and the stated total of 897,864 physical qubits.",
    },
    {
      title: "Lattice Surgery for Dummies",
      url: "https://www.mdpi.com/1424-8220/25/6/1854",
      publisher: "A. Chatterjee, S. Das and S. Ghosh, Sensors 25(6), 1854 (2025); arXiv:2404.13202",
      note: "Opened 30 December 2026. Journal page and the arXiv abstract page. Checked the authors, the Sensors volume, issue and article number, publication on 17 March 2025, the DOI 10.3390/s25061854, its aim as an introduction to surface codes and lattice surgery for newcomers, and that it cites Fowler and Gidney 2018 only in a group of lattice-surgery references.",
    },
  ],
};
