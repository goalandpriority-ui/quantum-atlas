import type { DeepProfile } from "../deepTypes";

export const surfaceCodeDecoding: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The decoding problem stated exactly, and what the 2001 paper proved",
      body: [
        "Fix one error type to keep the notation short. A rotated surface code of distance d has d² data qubits and (d² − 1)/2 Z checks, collected as the rows of a binary matrix H_Z. An X error is a binary vector e of length d², and its syndrome is s = H_Z e (mod 2). A logical Z operator, here the row of Z operators along the top edge, is a binary vector z̄; the error flips the stored bit when e · z̄ = 1 (mod 2). Two errors with the same syndrome differ by something H_Z cannot see, and that difference is either a product of X checks (harmless) or a logical X (fatal). So for each syndrome the errors split into two classes, called cosets, and a decoder is any rule that maps s to a correction c with H_Z c = s.",
        "The optimal rule, maximum-likelihood decoding, picks the coset of larger total probability. For independent bit flips of probability p, an error of weight w has probability p^w (1 − p)^(n − w), so the class probability is a sum of such terms over thousands of members. Minimum-weight decoding instead takes the single lightest member of either class. Because each X error flips at most two Z checks, the lightest correction is a set of shortest paths that pair up defects or join them to a boundary, which is a minimum-weight perfect matching problem on a graph with one node per check.",
        "Dennis, Kitaev, Landahl and Preskill’s 2001 paper did three things that still frame the field. It proposed Edmonds’ algorithm for this matching, which runs in time polynomial in the lattice size. It showed that the threshold of the optimal decoder with perfect syndrome measurement equals a phase transition of the two-dimensional random-bond Ising model along its Nishimori line, quoting p_c = 0.1094 ± 0.0002 from Honecker and colleagues. And for faulty measurements it mapped the problem onto a three-dimensional Z₂ gauge theory with quenched disorder and proved a lower bound of 1.14% for equal data and measurement error rates.",
        "Minimum-weight decoding corresponds to the same models at zero temperature. Dennis and colleagues cite Kawashima and Aoki’s 0.105 ± 0.002 for that point; Wang, Harrington and Preskill’s 2002 paper reports 0.1031 ± 0.0001 for the two-dimensional model and 0.0293 ± 0.0002 for the three-dimensional gauge model. These match the 10.3% and 2.9% matching thresholds that Delfosse and Nickerson list for the toric code in their Table I.",
      ],
      bullets: [
        "Code capacity: errors only on data qubits, perfect checks, one round. Thresholds near 10%.",
        "Phenomenological: data errors plus measurement errors, repeated rounds, no circuit detail. Thresholds near 3%.",
        "Circuit-level: every gate, reset and measurement can fail. Thresholds below 1%, such as Fowler and colleagues’ 0.57% per step (2012).",
      ],
      after: [
        "Every calculation on this page uses code capacity, the only model in which exact enumeration is possible at distance 5. It isolates the decoder’s logic; it says nothing about circuit noise.",
      ],
    },
    {
      heading: "Ten ways to pair four defects: the distance-5 trace in full",
      body: [
        "The core section’s example puts X errors on data qubits (1,3) and (2,1) of the distance-5 patch and lights checks Z1, Z4, Z5 and Z6. The matching graph has 12 check nodes, one boundary node and 25 edges, one per data qubit; 10 of those edges lead to the boundary, from the top and bottom rows, where no Z check closes the chain. QuantumAtlas computed all shortest paths with SciPy’s Dijkstra routine and listed every way to pair the four defects, allowing any of them to go to the boundary instead.",
      ],
      table: {
        caption: "All 10 matchings of the defects Z1, Z4, Z5, Z6 (X errors on (1,3) and (2,1), d = 5). Weight is the number of data qubits flipped by the correction; outcome after applying it. QuantumAtlas calculation in NumPy and SciPy, 29 December 2026.",
        headers: ["Pairing", "Total weight", "Outcome"],
        rows: [
          ["Z1–Z5, Z4–Z6", "2", "Corrected (this is the real error)"],
          ["Z1–Z4, Z5–Z6", "4", "Corrected"],
          ["Z1–Z6, Z4–Z5", "4", "Corrected"],
          ["Z4–Z6; Z1 and Z5 to boundary", "4", "Corrected"],
          ["Z1–Z4; Z5 and Z6 to boundary", "5", "Logical X error (greedy’s choice)"],
          ["Z1–Z5; Z4 and Z6 to boundary", "5", "Logical X error"],
          ["Z4–Z5; Z1 and Z6 to boundary", "5", "Logical X error"],
          ["Z5–Z6; Z1 and Z4 to boundary", "6", "Corrected"],
          ["Z1–Z6; Z4 and Z5 to boundary", "6", "Corrected"],
          ["All four to boundary", "7", "Logical X error"],
        ],
      },
      after: [
        "The outcome column follows a simple rule. The real error consists of two short chains that end on no boundary. A correction fails when, added to the error, it closes a chain from the top edge to the bottom edge, and that happens exactly when an odd number of its chains end on the bottom edge. Z6 is the only defect whose nearest boundary is the bottom edge (2 steps down, 3 up), and every failing row sends Z6 to the boundary while every successful row keeps it paired with another defect.",
        "The greedy decoder sees four links of cost 1: Z1–Z4, Z1–Z5, Z4–Z6 and Z1 to the boundary (Z1 contains top-row qubits). With a fixed preference for pairs and then for lower check numbers it picks Z1–Z4. The best remaining option for Z5 and Z6 is to send each 2 steps to the boundary (their mutual distance is 3), for a total of 5. A tie decided this case, since Z1–Z5 first would have led to the right answer, but any rule that commits to one link before weighing what that choice leaves for the others can be forced into such a corner. Matching is global: it compares all 10 rows and takes the first.",
        "Union-find in its plainest form, the version run for this page, starts with four single-node clusters, each with odd parity. In the first growth step every boundary edge of every odd cluster gains half an edge. An edge between two odd clusters gains a half from each side and is complete after one step; that happens for (1,2) between Z1 and Z4, (1,3) between Z1 and Z5, and (2,1) between Z4 and Z6, while ten other edges are half grown. The three completed edges merge all four defects into one cluster of even parity, so growth stops. Peeling then walks the tree of completed edges from its leaves: Z5 is a leaf joined to Z1 by (1,3), so (1,3) is flipped and Z1’s defect is cancelled; Z6 is a leaf joined to Z4 by (2,1), so (2,1) is flipped and Z4’s defect is cancelled; edge (1,2) is left alone. The answer is the real error.",
      ],
    },
    {
      heading: "Every bit-flip pattern at distance 5 through four decoders",
      body: [
        "A decoder’s output depends only on the syndrome, so its exact logical error rate is a sum over syndromes. QuantumAtlas built a table of how many of the 2²⁵ = 33,554,432 X-error patterns fall into each (syndrome, class, weight) bin, decoded each of the 4,096 syndromes once with each decoder, and added up the probability of the class each decoder gets wrong. Maximum likelihood needs no decoding run at all: for each syndrome it takes the smaller of the two class probabilities. This is exact; there is no sampling error in the table below.",
        "Three cross-checks hold. The matching numbers equal the minimum-weight lookup values in the Surface Code lesson (292 failing weight-3 patterns, 2.71 × 10⁻⁴ at p = 0.01), which were computed there by a different program. The lightest undetected logical X found by brute force has weight 5, as distance 5 requires. And a 20,000-sample Monte Carlo of the same decoders at d = 5 agreed with the exact values within two standard errors at every p tested.",
      ],
      table: {
        caption: "Exact logical error rates, rotated d = 5 surface code, code-capacity bit flips with probability p, perfect checks. Union-find is the plain version with all odd clusters grown each step; greedy commits to the cheapest link first. QuantumAtlas enumeration in NumPy, 29 December 2026.",
        headers: ["p", "Maximum likelihood", "Matching (MWPM)", "Union-find", "Greedy", "Union-find ÷ matching"],
        rows: [
          ["0.01", "2.714 × 10⁻⁴", "2.714 × 10⁻⁴", "3.531 × 10⁻⁴", "3.331 × 10⁻³", "1.30"],
          ["0.05", "2.453 × 10⁻²", "2.453 × 10⁻²", "2.937 × 10⁻²", "6.695 × 10⁻²", "1.20"],
          ["0.08", "7.673 × 10⁻²", "7.684 × 10⁻²", "8.783 × 10⁻²", "1.432 × 10⁻¹", "1.14"],
          ["0.10", "1.239 × 10⁻¹", "1.244 × 10⁻¹", "1.387 × 10⁻¹", "1.974 × 10⁻¹", "1.11"],
          ["0.12", "1.760 × 10⁻¹", "1.773 × 10⁻¹", "1.936 × 10⁻¹", "2.500 × 10⁻¹", "1.09"],
          ["0.15", "2.552 × 10⁻¹", "2.578 × 10⁻¹", "2.744 × 10⁻¹", "3.208 × 10⁻¹", "1.06"],
        ],
      },
      code: {
        caption: "The maximum-likelihood column from scratch: build the 12 Z checks, histogram all 2²⁵ patterns by syndrome, class and weight, and keep the smaller class probability per syndrome. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3 (about 2 seconds). Output: 12 0.05 0.02453 / 12 0.1 0.1239 / 12 0.15 0.25521.",
        lines: [
          "import numpy as np",
          "d, n = 5, 25                                   # data qubit (r, c) = 5r + c",
          "checks = []                                    # Z checks as 25-bit masks",
          "for i in range(-1, d):",
          "    for j in range(-1, d):",
          "        cs = [(r, c) for r, c in ((i, j), (i, j+1), (i+1, j), (i+1, j+1)) if 0 <= r < d and 0 <= c < d]",
          "        side = 0 <= i < d - 1                  # half-checks kept on left and right edges",
          "        if (i + j) % 2 == 0 and (len(cs) == 4 or (len(cs) == 2 and side)):",
          "            checks.append(sum(1 << (d*r + c) for r, c in cs))",
          "x = np.arange(1 << n, dtype=np.uint32)         # every X-error pattern",
          "s = sum((np.bitwise_count(x & np.uint32(m)) & 1).astype(np.int64) << k for k, m in enumerate(checks))",
          "w = np.bitwise_count(x).astype(np.int64)",
          "cls = (np.bitwise_count(x & np.uint32(0b11111)) & 1).astype(np.int64)  # parity on row 0",
          "T = np.bincount((s*2 + cls)*26 + w, minlength=4096*2*26).reshape(4096, 2, 26)",
          "for p in (0.05, 0.10, 0.15):",
          "    P = (T * p**np.arange(26) * (1-p)**(25 - np.arange(26))).sum(axis=2)",
          "    mld = np.minimum(P[:, 0], P[:, 1]).sum()   # pick the likelier class",
          "    print(len(checks), p, round(float(mld), 5))",
        ],
      },
      after: [
        "Four readings. First, for pure bit flips matching is almost optimal at this size: its excess over maximum likelihood is 0.02% at p = 0.05, 0.4% at p = 0.10 and 1.0% at p = 0.15. That fits Bravyi, Suchara and Vargo’s report that for bit-flip noise at distance 25 matching stays within a factor of 2 of maximum likelihood between 6% and 11%; the gap grows with size but stays modest. At d = 3 the two are identical at every p.",
        "Second, union-find costs a fixed fraction at low p and less near threshold: 30% more failures at p = 0.01, 6% more at p = 0.15. Its failing-pattern counts by weight, 0, 0, 0, 390, 4,725 against matching’s 0, 0, 0, 292, 4,333, show where the cost comes from: weight-3 errors whose clusters merge before a global optimiser would. A search over all 2,300 weight-3 patterns found 98 that matching corrects and union-find does not, and none the other way round.",
        "Third, greedy is not merely a bit worse: it fails on 35 weight-2 patterns, so its logical error scales as p² instead of p³, and at p = 0.01 it is 12 times worse than matching.",
        "Fourth, the curves at d = 3 and d = 5 cross at p = 0.0930 for maximum likelihood and 0.0925 for matching, but at 0.1047 for union-find. Union-find crosses later not because it is better (it is worse at both sizes) but because it loses more at d = 3, where it fails on 24 of the 36 weight-2 patterns against matching’s 18. A crossing point is a property of two curves, not of a decoder.",
      ],
    },
    {
      heading: "Distances 7 and 9 by Monte Carlo, and why small crossings drift",
      body: [
        "Exact enumeration stops at d = 5: distance 7 has 2⁴⁹ patterns and 2²⁴ syndromes. Instead QuantumAtlas drew 20,000 random error patterns per point (NumPy generator, fixed seeds starting from 2026) and ran the same three decoders; matching used an exact dynamic program for up to 12 defects and SciPy’s mixed-integer solver above that. The standard error of each entry is at most 0.0034.",
      ],
      table: {
        caption: "Sampled logical error rates, rotated surface code, code-capacity bit flips, 20,000 samples per entry (standard error ≤ 0.0034). QuantumAtlas simulation, 29 December 2026; not hardware data.",
        headers: ["p", "d = 7 matching", "d = 7 union-find", "d = 7 greedy", "d = 9 matching", "d = 9 union-find", "d = 9 greedy"],
        rows: [
          ["0.02", "0.0006", "0.0013", "0.0027", "0.0001", "0.0003", "0.0032"],
          ["0.05", "0.0187", "0.0259", "0.0396", "0.0095", "0.0156", "0.0454"],
          ["0.08", "0.0711", "0.0941", "0.1109", "0.0650", "0.0844", "0.1442"],
          ["0.09", "0.0972", "0.1219", "0.1450", "0.0916", "0.1174", "0.1758"],
          ["0.10", "0.1270", "0.1577", "0.1720", "0.1316", "0.1626", "0.2147"],
          ["0.12", "0.1928", "0.2216", "0.2447", "0.2104", "0.2450", "0.2892"],
          ["0.15", "0.2883", "0.3217", "0.3311", "0.3191", "0.3460", "0.3757"],
        ],
      },
      after: [
        "For matching, the d = 5 (exact) and d = 7 curves cross near p ≈ 0.095 by linear interpolation, and the d = 7 and d = 9 curves also near 0.095. That is below the 10.3% that Delfosse and Nickerson list and Wang, Harrington and Preskill computed, as expected for small open-boundary patches, whose boundaries add failure paths a torus lacks.",
        "For union-find the crossings move: d = 5 against d = 7 near 0.061, d = 7 against d = 9 near 0.095. At p = 0.08 the d = 7 code is worse than d = 5 with union-find, yet better than d = 5 with matching. Reading the first crossing as a threshold would put union-find’s threshold about a third below matching’s, when the published gap at large size is 10.3% against 9.9%. Thresholds are extrapolations from several sizes, usually with a finite-size scaling fit; two small codes do not give one.",
        "For greedy the d = 9 code is already worse than d = 7 at p = 0.05 (0.0454 against 0.0396). A decoder that commits locally does not grow its effective distance with the code, so it has no useful threshold, which is the practical reason matching and union-find, both of which provably correct every error of weight up to (d − 1)/2, are the baseline methods.",
      ],
    },
    {
      heading: "When X and Z errors are correlated: an exact distance-3 depolarising comparison",
      body: [
        "Real noise is not pure bit flip. Under depolarising noise each qubit suffers X, Y or Z with probability p/3 each, and a Y is an X and a Z on the same qubit. The Z checks see the X part and the X checks see the Z part. Matching the two graphs separately treats them as independent, which throws away the information that a defect in one graph makes a nearby defect in the other more likely. QuantumAtlas enumerated all 4⁹ = 262,144 Pauli errors on the nine data qubits of the d = 3 patch and compared three decoders: independent minimum weight per basis (what plain matching does), joint minimum weight counting a Y as one error (the idea behind correlated matching), and maximum likelihood over the four logical classes.",
      ],
      table: {
        caption: "Exact logical error rates, rotated d = 3 surface code, code-capacity depolarising noise of total probability p per qubit. A failure is any logical X, Y or Z. QuantumAtlas enumeration in NumPy, 29 December 2026.",
        headers: ["p", "Independent X and Z", "Joint minimum weight", "Maximum likelihood", "Independent ÷ maximum likelihood"],
        rows: [
          ["0.03", "1.302 × 10⁻²", "1.206 × 10⁻²", "1.111 × 10⁻²", "1.17"],
          ["0.05", "3.378 × 10⁻²", "3.151 × 10⁻²", "2.926 × 10⁻²", "1.15"],
          ["0.10", "1.139 × 10⁻¹", "1.078 × 10⁻¹", "1.019 × 10⁻¹", "1.12"],
          ["0.15", "2.154 × 10⁻¹", "2.065 × 10⁻¹", "1.980 × 10⁻¹", "1.09"],
        ],
      },
      after: [
        "Of the 324 weight-2 Pauli errors, 144 defeat independent decoding and 132 defeat joint minimum weight. Under bit flips alone at d = 3, matching and maximum likelihood were identical; under depolarising noise independent decoding already makes 15% more logical errors than maximum likelihood at p = 0.05. Bravyi, Suchara and Vargo report the effect at scale: at distance 25 under depolarising noise their tensor-network decoder gives more than two orders of magnitude lower logical error than matching, and they quote an optimal depolarising threshold of about 18.9%, against 15–16% for earlier decoders including matching.",
        "Circuit noise adds more correlations: a single two-qubit gate fault can flip detectors in both bases and in two rounds. That is why the hardware decoders discussed below are correlated variants of matching or neural networks, not plain matching.",
      ],
    },
    {
      heading: "Decoder families side by side",
      body: [
        "The table gathers what the sources opened for this page report. Thresholds are for the toric or planar surface code with perfect checks unless stated, and come from different papers, so treat small differences between rows with care.",
      ],
      table: {
        caption: "Surface-code decoder families. Complexity and thresholds as reported by the cited authors; n is the number of qubits, N the number of graph nodes, χ a bond dimension. Compiled by QuantumAtlas, 29 December 2026.",
        headers: ["Family", "Core idea", "Cost (reported)", "Accuracy (reported)", "Speed or status (reported)"],
        rows: [
          ["Lookup table", "Store the best correction per syndrome", "2^m memory for m checks", "Optimal if built by MLD", "Only tiny codes; 4,096 rows at d = 5 (QuantumAtlas)"],
          ["Minimum-weight perfect matching", "Lightest pairing of defects via Edmonds’ blossom algorithm", "Naive O(N³ log N); Sparse Blossom at most O(n⁴), linear expected at low noise", "10.3% toric, perfect checks; 2.9% with measurement errors (Delfosse and Nickerson’s Table I)", "Sparse Blossom: under 1 µs per round at d = 17, 3.5 µs at d = 29, one Apple M1 Max core, 0.1% circuit noise"],
          ["Union-find", "Grow odd clusters, merge, peel", "O(n α(n)) worst case", "9.9% and 2.6% (Delfosse and Nickerson)", "Almost linear; corrects up to d − 1 erasures"],
          ["BP+OSD", "Message passing, then solve linear equations on the most reliable bits", "BP iterations plus a matrix inversion; no bound stated in the source", "9.9 ± 0.2% toric with OSD-CS, 9.2 ± 0.2% with OSD-0; BP alone no threshold (Roffe and colleagues)", "Standard for qLDPC codes"],
          ["Tensor-network MLD", "Contract the class-probability network with matrix product states", "Exact O(n²) for independent X, Z; O(n χ³) approximate", "Bit flips: optimum 10.9–11%; χ = 6 and 8 indistinguishable from exact (Bravyi, Suchara and Vargo)", "Benchmark, not real time"],
          ["Neural network (AlphaQubit)", "Recurrent transformer trained on simulated then Sycamore data", "Training plus inference per round", "Sycamore d = 5: 2.748 × 10⁻² per round vs 2.915 × 10⁻² tensor network (Bausch and colleagues)", "Slower than the 1 µs target (authors’ statement)"],
        ],
      },
      after: [
        "Higgott and Gidney report PyMatching version 2 more than 100,000 times faster than a pure-Python NetworkX matching implementation at distance 29 and above: implementation matters as much as textbook complexity. This page’s decoders are plain Python and NumPy, written for transparency, not speed.",
      ],
    },
    {
      heading: "What hardware decoding has shown so far",
      body: [
        "Three 2024 results moved decoding from simulation to devices. The table lists the authors’ reported values; QuantumAtlas computed only the ratios marked as such.",
      ],
      table: {
        caption: "Decoding results on hardware data, as reported by the authors. Ratios in the last column by QuantumAtlas, 29 December 2026.",
        headers: ["Work", "Device and code", "Decoders", "Reported results", "What it did not show"],
        rows: [
          ["Bausch and colleagues, Nature 2024 (AlphaQubit)", "Google Sycamore data, surface codes d = 3 and 5", "Neural network vs tensor network vs matching variants", "d = 3: 2.901 × 10⁻² vs 3.028 × 10⁻² per round; d = 5: 2.748 × 10⁻² vs 2.915 × 10⁻²; Λ 1.056 vs 1.039; tensor network 6.1% worse at d = 5 (QuantumAtlas ratio)", "Real-time speed; Λ close to 1 on that device"],
          ["Google Quantum AI, arXiv 2408.13687 (Nature)", "Superconducting processor, surface-code memory d = 3, 5, 7; real-time run at d = 5 on a 72-qubit processor", "Offline neural network; ensembled matching synthesis; real-time Correlated Parallel Blossom", "d = 7: Λ = 2.14 ± 0.02 and 1.43 × 10⁻³ per cycle (neural) vs Λ = 2.04 ± 0.02 and 1.71 × 10⁻³ (matching ensemble); real-time d = 5: 0.35% per cycle, Λ = 2.0 ± 0.1, 63 ± 17 µs latency, up to 10⁶ cycles", "Real-time decoding at d = 7; feedback of decoded results into logical gates"],
          ["Caune and colleagues, arXiv 2410.05202", "Superconducting processor with an FPGA decoder in the control system", "FPGA decoder (algorithm not named in the abstract)", "Mean decoding time per round below 1 µs in an 8-qubit stability experiment up to 25 rounds; 9.6 µs response for a 9-round fast-feedback experiment", "A full surface-code memory below threshold"],
        ],
      },
      after: [
        "Google’s real-time decoder is described in its paper as a multi-threaded, correlation-aware matching decoder built on Sparse Blossom, with pre-weighted correlations and block-based parallel processing. On the same distance-5 data the offline neural decoder reached 0.269% per cycle and Λ = 2.18 ± 0.09, so the real-time decoder’s 0.35% is about 30% higher (QuantumAtlas ratio); the real-time run used the device-independent SI1000 prior. The neural decoder took about 24 µs per cycle, about 22 times the 1.1 µs cycle (QuantumAtlas ratio), which is why it ran offline.",
        "AlphaQubit’s paper also reports simulated results up to distance 11, where with hard inputs it gives about 9 × 10⁻⁶ per round against about 1.2 × 10⁻⁵ for correlated matching and 4.1 × 10⁻⁵ for uncorrelated matching. The factor of about 4.6 between plain and correlated matching (QuantumAtlas ratio on the authors’ approximate values) is the circuit-level version of this page’s depolarising table: correlations matter more than the choice between good decoders.",
      ],
    },
    {
      heading: "Throughput, latency and the backlog",
      body: [
        "Two speeds matter. Throughput is how many rounds the decoder digests per second; latency is how long after the last relevant round the answer arrives. Memory experiments need only throughput, since corrections are tracked in software and applied at the end. Computation needs latency too: completing a T gate by magic-state injection requires a measurement outcome, corrected by the decoder, before the next dependent gate can start.",
        "If throughput falls short, the shortfall compounds. An illustration with the neural decoder’s reported speed: one second of 1.1 µs cycles is 909,091 cycles; at 24 µs each, decoding them takes 21.8 seconds, so after one second of operation the decoder is 20.8 seconds behind and falling further behind every cycle (QuantumAtlas arithmetic). No amount of waiting fixes this; only faster or parallel decoding does. Google’s real-time decoder met the throughput requirement and still had 63 µs latency, about 57 cycles, which a memory tolerates and a computation pays at every dependent step.",
        "Parallelism is the standard answer: Google’s decoder processes the stream in blocks on several threads, and union-find’s locality suits FPGA implementations. The graph to be decoded grows as d(d² − 1)/2 nodes per basis for d rounds, 168 at d = 7 and 2,448 at d = 17 (QuantumAtlas count), and lattice surgery merges such graphs.",
      ],
    },
    {
      heading: "Reading a decoder claim, and the questions still open",
      body: [
        "Decoder results change with the noise model, the code size and the decoder at once, so check each.",
      ],
      bullets: [
        "Which noise model? A threshold near 10% (code capacity), near 3% (phenomenological) and below 1% (circuit level) answer different questions.",
        "Threshold or crossing? Ask how many sizes were used and how the crossing was extrapolated; this page’s union-find crossings moved from 0.061 to 0.095 between size pairs.",
        "Offline or real time? Google’s best distance-7 numbers came from an offline neural decoder; its real-time decoder ran at distance 5.",
        "Throughput and latency, on what hardware? Sparse Blossom’s sub-microsecond figure is a per-round processing time on one Apple M1 Max core; Google’s 63 µs is an end-to-end latency in a running experiment. They measure different things.",
        "Against which baseline? A decoder that beats uncorrelated matching may not beat correlated matching; AlphaQubit’s paper reports both comparisons.",
        "Simulated or measured? Neural decoders reported on simulated data inherit the simulator’s noise model.",
      ],
      after: [
        "Open questions as of this entry’s date: whether neural decoders can be made fast enough for microsecond cycles at large distance, as Bausch and colleagues propose through distillation, lower precision and custom hardware; how to decode many lattice-surgery patches jointly with bounded latency; how close correlated matching can come to maximum likelihood under realistic circuit noise; and how decoders for qLDPC codes, where matching does not apply, can reach real-time speeds. None of these has a settled answer.",
      ],
    },
  ],
  refs: [
    { title: "Topological quantum memory", url: "https://arxiv.org/pdf/quant-ph/0110143", publisher: "arXiv (Dennis, Kitaev, Landahl, Preskill), posted 24 October 2001; DOI 10.1063/1.1499754", note: "Opened 29 December 2026. Full text and abstract page: Edmonds’ minimum-weight matching proposed for recovery in polynomial time; threshold with perfect checks tied to the random-bond Ising model on the Nishimori line, p_c = 0.1094 ± 0.0002 quoted from Honecker and colleagues and 0.1100 from a coding argument; Kawashima and Aoki’s 0.105 ± 0.002 at zero temperature; rigorous lower bound 1.14% with faulty measurements; p_c < 0.11 for any measurement error." },
    { title: "Confinement-Higgs transition in a disordered gauge theory and the accuracy threshold for quantum memory", url: "https://arxiv.org/abs/quant-ph/0207088", publisher: "arXiv (Chenyang Wang, Jim Harrington, John Preskill), submitted 16 July 2002", note: "Opened 29 December 2026. Abstract page: zero-temperature critical values 0.0293 ± 0.0002 for the random-plaquette gauge model and 0.1031 ± 0.0001 for the random-bond Ising model." },
    { title: "Surface codes: Towards practical large-scale quantum computation", url: "https://arxiv.org/pdf/1208.0928", publisher: "arXiv (Fowler, Mariantoni, Martinis, Cleland), 2012", note: "Opened 29 December 2026. Full text: errors identified with Edmonds’ minimum-weight perfect matching; per-step threshold 0.57% under an eight-step cycle model; fit P_L ≈ 0.03 (p/p_th)^((d+1)/2); corrections and logical operators tracked in classical software rather than applied as gates." },
    { title: "Efficient Algorithms for Maximum Likelihood Decoding in the Surface Code", url: "https://www.arxiv.org/pdf/1405.4883", publisher: "arXiv (Bravyi, Suchara, Vargo), submitted 19 May 2014; DOI 10.1103/PhysRevA.90.032326", note: "Opened 29 December 2026. Abstract page and full text: exact MLD in O(n²) for independent X and Z noise via matchgate simulation; MPS decoder in O(n χ³); bit-flip optimum 10.9–11% against about 10.31% for matching; matching within a factor of 2 of MLD at d = 25 between 6% and 11%; depolarising optimum about 18.9% quoted, 15–16% for earlier decoders; more than two orders of magnitude gain over matching for depolarising noise at d = 25." },
    { title: "Almost-linear time decoding algorithm for topological codes", url: "https://arxiv.org/pdf/1709.06218", publisher: "arXiv (Delfosse, Nickerson), submitted 19 September 2017; Quantum, DOI 10.22331/q-2021-12-02-595", note: "Opened 29 December 2026. Full text and v2 abstract page: worst-case O(n α(n)); toric-code thresholds 9.9% (perfect checks) and 2.6% (faulty checks) against 10.3% and 2.9% for matching in Table I; corrects errors up to weight (d − 1)/2 and t erasures plus s errors when t + 2s < d." },
    { title: "Decoding across the quantum low-density parity-check code landscape", url: "https://web3.arxiv.org/pdf/2005.07016", publisher: "arXiv (Roffe, White, Burton, Campbell), 2020", note: "Opened 29 December 2026. Full text: BP+OSD described (OSD resolves degeneracy by matrix inversion on the most reliable bits); BP alone shows no threshold on the toric code; toric thresholds 9.2 ± 0.2% (OSD-0) and 9.9 ± 0.2% (OSD-CS) under code-capacity noise, near matching’s 10.3%." },
    { title: "Sparse Blossom: correcting a million errors per core second with minimum-weight matching", url: "https://arxiv.org/pdf/2303.15933", publisher: "arXiv (Higgott, Gidney; Google Quantum AI), accepted in Quantum 6 January 2025", note: "Opened 29 December 2026. Full text: under 1 µs per round at d = 17 and 0.1% circuit noise for both bases on one core, 3.5 µs at d = 29; benchmarks on one Apple M1 Max core; naive matching O(N³ log N) worst case; sparse blossom at most O(n⁴) worst case, linear expected at low error rates; over 100,000 times faster than a NetworkX implementation at d ≥ 29; released as PyMatching version 2; maximum-likelihood decoding called impractical for real time." },
    { title: "Learning high-accuracy error decoding for quantum processors", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11602728/", publisher: "Nature 635, 834–840 (2024), Bausch and colleagues (Google DeepMind, Google Quantum AI); PubMed Central copy", note: "Opened 29 December 2026. Recurrent transformer decoder pretrained on simulated data and fine-tuned on Sycamore data; logical error per round 2.901 × 10⁻² (d = 3) and 2.748 × 10⁻² (d = 5) against 3.028 × 10⁻² and 2.915 × 10⁻² for a tensor-network decoder; Λ 1.056 vs 1.039; simulated d = 11 hard-input values of about 9 × 10⁻⁶, 1.2 × 10⁻⁵ (correlated matching) and 4.1 × 10⁻⁵ (uncorrelated matching); statement that throughput is slower than the 1 µs target." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/pdf/2408.13687", publisher: "arXiv (Google Quantum AI and collaborators), submitted 24 August 2024; Nature, DOI 10.1038/s41586-024-08449-y", note: "Opened 29 December 2026. Abstract page and full text: d = 7 neural decoder Λ = 2.14 ± 0.02 and 1.43 × 10⁻³ per cycle; ensembled matching synthesis Λ = 2.04 ± 0.02 and 1.71 × 10⁻³; real-time Correlated Parallel Blossom at d = 5 with 0.35% ± 0.01% per cycle and Λ = 2.0 ± 0.1, offline neural 0.269% and Λ = 2.18 ± 0.09 on the same data; latency 63 ± 17 µs for up to 10⁶ cycles, 1.1 µs cycle, input latency below 10 µs, neural decoder about 24 µs per cycle; SI1000 prior in real time." },
    { title: "Demonstrating real-time and low-latency quantum error correction with superconducting qubits", url: "https://arxiv.org/abs/2410.05202", publisher: "arXiv (Caune and colleagues), submitted 7 October 2024", note: "Opened 29 December 2026. Abstract page: FPGA decoder integrated into a superconducting processor’s control system; 8-qubit stability experiment with up to 25 decoding rounds and mean decoding time per round below 1 µs; fast-feedback experiment with 9.6 µs response for 9 rounds." },
  ],
};
