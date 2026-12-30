import type { DeepProfile } from "../deepTypes";

export const ryanAndersonRealTimeFaultTolerantQec2021Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What “real-time” and “fault-tolerant” mean in this claim",
      body: [
        "The title packs two separate claims into four words, and each has a precise meaning in the paper. Fault-tolerant means that the circuits are built so that any single fault, on a data qubit, an ancilla, a gate or a measurement, leaves at most an error the code can still correct. For a distance-3 code that corrects one error, this is the property that makes the logical error grow as the square of the physical error rate rather than linearly, at least once the physical error is small enough.",
        "Real-time means that the classical decisions are made during the run, by the control system, and feed into what the quantum hardware does next. In this experiment two decisions depend on fresh measurements: whether a cycle needs its third, unflagged round of stabilizer measurements, and which logical correction to record at the end of the cycle. The first changes the circuit itself, so it cannot be postponed to offline analysis. The second could in principle be done later, but the authors also test applying it as physical gates before a non-Pauli gate, where it must be known in time.",
        "What the paper does not claim is just as specific. It does not claim a logical qubit with a lower error per unit time than a physical one, it does not claim that the error falls as the code grows, and it does not claim a universal fault-tolerant gate set. Its own conclusion is that the full loop now runs, and that named hardware improvements are needed before the loop helps rather than hurts.",
      ],
    },
    {
      heading: "Ten ions, three zones: the machine and its clock",
      body: [
        "The hardware is a Honeywell surface-electrode trap in the QCCD style. Qubits are hyperfine clock states of ¹⁷¹Yb⁺, and each qubit ion travels with a ¹³⁸Ba⁺ ion that is laser-cooled to remove the heat that shuttling adds. Gates use stimulated Raman transitions; the paper reports two-qubit gates performed on four-ion Yb–Ba–Ba–Yb crystals. Three primitives rearrange ions mid-circuit: moving a crystal along the trap, splitting or combining crystals, and physically swapping two ions. Up to three zones work in parallel.",
        "The table collects the timing and error figures the authors report. The main lesson is that moving ions, not gates, sets the pace: of a cycle lasting under 200 ms, under 70 ms is transport, and the rest includes cooling, gates and measurement, so a correction cycle takes about 19 times as long as the 10.5 ms the paper quotes for one layer of random two-qubit gates (200 ÷ 10.5 ≈ 19, computed for this page).",
      ],
      table: {
        caption: "Hardware and timing figures as reported by Ryan-Anderson and colleagues (2021).",
        headers: ["Quantity", "Reported value", "Comment"],
        rows: [
          ["Qubit ions", "10 ¹⁷¹Yb⁺", "7 data and 3 ancilla, all reused"],
          ["Cooling ions", "10 ¹³⁸Ba⁺", "One per qubit ion"],
          ["Single-qubit gate error", "7(1) × 10⁻⁵", "Raman gates on Yb–Ba pairs"],
          ["Two-qubit gate error", "3.0(1) × 10⁻³", "On Yb–Ba–Ba–Yb crystals"],
          ["Physical SPAM error", "2.4(8) × 10⁻³", "Average over the qubits"],
          ["Memory error, depth-one circuit", "below 5(3) × 10⁻⁴", "Idle error during one layer"],
          ["Logical SPAM experiment", "under 60 ms", "Whole run with no QEC cycle"],
          ["One QEC cycle", "under 200 ms", "Of which under 70 ms is transport"],
          ["Worst-case conditional latency", "under 250 µs", "Usually hidden behind other operations"],
        ],
      },
      after: [
        "The 250 µs figure is worth reading correctly. It is the added delay for distributing a conditional decision across the controllers in the worst case, and the paper notes that the distribution usually happens in parallel with operations that do not depend on it. Next to a 200 ms cycle it is about 0.1%, so in this experiment decoding speed was not the bottleneck. On platforms with much shorter correction cycles, such as superconducting chips, the same requirement is far harder.",
      ],
    },
    {
      heading: "One adaptive cycle, step by step",
      body: [
        "The paper labels the qubits 1 to 7 on the triangle and writes the checks as S₁ = X₁X₂X₃X₄, S₂ = X₂X₃X₅X₆ and S₃ = X₃X₄X₆X₇, with S₄, S₅ and S₆ the same supports with Z in place of X. The logical operators are X̄ = X₅X₆X₇ and Z̄ = Z₅Z₆Z₇. With this labelling each qubit has its own pattern across the three supports, for example qubit 3 lies in all three and qubit 5 only in the second, so a single X or Z error points to one qubit (all seven patterns were listed and checked in Python for this page).",
        "A cycle then runs as follows, as set out in the paper’s Fig. 7 and pseudocode:",
      ],
      bullets: [
        "Round 1, flagged: the three ancillas measure S₁, S₅ and S₆ with Reichardt’s parallel flagged circuits, in which the ancillas measuring different checks also act as flags for each other.",
        "Compare with the previous cycle. If any of the three syndrome bits or any flag differs, skip to the unflagged round.",
        "Round 2, flagged: otherwise measure S₂, S₃ and S₄ the same way, and compare again.",
        "If nothing changed in either flagged round, end the cycle with no correction; the controller has seen no evidence of an error.",
        "Round 3, unflagged: if anything changed, measure all six stabilizers with plain circuits. Plain circuits are acceptable here because this round runs only after a fault has already shown up; a hook error inside it would need a second fault in the same cycle, which a distance-3 code is not designed to survive.",
        "Decode: the first lookup table maps the change in the unflagged syndrome to a correction; the second uses the flagged results to spot a hook error, whose syndrome mimics a single-qubit error, and adjusts the logical correction.",
        "Record the correction as one of I, X, Y or Z in the two-bit Pauli frame, then reset the ancillas and start the next cycle.",
      ],
      after: [
        "Two design choices follow from the hardware. Measuring an X-type and two Z-type checks together in round 1 (and the reverse in round 2) means every round looks for both kinds of error. And because a quiet cycle stops after two rounds, the average cost depends on how often something fires, which is why the authors present the protocol as adaptive rather than giving a fixed gate count per cycle in the main text.",
      ],
    },
    {
      heading: "Worked example: why 1.80% and 2.70% describe the same cycle",
      body: [
        "Readers meet two per-cycle numbers for this experiment, and the lesson on the Steane code on this site lists them as a range of estimates. They are not competing estimates. They answer different questions, and the relation between them can be checked by hand.",
        "Model the effect of one cycle on the logical qubit as a Pauli channel: with probability p_x the logical qubit suffers X̄, with p_y it suffers Ȳ, with p_z it suffers Z̄, and otherwise nothing happens. A state stored in the Z basis, |0⟩ or |1⟩, is flipped by X̄ and Ȳ but not by Z̄. A state in the X basis is flipped by Ȳ and Z̄. A state in the Y basis is flipped by X̄ and Z̄. The paper writes these relations as e_X = p_y + p_z, e_Y = p_x + p_z and e_Z = p_x + p_y.",
        "Step 1, forward: take the experimental channel of Table III, p_x = 8.1 × 10⁻³, p_y = 2.8 × 10⁻³ and p_z = 1.60 × 10⁻². Then e_X = 0.28 + 1.60 = 1.88%, e_Y = 0.81 + 1.60 = 2.41% and e_Z = 0.81 + 0.28 = 1.09%. These match Table II’s experimental basis errors, 1.89(6)%, 2.4(1)% and 1.09(3)%.",
        "Step 2, add up: the chance that some logical error happened is p_x + p_y + p_z = 2.69% from the rounded values, which the paper reports as 2.70(6)%. The average basis error is (1.88 + 2.41 + 1.09) ÷ 3 = 1.79%, which the paper reports as 1.80(6)%.",
        "Step 3, the general rule: every Pauli error appears in exactly two of the three sums, so e_X + e_Y + e_Z = 2(p_x + p_y + p_z), and the basis average is always two-thirds of the total. Here 2/3 × 2.70% = 1.80%. The 1.75(4)% average of Table I comes from fitting each of the six states separately and is the same quantity estimated a slightly different way.",
        "Step 4, backward: the three equations can be inverted. Solving them with the Table II values gives p_x = 0.80%, p_y = 0.29% and p_z = 1.60%, so Z̄ errors make up about 60% of the total. A logical Z̄ is what dephasing of the physical qubits tends to produce, which is the authors’ reason for naming dephasing as a large error source.",
      ],
      table: {
        caption: "Logical Pauli channel per QEC cycle and the basis errors it implies. Channel and measured basis errors from the paper’s Tables II and III (2021); implied column computed for this page.",
        headers: ["Basis of stored state", "Flipped by", "Implied error (computed)", "Measured error (paper)"],
        rows: [
          ["X (|+⟩, |−⟩)", "Ȳ and Z̄", "0.28% + 1.60% = 1.88%", "1.89(6)%"],
          ["Y (|+i⟩, |−i⟩)", "X̄ and Z̄", "0.81% + 1.60% = 2.41%", "2.4(1)%"],
          ["Z (|0⟩, |1⟩)", "X̄ and Ȳ", "0.81% + 0.28% = 1.09%", "1.09(3)%"],
          ["Average over bases", "two of three Paulis", "1.79%", "1.80(6)%"],
          ["Any logical error", "X̄, Ȳ or Z̄", "2.69%", "2.70(6)%"],
        ],
      },
      code: {
        caption: "Inverting the basis errors into a Pauli channel. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "b = np.array([1.89e-2, 2.4e-2, 1.09e-2])   # X, Y, Z basis errors",
          "A = np.array([[0, 1, 1], [1, 0, 1], [1, 1, 0]])",
          "px, py, pz = np.linalg.solve(A, b)",
          "print(f\"px = {px:.4f}, py = {py:.4f}, pz = {pz:.4f}\")",
          "print(f\"any logical Pauli per cycle: {px + py + pz:.4f}\")",
          "print(f\"ratio average/total: {b.mean() / (px + py + pz):.3f}\")",
          "# output:",
          "# px = 0.0080, py = 0.0029, pz = 0.0160",
          "# any logical Pauli per cycle: 0.0269",
          "# ratio average/total: 0.667",
        ],
      },
      after: [
        "The practical rule for readers: when comparing this experiment with another, check whether the other paper reports a basis-averaged flip probability or a total logical error. The Paetznick and da Silva paper of 2024, for instance, quotes the 1.75% figure.",
      ],
    },
    {
      heading: "Worked example: what six cycles do to two different states",
      body: [
        "The fit the authors use for each state is p_L(c) = 0.5 + (p_SPAM − 0.5)(1 − 2p_cycle)^c. The form comes from counting flips: if each cycle flips the stored bit with probability p, the bit is wrong after c cycles when an odd number of flips occurred, which has probability [1 − (1 − 2p)^c] ÷ 2. Adding the preparation-and-measurement error as the starting value gives the formula, and at c = 0 it returns p_SPAM. A brute-force sum over all 2³ flip patterns for three cycles at p = 0.02 gave 0.057632, the same as the formula, when checked for this page.",
        "Trace it for |0⟩_L with the paper’s fitted values p_SPAM = 1.3 × 10⁻³ and p_cycle = 1.16 × 10⁻². The decay factor per cycle is 1 − 2 × 0.0116 = 0.9768. After six cycles it is 0.9768⁶ = 0.8686. The logical error is 0.5 − (0.5 − 0.0013) × 0.8686 = 0.5 − 0.4332 = 0.0668, or 6.7%. Simply adding six cycle errors would give 7.1%; the difference is the chance that two flips cancel.",
        "The same steps for |+i⟩_L, with p_SPAM = 1.2 × 10⁻³ and p_cycle = 2.4 × 10⁻², give 12.9% after six cycles. The two states start almost level, and the gap after six cycles is a factor of about two, set entirely by the basis-dependent cycle error.",
      ],
      table: {
        caption: "Logical error after c QEC cycles predicted by the paper’s fitted parameters (Table I, 2021). Values computed for this page from the fit formula; they are the fitted curves, not the raw data points of Fig. 3.",
        headers: ["Cycles c", "|0⟩_L", "|1⟩_L", "|+⟩_L", "|+i⟩_L"],
        rows: [
          ["0", "0.13%", "0.14%", "0.17%", "0.12%"],
          ["1", "1.29%", "1.08%", "1.96%", "2.51%"],
          ["2", "2.42%", "2.00%", "3.69%", "4.79%"],
          ["3", "3.52%", "2.90%", "5.36%", "6.96%"],
          ["4", "4.60%", "3.79%", "6.97%", "9.03%"],
          ["5", "5.65%", "4.65%", "8.52%", "11.00%"],
          ["6", "6.68%", "5.51%", "10.01%", "12.87%"],
        ],
      },
      after: [
        "Run backwards, the fit says how long each state could be stored before its error reached 10%: about 9.4 cycles for |0⟩_L and 4.5 cycles for |+i⟩_L (computed for this page by solving the fit formula; both lie outside or at the edge of the six cycles measured, so they are extrapolations). For a qubit used in a computation, the worst basis is the one that matters, which is why the authors treat dephasing as a priority even though Z-basis memory looked comparatively good.",
      ],
    },
    {
      heading: "Leakage, dephasing and the distance to the pseudo-threshold",
      body: [
        "A small code helps only when its logical error per cycle is lower than the error of the physical operation it replaces. The authors call that crossing the pseudo-threshold and, for their model, compare with the dominant physical error, a two-qubit depolarizing rate of 3.1 × 10⁻³. The measured cycle error of 2.70 × 10⁻² is 8.7 times larger (computed for this page). Paetznick, da Silva and colleagues later described the same 1.75% figure as just under an order of magnitude above the dominant physical error rate.",
        "To find where the error came from, the authors ran their compiled circuits through a modified PECOS simulator, in both a coherent state-vector version and an incoherent stabilizer version, with a physical noise model that includes two-qubit depolarizing error 3.1 × 10⁻³, two-qubit spontaneous emission 2.75 × 10⁻⁴, measurement leakage 5 × 10⁻³ and a measurement bit-flip probability of 2.4 × 10⁻³, plus a fitted dephasing rate of 0.26 Hz (coherent model) or 0.43 Hz (incoherent model). The simulated cycle error, 2.76(6) × 10⁻², sits within one standard error of the measured value.",
        "Their error budget splits the cycle error into about 49% from unitary gates, 45% from dephasing and 6% from preparation, measurement and reset. Fitting logical error against each physical error separately gives a large linear term for the gates, 3.2(1) × 10⁻² in their notation. A fault-tolerant distance-3 circuit should have no linear term from ordinary Pauli errors, so a large one signals errors the code does not handle well; the authors attribute it mainly to leakage, where an ion is driven out of the two qubit levels and then behaves unpredictably in later gates.",
        "Their scaling study, Fig. 6, asks what would be needed. Scaling all physical errors down together does not reach the pseudo-threshold quickly, and cutting dephasing tenfold alone is likely not enough. Cutting both leakage and dephasing tenfold brings the pseudo-threshold within reach if the two-qubit error also falls by about a factor of three.",
        "For leakage the authors point to a repumping method from their own group. Hayes and colleagues reported in 2020 that each pumping cycle on a ¹⁷¹Yb⁺ ion cuts the leaked population by a factor of about 3, while adding a memory error of at most 2.0(8) × 10⁻⁵ per cycle. At a factor of 3 per cycle, a thousandfold reduction takes log 1000 ÷ log 3 ≈ 6.3, so seven pumping cycles (3⁷ = 2,187), with an added memory error of at most about 1.4 × 10⁻⁴ if the per-cycle bound adds up linearly; this arithmetic is an illustration for this page, not a figure from either paper. Other fixes the authors list are upgraded electrode voltage sources and lasers for better two-qubit gates, magnetic shielding, dynamical decoupling and phase tracking against dephasing, and faster transport and cooling.",
      ],
    },
    {
      heading: "What the same code did next on Quantinuum machines",
      body: [
        "The [[7,1,3]] colour code became a workhorse for later trapped-ion experiments by the same group and its collaborators. The table lists the results opened for this page; all are the authors’ reported values, and each experiment measures a different quantity, so the rows show progress in kind rather than a single improving number.",
      ],
      table: {
        caption: "Later colour-code results from Quantinuum and collaborators, as reported in the arXiv abstracts or full texts opened for this page.",
        headers: ["Year", "Paper", "Machine (as reported)", "What was measured", "Reported numbers"],
        rows: [
          ["2021", "Ryan-Anderson et al. (this paper)", "10 qubits, QCCD", "Logical SPAM and repeated QEC cycles on 1 logical qubit", "SPAM 1.7(6) × 10⁻³ vs 2.4(8) × 10⁻³; 2.70(6)% per cycle"],
          ["2022", "Ryan-Anderson et al., arXiv 2208.01863", "20 qubits for the colour-code part", "Transversal logical CNOT between 2 colour-code qubits", "Logical SPAM fidelity 0.99939(15) and 0.99959(13) vs 0.9968(2) and 0.9970(1) physical; CNOT sequence fidelity 0.9957 to 0.9963 vs 0.9850 to 0.9903 physical"],
          ["2024", "Ryan-Anderson et al., arXiv 2404.16728", "H2, up to 30 ions", "Logical teleportation", "Process fidelity 0.975(2) transversal, 0.851(9) lattice surgery"],
          ["2024", "Paetznick, da Silva et al., arXiv 2404.02280", "H2", "Steane-code logical Bell pairs; [[12,2,4]] repeated correction", "Logical error 9.8 to 500 times below physical for Steane-code Bell pairs, depending on correction or detection"],
        ],
      },
      after: [
        "In the 2022 paper the logical preparation-and-measurement error, 6.1 × 10⁻⁴ and 4.1 × 10⁻⁴, is about 5 to 7 times below the physical value (computed for this page from the fidelities), against a factor of about 1.4 in 2021. The 2024 rows also come from a different machine, H2, so the table does not show the same hardware with better settings.",
        "Outside Quantinuum, Postler and colleagues in Innsbruck reported in 2022 a logical CNOT between two seven-qubit colour codes, a fault-tolerant magic state and a logical T gate by teleportation, using flag fault tolerance, and showed that the fault-tolerant T gate beat its non-fault-tolerant version. That closes the gap this paper left by preparing its magic state without fault tolerance. The site’s page on that paper gives its numbers.",
      ],
    },
    {
      heading: "Four ways the paper is misread",
      body: [
        "Short news accounts of this experiment compressed it, and four misreadings recur. Each can be checked against the paper itself.",
      ],
      bullets: [
        "“The first logical qubit better than a physical qubit.” Only logical preparation and measurement were better, by a factor of about 1.4 (1.7 against 2.4 × 10⁻³). As a memory under repeated correction, the logical qubit lost about 2% per cycle.",
        "“Steane-style error correction.” The code is Steane’s, but the extraction used three bare ancillas with flags, following Reichardt’s 2020 protocol, not Steane’s method of preparing an encoded ancilla block and coupling it transversally.",
        "“Fault-tolerant quantum computing.” The experiment had one logical qubit, so no logical two-qubit gate, and the only non-Clifford element, the magic state, was prepared without fault tolerance. Fault tolerance here refers to the memory cycle and the |0⟩ preparation.",
        "“The error rate was 1.75%” versus “the error rate was 2.7%”. Both are in the paper and both are right; one is a basis-averaged flip probability and the other a total logical error, related by a factor of two-thirds, as the worked example above shows.",
      ],
      after: [
        "A fifth, smaller point: the paper calls the corrections “real-time”, but most corrections were never applied as gates. They were tracked in a Pauli frame. The authors’ test of applying them physically before a logical S gate (93(2)% fidelity) against tracking them through the gate (92(1)%) is what shows that the two routes behave the same.",
      ],
    },
    {
      heading: "Questions this experiment left open",
      body: [
        "The first open question was scale. One distance-3 code cannot show that the logical error falls as the code grows, which is the property every resource estimate for a useful machine assumes. Testing it needs at least two code sizes run the same way. Trapped-ion experiments since then have used more ions, but this page does not track a trapped-ion distance-scaling result; for that comparison on superconducting hardware, the site’s summaries of Google’s surface-code experiments are the place to look.",
        "The second was speed. A correction cycle under 200 ms dominated by ion transport is fine for a memory test but slow for long algorithms, since the number of cycles a computation needs multiplies directly into its run time. The authors’ list of upgrades, faster transport and cooling, smaller traps and two-dimensional layouts, points at this. The decoder question changes with size too: a lookup table works for six checks but not for codes with hundreds.",
        "The third was the source of the error. The simulations attribute most of it to leakage and dephasing, effects outside the simple Pauli noise used in most threshold proofs. Whether codes behave as proofs suggest once such errors are suppressed is an experimental question, and the later Quantinuum results in the table above, with logical errors below physical for preparation, measurement, CNOT and Bell pairs, are partial answers rather than a final one.",
        "Le Régent’s 2025 survey of QEC experiments across ions, superconducting circuits, neutral atoms, NV centres and semiconductors is a useful way to see where this 2021 result sits among later code demonstrations, and the site’s lesson on the path to fault tolerance explains what the remaining steps are.",
      ],
    },
  ],
  refs: [
    {
      title: "Realization of real-time fault-tolerant quantum error correction",
      url: "https://arxiv.org/abs/2107.07505",
      publisher: "arXiv 2107.07505 (C. Ryan-Anderson and 16 co-authors, Honeywell Quantum Solutions), abstract page and full text at arxiv.org/pdf/2107.07505",
      note: "Opened 30 December 2026. Read the abstract page and full text. Checked the 17 authors and single version of 15 July 2021; ten ¹⁷¹Yb⁺ qubits with ¹³⁸Ba⁺ cooling ions, three parallel zones and transport primitives; gate errors 7(1) × 10⁻⁵ and 3.0(1) × 10⁻³; stabilizers S₁ to S₆ and logical operators of Fig. 1; verified |0⟩ preparation with up to three attempts, 97.9(2)% first-attempt success; the adaptive flagged cycle and two-stage lookup decoder; cycle under 200 ms, transport under 70 ms, latency under 250 µs, 10.5 ms physical clock; Table I fits and the 1.75(4) × 10⁻² average; Table II basis errors and the relations e_X = p_y + p_z etc.; Table III channel with p_L = 2.70(6) × 10⁻²; 93(2)% vs 92(1)% active and software correction; magic-state error 2.2(6)% against 33.5%; PECOS simulations, error budget, Table IV parameters and the Fig. 6 scaling conclusions.",
    },
    {
      title: "Realization of Real-Time Fault-Tolerant Quantum Error Correction",
      url: "https://link.aps.org/doi/10.1103/PhysRevX.11.041058",
      publisher: "Physical Review X 11, 041058 (2021), American Physical Society",
      note: "Opened 30 December 2026. Checked the journal title, the full author list under Quantinuum, volume 11, article number 041058, DOI 10.1103/PhysRevX.11.041058, received 10 August 2021, published 23 December 2021, with a correction dated 11 January 2022.",
    },
    {
      title: "Real-Time Error Correction for Quantum Computing",
      url: "https://physics.aps.org/articles/pdf/10.1103/Physics.14.184",
      publisher: "Physics 14, 184 (2021), American Physical Society; article by Philip Ball",
      note: "Opened 30 December 2026. Checked the publication date of 23 December 2021; the description of seven data and three ancilla ytterbium ions; the quote from Laird Egan of IonQ on multiple rounds of true fault-tolerant correction; and the statement that the logical qubit had not yet outperformed its physical qubits.",
    },
    {
      title: "Fault-tolerant quantum error correction for Steane’s seven-qubit color code with few or no extra qubits",
      url: "https://arxiv.org/abs/1804.06995",
      publisher: "arXiv 1804.06995 (B. W. Reichardt), DOI 10.1088/2058-9565/abc6f4",
      note: "Opened 30 December 2026. Read the abstract page. Checked that the paper extends flagged syndrome extraction to measure several syndromes at once with no added qubits, with qubits for different syndromes flagging each other, described as as fast as Steane’s method; and the second protocol with no extra qubits using two code blocks joined into a twelve-qubit code.",
    },
    {
      title: "Quantum error correction with only two extra qubits",
      url: "https://arxiv.org/abs/1705.02329",
      publisher: "arXiv 1705.02329 (R. Chao and B. W. Reichardt), Physical Review Letters, DOI 10.1103/PhysRevLett.121.050502",
      note: "Opened 30 December 2026. Read the abstract page. Checked fault-tolerant error correction with two ancilla qubits; flags that catch faults which could cause correlated data errors; the [[5,1,3]] code tested with seven qubits in total; and the extension to the [[7,1,3]] and [[15,7,3]] Hamming codes.",
    },
    {
      title: "Universal Quantum Computation with ideal Clifford gates and noisy ancillas",
      url: "https://arxiv.org/abs/quant-ph/0403025",
      publisher: "arXiv quant-ph/0403025 (S. Bravyi and A. Kitaev), Physical Review A 71, 022316 (2005)",
      note: "Opened 30 December 2026. Read the abstract page. Checked the purification of noisy ancillas along magic directions with Clifford operations and the stated threshold polarization of about 65%. The abstract gives the threshold as a polarization, not as the 33.5% noise figure that Ryan-Anderson and colleagues cite from this reference; this page does not convert between the two.",
    },
    {
      title: "Eliminating Leakage Errors in Hyperfine Qubits",
      url: "https://arxiv.org/abs/1912.13131v1",
      publisher: "arXiv 1912.13131 (D. Hayes, D. Stack, B. Bjork, A. C. Potter, C. H. Baldwin and R. P. Stutz), Physical Review Letters 124, 170501 (2020)",
      note: "Opened 30 December 2026. Read the abstract page. Checked the optical pumping of leaked population back into the qubit subspace of ¹⁷¹Yb⁺ using a quadrupole transition; a reduction by a factor of about 3 per pumping cycle; an induced memory error of at most 2.0(8) × 10⁻⁵ per cycle; and qubit decay bounded by 1.4(3) × 10⁻⁷ per cycle.",
    },
    {
      title: "Implementing Fault-tolerant Entangling Gates on the Five-qubit Code and the Color Code",
      url: "https://arxiv.org/abs/2208.01863",
      publisher: "arXiv 2208.01863 (C. Ryan-Anderson, N. C. Brown, M. S. Allman and colleagues, Quantinuum)",
      note: "Opened 30 December 2026. Read the abstract page. Checked the non-transversal logical CNOT between two five-qubit codes on a twelve-qubit machine; the transversal colour-code CNOT on a twenty-qubit machine; logical SPAM fidelities 0.99939(15) and 0.99959(13) against physical 0.9968(2) and 0.9970(1); and the logical CNOT sequence fidelity bounds [0.9957, 0.9963] against the physical [0.9850, 0.9903].",
    },
    {
      title: "High-fidelity and Fault-tolerant Teleportation of a Logical Qubit using Transversal Gates and Lattice Surgery on a Trapped-ion Quantum Computer",
      url: "https://arxiv.org/abs/2404.16728",
      publisher: "arXiv 2404.16728 (C. Ryan-Anderson, N. C. Brown, C. H. Baldwin, J. M. Dreiling and colleagues, Quantinuum)",
      note: "Opened 30 December 2026. Read the abstract page. Checked the H2 processor with up to 30 ions; the planar [[7,1,3]] colour code; logical process fidelity 0.975(2) for transversal teleportation and 0.851(9) for lattice-surgery teleportation; and 0.989(2) for the Knill-style error-correction-equivalent circuit.",
    },
    {
      title: "Demonstration of logical qubits and repeated error correction with better-than-physical error rates",
      url: "https://www.arxiv.org/pdf/2404.02280",
      publisher: "arXiv 2404.02280 (A. Paetznick, M. P. da Silva, C. Ryan-Anderson and colleagues, Microsoft Azure Quantum and Quantinuum), full text",
      note: "Opened 30 December 2026. Read the full text (version 3). Checked the H2 trapped-ion processor; Steane-code Bell pairs with logical error 9.8 to 500 times below physical and [[12,2,4]] carbon-code Bell pairs 4.7 to 800 times below; repeated correction with the [[12,2,4]] code; and the sentence citing Ryan-Anderson et al. 2021 for about 1.75% logical error per cycle over up to six rounds, described as just under an order of magnitude above the dominant physical error rate.",
    },
    {
      title: "Demonstration of fault-tolerant universal quantum gate operations",
      url: "https://arxiv.org/abs/2111.12654",
      publisher: "arXiv 2111.12654 (L. Postler, S. Heußen, I. Pogorelov and colleagues), DOI 10.1038/s41586-022-04721-1",
      note: "Opened 30 December 2026. Read the abstract page (version 3 of 2 November 2022). Checked the logical CNOT between two seven-qubit colour codes, flag fault tolerance, the fault-tolerant magic-state preparation, the logical T gate by teleportation, and the statement that the fault-tolerant T gate outperforms the non-fault-tolerant one.",
    },
    {
      title: "Awesome Quantum Computing Experiments: Benchmarking Experimental Progress Towards Fault-Tolerant Quantum Computation",
      url: "https://web3.arxiv.org/abs/2507.03678",
      publisher: "arXiv 2507.03678 (F.-M. Le Régent, 2025)",
      note: "Opened 30 December 2026. Read the abstract page. Checked that it reviews and benchmarks experimental progress toward fault tolerance across trapped ions, superconducting circuits, neutral atoms, NV centres and semiconductors, and surveys QEC code implementations with their [[n,k,d]] parameters from early demonstrations to recent surface- and colour-code experiments.",
    },
  ],
};
