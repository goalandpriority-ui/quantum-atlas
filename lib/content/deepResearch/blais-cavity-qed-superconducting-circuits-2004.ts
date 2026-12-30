import type { DeepProfile } from "../deepTypes";

export const blaisCavityQedSuperconductingCircuits2004Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim: a qubit that never leaves its cavity, with g/ω_r ten thousand times the atomic value",
      body: [
        "The paper’s central claim is a comparison, and the authors make it in their Table I. Put a Cooper pair box inside a one-dimensional superconducting resonator and the ratio of coupling to frequency, g/ω_r, becomes about 5 × 10⁻³, about 2 × 10⁴ to 5 × 10⁴ times the ratio for the atoms in three-dimensional cavities that the paper lists. At the same time the “atom” is fabricated in place, so its transit time is infinite. Everything else in the paper, readout, protection and gates, follows from having g far above the loss rates.",
        "Two ingredients produce the large coupling. The first is the field: a coplanar resonator confines the vacuum energy to about 10⁻⁵ cubic wavelengths, so the zero-point voltage on the centre strip is about 2 μV. The second is the dipole: a Cooper pair moving across a micrometre-sized island is a much larger dipole than an electron in an atom, which the table expresses as d/ea₀ ≈ 2 × 10⁴, with a₀ the Bohr radius.",
      ],
      table: {
        caption: "Representative parameters from Table I of Blais et al. (arXiv cond-mat/0402216, full text). The optical and Rydberg columns are the paper’s values for atomic experiments it cites; the circuit column is its proposal.",
        headers: ["Parameter", "3D optical", "3D microwave (Rydberg)", "1D circuit (proposed)"],
        rows: [
          ["Frequency ω_r/2π", "350 THz", "51 GHz", "10 GHz"],
          ["Vacuum Rabi frequency g/π", "220 MHz", "47 kHz", "100 MHz"],
          ["g/ω_r", "3 × 10⁻⁷", "1 × 10⁻⁷", "5 × 10⁻³"],
          ["Transition dipole d/ea₀", "about 1", "1 × 10³", "2 × 10⁴"],
          ["Cavity lifetime 1/κ; Q", "10 ns; 3 × 10⁷", "1 ms; 3 × 10⁸", "160 ns; 10⁴"],
          ["Atom lifetime 1/γ", "61 ns", "30 ms", "2 μs"],
          ["Transit time", "at least 50 μs", "100 μs", "infinite"],
          ["Critical atom number N₀", "6 × 10⁻³", "3 × 10⁻⁶", "at most 6 × 10⁻⁵"],
          ["Critical photon number m₀", "3 × 10⁻⁴", "3 × 10⁻⁸", "at most 1 × 10⁻⁶"],
          ["Vacuum Rabi flops", "about 10", "about 5", "about 100"],
        ],
      },
      after: [
        "The circuit does not win on every line: its Q of 10⁴ is far below the Rydberg cavity’s 3 × 10⁸, and its 2 μs qubit lifetime far below a Rydberg atom’s 30 ms. It wins because g grows faster than the losses, so the figure of merit 2g/(κ + γ) comes out about 20 times the Rydberg value. The low Q is a choice: the authors deliberately overcouple the resonator to its input and output lines so that photons leave quickly and carry information to the amplifier.",
      ],
    },
    {
      heading: "Worked example 1: rebuilding Table II from four input numbers",
      body: [
        "Most of the paper’s headline numbers follow from four inputs: the resonator frequency ω_r/2π = 10 GHz, its quality factor Q = 10⁴, the vacuum voltage V_rms = 2 μV with β = 0.1, and the detuning Δ = 0.1ω_r. Tracing them one step at a time shows what each number means. All values below were recomputed for this page in check.py with NumPy; the inputs are the paper’s.",
        "Step 1, the coupling. The paper’s Eq. 17 gives g = βeV_rms/ħ. With e = 1.602 × 10⁻¹⁹ C and ħ = 1.055 × 10⁻³⁴ J s, g = 0.1 × 1.602 × 10⁻¹⁹ × 2 × 10⁻⁶ / (1.055 × 10⁻³⁴) = 3.04 × 10⁸ s⁻¹, so g/2π = 48.4 MHz and g/π = 96.7 MHz. The paper rounds this to g/π ≈ 100 MHz, that is g/2π = 50 MHz, and the remaining steps use the rounded value as the paper does.",
        "Step 2, the losses. κ = ω_r/Q = 2π × 10 GHz / 10⁴, so κ/2π = 1.0 MHz and 1/κ = 159 ns, the table’s 160 ns. The assumed qubit lifetime 1/γ = 2 μs means γ/2π ≈ 0.080 MHz. Then 2g/(κ + γ) = 2 × 3.14 × 10⁸ / (6.28 × 10⁶ + 5 × 10⁵) = 92.6, the table’s “about 100” vacuum Rabi flops.",
        "Step 3, the dispersive shift. With Δ/2π = 1 GHz, χ = g²/Δ gives χ/2π = 50² / 1000 MHz = 2.5 MHz, which is 2.5 × 10⁻⁴ of ω_r, the value in the caption of Fig. 5. Dividing by κ gives the dimensionless pull χ/κ = 2.5: the resonator line moves by two and a half of its own widths in either direction.",
        "Step 4, where the approximation breaks. n_crit = Δ²/4g² = 1000² / (4 × 50²) = 100 photons. Below this the qubit and photons stay mostly separate; near it they mix.",
        "Step 5, the protected lifetime. The qubit inherits a fraction (g/Δ)² = (50/1000)² = 1/400 of the resonator’s loss, so γ_κ = κ/400 = 1.57 × 10⁴ s⁻¹ and 1/γ_κ = 63.7 μs, the table’s 64 μs.",
        "Step 6, the readout and gate budget. SNR = (n_crit/n_amp)(κ/2γ) with n_amp = 100 gives (100/100) × 400/2 = 200 for γ = γ_κ and (100/100) × 12.6/2 = 6.3 for the 2 μs qubit. The √iSWAP time πΔ/4g² = π × 6.28 × 10⁹ / (4 × 9.87 × 10¹⁶) s = 50 ns, and dividing a lifetime by it gives 1,273 gates for 1/γ_κ and 40 for 2 μs.",
      ],
      table: {
        caption: "The paper’s stated values next to values recomputed for this page from its inputs (ω_r/2π = 10 GHz, Q = 10⁴, g/2π = 50 MHz, Δ = 0.1ω_r, 1/γ = 2 μs, n_amp = 100). Computed with NumPy 2.5.3 on 30 December 2026.",
        headers: ["Quantity", "Formula", "Stated in paper", "Recomputed"],
        rows: [
          ["Coupling from V_rms", "βeV_rms/ħ", "g/π ≈ 100 MHz", "g/π = 96.7 MHz"],
          ["Cavity lifetime", "Q/ω_r", "160 ns", "159 ns"],
          ["Vacuum Rabi flops", "2g/(κ + γ)", "about 100", "92.6"],
          ["Dispersive shift", "g²/Δ", "2.5 × 10⁻⁴ ω_r", "2.5 MHz = 2.5 × 10⁻⁴ ω_r"],
          ["Cavity pull", "g²/κΔ", "2.5", "2.5"],
          ["Critical photon number", "Δ²/4g²", "100", "100"],
          ["Cavity-limited lifetime", "(Δ/g)²/κ", "64 μs", "63.7 μs"],
          ["Readout SNR", "(n_crit/n_amp)(κ/2γ)", "200; 6", "200; 6.3"],
          ["√iSWAP time", "πΔ/4g²", "about 50 ns", "50.0 ns"],
          ["Gates per lifetime", "1/(γ t_√iSWAP)", "more than 1,200; about 40", "1,273; 40"],
          ["Critical atom number", "2γκ/g²", "at most 6 × 10⁻⁵", "6.4 × 10⁻⁵"],
          ["Critical photon number m₀", "γ²/2g²", "at most 1 × 10⁻⁶", "1.3 × 10⁻⁶"],
        ],
      },
      after: [
        "The only line that does not match to the stated precision is m₀, where 1.3 × 10⁻⁶ is printed as “at most 1 × 10⁻⁶”; at one significant figure the two agree. The formula V_rms = √(ħω_r/cL) also implies a total resonator capacitance cL = ħω_r/V_rms² = 1.66 pF for 2 μV; that number is our inference, not the paper’s.",
      ],
    },
    {
      heading: "Worked example 2: how many photons the dispersive picture survives",
      body: [
        "The dispersive Hamiltonian says the qubit frequency moves linearly with photon number: Ω → Ω + (2g²/Δ)(n + ½), a Lamb shift of g²/Δ plus an ac Stark shift of 2g²/Δ per photon. The paper warns that this holds only well below n_crit = Δ²/4g². How far below? Because the paper’s qubit is a Cooper pair box, whose higher levels are far away, the two-level Jaynes–Cummings model is the right test bed, and it can be solved exactly.",
        "Step 1. In the Jaynes–Cummings model the states |e, n⟩ and |g, n + 1⟩ couple only to each other. With the paper’s sign convention, Δ = Ω − ω_r > 0, each pair splits into energies ω_r(n + ½) ± ½√(Δ² + 4g²(n + 1)).",
        "Step 2. Take the qubit-like dressed states and subtract. The qubit transition with n photons present is ω_q(n) = ω_r + ½[√(Δ² + 4g²(n + 1)) + √(Δ² + 4g²n)].",
        "Step 3. Expand for small g/Δ: each square root is about Δ + 2g²(n + 1)/Δ and Δ + 2g²n/Δ, which gives ω_q ≈ Ω + (2g²/Δ)(n + ½), the dispersive result.",
        "Step 4. Insert g/2π = 50 MHz and Δ/2π = 1 GHz and compare. With no photons, the exact shift is 2.494 MHz against 2.500 MHz. With 10 photons it is 51.2 MHz against 52.5 MHz, a 2.5 percent shortfall. At n_crit = 100 the exact shift is 416 MHz against the linear 502.5 MHz, 17 percent less. The linear rule is good to a few percent up to about n_crit/10, and visibly wrong at n_crit.",
        "Step 5. The same arithmetic gives the cavity side. With the qubit in its ground state the resonator frequency is pulled by −2.494 MHz, and with the qubit excited by +2.481 MHz, so half the difference, the quantity a readout actually resolves, is 2.488 MHz instead of 2.5 MHz. The asymmetry is the first sign of the next-order terms.",
      ],
      code: {
        caption: "Exact diagonalisation of the Jaynes–Cummings Hamiltonian with the paper’s parameters (GHz units, ħ = 1), compared with the dispersive formula. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "N = 450                                  # photon levels kept",
          "wr, D, g = 10.0, 1.0, 0.05               # GHz: cavity, detuning, g/2pi",
          "a = np.diag(np.sqrt(np.arange(1, N)), 1)",
          "sm = np.array([[0, 1], [0, 0]])          # basis (g, e): lowers e -> g",
          "sz = np.diag([-1.0, 1.0])",
          "I2, IN = np.eye(2), np.eye(N)",
          "H = (wr * np.kron(a.T @ a, I2) + (wr + D) / 2 * np.kron(IN, sz)",
          "     + g * (np.kron(a.T, sm) + np.kron(a, sm.T)))",
          "E, V = np.linalg.eigh(H)",
          "def level(n, q):                         # q = 0 (g) or 1 (e)",
          "    k = 2 * n + q",
          "    return E[np.argmax(np.abs(V[k, :]) ** 2)]",
          "chi = g**2 / D",
          "for n in [0, 1, 10, 50, 100, 200]:",
          "    exact = level(n, 1) - level(n, 0) - (wr + D)",
          "    print(f'n={n:3d}  exact {1e3*exact:7.1f} MHz  '",
          "          f'dispersive {1e3*2*chi*(n+0.5):7.1f} MHz')",
          "# output:",
          "# n=  0  exact     2.5 MHz  dispersive     2.5 MHz",
          "# n=  1  exact     7.5 MHz  dispersive     7.5 MHz",
          "# n= 10  exact    51.2 MHz  dispersive    52.5 MHz",
          "# n= 50  exact   226.8 MHz  dispersive   252.5 MHz",
          "# n=100  exact   416.0 MHz  dispersive   502.5 MHz",
          "# n=200  exact   733.5 MHz  dispersive  1002.5 MHz",
        ],
      },
      after: [
        "The numerical result agrees with the closed form of Step 2 to the digits shown. The practical reading is that a readout pulse filling the resonator with a few photons, as the paper’s readout does, is safely dispersive, while one approaching n_crit no longer shifts the qubit by a fixed amount per photon. This example is specific to a two-level qubit; for a transmon the third level changes the shift, which this site’s readout-resonator entry works out with exact diagonalisation.",
      ],
    },
    {
      heading: "What a pull of 2.5 linewidths does to the readout signal",
      body: [
        "The paper reads the qubit by sending a tone at the bare resonator frequency ω_r and looking at the phase of what comes out. For a single-mode resonator driven through its input port, the transmitted field at the drive frequency is proportional to 1/(1 + i x), with x = ±2χ/κ for the two qubit states. With the paper’s χ/κ = 2.5, x = ±5, so the phase is ±arctan 5 = ±78.7°, matching the paper’s relation tan θ = 2g²/κΔ, and the two qubit states sit 157° apart in phase. This calculation was done for this page from the paper’s parameters.",
        "There is a cost the phase alone hides. At x = 5 the transmitted amplitude is 1/√26 = 0.196 of the on-resonance value, so only 3.8 percent of the power gets through. The separation between the two output fields, which is what the amplifier has to resolve, is 2x/(1 + x²) = 0.385 of its largest possible value, reached at x = 1, that is χ = κ/2. That optimum was worked out after this paper; this site’s dispersive-readout entry derives it, and later experiments such as that of Walter and coauthors (2017) list an optimised resonator linewidth among their design choices.",
        "Time is the other cost. The authors’ simulations favour integrating for about 15 cavity lifetimes, which with 1/κ = 159 ns is about 2.4 μs. A qubit decaying only through the cavity relaxes during that window with probability about 15γ_κ/κ = 15/400 = 3.75 percent, the figure the paper gives. A qubit with the 2 μs bound would, by the same rule, relax with a probability above one, which is to say it would usually decay before the window ends: this is why the paper’s 2 μs entries are so much worse.",
      ],
      table: {
        caption: "Transmitted field at the bare resonator frequency as a function of the cavity pull χ/κ (single-mode Lorentzian response, computed for this page). The paper’s design point is χ/κ = 2.5.",
        headers: ["Pull χ/κ", "Phase for each state", "Phase separation", "Transmitted amplitude", "Field separation (1 = best)"],
        rows: [
          ["0.25", "±26.6°", "53.1°", "0.894", "0.800"],
          ["0.5", "±45.0°", "90.0°", "0.707", "1.000"],
          ["1.0", "±63.4°", "126.9°", "0.447", "0.800"],
          ["2.5 (paper)", "±78.7°", "157.4°", "0.196", "0.385"],
          ["5.0", "±84.3°", "168.6°", "0.100", "0.198"],
        ],
      },
      after: [
        "The table explains a point that is easy to miss when reading the paper today: a larger phase difference does not mean a better measurement. Beyond χ = κ/2 the phases spread further, but less light gets through, and the net distinguishability falls. The paper’s estimated SNR of 200 comes mostly from the long protected lifetime, not from the geometry of the two signals.",
      ],
    },
    {
      heading: "Proposal against first experiment: what the Yale group actually built in 2004",
      body: [
        "Five months after the proposal, Wallraff and coauthors posted the first experiment (arXiv cond-mat/0407325, Nature 2004). We opened its full text and set its reported values beside the proposal’s. The experiment used a lower resonator frequency, a Cooper pair box with E_J,max/h = 8.0 GHz and E_C/h = 5.2 GHz, and an operating temperature below 100 mK.",
      ],
      table: {
        caption: "Blais et al. 2004 (proposal, Table I) against Wallraff et al. 2004 (experiment, full text of arXiv cond-mat/0407325). Ratios and Rabi-flop numbers for the experiment computed for this page from the reported rates.",
        headers: ["Quantity", "Proposal", "Experiment (reported)", "Comment"],
        rows: [
          ["Resonator frequency", "10 GHz", "6.044 GHz", "lower frequency in the experiment"],
          ["Loaded Q", "about 10⁴", "about 10⁴ (internal about 10⁶)", "6.044 GHz / 0.8 MHz ≈ 7,600"],
          ["κ/2π", "1.0 MHz", "0.8 MHz", "similar"],
          ["g/2π", "about 50 MHz", "about 5.8 MHz (splitting 11.6 MHz)", "8.6 times smaller"],
          ["Qubit decay γ/2π", "0.08 MHz (1/γ = 2 μs)", "0.7 MHz", "about 9 times larger"],
          ["Vacuum voltage", "about 2 μV", "about 1 μV", "field about 0.2 V/m in both"],
          ["g/κ; g/γ", "about 50; about 630", "about 7.3; about 8.3", "strong coupling in both"],
          ["2g/(κ + γ)", "about 93", "about 7.7", "computed for this page"],
          ["Thermal photons", "not analysed", "n ≲ 0.06 below 100 mK", "ħω_r/k_B ≈ 290 mK at 6.044 GHz"],
        ],
      },
      after: [
        "The comparison shows what a proposal of this kind does and does not promise. The qualitative prediction, coherent coupling stronger than both decay rates in a solid-state device, held at the first attempt. The quantitative ones did not: the coupling was an order of magnitude below the estimate and the qubit decayed an order of magnitude faster than assumed, so the margin was about 8 vacuum Rabi oscillations rather than about 100. For the thermal line, ħω_r/k_B = 290 mK at 6.044 GHz gives an occupation of 0.058 at 100 mK (computed for this page), consistent with the experiment’s bound.",
      ],
    },
    {
      heading: "The resonator as a bus: from a √iSWAP estimate to two-qubit algorithms",
      body: [
        "Section VIII is the part of the paper that turned a readout device into a computer architecture. Two qubits placed at different antinodes of the same resonator, both detuned from it by Δ but resonant with each other, can exchange an excitation without ever putting a real photon in the cavity. Eliminating the resonator leaves an effective flip-flop coupling of strength g²/Δ, which the authors use to produce a √iSWAP at t = πΔ/4g², about 50 ns with their numbers. Together with single-qubit gates this is universal. Because no photon is created, the gate does not suffer the cavity loss κ directly; it suffers only the reduced, Purcell-like decay of each qubit.",
        "The single-qubit gates also go through the resonator. Driving it far off its own resonance but near the qubit frequency rotates the qubit about x with Rabi frequency gε/Δ while leaving only about ε²/Δ² ≈ 0.1 photons in the cavity. The paper’s Fig. 9 simulates a drive of ε = 0.03ω_r lasting about 115 ns, seven π pulses. Section IX adds an encoded scheme in which four qubits tuned into resonance for πΔ/3g² give an entangling gate on qubits stored in the decoherence-free pair {|↑↓⟩, |↓↑⟩}.",
        "Each piece was later built or reworked: Blais, Gambetta and coauthors (2007) analysed five kinds of two-qubit gates at the sweet spot; Majer and coauthors (2007) demonstrated the virtual-photon bus; and DiCarlo and coauthors (2009) used a cavity bus whose interaction was tunable over two orders of magnitude on nanosecond time scales to run two-qubit algorithms on transmons.",
      ],
    },
    {
      heading: "Readout after 2004: the paper’s estimate next to reported results",
      body: [
        "The paper’s readout estimate assumed a transistor amplifier and came out at microseconds. Later work kept the principle and improved the other ingredients. The table lists reported values from different devices, not a single benchmark series.",
      ],
      table: {
        caption: "Dispersive readout figures from the proposal and from later papers (values as reported in each abstract or full text opened on 30 December 2026; integration window for the proposal computed for this page as 15/κ).",
        headers: ["Year", "Source", "Qubit", "Reported readout figure", "Note"],
        rows: [
          ["2004", "Blais et al. (proposal)", "Cooper pair box", "SNR about 200 or 6; window about 2.4 μs", "HEMT with about 100 noise photons assumed"],
          ["2005", "Schuster et al., PRL", "Cooper pair box", "ac Stark shift 0.6 MHz per photon; T₂ above 200 ns", "dispersive spectroscopy; back-action seen as dephasing"],
          ["2017", "Walter et al., Phys. Rev. Applied", "transmon", "98.25 percent in 48 ns; 99.2 percent in 88 ns", "Purcell filter and parametric amplifier; limited by T₁ = 7.6 μs"],
          ["2023", "Swiadek et al., PRX Quantum 5 (preprint 2023)", "transmon", "0.25 percent two-state error in 100 ns", "detuning reduced during readout to enlarge χ"],
        ],
      },
      after: [
        "Two trends sit behind the table. The windows shrank from microseconds to tens of nanoseconds because experiments raised χ and κ together, added Purcell filters so that a fast resonator no longer shortens the qubit’s life, and put parametric amplifiers in front of the transistor amplifier whose noise the paper took as given. And the measured error came to be limited by qubit relaxation during the window, the same mechanism behind the paper’s 3.75 percent estimate. Swiadek and coauthors moved the qubit closer to the resonator only during readout, so that χ is large when needed and smaller during gates.",
      ],
    },
    {
      heading: "What the paper is credited with, and what it did not do",
      body: [
        "Because circuit QED became the default architecture, this paper is often credited with more than it contains.",
      ],
      bullets: [
        "It did not introduce the transmon. The qubit is a Cooper pair box operated at its charge-degeneracy point; the transmon came from Koch and coauthors in 2007, whose abstract presents it as a design with exponentially reduced charge dispersion and increased qubit–photon coupling.",
        "It did not report a measurement. Every number is an estimate or simulation; the first data came from Wallraff and coauthors months later, with a coupling about nine times smaller than estimated.",
        "It was not the only route to a superconducting qubit coupled to an oscillator. The paper itself cites lumped LC circuits, large junctions, 3D cavities and nanomechanical resonators, and Chiorescu and coauthors in Delft reported a flux qubit entangled with a SQUID oscillator in 2004.",
        "It did propose dispersive QND readout through a transmission-line resonator, Purcell-type protection by detuning and virtual-photon coupling of distant qubits on one chip, the three ideas that lasted.",
        "Its readout operating point, χ/κ = 2.5, is not the later optimum of χ/κ = 1/2; a reader should not take the paper’s readout numbers as a design recipe.",
        "Its two-level treatment is exact only for a qubit whose third level is far away. Applied to a transmon, χ = g²/Δ overestimates the shift.",
      ],
    },
    {
      heading: "Questions the paper left open, and where they stand",
      body: [
        "The authors were explicit that the qubit’s non-radiative decay rate was unknown; they listed phonons, two-level defects in barriers or substrates and quasiparticles as candidates. This site’s entry on two-level-system defects discusses the same kind of loss in present-day qubits. The paper’s 2 μs assumption was overtaken quickly: the qubit of Walter and coauthors in 2017 already had T₁ = 7.6 μs, and the transmon, a change of qubit rather than of resonator, was a large part of the gain.",
        "A second open point is the price of measurement. The paper computes the back-action dephasing rate Γ_φ = 2θ₀²κn̄ and notes that its measurement time T_m = 1/(2κn̄θ₀²) gives T_mΓ_φ = 1, twice the quantum limit of ½, which it attributes to photons reflected with opposite phase. Gambetta and coauthors (2008) later compared several definitions of measurement time with quantum trajectories. How hard a resonator can be driven before the qubit leaves its two states, a limit the paper approaches with n_crit and its Eq. 30, remains a working constraint on fast readout.",
        "The third open point is scale. The paper places qubits at antinodes of one centimetre-long resonator and mentions separate bias lines for more than two. Later designs, described in this site’s readout-resonator and Purcell-filter entries, give each qubit its own readout resonator and read several resonators through one shared line, and the tunable-coupler entry describes dedicated coupling elements between neighbouring qubits. The 2021 review by Blais, Grimsmo, Girvin and Wallraff (three of the 2004 authors plus Grimsmo) shows how the 2004 ingredients were rearranged.",
      ],
    },
  ],
  refs: [
    {
      title: "Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation",
      url: "https://arxiv.org/abs/cond-mat/0402216",
      publisher: "arXiv (Blais, Huang, Wallraff, Girvin, Schoelkopf); Physical Review A 69, 062320 (2004)",
      note: "Opened 30 December 2026. Abstract page: title, the five authors, one version submitted 7 February 2004, journal reference Phys. Rev. A 69, 062320, DOI 10.1103/PhysRevA.69.062320, 14 pages and 9 figures. Also opened the full text at arxiv.org/pdf/cond-mat/0402216: affiliations (Yale; Indiana), Table I and Table II values, Eqs. 13–17 and the formula for V_rms, the dispersive transformation, n_crit = Δ²/4g², γ_κ = (g/Δ)²κ, the readout section (tan θ = 2g²/κΔ, T_m, Γ_φ, SNR formula, 15/κ window, 3.75 percent relaxation), the control, √iSWAP and encoded-universality sections, the list of earlier proposals and figure numbers.",
    },
    {
      title: "Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box",
      url: "https://arxiv.org/abs/cond-mat/0407325",
      publisher: "arXiv (Wallraff et al.); Nature (2004), DOI 10.1038/nature02851",
      note: "Opened 30 December 2026. Abstract page: authors, submission 13 July 2004, DOI and the claim of strong coupling of a Cooper pair box to a single on-chip photon. Also opened the full text at arxiv.org/pdf/cond-mat/0407325: resonator at 6.044 GHz, loaded Q about 10⁴, κ/2π = 0.8 MHz, vacuum Rabi splitting about 11.6 MHz, γ/2π = 0.7 MHz, E_J,max/h = 8.0 GHz, E_C/h = 5.2 GHz, temperature below 100 mK with thermal occupancy up to about 0.06, V_rms about 1 μV and the citation of the Blais et al. proposal.",
    },
    {
      title: "Coherent dynamics of a flux qubit coupled to a harmonic oscillator",
      url: "https://arxiv.org/abs/cond-mat/0407810",
      publisher: "arXiv (Chiorescu, Bertet, Semba, Nakamura, Harmans, Mooij); Nature (2004), DOI 10.1038/nature02831",
      note: "Opened 30 December 2026. Abstract page: submission 30 July 2004, entanglement of a flux qubit with a SQUID acting as a harmonic oscillator, detected through Rabi oscillations of the coupled system; the abstract gives no numbers.",
    },
    {
      title: "AC-Stark Shift and Dephasing of a Superconducting Qubit Strongly Coupled to a Cavity Field",
      url: "https://arxiv.org/abs/cond-mat/0408367",
      publisher: "arXiv (Schuster et al.); Physical Review Letters 94, 123602",
      note: "Opened 30 December 2026. Abstract page: submission 16 August 2004, dispersive readout of a charge qubit through the resonator shift, an ac Stark shift of 0.6 MHz per photon, line shape changing from Lorentzian to Gaussian with measurement power, and intrinsic T₂ above 200 ns at weak measurement.",
    },
    {
      title: "Quantum information processing with circuit quantum electrodynamics",
      url: "https://arxiv.org/abs/cond-mat/0612038",
      publisher: "arXiv (Blais, Gambetta, Wallraff, Schuster, Girvin, Devoret, Schoelkopf); Physical Review A 75, 032329",
      note: "Opened 30 December 2026. Abstract page: submission 1 December 2006 (v2 1 June 2007), DOI 10.1103/PhysRevA.75.032329, one- and two-qubit gates driven through the resonator at the charge-degeneracy sweet spot, five kinds of two-qubit gates including virtual-photon, real-excitation and geometric-phase gates.",
    },
    {
      title: "Charge insensitive qubit design derived from the Cooper pair box",
      url: "https://arxiv.org/abs/cond-mat/0703002",
      publisher: "arXiv (Koch et al.); Physical Review A 76, 042319",
      note: "Opened 30 December 2026. Abstract page: submission 28 February 2007, DOI 10.1103/PhysRevA.76.042319, the transmon with charge dispersion falling exponentially in E_J/E_C, anharmonicity falling only as a weak power law, and increased qubit–photon coupling.",
    },
    {
      title: "Coupling Superconducting Qubits via a Cavity Bus",
      url: "https://arxiv.org/abs/0709.2135",
      publisher: "arXiv (Majer et al.); Nature (2007), DOI 10.1038/nature06184",
      note: "Opened 30 December 2026. Abstract page: submission 13 September 2007, two qubits on opposite sides of a chip coupled by virtual photons in a transmission-line cavity, coupling switched by fast qubit tuning, coherent state transfer, multiplexed control and measurement through the same cavity.",
    },
    {
      title: "Quantum trajectory approach to circuit QED: Quantum jumps and the Zeno effect",
      url: "https://arxiv.org/abs/0709.4264",
      publisher: "arXiv (Gambetta, Blais, Boissonneault, Houck, Schuster, Girvin); Physical Review A 77, 012112",
      note: "Opened 30 December 2026. Abstract page: submission 26 September 2007 (v2 25 January 2008), effective master equation for a dispersively coupled charge qubit via a polaron transformation, stochastic master equation for homodyne measurement, several definitions of measurement time, diffusive-to-jump crossover at strong measurement and Zeno behaviour under Rabi drive.",
    },
    {
      title: "Demonstration of Two-Qubit Algorithms with a Superconducting Quantum Processor",
      url: "https://arxiv.org/abs/0903.2030",
      publisher: "arXiv (DiCarlo et al.); Nature (2009), DOI 10.1038/nature08121",
      note: "Opened 30 December 2026. Abstract page: submission 11 March 2009, Grover search and Deutsch–Jozsa on two transmons coupled by a cavity bus, interaction tunable over two orders of magnitude on nanosecond time scales, concurrence up to 94 percent.",
    },
    {
      title: "Realizing Rapid, High-Fidelity, Single-Shot Dispersive Readout of Superconducting Qubits",
      url: "https://arxiv.org/abs/1701.06933",
      publisher: "arXiv (Walter et al.); Physical Review Applied 7, 054020",
      note: "Opened 30 December 2026. Abstract page: submission 24 January 2017, readout fidelity 98.25 percent in 48 ns and 99.2 percent in 88 ns, using a larger dispersive shift, an optimised resonator linewidth, a Purcell filter and phase-sensitive parametric amplification, fidelity limited mainly by the 7.6 μs qubit lifetime.",
    },
    {
      title: "Enhancing Dispersive Readout of Superconducting Qubits Through Dynamic Control of the Dispersive Shift: Experiment and Theory",
      url: "https://arxiv.org/abs/2307.07765",
      publisher: "arXiv (Swiadek et al.); PRX Quantum 5, 040326",
      note: "Opened 30 December 2026. Abstract page: submission 15 July 2023, DOI 10.1103/PRXQuantum.5.040326, two-state readout error of 0.25 percent with 100 ns integration by reducing the qubit–resonator detuning during readout, and a near fourfold SNR gain from doubling the readout linewidth via hybridisation with a Purcell filter.",
    },
    {
      title: "Circuit Quantum Electrodynamics (review)",
      url: "https://arxiv.org/abs/2005.12667",
      publisher: "arXiv (Blais, Grimsmo, Girvin, Wallraff); Reviews of Modern Physics 93, 025005 (2021)",
      note: "Opened 30 December 2026. Abstract page: submission 26 May 2020, 82 pages and 34 figures, journal reference Rev. Mod. Phys. 93, 025005 (2021), coverage of the Jaynes–Cummings model and its dispersive limit, and the statement that dispersive qubit readout is central to almost all circuit QED experiments.",
    },
  ],
};
