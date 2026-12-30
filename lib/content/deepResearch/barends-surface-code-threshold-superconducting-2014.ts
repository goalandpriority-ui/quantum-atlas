import type { DeepProfile } from "../deepTypes";

export const barendsSurfaceCodeThresholdSuperconducting2014Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The five-qubit claim, stated with its conditions",
      body: [
        "The title says the circuits are “at the surface code threshold for fault tolerance”. Read against the arXiv full text, which was opened for this page, the claim has a precise shape. It is a claim about measured average gate errors on one chip, compared with an error rate taken from surface-code simulations, and it rests on five separate pieces.",
      ],
      bullets: [
        "What was measured: the average fidelity of each single-qubit gate on each of five qubits, and of the CZ gate on each of the four neighbouring pairs, all by Clifford and interleaved randomized benchmarking.",
        "What was compared: those fidelities against a nominal surface-code threshold fidelity of 0.99 per step, the figure the supplement quotes from the literature.",
        "What was checked around them: that gates on neighbouring and next-nearest qubits do not raise each other’s error by more than 2 × 10⁻⁴ per Clifford, and where the CZ error comes from.",
        "What was simulated: surface-code arrays of 5 × 5, 9 × 9 and 13 × 13 qubits with the chip’s error rates, giving the same logical error rate at every size.",
        "What was demonstrated as a whole-chip test: Bell and GHZ states on two to five qubits, made from the benchmarked gates and checked by tomography.",
      ],
      after: [
        "Two things are absent from the list, and their absence matters for how the paper should be quoted. No stabilizer was measured and no error was corrected; and the chip is one-dimensional, while the surface code needs a square grid. The authors are direct about the second point, calling the two-dimensional grid mostly a significant engineering challenge. The paper’s contribution is that, for the first time on a multi-qubit superconducting chip, no single operation was obviously too poor for the code.",
      ],
    },
    {
      heading: "The Xmon line and its gate timings",
      body: [
        "The supplement lists the chip’s parameters qubit by qubit. The table collects the ones that shape the gates. Idle frequencies alternating near 5.5 and 4.7 GHz keep neighbours roughly 0.8 GHz apart, so the 30 MHz design coupling produces only about 0.3 MHz of effective interaction when nothing is happening; a CZ gate works by temporarily removing that detuning. The anharmonicity of −212 to −226 MHz sets how close the |2⟩ level is, which matters both for leakage during fast single-qubit pulses and for the |11⟩–|02⟩ crossing the CZ uses.",
      ],
      table: {
        caption: "Device parameters reported by Barends and colleagues (arXiv:1402.4848 full text and supplement, read 30 December 2026). Values are the authors’ for this chip in 2014.",
        headers: ["Qubit or pair", "f10 at zero flux (GHz)", "Anharmonicity (MHz)", "π pulse (ns)", "Hadamard (ns)", "CZ with right neighbour (ns)", "Coupling to right neighbour g/2π (MHz)"],
        rows: [
          ["Q0", "5.805", "−217", "20", "40", "45", "27.7"],
          ["Q1", "5.238", "−226", "20", "40", "43", "30.8"],
          ["Q2", "5.780", "−214", "12", "24", "43", "30.4"],
          ["Q3", "5.060", "−212", "18", "30", "38", "30.9"],
          ["Q4", "5.696", "−223", "12", "24", "none (end of line)", "none"],
        ],
      },
      after: [
        "Z rotations took 10 ns on every qubit, done by a brief frequency shift rather than a microwave pulse. Typical energy-relaxation times were 20–40 µs, with a fast dephasing time of order 10 µs, and the supplement models slower Gaussian dephasing as 1/f flux noise. Hahn echo pulses on idling qubits suppress the slow part in multi-qubit sequences. Crosstalk between flux lines was 1–2% before compensation and below 10⁻⁴ after it, a step that matters more than its size suggests, because uncompensated frequency shifts on neighbours would look like phase errors on every gate.",
        "The CZ gate itself is a frequency excursion of one qubit toward the point where |11⟩ meets |02⟩. Martinis and Geller’s companion paper explains how to shape the excursion so that the system follows the avoided crossing adiabatically and returns with a conditional phase of π, and argues that with realistic waveforms the non-adiabatic error can fall below 10⁻⁴. On the chip, the leakage term was 0.0015, one of the four terms of the error budget discussed below.",
      ],
    },
    {
      heading: "Worked example: reading qubit Q2’s benchmarking curves",
      body: [
        "Figure 2 of the paper shows single-qubit benchmarking on qubit Q2, and the caption gives one number: a reference error per Clifford of r = 0.0011, “consistent with” a gate fidelity of 0.9994. This example traces how that conversion works and what the curves behind it look like, using the paper’s own values. A different two-qubit worked example, converting the CZ decay of Figure 3, is on this site’s randomized benchmarking algorithm page and is not repeated here.",
        "Step 1, the gates per Clifford. A random single-qubit Clifford is one of 24 rotations that map the Bloch sphere’s six axis points onto each other. The supplement builds each from the physical gates I, ±X/2, ±Y/2, ±X and ±Y and states that 45 gates are used across the 24 Cliffords. Counting the identity as one gate, the four groups of its Table S6 contribute 4 gates (the Paulis), 16 (the eight 2π/3 rotations, two pulses each), 10 (the six π/2 rotations) and 14 (the six Hadamard-like rotations), plus 1 for the identity: 45 in all, and 45/24 = 1.875 gates per Clifford. The listing below rebuilds the 24 sequences, checks that they are 24 different rotations, and counts the pulses.",
        "Step 2, from error to decay constant. For d-dimensional benchmarking the paper uses r = (1 − p)(d − 1)/d. With d = 2 this is r = (1 − p)/2, so p = 1 − 2r = 1 − 0.0022 = 0.9978 per Clifford. The survival probability after m Cliffords is A·pᵐ + B, where A and B absorb preparation and readout errors. The curve falls to 1/e of its starting height after −1/ln p = 454 Cliffords, which is why the paper ran sequences up to about 500.",
        "Step 3, from Clifford to gate. Dividing by 1.875 gives 0.0011/1.875 = 5.87 × 10⁻⁴ per physical gate, so a fidelity of 0.99941, which the paper rounds to 0.9994. This division assumes every physical gate in a Clifford contributes equally, which is why the paper also measures the gates one at a time.",
        "Step 4, one interleaved gate. Table S2 gives Q2’s X gate a fidelity of 0.9992, an error of r_X = 0.0008. Interleaved benchmarking defines r_X = (1 − p_X/p_ref)(d − 1)/d, so p_X/p_ref = 1 − 2 × 0.0008 = 0.9984 and the interleaved decay constant is p_X = 0.9978 × 0.9984 = 0.99620. That curve falls to 1/e after 263 Cliffords instead of 454. The table shows both curves at five lengths with A = B = 0.5 chosen as an illustration; the gap between the two curves at m = 250 is about 0.095 in survival probability, large enough to measure, which is the whole design idea of the interleaved method.",
      ],
      table: {
        caption: "Survival probability for Q2’s reference and X-interleaved benchmarking curves, from the paper’s r_ref = 0.0011 and F_X = 0.9992, with A = B = 0.5 as an illustration. Computed for this page, 30 December 2026.",
        headers: ["Sequence length m (Cliffords)", "Reference pᵐ", "Reference survival", "X-interleaved pᵐ", "X-interleaved survival"],
        rows: [
          ["0", "1.0000", "1.0000", "1.0000", "1.0000"],
          ["50", "0.8957", "0.9479", "0.8268", "0.9134"],
          ["100", "0.8023", "0.9012", "0.6836", "0.8418"],
          ["250", "0.5766", "0.7883", "0.3864", "0.6932"],
          ["500", "0.3325", "0.6662", "0.1493", "0.5746"],
        ],
      },
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (saved with this page’s checks). Output: distinct Cliffords: 24; pulses in table: 45, per Clifford: 1.875; error per Clifford 0.0011 -> per gate: 0.000587.",
        lines: [
          "import numpy as np",
          "def R(ax, th):  # rotation by angle th about x or y",
          "    P = np.array([[0, 1], [1, 0]]) if ax == 'X' else np.array([[0, -1j], [1j, 0]])",
          "    return np.cos(th/2)*np.eye(2) - 1j*np.sin(th/2)*P",
          "G = {'I': np.eye(2)}",
          "for ax in 'XY':",
          "    G[ax], G['-'+ax] = R(ax, np.pi), R(ax, -np.pi)",
          "    G[ax+'/2'], G['-'+ax+'/2'] = R(ax, np.pi/2), R(ax, -np.pi/2)",
          "table = ['I', 'X', 'Y', 'Y X',",
          "  'X/2 Y/2', 'X/2 -Y/2', '-X/2 Y/2', '-X/2 -Y/2',",
          "  'Y/2 X/2', 'Y/2 -X/2', '-Y/2 X/2', '-Y/2 -X/2',",
          "  'X/2', '-X/2', 'Y/2', '-Y/2', '-X/2 Y/2 X/2', '-X/2 -Y/2 X/2',",
          "  'X Y/2', 'X -Y/2', 'Y X/2', 'Y -X/2', 'X/2 Y/2 X/2', '-X/2 Y/2 -X/2']",
          "def key(U):  # remove the global phase, then round",
          "    k = np.argmax(np.abs(U.flatten()) > 1e-9)",
          "    return tuple(np.round((U / (U.flatten()[k] / abs(U.flatten()[k]))).flatten(), 6))",
          "mats = [np.linalg.multi_dot([np.eye(2)] + [G[g] for g in reversed(s.split())]) for s in table]",
          "pulses = sum(len(s.split()) for s in table)",
          "print('distinct Cliffords:', len({key(U) for U in mats}))",
          "print('pulses in table:', pulses, ' per Clifford:', pulses / len(table))",
          "print('error per Clifford 0.0011 -> per gate:', round(0.0011 / (pulses / len(table)), 6))",
        ],
      },
      after: [
        "The sequences in the listing follow the four groups the supplement describes; the exact order of pulses inside a sequence can differ between papers without changing the count. The same conversion run on other qubits shows the spread: Table S2 puts all of Q2’s single-qubit gates between 0.9991 and 0.9998, and the five-qubit average over all gates is 0.9992 with a standard deviation the authors give as about 5 × 10⁻⁵.",
      ],
    },
    {
      heading: "How many measurements a four-digit fidelity needs",
      body: [
        "Quoting 0.9992 rather than 0.999 claims a resolution of about 10⁻⁴ in gate error. The paper states that it used 40 random sequences per length for single-qubit benchmarking; the number of repetitions of each sequence is not something this page relies on. To see what resolution such a design can deliver, the curves of the worked example were simulated with eight lengths from 1 to 500 Cliffords, 40 sequences per length and a chosen number of shots per sequence, then fitted with A·pᵐ + B, 300 times over. The noise model is plain depolarizing noise at the paper’s Q2 rates, with A = 0.48 and B = 0.5; all of these settings are illustrations.",
      ],
      table: {
        caption: "Spread of the fitted reference error and interleaved X-gate error in a synthetic benchmarking experiment with the paper’s Q2 values (true r_ref = 0.0011, true r_X = 0.0008). Median and 95% range over 300 simulated experiments. Computed for this page with NumPy 2.5.3 and SciPy 1.18.1, 30 December 2026.",
        headers: ["Shots per sequence", "Total shots, both curves", "Fitted r_ref, median (95% range)", "Fitted r_X, median (95% range)", "Implied X fidelity range"],
        rows: [
          ["100", "64,000", "0.00109 (0.00081–0.00137)", "0.00082 (0.00045–0.00120)", "0.99880–0.99955"],
          ["1,000", "640,000", "0.00110 (0.00101–0.00119)", "0.00079 (0.00068–0.00091)", "0.99909–0.99933"],
          ["10,000", "6,400,000", "0.00110 (0.00107–0.00113)", "0.00080 (0.00076–0.00084)", "0.99916–0.99924"],
        ],
      },
      after: [
        "The interleaved error is always less certain than the reference error, because it is computed from the ratio of two fitted decays and inherits the uncertainty of both. In this model, telling 0.9992 apart from 0.9990 or 0.9994 with confidence takes something like 10⁶ shots per gate per qubit. That is cheap on a superconducting chip, where a sequence of a few hundred gates takes microseconds, and it is one reason benchmarking became the default there. It is also a reminder that the fourth digit of a reported fidelity is a statistical statement whose error bar should be read alongside it; the paper gives ±0.0004 to ±0.0006 on each CZ fidelity for that reason.",
        "Statistical precision is not the only limit. The fit assumes the decay is a single exponential, which holds when the noise is the same for every Clifford; gate-dependent or coherent errors change the meaning of the fitted number, as the misquotation section below explains. A tight error bar on r does not make r a worst-case error.",
      ],
    },
    {
      heading: "Where the CZ error went: the budget checked against the second benchmarking run",
      body: [
        "The supplement’s Table S5 splits the CZ error into four parts. Decoherence is measured by idling both qubits for the length of the gate; control error by applying the frequency pulse to Q2 with Q3 moved out of the way, so that no conditional phase is acquired; leakage by a Ramsey-type filter. The four entries are 0.0017 (decoherence on Q2, given as a lower bound), 0.0022 (decoherence on Q3), 0.0017 (single-qubit phase error, an upper bound) and 0.0015 (leakage), with shares of 24%, 31%, 24% and 21%.",
        "The entries add to 0.0071, which is larger than the 0.0056 error of the best CZ quoted in the main text. The difference is explained by the supplement itself. The caption of its Figure S5 reports a separate benchmarking run of the CZ, with a reference error per two-qubit Clifford of 0.0198 and an interleaved value of 0.0269. Putting those through the interleaved formula with d = 4, computed for this page: p_ref = 1 − (4/3) × 0.0198 = 0.9736, p_CZ = 1 − (4/3) × 0.0269 = 0.96413, and r_CZ = (3/4)(1 − 0.96413/0.9736) = 0.0073. The budget’s 0.0071 matches that run to within 3%, so the budget describes the gate as it was on that day, not the best run in Figure 3.",
      ],
      table: {
        caption: "CZ error budget from Table S5 of Barends and colleagues, set beside two simple estimates computed for this page (30 December 2026). The T1-only estimate uses amplitude damping on both qubits for 43 ns with T1 from 20 to 40 µs.",
        headers: ["Term", "Reported value (Table S5)", "Share of 0.0071", "Estimate for comparison"],
        rows: [
          ["Decoherence, Q2", "≥ 0.0017", "24%", "Both qubits together, T1 only: 0.00086–0.00172"],
          ["Decoherence, Q3", "0.0022", "31%", "(included in the line above)"],
          ["Single-qubit phase error", "≤ 0.0017", "24%", "Reducible with conventional microwave techniques, per the authors"],
          ["Leakage to |02⟩", "0.0015", "21%", "Reducible by slightly longer gates, per the authors"],
          ["Sum", "0.0071", "100%", "Second benchmarking run (Fig. S5): 0.0073"],
        ],
      },
      after: [
        "The T1-only estimate uses the standard relation between entanglement fidelity and average fidelity, F_avg = (d·F_e + 1)/(d + 1), with each qubit damped by γ = 1 − exp(−t/T1). For one qubit this gives the familiar error t/(3T1). For the CZ’s two qubits over 43 ns it gives 0.86 × 10⁻³ at T1 = 40 µs and 1.72 × 10⁻³ at 20 µs, about 22–44% of the 0.0039 the paper attributes to decoherence. The rest must come from dephasing, including dephasing while one qubit sits at a lower, more flux-sensitive frequency during the excursion; the paper’s budget does not split it further.",
        "The same arithmetic for single-qubit gates is revealing. A 20 ns pulse with T1 between 20 and 40 µs has a T1-limited error of 1.7–3.3 × 10⁻⁴; adding exponential dephasing with a 10 µs time contributes t/(3Tφ) = 6.7 × 10⁻⁴. The measured average error, 8 × 10⁻⁴, lies between the T1-only value and the sum of the two (8.4 × 10⁻⁴ to 1.0 × 10⁻³), which suggests that single-qubit gates on this chip were already close to their coherence limit. Treating the dephasing as exponential overstates it for a short gate if the noise is partly Gaussian, so this is an upper-end estimate for illustration.",
        "The budget’s practical message, which the authors draw themselves, is that roughly half the CZ error was control error that better calibration and slightly longer gates could remove, while the other half needed better materials.",
      ],
    },
    {
      heading: "What “at threshold” means in Fowler’s scaling formula",
      body: [
        "The authors’ phrase rests on their simulation finding the same logical error for three array sizes. A simple formula makes clear why that is the signature of threshold. Fowler, Mariantoni, Martinis and Cleland’s 2012 guide fits the surface code’s logical error per round as P_L ≈ 0.03 (p/p_th)^d_e, with d_e = (d + 1)/2 for odd code distance d and p_th = 0.57% in their model, and applies it for p below p_th. Each increase of d by 2 multiplies P_L by p/p_th; its inverse is the suppression factor later called Λ.",
        "The array sizes the paper simulated are consistent with Fowler’s planar layout, in which a distance-d code uses a (2d − 1) × (2d − 1) array of data and measurement qubits: 5 × 5, 9 × 9 and 13 × 13 correspond to distances 3, 5 and 7, computed for this page. The table applies the formula to several per-step error rates. Using one number p for every operation is a deliberate simplification; the paper’s own simulation used separate rates for each gate type.",
      ],
      table: {
        caption: "Logical error per round from Fowler and colleagues’ fitted formula P_L ≈ 0.03 (p/p_th)^((d+1)/2) with p_th = 0.57%. Choices of p are illustrations tied to named numbers. Computed for this page, 30 December 2026.",
        headers: ["Per-step error p", "Where the value comes from", "p/p_th", "d = 3", "d = 5", "d = 7", "Λ = p_th/p"],
        rows: [
          ["0.56%", "Best CZ in this paper (1 − 0.9944)", "0.982", "2.90 × 10⁻²", "2.84 × 10⁻²", "2.79 × 10⁻²", "1.02"],
          ["0.45%", "Illustration between the two", "0.789", "1.87 × 10⁻²", "1.48 × 10⁻²", "1.17 × 10⁻²", "1.27"],
          ["0.33%", "Willow mean simultaneous CZ (Google claim, 2024)", "0.579", "1.01 × 10⁻²", "5.82 × 10⁻³", "3.37 × 10⁻³", "1.73"],
          ["0.057%", "One tenth of threshold, Fowler’s assumption for large machines", "0.100", "3.0 × 10⁻⁴", "3.0 × 10⁻⁵", "3.0 × 10⁻⁶", "10.0"],
        ],
      },
      after: [
        "At the paper’s best CZ error the three columns differ by under 4%, flat within any realistic error bar, which is what the authors’ own simulation reported. At the mean CZ error of the four pairs, 0.74%, or the worst pair’s 1.00%, p is above Fowler’s p_th and the formula no longer applies: larger codes would do worse. Whether the chip was “at” or “just above” threshold therefore depends on which threshold value and which pair is used, a point the paper’s supplement acknowledges by running a device-specific simulation rather than relying on the nominal 0.99.",
        "The last row shows why “at threshold” was a starting line. Fowler and colleagues’ estimate of about a billion physical qubits for factoring a 2,000-bit number already assumed errors one tenth of threshold, where each step of distance gains a factor of 10. Google’s 2024 experiment measured Λ = 2.14 from distance 3 to 7, a real result from a full error model rather than this one-parameter fit; the 1.73 in the table is only the formula’s value for the claimed CZ error.",
      ],
    },
    {
      heading: "Superconducting gate numbers after the five-qubit chip",
      body: [
        "The table places the 2014 numbers beside later results from the sources opened for this page. They are not a ranking: chip sizes differ by a factor of twenty, the gates differ (CZ, iSWAP-like), and the methods differ (Clifford benchmarking, cross-entropy benchmarking, isolated or simultaneous operation). Company figures are labelled as claims.",
      ],
      table: {
        caption: "Reported superconducting gate errors, 2014–2024. Each value is the named source’s own, read 30 December 2026.",
        headers: ["Year", "Source", "Qubits", "Single-qubit gate error", "Two-qubit gate error", "Method and conditions"],
        rows: [
          ["2014", "Barends et al. (this paper)", "5", "0.08% average", "0.56% best pair, 1.00% worst", "Clifford and interleaved RB; simultaneous adds < 0.02%"],
          ["2019", "Arute et al., Sycamore supplement (Google)", "53", "0.14% median, simultaneous", "0.60% median, simultaneous", "Cross-entropy benchmarking; two-qubit gates of 12 ns"],
          ["2021", "Sung et al. (preprint 2020)", "2 plus coupler", "not the focus", "0.24% (CZ fidelity 99.76 ± 0.07%)", "Interaction fidelity with a tunable coupler"],
          ["2024", "Google Willow spec sheet, chip 1 (company claim)", "105", "0.035% mean, simultaneous", "0.33% mean, simultaneous (CZ)", "Error-correction chip; T1 mean 68 µs"],
          ["2024", "Google Quantum AI, below-threshold paper", "105", "not restated here", "not restated here", "Surface code, distance 7: 0.143% logical error per cycle, Λ = 2.14"],
        ],
      },
      after: [
        "Two trends are visible. Errors fell by a factor of about two in ten years at the level of the best gates, which sounds modest until combined with the second trend: those errors were achieved simultaneously across chips twenty times larger, where in 2014 the check of simultaneous operation covered pairs of neighbours on a five-qubit line. The Sycamore supplement also shows how the reported number depends on method: its median isolated two-qubit error was 0.30% and simultaneous 0.60% by one cross-entropy measure, while its single-qubit cross-check by randomized benchmarking gave 0.19% against 0.13% by cross-entropy.",
        "A 2025 review in National Science Review by Jiang and colleagues summarises the field as many groups reaching two-qubit errors below 1% and some recent results below 0.1%, with fluxonium qubits reporting two-qubit errors close to or below 0.001. By that review’s account, the threshold level this paper reached is now cleared by many groups.",
      ],
    },
    {
      heading: "How the paper is misquoted, and what it left open",
      body: [
        "Because it is the standard citation for superconducting gates reaching the threshold, the paper is often summarised in ways it does not support. The list below sets each common version beside what the text says.",
      ],
      bullets: [
        "“99.4% two-qubit gates.” This is the best of four pairs. The others were 99.24%, 99.36% and 99.00%, a mean of 99.26%; the worst pair has 1.8 times the error of the best (computed for this page).",
        "“99.94% single-qubit gates.” The 2025 National Science Review survey quotes this figure for the paper. The paper’s average over all gates and qubits is 99.92%; 99.94% is the value derived for qubit Q2 from its reference curve in Figure 2.",
        "“Below the threshold.” The paper says at, and its own evidence is a logical error that did not change with array size. Below-threshold surface-code operation was reported by Google in 2024.",
        "“A fault-tolerant chip.” The chip had no measurement qubits interleaved with data qubits, ran no stabilizer checks and did not repeat any measurement mid-circuit.",
        "“Gate fidelity equals state fidelity.” Multiplying the fidelities of the four CZ gates and nine single-qubit gates used for the five-qubit GHZ state gives 0.964, computed for this page; tomography measured 0.817. Dephasing during the roughly 290 ns sequence, tomography and readout all enter the state number but not the gate numbers.",
      ],
      after: [
        "The deepest caveat concerns what an average fidelity certifies. Magesan and colleagues’ 2012 paper on interleaved benchmarking says its estimate comes with a bound that is meaningful only if the noise varies little across the Clifford set. Hashim and colleagues (arXiv 2022, version dated December 2023) go further: fault-tolerance thresholds are stated for worst-case error, measured by the diamond norm, and for coherent errors this can be far larger than the average infidelity that benchmarking reports. In their examples an infidelity near 10⁻⁴ for a single-qubit gate can correspond to a worst-case error up to about 10⁻², and near 10⁻² for a two-qubit gate to up to about 10⁻¹. They cite this paper among those that reported threshold-level errors from average rates, and show that randomized compiling, which turns coherent errors into stochastic ones, brings the two measures together.",
        "Some open questions in 2014 have since been answered and some have not. Repeated detection on a line came in 2015, and surface codes that improve with size came in 2024. What remains open is the margin: the last row of the threshold table needs errors near one tenth of threshold across thousands of qubits at once, and no paper opened for this page reports that at scale.",
      ],
    },
  ],
  refs: [
    {
      title: "Logic gates at the surface code threshold: Superconducting qubits poised for fault-tolerant quantum computing",
      url: "https://arxiv.org/abs/1402.4848",
      publisher: "arXiv (Barends and colleagues), abstract page and full text",
      note: "Opened 30 December 2026. Abstract page: 22 authors from R. Barends to John M. Martinis, submitted 19 February 2014, single version, 15 pages and 13 figures with supplement, journal reference Nature 508, 500–503 (2014), DOI 10.1038/nature13171; abstract with 99.92% and 99.4% and the five-qubit GHZ state. Also opened the full text at arxiv.org/pdf/1402.4848 with the supplement: affiliations, qubit frequencies, anharmonicities, couplings and gate times, T1 of 20–40 µs, Table S2 single-qubit fidelities, r_ref = 0.0011 for Q2, 1.875 gates per Clifford and the 45-gate count, Table S4 CZ fidelities, reference and interleaved errors 0.0189 and 0.0244 and the Fig. S5 run (0.0198 and 0.0269), Table S5 budget, simultaneous benchmarking, GHZ fidelities, the 5 × 5, 9 × 9 and 13 × 13 simulation and its assumptions.",
    },
    {
      title: "Superconducting quantum circuits at the surface code threshold for fault tolerance (bibliographic record)",
      url: "https://ideas.repec.org/a/nat/nature/v508y2014i7497d10.1038_nature13171.html",
      publisher: "IDEAS/RePEc record of the Nature article",
      note: "Opened 30 December 2026. Checked the published title, the 22 authors, Nature volume 508, issue 7497, pages 500–503, April 2014 and DOI 10.1038/nature13171. The Nature page itself did not open from this session.",
    },
    {
      title: "Efficient measurement of quantum gate error by interleaved randomized benchmarking",
      url: "https://arxiv.org/abs/1203.4550",
      publisher: "arXiv (Magesan, Gambetta and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked: submitted 20 March 2012, revised 19 March 2014, Phys. Rev. Lett. 109, 080505 (2012); interleaving a gate between random Cliffords gives a bounded estimate of its average error, valid when the average variation of the noise across the Clifford set is small; accounts for preparation and measurement errors; tested on a superconducting qubit.",
    },
    {
      title: "Benchmarking quantum logic operations relative to thresholds for fault tolerance",
      url: "https://arxiv.org/pdf/2207.08786",
      publisher: "arXiv (Hashim, Seritan, Proctor and colleagues), full text",
      note: "Opened 30 December 2026. Full text, version dated 5 December 2023. Checked: thresholds are defined by worst-case (diamond-norm) error, which can exceed average infidelity by orders of magnitude for coherent errors; examples of 10⁻⁴ infidelity against up to about 10⁻² worst case and 10⁻² against up to about 10⁻¹; randomized compiling makes the measures converge; surface-code threshold taken as about 1%; cites Barends and colleagues 2014 as a threshold claim based on average rates.",
    },
    {
      title: "Surface codes: Towards practical large-scale quantum computation",
      url: "https://arxiv.org/pdf/1208.0928",
      publisher: "arXiv (Fowler, Mariantoni, Martinis and Cleland), full text",
      note: "Opened 30 December 2026. Full text, read to about 100,000 characters. Checked: threshold p_th = 0.57% per step in the authors’ model, roughly 4% per full measurement cycle; the near-1% figure attributed to other studies; P_L ≅ 0.03 (p/p_th)^d_e with d_e = (d + 1)/2 (Eqs. 10–11); about a billion physical qubits for a 2,000-bit number at an error rate near one tenth of threshold; Phys. Rev. A 86, 032324 (2012).",
    },
    {
      title: "Fast adiabatic qubit gates using only σz control",
      url: "https://arxiv.org/abs/1402.5467",
      publisher: "arXiv (Martinis and Geller), abstract page",
      note: "Opened 30 December 2026. Checked: submitted 22 February 2014, revised 17 July 2014, DOI 10.1103/PhysRevA.90.022307; controlled-phase gate on Xmon transmons using the adiabatic |11⟩–|02⟩ interaction with fidelity reaching 99.4%; theory relating errors to a power spectral density with optimal window functions; errors below 10⁻⁴ described as achievable with realistic waveforms.",
    },
    {
      title: "State preservation by repetitive error detection in a superconducting quantum circuit",
      url: "https://arxiv.org/abs/1411.7403",
      publisher: "arXiv (Kelly and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked: J. Kelly to John M. Martinis, submitted 26 November 2014, Nature 519, 66–69 (2015), DOI 10.1038/nature14270; failure to recover the input after eight cycles reduced by a factor of 2.7 with five qubits and 8.5 with nine, relative to one physical qubit.",
    },
    {
      title: "Quantum supremacy using a programmable superconducting processor (supplementary information)",
      url: "https://arxiv.org/pdf/1910.11333",
      publisher: "arXiv (Arute and colleagues, Google), full text of the supplement",
      note: "Opened 30 December 2026. Full text, read to about 100,000 characters. Checked Table II medians on 53 qubits: single-qubit cross-entropy error 0.13% isolated and 0.14% simultaneous, randomized-benchmarking cross-check 0.19%; two-qubit cross-entropy error 0.30% isolated and 0.60% simultaneous; readout errors; two-qubit gate time of 12 ns.",
    },
    {
      title: "Realization of high-fidelity CZ and ZZ-free iSWAP gates with a tunable coupler",
      url: "https://arxiv.org/abs/2011.01261",
      publisher: "arXiv (Sung and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked: submitted 2 November 2020, version of 17 June 2021, DOI 10.1103/PhysRevX.11.021058; CZ interaction fidelity 99.76 ± 0.07% and ZZ-free iSWAP 99.87 ± 0.23% using a tunable coupler.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/pdf/2408.13687",
      publisher: "arXiv (Google Quantum AI and collaborators), full text",
      note: "Opened 30 December 2026. Full text, read to about 100,000 characters. Checked: 105-qubit processor, mean operating T1 of 68 µs, 1.1 µs cycle, distance-7 logical error 0.143% ± 0.003% per cycle, Λ = 2.14 ± 0.02 with a neural-network decoder. Mean component error rates for the 105-qubit chip are shown only graphically, so this page takes them from Google’s spec sheet.",
    },
    {
      title: "Willow spec sheet",
      url: "https://quantumai.google/static/site-assets/downloads/willow-spec-sheet.pdf",
      publisher: "Google Quantum AI (company specification sheet; figures are the company’s claims)",
      note: "Opened 30 December 2026. Checked: published 9 December 2024; 105 qubits, average connectivity 3.47; error-correction chip with single-qubit gate error 0.035% ± 0.029% and CZ error 0.33% ± 0.18% (mean, simultaneous), measurement error 0.77%, T1 mean 68 ± 13 µs, Λ3,5,7 = 2.14 ± 0.02.",
    },
    {
      title: "Advancements in superconducting quantum computing",
      url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12285583/",
      publisher: "National Science Review, via PubMed Central (Jiang, Deng, Fan and colleagues, 2025)",
      note: "Opened 30 December 2026. Read to about 100,000 characters. Checked: DOI 10.1093/nsr/nwaf246, published 17 June 2025; many groups below 1% two-qubit error and some recent results below 0.1%; fluxonium two-qubit errors close to or below 0.001; describes Barends and colleagues 2014 as 99.94% single-qubit and 99.4% two-qubit fidelity and gives a surface-code threshold of about 99.3%.",
    },
  ],
};
