import type { DeepProfile } from "../deepTypes";

export const superdenseCoding: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "What the 1992 letter by Bennett and Wiesner set out, and what it left to later work",
      body: [
        "The letter in Physical Review Letters 69, 2881 has a broader title than the protocol it is remembered for: it studies what can be done to an Einstein–Podolsky–Rosen pair by operating on one particle, with or without an extra ancilla, and by operating on both. Superdense coding is its headline application. The example state is the spin singlet (|↑↓⟩ − |↓↑⟩)/√2, and the four one-particle treatments are the identity and 180° rotations about the z, x and y axes. The paper notes that the four resulting two-particle states form an orthonormal basis of the four-dimensional space, which is the whole reason the four messages can be read without error.",
        "The roles in the letter are the reverse of the modern classroom version. Alice prepares the pair, keeps one particle and sends the other to Bob; Bob encodes by rotating it and sends it back; Alice measures both particles together. The physics is identical; the modern version simply starts with a pair already shared. This page uses sender and receiver to avoid confusion between the two conventions.",
        "The authors offered an interpretation that is still quoted, following a suggestion they credit to Schumacher: one bit can be thought of as travelling forward through the treated particle, and the other as going backward in time to the source and forward again through the untreated one. Read literally it is a picture, not a mechanism; what can be checked is the resource count.",
      ],
      bullets: [
        "Efficiency: the letter says the scheme is no more efficient, in particles or transmissions, than encoding each bit in its own particle. Its advantage is that part of the traffic can be sent before the message is decided.",
        "No signalling: one-particle unitaries without an ancilla cannot change the local statistics of either particle, so the sender’s choice is invisible until the treated particle arrives.",
        "Security: the paper calls the apparent privacy illusory, because an active intermediary could impersonate each party, so public tests like those of key distribution would still be needed.",
        "Practicality: the operations on one particle are easy, but the joint measurement appeared technologically infeasible for spin-½ particles. An optical scheme with down-conversion, phase shifts and beam swaps, read by up-conversion in a second crystal, is sketched; the letter notes that its detection would succeed only part of the time.",
        "Generalization: the coding is extended to maximally entangled pairs of n-level particles, with a bound on how many orthogonal joint states one side can reach by acting alone.",
      ],
      after: [
        "Left for later work were three questions this page follows up: what happens with noise (answered for depolarizing channels in 1999), what happens with a pair that is only partly entangled (1996 for pure states, 2001 for mixed two-qubit states), and how close real Bell measurements come (1996 onwards).",
      ],
    },
    {
      heading: "Holevo quantities for a lone qubit, for the pair, and for the half in transit",
      body: [
        "The Holevo quantity of an ensemble of states ρᵢ sent with probabilities pᵢ is χ = S(Σpᵢρᵢ) − ΣpᵢS(ρᵢ), where S is the von Neumann entropy. Holevo’s theorem says no measurement can extract more than χ bits of mutual information about i. IBM’s course states the consequence used here: without shared entanglement, a single qubit cannot convey more than one classical bit. The table puts the dense-coding numbers next to two unassisted cases. All values were computed for this page in NumPy.",
      ],
      table: {
        caption: "Holevo quantity χ and a matching readout for three ensembles (QuantumAtlas calculation, 27 December 2026).",
        headers: ["Ensemble, equal probabilities", "Who holds what", "χ (bits)", "Readout used here", "Mutual information (bits)"],
        rows: [
          ["|0⟩, |1⟩, |+⟩, |−⟩ on one qubit, no entanglement", "Receiver gets the one qubit", "1.0000", "Z-basis measurement", "0.5000"],
          ["Singlet after I, X, Y or Z on qubit A", "Receiver gets only qubit A", "0.0000", "Any measurement on A", "0.0000"],
          ["Singlet after I, X, Y or Z on qubit A", "Receiver holds A and B", "2.0000", "CNOT, Hadamard, two Z measurements", "2.0000"],
          ["Pure pair cos θ|00⟩ + sin θ|11⟩, cos²θ = 0.9, Pauli encodings", "Receiver holds both", "1.4690", "Same Bell circuit", "1.2781"],
        ],
      },
      after: [
        "The first row shows that χ is only a ceiling: four non-orthogonal states give χ = 1 but a Z measurement recovers half a bit. The second and third rows locate the dense-coding information precisely. Every encoded state has the same reduced state I/2 on the travelling qubit, so χ is zero there; the two bits are carried by correlations that only a joint measurement can read. The fourth row anticipates the partially entangled case below, where the standard Bell circuit is no longer the best decoder.",
      ],
    },
    {
      heading: "The singlet, rotation by rotation: a full statevector trace",
      body: [
        "Lessons on this site trace the protocol from |Φ⁺⟩ with the encodings I, X, Z and XZ. Here the starting point is the singlet |Ψ⁻⟩ = (|01⟩ − |10⟩)/√2 of the 1992 letter, the sender’s qubit A is written first, and the encodings are the Paulis I, X, Y, Z (each equal to a 180° rotation about its axis up to a global phase). The decoder is unchanged: CNOT with A as control, then a Hadamard on A, then measure A and B.",
      ],
      table: {
        caption: "Singlet-based superdense coding, traced with NumPy statevectors on 27 December 2026. Phases are global and do not affect the outcome.",
        headers: ["Sender applies to A", "Shared state after encoding", "After CNOT (A control)", "After H on A", "Bits read (A, B)", "Reduced state of A"],
        rows: [
          ["I", "|Ψ⁻⟩ = (|01⟩ − |10⟩)/√2", "(|01⟩ − |11⟩)/√2", "|11⟩", "1, 1", "I/2"],
          ["X", "−|Φ⁻⟩ = (|11⟩ − |00⟩)/√2", "(|10⟩ − |00⟩)/√2", "−|10⟩", "1, 0", "I/2"],
          ["Y", "i|Φ⁺⟩ = i(|00⟩ + |11⟩)/√2", "i(|00⟩ + |10⟩)/√2", "i|00⟩", "0, 0", "I/2"],
          ["Z", "|Ψ⁺⟩ = (|01⟩ + |10⟩)/√2", "(|01⟩ + |11⟩)/√2", "|01⟩", "0, 1", "I/2"],
        ],
      },
      after: [
        "Two details are worth noticing. First, starting from the singlet, the identity message decodes to 11 rather than 00, so the code book depends on which Bell state was shared; the parties must agree on it in advance, just as they agree on the message labels. Second, the Y encoding is a single gate here, whereas the |Φ⁺⟩ version uses X and Z in sequence; since Y = iXZ, the two differ only by a phase. In every row the travelling qubit’s reduced state is exactly I/2 to machine precision, which is the no-signalling statement in its simplest form.",
      ],
    },
    {
      heading: "Dense coding through a depolarizing channel: how many of the two bits survive",
      body: [
        "Bennett, Shor, Smolin and Thapliyal define the d-dimensional depolarizing channel as one that passes the system intact with probability 1 − x and randomizes it with probability x. Apply it to the travelling qubit of a perfect pair. The received two-qubit state is Bell-diagonal: with weight 1 − 3x/4 on the intended Bell state and x/4 on each of the other three. Because the four received states commute, the Bell measurement is optimal and the mutual information equals the Holevo quantity, 2 − H₄(1 − 3x/4), with H₄(p) = −p log₂p − (1 − p) log₂((1 − p)/3).",
        "Their 1999 paper proves that this number is exactly the entanglement-assisted classical capacity C_E of the qubit depolarizing channel: dense coding through the noisy channel gives the lower bound, and a teleportation-based argument gives a matching upper bound. For comparison, the same paper gives the one-shot unassisted capacity C₁ = 1 − H₂(1 − x/2). The table evaluates both, with the received pair’s overlap F with the intended Bell state.",
      ],
      table: {
        caption: "Qubit depolarizing channel with probability x on the sent qubit: dense-coding mutual information (equal to C_E) against the unassisted one-shot capacity C₁. Density-matrix calculation in NumPy, 27 December 2026; the x = 2/3 row matches the values 0.2075 and 0.0817 given by Bennett, Shor, Smolin and Thapliyal.",
        headers: ["x", "Bell overlap F = 1 − 3x/4", "Dense coding, C_E (bits)", "Unassisted C₁ (bits)", "C_E / C₁"],
        rows: [
          ["0", "1.0000", "2.0000", "1.0000", "2.000"],
          ["0.05", "0.9625", "1.7099", "0.8313", "2.057"],
          ["0.10", "0.9250", "1.4968", "0.7136", "2.098"],
          ["0.20", "0.8500", "1.1524", "0.5310", "2.170"],
          ["0.2524", "0.8107", "1.0000", "0.4531", "2.207"],
          ["0.30", "0.7750", "0.8742", "0.3902", "2.241"],
          ["0.50", "0.6250", "0.4512", "0.1887", "2.391"],
          ["2/3", "0.5000", "0.2075", "0.0817", "2.540"],
          ["0.90", "0.3250", "0.0204", "0.0072", "2.825"],
        ],
      },
      code: {
        caption: "Run on 27 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4: singlet dense coding with a depolarizing error on the sent qubit, 20,000 shots per message.",
        lines: [
          "import numpy as np",
          "from qiskit import QuantumCircuit",
          "from qiskit_aer import AerSimulator",
          "from qiskit_aer.noise import depolarizing_error",
          "x, shots = 0.2, 20000                    # depolarizing probability on the sent qubit",
          "sim, P = AerSimulator(seed_simulator=7), np.zeros((4, 4))",
          "for i, op in enumerate(['id', 'x', 'y', 'z']):",
          "    qc = QuantumCircuit(2, 2)",
          "    qc.x(0); qc.h(0); qc.cx(0, 1); qc.x(1)   # singlet (|01> - |10>)/sqrt2, A = qubit 0",
          "    getattr(qc, op)(0)                       # sender's encoding on A",
          "    qc.append(depolarizing_error(x, 1), [0]) # noisy trip of qubit A",
          "    qc.cx(0, 1); qc.h(0); qc.measure([0, 1], [0, 1])",
          "    counts = sim.run(qc, shots=shots).result().get_counts()",
          "    for key, n in counts.items():",
          "        P[i, int(key[::-1], 2)] = n / shots  # key[::-1] = bits of A then B",
          "print('rows I,X,Y,Z; columns AB = 00,01,10,11')",
          "print(np.round(P, 4))",
          "J = P / 4; px, py = J.sum(1, keepdims=True), J.sum(0, keepdims=True)",
          "print('estimated mutual information:', round(np.nansum(J * np.log2(J / (px * py))), 4))",
          "p = 1 - 3 * x / 4",
          "print('exact 2 - H4(1 - 3x/4):', round(2 + p * np.log2(p) + (1 - p) * np.log2((1 - p) / 3), 4))",
        ],
      },
      after: [
        "The run printed diagonal entries 0.8512 (I decoded as 11), 0.8508 (X as 10), 0.8497 (Y as 00) and 0.8543 (Z as 01), with every off-diagonal entry between 0.0458 and 0.0533, against the exact 0.85 and 0.05. It printed an estimated mutual information of 1.1588 bits and an exact value of 1.1524. The small excess is the usual upward bias of a plug-in mutual-information estimate from finite counts, not extra information.",
        "Three readings of the table matter. First, two bits are fragile: 5% depolarization already costs 0.29 bits, and keeping 1.9 bits needs F ≈ 0.9896, while 1.5 bits needs F ≈ 0.9256 (QuantumAtlas calculation). Second, once x passes 0.2524 the scheme delivers less than a single noiseless classical bit would, so in that regime a plain classical link is simply better. Third, measured against the same noisy quantum channel used without entanglement, pre-shared entanglement helps everywhere: the ratio never fell below 2.002 on a 999-point grid and approaches 3, the value d + 1 for qubits that Bennett, Shor, Smolin and Thapliyal give for the high-noise limit. At x = 2/3 the received pair is no longer entangled (the smallest eigenvalue of its partial transpose reaches 0), yet the assisted rate is still 2.5 times the unassisted one, because the entanglement was used before the noise acted.",
      ],
    },
    {
      heading: "Partly entangled pairs: the 1 + S(ρ_B) rule and why the Bell circuit stops being optimal",
      body: [
        "Real sources rarely give a perfect Bell pair. Garry Bowen’s 2001 paper on the capacity of superdense coding, which attributes the pure-state result to Hausladen, Jozsa, Schumacher, Westmoreland and Wootters (1996) and to Barenco and Ekert (1995), states that a pure entangled state of two D-level systems supports log D + S(ρ_B) bits per sent system, where ρ_B is the receiver’s reduced state. For mixed two-qubit states Bowen bounds the capacity of unitary encodings by 1 + S(ρ_B) − S(ρ_AB) and shows that the four Paulis with equal probability reach it.",
        "Take the pure state cos θ|00⟩ + sin θ|11⟩. Its entanglement entropy is H₂(cos²θ), so the capacity is 1 + H₂(cos²θ). The four Pauli-encoded states are no longer orthogonal: I and Z produce states with overlap |cos²θ − sin²θ|. The table compares the capacity, computed as the Holevo quantity of the four encoded states, with what the plain CNOT-and-Hadamard decoder recovers.",
      ],
      table: {
        caption: "Dense coding with a pure, partly entangled pair and Pauli encodings (QuantumAtlas NumPy calculation, 27 December 2026). The capacity column equals 1 + H₂(cos²θ) in every row.",
        headers: ["cos²θ", "Entanglement entropy (bits)", "Capacity 1 + S(ρ_B) (bits)", "Plain Bell decoder (bits)", "Overlap of I and Z encodings"],
        rows: [
          ["0.50", "1.0000", "2.0000", "2.0000", "0.00"],
          ["0.75", "0.8113", "1.8113", "1.6454", "0.50"],
          ["0.90", "0.4690", "1.4690", "1.2781", "0.80"],
          ["0.99", "0.0808", "1.0808", "1.0288", "0.98"],
          ["1.00", "0.0000", "1.0000", "1.0000", "1.00"],
        ],
      },
      after: [
        "Each ebit’s worth of entropy adds the same amount to the rate, so a pair with 0.469 bits of entanglement adds 0.469 bits. The gap between the last two numeric columns shows that a fixed Bell measurement is not the optimal decoder for non-maximal pairs; reaching the capacity needs collective measurements over many uses, as in the Holevo–Schumacher–Westmoreland coding theorems. A practical alternative is to distil near-perfect pairs first and then run ordinary dense coding; Bowen notes that, if the hashing inequality holds, the capacity is at most 1 + E_D, with E_D the distillable entanglement.",
      ],
    },
    {
      heading: "Qutrits, ququarts and the d² message count",
      body: [
        "For d-level systems the Pauli operators generalise to the shift X|k⟩ = |k + 1 mod d⟩ and the clock Z|k⟩ = ωᵏ|k⟩ with ω = e^(2πi/d). Applying the d² products XᵃZᵇ to one half of the maximally entangled state Σₖ|kk⟩/√d gives d² mutually orthogonal states. For qutrits (d = 3) the nine states were checked numerically: the largest overlap between two different ones was 2.5 × 10⁻¹⁶, zero up to rounding. One transmitted qutrit therefore carries log₂9 ≈ 3.170 bits, against log₂3 ≈ 1.585 bits without entanglement.",
      ],
      table: {
        caption: "Ideal dense-coding rates per transmitted system (QuantumAtlas arithmetic); experimental values are the authors’ reported numbers.",
        headers: ["Dimension d", "Without entanglement, log₂d (bits)", "With one maximally entangled pair, 2log₂d (bits)", "Experimental note"],
        rows: [
          ["2 (qubit)", "1.000", "2.000", "Best linear-optics photon results 1.630 (2008) and 1.665 (2017)"],
          ["3 (qutrit)", "1.585", "3.170", "Not among the experiments opened for this page"],
          ["4 (ququart)", "2.000", "4.000", "Hu and coauthors (2018): five usable states, ideal log₂5 ≈ 2.32, measured 2.09 ± 0.01"],
          ["8", "3.000", "6.000", "Theory only here"],
          ["16", "4.000", "8.000", "Theory only here"],
        ],
      },
      after: [
        "The obstacle is the same as for qubits, only worse: the receiver needs a d²-outcome Bell measurement. Hu, Guo, Liu, Huang, Li and Guo, writing in Science Advances in 2018, say a complete four-dimensional Bell measurement is impossible with linear optics; they split the sixteen Bell states of their path-polarization ququarts into seven classes, chose one state from each of five classes, and so had an ideal capacity of log₂5 ≈ 2.32 bits. Their measured 2.09 is 90% of that ideal, and it is the first reported value above the two-bit limit for qubits and above log₂4 = 2 for a single ququart sent alone.",
      ],
    },
    {
      heading: "Photons, trapped ions and fibre: what each experiment reported",
      body: [
        "Every experiment below is a test of a Bell measurement as much as of dense coding. The channel capacity figures are the authors’ reported values, usually computed from the measured table of sent versus decoded messages; the ratio columns are QuantumAtlas arithmetic.",
      ],
      table: {
        caption: "Dense-coding experiments opened for this page, in order of publication. Reported values as published by each group.",
        headers: ["Year, group", "Platform", "Messages", "Reported capacity (bits)", "Share of the ideal", "What it did and did not show"],
        rows: [
          ["1996, Mattle, Weinfurter, Kwiat, Zeilinger (Innsbruck)", "Polarization-entangled 702 nm photon pairs from type-II down-conversion in BBO", "3 (one pair of Bell states not separated)", "log₂3 ≈ 1.585 ideal; 1.13 estimated from measured signal-to-noise", "0.71 of log₂3", "Encoding with wave plates and Bell analysis by two-photon interference; post-selected on detected pairs"],
          ["2004, Schaetz and coauthors (NIST Boulder)", "Two ⁹Be ions in one trap", "4", "1.16(1)", "0.58 of 2", "Complete Bell measurement on demand with every run counted; average transmission fidelity 0.85(1); all in one location"],
          ["2008, Barreiro, Wei, Kwiat (Illinois)", "Photons hyperentangled in polarization and orbital angular momentum", "4", "1.630(6)", "0.82 of 2", "Above the linear-optics threshold of 1.585, which the authors describe as the first such result; average success 94.8(2)%"],
          ["2017, Williams, Sadlier, Humble (Oak Ridge)", "810 nm photons with time-polarization hyperentanglement, 2 m polarization-maintaining fibre", "4", "1.665 ± 0.018", "0.83 of 2", "Complete Bell measurement with common detectors over fibre; image sent at an effective 1 bit per second"],
          ["2018, Hu and coauthors (USTC Hefei)", "Path-polarization entangled ququarts", "5 of 16", "2.09 ± 0.01", "0.90 of log₂5", "Above the 2-bit qubit limit, which the authors describe as a first; entangled-state fidelity up to 0.980 ± 0.001"],
        ],
      },
      after: [
        "Some details from the papers fill in the table. Mattle and colleagues pumped with a 351 nm argon-ion laser and sent the ASCII codes 75, 77 and 179 as fifteen trits instead of 24 bits; five trits give 3⁵ = 243 values, enough for any of these codes. When both photons were detected, their analyser identified the two singly resolved Bell states with reliabilities of 95% and 93%, and they report signal-to-noise ratios of 14.8, 13.0 and 8.5 for the three signals. Schaetz and colleagues reported correct-decoding probabilities of 0.84, 0.84, 0.84 and 0.87 for the four messages, noting that magnetic-field fluctuations and laser-beam instabilities limited them and that atom-photon coupling would be needed for distance.",
        "Barreiro, Wei and Kwiat point out, citing Calsamiglia and Lütkenhaus, that linear-optics schemes which try to distinguish all four Bell states succeed at most half the time, so their net capacity is at most 1 bit per photon; a 50% erasure of a 2-bit message indeed leaves 0.5 × 2 = 1 bit. Hyperentanglement avoids the problem by giving the analyser a second degree of freedom to work with. Williams, Sadlier and Humble report a source of 2.27 × 10⁵ pairs per second, about 200 coincidences per second at the receiver, and a 3.4 kB, four-colour, 100 × 136-pixel image received with 87% fidelity; 100 × 136 pixels at 2 bits each is exactly 27,200 bits, or 3,400 bytes.",
        "None of these was a long-distance link: the only link length stated among them is the 2 m fibre of 2017, and the only effective data rate stated, 1 bit per second, is far below any classical link. What they show is the encoding working and the Bell measurement improving, from three classes with photons to complete measurements in ions and in hyperentangled photons.",
      ],
    },
    {
      heading: "The mirror of teleportation, coherent bits and entanglement-assisted capacity",
      body: [
        "Teleportation spends one ebit and two classical bits to move one qubit; superdense coding spends one ebit and one qubit to move two classical bits. Written as resource inequalities, 2 cbits + 1 ebit ≥ 1 qubit and 1 qubit + 1 ebit ≥ 2 cbits. Composed naively the two lose something, because ordinary classical bits are irreversible: a measurement result written down cannot be un-written.",
        "Aram Harrow’s paper, posted in July 2003 and published in Physical Review Letters, repairs this with the coherent bit, or cobit, defined as the ability to perform |x⟩_A → |x⟩_A|x⟩_B. Keeping the sender’s message in a quantum register turns dense coding into 1 qubit + 1 ebit ≥ 2 cobits, and teleportation with coherent messages returns its ebit, giving 2 cobits ≥ 1 qubit + 1 ebit with the entanglement used as a catalyst. Together, 2 cobits = 1 qubit + 1 ebit: in Harrow’s words, “teleportation and super-dense coding are reversible so long as all of the classical communication is left coherent.” The same paper uses the idea to generalise dense coding to preparing arbitrary quantum states.",
        "The other line of descent is channel capacity. Bennett, Shor, Smolin and Thapliyal’s 1999 paper shows that prior entanglement can raise the classical capacity of some noisy channels by a large constant factor, most strongly for very noisy channels that still have positive classical capacity but zero quantum capacity. For the d-dimensional erasure channel, which loses the system with probability x and flags the loss, their result is C_E = 2(1 − x)log d, exactly twice the unassisted (1 − x)log d. For the depolarizing channel the gain grows with noise, towards a factor d + 1. Dense coding over the noisy channel is the encoding that achieves these values.",
      ],
      bullets: [
        "Superdense coding: 1 qubit + 1 ebit ≥ 2 cbits (Bennett and Wiesner, 1992).",
        "Teleportation: 2 cbits + 1 ebit ≥ 1 qubit (Bennett and five coauthors, 1993; see the teleportation page).",
        "Coherent version: 2 cobits = 1 qubit + 1 ebit, ebit catalytic in one direction (Harrow, 2003).",
        "Erasure channel with probability 0.5: C_E = 1 bit against 0.5 bits unassisted, a factor of exactly 2 (formula from the 1999 paper, numbers computed here).",
      ],
    },
    {
      heading: "Open problems, and how to read a dense-coding headline",
      body: [
        "The noiseless protocol is fully understood. The open work is about doing it well and about the general theory of entanglement-assisted communication with imperfect resources: exact capacities for mixed states of higher dimension (Bowen’s 2001 paper proves the two-qubit and qutrit cases and conjectures the general formula), efficient high-dimensional Bell measurements for photons, and dense coding inside networks where the pairs themselves are produced by lossy links and entanglement swapping.",
      ],
      bullets: [
        "Ask what was counted. A capacity above 1 bit per photon usually refers to the photon sent after the pair was shared; counting the pair’s own distribution, the rate per transmitted particle never exceeds 1 bit per qubit dimension.",
        "Ask whether runs were post-selected. Photonic results are typically computed on detected coincidences; the 2004 ion experiment counted every run.",
        "Ask what the ideal was. A three-message experiment cannot exceed 1.585 bits and a five-message ququart experiment cannot exceed 2.32 bits, so compare results with their own ceiling as well as with 2.",
        "Ask about distance and rate. The only link length stated in the experiments above is 2 m of fibre (2017), with an effective rate of 1 bit per second including classical framing and calibration.",
        "Check the pair quality. On this page’s depolarizing model, 1.9 bits need a Bell overlap near 0.99 and anything below about 0.81 is worse than one classical bit.",
        "Treat “faster than light” or “two bits in one qubit” claims with care: the sent system still has to travel, and the second bit was paid for in advance with entanglement.",
      ],
    },
  ],
  refs: [
    { title: "Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states (C. H. Bennett, S. J. Wiesner)", url: "https://courses.physics.illinois.edu/phys513/sp2016/reading/week9/PhysRevLett.69.2881.pdf", publisher: "Physical Review Letters 69, 2881 (1992), course copy hosted by the University of Illinois", note: "Opened 27 December 2026. Full text: checked the received date of 16 June 1992 and issue date of 16 November 1992, the singlet example, the identity and 180° rotations about z, x and y, the round-trip roles, the statement that the scheme is no more efficient than direct encoding but allows off-peak transmission, the security caveat, the infeasibility remark about the joint measurement and the optical down-conversion proposal." },
    { title: "Dense coding in experimental quantum communication (K. Mattle, H. Weinfurter, P. G. Kwiat, A. Zeilinger)", url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week9/Dense_coding_Zeilinger1996.pdf", publisher: "Physical Review Letters 76, 4656 (1996), course copy hosted by the University of Illinois", note: "Opened 27 December 2026. Full text: checked the 351 nm pump and 702 nm type-II BBO source, the three-message Bell analysis by two-photon interference, the log₂3 ≈ 1.58 claim, the 1.13-bit estimate from signal-to-noise ratios, reliabilities of 95% and 93%, signal-to-noise ratios 14.8, 13.0 and 8.5, and the message of codes 75, 77 and 179 sent as 15 trits." },
    { title: "Quantum dense coding with atomic qubits (T. Schaetz, M. D. Barrett, D. Leibfried, J. Chiaverini, J. Britton, W. M. Itano, J. D. Jost, C. Langer, D. J. Wineland)", url: "https://tf.nist.gov/general/pdf/1956.pdf", publisher: "NIST; Physical Review Letters 93, 040505 (2004)", note: "Opened 27 December 2026. Full text: checked two ⁹Be ions, the geometric phase gate and single-qubit rotations used for the Bell measurement, operation without post-selection, average transmission fidelity 0.85(1), correct-decoding probabilities 0.84, 0.84, 0.84 and 0.87, capacity 1.16(1) against an ideal 2, and the note that all operations were in one location." },
    { title: "Beating the channel capacity limit for linear photonic superdense coding (J. T. Barreiro, T.-C. Wei, P. G. Kwiat)", url: "https://arxiv.org/pdf/1009.5128", publisher: "arXiv:1009.5128 (Nature Physics 4, 282, 2008)", note: "Opened 27 December 2026. Full text and abstract page: checked the linear-optics limit of log₂3 ≈ 1.585 bits, the 50% bound for probabilistic complete analysers attributed to Calsamiglia and Lütkenhaus, polarization and orbital-angular-momentum hyperentanglement, the four encodings on spin, the measured 1.630(6) bits, average success 94.8(2)%, the simulated 1.64(2), and the journal reference listed on the abstract page." },
    { title: "Superdense coding over optical fiber links with complete Bell-state measurements (B. P. Williams, R. J. Sadlier, T. S. Humble)", url: "https://arxiv.org/pdf/1609.00713", publisher: "arXiv:1609.00713 (Physical Review Letters 118, 050501, 2017)", note: "Opened 27 December 2026. Full text: checked time-polarization hyperentanglement with linear optics and common detectors, the 810 nm Sagnac PPKTP source with 2.27 × 10⁵ pairs per second, the 2 m polarization-maintaining fibre, capacity 1.665 ± 0.018, the 3.4 kB 100 × 136 four-colour image at 87% fidelity and the effective rate of 1 bit per second. Journal volume, issue and date of 1 February 2017 checked on the OSTI record." },
    { title: "Beating the channel capacity limit for superdense coding with entangled ququarts (X.-M. Hu, Y. Guo, B.-H. Liu, Y.-F. Huang, C.-F. Li, G.-C. Guo)", url: "https://www.arxiv.org/pdf/1807.10452", publisher: "arXiv:1807.10452 (Science Advances 4, eaat9304, 2018)", note: "Opened 27 December 2026. Full text: checked the path-polarization ququarts, the statement that a complete four-dimensional Bell measurement is impossible with linear optics, the seven classes and five chosen states, the ideal log₂5 ≈ 2.32, the measured 2.09 ± 0.01, the entangled-state fidelity up to 0.980 ± 0.001 and the image fidelity 0.952. The journal details were checked on the USTC faculty publication page." },
    { title: "Entanglement-assisted classical capacity of noisy quantum channels (C. H. Bennett, P. W. Shor, J. A. Smolin, A. V. Thapliyal)", url: "https://www.arxiv.org/pdf/quant-ph/9904023", publisher: "arXiv:quant-ph/9904023 (DOI 10.1103/PhysRevLett.83.3081)", note: "Opened 27 December 2026. Full text and abstract page: checked the depolarizing channel definition, C_E = 2log₂d − H_d²(1 − x(d² − 1)/d²), the one-shot C₁ = log₂d − H_d(1 − x(d − 1)/d), the superdense-coding lower bound and teleportation upper bound, the 2/3-depolarizing example of about 0.2075 against 0.0817 bits, the ratio approaching d + 1, and the erasure result C_E = 2(1 − x)log d." },
    { title: "Classical information capacity of superdense coding (G. Bowen)", url: "https://arxiv.org/pdf/quant-ph/0101117", publisher: "arXiv:quant-ph/0101117 (2001)", note: "Opened 27 December 2026. Full text: checked the bound C ≤ 1 + S(ρ_B) − S(ρ_AB) for two-qubit mixed states, attainment with equiprobable Paulis, the pure-state formula log D + S(ρ_B) attributed to Hausladen et al. (1996) and Barenco and Ekert (1995), the qutrit case with nine unitaries, the conjecture for general dimensions and the remark linking capacity to distillable entanglement." },
    { title: "Coherent communication of classical messages (A. W. Harrow)", url: "https://arxiv.org/pdf/quant-ph/0307091", publisher: "arXiv:quant-ph/0307091 (DOI 10.1103/PhysRevLett.92.097902)", note: "Opened 27 December 2026. Full text and abstract page: checked the definition of a cobit as |x⟩_A → |x⟩_A|x⟩_B, coherent super-dense coding 1 qubit + 1 ebit ≥ 2 cobits, coherent teleportation with catalytic entanglement, the equality 2 cobits = 1 qubit + 1 ebit, the sentence that teleportation and super-dense coding are reversible if classical communication is kept coherent, and the DOI." },
    { title: "Basics of quantum information: Superdense coding", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/superdense-coding.md", publisher: "IBM Quantum Learning", note: "Opened 27 December 2026. Checked the encoding rule (Z on A if d = 1, then X if c = 1), Bob’s decoding with CNOT and Hadamard with B giving c and A giving d, the statement of Holevo’s theorem that without shared entanglement one qubit cannot convey more than one classical bit, and the remark that the trade hardly seems worth it in practice." },
  ],
};
