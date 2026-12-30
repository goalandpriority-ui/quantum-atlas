import type { DeepProfile } from "../deepTypes";

export const terhalQecForQuantumMemories2015Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Six claims the review stands on, each in one sentence",
      body: [
        "A review can be hard to summarise because it reports so much. Read for its argument, Terhal’s review rests on a short list of statements that it either proves, quotes with a source, or uses as a working assumption. The list below gives each one in plain words, with the section of the arXiv full text where it appears. This page’s reading of the full text runs from the introduction to the subsection on the logical Pauli frame (Section II.G.3); the later sections are known here from the contents list and the abstract.",
      ],
      bullets: [
        "Memory before computer (Section I): keeping one encoded qubit alive under repeated noisy checks already tests encoding, measurement, decoding and correction, so it is the right first experimental target.",
        "Noise becomes a list of errors (Sections II.A and II.D): Kraus or Lindblad operators can be expanded in Pauli errors, so a code that handles a set of Paulis handles the physical process, at least to the order the code was built for.",
        "Concatenation has a threshold (Section II.F): if one level of encoding turns error rate p into Cp², repeating it helps whenever Cp² < p, and the crossover Cp² = p fixes p_c = 1/C.",
        "Geometry sets the threshold (Section II.F): schemes allowed long-range gates were estimated near 3%, a concatenated Steane scheme confined to a 2D grid near 1.85 × 10⁻⁵, and the 2D surface code near 1%.",
        "Flat codes cost qubits (end of Section II.F): any 2D stabilizer code obeys kd² = O(n), so a 2D code cannot reach constant overhead.",
        "Corrections can stay on paper (Section II.G.3): decoding yields a Pauli error that need not be applied physically, only tracked as a frame, which must be known before the next non-Clifford gate.",
      ],
      after: [
        "The worked example on this page tests the fault-tolerance claim from the inside: what goes wrong when the checks themselves are noisy, and how much of the damage a decoder that uses the whole measurement history can undo, with corrections kept in a Pauli frame as the review recommends.",
      ],
    },
    {
      heading: "Reading the 2013 threshold table with concatenation arithmetic",
      body: [
        "Terhal quotes four threshold figures in Section II.F and is explicit that they come from different models: Knill’s numerical estimate of about 3% for his C4/C6 scheme, the rigorous lower bound of 0.1% for the same scheme derived by Aliferis and colleagues in 2008, the estimates of 1.85 × 10⁻⁵ and 3.61 × 10⁻⁵ by Svore and colleagues in 2007 for concatenated Steane codes on a 2D grid with swap gates, and about 1% for the surface code. The 3% and 0.1% figures for one scheme differ by a factor of 30, which shows how much an estimate depends on whether it is a simulation or a proof.",
        "To see what a threshold buys, use the review’s own recursion. If one level maps p to Cp² with C = 1/p_c, then after k levels the error is p_c·(p/p_c)^(2^k). The table applies this to a target of 10⁻¹² per logical operation, with physical error rates chosen as illustrations. It is a cartoon: real schemes have different constants at each level and extra costs for ancillas. The data-qubit count 7^k for the Steane rows counts only the code blocks themselves.",
      ],
      table: {
        caption: "Levels of concatenation k needed to reach 10⁻¹² under p_k = p_c(p/p_c)^(2^k). Threshold values as quoted in the review’s Section II.F; physical rates p are illustrations; computed for this page on 30 December 2026.",
        headers: ["Scheme and quoted p_c", "Illustrative p", "Levels k", "Error after k levels", "Data qubits 7^k (Steane only)"],
        rows: [
          ["Knill C4/C6, about 3% (numerical)", "10⁻³", "3", "4.6 × 10⁻¹⁴", "not a Steane scheme"],
          ["Knill C4/C6, about 3% (numerical)", "10⁻²", "5", "1.6 × 10⁻¹⁷", "not a Steane scheme"],
          ["Same scheme, 0.1% (rigorous bound)", "10⁻⁴", "4", "1.0 × 10⁻¹⁹", "not a Steane scheme"],
          ["2D Steane, 1.85 × 10⁻⁵ (Svore et al.)", "10⁻⁵", "5", "5.2 × 10⁻¹⁴", "16,807"],
          ["2D Steane, 1.85 × 10⁻⁵ (Svore et al.)", "10⁻⁴", "none", "above threshold, grows", "no level helps"],
        ],
      },
      after: [
        "Two things follow. Below threshold the number of levels grows only like the logarithm of the logarithm of the target, which is why concatenation looked attractive in the 1990s. But a 2D-local scheme with a threshold of 1.85 × 10⁻⁵ asks for hardware about 540 times better than the surface code’s 1%, and hardware at 10⁻⁴ gets nothing from it at all. That contrast is the practical reason the review spends its second half on the surface code.",
      ],
    },
    {
      heading: "Worked example: one repetition-code memory, three ways to read its checks",
      body: [
        "The review’s central practical point is that parity checks are measured by noisy circuits, so a syndrome bit can lie. Here is a small memory that shows the consequences exactly, with no sampling. Three data qubits hold a bit-flip repetition code, with checks Z₁Z₂ and Z₂Z₃. The memory runs R rounds. In each round every data qubit flips with probability p, then both checks are measured and each reported bit is wrong with probability q. After the last round the data qubits are read out directly, which gives a final syndrome with no measurement error. These are phenomenological noise assumptions chosen for the illustration, with p = q = 0.01.",
        "Three decoders get the same data. The first ignores every intermediate check and takes a majority vote of the final readout. The second trusts each round: whenever the reported syndrome differs from what the current Pauli frame predicts, it updates the frame with the lightest correction that explains the difference, then decodes the final readout the same way. The third is the maximum-likelihood decoder: given the whole history of reported syndromes and the final readout, it picks whichever of the two logical values is more probable. All three were computed exactly, the third by a forward recursion over the 2³ possible accumulated error patterns.",
      ],
      bullets: [
        "R = 1, final vote only: the code fails when two or more of three qubits flipped, 3p² − 2p³ = 2.98 × 10⁻⁴.",
        "R = 1, trusting the round: with no data error at all, a wrong syndrome bit appears with probability (1 − p)³ × 2q(1 − q) ≈ 0.0192, and the decoder dutifully flips a healthy qubit in its frame. The failure rate rises to 6.84 × 10⁻⁴, worse than ignoring the check.",
        "R = 1 and R = 2, maximum likelihood: the result equals the final vote, 2.98 × 10⁻⁴ and 1.16 × 10⁻³. With so little history the intermediate bits do not change the best guess.",
        "R = 3 to 6: the final vote degrades fast because flips accumulate; after R rounds each qubit has flipped an odd number of times with probability (1 − (1 − 2p)^R)/2, already 0.0571 at R = 6. Maximum likelihood now pulls ahead of both other decoders.",
      ],
      table: {
        caption: "Exact probability that the three-qubit repetition memory ends in the wrong logical state after R rounds, p = q = 0.01. Per-round rate ε solves 1 − 2P = (1 − 2ε)^R. Computed for this page on 30 December 2026 (check.py, cross-checked by enumerating all fault patterns for R = 2).",
        headers: ["Rounds R", "Final vote only", "Trust each round", "Maximum likelihood", "ML per round ε"],
        rows: [
          ["1", "2.98 × 10⁻⁴", "6.84 × 10⁻⁴", "2.98 × 10⁻⁴", "2.98 × 10⁻⁴"],
          ["2", "1.16 × 10⁻³", "1.91 × 10⁻³", "1.16 × 10⁻³", "5.81 × 10⁻⁴"],
          ["3", "2.54 × 10⁻³", "3.13 × 10⁻³", "2.01 × 10⁻³", "6.72 × 10⁻⁴"],
          ["4", "4.40 × 10⁻³", "4.34 × 10⁻³", "2.87 × 10⁻³", "7.19 × 10⁻⁴"],
          ["5", "6.70 × 10⁻³", "5.55 × 10⁻³", "3.73 × 10⁻³", "7.48 × 10⁻⁴"],
          ["6", "9.40 × 10⁻³", "6.75 × 10⁻³", "4.58 × 10⁻³", "7.67 × 10⁻⁴"],
        ],
      },
      after: [
        "The per-round rate of the maximum-likelihood decoder settles near 7.7 × 10⁻⁴, about 13 times below the physical flip rate of 0.01, while trusting each round settles near 1.13 × 10⁻³. The final-vote column is not a fair memory at all: it has no correction during the run, so its error keeps climbing toward one half. Repeating the calculation at p = q = 0.03 gives the same ordering, with the maximum-likelihood per-round rate near 6.4 × 10⁻³ at R = 6.",
        "Nothing here needed a physical correction gate. Every decoder kept its corrections as a classical record, which is the logical Pauli frame of the review’s Section II.G.3, and applied them only when interpreting the final readout.",
      ],
    },
    {
      heading: "Why trusting one round costs the code its distance",
      body: [
        "The three-qubit example hides the worst effect, because at distance 3 every single-bit syndrome points to a single qubit. Go to five qubits with four checks. A wrong report on one of the two interior checks, say Z₂Z₃, looks exactly like flips on qubits 1 and 2 (or on 3, 4 and 5), and the lightest explanation has weight 2. A decoder that trusts each round therefore turns one measurement fault into a weight-2 error in its frame, and one more data flip next to it completes a logical error. Two faults suffice, so the five-qubit code behaves like a distance-3 code. This is the same failure mode the review describes for a naive syndrome circuit, where one faulty ancilla spreads into two data errors and defeats the code.",
        "The table runs both decoders for three rounds at three physical rates. Dividing the failure probability by p² or p³ shows the order at which each one fails.",
      ],
      table: {
        caption: "Exact failure probability after R = 3 rounds, p = q. Order shown by the ratio to p² (trust each round) and p³ (maximum likelihood at d = 5). Computed for this page on 30 December 2026; phenomenological noise chosen as an illustration, not a device model.",
        headers: ["p = q", "d = 3, trust each round", "d = 5, trust each round", "d = 3, max. likelihood", "d = 5, max. likelihood", "d = 7, max. likelihood"],
        rows: [
          ["0.03", "2.52 × 10⁻²", "2.98 × 10⁻²", "1.66 × 10⁻²", "2.67 × 10⁻³", "4.27 × 10⁻⁴"],
          ["0.01", "3.13 × 10⁻³ (31p²)", "3.87 × 10⁻³ (39p²)", "2.01 × 10⁻³", "1.06 × 10⁻⁴ (106p³)", "5.33 × 10⁻⁶"],
          ["0.001", "3.28 × 10⁻⁵ (33p²)", "4.17 × 10⁻⁵ (42p²)", "2.09 × 10⁻⁵", "1.10 × 10⁻⁷ (110p³)", "not computed"],
        ],
      },
      after: [
        "Trusting each round makes the five-qubit code slightly worse than the three-qubit one at every rate, because it has more checks that can lie. The maximum-likelihood decoder gains a factor of about 19 in the per-round rate from distance 3 to 5 at p = 0.01 and about 20 from 5 to 7, and about 6.3 per step at p = 0.03. That per-step ratio is the toy-model version of the suppression factor Λ that surface-code experiments report. It shrinks as p grows and would fall to 1 at this model’s threshold.",
        "The listing computes the maximum-likelihood column. For d = 7 and three rounds it tracks 2¹⁸ = 262,144 syndrome histories, which is why the exact method stops there; real experiments use matching and other approximate decoders that scale to far larger codes.",
      ],
      code: {
        caption: "Exact maximum-likelihood failure of the repetition memory, by a forward recursion over syndrome histories. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: 3 2.013e-03 6.720e-04 / 5 1.065e-04 3.549e-05 / 7 5.330e-06 1.777e-06 (distance, total failure after 3 rounds, per-round rate).",
        lines: [
          "import numpy as np",
          "def ml_fail(d, R, p, q):                      # exact ML failure, repetition memory",
          "    n, m = 2 ** d, d - 1",
          "    wt = lambda x: bin(x).count(\"1\")",
          "    syn = [sum(((x >> i ^ x >> i + 1) & 1) << i for i in range(m)) for x in range(n)]",
          "    T = np.array([[p ** wt(a ^ b) * (1 - p) ** (d - wt(a ^ b)) for b in range(n)] for a in range(n)])",
          "    O = np.array([[q ** wt(o ^ syn[E]) * (1 - q) ** (m - wt(o ^ syn[E])) for E in range(n)]",
          "                  for o in range(2 ** m)])",
          "    alpha = np.zeros((1, n)); alpha[0, 0] = 1.0          # P(history, E); start in E = 0",
          "    for _ in range(R):                                   # one noisy round: flips, then checks",
          "        alpha = ((alpha @ T)[:, None, :] * O[None]).reshape(-1, n)",
          "    pairs = [b for b in range(n) if b < b ^ (n - 1)]     # final readout b or its complement",
          "    return sum(np.minimum(alpha[:, b], alpha[:, b ^ (n - 1)]).sum() for b in pairs)",
          "for d in (3, 5, 7):",
          "    PL = ml_fail(d, 3, 0.01, 0.01)",
          "    print(d, f\"{PL:.3e}\", f\"{(1 - (1 - 2 * PL) ** (1 / 3)) / 2:.3e}\")",
        ],
      },
    },
    {
      heading: "The 2013 experiment list next to what was reported afterwards",
      body: [
        "Section I.B of the review lists the experiments of its time and concludes that none had reached scalable error correction. The table sets that list beside the memory experiments that followed, each as reported by its authors in the abstract opened for this page. The first five rows are as the review describes them; the review gives no performance figures for them in the part read here, so none are added.",
      ],
      table: {
        caption: "Error-correction experiments before and after the review. Rows 1 to 5 as listed in the review’s Section I.B; rows 6 to 9 are the authors’ reported values from the arXiv abstract pages opened on 30 December 2026. Ratios in the last column are arithmetic for this page.",
        headers: ["Year", "Group (first author)", "Platform", "What was shown", "Reported figure or ratio"],
        rows: [
          ["2009", "Aoki", "Optical beams", "Continuous-variable version of Shor’s nine-qubit code", "none quoted here"],
          ["2011", "Barreiro", "Four trapped ions", "Stabilizer pumping", "none quoted here"],
          ["2012", "Yao", "Eight photons", "Topological error correction with a cluster state", "none quoted here"],
          ["2014", "Bell", "Photons", "[[4,1,2]] code", "none quoted here"],
          ["2014", "Nigg", "Seven trapped ions", "Steane’s seven-qubit code", "none quoted here"],
          ["2015", "Kelly (Google)", "Linear array of nine superconducting qubits", "Repetition code, eight rounds", "Failure reduced 2.7× (5 qubits) and 8.5× (9 qubits); 8.5/2.7 ≈ 3.1"],
          ["2016", "Ofek (Yale)", "Microwave cavity, cat code", "Encoded lifetime 320 μs", "10% over best component; 20× the transmon, so about 16 μs for the transmon"],
          ["2023", "Sivak (Yale)", "Microwave cavity, grid code", "Real-time correction beyond break-even", "Coherence gain G = 2.27 ± 0.07"],
          ["2024", "Acharya (Google Quantum AI)", "101-qubit distance-7 surface code", "Memory below threshold", "0.143% ± 0.003% per cycle, Λ = 2.14 ± 0.02, 2.4 ± 0.3× best qubit"],
        ],
      },
      after: [
        "Two features of the later rows trace straight back to the review. The cavity experiments are the qubit-into-oscillator codes of its Section II.D, which it includes because a single oscillator with one dominant error, photon loss, needs little extra hardware. And the 2024 result is a memory experiment in exactly the review’s sense: no logical gates, many rounds of noisy checks, a decoder, and a lifetime compared with the parts.",
        "The 2024 abstract also reports correlated error events about once an hour, or every 3 × 10⁹ cycles; at the reported cycle time of 1.1 μs that is 3,300 seconds, or 55 minutes, so the two descriptions agree. Such rare bursts are the kind of non-independent noise the review’s models treat only briefly.",
      ],
    },
    {
      heading: "Decoding: minimum weight then, near-optimal now",
      body: [
        "The review defines the decoding problem cleanly: maximum-likelihood decoding picks the most probable class of errors given the syndrome, while minimum-weight decoding picks the single lightest error consistent with it, and Terhal notes that at low error rates the lighter rule can be used instead. The worked example above is a small case where the choice of rule visibly matters, because the minimum-weight rule applied round by round is not even fault tolerant, while the full maximum-likelihood rule is.",
        "Two later sources show where decoding went. Higgott and Gidney’s Sparse Blossom, posted in 2023 and published in Quantum in 2025, reports minimum-weight matching in under one microsecond per round of syndrome extraction on a single core, for distance-17 surface-code circuits at 0.1% circuit-level noise. That is the same order as the 1.1 μs cycle of the 2024 Google memory, which reported an average decoder latency of 63 μs at distance 5, about 57 cycles, over up to a million cycles. Matching on a space-time graph of this kind is how real experiments use the whole syndrome history that the worked example above shows is needed.",
        "At the other end, Cao, Yan, Du and Pan’s invited topical review of May 2026 treats maximum-likelihood decoding itself. Its abstract calls the problem #P-hard in general and groups the approaches into three families: mapping to partition functions of disordered spin models, approximate tensor-network contraction at polynomial cost, and neural decoders trained to approximate the maximum-likelihood distribution. The exact recursion in this page’s listing is the brute-force end of the same problem, and its cost doubles with every added check per round.",
      ],
    },
    {
      heading: "Self-correction since the review: a window, not a wall",
      body: [
        "The review’s last technical topic asks whether a quantum memory could protect itself like a magnet. The key prior result is Bravyi and Terhal’s 2008 no-go theorem: for stabilizer codes with local checks in one or two dimensions, the energy barrier between logical states is bounded by a constant independent of the lattice size, so making the memory bigger does not make thermal errors rarer. The theorem’s abstract left two doors open, 2D subsystem codes and 3D codes. The review’s Section III.E is not covered by this page’s reading of the full text, so what follows is from the separately opened sources.",
        "Through the 3D door, Bravyi and Haah reported in 2011 a partial result for Haah’s cubic code: under Davies-type Markovian thermal dynamics, the memory time grows at least as L^(cβ) for lattice size L and inverse temperature β, but only while L stays below a critical size L* of order e^(β/3). Past that size, more qubits stop helping. The table shows how steeply the useful size depends on temperature, using the e^(β/3) scaling from the abstract with β in the paper’s energy units; the constant c is not given in the abstract, so no memory times are computed.",
      ],
      table: {
        caption: "Critical lattice size L* ≈ e^(β/3) for the cubic code, from the scaling stated in Bravyi and Haah’s abstract (arXiv 1112.3252). Order-of-magnitude illustration computed for this page on 30 December 2026; prefactors are unknown.",
        headers: ["Inverse temperature β", "L* ≈ e^(β/3)", "Reading"],
        rows: [
          ["6", "about 7", "Too small to hold a useful code"],
          ["15", "about 150", "About 150 sites per side before the bound stops applying"],
          ["30", "about 22,000", "Halving the temperature squares the critical size"],
          ["45", "about 3.3 million", "Grows exponentially in β, not in L"],
        ],
      },
      after: [
        "Brown, Loss, Pachos, Self and Wootton’s 2016 review in the same journal describes the search for a passive quantum memory as an open problem beset by no-go theorems and pursued through their loopholes, and surveys two-, three- and higher-dimensional candidates. The status has not changed in the sources opened for this page: the cubic code gives a temperature-dependent window rather than unlimited protection, and every working memory reported so far is actively corrected.",
      ],
    },
    {
      heading: "What the review is cited for, and what it does not say",
      body: [
        "Because the review is a standard citation, a few claims get attached to it that it does not make, or makes with qualifications that are dropped.",
      ],
      bullets: [
        "“The surface-code threshold is 1%.” The review gives about 1% as a quoted estimate. Thresholds move with the noise model and decoder; Bravyi and colleagues’ 2024 code family, for comparison, reports 0.8% under a standard circuit-noise model.",
        "“The review proves the threshold theorem.” It states the theorem with its assumptions and explains the counting argument; the proofs are in the papers it cites.",
        "“2D codes are hopeless for large machines.” The kd² = O(n) bound says only that 2D codes cannot reach constant overhead. Bravyi and colleagues’ simulations put the gap at 288 physical qubits for 12 logical qubits against nearly 3,000 for surface codes, a factor of about 10, which is a cost, not an impossibility.",
        "“Self-correcting quantum memories are impossible.” The proved statement covers local stabilizer codes in one and two dimensions; 3D codes and subsystem codes were explicitly left open.",
        "“The review reports experiments.” It is a theory review; every experimental figure in it is quoted from the original papers.",
      ],
    },
    {
      heading: "Questions the review left open, and where they stood in late 2026",
      body: [
        "Terhal’s discussion frames several problems as open. The table records the status of the main ones in the sources opened for this page. It is a snapshot, and each verdict is limited to what those sources report.",
      ],
      table: {
        caption: "Open problems from the review and later reports. Status as given in the cited sources, opened 30 December 2026.",
        headers: ["Question in 2013–2015", "Later report", "Status in the sources"],
        rows: [
          ["Can an encoded memory beat its parts and improve with size?", "Google Quantum AI 2024: Λ = 2.14, 2.4× best qubit at distance 7", "Shown for a superconducting surface-code memory"],
          ["Do bosonic codes reach break-even?", "Ofek 2016 (10% over best component); Sivak 2023 (G = 2.27)", "Shown in microwave cavities"],
          ["Can overhead fall below the 2D limit?", "Bravyi and colleagues 2024: 288 qubits for 12 logical in simulation", "Proposed and simulated; needs couplers beyond a flat grid"],
          ["Can decoding keep up with the hardware?", "Sparse Blossom under 1 μs per round at distance 17; Google 2024 latency 63 μs", "Fast enough for surface-code memories in these reports"],
          ["Is optimal decoding tractable?", "Cao and colleagues 2026: #P-hard in general", "Approximations only"],
          ["Is there a self-correcting memory in 3D?", "Bravyi and Haah 2011: growth only up to L* ~ e^(β/3)", "Open"],
        ],
      },
    },
  ],
  refs: [
    {
      title: "Quantum Error Correction for Quantum Memories (arXiv:1302.3428)",
      url: "https://arxiv.org/abs/1302.3428",
      publisher: "arXiv; published in Reviews of Modern Physics 87, 307 (2015)",
      note: "Opened 30 December 2026. Abstract page: single author Barbara M. Terhal, submitted 14 February 2013, version 7 dated 10 April 2015, DOI 10.1103/RevModPhys.87.307, abstract topics. Also opened the full text at arxiv.org/pdf/1302.3428, readable from Section I to Section II.G.3: contents list, threshold figures (3%, 0.1%, 1.85 × 10⁻⁵, 3.61 × 10⁻⁵, about 1%), the Cp² recursion, kd² = O(n), Fowler’s 10⁴ qubits and Suchara’s 10⁻⁷, the four-qubit amplitude-damping code, Menicucci’s 21 dB, the experiment list and its conclusion, the Pauli frame.",
    },
    {
      title: "A no-go theorem for a two-dimensional self-correcting quantum memory based on stabilizer codes",
      url: "https://arxiv.org/abs/0810.1983",
      publisher: "arXiv; New Journal of Physics",
      note: "Opened 30 December 2026. Abstract page: Bravyi and Terhal, submitted 11 October 2008, DOI 10.1088/1367-2630/11/4/043029; energy barrier bounded by a constant for D = 1 and 2; contrast with the 2D ferromagnet; 2D subsystem and 3D codes left open.",
    },
    {
      title: "Analytic and numerical demonstration of quantum self-correction in the 3D Cubic Code",
      url: "https://arxiv.org/abs/1112.3252",
      publisher: "arXiv; Physical Review Letters",
      note: "Opened 30 December 2026. Abstract page: Bravyi and Haah, submitted 14 December 2011, DOI 10.1103/PhysRevLett.111.200501; memory time at least L^(cβ) under Davies dynamics, valid only below a critical size L* ~ e^(β/3); Monte Carlo agreement.",
    },
    {
      title: "Quantum memories at finite temperature",
      url: "https://arxiv.org/abs/1411.6643",
      publisher: "arXiv; Reviews of Modern Physics 88, 045005 (2016)",
      note: "Opened 30 December 2026. Abstract page: Brown, Loss, Pachos, Self and Wootton; journal reference; abstract describes passive quantum protection as an open problem with many no-go theorems and work on their loopholes, reviewing 2D, 3D and higher-dimensional examples.",
    },
    {
      title: "State preservation by repetitive error detection in a superconducting quantum circuit",
      url: "https://arxiv.org/abs/1411.7403",
      publisher: "arXiv; Nature 519, 66–69 (2015)",
      note: "Opened 30 December 2026. Abstract page: Kelly and 21 coauthors, submitted 26 November 2014; nine-qubit linear array; failure reduced by factors of 2.7 (five qubits) and 8.5 (nine qubits) after eight cycles; DOI 10.1038/nature14270.",
    },
    {
      title: "Demonstrating Quantum Error Correction that Extends the Lifetime of Quantum Information",
      url: "https://arxiv.org/abs/1602.04768",
      publisher: "arXiv (Yale University)",
      note: "Opened 30 December 2026. Abstract page: Ofek and colleagues, submitted 15 February 2016; encoded lifetime 320 μs without post-selection, 20 times the transmon, over twice an uncorrected encoding, 10% longer than the best component.",
    },
    {
      title: "Real-time quantum error correction beyond break-even",
      url: "https://arxiv.org/abs/2211.09116",
      publisher: "arXiv; Nature (2023)",
      note: "Opened 30 December 2026. Abstract page: Sivak and colleagues, submitted 16 November 2022, DOI 10.1038/s41586-023-05782-6; coherence gain G = 2.27 ± 0.07 for the corrected grid-code qubit.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "arXiv; Nature (2024), Google Quantum AI and collaborators",
      note: "Opened 30 December 2026. Abstract page: Acharya and colleagues, submitted 24 August 2024, DOI 10.1038/s41586-024-08449-y; 101-qubit distance-7 memory, 0.143% ± 0.003% error per cycle, Λ = 2.14 ± 0.02, 2.4 ± 0.3 times the best physical qubit, 63 μs average decoder latency at distance 5, 1.1 μs cycle, correlated events about once an hour or every 3 × 10⁹ cycles.",
    },
    {
      title: "High-threshold and low-overhead fault-tolerant quantum memory",
      url: "https://arxiv.org/abs/2308.07915",
      publisher: "arXiv; Nature (2024), IBM",
      note: "Opened 30 December 2026. Abstract page: Bravyi, Cross, Gambetta, Maslov, Rall and Yoder, submitted 15 August 2023, version 2 of 21 February 2024, DOI 10.1038/s41586-024-07107-7; 0.8% threshold under circuit noise; 12 logical qubits in 288 physical qubits for nearly a million cycles at 0.1% error, against nearly 3,000 for the surface code.",
    },
    {
      title: "Approximate quantum error correction can lead to better codes",
      url: "https://arxiv.org/abs/quant-ph/9704002",
      publisher: "arXiv; Physical Review A",
      note: "Opened 30 December 2026. Abstract page: Leung, Nielsen, Chuang and Yamamoto, submitted 2 April 1997, DOI 10.1103/PhysRevA.56.2567; four-qubit code correcting a single amplitude-damping error under relaxed conditions, the code the review discusses in Section II.D.",
    },
    {
      title: "Sparse Blossom: correcting a million errors per core second with minimum-weight matching",
      url: "https://arxiv.org/abs/2303.15933",
      publisher: "arXiv; Quantum (2025)",
      note: "Opened 30 December 2026. Abstract page: Higgott and Gidney, submitted 28 March 2023, version 2 of 14 January 2025, DOI 10.22331/q-2025-01-20-1600; under one microsecond per round on one core for distance-17 surface-code circuits at 0.1% circuit-level noise.",
    },
    {
      title: "Maximum Likelihood Decoding of Quantum Error Correction Codes",
      url: "https://arxiv.org/abs/2605.17230",
      publisher: "arXiv (invited topical review)",
      note: "Opened 30 December 2026. Abstract page: Cao, Yan, Du and Pan, submitted 17 May 2026; maximum-likelihood decoding described as #P-hard in general; statistical-mechanics, tensor-network and neural-decoder approaches.",
    },
  ],
};
