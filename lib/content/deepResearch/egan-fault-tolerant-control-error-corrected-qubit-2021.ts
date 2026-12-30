import type { DeepProfile } from "../deepTypes";

export const eganFaultTolerantControlErrorCorrectedQubit2021Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Which operations were fault-tolerant, one by one",
      body: [
        "The headline claim is easy to over-read, so it helps to list each operation and say which circuit in the paper was built to be fault-tolerant. The test the authors use is the standard one for a distance-3 code: a single fault anywhere in the circuit, whether a bad gate, a bad preparation or a bad readout of one ion, must leave the data with at most one error that the code can correct. Each fault-tolerant circuit was then run next to a non-fault-tolerant circuit that does the same logical job, on the same ions, on the same day.",
      ],
      bullets: [
        "Preparation of |0⟩_L, |1⟩_L, |+⟩_L, |−⟩_L: fault-tolerant version built from three unlinked GHZ blocks; non-fault-tolerant version is a general encoder that links the blocks.",
        "Logical measurement in the Z or X basis: all nine data ions read at once, then a classical rule. Fault-tolerant, because one bad readout flips at most one row or column parity.",
        "Logical Clifford gate: a transversal π/2 rotation about Y on all nine ions plus a relabelling. Fault-tolerant. The non-fault-tolerant comparison is a continuous rotation through any angle, built from a five-ion entangling operation.",
        "Stabilizer measurement: one bare ancilla per stabilizer, six two-qubit gates each. Fault-tolerant only when the gates follow the gauge pattern; the same gates in another order are the non-fault-tolerant comparison.",
        "Magic states |H_x⟩_L and |H_y⟩_L: made with the non-fault-tolerant encoder. The claim is that they pass the distillation threshold, not that they were made fault-tolerantly.",
        "Error correction itself: computed offline from final measurements. One round, no feedback.",
      ],
      after: [
        "Read this way, the paper shows the single-qubit Clifford operations and readout of a distance-3 code in fault-tolerant form, plus a magic state good enough to distil. That is the single-qubit half of a universal fault-tolerant gate set. The two-qubit half, and repeated correction over time, were left for later work.",
      ],
    },
    {
      heading: "Rows, columns and four checks on thirteen ions",
      body: [
        "Number the data ions 1 to 9 and lay them out as a 3 × 3 grid, row by row: {1, 2, 3}, {4, 5, 6}, {7, 8, 9}. The paper’s two-qubit gauge operators then sit in fixed directions. The X-type gauges pair horizontal neighbours inside a row (X₁X₂, X₂X₃, X₄X₅ and so on), and the Z-type gauges pair vertical neighbours inside a column (Z₁Z₄, Z₄Z₇, Z₂Z₅ and so on). Each gauge value on its own is random, because an XX pair and a ZZ pair that share one ion anticommute.",
        "The four stabilizers are products of gauges. S₁ is Z on rows 1 and 2 (ions 1 to 6) and S₂ is Z on rows 2 and 3 (ions 4 to 9). S₃ is X on columns 1 and 2 (ions 1, 2, 4, 5, 7, 8) and S₄ is X on columns 2 and 3 (ions 2, 3, 5, 6, 8, 9). Ions 10 to 13 are the ancillas, one per stabilizer, and the two end ions of the 15-ion chain sit idle. In the published text the ancilla readouts are listed in the order ion 12, 13, 10, 11.",
        "The paper defines the logical Z as Z on all nine ions. Because S₁ is Z on rows 1 and 2, Z on all nine equals S₁ times Z on row 3 alone, so the logical value is also the parity of any single row, as long as no error has struck. In the same way, X on any single column is a logical X. This page checked with NumPy that Z on one row and X on one column commute with all four stabilizers and all twelve gauges and anticommute with each other, which is what logical operators must do.",
        "This picture explains the readout rule. A Z-basis measurement of all nine ions gives three row parities r₁, r₂, r₃, each ±1. Their product is the raw logical value. S₁ = r₁r₂ and S₂ = r₂r₃ are the syndrome. The paper’s rule flips the raw value when either syndrome is −1. This page checked all eight sign patterns of (r₁, r₂, r₃): the rule always gives the majority of the three row parities. Offline error correction in the Z basis is therefore a vote among three rows.",
      ],
    },
    {
      heading: "Worked example: why three unlinked GHZ rows survive one fault",
      body: [
        "In the gauge where every X-type pair inside a row has value +1, the state |0⟩_L is a product of three three-qubit GHZ states, one per row, each written in the X basis as (|+++⟩ + |−−−⟩)/√2. This page built that 512-component state vector in NumPy and checked that it has expectation value exactly +1 for S₁, S₂, S₃, S₄, for Z on all nine ions and for the row-internal XX gauges. Preparing it needs no gate between rows. A three-qubit GHZ state needs at least two two-qubit gates, so at least six in all; the compiled circuits the paper used are in its supplementary figures.",
        "Now follow one fault. Suppose a two-qubit gate inside row 1 goes wrong. Whatever Pauli error it leaves, it touches only ions 1, 2 and 3, so it can flip at most the parity r₁. Rows 2 and 3 are untouched and still agree, and the majority vote returns the right answer. The same holds for a single bad readout. The only way to fail is for two of the three rows to flip, which needs two independent faults. That is the whole fault-tolerance argument for this preparation, and it is why the authors could design it without flag qubits.",
        "A general encoder that can take an arbitrary input state has to entangle the rows with each other. One fault in a gate that links two rows can then flip both of their parities at once, and the vote fails at first order. That is the qualitative reason the non-fault-tolerant |0⟩_L error, 0.95(4)%, was 3.5 times the fault-tolerant 0.27(4)%.",
        "To put numbers on the fault-tolerant case, take a deliberately simple model chosen for this page. Each ion is misread with probability 0.46%, the paper’s physical readout error. Each of the two gates in a row leaves a uniformly random two-qubit Pauli error with probability p₂, and 8 of the 15 non-identity two-qubit Paulis flip the row parity. Rows fail independently with probability q. Then the raw logical error is the chance of an odd number of row flips, the corrected error is 3q²(1 − q) + q³, an undetected failure under error detection needs all three rows to flip (q³), and the fraction of shots discarded is 1 − (1 − q)³ − q³.",
      ],
      table: {
        caption: "Independent-row model of fault-tolerant |0⟩_L preparation and readout. Readout error 0.46% per ion; p₂ values span the paper’s 98.5–99.3% two-qubit fidelity range. Illustration computed for this page in Python on 30 December 2026; it ignores error propagation through later gates.",
        headers: ["Two-qubit error p₂", "Row flip q", "Raw logical error", "Corrected error", "Undetected failure (detection)", "Shots discarded"],
        rows: [
          ["0.7%", "2.09%", "6.01%", "0.129%", "9.1 × 10⁻⁶", "6.1%"],
          ["1.0%", "2.40%", "6.86%", "0.170%", "1.4 × 10⁻⁵", "7.0%"],
          ["1.5%", "2.91%", "8.24%", "0.249%", "2.5 × 10⁻⁵", "8.5%"],
        ],
      },
      after: [
        "Three things stand out. First, the raw error of a few per cent falls to a few tenths of a per cent after the vote: the raw error is about 3q and the corrected error about 3q², so the vote multiplies the error by roughly q. Second, the model lands near the measured 0.27(4)% only at the top of the two-qubit error range, which is plausible because real circuits also suffer idling, crosstalk and compiled extra gates. Third, the model fails in an instructive way. If q is chosen so that the corrected error is exactly 0.27%, q comes out at 3.03%, and the model predicts an undetected failure rate of 2.8 × 10⁻⁵ under error detection. The paper measured 6 failures in 54,473 kept shots, 1.1 × 10⁻⁴, four times higher. Rare events that flip all three rows together, such as a shared calibration error or a whole-chain disturbance, could explain the excess; independent faults cannot. This is a reading of the numbers made for this page, not a claim in the paper.",
      ],
    },
    {
      heading: "Worked example: one ancilla, six gates, and the order that matters",
      body: [
        "Measuring a weight-6 stabilizer with one ancilla means six two-qubit gates between the ancilla and six data ions. The risk is the hook error: if the ancilla suffers a fault after k of the six gates, the gates still to come copy that fault onto the data ions they touch. A single fault can then leave several data errors.",
        "Take S₃, X on ions 1, 2, 4, 5, 7 and 8, and an ancilla fault of the type that spreads as X onto each later data ion. Compare two gate orders. The paired order (1, 2), (4, 5), (7, 8) follows the X-type gauges, which are horizontal pairs within rows. The column order 1, 4, 7, 2, 5, 8 touches the same ions but finishes one column before starting the next. The second order is an illustration chosen for this page; the paper’s own non-fault-tolerant order is drawn in its stabilizer figure.",
        "The decoding rule is the one from the readout section, applied to X errors: count the X errors in each row; rows with an odd count are the ones the Z stabilizers see. No odd row means the error is a product of X gauges and does nothing. One odd row is corrected. Two odd rows send the decoder to fix the wrong row, and three odd rows look like no error at all; both end as a logical X, which turns |0⟩_L into |1⟩_L. The short program below goes through every place the fault can occur.",
      ],
      code: {
        caption: "Hook errors for the two gate orders. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: paired k=0:harmless; k=1:corrected; k=2:harmless; k=3:corrected; k=4:harmless; k=5:corrected; k=6:harmless. column k=0:harmless; k=1:corrected; k=2:logical X; k=3:logical X; k=4:logical X; k=5:corrected; k=6:harmless.",
        lines: [
          "rows = [{1, 2, 3}, {4, 5, 6}, {7, 8, 9}]",
          "",
          "def outcome(err):",
          "    odd = [len(err & r) % 2 for r in rows]   # odd X count per row",
          "    n = sum(odd)                              # decoder: majority of rows",
          "    if n == 0: return 'harmless'",
          "    if n == 1: return 'corrected'",
          "    return 'logical X'                        # 2 odd: wrong fix; 3 odd: unseen",
          "",
          "for name, order in [('paired', [1, 2, 4, 5, 7, 8]),",
          "                    ('column', [1, 4, 7, 2, 5, 8])]:",
          "    res = []",
          "    for k in range(7):                        # fault after gate k",
          "        err = set(order[k:])                  # copied onto untouched ions",
          "        res.append(f'k={k}:{outcome(err)}')",
          "    print(name, '; '.join(res))",
        ],
      },
      after: [
        "With the paired order, no cut point gives a logical error: every leftover is either a product of gauges or a gauge times one single-ion error. With the column order, three of the seven cut points end in a logical X. At k = 3 the leftover is X on ions 2, 5 and 8, a whole column, which is a logical operator that the stabilizers cannot see at all. This is the effect the paper measured by rotating the ancilla through a deliberate error angle: 0.25(14)% logical error with the fault-tolerant order against 0.85(23)% with the other, on a 0.23(13)% baseline. It is also the result of Li, Miller and Brown’s 2018 analysis: aligning the gate order with the gauge operators makes hook errors harmless without flags or cat-state ancillas.",
      ],
    },
    {
      heading: "Nine identical rotations and a relabelled grid make a logical gate",
      body: [
        "A transversal gate applies the same single-qubit gate to every data ion, so no fault can spread between ions. The paper’s fault-tolerant Clifford gate is a π/2 rotation about Y on all nine ions. On each ion this rotation sends Z to X and X to −Z. Applied to S₁, Z on rows 1 and 2, it gives X on rows 1 and 2. That is not one of the code’s stabilizers, because the X stabilizers live on columns.",
        "The fix is to relabel the grid by swapping rows and columns, ion (i, j) becoming ion (j, i). It costs nothing physically: it only changes which ion the software calls which. After the swap, X on rows 1 and 2 becomes X on columns 1 and 2, which is exactly S₃. This page tracked all four stabilizers through the rotation and relabelling: S₁ goes to S₃, S₂ to S₄, and S₃ to S₁, all with sign +1, so the code space is preserved. Z on all nine ions goes to X on all nine, a logical X, and X on all nine goes to −Z on all nine, a logical −Z. Z to X and X to −Z is exactly what a logical π/2 rotation about Y does.",
        "The comparison gate, a continuous logical rotation by any angle θ, is a different kind of object. It is useful because it can make any state, but it needs an entangling operation across five ions, and one fault there can leave a weight-2 error. The data agree. At θ = π the transversal gate had 0.4(2)% error and the continuous one 6.8(1.6)%, a ratio of 17 computed for this page, and offline correction barely improved the continuous gate. That is what weight-2 errors from single faults look like after a distance-3 decoder.",
      ],
    },
    {
      heading: "The paired results as ratios",
      body: [
        "The paper reports each fault-tolerant result next to its non-fault-tolerant twin. Dividing one by the other gives a single number per operation for the size of the gain. The values below are the published Nature figures after offline correction; the ratios are computed for this page.",
      ],
      table: {
        caption: "Fault-tolerant (FT) and non-fault-tolerant (nFT) results reported by Egan et al., Nature 598 (2021), after offline correction unless stated. Ratio column computed for this page.",
        headers: ["Operation", "FT result", "nFT result", "nFT ÷ FT"],
        rows: [
          ["Prepare and measure |0⟩_L", "0.27(4)%", "0.95(4)%", "3.5"],
          ["Prepare and measure |1⟩_L", "0.40(5)%", "1.08(4)%", "2.7"],
          ["Prepare and measure |+⟩_L", "0.76(7)%", "3.9(1)%", "5.1"],
          ["Prepare and measure |−⟩_L", "1.11(9)%", "3.8(1)%", "3.4"],
          ["Mean of the four", "0.635%", "2.43%", "3.8"],
          ["Error detection: failures per kept shot", "6 / 54,473 = 1.1 × 10⁻⁴", "430 / 50,372 = 8.5 × 10⁻³", "77"],
          ["Logical rotation at θ = π", "0.4(2)%", "6.8(1.6)%", "17"],
          ["Stabilizer circuit with ancilla fault", "0.25(14)%", "0.85(23)%", "3.4"],
        ],
      },
      after: [
        "The gain is largest under error detection, as it should be: discarding shots with any syndrome removes all single faults, so the fault-tolerant circuit’s failures need two or more, while the non-fault-tolerant circuit can still fail from one. Several of the corrected ratios carry large uncertainties; the stabilizer result in particular has error bars almost as large as the gap between baseline and fault-tolerant values, so it shows that the fault-tolerant order adds little error, not exactly how little.",
        "The full syndrome extraction is where the hardware limit shows. Each stabilizer measurement had an error of 6.4(7)% for Z type and 6.9(5)% for X type. A crude count computed for this page: six two-qubit gates at 1% error each give a 5.9% chance of at least one fault, and at 1.5% each, 8.7%. The measured values sit in that range, which supports the authors’ conclusion that two-qubit gate fidelity, not the code design, limited this step.",
      ],
    },
    {
      heading: "Two versions of the paper, two sets of numbers",
      body: [
        "The arXiv version 2 (January 2021) and the Nature version (October 2021) describe the same experiment but report slightly different values, consistent with more data and re-analysis between the two. Anyone comparing this paper with later work should quote the published numbers. The table lists the differences this page found by reading both texts.",
      ],
      table: {
        caption: "Selected values in arXiv:2009.11482 version 2 and in the published Nature article, both opened on 30 December 2026.",
        headers: ["Quantity", "arXiv v2", "Nature 2021"],
        rows: [
          ["FT |0⟩_L, |1⟩_L, |+⟩_L, |−⟩_L (corrected)", "0.21%, 0.39%, 0.71%, 1.04%", "0.27%, 0.40%, 0.76%, 1.11%"],
          ["nFT |0⟩_L, |1⟩_L, |+⟩_L, |−⟩_L (corrected)", "0.93%, 1.05%, 3.7%, 3.8%", "0.95%, 1.08%, 3.9%, 3.8%"],
          ["Z-basis logical preparation and measurement", "0.30(3)%", "0.33(5)%"],
          ["Error detection failures, FT", "2 of 13,288", "6 of 54,473"],
          ["Error detection failures, nFT", "197 of 12,105", "430 of 50,372"],
          ["Logical T2* raw / corrected / detected", "27 / 78 / 300 ms", "26 / 78 / 370 ms"],
          ["Rotation at θ = π, FT / nFT", "0.33% / 6.4%", "0.4% / 6.8%"],
          ["Stabilizer test with ancilla fault, FT / nFT", "0.20% / 0.76%", "0.25% / 0.85%"],
        ],
      },
      after: [
        "The headline figures, 0.6% average preparation and measurement error, 0.3% Clifford error, 97% magic-state fidelity and the 92.4% threshold, are the same in both. The detection counts grew about fourfold in the published version, which is why its failure rates are tighter. The arXiv version also bounds the unverifiable |H_y⟩_L fidelity between 0.75 and 0.99 from simulation; the published version shows that state only in a figure.",
      ],
    },
    {
      heading: "Where the logical qubit beat a physical ion, and where it did not",
      body: [
        "“Better than physical” needs a matched comparison: the same task, done once by a bare ion and once by the logical qubit. The paper gives three such comparisons, and they point in different directions.",
      ],
      bullets: [
        "Preparation and measurement in the Z basis: 0.33(5)% logical against 0.46(2)% physical, a factor of 1.4 in favour of the logical qubit (computed for this page). This is the comparison the authors call a clear win, and it is the paper’s only break-even claim.",
        "Memory: logical T2* of 26 ms raw and 78 ms corrected against 0.6 s for single ions, so the bare ion kept its phase about 23 times longer than the raw logical qubit. Here the logical qubit lost.",
        "Gates: the logical Clifford error of 0.3% per π/2 rotation is smaller than the 0.7–1.5% infidelity of a physical two-qubit gate, a point the arXiv version makes, but it is 15 times larger than the physical single-qubit gate error of about 0.02%. Since the logical gate is a single-qubit gate, the second comparison is the like-for-like one, and there the physical ion wins.",
      ],
      after: [
        "The fair summary is that fault-tolerant design beat non-fault-tolerant design in every matched test, and that the logical qubit beat a physical one only in Z-basis preparation and readout. The Physics World report from November 2021 said the same thing in plain terms: the point where logical qubits outperform physical ones overall had not yet been passed.",
      ],
    },
    {
      heading: "Trapped-ion logical qubits after this paper",
      body: [
        "The table lists follow-up results that this page opened, with the numbers as their authors report them. It is a snapshot of what each paper claimed, not a ranking, and the experiments measure different things.",
      ],
      table: {
        caption: "Later logical-qubit results, as reported by their authors or by the review named. Opened 30 December 2026.",
        headers: ["Year", "Group", "Code and hardware", "What was added", "Reported number"],
        rows: [
          ["2021", "Debroy et al. (Duke, Maryland)", "Distance-3 Shor-type code, same trapped-ion machine", "Stabilizer sign choice against coherent idling noise", "Factor of 4 longer logical memory"],
          ["2021", "Ryan-Anderson et al. (Quantinuum)", "[[7,1,3]] colour code, ten-qubit trapped-ion QCCD machine", "Real-time decoding with repeated syndrome measurement", "Logical SPAM 1.7(6) × 10⁻³ vs physical 2.4(8) × 10⁻³"],
          ["2022", "Postler et al. (Innsbruck)", "Two seven-qubit colour codes, trapped ions", "Logical CNOT and fault-tolerant T gate by magic-state teleportation", "Universal gate set on two logical qubits"],
          ["2024", "Paetznick, da Silva et al. (Microsoft, Quantinuum)", "[[7,1,3]] and [[12,2,4]] codes, trapped-ion QCCD", "Logical rates below physical, repeated correction", "9.8–500× and 4.7–800× lower than physical"],
          ["2025", "Google Quantum AI and collaborators, as cited by Le Régent", "Distance-7 surface code, 101 superconducting qubits", "Memory that improves with distance", "0.143% error per cycle; lifetime 2.4 × best physical qubit"],
        ],
      },
      after: [
        "Each row adds something this paper lacked: real-time feedback, a second logical qubit, logical error below physical error across repeated cycles, or a code family with a threshold. The Bacon–Shor code itself was not the route most groups took for scaling, because square Bacon–Shor codes stop improving beyond a certain size; the site’s Bacon–Shor dictionary entry explains why.",
      ],
    },
    {
      heading: "Common misreadings, and what was left open",
      body: [
        "Short reports on the paper sometimes compress it into a claim it does not make. The list below sets out the most frequent ones next to what the paper says, then the questions it left for later experiments.",
      ],
      bullets: [
        "Misreading: the logical qubit outlived its physical qubits. The paper reports the opposite for coherence time; break-even was claimed only for Z-basis preparation and measurement.",
        "Misreading: errors were corrected during the computation. Correction was computed afterwards from final measurements.",
        "Misreading: the magic states were fault-tolerant. They came from the non-fault-tolerant encoder; they passed the 92.4% threshold, and no distillation was run.",
        "Misreading: this was repeated quantum error correction. There was one round of stabilizer measurement in the stabilizer tests and none in the preparation and gate tests.",
        "Open then: mid-circuit measurement in an ion chain without disturbing the data, which needs chain splitting or shielding and recooling.",
        "Open then: a fault-tolerant two-qubit logical gate. The authors name a transversal CNOT between two Bacon–Shor qubits as the next step; Postler and co-authors showed a logical CNOT in a colour code in 2022.",
        "Open then: stabilizer measurements accurate enough to repeat. At 6–7% per stabilizer, repeated rounds would add more error than they remove.",
      ],
    },
  ],
  refs: [
    {
      title: "Fault-Tolerant Operation of a Quantum Error-Correction Code (arXiv:2009.11482)",
      url: "https://arxiv.org/abs/2009.11482",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: preprint title, eleven authors from Laird Egan to Christopher Monroe, submitted 24 September 2020, version 2 dated 7 January 2021, the 13-qubit Bacon–Shor encoding and the 0.6% and 0.3% headline figures. Also opened the full text at arxiv.org/pdf/2009.11482: device and gate fidelities, the stabilizer and gauge lists, the GHZ-block preparation argument, the version-2 values in the comparison table, the correction rule and the |H_y⟩_L bound.",
    },
    {
      title: "Fault-tolerant control of an error-corrected qubit",
      url: "https://www.nature.com/articles/s41586-021-03928-y",
      publisher: "Nature",
      note: "Opened 30 December 2026. Checked the published title, Nature volume 598, pages 281–286 (2021), DOI 10.1038/s41586-021-03928-y and the abstract figures of 13 trapped-ion qubits, 0.6% preparation and measurement error and 0.3% Clifford gate error.",
    },
    {
      title: "Fault-tolerant control of an error-corrected qubit (published version, PDF)",
      url: "https://iontrap.duke.edu/files/2025/03/s41586-021-03928-y.pdf",
      publisher: "Duke University ion trap group (copy of the Nature article)",
      note: "Opened 30 December 2026. Full published text: received 23 September 2020, accepted 18 August 2021, published online 4 October 2021; author affiliations including IonQ; all published values used on this page, among them the per-state preparation errors, 0.33(5)% vs 0.46(2)%, logical T2* of 26, 78 and 370 ms, the detection counts, the stabilizer test and the 6.4% and 6.9% stabilizer errors.",
    },
    {
      title: "Physicists achieve fault-tolerant control of an error-corrected qubit",
      url: "https://physicsworld.com/?p=98098",
      publisher: "Physics World (IOP Publishing)",
      note: "Opened 30 December 2026. News report by Maria Violaris, 19 November 2021: Egan’s statement that fault-tolerant control of a logical qubit had not been shown before, and the caveats that the logical-beats-physical point was not yet passed and that repeated correction needs mid-circuit detection.",
    },
    {
      title: "Operator Quantum Error Correcting Subsystems for Self-Correcting Quantum Memories (arXiv:quant-ph/0506023)",
      url: "https://arxiv.org/abs/quant-ph/0506023",
      publisher: "arXiv; published in Physical Review A 73, 012340 (2006)",
      note: "Opened 30 December 2026. Abstract page: single author Dave Bacon, submitted 2 June 2005, DOI 10.1103/PhysRevA.73.012340, the subsystem idea and the square and cubic lattice examples that gave the Bacon–Shor code.",
    },
    {
      title: "Subsystem fault tolerance with the Bacon-Shor code (arXiv:quant-ph/0610063)",
      url: "https://arxiv.org/abs/quant-ph/0610063",
      publisher: "arXiv; published in Physical Review Letters 98, 220502 (2007)",
      note: "Opened 30 December 2026. Abstract page: Panos Aliferis and Andrew W. Cross, the threshold lower bound of 1.94 × 10⁻⁴ for adversarial stochastic noise, and correction without entangled ancillas using two-qubit measurements.",
    },
    {
      title: "Direct measurement of Bacon-Shor code stabilizers (arXiv:1804.01127)",
      url: "https://arxiv.org/pdf/1804.01127",
      publisher: "arXiv; published in Physical Review A 98, 050301 (2018)",
      note: "Opened 30 December 2026. Full text, and the abstract page at arxiv.org/abs/1804.01127 for the DOI 10.1103/PhysRevA.98.050301 and the 3 April 2018 submission date: Muyuan Li, Daniel Miller and Kenneth R. Brown; one bare ancilla and six CNOTs per weight-6 stabilizer with gauge-aligned order; the 13-qubit layout; single-round pseudothresholds of about 0.9% (Bacon–Shor-13) and 0.15% (Surface-17) in their ion-trap model.",
    },
    {
      title: "Optimizing Stabilizer Parities for Improved Logical Qubit Memories (arXiv:2105.05068)",
      url: "https://arxiv.org/abs/2105.05068v1",
      publisher: "arXiv; published in Physical Review Letters 127, 240501 (2021)",
      note: "Opened 30 December 2026. Abstract page: Debroy, Egan, Noel and co-authors, submitted 11 May 2021; stabilizer sign choice against coherent idling noise and the factor of 4 improvement in a distance-3 logical memory on a trapped-ion machine.",
    },
    {
      title: "Realization of real-time fault-tolerant quantum error correction (arXiv:2107.07505)",
      url: "https://arxiv.org/abs/2107.07505",
      publisher: "arXiv (Quantinuum)",
      note: "Opened 30 December 2026. Abstract page: Ryan-Anderson and 16 co-authors, submitted 15 July 2021; [[7,1,3]] colour code on a ten-qubit trapped-ion QCCD machine, repeated syndrome measurement, logical SPAM 1.7(6) × 10⁻³ against physical 2.4(8) × 10⁻³.",
    },
    {
      title: "Demonstration of fault-tolerant universal quantum gate operations (arXiv:2111.12654)",
      url: "https://arxiv.org/abs/2111.12654",
      publisher: "arXiv; published in Nature (DOI 10.1038/s41586-022-04721-1)",
      note: "Opened 30 December 2026. Abstract page: Postler and co-authors at Innsbruck, submitted 24 November 2021; two seven-qubit colour-code logical qubits, a logical CNOT, and a fault-tolerant T gate by teleporting a flag-prepared magic state.",
    },
    {
      title: "Demonstration of logical qubits and repeated error correction with better-than-physical error rates (arXiv:2404.02280)",
      url: "https://arxiv.org/abs/2404.02280",
      publisher: "arXiv (Microsoft and Quantinuum)",
      note: "Opened 30 December 2026. Abstract page: Paetznick, da Silva, Ryan-Anderson and 29 others, submitted 2 April 2024; logical error rates 9.8 to 500 times below physical for [[7,1,3]] and 4.7 to 800 times below for [[12,2,4]], depending on post-selection.",
    },
    {
      title: "Awesome Quantum Computing Experiments: Benchmarking Experimental Progress Towards Fault-Tolerant Quantum Computation (arXiv:2507.03678)",
      url: "https://web3.arxiv.org/abs/2507.03678",
      publisher: "arXiv (review)",
      note: "Opened 30 December 2026. Abstract page: François-Marie Le Régent, submitted 4 July 2025, review of experimental progress across five platforms. Also opened the full text: Section 3.2 cites this paper among [[9,1,3]] Bacon–Shor demonstrations; Section 3.3.3 gives the 2025 distance-7 surface-code figures (0.143% per cycle, Λ = 2.14, lifetime 2.4 times the best physical qubit).",
    },
  ],
};
