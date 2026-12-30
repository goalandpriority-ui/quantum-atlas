import type { DeepProfile } from "../deepTypes";

export const dicarloTwoQubitAlgorithmsSuperconducting2009Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What the Yale two-transmon experiment established, item by item",
      body: [
        "The paper’s title calls the chip a superconducting quantum processor. That is accurate, but it hides what was actually measured. The claim splits into five parts, each taken from the arXiv full text of DiCarlo and colleagues read for this page.",
      ],
      bullets: [
        "A gate: a flux pulse on one transmon produces a conditional phase between two transmons that share a cavity, with a switchable coupling ζ that is about 1.2 MHz when off and is varied over about two orders of magnitude.",
        "A readout: one cavity tone measures an operator with a σz⊗σz term, so 15 settings of pre-rotations, each averaged 450,000 times, give the full two-qubit density matrix.",
        "Entanglement on demand: four Bell-type states with fidelity 0.87 to 0.94 and concurrence 0.81 to 0.94.",
        "Two complete algorithms: Grover search over four items (correct-state population 0.80 to 0.82) and Deutsch–Jozsa for the four one-bit functions (0.84 to 0.93).",
        "A stated limit: these are ensemble results, and beating the 50% one-query classical bound would need single-shot readout.",
      ],
      after: [
        "The fair one-line summary is therefore: a fast, switchable two-qubit gate and a joint readout, good enough to reconstruct the output states of two textbook algorithms at about 80–93% accuracy. The rest of this profile works through the gate, the algorithms and the numbers with fresh calculations, and then places the results against what came later.",
      ],
    },
    {
      heading: "Why the gate needs a level outside the qubit",
      body: [
        "A transmon is an anharmonic oscillator. Its first transition, |0⟩ to |1⟩, is a few hundred megahertz higher in frequency than its second, |1⟩ to |2⟩. That gap is what lets microwave pulses address the qubit, but the |2⟩ level does not disappear. The paper’s Fig. 2 shows that when Q_R is tuned to point II, the two-excitation state |1,1⟩ meets |0,2⟩, and the authors describe a large, 160 MHz cavity-mediated interaction between those levels. Near that point |1,1⟩ is pushed away in energy, and ζ = f01 + f10 − f11 measures the push.",
        "The authors make a point that is easy to miss: perturbation theory that treats each transmon as a two-level qubit gives ζ with the wrong magnitude and the wrong sign. The interaction exists because of the third level. A two-level-qubit picture of a superconducting chip cannot explain its own two-qubit gate.",
        "How anharmonic were these transmons? The paper gives their Josephson and charging energies at maximum: E_J/h = 28.48 GHz and 42.34 GHz, E_C/h = 317 MHz and 297 MHz. For this page the Cooper-pair-box Hamiltonian H = 4E_C(n − n_g)² − E_J cos φ was diagonalised numerically in the charge basis with these values. The results below are computed for this page, not reported in the paper, and they describe the highest frequency each qubit could reach, not necessarily the flux setting used.",
      ],
      table: {
        caption: "Transmon levels computed for this page from the authors’ reported E_J and E_C (charge basis, n from −30 to 30, Python 3.13 and NumPy 2.5.3)",
        headers: ["Quantity", "Q_L", "Q_R"],
        rows: [
          ["E_J/E_C (from the paper’s values)", "89.8", "142.6"],
          ["Maximum f01, numerical", "8.168 GHz", "9.723 GHz"],
          ["Approximation √(8E_J E_C) − E_C", "8.182 GHz", "9.733 GHz"],
          ["Anharmonicity f12 − f01", "−349 MHz", "−320 MHz"],
          ["Change of f01 between n_g = 0 and 0.5", "about 30 Hz", "about 0.05 Hz"],
        ],
      },
      after: [
        "Two things follow. The anharmonicity of about −0.3 GHz is close to −E_C, as the transmon theory of Koch and colleagues predicts, so the |2⟩ level is never far away. And the charge sensitivity is tiny, tens of hertz or less, which is why these transmons could reach microsecond coherence while the earlier Cooper-pair box could not. The qubits’ real limit in 2009 was T1 of about a microsecond, not charge noise.",
      ],
    },
    {
      heading: "Worked example: the phase budget of a 30 ns c-Phase pulse",
      body: [
        "The gate condition in the paper is ∫ζ(t)dt = (2n + 1)π, an odd multiple of π. Working in ordinary frequency units, a coupling ζ/2π held for time t gives phase 2π(ζ/2π)t. That single relation, applied to the paper’s two reported times and one reported residual coupling, shows why the on-off ratio matters. All numbers below were computed for this page in check.py.",
      ],
      bullets: [
        "Step 1, the needed average coupling. The paper’s entangling pulse lasts 30 ns. To collect π (n = 0) in 30 ns, the average ζ/2π over the pulse must be 1/(2 × 30 ns) = 16.7 MHz. For 3π (n = 1) it would be 50 MHz. These are averages over a pulse that ramps in and out, not the peak value.",
        "Step 2, the coupling that is left on. At the operating point the authors measure ζ/2π ≈ 1.2 MHz. Left alone, that would build up π of conditional phase in 1/(2 × 1.2 MHz) = 417 ns, about four times the length of the whole Grover sequence.",
        "Step 3, the error it causes if ignored. Over the 104 ns Grover sequence, 1.2 MHz gives 2π × 1.2 MHz × 104 ns = 0.78 rad, about 45° of unwanted conditional phase. Even over a single 30 ns window it is about 13°.",
        "Step 4, the on-off ratio in practice. The average needed coupling, 16.7 MHz, is about 14 times the residual 1.2 MHz; the peak near the crossing must be higher still, consistent with the two orders of magnitude of tunability that the authors report.",
      ],
      after: [
        "The lesson is that “off” is not zero. A 45° phase error is far too large to ignore, so the residual coupling must either be absorbed into calibration of the sequence or reduced. Later designs attacked the same problem with tunable couplers; Sung and colleagues at MIT, for example, describe a “ZZ-free” iSWAP gate in the title of their 2021 paper. The 2009 chip relied on calibration of the dynamical phases φ01 and φ10, which the authors tune with the edges of the flux pulse and a weak pulse on the other qubit.",
      ],
    },
    {
      heading: "Worked example: tracing the 104 ns Grover sequence",
      body: [
        "The usual textbook Grover circuit for four items uses Hadamard gates, an oracle, a reflection about the mean and more Hadamards, and it finds the marked item exactly after one query. The site’s Grover lessons trace that version. DiCarlo and colleagues used a leaner circuit: they replaced the Walsh–Hadamard steps with R_y(π/2) rotations, saving six single-qubit rotations, and used a second c-Phase gate, cU_00, in place of the reflection. The paper does not print every rotation sign, so the trace below is one consistent choice, all rotations R_y(+π/2) with R_y(θ) = exp(−iθY/2), checked for this page; with it the oracle cU_ij sends the processor to |i,j⟩.",
        "Take the oracle cU_10, which marks item 2. The amplitudes are listed in the order |0,0⟩, |0,1⟩, |1,0⟩, |1,1⟩.",
      ],
      bullets: [
        "Start in |0,0⟩: (1, 0, 0, 0).",
        "R_y(π/2) on both qubits: (0.5, 0.5, 0.5, 0.5), the equal superposition.",
        "Oracle cU_10 flips the sign of |1,0⟩: (0.5, 0.5, −0.5, 0.5). Its concurrence is 2|ad − bc| = 2|0.25 + 0.25| = 1, a maximally entangled state. This is why the paper can say that the first half of Grover is the same as its Bell-state entangler.",
        "R_y(π/2) on both qubits again: (0.5, 0.5, −0.5, 0.5). For this marked state the second layer happens to leave the amplitudes unchanged.",
        "cU_00 flips the sign of |0,0⟩: (−0.5, 0.5, −0.5, 0.5). This is a product state again, as the authors say: the second c-Phase gate undoes the entanglement.",
        "A last R_y(π/2) on both qubits: (0, 0, −1, 0). The processor is in |1,0⟩ with certainty, up to a global sign.",
      ],
      code: {
        caption: "Ideal two-qubit Grover with R_y(π/2) layers and c-Phase gates. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3; the printed output is shown in the text after this listing.",
        lines: [
          "import numpy as np",
          "Y = np.array([[0, -1j], [1j, 0]])",
          "def ry(t):  # R_y(t) = exp(-i t Y / 2)",
          "    return np.cos(t / 2) * np.eye(2) - 1j * np.sin(t / 2) * Y",
          "def cphase(i, j):  # c-Phase cU_ij: -1 on |i,j> only",
          "    d = np.ones(4, complex); d[2 * i + j] = -1",
          "    return np.diag(d)",
          "R2 = np.kron(ry(np.pi / 2), ry(np.pi / 2))",
          "for i in (0, 1):",
          "    for j in (0, 1):",
          "        psi = np.array([1, 0, 0, 0], complex)  # |0,0>",
          "        psi = cphase(i, j) @ (R2 @ psi)        # oracle marks |i,j>",
          "        a, b, c, d = psi",
          "        conc = 2 * abs(a * d - b * c)          # pure-state concurrence",
          "        psi = R2 @ (cphase(0, 0) @ (R2 @ psi)) # second half",
          "        p = np.abs(psi) ** 2",
          "        print(f\"oracle cU{i}{j}: C = {conc:.2f},\", np.round(p, 3))",
        ],
      },
      after: [
        "The program printed, for the oracles cU_00, cU_01, cU_10 and cU_11 in turn, concurrence 1.00 after the oracle and output probabilities (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 1, 0) and (0, 0, 0, 1). A search over all 64 sign choices for the six R_y rotations, also in check.py, found that every choice gives a definite answer, and 16 of them give the direct labelling |i,j⟩; the others give a fixed relabelling that a classical step can undo. The experiment’s measured populations of 0.80 to 0.82 should be read against this ideal of exactly 1.",
      ],
    },
    {
      heading: "From one averaged voltage to a density matrix",
      body: [
        "The readout in this paper cannot tell, in one shot, whether a qubit is 0 or 1. What it gives is a homodyne voltage whose average over many repetitions equals the expectation of M = β1 σz^L + β2 σz^R + β12 σz^L⊗σz^R, with β values of about 60, 50 and 40 µV. One setting gives one linear combination of three numbers. Rotating the qubits before measuring changes which Pauli operators those three terms stand for.",
        "A two-qubit density matrix has 4² − 1 = 15 real parameters after normalisation, and the authors use exactly 15 linearly independent settings: every combination of I, R_x^π, R_x^{π/2} and R_y^{π/2} on each qubit except R_x^π on both. Each setting is averaged over 450,000 runs, so one tomogram uses 15 × 450,000 = 6.75 million executions of the sequence. Maximum-likelihood estimation then finds the physical density matrix, written ρ = T†T/Tr[T†T] with T lower triangular, that best fits the 15 averages.",
        "That is why the paper’s algorithm “success” numbers are diagonal entries of a reconstructed ρ, not counts of correct answers. To see what single-shot readout would have added, take the measured Grover population of 0.81 and imagine an ideal single-shot readout of each run. For this page, the number of runs needed to tell 0.81 from the classical 0.5 at five standard deviations was computed as n = (5 × 0.5 / 0.31)² ≈ 65. Ten runs would give only about 2 standard deviations and 100 runs about 6. This is an illustration with an ideal readout; a real single-shot readout with its own errors would need more runs and would lower the observed success rate.",
      ],
    },
    {
      heading: "What the Bell-state numbers say about the noise",
      body: [
        "The paper reports purity, fidelity and concurrence for four entangled states. A useful check is to ask what concurrence a state with the same fidelity would have if its error were plain white noise, a Werner state p|Φ⟩⟨Φ| + (1 − p)I/4. For that family, fidelity is F = (1 + 3p)/4 and concurrence is (3p − 1)/2. The middle columns below were computed for this page and cross-checked with Wootters’ formula; the measured values are the authors’.",
      ],
      table: {
        caption: "Bell states reported by DiCarlo and colleagues (Fig. 3) next to a white-noise model with the same fidelity, computed for this page",
        headers: ["Entangler", "Measured fidelity F", "Measured concurrence", "Werner p", "Werner concurrence", "√F (other convention)"],
        rows: [
          ["cU_10", "0.91 ± 0.01", "0.88 ± 0.02", "0.880", "0.82", "0.954"],
          ["cU_00", "0.94 ± 0.01", "0.94 ± 0.01", "0.920", "0.88", "0.970"],
          ["cU_11", "0.90 ± 0.01", "0.86 ± 0.02", "0.867", "0.80", "0.949"],
          ["cU_01", "0.87 ± 0.02", "0.81 ± 0.04", "0.827", "0.74", "0.933"],
        ],
      },
      after: [
        "In every row the measured concurrence is 0.06 to 0.07 above what white noise of the same fidelity would leave. So the errors were not mostly random depolarisation. Errors that keep the state pure-looking but slightly rotated, such as a small phase or amplitude miscalibration, cost fidelity while keeping much of the entanglement, and energy relaxation pushes population toward |0,0⟩ in a structured way. The data are consistent with that kind of coherent and relaxation error, though the paper does not decompose its error budget this way.",
        "The last column matters for comparisons. The authors warn that their fidelity is the square of the one in two of their cited papers; in that other convention the best state reads 0.97, not 0.94.",
        "A crude time budget points the same way. If each qubit simply survived in its excited state with probability e^(−t/T1) for the 104 ns Grover sequence, the factors would be e^(−0.104/1.3) = 0.923 and e^(−0.104/0.8) = 0.878, with product 0.81. That this matches the measured 0.81 so closely is partly luck, since the qubits are not excited for the whole sequence and dephasing also acts, but it supports the authors’ reading that the gate-time to coherence-time ratio of about one tenth sets the error level.",
      ],
    },
    {
      heading: "Checking the Deutsch–Jozsa oracles gate by gate",
      body: [
        "For a one-bit function f, the Deutsch–Jozsa problem asks whether f is constant (f(0) = f(1)) or balanced (f(0) ≠ f(1)). Any classical method must evaluate f twice; the quantum algorithm needs one oracle call. The paper builds the four oracles, which map |l,r⟩ to |l, r ⊕ f(l)⟩, from its own gate set: U0 = I⊗I for f = 0, U1 = I⊗R_x^π for f = 1, U2 = (I⊗R_y^{π/2}R_x^π) cU_00 (I⊗R_y^{π/2}) for f = x, and U3 = the same with cU_11 for f = 1 − x.",
        "For this page the two balanced oracles were multiplied out as 4×4 matrices, with the rightmost factor applied first and R_y^{π/2}R_x^π meaning R_x^π first. The result, from check.py: U2 sends |0,0⟩→|0,0⟩, |0,1⟩→|0,1⟩, |1,0⟩→|1,1⟩ and |1,1⟩→|1,0⟩, so it flips the right qubit exactly when l = 1, which is f(l) = l. U3 flips it exactly when l = 0, which is f(l) = 1 − l. Both rotation-sign conventions give the same mapping of basis states, but the phases deserve a look. With R_y(+π/2), U2 multiplies every state by the same factor −i, a global phase the algorithm cannot see, while U3 gives −i when l = 0 and +i when l = 1. That relative sign is a Z gate on the left qubit, and in Deutsch–Jozsa the left qubit is where the answer lands, so left uncorrected it would swap the two possible outputs. With R_y(−π/2) the roles reverse: U3 is clean and U2 carries the extra Z. The paper draws the full sequence only in its Fig. S1, so this page does not claim which convention the authors used; the point is that a phase that looks harmless in a gate list can decide the answer bit, and a real sequence must be calibrated for it.",
        "The construction explains the error pattern in Table I. The constant oracles use no two-qubit gate, and their measured success was 0.93 for both. The balanced oracles each use one c-Phase gate plus three extra rotations, and their success was 0.909 and 0.841. The c-Phase gate was the costliest part of the processor, and the cU_11 version, whose Bell state in Fig. 3 had the second-lowest fidelity (0.90), also gave the worst Deutsch–Jozsa result.",
      ],
    },
    {
      heading: "Small algorithms and two-qubit gates since 2009",
      body: [
        "The table collects results from pages opened for this profile. Algorithm rows give success probabilities as each paper defines them; gate rows give the reported two-qubit gate fidelity. They are the authors’ own reported values and are not directly comparable across rows: some come from tomography of an averaged state, some from counting outcomes run by run and some from randomized benchmarking.",
      ],
      table: {
        caption: "Selected results before and after DiCarlo and colleagues (2009), from the sources listed in the references",
        headers: ["Year", "Group (first author)", "Platform", "Result reported", "Note"],
        rows: [
          ["1998", "Chuang, Gershenfeld, Kubinec", "NMR, 2 nuclear spins", "Four-item Grover search", "Ensemble NMR signal"],
          ["2005", "Brickman (Monroe group)", "2 trapped ions", "Grover, 60(2)% average success after one query", "One query; classical limit 50%"],
          ["2009", "DiCarlo (Schoelkopf group)", "2 transmons, cavity bus", "Grover 0.80–0.82; Deutsch–Jozsa 0.84–0.93", "Tomography, ensemble readout"],
          ["2010", "DiCarlo", "3 transmons", "GHZ state fidelity 88%", "First beyond two qubits in engineered solid state, per its abstract"],
          ["2012", "Reed", "3 transmons", "63 ns Toffoli; 76% process fidelity for one correction pass", "Uses a higher transmon level"],
          ["2014", "Barends (Martinis group)", "5 Xmon transmons", "Two-qubit gate fidelity up to 99.4%", "Near the ~99% surface-code threshold"],
          ["2017", "Figgatt (Monroe group)", "Trapped ions", "3-qubit Grover, 43.7% single-solution (phase oracle)", "Ideal 78.1%; classical 25%"],
          ["2020", "Kjaergaard (review table)", "Tunable transmons", "Adiabatic CZ best 99.7%, 60 ns", "Review’s highest-fidelity entry for that gate type"],
          ["2021", "Sung (MIT)", "2 transmons + coupler", "CZ 99.76 ± 0.07%, 60 ns", "T1 of 60 µs and 30 µs"],
        ],
      },
      after: [
        "Two checks on the table were computed for this page. The classical one-query success for one marked item out of four is 1/4 + (3/4)(1/3) = 1/2, the bound quoted by both Brickman and DiCarlo; for one in eight it is 1/4, and for two marked out of eight it is 13/28 ≈ 0.464, the figures Figgatt and colleagues use. The ideal one-iteration Grover success for one marked item out of eight is sin²(3θ) with sin θ = 1/√8, which is 0.781, matching their 78.1%.",
        "The gate rows show the arc. In 2009 the gate time of 30 ns was about 2.3% of the shorter T1 of 0.8 µs. In the 2021 MIT device a 60 ns gate was 0.2% of the shorter T1 of 30 µs, more than ten times smaller, and the reported gate error was 0.24%.",
      ],
    },
    {
      heading: "How the paper is misread, and what it left open",
      body: [
        "Three misreadings are easy to make. The first is that the chip “beat classical search”. It did not: the authors themselves say that would need single-shot readout, and with four items there is no meaningful speedup to beat in any case. The second is that it reported a 94% gate. The 0.94 is a Bell-state fidelity and concurrence, a property of a prepared state, and the fidelity uses the squared convention. The third is that the result showed superconducting qubits were ready for algorithms. The authors close more carefully: more complex algorithms on many qubits would need longer coherence and better gates.",
        "What the paper did show has aged well. The later gates in the table above, from the Martinis group in 2014 and from MIT in 2021, still take their conditional phase from a state outside the computational space, the move this paper made with |0,2⟩.",
      ],
      bullets: [
        "Needed next in 2009: single-shot readout of superconducting qubits, without which no algorithm could beat its classical bound run by run.",
        "Needed next in 2009: measuring the two-qubit gate on its own rather than through the states it makes; the best entries in the Kjaergaard review table were measured by interleaved randomized benchmarking.",
        "Still open in 2026: the residual always-on coupling and leakage into |2⟩ remain leading error sources for this gate family; Sung and colleagues, for example, name leakage as the main error of their CZ.",
        "Not addressed: how errors grow with the number of gates, which matters more than any single-gate number once algorithms become deep.",
      ],
    },
  ],
  refs: [
    {
      title: "Demonstration of Two-Qubit Algorithms with a Superconducting Quantum Processor",
      url: "https://arxiv.org/abs/0903.2030",
      publisher: "arXiv (DiCarlo and colleagues), abstract page",
      note: "Opened 30 December 2026. Abstract page: title, eleven authors from L. DiCarlo to R. J. Schoelkopf, submitted 11 March 2009, v2 dated 4 May 2009, DOI 10.1038/nature08121; abstract with the cavity-bus interaction tunable by about two orders of magnitude, concurrence up to 94%, Grover and Deutsch–Jozsa. Also opened the full text at arxiv.org/pdf/0903.2030 with its Methods and Supplementary Information: affiliations, ω_C/2π = 6.902 GHz, κ, g, E_J and E_C, T1 and T2*, 13 mK, the 160 MHz interaction, ζ ≈ 1.2 MHz at point I, the 30 ns pulse, the readout operator and β values, 15 settings and 450,000 runs, maximum-likelihood tomography, Fig. 3 purity, fidelity and concurrence table, Table I, the 104 ns Grover sequence, the Deutsch–Jozsa oracles, Fig. S1 fidelities, the 60% prior concurrence, the fidelity-convention note, the single-shot caveat and the closing paragraph.",
    },
    {
      title: "Demonstration of two-qubit algorithms with a superconducting quantum processor (journal record)",
      url: "https://www.nature.com/articles/nature08121",
      publisher: "Nature (Springer Nature)",
      note: "Opened 30 December 2026. Checked the journal title, volume 460, pages 240–244, year 2009 and DOI 10.1038/nature08121; the page listed the first three authors and et al., and its date fields were empty.",
    },
    {
      title: "Coupling Superconducting Qubits via a Cavity Bus",
      url: "https://arxiv.org/abs/0709.2135",
      publisher: "arXiv (Majer and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked the authors, submission on 13 September 2007, DOI 10.1038/nature06184, and the abstract: two qubits on opposite sides of a chip coupled by a transmission-line cavity through virtual photons, coupling switched by fast qubit control, coherent state transfer.",
    },
    {
      title: "Charge insensitive qubit design derived from the Cooper pair box",
      url: "https://arxiv.org/abs/cond-mat/0703002",
      publisher: "arXiv (Koch and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked the authors, 2007 dates, DOI 10.1103/PhysRevA.76.042319, and the abstract: charge dispersion falls exponentially with E_J/E_C while anharmonicity falls only by a weak power law, giving the transmon. Used for the context of the level calculation done for this page.",
    },
    {
      title: "Preparation and Measurement of Three-Qubit Entanglement in a Superconducting Circuit",
      url: "https://arxiv.org/abs/1004.4324",
      publisher: "arXiv (DiCarlo and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked the authors, submission on 25 April 2010, DOI 10.1038/nature09416, the GHZ fidelity of 88%, and the abstract’s statement that engineered solid-state systems had been limited to two qubits.",
    },
    {
      title: "Realization of Three-Qubit Quantum Error Correction with Superconducting Circuits",
      url: "https://arxiv.org/abs/1109.4948",
      publisher: "arXiv (Reed and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked the authors, submission on 22 September 2011, DOI 10.1038/nature10786, the 63 ns Toffoli gate using the third excited state of one qubit, 85% and 78% gate fidelities, and 76% process fidelity for one pass of combined correction.",
    },
    {
      title: "Logic gates at the surface code threshold: Superconducting qubits poised for fault-tolerant quantum computing",
      url: "https://arxiv.org/abs/1402.4848",
      publisher: "arXiv (Barends and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked the authors, submission on 19 February 2014, journal reference Nature 508, 500–503 (2014), five qubits in a line, 99.92% single-qubit and up to 99.4% two-qubit gate fidelity, against a surface-code threshold of about 99%.",
    },
    {
      title: "Experimental Implementation of Fast Quantum Searching",
      url: "https://fab.cba.mit.edu/classes/862.16/notes/computation/Gershenfeld-1998.pdf",
      publisher: "MIT course page copy of Chuang, Gershenfeld and Kubinec, Physical Review Letters 80, 3408–3411 (1998)",
      note: "Opened 30 December 2026. Full text. Checked the authors, journal and pages, the two-qubit NMR system (proton and carbon-13 spins of labelled chloroform), the four-item search and the authors’ statement of good agreement between theory and experiment.",
    },
    {
      title: "Implementation of Grover’s Quantum Search Algorithm in a Scalable System",
      url: "https://arxiv.org/abs/quant-ph/0510066",
      publisher: "arXiv (Brickman and colleagues), abstract page",
      note: "Opened 30 December 2026. Checked the authors from K.-A. Brickman to C. Monroe, October 2005 dates, DOI 10.1103/PhysRevA.72.050306, a two-ion search over four states, and the 60(2)% average success after one query against a classical maximum of 50%.",
    },
    {
      title: "Complete 3-Qubit Grover Search on a Programmable Quantum Computer",
      url: "https://arxiv.org/pdf/1703.10535",
      publisher: "arXiv (Figgatt and colleagues), full text",
      note: "Opened 30 December 2026. Full text. Checked the authors and affiliations (Joint Quantum Institute, University of Maryland), three data qubits, single-solution success 43.7(2)% with phase oracles and 38.9(4)% with Boolean oracles against a theoretical 78.1% and a classical 25%, and the two-solution classical figure 13/28.",
    },
    {
      title: "Realization of high-fidelity CZ and ZZ-free iSWAP gates with a tunable coupler",
      url: "https://arxiv.org/pdf/2011.01261",
      publisher: "arXiv (Sung and colleagues, MIT), full text",
      note: "Opened 30 December 2026. Abstract page arxiv.org/abs/2011.01261v3 and full text. Checked the authors, DOI 10.1103/PhysRevX.11.021058, the 99.76 ± 0.07% CZ interaction fidelity, the 60 ns gate built on the |101⟩ and |200⟩ states, leakage as the main error, and T1 of 60 µs and 30 µs for the two qubits.",
    },
    {
      title: "Superconducting Qubits: Current State of Play",
      url: "https://arxiv.org/pdf/1905.13641",
      publisher: "arXiv (Kjaergaard and colleagues), full text; Annual Review of Condensed Matter Physics 11, 369–395 (2020)",
      note: "Opened 30 December 2026. Abstract page arxiv.org/abs/1905.13641 and full text. Checked the authors, the journal reference, Section 3.3 citing DiCarlo and colleagues as an early Deutsch–Jozsa demonstration, and Table 1, which lists the 2009 paper as the first demonstration of the adiabatic CZ between tunable transmons, with a best entry of 99.7% at 60 ns measured by interleaved randomized benchmarking. Part of the table’s text extraction was scrambled, so only that row is used here.",
    },
  ],
};
