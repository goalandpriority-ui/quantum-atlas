import type { DeepProfile } from "../deepTypes";

export const krinnerRepeatedQecDistanceThree2022Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Five claims, each with its fine print",
      body: [
        "The paper is short in the main text and long in the appendices, and almost every headline number carries a condition that is easy to drop when it is quoted. The list below states each claim the way the authors support it, with the condition attached. The values are the authors’ reported values from the arXiv full text opened for this page.",
      ],
      bullets: [
        "Repeated correction works on 17 transmons: the four cardinal logical states were kept over up to 16 cycles of 1.1 μs each. Fine print: correction was applied in post-processing, not fed back into the circuit.",
        "The logical error per cycle is about 3%: 0.032(1) from the Z basis and 0.029(1) from the X basis. Fine print: runs in which three-state readout flagged leakage were discarded, about 8% of the data per cycle.",
        "The logical qubit lives more than an order of magnitude longer than one cycle: T1,L = 16.4(8) μs and T2,L = 18.2(5) μs, against a 1.1 μs cycle. Fine print: this is shorter than the physical qubits’ own average coherence, so it is not break-even.",
        "A numerical model matches the experiment: about 2% per cycle simulated against about 3% measured. Fine print: the model leaves out microscopic two-level defects, which the authors blame for part of the gap, and it reproduces weight-four stabilizer errors of 4.4% where 8.2% was measured.",
        "Modest improvements may reach break-even between the logical error per cycle and the two-qubit gate error. Fine print: this is an argument from the simulation’s 1/x² scaling, stated as a possibility, not a result.",
      ],
      after: [
        "Nothing in the paper claims operation below the surface code threshold, a logical gate, or a test of how errors change with code size. Those came in other papers, discussed further down.",
      ],
    },
    {
      heading: "Inside one 1.1 μs cycle: gates, readout and the eight checks",
      body: [
        "Each of the eight auxiliary qubits measures one stabilizer. The four weight-four checks need four CZ gates each and the four weight-two checks, on the boundary, need two each, which gives 4 × 4 + 4 × 2 = 24 CZ gates per cycle. The authors pack them into eight time steps of three parallel gates. At the reported mean CZ duration of 98 ns, the eight steps alone take 8 × 98 = 784 ns, computed for this page; the rest of the 1.1 μs goes to single-qubit rotations and to readout, which is overlapped with gates rather than appended. The Z-type checks run in steps one to four, and their auxiliary qubits are read out, with 200 ns pulses inside a 400 ns integration window, while the X-type checks run in steps five to eight.",
        "The stabilizers are listed in the paper’s Table II together with the measured and simulated error of each. They are reproduced below in the paper’s own notation, where for instance Z2 is the auxiliary qubit that measures the product of Z on data qubits D4, D5, D7 and D8.",
      ],
      table: {
        caption: "The eight stabilizers of the distance-three code with their measured and simulated errors, as reported by Krinner and colleagues (Table II of arXiv:2112.03708). Averages recomputed for this page with NumPy.",
        headers: ["Check", "Data qubits", "Weight", "Measured error", "Simulated error"],
        rows: [
          ["Z1", "D1, D4", "2", "2.9%", "2.8%"],
          ["Z2", "D4, D5, D7, D8", "4", "8.4%", "5.0%"],
          ["Z3", "D2, D3, D5, D6", "4", "6.8%", "4.3%"],
          ["Z4", "D6, D9", "2", "2.5%", "2.0%"],
          ["X1", "D2, D3", "2", "5.7%", "6.7%"],
          ["X2", "D1, D2, D4, D5", "4", "5.9%", "3.9%"],
          ["X3", "D5, D6, D8, D9", "4", "11.8%", "4.4%"],
          ["X4", "D7, D8", "2", "4.5%", "2.6%"],
          ["Average", "", "2 and 4", "3.9% (w2), 8.2% (w4), 6.1% (all)", "3.5% (w2), 4.4% (w4), 4.0% (all)"],
        ],
      },
      after: [
        "Two patterns stand out. The weight-two checks are close to the model, while the weight-four checks average almost twice the simulated value, with X3 at 11.8% against 4.4%. A weight-four check involves more gates and more idle time, so it is more exposed to the effects the model omits. And the CZ gates themselves are uneven: the authors report a mean of 1.5% with a best pair at 0.6% and a worst at 5.4%, so one or two poor gates can dominate the errors of the checks they belong to. The paper also reports that coherence during a CZ gate is worse than at idle, with a mean T2* of 13.1 μs at the interaction frequency against 46.8 μs at the idle point, which it attributes mainly to high-frequency flux noise.",
      ],
    },
    {
      heading: "Worked example: three error stories told by the syndrome",
      body: [
        "The decoder never sees errors. It sees detection events: places where a stabilizer outcome differs from the same stabilizer one cycle earlier. Following three small stories through the Z-type checks shows what the matching decoder has to work with. The listing below, written for this page, takes the stabilizers exactly as printed in the paper’s Table II, checks that every X-type and Z-type check overlap on an even number of qubits, checks one valid choice of logical operators, Z_L = Z on D1, D2, D3 and X_L = X on D1, D4, D7, and prints which checks each single-qubit error flips. The logical operators are a choice made for this page; the paper’s own figure may draw an equivalent pair.",
      ],
      code: {
        caption: "Single-qubit error signatures of the paper’s distance-three layout. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (the listing itself uses only the standard library).",
        lines: [
          "Z = {\"Z1\": {1, 4}, \"Z2\": {4, 5, 7, 8}, \"Z3\": {2, 3, 5, 6}, \"Z4\": {6, 9}}",
          "X = {\"X1\": {2, 3}, \"X2\": {1, 2, 4, 5}, \"X3\": {5, 6, 8, 9}, \"X4\": {7, 8}}",
          "assert all(len(a & b) % 2 == 0 for a in Z.values() for b in X.values())",
          "ZL, XL = {1, 2, 3}, {1, 4, 7}   # one valid choice of logical operators",
          "assert all(len(ZL & s) % 2 == 0 for s in X.values())",
          "assert all(len(XL & s) % 2 == 0 for s in Z.values())",
          "assert len(ZL & XL) % 2 == 1",
          "for q in range(1, 10):",
          "    fx = [k for k, s in Z.items() if q in s]",
          "    fz = [k for k, s in X.items() if q in s]",
          "    print(f\"D{q}: X error flips {'+'.join(fx)}; Z error flips {'+'.join(fz)}\")",
          "# output:",
          "# D1: X error flips Z1; Z error flips X2",
          "# D2: X error flips Z3; Z error flips X1+X2",
          "# D3: X error flips Z3; Z error flips X1",
          "# D4: X error flips Z1+Z2; Z error flips X2",
          "# D5: X error flips Z2+Z3; Z error flips X2+X3",
          "# D6: X error flips Z3+Z4; Z error flips X3",
          "# D7: X error flips Z2; Z error flips X4",
          "# D8: X error flips Z2; Z error flips X3+X4",
          "# D9: X error flips Z4; Z error flips X3",
        ],
      },
      after: [
        "Story one, a bit flip in the middle. Suppose an X error hits D5 after the Z-type checks of cycle 2. Cycles 1 and 2 read Z2 and Z3 as unflipped; cycles 3 and 4 read both as flipped. Comparing each cycle with the one before gives detection events only at Z2 and Z3 in cycle 3, and none in cycle 4, because the flip persists. The matching decoder joins the two events with the one edge between them, which is D5, and records an X correction on D5 in software.",
        "Story two, a faulty measurement. Suppose instead that nothing happens to the data but Z2’s readout in cycle 3 is wrong. The syndrome reads unflipped, unflipped, flipped, unflipped. Now there are two detection events, both at Z2, in cycles 3 and 4. They are joined along the time direction, and no data correction is needed. This is why repeated rounds matter: a single round cannot tell story one’s data error from a lying auxiliary qubit, but two consecutive rounds can.",
        "Story three, a near miss and a failure. An X error on D7 flips only Z2, and so does an X error on D8. The decoder cannot tell which happened, and it does not need to: the two candidate corrections differ by X on D7 and D8, which is the stabilizer X4, so either choice leaves the logical state alone. Now take two X errors, on D1 and D4. D1 flips Z1 and D4 flips Z1 and Z2, so Z1 is flipped twice and the net syndrome is Z2 alone, the same as one error on D7. A minimum-weight decoder picks the single flip on D7, and the total, X on D1, D4 and D7, has no syndrome at all and anticommutes with Z_L. The check script confirms that this operator is not a product of X-type stabilizers, so the stored bit has been flipped. This is the distance-three promise and its limit in one picture: every single fault is fixable, and some pairs are not.",
      ],
    },
    {
      heading: "From lifetime to 3%: the arithmetic of a decaying logical qubit",
      body: [
        "The paper reports the decay of the decoded logical expectation values with the number of cycles and fits an exponential. If ⟨Z_L⟩ falls as exp(−n·t_c/T1,L), the probability that the decoded answer is wrong after n cycles is E_L(n) = [1 − exp(−n·t_c/T1,L)]/2, and the error for a single cycle is ε_L = [1 − exp(−t_c/T1,L)]/2. The authors also write the linear approximation t_c/(2T1,L).",
        "With t_c = 1.1 μs and T1,L = 16.4 μs, the exact form gives 0.0324 and the linear form 0.0335, computed for this page; the paper’s quoted 0.032(1) matches the exact form. For the X basis, T2,L = 18.2 μs gives 0.0293 exactly and 0.0302 linearly, against the paper’s 0.029(1). The same relation lets one express the lifetime in cycles: 16.4/1.1 ≈ 15 cycles.",
        "The table follows a logical qubit with ε_L = 0.032 through the cycle counts the experiment used. Because the decoded state relaxes towards a random guess, the error approaches 50%, not 100%. The error passes 25%, half-way to a random guess, after about 10.5 cycles, and by 16 cycles it is about 33%.",
      ],
      table: {
        caption: "Logical error after n cycles for ε_L = 0.032 per cycle, from E_L(n) = [1 − (1 − 2ε_L)ⁿ]/2, and the share of runs that survive leakage rejection at 92% per cycle. Computed for this page with Python; the inputs are the authors’ reported values.",
        headers: ["Cycles n", "Elapsed time", "Logical error E_L(n)", "Runs kept after rejection"],
        rows: [
          ["1", "1.1 μs", "3.2%", "92%"],
          ["2", "2.2 μs", "6.2%", "85%"],
          ["4", "4.4 μs", "11.6%", "72%"],
          ["8", "8.8 μs", "20.5%", "51%"],
          ["16", "17.6 μs", "32.6%", "26%"],
        ],
      },
      after: [
        "The same formula applied to a single physical qubit gives a useful yardstick. With the paper’s mean T2* of 37.5 μs, a bare qubit would lose (1 − exp(−1.1/37.5))/2 ≈ 1.4% per 1.1 μs, computed for this page; with the mean T1 of 32.5 μs the figure is about 1.7%. The logical qubit’s 2.9% to 3.2% is about twice that, which is the paper’s own statement in another form: its T2,L is about half the mean physical T2*, and its T1,L is about a quarter of 2T1 = 65 μs. This yardstick ignores that a real computation also needs gates, so it flatters the bare qubit, but it shows plainly that the experiment was not at break-even.",
      ],
    },
    {
      heading: "Counting faults: why a third of cycles contain a bad gate but only 3% fail",
      body: [
        "A useful way to see what the code is doing is to count how many things go wrong in a cycle. This rough estimate, made for this page, uses only the paper’s mean error rates and treats faults as independent, which they are not exactly; it is an illustration, not a model of the device.",
        "Each cycle has 24 CZ gates at a mean error of 1.5%. The chance that all 24 succeed is 0.985²⁴ ≈ 0.696, so about 30% of cycles contain at least one faulty CZ. Each cycle also reads out 8 auxiliary qubits at a mean two-state assignment error of 0.9%, and 1 − 0.991⁸ ≈ 7.0% of cycles contain at least one wrong readout. Adding the expected counts, λ = 24 × 0.015 + 8 × 0.009 = 0.432 faults per cycle from these two sources alone.",
        "If faults arrived as a Poisson process with that mean, a cycle would contain at least one fault with probability 1 − e^(−0.432) ≈ 35% and at least two with probability 1 − e^(−0.432)(1 + 0.432) ≈ 7.0%. A distance-three code corrects any single fault, so only the cycles with two or more are candidates for a logical error, and not every pair is fatal, as the third story in the worked example shows: some pairs are fixed, some are not. The measured 3% sits below that 7%, consistent with some double faults being harmless; the estimate is too crude to say what fraction.",
        "The estimate leaves out idling decoherence, single-qubit gates, leakage and correlated errors, and it treats a whole cycle in isolation, whereas the matching decoder looks across cycles. Its point is narrower: the code is converting a regime where something goes wrong in one cycle out of three into one where the logical answer goes wrong in about one cycle out of thirty. That conversion is the evidence that correction works, even though the starting fault rate is still too high for break-even.",
      ],
    },
    {
      heading: "The price of rejecting leaked runs, and why it cannot scale",
      body: [
        "Leakage takes a transmon out of its two working levels into a third state that stabilizer circuits are not built to handle. The authors detected it with three-state readout and threw the affected runs away, at reported rates of 0.0017 per data qubit and 0.0094 per auxiliary qubit per cycle, adding up to 8% of the data per cycle. Multiplying the per-qubit survival probabilities, (1 − 0.0017)⁹ × (1 − 0.0094)⁸ ≈ 0.913, computed for this page, which agrees roughly with the paper’s 92%.",
        "Suppose, as a thought experiment, that the same per-qubit rates held in larger rotated surface codes with d² data qubits and d² − 1 auxiliary qubits. The table shows what fraction of runs would survive. A memory experiment usually runs at least d cycles, and the 2022 Google comparison ran 25, so both columns are given.",
      ],
      table: {
        caption: "Runs that would survive leakage rejection if the per-qubit rejection rates reported by Krinner and colleagues (0.0017 data, 0.0094 auxiliary, per cycle) held in larger rotated surface codes. Illustration computed for this page; no such experiment was run.",
        headers: ["Distance d", "Physical qubits (2d² − 1)", "Kept per cycle", "Kept after d cycles", "Kept after 25 cycles"],
        rows: [
          ["3", "17", "91.3%", "76%", "10%"],
          ["5", "49", "76.4%", "26%", "0.12%"],
          ["7", "97", "58.5%", "2.3%", "1.5 × 10⁻⁶"],
          ["11", "241", "26.2%", "4.0 × 10⁻⁷", "2.9 × 10⁻¹⁵"],
          ["15", "449", "8.2%", "5.3 × 10⁻¹⁷", "7.5 × 10⁻²⁸"],
        ],
      },
      after: [
        "The collapse is exponential in both the number of qubits and the number of cycles, and a computation cannot choose which of its runs to keep. That is why the follow-up work removed leakage rather than rejecting it. Lacroix and colleagues at ETH reported in 2023 a flux-activated leakage reduction unit of about 50 ns that returns leaked population to the computational states, down to their measurement accuracy of 7 × 10⁻⁴, while adding an error of 2.5 × 10⁻³ in the computational subspace. In a weight-two stabilizer test over 50 cycles it cut auxiliary leakage from about 3.4 × 10⁻² to about 3.5 × 10⁻³. Google’s 2024 distance-seven memory did not post-select on leakage either; it used data-qubit leakage removal after every cycle.",
      ],
    },
    {
      heading: "Seventeen qubits in context: surface-code memories from 2019 to 2024",
      body: [
        "The table places the paper among the experiments whose own papers were opened for this page. It is a snapshot of those sources, with each group’s reported values; the figures are not all measured the same way, so the columns should be read as descriptions rather than as a ranking.",
      ],
      table: {
        caption: "Selected superconducting surface-code and colour-code memory experiments, with values as reported in the arXiv versions opened on 30 December 2026.",
        headers: ["Report (arXiv posting)", "Code and distance", "Qubits", "Cycle time", "Reported logical figure", "Leakage handling"],
        rows: [
          ["Andersen et al., ETH (Dec 2019)", "Surface code, d = 2 (detects, cannot correct)", "7", "not given in abstract", "96.1% average logical fidelity for prepared cardinal states", "Not stated in abstract"],
          ["Krinner et al., ETH (Dec 2021)", "Surface code, d = 3", "17", "1.1 μs", "0.032 (Z) and 0.029 (X) per cycle over up to 16 cycles", "Runs with detected leakage rejected, 8% per cycle"],
          ["Zhao et al., USTC (Dec 2021)", "Surface code, d = 3", "17 of 66 on Zuchongzhi 2.1", "4.153 μs", "About 20% lower logical error after correction, up to 11 cycles", "No leakage post-selection"],
          ["Google Quantum AI (Jul 2022)", "Surface code, d = 3 and 5", "17 and 49 of 72", "921 ns", "3.028% (d = 3) and 2.914% (d = 5) per cycle", "No leakage post-selection"],
          ["Google Quantum AI (Aug 2024)", "Surface code, d = 3, 5, 7", "101 of 105 at d = 7", "1.1 μs", "0.143% per cycle at d = 7; Λ = 2.14", "Data-qubit leakage removal each cycle"],
          ["Lacroix et al., Google Quantum AI (Dec 2024)", "Colour code, d = 3 and 5", "Not given in abstract", "Not given in abstract", "Error suppression Λ₃/₅ = 1.56 from d = 3 to 5", "Not stated in abstract"],
        ],
      },
      after: [
        "Two ratios, computed for this page, show the distance travelled in under three years. Google’s 2024 distance-seven error per cycle, 0.143%, is about 22 times smaller than this paper’s 3.2% in the Z basis. Its reported logical lifetime of 291 μs is about 18 times the 16.4 μs reported here, at the same 1.1 μs cycle time, which means 265 cycles instead of 15. Neither ratio isolates one cause: the later chip had better gates, a different design, leakage removal and much better decoders.",
        "The USTC and ETH experiments had the same code and qubit count but different trade-offs. USTC’s cycle was 4.153 μs, about 3.8 times longer, mostly because its measurement step took 3.9 μs including idling; ETH’s pipelined readout kept the cycle at 1.1 μs. USTC reported a relative improvement from applying corrections rather than an absolute per-cycle figure in its text, so the two cannot be compared on one number from the sources opened here.",
      ],
    },
    {
      heading: "Reading the 1/x² inset: break-even, threshold and what they mean",
      body: [
        "The inset of Fig. 4c is the paper’s forward-looking claim. The authors took their simulation, reduced the decoherence, gate and readout errors uniformly by a factor x of 2, 5 and 10, and found the simulated logical error per cycle falling approximately as 1/x². The reason is the code’s distance. With d = 3, any single fault is corrected, so the leading failure needs two faults, and if each fault rate shrinks by x, two-fault events shrink by about x². For a general distance d the same reasoning gives a leading power of (d + 1)/2.",
        "As an illustration made for this page, taking the simulated 2% at x = 1, the 1/x² rule would give 0.5% at x = 2, 0.08% at x = 5 and 0.02% at x = 10. Starting instead from the measured 3.2%, the logical error would equal the mean CZ error of 1.5% when x² = 3.2/1.5, that is x ≈ 1.46. This is the sense in which the authors say break-even with the two-qubit gate error “may be in reach”. The calculation assumes that the measured excess over the model would shrink in the same proportion, which the paper does not show.",
        "Break-even and threshold are different tests. Break-even compares a logical qubit with physical components: here, the authors pick the two-qubit gate error as the yardstick. The threshold is a statement about scaling: below it, larger codes give lower logical error. A single-distance experiment can approach break-even but cannot show it is below threshold, because that needs at least two distances on the same device. Among the experiments in the table above, the 2022 Google paper was the first to make that comparison, and the 2024 paper reported a suppression factor above two.",
      ],
    },
    {
      heading: "How the paper is misquoted, and what it left open",
      body: [
        "Short summaries of the paper tend to drop its conditions. The corrections below are each traceable to a sentence or table in the arXiv full text.",
      ],
      bullets: [
        "“ETH corrected errors in real time.” The corrections were computed after the experiment from stored syndromes. The paper lists real-time decoding and in-sequence feedback as next steps.",
        "“The logical qubit outlived its physical qubits.” It did not. The logical coherence time was about half the physical T2*. The ETH group’s earlier distance-two paper reported longer lifetimes only for runs in which no error was detected, a different, post-selected statement.",
        "“3% error with 17 qubits, full stop.” The 3% is after rejecting leaked runs; with rejection, about a quarter of runs survive 16 cycles.",
        "“First surface code error correction.” It was among the first full distance-three surface codes on superconducting qubits; USTC posted a similar 17-qubit result about three weeks later, and the authors themselves cite a trapped-ion distance-three colour code run in 2021.",
        "“The surface code threshold is 1%, and the experiment met it.” The 1% is a literature value the authors cite for circuit-level noise; the paper makes no threshold claim.",
      ],
      after: [
        "The open questions at the paper’s end were concrete: replace leakage rejection by leakage removal, add auxiliary reset, decode and correct in real time, reduce losses from defects, improve coherence at the CZ interaction frequencies, and run larger lattices. By late 2026, the sources opened for this page show progress on several: ETH’s leakage reduction unit (2023), ETH’s lattice surgery between two repetition codes split from one distance-three surface code (Besedin and colleagues, 2025), and Google’s real-time decoding and distance-seven memory (2024). Le Régent’s 2025 benchmarking review collects such code parameters across platforms and concludes that hardware gains have driven progress while scalable fault tolerance remains a challenge. Whether superconducting surface codes can be scaled to the sizes that useful algorithms need, with leakage and correlated errors under control, is not settled by any of these papers.",
      ],
    },
  ],
  refs: [
    {
      title: "Realizing repeated quantum error correction in a distance-three surface code (arXiv:2112.03708)",
      url: "https://arxiv.org/abs/2112.03708",
      publisher: "arXiv; S. Krinner, N. Lacroix, A. Remm and 13 others, ETH Zurich and partners, December 2021",
      note: "Opened 30 December 2026. Abstract page: confirmed title, all 16 authors, submission on 7 December 2021 (v1), DOI 10.1038/s41586-022-04566-8, and the abstract’s 17 qubits, 1.1 μs cycle, MWPM decoding in post-processing and about 3% per cycle with leakage rejection. Also opened the full text at arxiv.org/pdf/2112.03708 for the device layout, cycle structure, Table II stabilizer errors, gate, readout and coherence values, leakage rates, logical lifetimes, simulation and 1/x² inset, affiliations and reference list.",
    },
    {
      title: "Realizing repeated quantum error correction in a distance-three surface code (bibliographic record)",
      url: "https://ideas.repec.org/a/nat/nature/v605y2022i7911d10.1038_s41586-022-04566-8.html",
      publisher: "IDEAS/RePEc record of Nature",
      note: "Opened 30 December 2026. Checked the journal citation: Nature volume 605, issue 7911, pages 669–674, May 2022, and the DOI. The Nature article page itself did not load in this session.",
    },
    {
      title: "Error-Correcting Surface Codes Get Experimental Vetting",
      url: "https://physics.aps.org/articles/pdf/10.1103/Physics.15.103",
      publisher: "APS Physics 15, 103 (2022), Viewpoint by Luigi Frunzio and Shraddha Singh",
      note: "Opened 30 December 2026. Checked that the viewpoint discusses Krinner et al. (Nature 605, 669) and Zhao et al. (PRL 129, 030501), describes both as distance-three, 17-qubit surface codes, notes the ETH use of post-selection to remove leakage, and states that neither reached break-even.",
    },
    {
      title: "Repeated Quantum Error Detection in a Surface Code (arXiv:1912.09410)",
      url: "https://arxiv.org/abs/1912.09410v1",
      publisher: "arXiv; C. K. Andersen and colleagues, ETH Zurich, December 2019 (Nature Physics 2020)",
      note: "Opened 30 December 2026. Abstract page: checked the author list, the seven-qubit distance-two code with four data and three ancilla qubits, the 96.1% average logical fidelity for cardinal states, and that lifetime exceeded the constituent qubits only when no error was detected.",
    },
    {
      title: "Realization of an Error-Correcting Surface Code with Superconducting Qubits (arXiv:2112.13505)",
      url: "https://arxiv.org/abs/2112.13505",
      publisher: "arXiv; Y. Zhao and 38 others, USTC, December 2021 (Physical Review Letters 129, 030501)",
      note: "Opened 30 December 2026. Abstract page for the title, 39 authors, 27 December 2021 submission and the 17-qubit distance-three code on Zuchongzhi 2.1. Also opened the full text at arxiv.org/pdf/2112.13505 for the 4.153 μs cycle, up to 11 cycles, the 19% and 21% (about 20%) error reductions, MWPM decoding and the absence of leakage post-selection.",
    },
    {
      title: "Suppressing quantum errors by scaling a surface code logical qubit (arXiv:2207.06431)",
      url: "https://arxiv.org/pdf/2207.06431",
      publisher: "arXiv; Google Quantum AI, July 2022 (Nature 2023)",
      note: "Opened 30 December 2026. Full text: checked the 72-qubit Sycamore device, 921 ns cycle, 25 cycles, 3.028% ± 0.023% (distance three) and 2.914% ± 0.016% (distance five) per cycle with the tensor-network decoder, and the statement that runs were not post-selected on leakage.",
    },
    {
      title: "Quantum error correction below the surface code threshold (arXiv:2408.13687)",
      url: "https://arxiv.org/html/2408.13687v1",
      publisher: "arXiv; Google Quantum AI and Collaborators, August 2024",
      note: "Opened 30 December 2026. HTML full text: checked the 101-qubit distance-seven memory on a 105-qubit chip, 0.143% ± 0.003% per cycle, Λ = 2.14 ± 0.02, 1.1 μs cycle, 63 μs average real-time decoder latency at distance five, 291 μs logical lifetime and 2.4-fold gain over the best physical qubit, and data-qubit leakage removal after each cycle.",
    },
    {
      title: "Fast Flux-Activated Leakage Reduction for Superconducting Quantum Circuits (arXiv:2309.07060)",
      url: "https://arxiv.org/pdf/2309.07060",
      publisher: "arXiv; N. Lacroix, L. Hofele, A. Remm and colleagues, ETH Zurich and Sherbrooke, September 2023",
      note: "Opened 30 December 2026. Full text: checked the about 50 ns unit, leakage removed down to the measurement accuracy of 7 × 10⁻⁴, the 2.5 × 10⁻³ error in the computational subspace, the 50-cycle weight-two stabilizer test (auxiliary leakage from about 3.4 × 10⁻² to about 3.5 × 10⁻³), and the authors’ statement that leakage rejection does not suit large experiments.",
    },
    {
      title: "Realizing Lattice Surgery on Two Distance-Three Repetition Codes with Superconducting Qubits (arXiv:2501.04612)",
      url: "https://arxiv.org/abs/2501.04612",
      publisher: "arXiv; I. Besedin, M. Kerschbaum and colleagues with A. Wallraff, ETH Zurich, January 2025",
      note: "Opened 30 December 2026. Abstract page: checked the author list, the 8 January 2025 submission, the DOI 10.1038/s41567-025-03090-6, and that the two repetition-code qubits were made by splitting one distance-three surface-code qubit, with an improved decoded ZZ observable in a bit-flip-tolerant circuit.",
    },
    {
      title: "Scaling and logic in the color code on a superconducting quantum processor (arXiv:2412.14256)",
      url: "https://arxiv.org/html/2412.14256v1",
      publisher: "arXiv; N. Lacroix, A. Bourassa and Google Quantum AI collaborators, December 2024",
      note: "Opened 30 December 2026. HTML version: checked the first authors, ETH Zurich among the affiliations, and the abstract’s error suppression factor Λ₃/₅ = 1.56(4), transversal Clifford gate error of 0.0027(3) and lattice-surgery teleportation fidelities of 86.5% to 90.7%.",
    },
    {
      title: "Quantum Error Correction with Superconducting Circuits (doctoral thesis)",
      url: "https://www.research-collection.ethz.ch/items/505dbaae-6f61-45dc-97fe-e1035fb8f176",
      publisher: "ETH Zurich Research Collection, 2025",
      note: "Opened 30 December 2026. Checked the record: a 2025 ETH doctoral thesis with examiners Wallraff, Andersen and Müller whose abstract lists the 17-qubit distance-three code at 3% per cycle with leakage rejection, notes that the retained fraction falls exponentially with size, and describes a 50 ns leakage reduction unit and colour-code work.",
    },
    {
      title: "Awesome Quantum Computing Experiments: Benchmarking Experimental Progress Towards Fault-Tolerant Quantum Computation (arXiv:2507.03678)",
      url: "https://web3.arxiv.org/abs/2507.03678",
      publisher: "arXiv; François-Marie Le Régent, July 2025",
      note: "Opened 30 December 2026. Abstract page: checked that this is a 2025 review benchmarking physical-qubit metrics and experimental error-correcting codes across trapped ions, superconducting circuits, neutral atoms, NV centres and semiconductors, and its conclusion that hardware progress is substantial while scalable fault tolerance remains a challenge.",
    },
  ],
};
