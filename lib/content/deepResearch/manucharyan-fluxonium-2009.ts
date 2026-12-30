import type { DeepProfile } from "../deepTypes";

export const manucharyanFluxonium2009Deep: DeepProfile = {
  "checkedOn": "December 30, 2026",
  "sections": [
    {
      "heading": "What “free of charge offsets” means, stated exactly",
      "body": [
        "The title makes a strong claim, and it is worth pinning down. In a Cooper-pair box the Hamiltonian contains the term 4E_C(N − n_g)², where n_g is the offset charge in units of 2e. Every energy level is a function of n_g, so when a stray charge moves in the substrate, the qubit frequency moves with it. The transmon of Koch and colleagues (2007) keeps that term but makes E_J/E_C large, so the dependence on n_g shrinks exponentially. It is small, not absent.",
        "The fluxonium paper claims something stronger: for its circuit the Hamiltonian is invariant under N → N + N_offset. The reason is that the phase φ across the small junction is no longer an angle. In a box, φ and φ + 2π describe the same physical state, because the island holds a whole number of pairs. Once the island is tied to ground by an inductor, charge can flow continuously, the inductive energy ½E_Lφ² distinguishes φ from φ + 2π, and φ runs over the whole real line. A shift of N by a constant can then be undone by multiplying every wavefunction by e^(i·N_offset·φ), which changes nothing measurable.",
        "The companion letter by Koch, Manucharyan, Devoret and Glazman (Physical Review Letters 103, 217004, 2009) puts this as a paradox. With a capacitive shunt the charge that has passed through the junction is discrete; with an inductive shunt it is continuous. The two circuits have different spectra, yet in the limit of large inductance their high-frequency responses become identical. That is why a fluxonium can show the anharmonic level structure of single-Cooper-pair charging while its levels ignore offset charge.",
        "The paper’s precise claims, each tied to what it shows, are these."
      ],
      "bullets": [
        "Offset-charge invariance holds for all levels, not only the lowest ones, because it is a symmetry of the reduced Hamiltonian, not an approximation.",
        "The reduction to that Hamiltonian is valid only if four design conditions on the array hold; the claim is conditional on them.",
        "Experimentally, no charge jumps or drifts were seen over 72 hours of data collected piece by piece.",
        "The spectrum keeps a strong anharmonicity: the fitted transitions are far from equally spaced."
      ],
      "after": [
        "What the claim does not cover is equally specific. The islands between array junctions have offset charges too. They are screened only as far as phase slips across array junctions are suppressed, which is the subject of the next section."
      ]
    },
    {
      "heading": "Four conditions that turn 43 junctions into one inductor",
      "body": [
        "A Josephson junction is an inductor for small currents: its inductance is L_J = (ħ/2e)²/E_J. A chain of N identical junctions in series has N times the inductance of one, and if each junction has large E_J the chain stays linear as long as the phase across each one stays small. The paper lists four conditions under which this picture holds. The table below states each one and puts this device’s numbers next to it. The array impedance Z_JA ≈ 0.5R_Q and the small-junction impedance Z_J ≈ 1.5R_Q are the paper’s values, with R_Q = ħ/(2e)² ≈ 1.03 kΩ; the rest is computed for this page from those values and the fitted energies.",
        "The impedance of a junction, √(L_J/C_J), is linked to its energy ratio by Z/R_Q = √(8E_C/E_J). With the fitted E_C = 2.39 GHz and E_J = 8.93 GHz this gives 1.46, which agrees with the paper’s 1.5. The same identity turns the phase-slip factor e^(−8R_Q/Z) into e^(−√(8E_J/E_C)), the exponent that also sets the transmon’s charge dispersion. For the small junction it is e^(−5.47) ≈ 4.2 × 10⁻³; for an array junction with Z_JA = 0.5R_Q it is e^(−16) ≈ 1.1 × 10⁻⁷."
      ],
      "table": {
        "caption": "The paper’s four conditions with this device’s numbers. Z values from the paper; all ratios and exponentials computed for this page with check.py, 30 December 2026.",
        "headers": [
          "Condition",
          "What it protects",
          "Requirement",
          "This device"
        ],
        "rows": [
          [
            "(i) N·L_JA ≫ L_J",
            "Array dominates the loop inductance",
            "Total array inductance much larger than small junction’s",
            "E_J/E_L = 8.93/0.52 = 17.2"
          ],
          [
            "(ii) e^(−8R_Q/Z_JA) < ε ≪ 1",
            "Phase slips in one array junction are rare",
            "Small slip factor per junction",
            "e^(−16) = 1.1 × 10⁻⁷"
          ],
          [
            "(iii) N·e^(−8R_Q/Z_JA) ≪ e^(−8R_Q/Z_J)",
            "All array slips together stay below small-junction slips",
            "Left side far below right side",
            "4.8 × 10⁻⁶ against 4.2 × 10⁻³, ratio about 870"
          ],
          [
            "(iv) N < √(C_JA/C_g)",
            "Array self-resonances stay high",
            "Junction capacitance large against stray capacitance to ground",
            "Needs C_JA/C_g > 43² = 1,849"
          ]
        ]
      },
      "after": [
        "Condition (iii) is the heart of the argument. Phase slips are what let the charge on an array island matter, because a slip across one junction is the event that is sensitive to that island’s offset. If all 43 junctions together slip about 870 times less often than the small junction, the array behaves as a smooth inductor and the small junction carries the interesting physics.",
        "Condition (iv) is the one the authors single out as the binding limit. Each array island has a small capacitance C_g to ground, and a long chain with such capacitances is a transmission line with its own standing waves. More junctions push those modes down in frequency. In this device one such mode appeared as an extra self-resonance line in the spectrum, and the extended fit needed array modes at 8.18 and 10.78 GHz."
      ]
    },
    {
      "heading": "Worked example: the same junction with and without the inductor",
      "body": [
        "The clearest way to see the paper’s central idea is to take its own fitted junction, E_J = 8.93 GHz and E_C = 2.39 GHz, and solve two circuits with it. The first is a Cooper-pair box, the junction alone on an isolated island. The second is the fluxonium, the same junction with the array’s E_L = 0.52 GHz added. In each case the offset charge n_g is varied from 0 to 0.5, the full range that matters, since the box spectrum repeats with period 1 and is symmetric about 0.5. The fluxonium is evaluated at Φ_ext = 0.05Φ₀, the flux the paper used for its spectroscopy.",
        "Step 1, the box. In the charge basis the Hamiltonian is 4E_C(N − n_g)² on the diagonal and −E_J/2 between neighbouring N. With E_J/E_C = 3.74 the box is between the charge regime and the transmon regime. Diagonalising 61 charge states gives f₀₁ = 12.113 GHz at n_g = 0, 9.837 GHz at n_g = 0.25 and 8.477 GHz at n_g = 0.5. A stray charge of a quarter of a Cooper pair moves the qubit by 2.3 GHz, and the full swing is 3.64 GHz.",
        "Step 2, the fluxonium. In the phase basis the Hamiltonian is 4E_C(N − n_g)² with N = −i d/dφ, plus ½E_Lφ² − E_J cos(φ − 2πΦ_ext/Φ₀). Because the inductive term confines the wavefunction, φ can be put on a finite grid, here 1,601 points between −10π and 10π. The offset n_g enters only as a phase factor on the hopping between grid points.",
        "Step 3, compare. The fluxonium transitions come out as f₀₁ = 8.312 GHz, f₀₂ = 9.952 GHz and f₀₃ = 11.022 GHz at every n_g. At n_g = 0.37, chosen arbitrarily, the largest change in any of the lowest six levels is 2 × 10⁻¹² GHz, which is rounding error. A finer grid of 2,401 points moves f₀₁ by only 2 × 10⁻⁵ GHz, so the grid is fine enough.",
        "Step 4, interpret. The same box code, run at E_J/E_C = 50, gives an f₀₁ swing of 4.0 × 10⁻⁵ E_C, about 12 kHz for an illustrative E_C/h = 0.3 GHz, but its anharmonicity is then only about −1.15 E_C (computed for this page). That is the transmon trade. The fluxonium keeps E_J/E_C = 3.74, a strongly non-linear junction, and its charge swing is zero by symmetry. Its ladder is uneven: from the computed values, f₁₂ = 1.640 GHz and f₂₃ = 1.070 GHz, against f₀₁ = 8.312 GHz."
      ],
      "code": {
        "caption": "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: ng=0.00 fluxonium f01,f02,f03 = [ 8.312 9.952 11.022] box f01 = 12.113; ng=0.25 same fluxonium values, box f01 = 9.837; ng=0.50 same fluxonium values, box f01 = 8.477.",
        "lines": [
          "import numpy as np",
          "EC, EJ, EL = 2.39, 8.93, 0.52            # GHz, paper's fit",
          "x = np.linspace(-10*np.pi, 10*np.pi, 1601); dx = x[1] - x[0]",
          "def levels(phi_ext, ng):",
          "    t = 4*EC/dx**2                         # 4EC(n - ng)^2, n = -i d/dphi",
          "    hop = -t*np.exp(-1j*ng*dx)*np.ones(len(x) - 1)",
          "    V = 0.5*EL*x**2 - EJ*np.cos(x - 2*np.pi*phi_ext)",
          "    H = np.diag(2*t + V).astype(complex) + np.diag(hop, 1) + np.diag(hop.conj(), -1)",
          "    w = np.linalg.eigvalsh(H)[:4]",
          "    return w[1:] - w[0]",
          "def cpb(ng, ncut=30):                      # same junction, no inductor",
          "    n = np.arange(-ncut, ncut + 1)",
          "    H = np.diag(4*EC*(n - ng)**2) - EJ/2*(np.eye(len(n), k=1) + np.eye(len(n), k=-1))",
          "    w = np.linalg.eigvalsh(H)",
          "    return w[1] - w[0]",
          "for ng in (0.0, 0.25, 0.5):",
          "    f = levels(0.05, ng)",
          "    print(f'ng={ng:.2f}  fluxonium f01,f02,f03 = {f.round(3)}  box f01 = {cpb(ng):.3f}')"
        ]
      },
      "after": [
        "The model leaves out the resonator and the array modes that the paper’s extended fit includes, so its numbers are those of the simple inductively shunted junction, not predictions for the measured lines. The comparison it makes, a gigahertz-scale swing against none, does not depend on those details."
      ]
    },
    {
      "heading": "The fitted Hamiltonian across a full flux period",
      "body": [
        "The paper measured near zero flux, within about 20% of Φ₀. The fitted Hamiltonian can be solved at any flux, which shows what the same circuit would do at the points later experiments chose. The table lists the lowest transitions computed for this page with E_C = 2.39, E_J = 8.93 and E_L = 0.52 GHz. Values at 0.25Φ₀ and 0.5Φ₀ are model extrapolations; the paper reports no data there.",
        "Three features of the table connect to the paper’s observations. First, at zero flux f₀₁ = 9.06 GHz and at 0.05Φ₀ it is 8.31 GHz, so the transition crosses the 8.17 GHz resonator between those fluxes, where the paper shows anticrossings and the 50 MHz vacuum Rabi splitting. Second, the computed charge matrix element ⟨0|N|2⟩ at zero flux is 2 × 10⁻¹³, zero to numerical precision, because both states are even in φ and N is odd; this is the parity rule behind the paper’s statement that the 0–2 transition is forbidden at zero flux. Third, f₀₁ tunes by about 0.75 GHz between 0 and 0.05Φ₀, which is why the paper could sweep its transitions across the resonator with a small coil."
      ],
      "table": {
        "caption": "Transitions of the inductively shunted junction model with the paper’s fitted energies, computed for this page (phase grid, 1,601 points), 30 December 2026. Rows at 0.25 and 0.5 flux are extrapolations beyond the measured range.",
        "headers": [
          "Φ_ext/Φ₀",
          "f₀₁ (GHz)",
          "f₀₂ (GHz)",
          "f₀₃ (GHz)",
          "f₀₄ (GHz)"
        ],
        "rows": [
          [
            "0",
            "9.061",
            "9.315",
            "10.922",
            "16.931"
          ],
          [
            "0.05 (measured point)",
            "8.312",
            "9.952",
            "11.022",
            "16.821"
          ],
          [
            "0.25",
            "4.664",
            "10.340",
            "13.861",
            "15.056"
          ],
          [
            "0.5",
            "0.330",
            "9.268",
            "12.088",
            "17.454"
          ]
        ]
      },
      "after": [
        "At half flux the model puts f₀₁ at 0.33 GHz, with the next transition near 9.3 GHz. The ratio of the phase matrix element to the charge matrix element for the 0–1 transition goes from |⟨0|φ|1⟩| = 0.495 and |⟨0|N|1⟩| = 0.235 at zero flux to 2.856 and 0.049 at half flux. The transition becomes almost purely a change of phase, a hop between wells, which is the fluxon picture behind the name.",
        "The loop area of 3 × 20 µm² sets the coil field needed. One flux quantum, 2.068 × 10⁻¹⁵ Wb, through 60 µm² corresponds to a field of 34.5 µT, so the paper’s 20% sweep needed only about 6.9 µT (computed for this page). The supplement states that the sample holder sat inside a Cryoperm magnetic shield."
      ]
    },
    {
      "heading": "Inductance, impedance and the superinductance threshold",
      "body": [
        "The inductive energy E_L = (ħ/2e)²/L converts directly into an inductance. With E_L/h = 0.52 GHz, L = 314 nH. Shared over 43 junctions, that is 7.31 nH each, against 18.3 nH for the small junction’s own Josephson inductance (computed for this page). Each array junction is a smaller inductor than the small junction because its E_J is larger; the inferred array-junction E_J = N·E_L = 22.4 GHz.",
        "The paper quotes a reactance of about 20 kΩ at 10 GHz, and 2π × 10 GHz × 314 nH = 19.75 kΩ agrees. At 1 GHz the same inductor has a reactance of 1.98 kΩ. This matters for the term later attached to such arrays. Masluk and colleagues (2012) defined a superinductance as one whose impedance exceeds h/(2e)² ≈ 6.45 kΩ over 1–10 GHz. The 2009 array clears that threshold at 10 GHz and falls below it at 1 GHz, so by the later definition it was a superinductance only in the upper part of the band.",
        "A second way to judge the inductor is the characteristic impedance √(L/C) of the qubit mode. Taking C from the fitted E_C = e²/2C, C = 8.10 fF, and √(L/C) = 6.23 kΩ, which is 0.965 times h/(2e)² (computed for this page). Impedances near or above this value mean that the phase fluctuates by order one in the ground state, which is what lets the wavefunction spread across neighbouring wells. The paper’s own ground-state spreads, ΔN = 0.53 and Δφ = 0.95, are of that order.",
        "The paper also notes that ordinary electromagnetic structures cannot reach this regime: the impedance of free space, √(μ₀/ε₀) ≈ 377 Ω, sits below R_Q, with a ratio of 16πα, where α ≈ 1/137 is the fine-structure constant. With the paper’s R_Q = ħ/(2e)², 376.73/1027.1 = 0.3668 and 16πα = 0.3668, so the identity checks to four digits (computed for this page)."
      ],
      "bullets": [
        "Inductance from E_L: 314.3 nH.",
        "Per array junction: 7.31 nH; small junction: 18.30 nH.",
        "Reactance at 1 GHz: 1,975 Ω; at 10 GHz: 19,751 Ω.",
        "Threshold h/(2e)²: 6,453 Ω; ħ/(2e)²: 1,027 Ω.",
        "√(L/C) with C = 8.10 fF: 6,228 Ω."
      ]
    },
    {
      "heading": "How the 350 ns figure was obtained, and why it is a bound",
      "body": [
        "The paper did not run time-domain experiments. It measured spectroscopic lines: a second tone at a trial frequency, held long enough to saturate the transition, then a readout tone on the resonator. A line’s width has two contributions, the intrinsic decoherence and power broadening from the drive. Extrapolating the width to zero drive power removes the second, and the remaining width gives a coherence time.",
        "A Lorentzian line of full width at half maximum Δf corresponds to a coherence time of 1/(πΔf). Reading the paper’s bounds backwards, 350 ns corresponds to a width of 0.91 MHz, 250 ns to 1.27 MHz and 80 ns to 3.98 MHz (computed for this page). Any extra broadening, for instance from slow noise during the roughly 10⁴ averages per trace, also widens the line, so the true coherence can only be longer than these values. That is why the authors present them as lower bounds.",
        "The readout chain explains the conditions. The resonator at 8.17 GHz with loaded Q = 400 has a linewidth of about 20.4 MHz (computed for this page). The 50 MHz vacuum Rabi splitting is about 2.4 times larger, which is what strong coupling means in practice: the qubit–photon exchange is faster than the photon leaks out. The authors kept the resonator below 0.01 photon on average, so the readout tone itself did not shift or broaden the qubit lines appreciably, and checked that height and width followed the Bloch equations of a two-level system as the drive power changed."
      ]
    },
    {
      "heading": "From nanoseconds to milliseconds: the later fluxonium record",
      "body": [
        "The table lists results from papers opened for this page, each as the authors reported it. It is a selection, not a complete history, and each value refers to a particular device under particular conditions. Ratios against the 2009 bound are computed for this page."
      ],
      "table": {
        "caption": "Selected fluxonium results after 2009, as reported by the authors. Ratios and error rates computed for this page with check.py, 30 December 2026.",
        "headers": [
          "Year",
          "Authors",
          "Reported result",
          "Compared with 2009"
        ],
        "rows": [
          [
            "2009",
            "Manucharyan, Koch, Glazman, Devoret",
            "Coherence lower bound 350 ns (0–1)",
            "Baseline"
          ],
          [
            "2012",
            "Manucharyan et al.",
            "Coherent phase slips across an array, linewidths of order 100 kHz",
            "Measures the effect that condition (iii) suppresses"
          ],
          [
            "2012",
            "Masluk et al.",
            "Array superinductance, internal loss below 20 ppm, self-resonance above 10 GHz",
            "Component quality, not a qubit time"
          ],
          [
            "2019",
            "Nguyen et al.",
            "T₂ above 100 µs reproducibly, above 300 µs in one device; over 100 junctions",
            "300 µs is 857 times 350 ns"
          ],
          [
            "2021",
            "Somoroff et al.",
            "T₂* = 1.48 ± 0.13 ms; single-qubit fidelity above 0.9999",
            "About 4,200 times; error below 1 × 10⁻⁴"
          ],
          [
            "2022",
            "Bao et al.",
            "Single-qubit 99.97%, two-qubit up to 99.72%",
            "Errors 3 × 10⁻⁴ and 2.8 × 10⁻³"
          ],
          [
            "2023",
            "Ding et al.",
            "CZ mean 99.922 ± 0.009% with a tunable transmon coupler",
            "Error 7.8 × 10⁻⁴"
          ],
          [
            "2024",
            "Wang et al.",
            "T₁ above 1 ms on 2-inch wafers, nearly 100% yield",
            "About 2,900 times"
          ]
        ]
      },
      "after": [
        "Two trends in the table answer questions the 2009 paper left open. The array did not have to stay short: Nguyen and colleagues used more than 100 junctions and say this challenges the view that junction count must be minimised for best coherence. And the long times were obtained in devices that were measured in the time domain, so they are T₁, T₂ or T₂* values, not linewidth bounds.",
        "Somoroff and colleagues also measured relaxation on the parity-forbidden transition to the second excited state and argue from it that out-of-equilibrium quasiparticles do not limit their device. Wang and colleagues report variation below 5% for the small junction and below 2% for the array across a wafer, which addresses whether the design can be made repeatably. These are the groups’ claims for their devices."
      ]
    },
    {
      "heading": "Common misreadings of the 2009 paper",
      "body": [
        "Fluxonium is now described mostly through its later achievements, and some of those descriptions get attached to the original paper. The points below compare frequent statements with what the paper itself contains."
      ],
      "bullets": [
        "“The 2009 fluxonium had record coherence.” It did not. The paper gives lower bounds of 80–350 ns. The millisecond results are from 2021 and later.",
        "“Fluxonium is operated at half flux.” Later devices are; this paper measured near zero flux, where the 0–1 transition is near 8–9 GHz in the fitted model.",
        "“Fluxonium is immune to charge noise.” Its reduced Hamiltonian has no offset-charge term, but array islands still couple through phase slips, and dielectric loss through the charge operator still causes relaxation.",
        "“Fluxonium is a transmon with an inductor.” The small junction here has E_J/E_C = 3.74, far from the transmon regime, and its potential is dominated by the inductance and the cosine together, giving states in separate wells.",
        "“The array was the source of decoherence.” The paper does not identify what limited its lines. The later report of high coherence with more than 100 junctions argues against junction count being the main limit in those devices."
      ]
    },
    {
      "heading": "What remained open after 2009, and where it stands",
      "body": [
        "The paper’s outlook named several uses: coherent oscillations between fluxon states, Λ or V level configurations for shelving quantum information, topological protection of superconducting qubits, and current metrology based on Bloch oscillations. Of these, the use as a qubit is the one that later papers opened for this page develop in detail.",
        "The low qubit frequency at half flux brings its own costs. In the fitted 2009 model, f₀₁ there would be 0.33 GHz. A two-level Boltzmann estimate for 0.33 GHz gives an excited-state population of 0.17 at 10 mK and 0.31 at 20 mK (computed for this page), so such a qubit cannot rely on cooling alone to start in |0⟩, and gates have to be designed differently from transmon gates; Krantz and colleagues note that well-protected fluxonium states need new gate schemes. The two-qubit results of Bao and colleagues and of Ding and colleagues show that this can be done at fidelities above 99.7%, but on few-qubit devices.",
        "The scaling question is whether fluxoniums can be fabricated with the uniformity and yield a processor needs. The 2024 wafer-scale report by Wang and colleagues is one answer for small batches. Whether coupling schemes, wiring and readout scale to hundreds of fluxoniums has not been shown in the papers opened for this page."
      ],
      "bullets": [
        "Shown: offset-charge invariance of the reduced Hamiltonian, and a working array inductor (2009).",
        "Shown later: coherence above 1 ms, single-qubit errors near 10⁻⁴ and two-qubit errors below 10⁻³ in individual devices (2021–2023).",
        "Shown later: wafer-scale fabrication with T₁ above 1 ms in multiple devices (2024).",
        "Not shown in these papers: a large fluxonium processor or error-corrected logical qubits built from fluxoniums."
      ]
    }
  ],
  "refs": [
    {
      "title": "Fluxonium: single Cooper pair circuit free of charge offsets (arXiv abstract page)",
      "url": "https://arxiv.org/abs/0906.0831",
      "publisher": "V. E. Manucharyan, J. Koch, L. Glazman, M. Devoret, arXiv:0906.0831; Science 326, 113 (2009)",
      "note": "Opened 30 December 2026. Checked the title, the four authors, submission on 4 June 2009 and v2 of 20 October 2009, the DOI 10.1126/science.1175552, and the abstract’s claims of offset-charge insensitivity and anharmonic levels."
    },
    {
      "title": "Fluxonium: single Cooper pair circuit free of charge offsets (full text with supplement)",
      "url": "https://arxiv.org/pdf/0906.0831",
      "publisher": "arXiv:0906.0831v2",
      "note": "Opened 30 December 2026. Read the full text: device sizes (43 array junctions, 20 µm, loop 3 × 20 µm²), Hamiltonian, the four design conditions, Z_JA ≈ 0.5R_Q and Z_J ≈ 1.5R_Q, fitted energies in both models, resonator at 8.17 GHz with Q 400, 50 MHz splitting, 72-hour charge stability, coherence bounds 350, 250 and 80 ns, ΔN = 0.53 and Δφ = 0.95, and the outlook."
    },
    {
      "title": "Charging effects in the inductively shunted Josephson junction",
      "url": "https://arxiv.org/abs/0902.2980",
      "publisher": "J. Koch, V. Manucharyan, M. H. Devoret, L. I. Glazman, Phys. Rev. Lett. 103, 217004 (2009)",
      "note": "Opened 30 December 2026. Checked the authors, journal reference and the abstract’s argument: capacitive shunt gives discrete charge, inductive shunt continuous charge, different spectra but identical high-frequency response at large inductance."
    },
    {
      "title": "Charge insensitive qubit design derived from the Cooper pair box",
      "url": "https://arxiv.org/abs/cond-mat/0703002",
      "publisher": "J. Koch et al., Phys. Rev. A 76, 042319 (2007)",
      "note": "Opened 30 December 2026. Checked the transmon abstract: charge dispersion falls exponentially with E_J/E_C while anharmonicity falls as a power law; used for the comparison with fluxonium."
    },
    {
      "title": "Evidence for coherent quantum phase-slips across a Josephson junction array",
      "url": "https://www.arxiv.org/abs/1012.1928",
      "publisher": "V. E. Manucharyan et al., Phys. Rev. B 85, 024521 (2012)",
      "note": "Opened 30 December 2026. Checked the authors, journal reference and the abstract’s report of slip-induced linewidths of order 100 kHz resolved from the flux-dependent dephasing of a fluxonium."
    },
    {
      "title": "Implementation of low-loss superinductances for quantum circuits",
      "url": "https://arxiv.org/abs/1206.2964",
      "publisher": "N. A. Masluk, I. M. Pop, A. Kamal, Z. K. Minev, M. H. Devoret, arXiv:1206.2964; DOI 10.1103/PhysRevLett.109.137002",
      "note": "Opened 30 December 2026. Checked the superinductance definition (impedance above h/(2e)² ≈ 6.5 kΩ at 1–10 GHz), internal losses below 20 ppm, self-resonance above 10 GHz and phase-slip rate below 1 mHz."
    },
    {
      "title": "The high-coherence fluxonium qubit",
      "url": "https://arxiv.org/abs/1810.11006",
      "publisher": "L. B. Nguyen et al., Phys. Rev. X 9, 041041 (2019)",
      "note": "Opened 30 December 2026. Checked T₂ above 100 µs reproducibly and above 300 µs in one device, over 100 junctions, and the authors’ projection beyond 1 ms."
    },
    {
      "title": "Millisecond coherence in a superconducting qubit",
      "url": "https://arxiv.org/abs/2103.08578",
      "publisher": "A. Somoroff, Q. Ficheux, R. A. Mencia, H. Xiong, R. V. Kuzmin, V. E. Manucharyan, arXiv:2103.08578 (2021)",
      "note": "Opened 30 December 2026. Checked T₂* = 1.48 ± 0.13 ms, single-qubit gate fidelity above 0.9999 and the quasiparticle argument from the parity-forbidden transition. No journal reference was shown on the page."
    },
    {
      "title": "Fluxonium: an alternative qubit platform for high-fidelity operations",
      "url": "https://arxiv.org/abs/2111.13504v2",
      "publisher": "F. Bao et al., arXiv:2111.13504; DOI 10.1103/PhysRevLett.129.010502",
      "note": "Opened 30 December 2026. Checked 28 authors, average single-qubit gate fidelity 99.97% and two-qubit gate fidelity up to 99.72%."
    },
    {
      "title": "High-Fidelity, Frequency-Flexible Two-Qubit Fluxonium Gates with a Transmon Coupler",
      "url": "https://arxiv.org/abs/2304.06087v1",
      "publisher": "L. Ding et al., arXiv:2304.06087; DOI 10.1103/PhysRevX.13.031035",
      "note": "Opened 30 December 2026. Checked the transmon-coupler architecture, kHz-level static ZZ, a 2 GHz tuning range, peak CZ fidelity 99.85–99.9% and mean 99.922 ± 0.009% after reinforcement learning."
    },
    {
      "title": "High coherence fluxonium manufactured with a wafer-scale uniformity process",
      "url": "https://arxiv.org/abs/2405.05481v1",
      "publisher": "F. Wang et al., arXiv:2405.05481; DOI 10.1103/PhysRevApplied.23.044064",
      "note": "Opened 30 December 2026. Checked 2-inch wafers, nearly 100% yield, variation below 5% (small junction) and below 2% (array), arrays of over 100 junctions and T₁ above 1 ms at the frustration point."
    },
    {
      "title": "A Quantum Engineer’s Guide to Superconducting Qubits",
      "url": "https://arxiv.org/pdf/1904.06560",
      "publisher": "P. Krantz, M. Kjaergaard, F. Yan, T. P. Orlando, S. Gustavsson, W. D. Oliver, arXiv:1904.06560; DOI 10.1063/1.5089550",
      "note": "Opened 30 December 2026. Read the fluxonium part of the full text: the array term −NγE_J cos(φ/N) reduced to ½E_Lφ² with E_L = (γ/N)E_J, arrays of order 100 junctions, millisecond T₁ through matrix-element engineering, and the need for new gate schemes."
    }
  ]
};
