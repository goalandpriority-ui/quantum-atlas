import type { DeepProfile } from "../deepTypes";

export const saffmanWalkerMolmerRydbergReview2010Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What the review covers, and which parts this page checks",
      body: [
        "Saffman, Walker and Mølmer’s review runs to seven sections. It is a survey, so it has no single theorem; its lasting contribution is a set of error formulas and estimates that let a reader decide whether a Rydberg gate can be good enough, plus a map of everything else the interaction was being used for in 2009. The page below works through the gate analysis in Section III and the laser budget in Section IV.B with fresh numbers, then sets the review’s predictions against what experiments measured afterwards.",
        "For transparency: the text of the arXiv PDF that this page worked from covered Sections I to IV.B. The experimental results of Section IV.C and the ensemble and optics material of Sections V to VII are described here from the section headings and from the original experimental papers, which we opened separately.",
      ],
      bullets: [
        "Section II: scaling laws with n, Förster versus van der Waals coupling, angular dependence and field tuning.",
        "Section III: the blockade gate and its error, alternative protocols and scalability.",
        "Section IV: traps, coherent Rydberg excitation, and the first two-atom experiments.",
        "Section V: ensembles, collective encoding, a 1,000-bit collectively encoded computer, squeezing and GHZ states.",
        "Sections VI and VII: Rydberg quantum optics, light–atom interfaces, communication, hybrid systems and an outlook.",
      ],
    },
    {
      heading: "Where the 7π/4 comes from: the π–2π–π sequence input by input",
      body: [
        "Eq. 26 of the review looks like it came out of a long calculation, but its leading decay term can be rebuilt by counting. Label the qubit levels |0⟩ and |1⟩ and the Rydberg level |r⟩, with the laser coupling only |1⟩ to |r⟩ at Rabi frequency Ω. A π pulse lasts π/Ω and moves population from |1⟩ to |r⟩; during it the Rydberg population rises as sin²(Ωt/2), so on average the atom spends half the pulse, π/(2Ω), in |r⟩. A 2π pulse lasts 2π/Ω, returns the atom to |1⟩ with a sign flip, and spends π/Ω in |r⟩ on average.",
        "Now run the four inputs through the sequence: π pulse on the control, 2π pulse on the target, π pulse on the control. The table counts the time spent in the Rydberg state, in units of π/Ω, and the sign each input ends with.",
      ],
      table: {
        caption: "Rydberg occupation time and final sign for each input of the π–2π–π blockade gate (traced for this page; the gate itself is the one described in the review’s Section III.B)",
        headers: ["Input (control, target)", "Control pulses", "Target 2π pulse", "Time in |r⟩ (units of π/Ω)", "Final sign"],
        rows: [
          ["|00⟩", "Not coupled", "Not coupled", "0", "+1"],
          ["|01⟩", "Not coupled", "Runs freely: π/Ω on average in |r⟩", "1", "−1"],
          ["|10⟩", "Up and back: π/(2Ω) twice, plus 2π/Ω waiting in |r⟩", "Not coupled", "0.5 + 2 + 0.5 = 3", "−1"],
          ["|11⟩", "Up and back, waiting 2π/Ω in |r⟩", "Blockaded: stays in |1⟩", "3", "−1"],
          ["Average over four inputs", "", "", "7/4", "diag(1, −1, −1, −1)"],
        ],
      },
      after: [
        "The total is 7π/Ω and the average is 7π/(4Ω). With a Rydberg decay rate of 1/τ, the probability of a decay during the gate is that time divided by τ, which is exactly the first term of Eq. 26, 7π/(4Ωτ). The control’s two π pulses together act as a 2π rotation, which is why |10⟩ and |11⟩ end with a minus sign; the result is the controlled-Z gate diag(1, −1, −1, −1) that the review states, and, as the review notes, π/2 rotations of the target before and after turn it into a CNOT.",
        "The second term has a similar origin. Only |11⟩ tests the blockade: the target is driven while the control sits in |r⟩, so the target’s transition is detuned by B. An off-resonant drive of strength Ω and detuning B leaves behind, on average over the oscillation, a population of about Ω²/(2B²) in the doubly excited state. One input out of four carries that error, giving Ω²/(8B²), which the review describes as the probability of an atom being left in the Rydberg level at the end of the gate. The table also shows why the review says |11⟩ gives the largest errors: it has both the longest Rydberg time and the blockade leak.",
      ],
    },
    {
      heading: "Balancing decay against leakage, worked through and simulated",
      body: [
        "Write E(Ω) = a/Ω + bΩ² with a = 7π/(4τ) and b = 1/(8B²). Setting dE/dΩ = 0 gives a/Ω = 2bΩ², so at the optimum the decay term is always exactly twice the leakage term, and Ω_opt = (a/2b)^(1/3) = (7π)^(1/3) B^(2/3)/τ^(1/3), which is the review’s Eq. 27. Substituting back gives the review’s Eq. 28, E_min = 3(7π)^(2/3)/8 × (Bτ)^(−2/3). This site’s dictionary entry on the Rydberg blockade already evaluates these formulas for n = 100, so this page uses a different case and then tests the formula against a direct simulation.",
        "Illustration chosen for this page: n = 75, for which the review’s Fig. 14 uses τ = 180 μs, and a blockade shift B/2π = 20 MHz. Then Bτ = 2π × 20 × 10⁶ × 180 × 10⁻⁶ ≈ 22,619. Eq. 27 gives Ω_opt/2π ≈ 1.981 MHz and Eq. 28 gives E_min ≈ 3.68 × 10⁻³, split as 2.45 × 10⁻³ from decay and 1.23 × 10⁻³ from leakage. The three pulses take 4π/Ω, about 1.01 μs.",
        "To test the formula, the listing below builds the two-atom Hamiltonian with three levels per atom (0, 1 and r), a blockade energy B on |rr⟩, decay as a loss rate 1/τ on each Rydberg level, and runs the three pulses. It reports, for each basis input, the population that fails to return and the phase it ends with.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (and SciPy 1.18.1 for the matrix exponential). Square-pulse π–2π–π gate with decay and finite blockade; its printed output is quoted in the paragraph after it.",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "pi = np.pi",
          "tau, B = 180e-6, 2*pi*20e6                    # illustration: n = 75 lifetime, B/2π = 20 MHz",
          "Om = (7*pi)**(1/3) * B**(2/3) / tau**(1/3)    # review’s Eq. 27",
          "s = np.zeros((3, 3)); s[1, 2] = s[2, 1] = Om/2  # levels 0, 1, r; laser on 1 <-> r",
          "nr, I = np.diag([0, 0, 1.0]), np.eye(3)",
          "H0 = B*np.kron(nr, nr) - 0.5j/tau*(np.kron(nr, I) + np.kron(I, nr))",
          "Uc = expm(-1j*(np.kron(s, I) + H0)*pi/Om)       # pi pulse on control",
          "Ut = expm(-1j*(np.kron(I, s) + H0)*2*pi/Om)     # 2pi pulse on target",
          "U = Uc @ Ut @ Uc",
          "for a, b in [(0, 0), (0, 1), (1, 0), (1, 1)]:",
          "    k = 3*a + b; amp = U[k, k]",
          "    print(f\"|{a}{b}>  error {1-abs(amp)**2:.5f}  phase/pi {np.angle(amp)/pi:+.4f}\")",
          "err = np.mean([1-abs(U[k, k])**2 for k in (0, 1, 3, 4)])",
          "print(f\"Omega/2pi = {Om/2/pi/1e6:.3f} MHz, average error {err:.5f}\")",
          "print(f\"Eq. 28 estimate {3*(7*pi)**(2/3)/8/(B*tau)**(2/3):.5f}\")",
        ],
      },
      after: [
        "The script printed, per input, error and phase/π: |00⟩ 0.00000 and +0.0000; |01⟩ 0.00140 and +1.0000; |10⟩ 0.00420 and +1.0000; |11⟩ 0.00605 and −0.9512. It then printed Ω/2π = 1.981 MHz, an average error of 0.00291, and an Eq. 28 estimate of 0.00368. The simulated average is lower than the formula; the next paragraph shows why.",
        "Three things come out of the simulation. First, the decay term is right: with the blockade made effectively infinite, the simulated average error is 2.449 × 10⁻³ against 2.453 × 10⁻³ from 7π/(4Ωτ). Second, the leakage term is an average, not a value: with decay switched off, the blockade-only error at exactly B/2π = 20 MHz is 4.6 × 10⁻⁴, well under the formula’s 1.23 × 10⁻³, because the leftover population oscillates with B/Ω. Scanning B over ±10 percent, the leakage error runs from almost zero to 1.98 times the formula and averages 0.98 times it. So Eq. 26 is a good estimate for a setup whose B is not tuned to a lucky value, and a pessimistic one for a setup that is.",
        "Third, the |11⟩ amplitude ends with phase −0.9512π instead of −π, an extra 0.153 rad. A light-shift estimate gives πΩ/(2B) ≈ 0.156 rad, close to the simulated value. A basis-state average is blind to this, since each input’s population is unaffected. A fidelity that includes superposition inputs is not: a controlled-phase gate whose |11⟩ phase is off by φ has entanglement fidelity (10 + 6 cos φ)/16, which for φ = 0.153 rad is 0.9956, an error of 4.4 × 10⁻³ and an average-gate-fidelity error of 3.5 × 10⁻³. These numbers are computed for this page. The review’s text, as far as the part we read goes, does not discuss this phase; it is one of the quantities that the pulse-designed gates of the 2019 to 2024 experiments had to get right.",
      ],
    },
    {
      heading: "What the two-thirds power means for choosing a Rydberg level",
      body: [
        "Because E_min depends on Bτ only through a two-thirds power, reaching an error target requires a definite product of blockade shift and lifetime: Bτ ≈ 1.6 × 10⁵ for 10⁻³ and Bτ ≈ 5.05 × 10⁶ for 10⁻⁴ (computed for this page from Eq. 28). Each extra factor of ten in Bτ buys only a factor of 10^(2/3) ≈ 4.64 in error. The table converts those products into the blockade shift a gate designer would need at each of the lifetimes the review uses in Fig. 14.",
      ],
      table: {
        caption: "Blockade shift and Rabi frequency needed for a given intrinsic error at the review’s Fig. 14 lifetimes (lifetimes from the review; every other column computed for this page from Eqs. 27 and 28)",
        headers: ["n", "τ (μs, review)", "B/2π for E = 10⁻³", "Ω_opt/2π for E = 10⁻³", "Gate time 4π/Ω", "B/2π for E = 10⁻⁴", "Ω_opt/2π for E = 10⁻⁴"],
        rows: [
          ["50", "70", "363 MHz", "18.8 MHz", "0.11 μs", "11.5 GHz", "188 MHz"],
          ["75", "180", "141 MHz", "7.29 MHz", "0.27 μs", "4.47 GHz", "72.9 MHz"],
          ["100", "340", "74.8 MHz", "3.86 MHz", "0.52 μs", "2.36 GHz", "38.6 MHz"],
          ["125", "570", "44.6 MHz", "2.30 MHz", "0.87 μs", "1.41 GHz", "23.0 MHz"],
          ["150", "860", "29.6 MHz", "1.53 MHz", "1.31 μs", "935 MHz", "15.3 MHz"],
          ["175", "1,200", "21.2 MHz", "1.09 MHz", "1.83 μs", "670 MHz", "10.9 MHz"],
          ["200", "1,600", "15.9 MHz", "0.82 MHz", "2.44 μs", "502 MHz", "8.20 MHz"],
        ],
      },
      after: [
        "Two lessons follow. At 10⁻³ the numbers are comfortable: a few megahertz of Rabi frequency and tens of megahertz of blockade, which is what the review’s laser budget (next section) delivers at n = 100. At 10⁻⁴ the intrinsic optimum asks for Rabi frequencies of 8 to 190 MHz, far beyond the 1.2 MHz the same laser budget provides, and the review’s own Section IV.B adds that a 10⁻⁴ gate at Ω/2π ≈ 1 MHz needs the neighbouring Rydberg levels more than 200 MHz away, which happens only near n ≈ 325. So the intrinsic formula alone overstates how easily 10⁻⁴ can be reached; laser power, which the review says must grow as n³ to keep Ω and the scattering fixed, becomes the binding limit.",
        "The lifetimes themselves carry a second lesson. Between n = 50 and n = 200 the review’s lifetimes grow by a factor of 22.9, while an n³ law would give 64. A least-squares fit of the seven values gives τ ∝ n^2.26 (computed for this page). The shortfall is consistent with what the review says about blackbody radiation: its rate falls only as 1/n², so at room temperature it takes a growing share of the decay as n rises.",
      ],
    },
    {
      heading: "Rebuilding the 100d5/2 laser budget from its inputs",
      body: [
        "Section IV.B gives a concrete excitation scheme for rubidium-87: 780 nm light to the 5p3/2 intermediate level, 480 nm light up to 100d5/2, both focused to a 3 μm waist, with 1 μW and 300 mW of power, single-photon Rabi frequencies Ω₁/2π = 225 MHz and Ω₂/2π = 210 MHz, and a detuning Δ/2π = 20 GHz from the intermediate level. It quotes two error numbers. Here is a reconstruction of both from those inputs, using the 5p3/2 linewidth γ/2π = 6.0666 MHz and the atomic mass 1.443 × 10⁻²⁵ kg from Steck’s Rubidium 87 D Line Data.",
        "Step 1, the two-photon Rabi frequency. Far from the intermediate level, the effective coupling is Ω = Ω₁Ω₂/(2Δ) = 225 × 210/(2 × 20,000) MHz = 1.18 MHz, matching the review’s 1.2 MHz.",
        "Step 2, scattering from the intermediate level. During a π pulse of length π/Ω, the atom is in the ground state or the Rydberg state about half the time each, and from them it borrows intermediate-state population Ω₁²/(4Δ²) and Ω₂²/(4Δ²) respectively. The scattering probability is the linewidth times that population times the pulse length, which simplifies to P = (πγ/4Δ)(Ω₁/Ω₂ + Ω₂/Ω₁). With the numbers above, P = (π × 6.0666/80,000) × (1.071 + 0.933) = 4.8 × 10⁻⁴. The review quotes 5 × 10⁻⁴. The formula is our derivation; the review’s own expression may differ in detail.",
        "Step 3, Doppler shifts. With counter-propagating beams the photon momenta partly cancel: k_eff = 2π(1/480 nm − 1/780 nm) = 5.04 μm⁻¹. At 10 μK the rms velocity along the beam is √(k_B T/m) = 3.09 cm/s, so the rms Doppler detuning is k_eff × v = 2π × 24.8 kHz. Averaging the transfer error of a π pulse over a Gaussian spread of detunings gives 4.4 × 10⁻⁴, close to (24.8 kHz/1.18 MHz)², against the review’s 4 × 10⁻⁴.",
      ],
      table: {
        caption: "The review’s 100d5/2 laser budget next to this page’s reconstruction (inputs and quoted errors from the review’s Section IV.B; rubidium constants from Steck; reconstruction computed for this page)",
        headers: ["Quantity", "Review’s value", "Reconstructed here", "How"],
        rows: [
          ["Two-photon Rabi frequency Ω/2π", "1.2 MHz", "1.18 MHz", "Ω₁Ω₂/(2Δ)"],
          ["Intermediate-state scattering per π pulse", "5 × 10⁻⁴", "4.8 × 10⁻⁴", "(πγ/4Δ)(Ω₁/Ω₂ + Ω₂/Ω₁), γ/2π = 6.0666 MHz"],
          ["rms Doppler detuning at 10 μK", "Not quoted", "2π × 24.8 kHz", "k_eff √(k_B T/m), k_eff = 5.04 μm⁻¹"],
          ["Doppler error, counter-propagating", "4 × 10⁻⁴", "4.4 × 10⁻⁴", "π-pulse error averaged over Gaussian detunings"],
          ["Doppler error, co-propagating", "Not quoted", "7.8 × 10⁻³", "Same, with k_eff = 21.1 μm⁻¹"],
          ["Sum of the two quoted terms", "Below 10⁻³ (target)", "9.2 × 10⁻⁴", "4.8 × 10⁻⁴ + 4.4 × 10⁻⁴"],
        ],
      },
      after: [
        "The reconstruction agrees with the review to the precision it quotes, and it shows where the design choices bite. Running the beams the same way would raise the Doppler error 17.6-fold to about 7.8 × 10⁻³, which is why the counter-propagating geometry matters. The power figures also say something about the atom: the 480 nm beam needs 300,000 times the power of the 780 nm beam to produce a similar Rabi frequency, so the dipole matrix element to 100d5/2 is about √300,000 × 225/210 ≈ 590 times smaller than the one on the D2 line, assuming the same waist for both beams as the review states. Finally, the two terms already use 92 percent of a 10⁻³ budget before laser noise is counted; for that, the review points to reference-cavity locking, with linewidths near 100 Hz, as adequate for microsecond pulses.",
      ],
    },
    {
      heading: "Gate families the review weighed against the blockade gate",
      body: [
        "The blockade gate’s selling point, in the review’s analysis, is that it does not need the interaction strength to be known precisely; it needs only to be large. The alternatives each trade that property for something else.",
      ],
      bullets: [
        "Interaction gate: both atoms are excited, and the interaction shift Δ_dd itself writes the phase over a waiting time T = π/Δ_dd. It needs no individual addressing but requires Δ_dd much smaller than Ω, and the phase then depends directly on the atoms’ separation. The review gives a minimum error near 0.003 for rubidium-87 with a 100 μs lifetime and a 6,834 MHz qubit splitting.",
        "Interference gate (credited to Brion and coauthors, 2007): the interaction suppresses one of two excitation pathways, and the resulting interference produces a conditional phase while keeping Rydberg population small. The review notes it is slow, so it pays in spontaneous emission even though the Rydberg states are barely populated.",
        "Amplitude-swap gate: blockade by the control decides whether a population swap on the target proceeds; with the control in one state the swap is blocked, in the other it happens, giving a CNOT up to an overall sign.",
        "Ensemble gates and collective encoding (Section V): a cloud of N atoms inside one blockade radius can carry many qubits as collective excitations, and the review devotes a subsection to a 1,000-bit collectively encoded computer. The gate and processor experiments cited on this page all use one atom per qubit instead.",
      ],
      after: [
        "The choice that later experiments made sits between these. Levine and coauthors in 2019 described a fast CZ protocol with only global coupling of the two qubits to the Rydberg state, which removes the individual addressing that the π–2π–π sequence needs, and Evered and coauthors in 2023 used single-pulse gates designed with optimal control. Both still rely on the blockade, not on a precisely known interaction, which is the property the review singled out.",
      ],
    },
    {
      heading: "From 0.73 to 0.997: measured results against the 10⁻³ target",
      body: [
        "The table lists, from the papers themselves, what Rydberg two-atom experiments reported from the review’s time to 2025. The last column is computed for this page: how many times smaller the error is than the 2010 CNOT’s error of 0.27. Fidelity definitions differ between papers (CNOT truth-table fidelity, Bell-state fidelity, benchmarked CZ fidelity), so the column shows trend, not a like-for-like ranking.",
      ],
      table: {
        caption: "Rydberg two-atom experiments, 2009 to 2025, as reported by each source (error ratio computed for this page)",
        headers: ["Year", "Group and paper", "What was shown", "Reported number", "Error vs 0.27"],
        rows: [
          ["2009", "Madison: Urban et al., Nature Physics", "Blockade between two atoms more than 10 μm apart, 79d5/2", "Double-excitation probability about 30%", "n/a"],
          ["2010", "Palaiseau: Wilk et al., PRL", "Entanglement of two ⁸⁷Rb atoms 4 μm apart in about 200 ns", "0.75 for surviving pairs; 61% of pairs survived (0.46 overall, computed)", "n/a"],
          ["2010", "Madison: Isenhower et al., PRL", "First neutral-atom CNOT, atoms more than 8 μm apart", "0.73 and 0.72 for two protocols", "1.0×"],
          ["2019", "Harvard: Levine et al., PRL", "Parallel CZ with global Rydberg coupling; three-qubit Toffoli shown", "CZ ≥ 0.974(3) over five pairs; Bell state ≥ 0.950(2)", "10×"],
          ["2023", "Harvard: Evered et al., Nature", "Optimal-control single-pulse gates on up to 60 atoms in parallel", "0.995", "54×"],
          ["2024", "Endres group: Tsai et al., PRX Quantum", "Time-optimal CZ with an ab initio error model", "0.9971(5) after leakage correction", "93×"],
          ["2025", "USTC, as reported in Wang et al.’s 2026 review", "Two-qubit gate on a tweezer array", "99.84% (secondary report)", "169×"],
        ],
      },
      after: [
        "Wilk and coauthors’ 0.75 applies only to the 61 percent of pairs that still had both atoms at the end, so the fraction of attempts that ended in the target entangled state was about 0.46. The review was therefore making a prediction, not reporting one, when it argued for errors near 10⁻³.",
        "The prediction held up within about a factor of three. Tsai and coauthors’ 2.9 × 10⁻³ error in 2024 is close to the 1.4 × 10⁻³ that Eq. 28 gives at Bτ = 10⁵, and they report an ab initio error model that explains the remaining infidelity with several sources contributing, rather than the two intrinsic terms alone. Their prediction that about 0.999 is feasible with realistic upgrades is a forecast by those authors, not a measurement.",
      ],
    },
    {
      heading: "Scalability: the 470 and 7,600 estimate next to arrays that exist",
      body: [
        "The review’s Eq. 34 estimates the largest register in which every atom is within blockade range of every other. With van der Waals interactions it scales as E^(1/3) n^(2/3) in two dimensions and as E^(1/2) n in three, and the authors evaluate it at n = 100 and E = 0.001 to get about 470 and 7,600 qubits. The scaling laws make the estimate easy to move (computed for this page): allowing an error of 0.01 raises the numbers to about 1,013 and 24,000; going to n = 200 at E = 0.001 gives about 746 and 15,200.",
        "Arrays have since passed the 2D number, but by a different route. Wang and coauthors’ 2026 review reports a 2025 Caltech array of 6,100 cesium atoms in 12,000 tweezer sites and a 2025 experiment that kept more than 3,000 atoms in continuous operation for over two hours by reloading 300,000 atoms per second. Bluvstein and coauthors’ 2023 logical processor ran 280 physical qubits. None of these has every atom inside one blockade radius; instead, atoms are moved by tweezers so that the pairs that need a gate are brought next to each other.",
        "So the estimate bounds what a static array can do in one step, for example a multi-qubit gate, but it is not a ceiling on machine size.",
      ],
    },
    {
      heading: "Common misreadings, and questions still open in 2026",
      body: [
        "A few of the review’s statements are easy to quote beyond what they say.",
      ],
      bullets: [
        "“The review showed 10⁻³ gates.” It showed that the intrinsic physics and a specific laser budget allow errors around 10⁻³. The experiments it reported were at 0.73 to 0.75.",
        "“Eq. 28 is the gate fidelity.” It is a population error averaged over basis inputs for a square-pulse gate. It omits laser noise and, as the simulation on this page shows, does not register the extra |11⟩ phase from an imperfect blockade.",
        "“Higher n is always better.” Bτ grows with n, but the review also gives laser power growing as n³ and DC Stark shifts growing as n⁷, so stray-field sensitivity and power set a practical upper limit, which it places around n ≈ 300.",
        "“Rydberg lifetimes grow as n³.” That is the radiative law; the room-temperature lifetimes the review uses grow nearer n^2.26.",
      ],
      after: [
        "Open questions the review flagged, with where they stood when this page was checked: trapping Rydberg atoms remains awkward, since the review notes that photoionization in millikelvin-deep traps exceeds radiative decay, and it lists trap designs insensitive to the atom’s internal state and control of stray electric fields among the open issues. Atom loss, which the review saw as a large problem in 2010, is now handled by reloading rather than avoided, as the continuous-operation result above shows. Laser noise, which the review treated as a technical item, is the subject of Tsai and coauthors’ 2024 fidelity response theory. Whether 0.999 two-qubit fidelity can be held uniformly across thousands of atoms had not been shown in the sources we opened.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum information with Rydberg atoms (arXiv:0909.4777)",
      url: "https://arxiv.org/abs/0909.4777",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the title, the authors M. Saffman, T. G. Walker and K. Mølmer, first submission on 25 September 2009 and v3 of 12 May 2010, the DOI 10.1103/RevModPhys.82.2313, and the abstract (n⁴ interactions, n³ lifetimes, uses beyond the original gate proposal). Also opened the full text at arxiv.org/pdf/0909.4777v3, whose extracted text covered Sections I to IV.B: checked the section list, affiliations, the π–2π–π gate and its CZ form, Eqs. 26 to 28 and the note that they correct the 2005 paper, Fig. 14 lifetimes and separations, the interaction-gate error of about 0.003, the 470 and 7,600 register estimate, the 100d5/2 laser budget, the n³ power scaling, the n ≈ 325 remark and the 100 Hz laser linewidths.",
    },
    {
      title: "Fast quantum gates for neutral atoms (arXiv:quant-ph/0004038)",
      url: "https://arxiv.org/abs/quant-ph/0004038",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Jaksch, Cirac, Zoller, Rolston, Côté and Lukin, the DOI 10.1103/PhysRevLett.85.2208, and the abstract: several schemes for fast two-qubit gates using dipole–dipole interactions of atoms excited to Rydberg states, with an analysis of imperfections.",
    },
    {
      title: "Observation of Rydberg blockade between two atoms (arXiv:0805.0758)",
      url: "https://arxiv.org/abs/0805.0758",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors (Urban, Johnson, Henage, Isenhower, Yavuz, Walker, Saffman), the DOI 10.1038/nphys1178, and the abstract: one atom in 79d5/2 blocks excitation of a second more than 10 μm away, with a double-excitation probability of about 30 percent. Also opened the article page at nature.com/articles/nphys1178, which gives Nature Physics volume 5, pages 110–114, 2009.",
    },
    {
      title: "Entanglement of two individual neutral atoms using Rydberg blockade (arXiv:0908.0454)",
      url: "https://arxiv.org/abs/0908.0454",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the Palaiseau authors from Wilk to Browaeys, the DOI 10.1103/PhysRevLett.104.010502, and the abstract: two ⁸⁷Rb atoms 4 μm apart, entanglement in about 200 ns, 61 percent of pairs surviving, fidelity 0.75 for those pairs.",
    },
    {
      title: "Demonstration of a neutral atom controlled-NOT quantum gate (arXiv:0907.5552)",
      url: "https://arxiv.org/abs/0907.5552",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors from Isenhower to Saffman, Phys. Rev. Lett. 104, 010503 (2010), and the abstract: atoms more than 8 μm apart, CNOT fidelities 0.73 and 0.72 for two protocols, entanglement at threshold from parity oscillations.",
    },
    {
      title: "Parallel implementation of high-fidelity multi-qubit gates with neutral atoms (arXiv:1908.06101)",
      url: "https://arxiv.org/abs/1908.06101",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors from Levine to Lukin, the DOI 10.1103/PhysRevLett.123.170503, and the abstract: CZ with global Rydberg coupling, CZ fidelity at least 97.4(3) percent averaged over five pairs, Bell-state fidelity at least 95.0(2) percent, a proof-of-principle Toffoli gate.",
    },
    {
      title: "High-fidelity parallel entangling gates on a neutral atom quantum computer (arXiv:2304.05420)",
      url: "https://arxiv.org/abs/2304.05420",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors from Evered to Lukin, the DOI 10.1038/s41586-023-06481-y, and the abstract: two-qubit fidelity 99.5 percent on up to 60 atoms in parallel, single-pulse gates from optimal control, dark states to reduce scattering.",
    },
    {
      title: "Benchmarking and fidelity response theory of high-fidelity Rydberg entangling gates (arXiv:2407.20184)",
      url: "https://arxiv.org/abs/2407.20184",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors Tsai, Sun, Shaw, Finkelstein and Endres, the DOI 10.1103/PRXQuantum.6.010331, and the abstract: time-optimal CZ, fidelity 0.9971(5) after correcting for leakage, an ab initio error model, a fidelity response theory for laser noise, and the authors’ prediction that about 0.999 is feasible.",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays (arXiv:2312.03982)",
      url: "https://arxiv.org/abs/2312.03982",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the authors from Bluvstein to Lukin, the DOI 10.1038/s41586-023-06927-3, and the abstract: up to 280 physical qubits, a zoned architecture, surface-code logic improving from distance 3 to 7, and up to 48 logical qubits in [[8,3,2]] codes with 228 logical two-qubit gates.",
    },
    {
      title: "Quantum computing with atomic qubits and Rydberg interactions: progress and challenges (arXiv:1605.05207)",
      url: "https://arxiv.org/abs/1605.05207",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Checked the single author M. Saffman, the DOI 10.1088/0953-4075/49/20/202001, and the abstract: architectures, Rydberg gate protocols and their fidelity, Rydberg dressing as an alternative, and an outlook. The abstract gives no numbers.",
    },
    {
      title: "Neutral Atom Quantum Computing: Principles, Routes, Progress, and Challenges (arXiv:2608.05010)",
      url: "https://arxiv.org/pdf/2608.05010",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Read the full text and checked the authors Wang, Wang, Li, Wang, Liang and Yan and the August 2026 date; the report of a 99.84 percent two-qubit fidelity attributed to a USTC team in 2025 (their reference to Lin et al., PRL 135, 063401); the 6,100-atom cesium array in 12,000 sites (their reference to Manetsch et al., Nature 2025); and continuous operation of more than 3,000 atoms for over two hours with 300,000 atoms per second reloading (their reference to Chiu et al., Nature 2025). This page did not open those primary papers, so the figures are given as this review reports them.",
    },
    {
      title: "Rubidium 87 D Line Data (revision 2.3.4)",
      url: "https://steck.us/alkalidata/rubidium87numbers.pdf",
      publisher: "Daniel A. Steck (steck.us)",
      note: "Opened 30 December 2026. Checked revision 2.3.4 of 8 August 2025: atomic mass 1.443 160 895 × 10⁻²⁵ kg, D2 vacuum wavelength 780.241 nm, 5²P₃/₂ lifetime 26.2348 ns, natural linewidth 2π × 6.0666 MHz, and ground-state hyperfine splitting 6.834 682 610 9 GHz, used in the laser-budget reconstruction.",
    },
  ],
};
