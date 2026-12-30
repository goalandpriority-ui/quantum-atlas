import type { DeepProfile } from "../deepTypes";

export const krantzQuantumEngineersGuide2019Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Six sections, weighted toward control and readout",
      body: [
        "The guide is long, and its page budget says what the authors thought an engineer most needs. The table uses the page numbers printed in the table of contents of arXiv version 5; the page counts are differences between consecutive start pages, computed for this page, so each count includes any partial page shared with the next section.",
        "Gates take the largest share, nineteen pages, followed by readout at thirteen. Circuit design and noise together take about as much space as gates alone. That balance is the main difference from physics reviews of the same period, which spend most of their length on the Hamiltonian and the light–matter coupling.",
      ],
      table: {
        caption: "Structure of arXiv:1904.06560v5 from its printed table of contents; page spans computed for this page on 30 December 2026.",
        headers: ["Section", "Topic", "Starts on page", "Pages to next section"],
        rows: [
          ["I", "Introduction and organisation", "2", "1"],
          ["II", "Engineering quantum circuits: oscillator to transmon, qubit and interaction Hamiltonians", "3", "9"],
          ["III", "Noise, decoherence and error mitigation", "12", "10"],
          ["IV", "Qubit control: logic gates, single-qubit gates, iSWAP, CPHASE, microwave-only gates, tunable coupling", "22", "19"],
          ["V", "Qubit readout: dispersive readout, demodulation, measurement strength, Purcell filters, parametric amplifiers", "41", "13"],
          ["VI", "Summary and outlook", "54", "1 (acknowledgments start on page 55)"],
        ],
      },
      after: [
        "A reader looking for one specific technique can use the subsection list: the virtual Z gate is IV.D.2 on page 30, the DRAG scheme IV.D.3 on page 30, the derivation of the iSWAP unitary IV.E.1 on page 31, CPHASE trajectory design IV.F.1 on page 35, the cross-resonance principle IV.G.1 on page 37, Purcell filters V.D on page 48 and the travelling-wave parametric amplifier V.E.3 on page 53.",
      ],
    },
    {
      heading: "The guide’s path from an LC circuit to a working qubit",
      body: [
        "Section II makes one argument, step by step, and every later section depends on it. Stated in plain words, the chain is short.",
      ],
      bullets: [
        "An LC circuit is a harmonic oscillator with resonant frequency ω_r = 1/√(LC). Its levels are evenly spaced, so a drive at the first transition also drives every higher one, and no pair of levels can be singled out.",
        "A Josephson junction obeys I = I_c sin φ and V = (ħ/2e) dφ/dt. Used in place of the linear inductor, it turns the parabolic potential into a cosine, E_J cos φ, and the levels move closer together as they go up. The authors’ Fig. 1 caption states the point: the uneven spacing is what allows the two lowest levels to be isolated.",
        "Writing the circuit in terms of the Cooper-pair number n and the phase φ gives H = 4E_C n² − E_J cos φ, with E_C = e²/2C_Σ and C_Σ the shunt plus junction capacitance. The guide remarks that the 4 is a historical artifact from single-electron devices.",
        "The ratio E_J/E_C sets the character of the circuit. Below about 1 the island charge is a good quantum number and the circuit is a charge qubit, very sensitive to stray charge. Above about 50, the transmon regime, charge sensitivity is exponentially suppressed while the anharmonicity falls only slowly.",
        "Near the bottom of the cosine well, the levels follow the Duffing form H = ω_q a†a + (α/2)a†a†aa, with ω_q ≈ (√(8E_J E_C) − E_C)/ħ and α ≈ −E_C. These two approximate relations are the design equations most readers take away.",
        "Replacing the single junction by a loop of two junctions makes E_J, and so the frequency, tunable by an external flux. Unequal junctions (ratio γ, asymmetry d = (γ − 1)/(γ + 1)) shrink the tuning range and the sensitivity to flux noise together.",
      ],
    },
    {
      heading: "Worked example: designing a 4.4 GHz transmon backwards from its spectrum",
      body: [
        "Designers usually know what spectrum they want and need to find the circuit. Take, as an illustration, a fixed-frequency transmon with f01 = 4.400 GHz and α/2π = −210 MHz, both inside the ranges the guide gives (3 to 6 GHz, 100 to 300 MHz). The Transmon Qubit lesson on this site runs the forward problem with other numbers; here the problem is turned around.",
        "Step 1, the textbook guess. Reading the guide’s approximations as exact gives E_C/h = 210 MHz from α = −E_C, then √(8E_J E_C) = 4.400 + 0.210 = 4.610 GHz, so E_J/h = 4.610²/(8 × 0.210) = 12.650 GHz and E_J/E_C = 60.2.",
        "Step 2, check the guess against the exact Hamiltonian. Writing H = 4E_C(n − n_g)² − E_J cos φ in the charge basis (n from −30 to 30, with cos φ coupling neighbouring charge states by E_J/2) and diagonalising gives f01 = 4.389 GHz and α/2π = −237.6 MHz. The frequency is 11 MHz low, which a designer could tolerate, but the anharmonicity is 13% too large, because at a ratio near 60 the exact α is about 1.13 E_C rather than E_C.",
        "Step 3, solve the exact problem. A two-variable root search on the exact spectrum gives E_J/h = 14.021 GHz and E_C/h = 188.4 MHz, a ratio of 74.4, with f01 = 4.400 GHz, f12 = 4.190 GHz and f23 = 3.961 GHz. The corrected design needs a charging energy 10% smaller than the naive one.",
        "Step 4, turn energies into hardware. From E_C = e²/2C_Σ the total capacitance is C_Σ = 102.8 fF. From E_J = I_c Φ0/2π the junction critical current is I_c = 28.2 nA, and the Josephson inductance Φ0/(2πI_c) is 11.66 nH. As a consistency check, 1/(2π√(L_J C_Σ)) = 4.597 GHz, which equals √(8E_J E_C) as it should: the bare plasma frequency sits about 197 MHz above the actual qubit transition.",
        "Step 5, check the charge sensitivity. Moving the offset charge n_g from 0 to 0.5 shifts f01 by only 0.156 kHz in this design, and the 1–2 transition by 6.4 kHz. The 1–2 transition is about forty times more charge-sensitive than the qubit transition, which matters for leakage and for qutrit use rather than for the qubit itself. All values in this example are computed for this page; the targets are illustrations, not a published device.",
      ],
      code: {
        caption: "Inverse transmon design by exact diagonalisation in the charge basis. Run on 30 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: guess: EJ=12.6501 EC=0.2100 -> f01=4.3891 alpha=-0.2376; solved: EJ=14.0214 EC=0.1884 EJ/EC=74.4; f01=4.4000 f12=4.1900 f23=3.9607; f01 shift between ng=0 and ng=0.5: 0.156 kHz.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import fsolve",
          "def levels(EJ, EC, ng=0.0, N=30):        # charge basis, energies in GHz (E/h)",
          "    n = np.arange(-N, N + 1)",
          "    H = np.diag(4 * EC * (n - ng) ** 2)",
          "    H -= np.diag(np.full(2 * N, EJ / 2), 1) + np.diag(np.full(2 * N, EJ / 2), -1)",
          "    E = np.linalg.eigvalsh(H)",
          "    return E - E[0]",
          "f01, alpha = 4.400, -0.210              # illustrative design targets, GHz",
          "EC0 = -alpha                            # first guess from alpha = -EC",
          "EJ0 = (f01 + EC0) ** 2 / (8 * EC0)      # and from f01 = sqrt(8 EJ EC) - EC",
          "E = levels(EJ0, EC0)",
          "print(f'guess: EJ={EJ0:.4f} EC={EC0:.4f} -> f01={E[1]:.4f} alpha={E[2]-2*E[1]:.4f}')",
          "def miss(x):",
          "    E = levels(*x)",
          "    return [E[1] - f01, E[2] - 2 * E[1] - alpha]",
          "EJ, EC = fsolve(miss, [EJ0, EC0])",
          "E0, E5 = levels(EJ, EC, 0.0), levels(EJ, EC, 0.5)",
          "print(f'solved: EJ={EJ:.4f} EC={EC:.4f} EJ/EC={EJ/EC:.1f}')",
          "print(f'f01={E0[1]:.4f} f12={E0[2]-E0[1]:.4f} f23={E0[3]-E0[2]:.4f}')",
          "print(f'f01 shift between ng=0 and ng=0.5: {abs(E0[1]-E5[1])*1e6:.3f} kHz')",
        ],
      },
    },
    {
      heading: "How far to push E_J/E_C when the frequency is fixed",
      body: [
        "The guide’s rule E_J/E_C ≥ 50 describes a trade: more charge immunity, less anharmonicity. The trade is easiest to see if the qubit frequency is held fixed, as it is in practice, because f01 is usually chosen first to fit the readout resonator and the neighbouring qubits. For each ratio in the table, E_C was solved so that the exact f01 equals 4.400 GHz; everything else follows from the exact spectrum.",
      ],
      table: {
        caption: "Transmon designs with exact f01 = 4.400 GHz at different E_J/E_C, computed for this page on 30 December 2026 by diagonalising the charge-basis Hamiltonian. Charge shift is the change of f01 between n_g = 0 and n_g = 0.5.",
        headers: ["E_J/E_C", "E_C/h (MHz)", "E_J/h (GHz)", "C_Σ (fF)", "α/2π (MHz)", "α/E_C", "Charge shift of f01"],
        rows: [
          ["10", "557.0", "5.570", "34.8", "−1,420.3", "−2.55", "140 MHz"],
          ["20", "380.8", "7.616", "50.9", "−554.2", "−1.46", "6.63 MHz"],
          ["40", "261.6", "10.462", "74.1", "−307.8", "−1.18", "63.3 kHz"],
          ["60", "211.0", "12.658", "91.8", "−238.8", "−1.13", "1.58 kHz"],
          ["80", "181.4", "14.513", "106.8", "−201.3", "−1.11", "67 Hz"],
          ["120", "146.9", "17.630", "131.8", "−159.5", "−1.09", "0.3 Hz"],
        ],
      },
      after: [
        "Going from a ratio of 40 to 80 costs about a third of the anharmonicity (−308 to −201 MHz) and buys a factor of about 940 in charge immunity. Past 80 the charge shift is already below the linewidth of any qubit in the guide’s examples, so further increases buy little and keep shrinking α, which limits how short a pulse can be before it excites the second transition. This is the quantitative content behind the guide’s statement that charge dispersion falls exponentially while anharmonicity falls only as a weak power law, a result it takes from Koch and colleagues.",
        "The last column of the table also shows why the approximation α ≈ −E_C should be used with care: the exact ratio α/E_C approaches −1 only slowly, from −1.18 at a ratio of 40 to −1.09 at 120. The rows at ratios 10 and 20 are outside the transmon regime and are included to show where the rule of 50 comes from, not as usable designs.",
      ],
    },
    {
      heading: "Worked example: an iSWAP from the σ_y σ_y coupling, and the phase a third level adds",
      body: [
        "Section II.C of the guide writes the most common two-qubit interaction as a transverse coupling, H = Σ ½ω_i σ_z,i + g σ_y,1 σ_y,2, and Section IV.E, by its table of contents, derives the iSWAP unitary for tunable qubits; the calculation here starts from the Section II.C form. A short calculation shows how the gate time follows from g, how accurately the two qubits must be tuned into resonance, and what changes when the qubits are transmons rather than ideal two-level systems. The coupling g/2π = 10 MHz and the 4.4 GHz frequency are illustrations; the transmon anharmonicity is the −210 MHz of the design above.",
        "Step 1. In the subspace {|01⟩, |10⟩}, σ_y ⊗ σ_y acts exactly as an exchange: σ_y|0⟩ ⊗ σ_y|1⟩ = (i|1⟩)(−i|0⟩) = |10⟩. On resonance the two states mix at angular rate g, and a full exchange needs g t = π/2, so t = π/(2g) = 1/(4 × 10 MHz) = 25.0 ns. The simulation with the full Hamiltonian, counter-rotating terms included, gives a transfer probability of 1.000000 and an amplitude of −i: with this sign of g the gate is the inverse of the iSWAP as Qiskit defines it, and flipping the sign of g gives +i. Both versions are equally entangling.",
        "Step 2. The counter-rotating part of σ_y σ_y couples |00⟩ to |11⟩, detuned by twice the qubit frequency. In the simulation the probability of |00⟩ leaving during the 25 ns gate is 1.6 × 10⁻¹¹, which is why the rotating-wave picture in the guide is safe at these numbers.",
        "Step 3. Tuning errors. If the qubits sit Δ apart, the exchange becomes an off-resonant Rabi oscillation with maximum transfer 4g²/(4g² + Δ²). The table gives the transfer at the nominal 25 ns gate time.",
      ],
      table: {
        caption: "Population moved from |01⟩ to |10⟩ by a 25 ns exchange pulse with g/2π = 10 MHz, for a residual detuning Δ between the qubits. Illustrative parameters; computed for this page on 30 December 2026.",
        headers: ["Detuning Δ/2π (MHz)", "Transfer at 25 ns", "Best possible transfer at this Δ"],
        rows: [
          ["0", "1.0000", "1.0000"],
          ["1", "0.9975", "0.9975"],
          ["2", "0.9900", "0.9901"],
          ["5", "0.9390", "0.9412"],
          ["10", "0.7728", "0.8000"],
          ["20", "0.3166", "0.5000"],
        ],
      },
      after: [
        "A 1 MHz error in parking the flux-tuned qubit already costs 0.25% of the transfer, and 5 MHz costs 6%. That sensitivity is one reason the guide pairs tunable qubits with careful pulse trajectories and with the flux-noise analysis of Section III.",
        "Step 4. A transmon has a third level. With transmons modelled as Duffing oscillators coupled by g(a₁†a₂ + a₁a₂†), the state |11⟩ is no longer idle: it couples with strength √2 g to |20⟩ and |02⟩, which sit α away in energy. Simulating three levels per qubit for the same 25 ns, the |01⟩ to |10⟩ transfer stays at 1.000000, but |11⟩ picks up a phase of −16.6° and loses 2.7% of its population to |20⟩ and |02⟩. Second-order perturbation theory predicts the level shift −4g²/α, which is 1.90 MHz here and gives −17.1° over 25 ns, close to the exact value.",
        "This stray conditional phase is the same physics that the CPHASE gate of Section IV.F exploits on purpose, by bringing |11⟩ close to |20⟩. In an iSWAP it is an error that a real gate must cancel or calibrate away, and it is invisible in the two-level model. The DiCarlo two-qubit-algorithms page on this site works through the deliberate version with its own numbers.",
      ],
    },
    {
      heading: "Strength against susceptibility, with the guide’s own noise numbers",
      body: [
        "Section III asks two separate questions about every noise source: how much noise reaches the qubit (strength) and how much the qubit cares (susceptibility). The examples the guide reproduces make the distinction concrete.",
        "Start with the transmon in its Fig. 5, which is from a cited experiment: T1 = 85 µs, T2* about 95 µs (caption) or 98 µs (text) and T2E = 120 µs. If the decays were all exponential, Γ2 = Γ1/2 + Γφ would give a pure-dephasing time Tφ = 1/(1/T2 − 1/2T1). That yields about 215 µs from the caption’s Ramsey value, 231 µs from the text’s, and 408 µs from the echo value, all computed for this page. The echo’s longer Tφ says that much of the dephasing comes from slow noise that a single π pulse refocuses; the guide makes the same point with its 1/f discussion, where Ramsey decay is Gaussian rather than exponential, so the first two numbers should be read as a model-dependent summary, not a measured rate.",
        "The flux qubit of Fig. 7 shows a much stronger effect: about 300 ns under Ramsey and about 1.5 µs with one echo pulse, a factor of five, with more CPMG pulses moving T2 toward 2T1. Flux qubits have a large susceptibility to flux noise away from their sweet spot, so their coherence depends far more on decoupling than the transmon’s does.",
        "A third example uses the guide’s Eq. 51 for dephasing by photons left in the readout resonator: Γφ = η(4χ²/κ)n̄ with η = κ²/(κ² + 4χ²). Here the strength is the residual photon number n̄ and the susceptibility is set by the dispersive shift χ and the resonator linewidth κ. The table evaluates the formula for illustrative values χ/2π = 1 MHz and κ/2π = 2 MHz (so χ = κ/2 and η = 0.5), then varies χ at n̄ = 0.001.",
      ],
      table: {
        caption: "Photon shot-noise dephasing from Eq. 51 of the guide, Γφ = η(4χ²/κ)n̄; illustrative parameters, computed for this page on 30 December 2026.",
        headers: ["χ/2π (MHz)", "κ/2π (MHz)", "η", "Residual photons n̄", "Γφ (s⁻¹)", "Tφ"],
        rows: [
          ["1", "2", "0.500", "0.1", "628,319", "1.6 µs"],
          ["1", "2", "0.500", "0.01", "62,832", "15.9 µs"],
          ["1", "2", "0.500", "0.001", "6,283", "159 µs"],
          ["1", "2", "0.500", "0.0001", "628", "1.59 ms"],
          ["0.25", "2", "0.941", "0.001", "739", "1.35 ms"],
          ["4", "2", "0.059", "0.001", "11,820", "85 µs"],
        ],
      },
      after: [
        "One residual photon in a thousand caps Tφ near 160 µs at these settings, which would already dominate a modern transmon. For scale, the mean thermal occupation of a 7 GHz mode, n̄ = 1/(e^(hf/k_B T) − 1), is 5 × 10⁻⁸ at 20 mK but 1.2 × 10⁻³ at 50 mK and 8.3 × 10⁻³ at 70 mK (computed for this page). The guide notes that such photons typically come from radiation from hotter stages of the refrigerator, which is why its mitigation list includes attenuation, heat sinking, absorbing material and filters. Lowering χ reduces susceptibility but also slows readout; that coupling between noise and measurement design runs through Sections III and V.",
      ],
    },
    {
      heading: "The 2019 snapshot next to later reports",
      body: [
        "The guide quotes device numbers as examples, and several readers treat them as the state of the art. The table places its examples next to later results from sources opened for this page. Every later value is the authors’ or company’s reported number at the date shown.",
      ],
      table: {
        caption: "Example values in the guide (from the experiments it cites) against later reported results. Sources as named; ratios computed for this page.",
        headers: ["Quantity", "Value in the 2019 guide", "Later report", "Source and year"],
        rows: [
          ["Transmon T1", "85 µs (Fig. 5 example)", "Above 0.3 ms in tantalum transmons, seventeen devices improved", "Place et al., 2021"],
          ["Transmon T1, best reported", "85 µs", "Up to 1.68 ms on high-resistivity silicon, about 20 times the guide’s example", "Bland et al., 2025 preprint"],
          ["Qubit quality factor", "Not quoted", "Time-averaged Q above 1.5 × 10⁷, maximum 2.5 × 10⁷", "Bland et al., 2025 preprint"],
          ["Single-qubit gate", "DRAG named as the leakage fix", "99.994% fidelity", "Bland et al., 2025 preprint"],
          ["Cross-resonance gate", "Principle derived in Section IV.G", "First demonstration had 81% process fidelity, concurrence up to 0.88", "Chow et al., 2011"],
          ["Mean T1 on a large processor", "85 µs (single-device example)", "68 ± 13 µs on the 105-qubit Willow chip, up from about 20 µs on Sycamore", "Google Quantum AI, 2024"],
          ["Error-corrected memory", "Not covered", "Distance-7 surface code on 101 qubits, Λ = 2.14, 0.143% per cycle, 1.1 µs cycle", "Acharya et al. (Google Quantum AI), 2024"],
        ],
      },
      after: [
        "Two lessons come out of the table. Record single devices passed the guide’s example by a factor of about 20, while the mean T1 that Google Quantum AI reports for a 105-qubit chip, 68 µs, is still below it: a processor’s average is a different quantity from a laboratory record, and the guide’s example is neither. For gates and readout the guide’s methods, rather than numbers, are what later work built on: DRAG (Motzoi and colleagues reported roughly an order-of-magnitude error reduction over earlier smooth pulses), virtual Z gates, flux-tuned CPHASE and cross-resonance are all still in use, now with tunable couplers and better calibration. A 1.68 ms T1 at 4.4 GHz would correspond to a quality factor 2πf T1 of about 4.6 × 10⁷, so quality factor and frequency should be compared together when reading such claims.",
      ],
    },
    {
      heading: "What the guide is often taken to say, and what it says",
      body: [
        "Because the guide is cited as a reference for almost any statement about superconducting qubits, some claims are attributed to it that it does not make.",
      ],
      bullets: [
        "“Transmons have T1 of about 100 µs.” The guide shows one example from a cited experiment. It sets no typical value, and later devices are an order of magnitude better.",
        "“The anharmonicity equals −E_C.” The guide writes α ≈ −E_C as an approximation. At ratios of 40 to 120 the exact value is 1.09 to 1.18 times larger in magnitude, as computed above.",
        "“T2 = 2T1 is the coherence of a good qubit.” The guide gives 2T1 as the limit reached when pure dephasing vanishes, and shows decoupling pushing toward it; it does not say that devices reach it.",
        "“The rates simply add.” The guide warns that Γ2 = Γ1/2 + Γφ presumes exponential decays and that 1/f noise gives Gaussian dephasing, so the sum is a model.",
        "“The guide reports MIT’s own records.” It is a review; its figures reproduce data from the papers it cites.",
        "“It covers error correction.” Error correction appears through the gates used in such experiments, not as a treatment of codes, decoders or thresholds.",
      ],
    },
    {
      heading: "Questions the guide leaves open, and where they stand",
      body: [
        "The guide’s noise section ends with mitigation strategies rather than solutions, and its open questions follow from that. The microscopic origin of two-level-system defects and of 1/f flux noise was not settled in 2019; the tantalum and silicon results of Place and Bland show that materials choices alone moved the best reported T1 from 0.3 ms to 1.68 ms, but their abstracts report lifetimes and quality factors, not a microscopic model of the remaining loss. For quasiparticles, with excess densities of 10⁻⁸ to 10⁻⁶ per Cooper pair in the guide’s summary, the guide lists remedies, traps and pumping by π pulses, but no way to remove the excess at its source.",
        "Scaling is the second open area. The guide describes gates and readout for a few qubits at a time, with a note that a tunable coupler costs an extra control line. A processor of hundreds of qubits multiplies those lines, and the wiring, attenuation and heat load become system problems the guide only touches in its cryogenic-engineering paragraph. The Control Electronics and Cryogenics lessons on this site take up those questions.",
        "The third area is the choice of qubit. The guide gives fluxonium and the capacitively shunted flux qubit their Hamiltonians and notes their larger anharmonicity and long coherence, but works gates out mainly for transmons. Whether fixed-frequency transmons with cross-resonance, tunable transmons with couplers, or fluxonium-based designs give the best error rates at scale is still being tested in laboratories and companies, and the guide, written as a methods text, does not take a side. The Fluxonium summary on this site follows that thread from the 2009 paper by Manucharyan and colleagues.",
      ],
    },
  ],
  refs: [
    {
      title: "A Quantum Engineer’s Guide to Superconducting Qubits (arXiv abstract page)",
      url: "https://arxiv.org/abs/1904.06560",
      publisher: "arXiv (P. Krantz, M. Kjaergaard, F. Yan, T. P. Orlando, S. Gustavsson, W. D. Oliver)",
      note: "Opened 30 December 2026. Checked the title, the six authors, submission on 13 April 2019, the current version v5 dated 7 July 2021, the DOI 10.1063/1.5089550 and the abstract’s description of the review’s aim and coverage (qubit design, noise, control, readout, link from circuit QED to gate-model computing).",
    },
    {
      title: "A Quantum Engineer’s Guide to Superconducting Qubits (full text, arXiv v5)",
      url: "https://arxiv.org/pdf/1904.06560",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Full text PDF; the readable text ran through Section III and the opening of Section IV. Checked the affiliations, the printed table of contents with page numbers for Sections I to VI and the subsections of IV and V, the audience statement, H = 4E_C n² − E_J cos φ, E_C = e²/2C_Σ, E_J = I_c Φ0/2π, the factor-4 remark, ω_q and α ≈ −E_C, E_J/E_C ≥ 50, 3–6 GHz and 100–300 MHz, about 20 mK, γ = 2.5 in Fig. 2, the flux-qubit and fluxonium Hamiltonians, H_int = C_g V₁V₂, transverse and longitudinal coupling, the tunable-coupler trade-off, Γ2 = Γ1/2 + Γφ and its caveat, Gaussian 1/f decay, Eq. 51 for photon dephasing, Eq. 54, the Ramsey and echo filter functions, Fig. 5 (T1 85 µs, T2* 95 or 98 µs, T2E 120 µs), Fig. 7 (about 300 ns and 1.5 µs), the noise amplitudes and quasiparticle densities, and the mitigation list.",
    },
    {
      title: "A quantum engineer’s guide to superconducting qubits (publication record)",
      url: "https://research.chalmers.se/en/publication/511030",
      publisher: "Chalmers University of Technology research portal",
      note: "Opened 30 December 2026. Checked the journal citation Applied Physics Reviews 6(2), article 021318, publication online on 26 June 2019, the DOI and the link to a full-text PDF.",
    },
    {
      title: "Charge insensitive qubit design derived from the Cooper pair box",
      url: "https://arxiv.org/abs/cond-mat/0703002",
      publisher: "arXiv (J. Koch, T. M. Yu, J. Gambetta et al.), Phys. Rev. A 76, 042319 (2007)",
      note: "Opened 30 December 2026. Checked the author list and the abstract’s claims that charge dispersion falls exponentially with E_J/E_C while anharmonicity falls only algebraically, and that the qubit–photon coupling increases.",
    },
    {
      title: "Superconducting Qubits: Current State of Play",
      url: "https://arxiv.org/abs/1905.13641",
      publisher: "arXiv (M. Kjaergaard, M. E. Schwartz, J. Braumüller, P. Krantz, J. I-J. Wang, S. Gustavsson, W. D. Oliver)",
      note: "Opened 30 December 2026. Checked submission on 31 May 2019, the journal reference Annual Reviews of Condensed Matter Physics 11, 369–395 (2020), and the abstract’s coverage of hardware, gates, readout, early algorithms and error correction.",
    },
    {
      title: "Circuit Quantum Electrodynamics",
      url: "https://arxiv.org/abs/2005.12667",
      publisher: "arXiv (A. Blais, A. L. Grimsmo, S. M. Girvin, A. Wallraff), Rev. Mod. Phys. 93, 025005 (2021)",
      note: "Opened 30 December 2026. Checked the authors, the journal reference and DOI, the length of 82 pages and 34 figures, and the abstract’s coverage of the Jaynes–Cummings model, the dispersive regime, decoherence and dispersive readout.",
    },
    {
      title: "Simple pulses for elimination of leakage in weakly nonlinear qubits",
      url: "https://arxiv.org/abs/0901.0534",
      publisher: "arXiv (F. Motzoi, J. M. Gambetta, P. Rebentrost, F. K. Wilhelm), Phys. Rev. Lett. 103, 110501 (2009)",
      note: "Opened 30 December 2026. Checked that the method adds a second control proportional to the time derivative of the first, and the reported roughly order-of-magnitude error reduction over earlier smooth pulses for realistic superconducting parameters.",
    },
    {
      title: "A simple all-microwave entangling gate for fixed-frequency superconducting qubits",
      url: "https://arxiv.org/abs/1106.0553",
      publisher: "arXiv (J. M. Chow, A. D. Corcoles, J. M. Gambetta et al.), Phys. Rev. Lett. 107, 080502 (2011)",
      note: "Opened 30 December 2026. Checked the author list, submission on 3 June 2011, and the abstract’s gate fidelity of 81% from process tomography and maximal concurrence of 0.88.",
    },
    {
      title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds",
      url: "https://arxiv.org/abs/2003.00024",
      publisher: "arXiv (A. P. M. Place, L. V. H. Rodgers, P. Mundada et al.), DOI 10.1038/s41467-021-22030-5",
      note: "Opened 30 December 2026. Checked the author list, submission on 28 February 2020, lifetimes and dynamical-decoupling coherence times above 0.3 ms, and the improvement seen in seventeen devices.",
    },
    {
      title: "2D transmons with lifetimes and coherence times exceeding 1 millisecond",
      url: "https://arxiv.org/abs/2503.14798",
      publisher: "arXiv preprint (M. P. Bland, F. Bahrami, J. G. C. Martinez et al.), 2025",
      note: "Opened 30 December 2026. Checked submission on 19 March 2025, tantalum on high-resistivity silicon, T1 up to 1.68 ms, time-averaged quality factor above 1.5 × 10⁷ with a maximum of 2.5 × 10⁷, Hahn-echo coherence exceeding T1 and single-qubit gate fidelity of 99.994%.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "arXiv (R. Acharya, L. Aghababaie-Beni, I. Aleiner and many others), DOI 10.1038/s41586-024-08449-y",
      note: "Opened 30 December 2026. Checked the 101-qubit distance-7 surface code, Λ = 2.14 ± 0.02, logical error 0.143% ± 0.003% per cycle, 1.1 µs cycle time, 63 µs average decoder latency at distance 5, and the logical lifetime 2.4 ± 0.3 times that of the best physical qubit.",
    },
    {
      title: "Making quantum error correction work",
      url: "https://research.google/blog/making-quantum-error-correction-work/",
      publisher: "Google Research blog (Google Quantum AI; M. Newman and K. Satzinger), 9 December 2024",
      note: "Opened 30 December 2026. Checked that the post presents the Nature paper Quantum error correction below the surface code threshold, run on the 105-qubit Willow processor; the 3×3, 5×5 and 7×7 surface-code lattices with error falling by a factor of 2.14 per step; the 7×7 logical qubit living more than twice as long as its best physical qubit; and physical T1 improving from about 20 µs on Sycamore to 68 ± 13 µs. These are the company’s reported values.",
    },
  ],
};
