import type { DeepProfile } from "../deepTypes";

export const zhaoSurfaceCodeZuchongzhi2022Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim in the paper’s own terms, and the sentence that limits it",
      body: [
        "The paper makes one positive claim and states one negative result, and both matter. The positive claim, in the abstract and introduction, is that a distance-3 surface code of 17 qubits was run for several consecutive cycles on Zuchongzhi 2.1 and that applying corrections lowered the logical error significantly, by about 20%. The authors present this as the first experimental demonstration of repeated surface-code error correction. The negative result is in the discussion: the logical error rate was still higher than the physical error rate.",
        "Read together, these say that the decoder was doing useful work on the check record, but that the encoded qubit was not yet better than leaving the information in one physical qubit. A surface code is worth its overhead only when both are true at once and the logical error keeps falling as the code grows. This paper established the first half on its hardware and was explicit that the second half was not reached.",
        "The specific statements the paper supports with numbers are listed below, each as the authors reported it.",
      ],
      bullets: [
        "Device: 17 qubits and 24 couplers chosen from the 66-qubit, 110-coupler Zuchongzhi 2.1 chip.",
        "Physical errors: 0.098% per single-qubit gate, 1.035% per CZ gate, 4.752% per readout, as averages over the patch.",
        "Cycle: 4.153 μs, of which 3.9 μs is measurement plus a 2.4 μs idle; no ancilla reset.",
        "Detection events: about 37% of checks fire per cycle on average.",
        "Correction: fitted logical error lower by 19% (|0_L⟩) and 21% (|−_L⟩) than without correction, decoded with minimum-weight perfect matching after the run.",
        "Post-selection: |0_L⟩ lifetime 64.4 μs against 35.9 μs for the best physical qubit, using the strictest discard rule.",
      ],
      after: [
        "On the timing of “first”: Krinner and colleagues at ETH Zurich posted their distance-3 experiment on arXiv on 7 December 2021 and the USTC preprint appeared on 27 December. The USTC paper names the ETH work in a note added as independent and similar. The fair summary is that two groups reached the same milestone within weeks of each other.",
      ],
    },
    {
      heading: "One 4.153 μs cycle on Zuchongzhi 2.1, counted fault by fault",
      body: [
        "A rotated distance-3 patch has 9 data qubits and 8 checks. Four checks sit in the interior and touch four data qubits each (weight 4); four sit on the edges and touch two (weight 2). Each data–check contact needs one CZ gate per cycle, so one cycle uses 4 × 4 + 4 × 2 = 24 CZ gates, which matches the 24 couplers the supplement lists for the experiment. Each cycle also measures all 8 check qubits once.",
        "Multiplying those counts by the authors’ average error rates gives a rough budget for one cycle. It treats faults as independent and ignores single-qubit gates, crosstalk and leakage, so it is an order-of-magnitude picture, not the authors’ error model. Even so it shows why a 17-qubit code at these error rates sits close to the edge of usefulness: in only about half of all cycles does no CZ or readout fault happen at all.",
      ],
      table: {
        caption: "Rough fault budget for one cycle. Counts follow from the d = 3 layout; error rates, times and T1 values are the authors’ averages from the paper and supplement; the last column was computed for this page (check.py, 30 December 2026) assuming independent faults.",
        headers: ["Part of the cycle", "Count per cycle", "Reported rate or time", "Computed for this page"],
        rows: [
          ["CZ gates", "24", "1.035% each, 32 ns", "0.248 expected faults; 77.9% chance of none"],
          ["Check-qubit readouts", "8", "4.752% each, 1.5 μs", "0.380 expected faults; 67.7% chance of none"],
          ["CZ and readout together", "32 operations", "as above", "52.8% chance that no CZ or readout fault occurs"],
          ["Measurement plus idle", "1 step", "3.9 μs of 4.153 μs", "93.9% of the cycle"],
          ["Decay of a data qubit in |1⟩ during that step, T1 = 23.5 μs", "9 data qubits wait", "supplement average T1", "1 − e^(−3.9/23.5) = 15.3%"],
          ["Same, best qubit T1 = 35.9 μs", "9 data qubits wait", "authors’ best T1", "10.3%"],
          ["Same step if it took 1.1 μs (ETH’s whole cycle), T1 = 23.5 μs", "hypothetical", "illustration", "4.6%"],
        ],
      },
      after: [
        "The supplement gives two device tables whose average T1 values are 23.5 μs and 28.4 μs, with echo T2 of 6.9 μs and 5.3 μs; the 23.5 μs figure is used above as the less favourable case. The last row is not a claim about the USTC chip; it shows how much of the idle damage comes from the length of the measurement step alone.",
        "The budget also explains the authors’ own diagnosis. With 3.9 μs of every 4.153 μs spent measuring or waiting, the data qubits are idle for most of the cycle, and the dynamical-decoupling pulses applied during the wait (six Y gates in the configuration the supplement chose) reduce dephasing but cannot stop energy relaxation.",
      ],
    },
    {
      heading: "Worked example: reading a check that is never reset",
      body: [
        "Most surface-code experiments reset each check qubit to |0⟩ after measuring it. Zuchongzhi 2.1’s circuit did not, and the paper replaces reset with arithmetic on the record: each stabilizer value is the XOR of this cycle’s measured bit with the previous cycle’s, and a detection event is a change in the stabilizer value from one cycle to the next. Tracing one Z-type check through six cycles shows what that does to three kinds of fault.",
        "Without reset, the check qubit keeps whatever state it was measured in, and each cycle’s CZ layer adds the current data parity on top. If the parity is 0 every cycle, the raw bits stay 0 0 0 0 0 0. Now inject one fault at a time, always around cycle 3.",
        "Case 1, a data error. An X error on one data qubit just before cycle 3 flips the true parity from 0 to 1 and it stays flipped. The check qubit now toggles every cycle, so the raw record is 0 0 1 0 1 0, which looks alarming. XOR-ing neighbours gives stabilizer values 0 0 1 1 1 1, a single step, and the only detection event is at cycle 3. The XOR has undone the toggling, exactly as a reset would.",
        "Case 2, a readout error. The check qubit is in the right state but the cycle-3 bit is misread. The raw record is 0 0 1 0 0 0. Because the wrong bit enters two XORs, stabilizer values are 0 0 1 1 0 0 and detection events appear at cycles 3 and 5, two cycles apart. With reset, the same misread would give detections at cycles 3 and 4.",
        "Case 3, the check qubit itself flips after it is measured in cycle 3, for example by decaying from |1⟩ to |0⟩ during the long idle. With reset this fault would be wiped out and leave no trace. Without reset it carries into cycle 4: the raw record is 0 0 0 1 1 1, stabilizer values 0 0 0 1 0 0, and detections at cycles 4 and 5.",
      ],
      table: {
        caption: "One Z check over six cycles, true parity 0 before the fault. Detection rounds for the no-reset scheme used in the paper and for a scheme with reset, as produced by trace.py and check.py (computed for this page, 30 December 2026). Fault types are illustrations, not measured events.",
        headers: ["Fault near cycle 3", "Raw bits, no reset", "Stabilizer values", "Detections, no reset", "Detections with reset"],
        rows: [
          ["X error on a data qubit before cycle 3", "0 0 1 0 1 0", "0 0 1 1 1 1", "cycle 3", "cycle 3"],
          ["Misread bit in cycle 3", "0 0 1 0 0 0", "0 0 1 1 0 0", "cycles 3 and 5", "cycles 3 and 4"],
          ["Check qubit flips after its cycle-3 readout", "0 0 0 1 1 1", "0 0 0 1 0 0", "cycles 4 and 5", "none (reset clears it)"],
        ],
      },
      code: {
        caption: "listing.py: one check without reset (a shortened version of trace.py). Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (the script uses only the standard library).",
        lines: [
          "def run(flip_data_at=None, readout_err_at=None, anc_flip_after=None, R=6):",
          "    a, s_true, rec = 0, 0, []",
          "    for t in range(1, R + 1):",
          "        if flip_data_at == t: s_true ^= 1          # data error before round t",
          "        a ^= s_true                                 # CZ layer adds parity",
          "        rec.append(a ^ (readout_err_at == t))       # reported bit",
          "        if anc_flip_after == t: a ^= 1              # ancilla flips after readout",
          "    stab = [rec[0]] + [rec[t] ^ rec[t - 1] for t in range(1, R)]",
          "    det = [stab[0]] + [stab[t] ^ stab[t - 1] for t in range(1, R)]",
          "    return rec, stab, [t + 1 for t, d in enumerate(det) if d]",
          "for kw in (dict(flip_data_at=3), dict(readout_err_at=3), dict(anc_flip_after=3)):",
          "    print(kw, run(**kw))",
        ],
      },
      after: [
        "Output, one line per case (raw bits, stabilizer values, detection cycles): {’flip_data_at’: 3} ([0, 0, 1, 0, 1, 0], [0, 0, 1, 1, 1, 1], [3]); {’readout_err_at’: 3} ([0, 0, 1, 0, 0, 0], [0, 0, 1, 1, 0, 0], [3, 5]); {’anc_flip_after’: 3} ([0, 0, 0, 1, 1, 1], [0, 0, 0, 1, 0, 0], [4, 5]).",
        "Two lessons follow. First, the XOR trick is enough for data errors, which is what the code exists to catch. Second, it changes the time pattern of measurement faults and adds a new fault type, a check qubit that flips between readouts, which reset would have erased. A decoder built for the usual reset pattern would pair the readout-error detections wrongly, so the matching graph has to allow pairs two cycles apart. The paper does not describe how its matching weights handled this, so we cannot say how well its decoder matched these patterns; the trace only shows why it matters.",
      ],
    },
    {
      heading: "From fidelity curves to an error per cycle and a lifetime",
      body: [
        "The paper reports its result as a fit, not a single count, and two formulas carry the whole comparison. The logical fidelity after k cycles is fitted to F(k) = ½(1 + (1 − 2ε_L)^(k − k₀)), where ε_L is the logical error per cycle and k₀ shifts the curve to absorb preparation and final readout. The lifetime is then T_L = τ/(2ε_L), with τ = 4.153 μs. For small ε_L, (1 − 2ε)^k ≈ e^(−2εk), so 2ε_L/τ is a decay rate and T_L its inverse.",
        "Apply the second formula to the two lifetimes the paper does state. The post-selected 64.4 μs gives ε_L = 4.153/(2 × 64.4) ≈ 3.22% per cycle. The best physical qubit’s 35.9 μs, converted the same way, corresponds to about 5.78% per cycle of the same length. The ratio of lifetimes is 1.79. These conversions were computed for this page; the paper gives the lifetimes, not these per-cycle equivalents.",
        "The 19% and 21% reductions are relative. Because the absolute ε_L values sit only as labels inside Figure 5, which could not be read from the text, the table below uses an illustrative uncorrected rate of 4% per cycle to show what a 19% or 21% reduction does to the curve. A 2025 review in National Science Review lists the USTC result as about 3% per cycle, which is the same order as these illustrations, but it does not say which decoding or post-selection scheme the entry refers to.",
      ],
      table: {
        caption: "Logical fidelity F(k) = ½(1 + (1 − 2ε)^k) with k₀ = 0, and T_L = τ/(2ε) with τ = 4.153 μs. The 4% starting rate is an illustration; the 19% and 21% reductions are the authors’ reported values. Computed for this page (check.py, 30 December 2026).",
        headers: ["ε per cycle", "Meaning", "F after 1 cycle", "F after 3", "F after 5", "T_L"],
        rows: [
          ["4.00%", "illustrative uncorrected rate", "0.9600", "0.8893", "0.8295", "51.9 μs"],
          ["3.24%", "19% lower, as for |0_L⟩", "0.9676", "0.9090", "0.8577", "64.1 μs"],
          ["3.16%", "21% lower, as for |−_L⟩", "0.9684", "0.9111", "0.8607", "65.7 μs"],
        ],
      },
      after: [
        "Two things stand out. After five cycles the corrected and uncorrected curves differ by under three points of fidelity (0.8577 against 0.8295 in the illustration), which is why the experiment needed hundreds of thousands of shots: with 480,000 shots the binomial spread of a fidelity near 0.85 is about 0.0005, computed for this page, small next to the gap. And a per-cycle error is not a per-time error. ETH’s 3% per cycle at 1.1 μs and a hypothetical 3% at USTC’s 4.153 μs correspond, by the same formula, to lifetimes of about 18 μs and 69 μs. Comparing experiments by error per cycle alone hides a factor of nearly four in cycle time.",
      ],
    },
    {
      heading: "Why 37% of the checks fired",
      body: [
        "A detection fraction of 37% is high. Each detection compares two readouts, so readout errors alone give a detection with probability 2p(1 − p) when each readout is wrong with probability p. With the authors’ 4.752% average, that is about 9.05%, computed for this page. Readout is not the main story.",
        "If the remaining causes are lumped into one independent flip with probability x, the combined detection rate satisfies 1 − 2 × 0.37 = (1 − 2 × 0.0905)(1 − 2x), which gives x ≈ 34%. That number is a bookkeeping illustration, not a measured error rate; real faults are correlated and a single fault can light up several checks. But it makes the authors’ point quantitative: most detections come from things that happen during the cycle, and the cycle is dominated by the 3.9 μs measurement step in which data qubits wait.",
        "The idle decay figures in the fault budget above, 10% to 15% per data qubit per cycle for a qubit in |1⟩ depending on which T1 is used, plus dephasing with echo T2 near 5 to 7 μs, are the right size to produce detection fractions in the tens of percent across weight-4 checks. The case-3 fault in the worked example adds to this: check qubits that decay during the idle produce detection pairs that a reset circuit would not.",
        "The paper also notes that the first and last rounds show fewer detections. The first round has no earlier stabilizer value to compare against, and the last measurement is not followed by the 2.4 μs idle, so it suffers less decay. Both effects are what one would expect if idling is the dominant error source.",
      ],
    },
    {
      heading: "Small surface codes of 2021 and 2022 next to each other",
      body: [
        "Four groups ran small surface codes on superconducting chips within about eighteen months. Their reported numbers are not directly comparable, because they differ in distance, cycle time, number of logical states and how leakage or post-selection was handled, but setting them side by side shows where the USTC result sits.",
      ],
      table: {
        caption: "Small superconducting surface-code experiments, as reported by their authors on the arXiv pages opened on 30 December 2026, plus one review’s tabulation. “Not in abstract” means the opened page does not give the number.",
        headers: ["Group and posting date", "Code", "Cycle time", "Reported logical result", "Source opened"],
        rows: [
          ["TU Delft, Marques et al., Feb 2021", "Distance 2, detection only", "Not in abstract", "Logical preparation, measurement and single-qubit gates; fault-tolerant variants outperform non-fault-tolerant ones", "arXiv 2102.13071 abstract"],
          ["ETH Zurich, Krinner et al., 7 Dec 2021", "Distance 3, 17 qubits", "1.1 μs", "3% per cycle after rejecting runs with detected leakage; four cardinal states", "arXiv 2112.03708 abstract"],
          ["USTC, Zhao et al., 27 Dec 2021", "Distance 3, 17 qubits", "4.153 μs", "Logical error 19% and 21% lower with correction; still above physical error", "arXiv 2112.13505 full text"],
          ["Google Quantum AI, Jul 2022", "Distance 3 ensemble and distance 5", "Not in abstract", "3.028% ± 0.023% (d = 3) and 2.914% ± 0.016% (d = 5) per cycle over 25 cycles", "arXiv 2207.06431 abstract"],
          ["Review tabulation, Jiang et al., 2025", "USTC and ETH distance-3 rows", "Not listed", "About 3% (USTC) and 3.20% ± 0.10% (ETH)", "National Science Review, Table 4"],
        ],
      },
      after: [
        "The USTC experiment ran a cycle nearly four times as long as ETH’s, and it reported its result as a relative improvement rather than an absolute logical error. Its distinctive features are the no-reset circuit and the four post-selection schemes, which give a clearer picture than the other papers of how much of the data has to be thrown away to make a 17-qubit logical qubit outlive its best physical qubit.",
        "The ratio for Google’s 2022 pair, 3.028/2.914 ≈ 1.04 computed for this page, is the error-suppression factor Λ for one step in distance. A value just above 1 means the larger code was barely better. No distance-3 experiment on its own can give Λ, which is the most important limitation of both the USTC and ETH papers.",
      ],
    },
    {
      heading: "From distance 3 to distance 7: what USTC and Google reported next",
      body: [
        "The figure of merit after 2022 became Λ, the factor by which logical error falls when the distance grows by two. Going from d = 3 to d = 7 is two such steps, so the total suppression is Λ². With Google’s reported Λ = 2.14 that is 4.58; with USTC’s reported Λ = 1.40 for Zuchongzhi 3.2 it is 1.96, both computed for this page. Both numbers say the codes were below threshold, since Λ > 1, but at different margins.",
      ],
      table: {
        caption: "Later superconducting surface-code results. Values are the authors’ reported figures from the pages listed; Λ² and the ratio columns are arithmetic for this page (30 December 2026). The Zuchongzhi 3.2 figures are as summarised by Quantum Computing Report, because the journal page did not open.",
        headers: ["Date", "Group and chip", "Distances", "Reported result", "Computed for this page", "Source"],
        rows: [
          ["Dec 2021 preprint", "USTC, Zuchongzhi 2.1", "3", "Correction lowers logical error by about 20%; still above physical", "Post-selected lifetime ≈ 3.2% per cycle", "arXiv 2112.13505"],
          ["Jul 2022 preprint", "Google Quantum AI", "3 and 5", "2.914% at d = 5 against 3.028% at d = 3", "Λ ≈ 1.04", "arXiv 2207.06431"],
          ["Aug 2024 preprint", "Google Quantum AI", "3, 5 and 7", "0.143% per cycle at d = 7, Λ = 2.14 ± 0.02, 2.4 × best physical lifetime, 1.1 μs cycle", "Λ² ≈ 4.58; about 22 times below the 2022 USTC post-selected rate", "arXiv 2408.13687"],
          ["Dec 2025 PRL", "USTC, Zuchongzhi 3.2, 107 qubits", "up to 7", "Λ = 1.40(6); leakage cut 72-fold to 6.4(5) × 10⁻⁴ after 40 cycles; 0.95% readout error in 300 ns", "Λ² ≈ 1.96", "Quantum Computing Report summary"],
          ["Jul 2026 preprint", "USTC, 107-qubit processor", "3 (patches)", "Lattice surgery, logical CNOT, Hadamard and phase gates, neural-network decoding without post-selection", "No error rates in abstract", "arXiv 2607.01473"],
        ],
      },
      after: [
        "Read across the rows, the USTC line changed exactly the two things the 2022 paper flagged. The 2025 work added fast unconditional reset of the check qubits and a leakage-reduction unit, both driven by microwave pulses, and its readout ran in a 300 ns window with 0.95% error, against 1.5 μs and 4.752% in 2022. Google’s 2024 experiment also ran a real-time decoder at distance 5 with 63 μs average latency, which answers the 2022 paper’s note that correction was done only in post-processing.",
        "These comparisons carry the usual caveats. Each figure is a team’s reported value on its own device; Λ depends on which distances were compared and on the decoder; and the USTC 2025 numbers come here from a news summary of the journal paper rather than from the paper itself.",
      ],
    },
    {
      heading: "What the paper is credited with, and what it did not show",
      body: [
        "Short descriptions of this paper sometimes stretch it. The items below separate what it showed from what is attributed to it.",
      ],
      bullets: [
        "Shown: repeated cycles of a 17-qubit distance-3 surface code on a superconducting chip, with both X and Z checks measured every cycle.",
        "Shown: decoding the full record with matching improved the logical fidelity by about a fifth compared with ignoring the checks, for one Z-basis and one X-basis state.",
        "Not shown: a logical qubit better than a physical one. The longer lifetime comes only from post-selection, which discards runs, and the authors say the logical error was still above the physical error.",
        "Not shown: below-threshold operation. With one distance there is no Λ.",
        "Not shown: real-time correction, logical gates, or protection of arbitrary states; only |0_L⟩ and |−_L⟩ were tested.",
        "Not shown: a measured leakage rate. The paper describes leakage as low without giving a number.",
        "Often misread: the 64.4 μs lifetime as break-even. It is a conditional figure on the surviving runs, and the retained fraction falls every cycle.",
      ],
    },
    {
      heading: "Questions the experiment left open",
      body: [
        "Some of the questions raised by the paper were answered within three years; others remain. How much did the missing reset cost? The worked example shows the mechanism, but the paper did not run a version with reset for comparison, so the size of the effect on this device is unknown. USTC’s 2025 work added reset together with several other changes, which again makes the separate contribution hard to isolate.",
        "How large were leakage and correlated errors on Zuchongzhi 2.1? Frunzio and Singh’s 2022 Viewpoint singled out leakage, which the surface code cannot correct by itself, and unwanted coupling between neighbouring qubits as the risks to scaling, and noted that post-selection is not a long-term fix. USTC’s 2025 work put leakage suppression at the centre of its design.",
        "What decoder weights were used? The paper names minimum-weight perfect matching and shows the detection-event correlation matrix, but it does not say how the matrix fed into the matching graph. Readers who want to reproduce the analysis would need the raw detection data and the weight choices.",
        "Finally, the broader question the Viewpoint posed in 2022, whether surface codes will be the route to fault-tolerant machines, is still open in late 2026. Below-threshold surface-code memories have now been reported by two superconducting teams, Google Quantum AI and USTC, but the qubit counts needed for useful computation remain far beyond what either has run.",
      ],
    },
  ],
  refs: [
    { title: "Realization of an Error-Correcting Surface Code with Superconducting Qubits (arXiv:2112.13505)", url: "https://arxiv.org/abs/2112.13505", publisher: "Y. Zhao, Y. Ye, H.-L. Huang et al., arXiv (2021, v2 2022)", note: "Opened 30 December 2026. Confirmed the exact title, the full list of 39 authors from Youwei Zhao to Jian-Wei Pan, submission on 27 December 2021 with v2 on 29 January 2022, the DOI 10.1103/PhysRevLett.129.030501, and the abstract’s description of a 17-qubit distance-3 code on Zuchongzhi 2.1 with corrections lowering the logical error." },
    { title: "Realization of an Error-Correcting Surface Code with Superconducting Qubits, full text v2", url: "https://arxiv.org/pdf/2112.13505v2", publisher: "arXiv full text (PDF), including supplement", note: "Opened 30 December 2026. Read the full text and supplement and checked the 66-qubit and 110-coupler chip, the 17 qubits and 24 couplers used, gate errors 0.098% and 1.035%, readout error 4.752%, the 3.9 μs measurement plus idle, the 4.153 μs cycle formula, the XOR replacement for reset, the 37% detection fraction, the fit F = ½(1 + (1 − 2ε_L)^(k − k₀)), T_L = τ/(2ε_L), the 19% and 21% reductions, the 64.4 μs and 35.9 μs lifetimes, 480,000 shots, the XEB values 0.021 and 0.028, the affiliations and the note citing the ETH work." },
    { title: "Error-Correcting Surface Codes (Physics 15, 103)", url: "https://physics.aps.org/articles/pdf/10.1103/Physics.15.103", publisher: "L. Frunzio and S. Singh, Physics, American Physical Society (2022)", note: "Opened 30 December 2026. Checked the date of 11 July 2022, that it discusses Zhao et al. (PRL 129, 030501) and Krinner et al. (Nature 605, 669) together, its description of the 20% error reduction for the USTC code, and its statements that neither experiment reached break-even and that leakage and post-selection limit scaling." },
    { title: "Realizing Repeated Quantum Error Correction in a Distance-Three Surface Code", url: "https://arxiv.org/abs/2112.03708", publisher: "S. Krinner, N. Lacroix, A. Remm et al. (ETH Zurich), arXiv (2021)", note: "Opened 30 December 2026. Checked the submission date of 7 December 2021, 17 qubits at distance 3, the 1.1 μs cycle, the 3% logical error per cycle when runs with detected leakage are rejected, four cardinal states, matching decoding in post-processing, and the DOI 10.1038/s41586-022-04566-8." },
    { title: "Suppressing quantum errors by scaling a surface code logical qubit", url: "https://arxiv.org/abs/2207.06431", publisher: "Google Quantum AI (R. Acharya, I. Aleiner et al.), arXiv (2022)", note: "Opened 30 December 2026. Checked the submission date of 13 July 2022, the distance-5 versus distance-3 comparison, the logical errors per cycle of 2.914% ± 0.016% and 3.028% ± 0.023% over 25 cycles, and the DOI 10.1038/s41586-022-05434-1." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI (R. Acharya et al.), arXiv (2024)", note: "Opened 30 December 2026. Checked the 101-qubit distance-7 memory, 0.143% ± 0.003% error per cycle, Λ = 2.14 ± 0.02, lifetime 2.4 ± 0.3 times the best physical qubit, the 1.1 μs cycle, real-time decoding at distance 5 with 63 μs average latency, and the DOI 10.1038/s41586-024-08449-y." },
    { title: "Quantum Computational Advantage via 60-Qubit 24-Cycle Random Circuit Sampling", url: "https://arxiv.org/abs/2109.03494", publisher: "Q. Zhu, S. Cao, F. Chen, M.-C. Chen et al. (USTC), arXiv (2021)", note: "Opened 30 December 2026. Checked that it introduces Zuchongzhi 2.1 as a 66-qubit two-dimensional array with tunable couplers, used for sampling on up to 60 qubits and 24 cycles, with an average readout fidelity of 97.74%." },
    { title: "Surface codes: Towards practical large-scale quantum computation", url: "https://arxiv.org/abs/1208.0928", publisher: "A. G. Fowler, M. Mariantoni, J. M. Martinis and A. N. Cleland, Physical Review A 86, 032324 (2012)", note: "Opened 30 December 2026. Checked the authors, the journal reference Phys. Rev. A 86, 032324 and DOI, and that the abstract describes estimates of the size and speed of a surface-code quantum computer." },
    { title: "Logical-qubit operations in an error-detecting surface code", url: "https://arxiv.org/abs/2102.13071", publisher: "J. F. Marques, B. M. Varbanov, M. S. Moreira et al. (TU Delft), arXiv (2021)", note: "Opened 30 December 2026. Checked the submission date of 25 February 2021, the distance-2 error-detecting surface code, the logical initialisation, measurement and single-qubit gate set, the statement that fault-tolerant variants outperform non-fault-tolerant ones, and the DOI 10.1038/s41567-021-01423-9." },
    { title: "USTC’s Zuchongzhi 3.2 Achieves Below-Threshold QEC Milestone", url: "https://quantumcomputingreport.com/ustcs-zuchongzhi-3-2-achieves-below-threshold-qec-milestone/", publisher: "Quantum Computing Report (29 December 2025)", note: "Opened 30 December 2026. Checked its summary of the Physical Review Letters paper of 22 December 2025 (DOI 10.1103/rqkg-dw31): 107-qubit Zuchongzhi 3.2, distance-7 surface code, Λ = 1.40(6), all-microwave leakage suppression with fast ancilla reset, leakage reduced 72-fold to 6.4(5) × 10⁻⁴ after 40 cycles, and 0.95% readout error in 300 ns. The journal page itself did not open." },
    { title: "Surface code logical operations on a superconducting quantum processor", url: "https://arxiv.org/abs/2607.01473", publisher: "W. Lin, S. Guo, Y. Ma, Z. Yi et al. (USTC), arXiv (2026)", note: "Opened 30 December 2026. Checked the submission date of 1 July 2026, the 107-qubit processor, distance-3 patches, the listed operations (merge and split, logical CNOT, Hadamard and phase gates), neural-network decoding without post-selection, and that the abstract gives no error rates." },
    { title: "Advancements in superconducting quantum computing", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12285583/", publisher: "Y.-Y. Jiang, C. Deng, H. Fan et al., National Science Review (2025), via PubMed Central", note: "Opened 30 December 2026. Checked Table 4 (recent surface-code experiments): USTC 2022 listed at about 3% logical error, ETH 2022 at 3.20% ± 0.10%, Google 2023 at 3.028% and 2.914%, and Google 2024 at 0.143% for distance 7; and its remark that logical error had fallen below physical in the 2024 Google work." },
  ],
};
