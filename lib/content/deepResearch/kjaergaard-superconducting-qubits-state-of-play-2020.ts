import type { DeepProfile } from "../deepTypes";

export const kjaergaardSuperconductingQubitsStateOfPlay2020Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What the review claims, and on what evidence",
      body: [
        "A review makes a different kind of claim from an experiment. Kjaergaard and colleagues do not measure anything new; they assert that a set of published results, taken together, shows superconducting qubits to be a leading candidate both for near-term noisy processors and for later error-corrected machines. The evidence is the cited experiments, and the reader’s job is to check whether the selection is fair and whether the numbers were representative at the time.",
        "The introduction lists the milestones the authors count as decisive: the first controlled interaction between qubits with fidelity above 0.99 in a multi-qubit system, credited to Barends and colleagues in 2014; systems of about 10 to 20 qubits already demonstrated and 50 to 100 under development; a logical qubit whose lifetime exceeds that of its parts, credited to Ofek and colleagues; operations on single logical qubits and between two encoded qubits in bosonic systems; and the 53-qubit sampling claim. Read as a list, it is a fair summary of 2019. Read as a forecast, it leaves the hard step, many logical qubits working together, still ahead.",
        "This page took the review’s numbers from its arXiv full text (version 3, April 2020); later figures come from papers opened for this page and carry their own authors and years.",
      ],
    },
    {
      heading: "Table 1 read row by row",
      body: [
        "Table 1 is the part of the review most often reused. It lists the state-of-the-art two-qubit gates with their qubit layout, first demonstration, highest reported fidelity and gate time. The layout codes are T for a flux-tunable qubit, F for a fixed-frequency qubit, a bracketed (T) for a tunable coupling element between two qubits, 3D for qubits in a three-dimensional cavity and BEQ for bosonic encoded qubits. The rows below follow the order of the table as extracted from the arXiv full text; the extracted table is column-scrambled in places, so the pairing of a few entries is this page’s best reading rather than certain.",
      ],
      table: {
        caption: "Two-qubit gates in Table 1 of arXiv:1905.13641 (version 3), as reported by the review. Layout: T tunable, F fixed, (T) tunable coupler, 3D cavity qubits, BEQ bosonic encoded qubits. Values are the cited authors’ reported numbers; methods differ between rows.",
        headers: ["Gate", "Layout", "First shown", "Best fidelity (source)", "Gate time"],
        rows: [
          ["CZ, adiabatic", "T–T", "DiCarlo et al., 2009", "99.4% (Barends et al., 2014)", "40 ns"],
          ["CZ, adiabatic", "T–T", "DiCarlo et al., 2009", "99.7% (Kjaergaard et al., 2020)", "60 ns"],
          ["√iSWAP", "T–T", "Neeley et al., 2010", "90% (Dewes et al., 2014), tomography", "31 ns"],
          ["Cross-resonance", "F–F", "Chow et al., 2011", "99.1% (Sheldon et al., 2016)", "160 ns"],
          ["√bSWAP", "F–F", "Poletto et al., 2012", "86%, tomography", "800 ns"],
          ["Microwave-activated phase", "F–F", "Chow et al., 2013", "87.2%, tomography", "510 ns"],
          ["CZ, adiabatic", "T–(T)–T", "Chen et al., 2014", "99.0%", "30 ns"],
          ["Resonator-induced phase", "3D F", "Paik et al., 2016", "98.5%", "413 ns"],
          ["√iSWAP", "F–(T)–F", "McKay et al., 2016", "98.2%", "183 ns"],
          ["CZ", "T–F", "Caldwell et al., 2018", "99.2% (Hong et al., 2019)", "176 ns"],
          ["Logical CNOT", "BEQ–BEQ", "Rosenblum et al., 2018", "about 99%", "190 ns"],
          ["Teleported logical CNOT", "BEQ–BEQ", "Chou et al., 2018", "79%, tomography", "4.6 µs"],
        ],
      },
      after: [
        "Three patterns stand out. The fastest gates, 30 to 60 ns, all tune a qubit or coupler with flux, which is the first of the review’s three classes. Every gate between fixed-frequency qubits takes 160 ns or longer, because it is driven by microwaves through a weak always-on coupling. And the fidelities above 99% all come from randomized benchmarking, while the lowest values come from tomography, a point taken up two sections below.",
        "The 99.7% entry is the MIT group’s own: its source, reference 73 of the review, is Kjaergaard and colleagues’ 2020 preprint on programming a quantum computer with quantum instructions, whose abstract reports a 99.7% controlled-phase gate between two tunable transmons and an algorithm of depth above 70 with algorithmic fidelity above 90%.",
      ],
    },
    {
      heading: "Worked example: how much of a 99.7% CZ is decoherence?",
      body: [
        "A useful way to read any row of Table 1 is to ask how much of its error the qubits’ finite lifetimes alone would cause. If the coherence floor is close to the reported error, the gate is coherence-limited and better qubits are the cure. If the floor is far below, the error comes from control: miscalibrated pulses, leakage to the third level, or unwanted couplings. This example does the calculation for the 99.7% CZ in 60 ns, using the review’s transmon coherence range of 50 to 100 µs as illustrative inputs. The actual T1 and T2 of that device are in the cited experiment, not in the review.",
        "Step 1, one qubit. Model a qubit that sits idle for t = 60 ns with T1 = T2 = 50 µs. Energy relaxation is an amplitude-damping channel with decay probability γ = 1 − e^(−t/T1) = 1.20 × 10⁻³. The pure-dephasing rate is 1/T_φ = 1/T2 − 1/(2T1) = 1/(100 µs), so dephasing adds a phase-flip channel whose coherence factor is e^(−t/T_φ). Together they shrink the off-diagonal elements of the density matrix by e^(−t/T2) = 0.998801. The average gate fidelity of one such qubit is F₁ = (3 + e^(−t/T1) + 2e^(−t/T2))/6, so 1 − F₁ ≈ t/(6T1) + t/(3T2) = 6.0 × 10⁻⁴.",
        "Step 2, two qubits. Average gate fidelity does not simply add over qubits, but process fidelity multiplies. For one qubit (d = 2) the process infidelity is 3/2 times the average infidelity, 9.0 × 10⁻⁴; for two independent qubits it is about twice that, 1.80 × 10⁻³. Converting back with F_avg = (4F_pro + 1)/5 for d = 4 gives a two-qubit average infidelity of 0.8 × 1.80 × 10⁻³ = 1.44 × 10⁻³.",
        "Step 3, compare. The reported 99.7% means an error of 3.0 × 10⁻³. At T1 = T2 = 50 µs, decoherence explains 1.44 × 10⁻³, about 48% of it. At 100 µs the floor halves to 7.2 × 10⁻⁴, about 24%. Either way, more than half of the error, and possibly three quarters, came from something other than finite lifetimes, which is consistent with the review’s description of flux-tuned gates as fast but exposed to flux noise. The table below applies the same check to the other benchmarked rows of Table 1, and the short program after it builds the Kraus operators directly and gives the same numbers, which checks the approximations.",
      ],
      code: {
        caption: "Exact coherence-limited error of an idle two-qubit gate, built from amplitude-damping and dephasing Kraus operators. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: 60 ns gate, T1 = T2 = 50 us: two-qubit error 1.44e-03 / 60 ns gate, T1 = T2 = 100 us: two-qubit error 7.20e-04 / 40 ns gate, T1 = T2 = 50 us: two-qubit error 9.59e-04 / 160 ns gate, T1 = T2 = 100 us: two-qubit error 1.92e-03.",
        lines: [
          "import numpy as np",
          "def kraus(t, T1, T2):",
          "    g = 1 - np.exp(-t / T1)                     # amplitude damping",
          "    lam = 1 - np.exp(-t * (1 / T2 - 1 / (2 * T1)))  # pure dephasing",
          "    A = [np.array([[1, 0], [0, np.sqrt(1 - g)]]), np.array([[0, np.sqrt(g)], [0, 0]])]",
          "    P = [np.sqrt(1 - lam / 2) * np.eye(2), np.sqrt(lam / 2) * np.diag([1, -1])]",
          "    return [a @ p for a in A for p in P]",
          "def avg_fidelity(K, d):",
          "    Fpro = sum(abs(np.trace(k)) ** 2 for k in K) / d**2",
          "    return (d * Fpro + 1) / (d + 1)",
          "for t_ns, T_us in [(60, 50), (60, 100), (40, 50), (160, 100)]:",
          "    K1 = kraus(t_ns * 1e-9, T_us * 1e-6, T_us * 1e-6)",
          "    K2 = [np.kron(a, b) for a in K1 for b in K1]",
          "    err = 1 - avg_fidelity(K2, 4)",
          "    print(f\"{t_ns} ns gate, T1 = T2 = {T_us} us: two-qubit error {err:.2e}\")",
        ],
      },
      after: [
        "The coherence values in the table are illustrations taken from the review’s stated range, not the devices’ own numbers, so the shares are a way of reading Table 1, not a measurement. The pattern is still clear: the fast flux-tuned gates sat far above their coherence floor, so their errors were mostly control errors, while the slow resonator-induced phase gate spent a larger share of its error budget simply waiting.",
      ],
      table: {
        caption: "Coherence floor for Table 1 gates if both qubits had T1 = T2 = 50 µs or 100 µs (illustrative inputs from the review’s transmon range). Reported errors from Table 1; floors and shares computed for this page on 30 December 2026.",
        headers: ["Gate (source)", "Time", "Reported error", "Floor at 50 µs", "Floor at 100 µs", "Share explained at 100 µs"],
        rows: [
          ["CZ (Barends, 2014)", "40 ns", "6.0 × 10⁻³", "9.6 × 10⁻⁴", "4.8 × 10⁻⁴", "8%"],
          ["CZ (Kjaergaard, 2020)", "60 ns", "3.0 × 10⁻³", "1.44 × 10⁻³", "7.2 × 10⁻⁴", "24%"],
          ["CZ via coupler (Chen, 2014)", "30 ns", "1.0 × 10⁻²", "7.2 × 10⁻⁴", "3.6 × 10⁻⁴", "4%"],
          ["Cross-resonance (Sheldon, 2016)", "160 ns", "9.0 × 10⁻³", "3.83 × 10⁻³", "1.92 × 10⁻³", "21%"],
          ["CZ T–F (Hong, 2019)", "176 ns", "8.0 × 10⁻³", "4.21 × 10⁻³", "2.11 × 10⁻³", "26%"],
          ["√iSWAP F–(T)–F (McKay, 2016)", "183 ns", "1.8 × 10⁻²", "4.38 × 10⁻³", "2.19 × 10⁻³", "12%"],
          ["Resonator-induced phase (Paik, 2016)", "413 ns", "1.5 × 10⁻²", "9.84 × 10⁻³", "4.94 × 10⁻³", "33%"],
        ],
      },
    },
    {
      heading: "Two kinds of fidelity in one table",
      body: [
        "The table’s footnote marks each fidelity as coming either from interleaved randomized benchmarking or from process tomography. In the extracted text, the 90%, 86%, 87.2% and 79% entries carry the tomography mark and the entries at 98% and above carry the benchmarking mark. The difference is more than a label.",
        "Interleaved randomized benchmarking inserts the gate between random Clifford gates and compares the decay of the sequence fidelity with and without it. It reports an average gate fidelity and is largely blind to errors in preparing and measuring the state. Process tomography reconstructs the whole quantum operation from many prepared inputs and measured outputs; it usually reports a process fidelity, and preparation and readout errors land inside the number. For a gate on d-dimensional systems, the two are related by F_avg = (d·F_pro + 1)/(d + 1), and for two qubits d = 4.",
        "If the tomography entries are process fidelities, as tomography usually gives, their average-fidelity equivalents are higher: 90% becomes 92.0%, 86% becomes 88.8%, 87.2% becomes 89.76% and 79% becomes 83.2% (computed for this page). The gap to the 99% gates narrows a little but does not close, so the ranking in Table 1 survives. What does not survive is a direct subtraction of one row from another, such as saying one gate had ten times the error of another, when the two were measured differently and on different devices with different readout.",
      ],
    },
    {
      heading: "The two tracks of Figure 1, counted in gates",
      body: [
        "Figure 1 draws two parallel paths. The fault-tolerant path runs from physical qubits to logical qubits, single-logical-qubit operations, algorithms on several logical qubits and finally general fault-tolerant computation. The NISQ path lists tailored algorithms and simulations, noise mitigation, better connectivity, better native gates and fast feedback. The point of drawing them side by side is that the same hardware improvements serve both, but the NISQ path has to live within a fixed error budget per circuit.",
        "That budget is easy to compute. If each two-qubit gate fails with probability 1 − F and failures are independent, a circuit with N such gates runs without any gate error with probability F^N, and the number of gates at which that drops to one half is N = ln 0.5 / ln F. The table uses fidelities from Table 1 and from later papers; it ignores single-qubit gates, readout and crosstalk, so it is an upper bound on what a circuit could tolerate.",
      ],
      table: {
        caption: "Probability that a circuit of N two-qubit gates has no gate error, assuming independent errors at the stated fidelity. Fidelities as reported by the named sources; probabilities computed for this page on 30 December 2026.",
        headers: ["Two-qubit fidelity (source)", "Gates until 50% error-free", "P(no error), 100 gates", "P(no error), 1,000 gates"],
        rows: [
          ["99.4% (Barends et al., 2014)", "115", "0.548", "0.0024"],
          ["99.7% (Kjaergaard et al., 2020)", "231", "0.740", "0.050"],
          ["99.76% (Sung et al., 2021)", "288", "0.786", "0.090"],
          ["99.9% (round figure)", "693", "0.905", "0.368"],
          ["99.922% (Ding et al., 2023, mean)", "888", "0.925", "0.458"],
        ],
      },
      after: [
        "At the 2020 best value, a circuit of a few hundred two-qubit gates is already more likely than not to contain an error. The review notes, for example, that digital quantum simulations of the time were limited to about five Trotter steps by gate errors. Improving fidelity from 99.7% to 99.922% roughly quadruples the affordable depth, which is a real gain but not a change of kind; that is the argument for the other track.",
      ],
    },
    {
      heading: "Section 4 against the error-correction experiments that followed",
      body: [
        "Figure 4 of the review draws a 40 × 20 grid of data qubits, 800 in all, and shades onto it the experiments of the time: three-qubit and longer repetition codes, two- and four-qubit parity checks and the planned 17-qubit surface code. The drawing makes the gap obvious. Every experiment covered a few sites of the grid, and none ran a full logical qubit with repeated correction in both bases.",
        "The review describes those experiments in order. Reed and colleagues ran a three-qubit repetition code with a Toffoli gate. Kelly and colleagues ran five- and nine-qubit repetition codes with matching decoding, the nine-qubit code doing better than the five-qubit one. Andersen and colleagues and Bultink and colleagues stabilised Bell states with repeated parity checks, at about 0.74 fidelity over 12 cycles and about 0.8 over 26 rounds lasting about 20 µs. Takita and colleagues measured weight-four parities at 0.774 for ZZZZ and 0.795 for XXXX. The surface-17 layout, nine data and eight parity qubits, was under study.",
      ],
      table: {
        caption: "Error-correction results on superconducting qubits before and after the review. Pre-2020 rows as described in the review; later rows from the papers opened for this page. Metrics differ between rows, so this is a timeline, not a ranking.",
        headers: ["Year", "Group", "Experiment", "Reported result", "Source"],
        rows: [
          ["2014", "Barends et al.", "Five-qubit gate set", "Single-qubit 99.92%, CZ up to 99.4%, at the surface-code threshold of about 99%", "arXiv:1402.4848"],
          ["Before 2019 (in the review)", "Kelly et al.", "Nine-qubit repetition code", "Nine-qubit code better than five-qubit; largest repetition code in the review", "Review, ref. 14"],
          ["Before 2020 (in the review)", "Andersen et al.; Bultink et al.", "Bell-state stabilisation", "About 0.74 over 12 cycles; about 0.8 over 26 rounds", "Review, refs 195–196"],
          ["Before 2019 (in the review)", "Takita et al.", "Weight-four parity checks", "0.774 (ZZZZ), 0.795 (XXXX)", "Review, ref. 197"],
          ["2022", "Krinner et al. (last author Wallraff)", "Distance-3 surface code, 17 qubits", "About 3% logical error per 1.1 µs cycle", "arXiv:2112.03708"],
          ["2024", "Google Quantum AI", "Distance-7 surface code, 101 qubits", "0.143% per cycle; Λ = 2.14; 2.4 times the best physical qubit", "arXiv:2408.13687"],
        ],
      },
      after: [
        "The jump from the review’s row of parity checks to the 2024 result took about five years. Google Quantum AI’s abstract also reports a real-time decoder with 63 µs average latency at distance 5 over up to a million cycles of 1.1 µs, and repetition codes to distance 29 limited by rare correlated errors about once an hour. The first point matches an item on the review’s list of what scaling would need: decoding on the fly.",
      ],
    },
    {
      heading: "The review’s numbers beside later records",
      body: [
        "Most of the review’s figures can be paired with a later published value. The table lists, for each quantity, what the review gave and the best value this page found in a paper opened on 30 December 2026. Later values are single-device records reported by their authors; a full chip’s median is usually worse.",
      ],
      table: {
        caption: "Review values (2019–2020) beside later reported records. All later values are the named authors’ reported numbers, checked on their arXiv abstract pages on 30 December 2026; ratios computed for this page.",
        headers: ["Quantity", "Review (2019–2020)", "Later record (year, source)", "Change"],
        rows: [
          ["Transmon T1", "About 50–100 µs", "Up to 1.68 ms (2025, Bland et al.)", "16.8 times the 100 µs top of the range"],
          ["Transmon lifetime and coherence", "About 50–100 µs", "Above 0.3 ms, 17 devices (2021, Place et al.)", "About 3 times"],
          ["Fluxonium coherence", "Above 100 µs", "T₂* = 1.48 ± 0.13 ms (2021, Somoroff et al.)", "About 15 times"],
          ["Single-qubit gate error", "Routinely below 1%; 99.92% shown in 2014", "7.42 × 10⁻⁵ (2023, Li et al.)", "About 11 times lower than 8 × 10⁻⁴"],
          ["Transmon CZ fidelity", "99.7% (2020)", "99.76 ± 0.07% (2021, Sung et al.)", "Error 3.0 → 2.4 × 10⁻³"],
          ["iSWAP-type fidelity", "98.2% (McKay, 2016)", "99.87 ± 0.23% (2021, Sung et al.)", "Error 1.8 × 10⁻² → 1.3 × 10⁻³"],
          ["Fluxonium CZ", "Not in Table 1", "99.922 ± 0.009% mean (2023, Ding et al.)", "New entry"],
          ["Logical qubit, surface code", "Parity checks only", "Distance 7, 0.143% per cycle (2024, Google Quantum AI)", "First below-threshold scaling"],
        ],
      },
      after: [
        "One way to read the coherence row is as a growth rate. Going from 100 µs in 2019 to 1.68 ms in 2025 is a factor of 16.8, or 4.07 doublings in about six years, a doubling time of about 1.5 years (computed for this page). That compares a range quoted in a review with a single best device, so it overstates the growth of typical qubits; it is an illustration of how quickly the review’s range became out of date, not a law.",
        "A second way is gates per lifetime. A 60 ns gate on a qubit with T1 = 100 µs fits about 1,667 gate times into one lifetime; the same gate on a 1.68 ms qubit would fit about 28,000. Bland and colleagues report a single-qubit gate fidelity of 99.994% on their device, an error of 6 × 10⁻⁵, about thirteen times below the 99.92% that Barends and colleagues reported in 2014.",
      ],
    },
    {
      heading: "The 1,000-qubit remark, with numbers",
      body: [
        "In Section 5.3 the authors write that current techniques might plausibly reach about 1,000 qubits, and that beyond that control and readout electronics would have to sit inside the dilution refrigerator and decoders would have to run on the fly. The remark is about wiring, heat and classical processing, not about physics, and it is one of the review’s most concrete predictions.",
        "A rough calculation shows why 1,000 qubits is not much for error correction. Take Google Quantum AI’s 2024 result as a starting point: 0.143% logical error per cycle at distance 7 and a suppression factor Λ = 2.14 for each increase of distance by two. If Λ stayed constant, distance 7 + 2k would give 0.143% / 2.14^k. Reaching 10⁻⁶ per cycle needs 2.14^k ≥ 1,430, so k ≥ ln 1,430 / ln 2.14 = 9.55, that is k = 10 and distance 27. A rotated surface code of distance d uses d² data qubits and d² − 1 measure qubits, 2d² − 1 in all, which is 1,457 at distance 27. Google’s distance-7 chip used 101 qubits against the formula’s 97.",
      ],
      table: {
        caption: "Illustrative extrapolation from Google Quantum AI’s reported distance-7 error (0.143% per cycle) and Λ = 2.14 (arXiv:2408.13687), assuming Λ stays constant, which no experiment has tested this far. Qubit counts 2d² − 1. Computed for this page on 30 December 2026.",
        headers: ["Distance", "Projected logical error per cycle", "Qubits (2d² − 1)"],
        rows: [
          ["7 (measured)", "1.43 × 10⁻³", "97 (chip used 101)"],
          ["11", "3.12 × 10⁻⁴", "241"],
          ["15", "6.82 × 10⁻⁵", "449"],
          ["19", "1.49 × 10⁻⁵", "721"],
          ["23", "3.25 × 10⁻⁶", "1,057"],
          ["27", "7.10 × 10⁻⁷", "1,457"],
        ],
      },
      after: [
        "So a single logical qubit at a modest target error already passes the review’s 1,000-qubit horizon. A machine with hundreds of logical qubits would need hundreds of thousands of physical ones, which is why the review’s two named needs, cryogenic electronics and fast decoding, have become engineering programmes in their own right. A better Λ shrinks the numbers sharply: the review’s quoted surface-code threshold of about 1% suggests, as a rough rule, Λ ≈ p_th/p, so physical errors of 0.3% would give Λ ≈ 3.3 and 0.1% would give Λ ≈ 10 (illustrations).",
      ],
    },
    {
      heading: "What the review is often taken to say",
      body: [
        "Because it is widely cited as a summary, the review is often credited with claims it does not make. Three are common.",
      ],
      bullets: [
        "That Table 1 ranks gate schemes. It lists best reported values from different devices and different measurement methods; it does not say one scheme is better in general, and the review describes trade-offs between speed and noise sensitivity instead.",
        "That the review endorses quantum supremacy as settled. It reports Google’s 53-qubit result and Google’s own estimate of three to nine orders of magnitude, attributed to Google, and then moves on; it does not assess the classical side.",
        "That fault tolerance was close. The review’s own Figure 4 shows how small the experiments were, and its stated next step, several logical qubits that outperform their parts, had not been taken.",
      ],
    },
    {
      heading: "Open questions the review named, and their status in late 2026",
      body: [
        "Section 5.3 lists the challenges the authors expected for medium-scale devices. Several have moved a long way; none has been closed for machines of thousands of qubits. The status notes below draw only on the later papers opened for this page.",
      ],
      bullets: [
        "Several fault-tolerant logical qubits that beat their parts: one surface-code memory below threshold was reported by Google Quantum AI in 2024; logical operations between such qubits at that quality are a separate step this page did not find in the sources it opened.",
        "Coherence at medium scale: single-device lifetimes above 1 ms (Bland and colleagues, 2025); keeping such values across a large chip is a fabrication-yield question the review raised.",
        "Gate fidelity: two-qubit gates at 99.9% on test devices (Ding and colleagues, 2023); the review’s concern was holding such values with all qubits running.",
        "Decoding on the fly: a real-time decoder with 63 µs average latency at distance 5 (Google Quantum AI, 2024).",
        "Correlated errors: rare correlated bursts about once an hour limited Google’s distance-29 repetition codes, an error type that was not among the Section 5.3 challenges as this page read them.",
      ],
    },
  ],
  refs: [
    { title: "Superconducting Qubits: Current State of Play (arXiv:1905.13641)", url: "https://arxiv.org/abs/1905.13641", publisher: "arXiv (Morten Kjaergaard, Mollie E. Schwartz, Jochen Braumüller, Philip Krantz, Joel I-Jan Wang, Simon Gustavsson, William D. Oliver), version 3 of 21 April 2020", note: "Opened 30 December 2026. Abstract page: title, seven authors, versions of 31 May 2019, 26 July 2019 and 21 April 2020, journal reference Annual Review of Condensed Matter Physics 11, 369–395 (2020), DOI 10.1146/annurev-conmatphys-031119-050605, 28 pages and 4 figures. Also opened the full text at arxiv.org/pdf/1905.13641 and read Sections 1 to 5: affiliations, keywords, transmon parameters and coherence ranges, Table 1 of two-qubit gates with its markers, Sycamore description, NISQ demonstrations, annealing, Section 4 error-correction experiments and Figure 4, and the 1,000-qubit remark in Section 5.3. The extracted Table 1 is column-scrambled in places." },
    { title: "Logic gates at the surface code threshold: Superconducting qubits poised for fault-tolerant quantum computing", url: "https://arxiv.org/abs/1402.4848", publisher: "arXiv (R. Barends, J. Kelly, A. Megrant and 19 others, ending with John M. Martinis), submitted 19 February 2014", note: "Opened 30 December 2026. Abstract page: five-qubit linear array, average single-qubit gate fidelity 99.92%, two-qubit gate fidelity up to 99.4%, threshold of about 99% per step, five-qubit GHZ state; Nature 508, 500–503 (2014), DOI 10.1038/nature13171." },
    { title: "Programming a quantum computer with quantum instructions", url: "https://arxiv.org/abs/2001.08838", publisher: "arXiv (Morten Kjaergaard, Mollie E. Schwartz, Ami Greene and 20 others, ending with William D. Oliver), submitted 23 January 2020", note: "Opened 30 December 2026. Abstract page: the source of the 99.7% entry in Table 1 (review reference 73); controlled-phase gate at 99.7% between two tunable transmons, algorithm depth above 70 with algorithmic fidelity above 90%. The abstract gives no gate time; the 60 ns figure is from the review’s table." },
    { title: "Realization of high-fidelity CZ and ZZ-free iSWAP gates with a tunable coupler", url: "https://arxiv.org/abs/2011.01261", publisher: "arXiv (Youngkyu Sung, Leon Ding, Jochen Braumüller and 14 others, ending with William D. Oliver), submitted 2 November 2020", note: "Opened 30 December 2026. Abstract page: CZ interaction fidelity 99.76 ± 0.07% and ZZ-free iSWAP 99.87 ± 0.23%, described as close to the T1 limits; DOI 10.1103/PhysRevX.11.021058. Authors include Kjaergaard, Gustavsson and Oliver from the review." },
    { title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds", url: "https://arxiv.org/abs/2003.00024", publisher: "arXiv (Alex P. M. Place, Lila V. H. Rodgers, Pranav Mundada and 15 others, ending with Andrew A. Houck), submitted 28 February 2020", note: "Opened 30 December 2026. Abstract page: tantalum-based transmons with lifetimes and dynamically decoupled coherence times above 0.3 ms, longer lifetimes seen in seventeen devices; DOI 10.1038/s41467-021-22030-5." },
    { title: "Millisecond coherence in a superconducting qubit", url: "https://arxiv.org/abs/2103.08578", publisher: "arXiv (Aaron Somoroff, Quentin Ficheux, Raymond A. Mencia, Haonan Xiong, Roman V. Kuzmin, Vladimir E. Manucharyan), submitted 15 March 2021", note: "Opened 30 December 2026. Abstract page: fluxonium qubit with Ramsey coherence time T₂* = 1.48 ± 0.13 ms and average single-qubit gate fidelity above 0.9999." },
    { title: "2D transmons with lifetimes and coherence times exceeding 1 millisecond", url: "https://arxiv.org/abs/2503.14798", publisher: "arXiv (Matthew P. Bland, Faranak Bahrami, Jeronimo G. C. Martinez and 14 others, ending with Andrew A. Houck), submitted 19 March 2025", note: "Opened 30 December 2026. Abstract page: two-dimensional transmons with time-averaged quality factor above 1.5 × 10⁷, maximum 2.5 × 10⁷, T1 up to 1.68 ms, Hahn-echo coherence above T1, single-qubit gate fidelity 99.994%." },
    { title: "High-Fidelity, Frequency-Flexible Two-Qubit Fluxonium Gates with a Transmon Coupler", url: "https://arxiv.org/abs/2304.06087", publisher: "arXiv (Leon Ding, Max Hays, Youngkyu Sung and 16 others, ending with William D. Oliver), submitted 12 April 2023", note: "Opened 30 December 2026. Abstract page: microwave-activated CZ tunable over 2 GHz, peak fidelities 99.85–99.9%, mean 99.922 ± 0.009% over about an hour with reinforcement-learning calibration, static ZZ suppressed to kHz levels; DOI 10.1103/PhysRevX.13.031035." },
    { title: "Error per single-qubit gate below 10⁻⁴ in a superconducting qubit", url: "https://arxiv.org/abs/2302.08690", publisher: "arXiv (Zhiyuan Li, Pei Liu, Peng Zhao and 10 others, ending with Haifeng Yu), submitted 17 February 2023", note: "Opened 30 December 2026. Abstract page: average single-qubit gate error (7.42 ± 0.04) × 10⁻⁵ from randomized benchmarking, decoherence lower bound (4.62 ± 0.04) × 10⁻⁵, leakage per gate (1.16 ± 0.04) × 10⁻⁵; DOI 10.1038/s41534-023-00781-x." },
    { title: "Realizing Repeated Quantum Error Correction in a Distance-Three Surface Code", url: "https://arxiv.org/abs/2112.03708", publisher: "arXiv (Sebastian Krinner and colleagues, ending with Andreas Wallraff), submitted 7 December 2021", note: "Opened 30 December 2026. Abstract page: 17 physical qubits, distance-three logical qubit in four cardinal states, 1.1 µs correction cycle, about 3% error probability per cycle; DOI 10.1038/s41586-022-04566-8." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "arXiv (Google Quantum AI; first author Rajeev Acharya), submitted 24 August 2024", note: "Opened 30 December 2026. Abstract page: distance-5 and distance-7 surface-code memories, Λ = 2.14 ± 0.02, 101-qubit distance-7 code at 0.143% ± 0.003% error per cycle, 2.4 ± 0.3 times beyond break-even, 63 µs average decoder latency at distance 5, 1.1 µs cycle, repetition codes to distance 29 limited by correlated errors about once an hour; DOI 10.1038/s41586-024-08449-y." },
    { title: "Circuit Quantum Electrodynamics", url: "https://arxiv.org/abs/2005.12667", publisher: "arXiv (Alexandre Blais, Arne L. Grimsmo, S. M. Girvin, Andreas Wallraff), submitted 26 May 2020", note: "Opened 30 December 2026. Abstract page: 82-page review published in Reviews of Modern Physics 93, 025005 (2021), DOI 10.1103/RevModPhys.93.025005; covers the Jaynes–Cummings model, its dispersive limit, decoherence through the environment and dispersive readout, the physics behind the review’s readout section." },
  ],
};
