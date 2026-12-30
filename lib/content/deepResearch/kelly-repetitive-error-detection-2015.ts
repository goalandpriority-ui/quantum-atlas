import type { DeepProfile } from "../deepTypes";

export const kellyRepetitiveErrorDetection2015Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What the nine-qubit experiment measured, stated exactly",
      body: [
        "Headlines about this paper often say that Google “corrected quantum errors” in 2015. The measured statement is narrower and more useful. It has five parts, each taken from the arXiv full text of Kelly and colleagues, read for this page.",
      ],
      bullets: [
        "What was stored: one classical bit, as |0_L⟩ = |0…0⟩ or |1_L⟩ = |1…1⟩ on the data qubits, in a code with three data qubits (five qubits in all) or five data qubits (nine in all).",
        "What counts as failure: after k cycles of parity checks and a final readout of the data qubits, the decoder returns either the input or its bit-inverse; returning the inverse is a logical error.",
        "What it is compared with: one physical qubit left idle for the same time, scored by its chance of having decayed out of |1⟩, averaged over the five data qubits.",
        "How size enters: the authors define n-th order fault tolerance as surviving any combination of n faults, with n = 1 for five qubits and n = 2 for nine, and model the logical error as proportional to 1/Λ^(n+1).",
        "What is reported: after eight cycles, failure 2.7 times below the physical qubit for n = 1 and 8.5 times below for n = 2, hence Λ = 3.2, plus a GHZ test of whether superpositions survive the checks.",
      ],
      after: [
        "Read this way, the experiment is a test of a mechanism: repeated, non-destructive parity measurements plus a decoder that uses their whole history, run at two sizes. It tests the mechanism against one error type, bit flips, on purpose, because a line of qubits cannot host the checks that catch the other type.",
      ],
    },
    {
      heading: "The noise budget the decoder was given",
      body: [
        "Minimum-weight matching needs a weight for every way an error can show up, and the weights come from an error model. The supplement gives the starting model in its Table S1 and the measured per-qubit numbers in Table S3. The table below collects them with other device figures quoted in the paper. They are the authors’ reported values for this chip in 2014.",
        "A quick budget, computed for this page from the Table S1 rates, shows why the decoder matters. Each cycle of the nine-qubit code uses 8 CZ gates at 1% error each, so about 0.08 CZ faults per cycle, or one every 12.5 cycles, and 0.64 expected over an eight-cycle run. The four measure-qubit readouts at 1.5% each add 0.06 faults per cycle, 0.48 over eight cycles, and the final five data readouts at 3% add 0.15. A typical eight-cycle run therefore contains about one fault somewhere, and the decoder’s job is to decide where.",
      ],
      table: {
        caption: "Device and error-model figures reported by Kelly and colleagues (arXiv full text and supplement, read 30 December 2026)",
        headers: ["Quantity", "Reported value", "Where it appears"],
        rows: [
          ["CZ gate error in the decoding model", "1%", "Supplement, Table S1"],
          ["Single-qubit X gate error in the model", "0.1%", "Supplement, Table S1"],
          ["Idle error per 20 ns window", "0.05%", "Supplement, Table S1"],
          ["Initialisation error", "2.5%", "Supplement, Table S1"],
          ["Readout error, measure qubits / data qubits", "1.5% / 3% in the model; 0.4–1.3% / 1.5–6.7% measured per qubit", "Tables S1 and S3"],
          ["Two-qubit randomised benchmarking", "0.0191 error per two-qubit Clifford", "Supplement"],
          ["Average T1", "29 µs (most qubits 20–50 µs)", "Main text and supplement"],
          ["Ramsey 1/e time", "about 15 µs at the flux-insensitive point, 2–5 µs elsewhere", "Supplement"],
          ["CZ leakage to |2⟩", "about 1–2 × 10⁻³ per gate", "Quoted from the group’s earlier work"],
        ],
      },
      after: [
        "Two entries matter beyond their size. The data-qubit readout error, up to 6.7% on one qubit, enters only once per run, at the end, which is why the final parities computed from the data readout get their own class of edges. Leakage enters through no line of the two-level model at all, and the authors had to add a separate treatment for it in post-processing.",
      ],
    },
    {
      heading: "Worked example: detection events from a measure qubit that is never reset",
      body: [
        "The most unusual detail of the 2015 circuit is that the measure qubits are not reset between cycles. The paper explains that the readout is non-demolition, so a measure qubit keeps the value it was read in and needs initialising only once. Each cycle the parity circuit flips the measure qubit if its two data neighbours disagree. The reading m_t therefore accumulates: the parity is the change between readings, b_t = m_(t−1) ⊕ m_t, and a detection event is a change in parity, D_t = b_(t−1) ⊕ b_t, which the supplement simplifies to D_t = m_(t−2) ⊕ m_t, a reading that differs from the one two rounds earlier.",
        "Take the five-qubit code and watch measure qubit M1, which sits between data qubits D0 and D2, for six cycles, with two virtual zero readings before cycle 1 standing in for the known starting state. Trace four cases. With no fault, D0 and D2 agree, M1 is never flipped and reads 0, 0, 0, 0, 0, 0; every D_t is 0. If D0 flips just before cycle 3, the neighbours disagree from then on, so the parity circuit flips M1 every cycle and the readings become 0, 0, 1, 0, 1, 0, the alternating pattern the paper describes. Now D_3 = m_1 ⊕ m_3 = 0 ⊕ 1 = 1, D_4 = m_2 ⊕ m_4 = 0 ⊕ 0 = 0, D_5 = m_3 ⊕ m_5 = 1 ⊕ 1 = 0 and D_6 = 0. One detection event, at cycle 3, marks the moment of the flip; because D0 is at the end of the chain, only M1 sees it, while a flip of D2 would also light M3 at cycle 3.",
        "If instead the readout of M1 at cycle 3 is simply misassigned, with the qubit itself untouched, the record reads 0, 0, 1, 0, 0, 0. Then D_3 = 1, D_4 = 0, D_5 = m_3 ⊕ m_5 = 1 and D_6 = 0: two events, at cycles 3 and 5. If M1 itself flips during cycle 3 and keeps the flip, as an energy-relaxation or gate error would leave it, the record is 0, 0, 1, 1, 1, 1, giving events at cycles 3 and 4 and nothing after. The listing below reproduces all four cases.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (plain Python; saved with this page’s checks)",
        lines: [
          "def record(parities, misread=None, qubit_flip=None):",
          "    state, m = 0, []",
          "    for t, par in enumerate(parities, start=1):",
          "        state ^= par                      # parity map flips the measure qubit",
          "        if t == qubit_flip:",
          "            state ^= 1                    # measure qubit flips and keeps it",
          "        m.append(state ^ (t == misread))  # a misread changes the record only",
          "    full = [0, 0] + m",
          "    return m, [full[i] ^ full[i - 2] for i in range(2, len(full))]",
          "",
          "quiet = [0] * 6",
          "print(record(quiet))                       # ([0,0,0,0,0,0], [0,0,0,0,0,0])",
          "print(record([0, 0, 1, 1, 1, 1]))          # ([0,0,1,0,1,0], [0,0,1,0,0,0])",
          "print(record(quiet, misread=3))            # ([0,0,1,0,0,0], [0,0,1,0,1,0])",
          "print(record(quiet, qubit_flip=3))         # ([0,0,1,1,1,1], [0,0,1,1,0,0])",
        ],
      },
      after: [
        "The trace makes the paper’s central idea concrete. A data error leaves events on its neighbours at one time; a fault on the measure side leaves a pair on one measure qubit separated in time. The paper describes a parity-measurement error as producing a pair of detection events in consecutive rounds (its Fig. S4 example has t = 4 and 5), which is the pattern this trace gives for a fault that changes the measure qubit’s state. A misassignment that leaves the qubit untouched comes out, under the same rule, as a pair two rounds apart. This page has not checked how the supplement’s full model weights that second pattern; the arithmetic shows why an unreset design produces richer event patterns than one with reset, where every record starts fresh.",
      ],
    },
    {
      heading: "Four decoder refinements on the same nine-qubit data",
      body: [
        "Because the measurement records were stored, the authors could decode the same data several times with better models and see how much each refinement bought. Their supplement lists the nine-qubit, eight-cycle logical error at each stage; the right-hand column is the relative improvement of each step, computed for this page.",
      ],
      table: {
        caption: "Nine-qubit code after eight cycles: logical error by post-processing stage (Kelly and colleagues, supplement; step changes computed for this page)",
        headers: ["Decoding stage", "Logical error", "Change from previous stage"],
        rows: [
          ["Basic matching, uniform treatment", "3.35%", "—"],
          ["Adds data errors occurring inside a cycle", "3.29%", "−1.8%"],
          ["Edge weights from the measured error model", "2.897%", "−11.9%"],
          ["Handles leakage", "2.414%", "−16.7%"],
          ["Fine-tuned model, cross-validated worst case", "2.300%", "−4.7%"],
          ["Overall", "3.35% → 2.300%", "−31% (the authors say 30%)"],
        ],
      },
      after: [
        "The two largest gains come from honest weights and from leakage. Weighting edges by −ln p tells the matcher that a likely error explains a pair of events better than an unlikely one, and the weights came from the detection data via the method Fowler, Sank, Kelly, Barends and Martinis proposed in 2014, which turns the frequency of each class of detection pattern into linear constraints on gate error rates. Leakage handling helps because a leaked qubit produces streaks of events that a two-level model misreads as many separate flips.",
        "The lesson later experiments drew is that a logical error rate is a property of hardware plus decoder. The 2.7 and 8.5 headline factors already depend on these choices, and a fixed device can look 30% better or worse depending on the software that reads its records.",
      ],
    },
    {
      heading: "Counting the phase errors the code cannot see",
      body: [
        "The repetition code here measures Z_iZ_(i+1) parities. A phase flip Z on any data qubit commutes with every such check, so it produces no detection event. Acting on an encoded superposition α|0…0⟩ + β|1…1⟩, a single Z changes it to α|0…0⟩ − β|1…1⟩, which is exactly a logical phase flip. So the code does more than ignore phase errors: every data qubit is one more place where a phase error lands directly on the logical state.",
        "With n data qubits each suffering a phase flip with probability p per cycle, the logical phase is wrong when an odd number flipped, with probability (1 − (1 − 2p)^n) / 2. The table uses illustrative values of p, not the device’s; each entry was computed for this page and the n = 5, p = 1% entry was also checked by summing all 32 error patterns directly.",
      ],
      table: {
        caption: "Logical phase-flip probability per cycle for a bit-flip repetition code, n data qubits, per-qubit phase-flip probability p (illustration, computed for this page)",
        headers: ["p per qubit", "n = 1 (bare qubit)", "n = 3 (five-qubit code)", "n = 5 (nine-qubit code)"],
        rows: [
          ["0.5%", "0.50%", "1.49%", "2.45%"],
          ["1%", "1.00%", "2.94%", "4.80%"],
          ["2%", "2.00%", "5.76%", "9.23%"],
        ],
      },
      after: [
        "At p = 1% the nine-qubit code’s superposition is 4.8 times as exposed to dephasing as one bare qubit. The same holds for slow, continuous dephasing: the coherence between |0…0⟩ and |1…1⟩ is the product of each qubit’s coherence factor, so with each factor e^(−t/T2) it falls as e^(−nt/T2). After t = T2/10 that leaves 0.905 of the coherence for one qubit, 0.741 for three and 0.607 for five, computed for this page.",
        "This is why the GHZ test in the paper is a check of non-demolition, not of protection. Its fidelity fell from 82% to 78% over two cycles in runs with no detection events, and the authors attribute the loss of off-diagonal elements to relaxation and coherent processes that the code cannot correct. Protecting both bases needs a second set of checks of the X type, which on a line can only replace the first set; Chen and colleagues in 2021 ran the bit-flip and phase-flip versions as separate experiments for that reason, and the surface code puts both kinds of check on a 2D grid.",
      ],
    },
    {
      heading: "A toy model that lands near 2.7 and 8.5",
      body: [
        "To see what kind of noise produces suppression factors of this size, this page ran a small Monte Carlo simulation of a simpler model than the paper’s. Each cycle every data qubit flips with probability p, every parity record is misread with probability p, and the final data readout errs with probability p; measure qubits are treated as reset, so a misread gives a pair of events in consecutive rounds. Eight cycles are run, and an exact minimum-weight matching with uniform space-time weights decodes each run. A bare qubit under the same flips fails when it flipped an odd number of times, (1 − (1 − 2p)^8) / 2. Each entry used 100,000 runs; the script is saved with this page’s checks.",
      ],
      table: {
        caption: "Simulated failure after eight cycles, symmetric flip model, 100,000 runs per entry (simulation for this page, not the paper’s device)",
        headers: ["Flip probability p", "Bare qubit", "Five-qubit code", "Nine-qubit code", "Toy Λ (five / nine)"],
        rows: [
          ["1%", "7.46%", "0.86% (×8.7 better)", "0.055% (×136 better)", "15.6"],
          ["2%", "13.9%", "3.34% (×4.2)", "0.41% (×34)", "8.1"],
          ["4%", "24.3%", "10.9% (×2.2)", "3.12% (×7.8)", "3.5"],
        ],
      },
      after: [
        "The 4% row resembles the paper: factors of 2.2 and 7.8 against the reported 2.7 and 8.5, and a toy Λ of 3.5 against 3.2. That resemblance should not be read as a measurement of the chip. The paper’s errors are not symmetric flips: the bare qubit decays by relaxation, CZ gates spread errors to neighbours, readout errors differ by a factor of two between measure and data qubits, and leakage grows over time. What the toy model does show is the shape of the claim. Λ is large when every fault is rare and falls towards 1 as faults become common, so a Λ near 3 means the device was below the repetition-code threshold, but not far below it. The 9-qubit entry at p = 1% rests on 55 failures, so it carries a statistical uncertainty of roughly 14%.",
      ],
    },
    {
      heading: "Λ = 3.2 beside later repetition and surface codes",
      body: [
        "Kelly and colleagues’ Λ compares codes whose orders differ by one, which means their distances differ by two (three data qubits against five). Later Google papers keep that step: Λ is the factor gained when the distance grows by two. One difference matters when comparing. The 2015 Λ is a ratio of failure probabilities after eight cycles, while the later ones are ratios of logical error per cycle or per round, fitted over many rounds. The table lists each value with its source; the ratio for 2023 was computed for this page from the two reported error rates.",
      ],
      table: {
        caption: "Suppression factors reported in Google’s superconducting experiments, 2015–2024 (values as reported by each source)",
        headers: ["Year", "Experiment", "Code and size", "Reported suppression", "Source"],
        rows: [
          ["2015", "Kelly and colleagues", "Repetition, 5 and 9 qubits, 8 cycles, no reset", "Λ = 3.2 (failure after 8 cycles)", "Nature 519, 66"],
          ["2021", "McEwen and colleagues", "Bit-flip code on a 21-qubit chain, with and without multi-level reset", "Λ 1.98 without reset, 2.80 with reset", "arXiv 2102.06131"],
          ["2021", "Chen and colleagues", "Repetition, 5 to 21 qubits, 50 rounds", "Λ_X 3.18 ± 0.08, Λ_Z 2.99 ± 0.09; 8.7 × 10⁻³ to 6.7 × 10⁻⁵ per round", "arXiv 2102.06132"],
          ["2023", "Google Quantum AI", "Surface code, distance 3 against 5, 25 cycles", "3.028% vs 2.914% per cycle, ratio 1.04 (computed)", "arXiv 2207.06431"],
          ["2024", "Google Quantum AI", "Surface code up to distance 7, 101 qubits", "Λ = 2.14 ± 0.02; 0.143% per cycle at distance 7", "arXiv 2408.13687"],
        ],
      },
      after: [
        "Two things stand out. First, the repetition-code Λ stayed near 3 from 2015 to 2021, but in 2021 it held over 50 rounds with reset in every round, while in 2015 it was falling over eight; McEwen’s numbers suggest that removing leakage is much of the difference. Second, surface-code Λ values are smaller than repetition-code values at the same time, because a surface code has to fight both error types with checks that each touch four data qubits. A 2025 review by Jiang and colleagues in National Science Review tabulates the 2024 rates as 0.580%, 0.270% and 0.143% for distances 3, 5 and 7, step ratios of 2.15 and 1.89 computed for this page.",
        "Extrapolating the 2015 numbers is tempting and misleading. If Λ = 3.2 held, a 13-qubit chain would beat the idle qubit by about 27 times and a 17-qubit chain by about 87 times after eight cycles (computed for this page). The paper itself warns that Λ fell with cycle number and that two points cannot pin it down, and the 2023 and 2024 repetition-code floors set by rare high-energy and correlated events show that the simple power law does break eventually.",
      ],
    },
    {
      heading: "How the paper is misquoted, and which of its open questions were closed",
      body: [
        "The paper is short and its title is modest, but summaries of it often add claims it does not make. The list below sets common phrasings against what the text supports.",
      ],
      bullets: [
        "“The first quantum error correction”: no. The paper cites earlier codes in NMR, trapped ions and superconducting circuits, and does not use the word first. Its stated novelty is suppression that improves with system size over repeated cycles.",
        "“A protected qubit”: only for bit flips. The stored states were |0…0⟩ and |1…1⟩, and the authors say the code gives no phase protection.",
        "“Proof of operation below threshold”: the authors call it evidence. Λ comes from one ratio of two code sizes, and it drifted downwards over the eight cycles measured.",
        "“A logical qubit better than a physical one”: in a limited sense. The nine-qubit code kept a classical bit 8.5 times better than an idle qubit after eight cycles; it was not a full qubit compared with the best qubit on the chip.",
        "“Real-time error correction”: no. Records were decoded after the run, and no corrections were applied to the qubits during it.",
      ],
      after: [
        "The open questions the authors listed have mostly been answered by later work from the same lineage. Many-cycle behaviour: Chen and colleagues held Λ steady over 50 rounds once measure qubits were reset every round, and Google’s 2024 paper ran repetition codes to distance 29 with a floor from correlated errors about once an hour, roughly 3 × 10⁹ cycles at 1.1 µs each. Leakage: McEwen and colleagues’ multi-level reset raised Λ from 1.98 to 2.80. Two dimensions: Andersen and colleagues at ETH Zurich repeated error detection on a seven-qubit surface-code patch in 2020, and Google reported distance-5 and distance-7 surface codes in 2023 and 2024, with the distance-7 memory outliving its best physical qubit by a factor of 2.4.",
        "What has not been settled is the question the toy model above hints at: how far below threshold a large processor can be pushed, and whether rare correlated events from cosmic rays and other sources can be suppressed enough that Λ keeps paying off at the distances useful algorithms need. Those questions are open in 2026, and they are framed in the units this paper introduced.",
      ],
    },
  ],
  refs: [
    {
      title: "State preservation by repetitive error detection in a superconducting quantum circuit",
      url: "https://arxiv.org/abs/1411.7403",
      publisher: "arXiv (Kelly and colleagues), abstract page",
      note: "Opened 30 December 2026. Abstract page: title, 22 authors from J. Kelly to John M. Martinis, submitted 26 November 2014, single version, journal reference Nature 519, 66–69 (2015), DOI 10.1038/nature14270; abstract with the 2.7 and 8.5 factors after eight cycles and the GHZ check. Also opened the full text at arxiv.org/pdf/1411.7403, including the supplement: device layout, affiliations, Table S1 error model, Table S3 per-qubit figures, T1 of 29 µs, the n-th order definition and 1/Λ^(n+1), Λ = 3.2, the 3.35% to 2.300% decoding table, 90,000 runs per setting, the D_t = m_(t−2) ⊕ m_t rule, GHZ fidelities 82%, 78% and 59%, leakage figures and the eight-cycle electronics limit.",
    },
    {
      title: "State preservation by repetitive error detection in a superconducting quantum circuit (journal record)",
      url: "https://link.springer.com/article/10.1038/nature14270",
      publisher: "Nature (Springer Nature)",
      note: "Opened 30 December 2026. Checked the journal title, volume 519, pages 66–69, year 2015 and DOI 10.1038/nature14270; the publication date fields were empty on the page.",
    },
    {
      title: "Logic gates at the surface code threshold: Superconducting qubits poised for fault-tolerant quantum computing",
      url: "https://arxiv.org/abs/1402.4848",
      publisher: "arXiv (Barends and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked: submitted 19 February 2014, journal reference Nature 508, 500–503 (2014); five qubits in a linear array, 99.92% average single-qubit gate fidelity, two-qubit fidelity up to 99.4%, framed against a surface-code threshold of about 99% per step.",
    },
    {
      title: "Scalable extraction of error models from the output of error detection circuits",
      url: "https://arxiv.org/pdf/1405.1454",
      publisher: "arXiv (Fowler, Sank, Kelly, Barends and Martinis), full text",
      note: "Opened 30 December 2026. Full text. Checked the authors and affiliations (UC Santa Barbara and University of Melbourne) and the method: detection-pattern frequencies give linear constraints on gate error terms, developed mainly for the repetition code and extended to surface codes, aimed at superconducting qubits.",
    },
    {
      title: "Demonstration of a quantum error detection code using a square lattice of four superconducting qubits",
      url: "https://www.nature.com/articles/ncomms7979",
      publisher: "Nature Communications",
      note: "Opened 30 December 2026. Checked: Córcoles and colleagues (IBM), Nature Communications 6, article 6979 (2015); a 2 × 2 lattice of four transmons with two code and two syndrome qubits, a [[2,0,2]] code detecting bit-flip, phase-flip and combined errors with ZZ and XX checks.",
    },
    {
      title: "Detecting bit-flip errors in a logical qubit using stabilizer measurements",
      url: "https://arxiv.org/abs/1411.5542",
      publisher: "arXiv (Ristè and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked: Ristè, Poletto, Huang, Bruno, Vesterinen, Saira and DiCarlo, submitted 20 November 2014, DOI 10.1038/ncomms7983; two parity measurements via ancillas for a three-qubit bit-flip code on a five-qubit processor, with three-qubit entanglement generation and detection of coherent and incoherent bit flips.",
    },
    {
      title: "Exponential suppression of bit or phase flip errors with repetitive error correction",
      url: "https://arxiv.org/pdf/2102.06132",
      publisher: "arXiv (Chen, Satzinger and colleagues, Google Quantum AI), full text",
      note: "Opened 30 December 2026. Full text, read to about 100,000 characters. Checked: submitted 11 February 2021; repetition codes of 5 to 21 qubits (distance 3 to 11) over 50 rounds; Λ_X = 3.18 ± 0.08 and Λ_Z = 2.99 ± 0.09; logical error per round 8.7 × 10⁻³ at 5 qubits and 6.7 × 10⁻⁵ at 21; reset of measure qubits each round; correlated bursts in about 0.5% of data.",
    },
    {
      title: "Removing leakage-induced correlated errors in superconducting quantum error correction",
      url: "https://arxiv.org/pdf/2102.06131",
      publisher: "arXiv (McEwen and colleagues, Google), full text",
      note: "Opened 30 December 2026. Full text. Checked: a multi-level reset of about 250 ns returning |1⟩, |2⟩ or |3⟩ to the ground state with over 99% fidelity; bit-flip code on a 21-qubit chain; Λ settling at 1.98 without reset and 2.80 with it, within about 10 rounds rather than about 30.",
    },
    {
      title: "Repeated quantum error detection in a surface code",
      url: "https://www.nature.com/articles/s41567-020-0920-y",
      publisher: "Nature Physics",
      note: "Opened 30 December 2026. Checked: Andersen and colleagues, Nature Physics 16, 875–880 (2020); seven superconducting qubits (four data, three ancilla) running repeated stabilizer measurements of the smallest surface-code instance; 96.1% average logical initialisation fidelity; logical lifetime and coherence beyond any constituent qubit when no errors are detected.",
    },
    {
      title: "Suppressing quantum errors by scaling a surface code logical qubit",
      url: "https://arxiv.org/abs/2207.06431",
      publisher: "arXiv (Google Quantum AI), abstract page",
      note: "Opened 30 December 2026. Checked: submitted 13 July 2022, DOI 10.1038/s41586-022-05434-1; distance-5 logical error 2.914% ± 0.016% per cycle against 3.028% ± 0.023% for distance 3, over 25 cycles; distance-25 repetition code floor 1.7 × 10⁻⁶ per round from one high-energy event, 1.6 × 10⁻⁷ without it.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "arXiv (Google Quantum AI and collaborators), abstract page",
      note: "Opened 30 December 2026. Checked: submitted 24 August 2024; distance-7 code on 101 qubits at 0.143% ± 0.003% logical error per cycle; Λ = 2.14 ± 0.02; lifetime 2.4 ± 0.3 times the best physical qubit; 63 µs decoder latency at distance 5 with a 1.1 µs cycle; repetition codes to distance 29 limited by correlated events about once an hour.",
    },
    {
      title: "Advancements in superconducting quantum computing",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12285583/",
      publisher: "National Science Review, via PubMed Central (Jiang and colleagues, 2025)",
      note: "Opened 30 December 2026. Checked: review by Yao-Yao Jiang, Chunqing Deng, Heng Fan and colleagues, DOI 10.1093/nsr/nwaf246, published 17 June 2025; its error-correction section tabulates surface-code results, including Google’s 2023 rates of 3.028% and 2.914% and 2024 rates of 0.580%, 0.270% and 0.143% for distances 3, 5 and 7.",
    },
  ],
};
