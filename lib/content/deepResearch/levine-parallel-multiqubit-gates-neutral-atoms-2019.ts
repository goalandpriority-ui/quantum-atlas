import type { DeepProfile } from "../deepTypes";

export const levineParallelMultiqubitGatesNeutralAtoms2019Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Three kinds of number in one paper: raw, lower bound and SPAM-corrected",
      body: [
        "Almost every result in this paper is reported three times, and most confusion about it comes from mixing the three up. The raw value is what the detector counted. The lower bound subtracts the worst case for leakage, meaning atoms that ended up outside the two qubit levels, which the pushout readout can mistake for a qubit state; the authors bound it by running each measurement with and without the pushout pulse. The SPAM-corrected value then removes the errors made before the gate starts and after it ends, so that what remains describes the entangling operation itself.",
        "The table below collects the summary rows of the supplement’s Table S1, read in the full text on 30 December 2026. The Bell-state rows combine into a fidelity as F = ½(populations + coherence): for the raw data ½(97.6 + 94.2) = 95.9, for the lower bound ½(95.8 + 94.2) = 95.0, and for the corrected data ½(97.9 + 96.5) = 97.2. All three were recomputed in check.py.",
      ],
      table: {
        caption: "Summary rows of Table S1 of arXiv:1908.06101 (authors’ reported values, percent). The main text quotes the corrected entangling fidelity as at least 97.4(3)%, while this row gives 97.2.",
        headers: ["Quantity", "Raw", "Lower bound", "SPAM-corrected"],
        rows: [
          ["Bell-state populations p₀₀ + p₁₁", "97.6", "95.8", "97.9"],
          ["Bell-state coherence (parity amplitude)", "94.2", "94.2", "96.5"],
          ["Bell-state fidelity", "95.9", "95.0", "97.2"],
          ["CNOT truth table (4 inputs)", "95.4", "94.1", "96.5"],
          ["Toffoli truth table (8 inputs)", "90.3", "83.7", "87.0"],
          ["Toffoli limited tomography, X basis", "88.0", "81.5", "86.2"],
        ],
      },
      after: [
        "The 97.2 against 97.4 gap is small, less than one error bar of 0.3, but it is real in the text checked for this page. The abstract and main text say at least 97.4(3)%; the supplement’s derivation ends at 97.2(3)%. The next section shows that a simpler correction gives 97.3, so the headline sits within the spread of reasonable correction choices. This page quotes both rather than guess which one the authors meant as final.",
      ],
    },
    {
      heading: "How two global pulses and a phase jump make a controlled-Z",
      body: [
        "Only the state |1⟩ couples to the Rydberg level |r⟩, so the four computational states behave differently under the same global light. |00⟩ does nothing. |01⟩ and |10⟩ each behave like a single two-level atom driven at Rabi frequency Ω. |11⟩ is different because of the blockade: the doubly excited state |rr⟩ is shifted far out of resonance, so |11⟩ couples only to the symmetric state (|1r⟩ + |r1⟩)/√2, and it does so at the enhanced rate √2·Ω.",
        "With detuning Δ, a two-level system with coupling Ω′ oscillates at the generalised rate √(Ω′² + Δ²). The paper’s first pulse is chosen so that the |11⟩ system finishes exactly one full oscillation. A quick check with the published numbers: √(2 + 0.377371²) × 4.29268 = 6.28318, which is 2π to the fifth decimal place. The single-atom states move at √(1 + 0.377371²) × 4.29268 = 4.588 rad and are left partly in |r⟩ at the halfway point. The laser phase jump ξ = 3.90242 rad rotates the axis of the second pulse so that it brings them back to the ground state as well.",
        "Both kinds of state end where they started, each with a phase. The gate is a controlled-Z when φ₁₁ = 2φ₀₁ − π, because single-qubit Z rotations can remove φ₀₁ from each atom and what is left is a π phase on |11⟩ alone. A two-level simulation run for this page with the published Δ, ξ and τ returned each state with amplitude 1.000000 and phases that satisfy the condition to five decimal places. This site’s Neutral-Atom Qubits lesson runs a fuller simulation of the same pulse and works out its duration, so the timing arithmetic is not repeated here beyond the ratio: 2.732π/Ω against 4π/Ω means the global gate takes 68% of the time of the local sequence.",
      ],
      bullets: [
        "Step 1: global X(π/2) Raman pulse on all atoms prepared in |0⟩.",
        "Step 2: the two Rydberg pulses with the phase jump, 0.4 µs in total, with the tweezers switched off.",
        "Step 3: spin echo, a global X(π) followed by the 420 nm light alone, to cancel the light shift of that beam.",
        "Step 4: a short extra 420 nm pulse to remove the single-atom phase, then X(π/4) to rotate into the Bell state |Φ⁺⟩.",
      ],
    },
    {
      heading: "Worked example: undoing preparation and readout errors by hand",
      body: [
        "The correction rests on one equation from the supplement: F = P·F_c + (1 − P)·F_false. Here F is the measured fidelity, F_c the corrected one, P the probability that no SPAM error happened, and F_false the fidelity the measurement would report anyway in runs where a SPAM error did happen. If each atom has a SPAM error with probability ε, independently, then P = (1 − ε)ᴺ for N atoms.",
        "Step 1, the error per atom. The paper gives ε = 1.2%, made of 0.7% optical pumping error and 0.5% background loss. Step 2, the pair. P = 0.988² = 0.97614, which the paper rounds to 97.6(2)%. Step 3, the coherence. Coherence cannot be faked by a run with a SPAM error, so F_false is zero for it and C_c = C/P = 0.942/0.976 = 0.965, the 96.5% in Table S1. Step 4, the populations. Here F_false is not zero, because a failed preparation can still land in |00⟩ or |11⟩ by chance; the supplement reaches 97.9%, and solving the equation backwards from 95.8 and 97.9 implies F_false of about 0.1. Step 5, combine: ½(97.9 + 96.5) = 97.2.",
        "Now try the shortcut of dividing the lower bound by P with F_false = 0: 0.950/0.97614 = 0.9732. Assuming F_false = 0.1 gives 0.9708, and F_false = 0.25, the value for a completely random outcome on one of four states, gives 0.9671. So the corrected two-qubit number moves by about half a point depending on what one assumes about failed runs, which is larger than the quoted error bar of 0.3. That is the main reason to treat SPAM-corrected fidelities as estimates of gate quality rather than as measurements.",
        "The same arithmetic shows why the correction grows with cluster size. For three atoms P = 0.988³ = 0.9644, so a triplet loses 3.6% of its runs to SPAM before the gate does anything. Dividing the Toffoli lower bound by it gives 83.7/0.9644 = 86.8, close to the paper’s 87.0. For 10 atoms P would be 0.886, and for a 100-qubit register at the same ε it would be 0.299, which is one way to see why later work put so much effort into better preparation and readout.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (saved as listing.py). Input values are from Table S1 of arXiv:1908.06101.",
        lines: [
          "import numpy as np",
          "eps = 0.012                       # per-atom SPAM error",
          "for n in (2, 3):",
          "    print(f\"{n} atoms: P(no SPAM error) = {(1 - eps)**n:.4f}\")",
          "raw   = [90.3, 88.9, 87.4, 90.3, 90.4, 91.6, 90.3, 93.3]",
          "lower = [73.1, 82.6, 73.0, 86.7, 84.3, 91.6, 87.0, 91.0]",
          "corr  = [75.1, 86.2, 76.0, 90.0, 87.4, 95.7, 90.5, 95.0]",
          "for name, row in ((\"raw\", raw), (\"lower bound\", lower), (\"SPAM-corrected\", corr)):",
          "    print(f\"{name:15s} mean = {np.mean(row):.2f}%\")",
          "print(\"lower bound / P3   =\", round(np.mean(lower) / (1 - eps)**3, 2))",
          "worst = int(np.argmin(corr))",
          "print(\"weakest input      =\", format(worst, \"03b\"), corr[worst])",
          "# output:",
          "# 2 atoms: P(no SPAM error) = 0.9761",
          "# 3 atoms: P(no SPAM error) = 0.9644",
          "# raw             mean = 90.31%",
          "# lower bound     mean = 83.66%",
          "# SPAM-corrected  mean = 86.99%",
          "# lower bound / P3   = 86.75",
          "# weakest input      = 000 75.1",
        ],
      },
    },
    {
      heading: "The Toffoli truth table, input by input",
      body: [
        "A Toffoli gate flips the target only when both controls are 1. In this experiment the middle atom of each triplet is the target, because a Hadamard-like rotation on that atom turns the CCZ phase into a bit flip. The eight inputs were prepared with an average fidelity of 95.3(3)% before the gate ran. The table lists each input’s three values from Table S1 and the drop from raw to lower bound, which is the size of the leakage correction for that input.",
      ],
      table: {
        caption: "Toffoli truth-table fidelities per input from Table S1 of arXiv:1908.06101 (authors’ reported values, percent). The last column was computed for this page in check.py.",
        headers: ["Input", "Raw", "Lower bound", "SPAM-corrected", "Raw minus lower bound"],
        rows: [
          ["000", "90.3", "73.1", "75.1", "17.2"],
          ["001", "88.9", "82.6", "86.2", "6.3"],
          ["010", "87.4", "73.0", "76.0", "14.4"],
          ["011", "90.3", "86.7", "90.0", "3.6"],
          ["100", "90.4", "84.3", "87.4", "6.1"],
          ["101", "91.6", "91.6", "95.7", "0.0"],
          ["110", "90.3", "87.0", "90.5", "3.3"],
          ["111", "93.3", "91.0", "95.0", "2.3"],
          ["Average", "90.3", "83.7", "87.0", "6.7"],
        ],
      },
      after: [
        "Two patterns stand out. First, the raw numbers are fairly even, between 87.4 and 93.3, but the lower bounds are not. Inputs 000 and 010 lose 17.2 and 14.4 points to the leakage bound, so for them a large share of the apparently correct outputs could have come from atoms that left the qubit space and were read as the right answer. The paper reports the numbers without a per-input explanation, and this page does not offer one. Second, the averages in the bottom row match the paper’s headline Toffoli values to the stated precision, which confirms that 87.0 is a plain mean of the eight corrected entries.",
        "A truth table only tests that |abc⟩ goes to the right basis state. A gate that applied the right flips but put a wrong phase on, say, |111⟩ would score perfectly. That is why the authors added limited tomography in the X basis, where phase errors show up as wrong outcomes, and the 86.2% result there says the phases were about as good as the populations. Neither test is a full process fidelity, which would need many more measurement settings.",
      ],
    },
    {
      heading: "Worked example: one shaped pulse against six two-qubit gates",
      body: [
        "Why build a three-qubit gate from one optimized pulse rather than from two-qubit gates? The textbook decomposition of a Toffoli uses six CNOTs plus single-qubit gates, as this site’s Toffoli and Fredkin Gates lesson derives. Suppose each two-qubit gate had this paper’s corrected fidelity and errors simply multiplied. Then six gates at 97.4% give 0.974⁶ = 0.854, and at the supplement’s 97.2% they give 0.972⁶ = 0.843. In time, six gates at 0.4 µs come to 2.4 µs before any single-qubit pulses, against 1.2 µs for the single CCZ pulse.",
        "The comparison has two caveats that keep it an illustration. The measured 87.0% is a truth-table fidelity, which ignores phases, while multiplying gate fidelities estimates something closer to a full fidelity, so the two numbers are not the same kind of quantity. And in a straight line of three atoms the two edge atoms barely interact, so a decomposition that needs a CNOT between the controls would need extra swaps, which makes the chained count worse than six. Both caveats point the same way: the single pulse is shorter, and the chained version would not have done better.",
        "The triplet geometry can be checked from the paper’s two interaction numbers. The Rydberg interaction between two atoms in the same S state falls as 1/R⁶ with distance R. If the triplet is evenly spaced, the edge atoms are twice as far apart as neighbours, so their interaction should be 24 MHz/2⁶ = 0.375 MHz. The paper gives 2π × 0.4 MHz. Turned around, (24/0.4)^(1/6) = 1.98, so the edge atoms sit about twice the neighbour spacing apart, as expected for a line. The paper does not give the spacing in micrometres, so this is a consistency check, not a measurement.",
        "It also explains the authors’ remark that the CCZ pulse is limited by the next-nearest-neighbour interaction. Neighbours are firmly blockaded, with an interaction of about 6.9 times Ω. The edge pair sees only 0.4/3.5 = 0.11 times Ω, so they are neither blockaded nor free. A pulse designed for an ideal case would see that small, unwanted shift as an error, which is why the pulse had to be found numerically for the real geometry.",
      ],
    },
    {
      heading: "What running gates in parallel does to an error budget",
      body: [
        "The paper’s title stresses parallel gates, and parallelism changes how gate errors add up. If one pair’s gate succeeds with probability F, a layer that applies the gate to five pairs at once succeeds with F⁵, and a circuit of k such layers with F⁵ᵏ. The table counts how many layers fit before the whole-circuit success falls to one half, a rough way to picture usable depth. The 2019 rows use this paper’s numbers; the later rows use other groups’ reported figures, and the counts are illustrations that ignore single-qubit gates, idling and readout.",
      ],
      table: {
        caption: "Layers of two-qubit gates before the product of gate fidelities reaches 0.5, k = ln 0.5 / ln F per pair and ln 0.5 / ln F⁵ for five pairs per layer. Computed for this page in check.py on 30 December 2026; fidelities are each source’s reported values.",
        headers: ["Two-qubit fidelity F", "Source", "Layers, one pair", "Five-pair layer fidelity", "Layers, five pairs"],
        rows: [
          ["97.2%", "Levine et al. 2019, supplement", "24.4", "0.868", "4.9"],
          ["97.4%", "Levine et al. 2019, main text", "26.3", "0.877", "5.3"],
          ["99.35%", "Radnaev et al. 2025", "106.3", "0.968", "21.3"],
          ["99.5%", "Evered et al. 2023", "138.3", "0.975", "27.7"],
          ["99.73%", "Radnaev et al. 2025, excluding atom loss", "256.4", "0.987", "51.3"],
        ],
      },
      after: [
        "The point of the table is the ratio between columns, not the absolute depths. Doing more gates per layer is exactly what makes a computer fast, and it also multiplies the error per layer by the number of gates. A five-pair layer at 97.4% already loses about 12% of runs. Parallel global gates are only worth having if the per-gate error falls as the number of parallel gates grows, which is the direction the field then took.",
      ],
    },
    {
      heading: "From 73% to 99.7%: neutral-atom gates before and after this paper",
      body: [
        "Placing the paper in its sequence shows what it changed. Before it, Rydberg gates on hyperfine qubits sat in the 70s; it brought them to the mid-90s with a protocol that needs no single-atom beam during the entangling step. The four years after it brought the error down by about another factor of five, mostly through better lasers, a time-optimal pulse and closer atoms, by the later papers’ own accounts.",
      ],
      table: {
        caption: "Selected results, from the arXiv abstract pages and full texts opened on 30 December 2026. Values are as reported by each source’s authors; different papers use different fidelity measures, so the column is not a strict ranking.",
        headers: ["Year", "Authors", "What was shown", "Reported figure"],
        rows: [
          ["2000", "Jaksch, Cirac, Zoller and others", "Proposal of fast Rydberg gates for neutral atoms", "Theory, no fidelity"],
          ["2010", "Isenhower, Saffman and others", "Neutral-atom CNOT, atoms over 8 µm apart", "F = 0.73 and 0.72"],
          ["2018", "Levine, Keesling and others", "Entangled state of two Rydberg atom qubits", "0.97(3)"],
          ["2019", "Levine, Keesling and others (this paper)", "Global two-pulse CZ on five pairs; Toffoli on four triplets", "At least 97.4(3)% SPAM-corrected; Toffoli at least 87.0(4)%"],
          ["2019", "Graham, Saffman and others", "Rydberg CZ in a 2D array of 121 sites", "Bell fidelity 0.86(2), 0.88 SPAM-corrected"],
          ["2022", "Jandura and Pupillo", "Time-optimal global CZ and C₂Z pulses", "CZ length 7.612/Ω against 8.585/Ω (theory)"],
          ["2023", "Evered, Bluvstein and others", "Single-pulse time-optimal CZ on up to 60 atoms", "99.5%; CCZ 97.9(2)% from a GHZ fit"],
          ["2025", "Radnaev and 57 others", "Individually addressed gates with non-destructive readout", "CZ 99.35(4)%; 99.73(3)% excluding loss"],
        ],
      },
      after: [
        "Two of these rows connect directly to this paper. Jandura and Pupillo compare their pulse with a global gate of length 8.58536/Ω, which is twice this paper’s 4.29268, and find theirs about 10% faster; the arithmetic is 1 − 7.6115/8.5854 = 11.3%, so their rounding is conservative. At this paper’s Ω = 2π × 3.5 MHz that would shorten the gate from about 390 ns to about 346 ns. Evered and colleagues describe their own pulse as a single laser pulse rather than a discrete phase jump between two pulses, cite the earlier benchmark as about 97.5%, and report a raw Bell-state fidelity of 98.0(2)%, about 2 points above this paper’s raw 95.9(2)%.",
      ],
    },
    {
      heading: "Readings of the 97.4% that the paper does not support",
      body: [
        "The number is short and memorable, and it is easy to quote without its qualifiers. These are the readings that go beyond what was measured.",
      ],
      bullets: [
        "That it is a raw fidelity. It is SPAM-corrected; the raw Bell-state fidelity was 95.9(2)% and the rigorous lower bound 95.0(2)%.",
        "That it is a benchmarked gate error comparable with randomized benchmarking numbers from other platforms. It comes from one application of the gate inside a Bell-state preparation, with single-qubit pulses included.",
        "That it is an average gate fidelity. If the 97.2% were an entanglement fidelity of a simple depolarizing channel on two qubits, the matching average gate fidelity would be (4 × 0.972 + 1)/5 = 0.978. The conversion is shown only to illustrate that the two measures differ; the paper does not make it.",
        "That 87% describes a working Toffoli. It is a truth-table fidelity with two inputs near 75%, which the authors present as a proof of principle.",
        "That the gate ran across a large array. It ran on five isolated pairs in one dimension; gates between clusters were not part of the experiment.",
        "That this was the first neutral-atom entangling gate. Two-qubit Rydberg gates had been demonstrated in 2010, and the paper cites that earlier work.",
      ],
    },
    {
      heading: "The authors’ to-do list and what became of it",
      body: [
        "The paper closes with a short list of what would improve the gates and where the platform could go. Most of the items were taken up within five years, and the results are worth reading against the list, with the caution that each later number is its own group’s report.",
      ],
      bullets: [
        "Colder atoms and more laser power, to reduce thermal dephasing and scattering. Evered and colleagues in 2023 list Rydberg decay, intermediate-state scattering and a Rydberg dephasing time of about 3 µs, partly from finite temperature, among their remaining errors at 99.5%.",
        "Better vacuum and state preparation, to cut the 0.5% background loss and 0.7% pumping error that drive the SPAM correction here.",
        "Non-destructive readout instead of pushout. Radnaev and colleagues report non-destructive readout with 0.9(3)% loss for alkali-atom qubits.",
        "Two- and three-dimensional arrays. Graham, Saffman and colleagues worked in a 2D array the same year, and Bluvstein and colleagues in 2022 moved entangled atoms around a 2D array to prepare a 7-qubit Steane code state, a 19-qubit surface code and a 24-qubit toric code state.",
        "Error correction and fault tolerance. Bluvstein and colleagues in 2023 ran up to 48 logical qubits on up to 280 physical atoms, with 228 logical two-qubit gates and 48 logical CCZ gates.",
      ],
      after: [
        "Two questions from the paper remain open in the form it posed them. The first is how far global control can go: later records use both global pulses and individually addressed ones, and there is no settled answer on which scales better. The second is native multi-qubit gates. A CCZ in one pulse is attractive for algorithms such as the oracle in Grover’s search, which is built from multi-controlled gates, but by 2023 the best reported three-qubit gate, 97.9(2)% from Evered and colleagues’ GHZ-state fit, was still well below the two-qubit gates on the same machine.",
      ],
    },
  ],
  refs: [
    {
      title: "Parallel implementation of high-fidelity multi-qubit gates with neutral atoms (arXiv:1908.06101)",
      url: "https://arxiv.org/abs/1908.06101",
      publisher: "arXiv (H. Levine, A. Keesling, G. Semeghini, A. Omran, T. T. Wang, S. Ebadi, H. Bernien, M. Greiner, V. Vuletić, H. Pichler and M. D. Lukin), 2019",
      note: "Opened 30 December 2026. Confirmed the title and the eleven authors, submission on 16 August 2019 and version 2 of 20 August 2019, the DOI 10.1103/PhysRevLett.123.170503, and the abstract’s Bell-state fidelity of at least 95.0(2)%, gate fidelity of at least 97.4(3)% over five pairs, global coupling and Toffoli demonstration.",
    },
    {
      title: "Parallel implementation of high-fidelity multi-qubit gates with neutral atoms, full text with supplement",
      url: "https://arxiv.org/pdf/1908.06101",
      publisher: "arXiv, 2019",
      note: "Opened 30 December 2026. Read the full text for: the affiliations; the 5S₁/₂ F=1 and F=2 qubit levels 6.83 GHz apart and the 70S₁/₂ Rydberg state; Ω ≈ 2π × 3.5 MHz and interactions of 2π × 24 MHz and 2π × 0.4 MHz; Δ/Ω = 0.377371, ξ = 3.90242, Ωτ = 4.29268 and 2.732π/Ω against 4π/Ω; the Bell-state, CNOT and Toffoli values; the SPAM model with ε = 1.2(1)%; every row of Table S1, including the corrected Bell-state fidelity of 97.2(3)%; the 1.2 µs RedCRAB CCZ pulse; and the outlook.",
    },
    {
      title: "Fast quantum gates for neutral atoms (quant-ph/0004038)",
      url: "https://arxiv.org/abs/quant-ph/0004038",
      publisher: "arXiv (D. Jaksch, J. I. Cirac, P. Zoller, S. L. Rolston, R. Côté and M. D. Lukin), 2000; Physical Review Letters 85, 2208",
      note: "Opened 30 December 2026. Checked the authors, the 2000 dates, the DOI, and that the abstract proposes several fast two-qubit gate schemes using Rydberg dipole interactions, with gate times short compared with the atoms’ motion in the trap.",
    },
    {
      title: "Demonstration of a neutral atom controlled-NOT quantum gate (arXiv:0907.5552)",
      url: "https://arxiv.org/abs/0907.5552",
      publisher: "arXiv (L. Isenhower, E. Urban, X. L. Zhang, A. T. Gill, T. Henage, T. A. Johnson, T. G. Walker and M. Saffman), 2009; Physical Review Letters 104, 010503 (2010)",
      note: "Opened 30 December 2026. Checked the authors, the journal reference, CNOT fidelities of 0.73 and 0.72 for two protocols, and the atom separation of more than 8 µm.",
    },
    {
      title: "High-fidelity control and entanglement of Rydberg atom qubits (arXiv:1806.04682)",
      url: "https://arxiv.org/abs/1806.04682",
      publisher: "arXiv (H. Levine, A. Keesling, A. Omran, H. Bernien, S. Schwartz, A. S. Zibrov, M. Endres, M. Greiner, V. Vuletić and M. D. Lukin), 2018",
      note: "Opened 30 December 2026. Checked the authors, the 12 June 2018 submission, the PRL DOI, the two-atom entangled-state fidelity of 0.97(3), and that the abstract credits improved coherence to reduced laser phase noise.",
    },
    {
      title: "Rydberg mediated entanglement in a two-dimensional neutral atom qubit array (arXiv:1908.06103)",
      url: "https://arxiv.org/abs/1908.06103",
      publisher: "arXiv (T. M. Graham, M. Kwon, B. Grinkemeyer, Z. Marra, X. Jiang, M. T. Lichtman, Y. Sun, M. Ebert and M. Saffman), 2019; Physical Review Letters 123, 230501",
      note: "Opened 30 December 2026. Checked the 16 August 2019 submission, the journal reference, the 121-site two-dimensional array, and Bell-state fidelities of 0.86(2) observed, 0.88 SPAM-corrected and 0.89 corrected for single-qubit errors.",
    },
    {
      title: "Time-Optimal Two- and Three-Qubit Gates for Rydberg Atoms (full text)",
      url: "https://arxiv.org/pdf/2202.00903",
      publisher: "arXiv (S. Jandura and G. Pupillo), 2022; Quantum, DOI 10.22331/q-2022-05-13-712",
      note: "Opened 30 December 2026. Read the full text for: the time-optimal global CZ length 7.612/Ω (Table 1: 7.6114828), the comparison global CZ of length 8.58536/Ω and the statement that the new pulse is about 10% faster and the earlier one already close to the minimum, and C₂Z lengths of 16.43/Ω and 16.53/Ω against 6π/Ω.",
    },
    {
      title: "High-fidelity parallel entangling gates on a neutral atom quantum computer (full text)",
      url: "https://arxiv.org/pdf/2304.05420",
      publisher: "arXiv (S. J. Evered, D. Bluvstein, M. Kalinowski and 12 others), 2023; Nature, DOI 10.1038/s41586-023-06481-y",
      note: "Opened 30 December 2026. Read the full text for: the single-pulse time-optimal CZ in place of a phase jump between two pulses, the earlier benchmark given as about 97.5%, raw Bell-state fidelity 98.0(2)%, CZ fidelities of 99.52(4)%, 99.54(2)% and 99.48(2)% on 60 atoms, the CCZ fidelity of 97.9(2)% from a GHZ fit, and the listed error sources including a Rydberg dephasing time of 3 µs.",
    },
    {
      title: "A quantum processor based on coherent transport of entangled atom arrays (arXiv:2112.03923)",
      url: "https://arxiv.org/abs/2112.03923",
      publisher: "arXiv (D. Bluvstein, H. Levine, G. Semeghini, T. T. Wang and 8 others), 2021; Nature 604, 451–456 (2022)",
      note: "Opened 30 December 2026. Checked the journal reference and that the abstract reports moving entangled atoms to prepare a 7-qubit Steane code state, a 19-qubit surface code and a 24-qubit toric code state.",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays (arXiv:2312.03982)",
      url: "https://arxiv.org/abs/2312.03982",
      publisher: "arXiv (D. Bluvstein, S. J. Evered, A. A. Geim and 18 others), 2023; DOI 10.1038/s41586-023-06927-3",
      note: "Opened 30 December 2026. Checked the authors, the 7 December 2023 submission, and the abstract’s figures: up to 280 physical qubits, up to 48 logical qubits, surface-code distance from 3 to 7, 228 logical two-qubit gates and 48 logical CCZ gates.",
    },
    {
      title: "A universal neutral-atom quantum computer with individual optical addressing and non-destructive readout (arXiv:2408.08288)",
      url: "https://arxiv.org/abs/2408.08288",
      publisher: "arXiv (A. G. Radnaev, W. C. Chung, D. C. Cole and 55 others), 2024; PRX Quantum 6, 030334 (2025)",
      note: "Opened 30 December 2026. Checked the 58-author list including M. Saffman, the journal reference, the CZ fidelity of 99.35(4)%, 99.73(3)% excluding atom-loss events, the local RZ fidelity of 99.902(8)% and the non-destructive readout loss of 0.9(3)%.",
    },
    {
      title: "Neutral Atom Quantum Computing Hardware: Performance and End-User Perspective (arXiv:2304.14360)",
      url: "https://arxiv.org/abs/2304.14360",
      publisher: "arXiv (K. Wintersperger, F. Dommert, T. Ehmer and 7 others), 2023; DOI 10.1140/epjqt/s40507-023-00190-1",
      note: "Opened 30 December 2026. Checked the authors and dates, and that this review covers state preparation, connectivity, gate fidelities, native gate sets, qubit stability and execution times of neutral-atom hardware from an industry user’s view; used as background for the platform overview, not for specific numbers.",
    },
  ],
};
