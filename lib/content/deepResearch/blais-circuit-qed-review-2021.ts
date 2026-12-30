import type { DeepProfile } from "../deepTypes";

export const blaisCircuitQedReview2021Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "One device, carried through the review’s formulas",
      body: [
        "A review this long is easiest to understand by following one circuit through it. This page uses a single illustrative device, chosen to sit in the middle of the ranges the review quotes, and pushes it through Sections II to IV: first the transmon’s own energies, then its coupling to a resonator, then the dispersive shift, the photon budget, the loss channels and flux tuning. The numbers are illustrations chosen for this page, not values from the review; every derived value was recomputed in Python for this page.",
        "The review gives the transmon transition as ħω_q = √(8E_JE_C) − E_C, with E_C/h typically 100–400 MHz and E_J/E_C typically 20–80 (it cites Koch and colleagues, 2007, for both ranges). Pick E_C/h = 250 MHz and a qubit at ω_q/2π = 5.5 GHz. Then √(8E_JE_C)/h = 5.75 GHz, so 8E_JE_C = 33.06 GHz², E_J/h = 16.53 GHz and E_J/E_C = 66.1, inside the transmon window. The review writes the relative anharmonicity as about −√(E_C/8E_J); here that is −0.0435, close to the direct ratio E_C/ω_q = 0.0455. The qubit’s second transition therefore sits about 250 MHz below its first.",
        "Place a readout resonator at ω_r/2π = 7.0 GHz, a common choice above the qubit, so that the detuning Δ = ω_q − ω_r is −1.5 GHz in frequency units. The rest of the page asks what the review’s formulas say about this pair.",
      ],
      table: {
        caption: "The illustrative device used on this page. Inputs are illustrations; derived values computed for this page with the review’s transmon formulas.",
        headers: ["Quantity", "Value", "How it was obtained"],
        rows: [
          ["Charging energy E_C/h", "250 MHz", "Input, inside the review’s 100–400 MHz range"],
          ["Qubit frequency ω_q/2π", "5.5 GHz", "Input"],
          ["Josephson energy E_J/h", "16.53 GHz", "From √(8E_JE_C) = ω_q + E_C"],
          ["E_J/E_C", "66.1", "Ratio; the review’s range is 20–80"],
          ["Plasma frequency √(8E_JE_C)/h", "5.75 GHz", "ω_q + E_C"],
          ["Relative anharmonicity √(E_C/8E_J)", "0.0435", "The review’s approximate scaling"],
          ["Resonator ω_r/2π", "7.0 GHz", "Input"],
          ["Detuning Δ/2π", "−1.5 GHz", "ω_q − ω_r"],
        ],
      },
    },
    {
      heading: "Worked example 1: the coupling g from Eq. 31, factor by factor",
      body: [
        "The review derives the qubit–resonator coupling from the circuit rather than postulating it. Its Eq. 31 reads g = ω_r (C_g/C_Σ)(E_J/2E_C)^¼ √(πZ_r/R_K). Each factor has a physical meaning. ω_r sets the scale. C_g/C_Σ, written β below, is the fraction of the transmon’s total capacitance that connects it to the resonator. (E_J/2E_C)^¼ comes from the size of the transmon’s zero-point charge fluctuation: a larger E_J/E_C spreads the wavefunction in charge and gives a bigger effective dipole. √(πZ_r/R_K) compares the resonator’s impedance with the resistance quantum R_K = h/e² ≈ 25,813 Ω.",
        "Step 1. With E_J/E_C = 66.1, E_J/2E_C = 33.06 and its fourth root is 2.398. The same number appears as the zero-point charge n_zpf = (E_J/32E_C)^¼ = 1.199, since (1/16)^¼ = 1/2.",
        "Step 2. For a standard Z_r = 50 Ω line, πZ_r/R_K = 157.1/25,813 = 0.006085 and its square root is 0.0780. The review’s Eq. 33 writes the same factor as √(Z_r/Z_vac) × √(2πα), with Z_vac ≈ 376.7 Ω the impedance of free space and α ≈ 1/137 the fine-structure constant: 0.364 × 0.214 = 0.0780, the same value. This is the sense in which circuit QED coupling is set by α, as in atoms, but with a geometric factor that circuits can enlarge.",
        "Step 3. Choose β = 0.07. Then g/2π = 7,000 MHz × 0.07 × 2.398 × 0.0780 = 91.7 MHz, so g/ω_r ≈ 0.013. The table shows how the two design knobs move it: doubling Z_r to 100 Ω multiplies g by √2, and β enters linearly. The review notes that high-impedance resonators made from junction arrays are one route to larger g.",
      ],
      table: {
        caption: "Coupling g/2π from the review’s Eq. 31 for ω_r/2π = 7.0 GHz and E_J/E_C = 66.1 (computed for this page; β and Z_r are illustrations)",
        headers: ["β = C_g/C_Σ", "Z_r = 50 Ω", "Z_r = 100 Ω"],
        rows: [
          ["0.05", "65.5 MHz", "92.6 MHz"],
          ["0.07", "91.7 MHz", "129.6 MHz"],
          ["0.10", "130.9 MHz", "185.2 MHz"],
        ],
      },
      after: [
        "The rest of this page uses g/2π = 91.7 MHz. A related check on the review’s Section II.A: for its example LC oscillator with L ≈ 0.8 nH and C ≈ 0.4 pF, the formula ΔV₀ = √(ħω_r/2C) gives a zero-point voltage of about 2.7 μV at the resulting 8.9 GHz, the microvolt scale that makes such large couplings possible.",
      ],
    },
    {
      heading: "Worked example 2: why g²/Δ overstates the transmon’s dispersive shift sevenfold",
      body: [
        "In the dispersive regime the review’s Eq. 42 reduces the coupled system to ħω′_r a†a + ħω′_q σ_z/2 + ħχ a†a σ_z: the resonator frequency is ω′_r + χ or ω′_r − χ depending on the qubit state, which is what dispersive readout detects. A two-level atom would give χ = g²/Δ. The review’s point is that a transmon is not a two-level atom, and its Eq. 43 gives χ = −g²E_C/[Δ(Δ − E_C)] instead. The calculation below shows where the difference comes from.",
        "Step 1, the first transition. The 0–1 transition, detuned by Δ/2π = −1.5 GHz with coupling g, pulls the resonator by g²/Δ = (91.7 MHz)²/(−1,500 MHz) = 8,401/(−1,500) = −5.60 MHz when the qubit is in its ground state.",
        "Step 2, the second transition. When the qubit is excited, the 1–2 transition also couples to the resonator. For a near-harmonic ladder its matrix element is √2 larger, so its coupling squared is 2g², and it sits E_C lower, at a detuning Δ − E_C = −1.75 GHz. Its pull is 2g²/(Δ − E_C) = 16,803/(−1,750) = −9.60 MHz.",
        "Step 3, combine. The review’s Eq. 41 lists exactly these two pulls, and the qubit-dependent part of the resonator shift is half their difference, χ = χ₀₁ − χ₁₂/2, so χ = −5.60 − (−9.60/2) = −5.60 + 4.80 = −0.80 MHz. Algebraically this is g²/Δ − g²/(Δ − E_C) = −g²E_C/[Δ(Δ − E_C)], the review’s formula. The ratio to the two-level value is E_C/(|Δ| + E_C) = 0.25/1.75 = 1/7 exactly for a qubit below its resonator.",
        "Step 4, what the resonator does. The two qubit states put the resonator at frequencies 2|χ|/2π = 1.60 MHz apart. Both are offset by the Lamb shift −g²/(Δ − E_C) = +4.80 MHz, so the dressed resonator sits near 7.0048 GHz; the qubit is pushed by g²/Δ to about 5.4944 GHz. The review stresses that the frequencies inside these formulas are bare ones and the dressed ones are what a spectroscopy measurement returns, which matters when fitting g from data.",
        "Step 5, check numerically. The listing below diagonalises a resonator coupled to a six-level Kerr oscillator, the transmon model behind Eq. 43, and reads χ from the dressed energies. It gives −0.791 MHz against −0.801 MHz from the formula, while the two-level estimate is seven times too large.",
      ],
      code: {
        caption: "Exact diagonalisation of a resonator and a six-level transmon (Kerr oscillator) with the rotating-wave coupling; frequencies in GHz. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "wr, wq, Ec, g = 7.0, 5.5, 0.25, 0.0917   # GHz, illustration",
          "Nq, Nr = 6, 8                              # transmon levels, photons",
          "b = np.diag(np.sqrt(np.arange(1, Nq)), 1)",
          "a = np.diag(np.sqrt(np.arange(1, Nr)), 1)",
          "Hq = wq * b.T @ b - Ec / 2 * b.T @ b.T @ b @ b",
          "H = (np.kron(Hq, np.eye(Nr)) + np.kron(np.eye(Nq), wr * a.T @ a)",
          "     + g * (np.kron(b.T, a) + np.kron(b, a.T)))",
          "E, V = np.linalg.eigh(H)",
          "def level(j, n):                           # dressed |j, n>",
          "    return E[np.argmax(abs(V[j * Nr + n]) ** 2)]",
          "chi = ((level(1, 1) - level(1, 0)) - (level(0, 1) - level(0, 0))) / 2",
          "D = wq - wr",
          "print(f'exact chi/2pi    = {chi * 1e3:6.3f} MHz')",
          "print(f'transmon formula = {-g**2 * Ec / (D * (D - Ec)) * 1e3:6.3f} MHz')",
          "print(f'two-level g^2/D  = {g**2 / D * 1e3:6.3f} MHz')",
          "# output:",
          "# exact chi/2pi    = -0.791 MHz",
          "# transmon formula = -0.801 MHz",
          "# two-level g^2/D  = -5.606 MHz",
        ],
      },
    },
    {
      heading: "What the truncation hides: the same transmon solved in the charge basis",
      body: [
        "The Kerr-oscillator model used above is itself an approximation: it keeps the junction’s cosine only to fourth order and assumes the ladder matrix elements grow as √(j + 1). The review’s Section III.E handles transmons beyond this by numerical diagonalisation in the charge basis. Doing that for this page’s device, with 41 charge states, E_J/h = 16.53 GHz, E_C/h = 250 MHz, zero offset charge and the coupling scaled so that the harmonic limit reproduces g = 91.7 MHz, changes the inputs in three small ways.",
        "The exact 0–1 frequency is 5.4876 GHz, 12 MHz below the approximate formula. The anharmonicity is −281 MHz rather than −250 MHz. And the ratio of the 1–2 to the 0–1 charge matrix element is 1.377 rather than √2 ≈ 1.414, so the effective second coupling squared is 0.948 × 2g₀₁² rather than 2g₀₁².",
        "Each change looks minor, but χ is a small difference of two large pulls. With the charge-basis levels and g₀₁ = 89.5 MHz, the first pull is −5.30 MHz and the second contributes +4.24 MHz, leaving χ = −1.06 MHz. Forcing the √2 ratio back in while keeping the other exact values gives +4.47 MHz and χ = −0.83 MHz. So most of the 30 percent gap between the simple formula and the full model comes from one matrix-element ratio, not from the counter-rotating terms the rotating-wave approximation drops.",
      ],
      table: {
        caption: "Dispersive shift χ/2π of this page’s device under successively fuller models (all computed for this page; RWA means the rotating-wave approximation)",
        headers: ["Model", "Levels used", "χ/2π"],
        rows: [
          ["Two-level Jaynes–Cummings, g²/Δ", "2", "−5.60 MHz"],
          ["Review’s Eq. 43, −g²E_C/[Δ(Δ − E_C)]", "3 (perturbative)", "−0.80 MHz"],
          ["Kerr oscillator, exact, with RWA", "6", "−0.79 MHz"],
          ["Kerr oscillator, exact, without RWA", "6", "−0.80 MHz"],
          ["χ₀₁ − χ₁₂/2 with charge-basis levels, √2 ratio forced", "3 (perturbative)", "−0.83 MHz"],
          ["χ₀₁ − χ₁₂/2 with charge-basis levels and matrix elements", "3 (perturbative)", "−1.06 MHz"],
          ["Charge basis, exact, with RWA", "6", "−1.05 MHz"],
          ["Charge basis, exact, without RWA", "6", "−1.03 MHz"],
        ],
      },
      after: [
        "This is the practical meaning of the review’s caution that the two-level formula is a poor predictor and that exact numerics are needed in some regimes: a designer who aims for a given χ with the fourth-order formula can miss by tens of percent, which shifts the optimal readout linewidth by the same fraction.",
      ],
    },
    {
      heading: "Sweeping the qubit past its resonator: where χ changes sign",
      body: [
        "The review’s Section III.C singles out the straddling regime, 0 < Δ < E_C, where the resonator lies between the transmon’s 0–1 and 1–2 transitions. Both transitions then pull in the same direction instead of opposing each other, the cross-Kerr coefficient becomes positive, and χ can exceed the two-level value. The review recommends exact diagonalisation there because the perturbative denominators become small.",
        "To see the sign change without leaving the dispersive regime, the table repeats the calculation with a weaker coupling, g/2π = 20 MHz, and moves the qubit from 500 MHz below the resonator to 500 MHz above it. Below the resonator χ is negative and much smaller than g²/Δ. Inside the straddling window, from 7.0 to 7.25 GHz, χ is positive and up to four times larger than g²/Δ. Above 7.25 GHz the sign returns to negative. Near the window the perturbative formula overshoots the exact value by up to about a quarter, and the critical photon number (Δ/2g)² falls below about 25, so only weak readout tones stay in the dispersive picture.",
      ],
      table: {
        caption: "χ/2π against qubit frequency for ω_r/2π = 7.0 GHz, E_C/h = 250 MHz, g/2π = 20 MHz (computed for this page; exact values from a six-level Kerr-oscillator diagonalisation)",
        headers: ["ω_q/2π", "Δ/2π", "g²/Δ", "Review’s formula", "Exact", "(Δ/2g)²"],
        rows: [
          ["6.500 GHz", "−0.500 GHz", "−0.80 MHz", "−0.27 MHz", "−0.27 MHz", "156"],
          ["6.900 GHz", "−0.100 GHz", "−4.00 MHz", "−2.86 MHz", "−2.64 MHz", "6.3"],
          ["7.100 GHz", "+0.100 GHz", "+4.00 MHz", "+6.67 MHz", "+6.04 MHz", "6.3"],
          ["7.125 GHz", "+0.125 GHz", "+3.20 MHz", "+6.40 MHz", "+5.85 MHz", "9.8"],
          ["7.200 GHz", "+0.200 GHz", "+2.00 MHz", "+10.00 MHz", "+7.93 MHz", "25"],
          ["7.500 GHz", "+0.500 GHz", "+0.80 MHz", "−0.80 MHz", "−0.79 MHz", "156"],
        ],
      },
    },
    {
      heading: "Photon budgets and leak rates: Eqs. 44 and 83 applied to the device",
      body: [
        "Readout drives the resonator with photons, and the dispersive Hamiltonian only holds while their number stays low. The review’s Eq. 44 gives the critical photon number for level j as n_crit = [(Δ − jE_C)²/4g² − j]/(2j + 1). For the ground state this is the familiar (Δ/2g)² = (1,500/183.3)² ≈ 67 for this page’s device. For j = 1, which the review calls the more conservative bound, it is [(1,750)²/(4 × 91.7²) − 1]/3 ≈ 30. A readout tone that fills the resonator with more than a few photons is already a sizeable fraction of that budget.",
        "How broad should the resonator be? This page derives the textbook optimum rather than quoting it. Drive the resonator at the midpoint between its two qubit-dependent frequencies. In steady state the field is α = ε/(κ/2 ± iχ), so the distance between the two possible fields is 2|ε|χ/(κ²/4 + χ²). For a fixed drive strength ε this is largest when χ = κ/2. The table shows how flat the optimum is: halving or doubling χ/κ from 0.5 keeps 80 percent of the separation. Walter and colleagues (2017) describe choosing an optimal linewidth in their fast-readout work; for this page’s χ the rule gives κ/2π = 1.60 MHz.",
      ],
      table: {
        caption: "Separation of the two steady-state resonator fields at fixed drive, relative to its maximum, against χ/κ (computed for this page from α = ε/(κ/2 ± iχ))",
        headers: ["χ/κ", "Separation in units of |ε|/κ", "Fraction of maximum"],
        rows: [
          ["0.10", "0.77", "0.38"],
          ["0.25", "1.60", "0.80"],
          ["0.50", "2.00", "1.00"],
          ["1.00", "1.60", "0.80"],
          ["2.00", "0.94", "0.47"],
        ],
      },
      after: [
        "A broad resonator lets the qubit leak. The review’s Eq. 83 lists three rates that appear in the dispersive master equation, each scaled by (g/Δ)². Here (g/Δ)² = (91.7/1,500)² = 0.00373. The Purcell rate is γ_κ = (g/Δ)²κ = 0.00373 × 2π × 1.60 MHz = 3.75 × 10⁴ s⁻¹, which by itself caps T₁ at about 27 μs, below the 50–120 μs the review quotes for good aluminium transmons. The other two rates are tiny for a qubit with T₁ = 100 μs and pure dephasing time 200 μs (both illustrations): resonator decay inherited from the qubit, (g/Δ)²γ ≈ 37 s⁻¹, and dressed dephasing, 2(g/Δ)²γ_φ ≈ 37 s⁻¹. With those illustrative times the review’s Eq. 80, T₂ = (γ₁/2 + γ_φ)⁻¹, gives T₂ = 1/(5,000 + 5,000) s = 100 μs.",
        "The 27 μs Purcell cap is why the review spends a subsection on Purcell filters. It first shows that adding up (g_m/Δ_m)²κ_m over every resonator mode diverges once frequency dependence is included, then rewrites the decay as γ_κ = Re[Y(ω_q)]/C_Σ, the real part of the admittance the qubit sees at its own frequency divided by its capacitance. A filter, such as an open-circuited stub, makes that admittance almost purely reactive at ω_q while leaving the readout frequency connected to the output line. That is how fast readout with κ of a few MHz coexists with T₁ in the hundreds of microseconds.",
      ],
    },
    {
      heading: "Flux tuning and the asymmetry trade-off (Eq. 28)",
      body: [
        "Replacing the single junction by two in a loop makes the transmon tunable with magnetic flux Φ_x. The review’s Eq. 28 gives the effective Josephson energy as E_JΣ|cos(πΦ_x/Φ₀)|√(1 + d²tan²(πΦ_x/Φ₀)), where E_JΣ is the sum of the two junction energies and d = (E_J2 − E_J1)/E_JΣ is their asymmetry. The qubit frequency follows from the same √(8E_CE_J) − E_C rule. The review notes that a larger asymmetry reduces the tuning range and, with it, the sensitivity to flux noise, and that tuning by about 1 GHz takes only 10–20 ns.",
        "Using E_JΣ/h = 16.53 GHz, so that the top of the tuning curve is this page’s 5.5 GHz, the table traces the qubit frequency from zero to half a flux quantum for three asymmetries. A symmetric loop (d = 0) tunes all the way down until the transmon approximation fails: at 0.4 Φ₀ E_J/E_C has already fallen to about 20, the bottom of the transmon window. With d = 0.5 the curve bottoms out at 3.82 GHz. The slope, which sets how strongly flux noise moves the qubit, falls at 0.25 Φ₀ from −7.6 MHz per milli-flux-quantum (d = 0) to −4.8 (d = 0.5).",
      ],
      table: {
        caption: "Flux-tunable transmon frequency ω_q/2π in GHz from the review’s Eq. 28 with E_JΣ/h = 16.53 GHz and E_C/h = 250 MHz (computed for this page; asymmetries are illustrations)",
        headers: ["Φ_x/Φ₀", "d = 0", "d = 0.2", "d = 0.5"],
        rows: [
          ["0", "5.500", "5.500", "5.500"],
          ["0.1", "5.358", "5.363", "5.394"],
          ["0.2", "4.922", "4.949", "5.085"],
          ["0.3", "4.158", "4.240", "4.607"],
          ["0.4", "2.946", "3.214", "4.080"],
          ["0.5", "no transmon (E_J = 0)", "2.321", "3.816"],
          ["Slope at 0.25, MHz per mΦ₀", "−7.6", "−7.1", "−4.8"],
        ],
      },
    },
    {
      heading: "The review’s 2020 numbers next to later reports",
      body: [
        "The review’s device numbers were accurate for 2020 and are useful as a baseline. The table sets them against results opened for this page. All later values are the authors’ reported values from each paper’s arXiv abstract; Google’s numbers are the company’s reported results.",
      ],
      table: {
        caption: "Values quoted in Blais et al. (arXiv full text) against later reports (each opened 30 December 2026; ratios computed for this page)",
        headers: ["Quantity", "In the review (2020)", "Later report", "Source"],
        rows: [
          ["Transmon T₁", "50–120 μs (aluminium); above 300 μs (tantalum pads)", "Up to 1.68 ms, about 14 times 120 μs; qubit quality factor up to 2.5 × 10⁷", "Bland and colleagues, arXiv 2025"],
          ["Tantalum transmon coherence", "Above 300 μs, citing Place and colleagues", "Lifetimes and dynamical-decoupling coherence above 0.3 ms across 17 devices", "Place and colleagues, arXiv 2020, published 2021"],
          ["Fluxonium coherence", "About 300 μs (heavy fluxonium)", "Ramsey T₂* of 1.48 ± 0.13 ms; single-qubit gates above 0.9999", "Somoroff and colleagues, arXiv 2021"],
          ["Fast dispersive readout", "Analysed in Section V.C", "98.25 percent in 48 ns; 99.2 percent in 88 ns, limited by a 7.6 μs T₁", "Walter and colleagues, arXiv 2017"],
          ["Multiplexed readout", "Analysed in Section V.C", "Five qubits on one 1.2 GHz channel, 80 ns pulses, 97 percent average assignment", "Heinsoo and colleagues, arXiv 2018"],
          ["Error-corrected memory", "Error correction near break-even cited in the introduction", "Distance-7 surface code on 101 qubits, 0.143 percent error per cycle, Λ = 2.14, 1.1 μs cycle", "Google Quantum AI (Acharya and colleagues), arXiv 2024"],
        ],
      },
      after: [
        "Two cautions apply. Single-device records such as 1.68 ms are not processor averages, and a Ramsey time for fluxonium is not directly comparable with a transmon T₁. The table shows the direction of travel, not a ranking of qubit types.",
      ],
    },
    {
      heading: "What the review is cited for, what it does not claim, and what remains open",
      body: [
        "The review is often cited as if it introduced the formulas it collects. Most of them come from earlier papers: the transmon from Koch and colleagues (2007), the original architecture from Blais and colleagues (2004) and the first strong-coupling measurement from Wallraff and colleagues (2004). Its contribution is a single consistent derivation, with the conditions under which each result holds and the corrections that apply when they do not.",
        "A second misreading treats χ = g²/Δ, the two-level result, as the circuit QED dispersive shift. The review explicitly says that for typical transmons it is a poor predictor; the worked examples on this page show a factor of seven at an ordinary detuning, and a further 30 percent once the full charge-basis matrix elements are used. A third treats the coherence figures in the text as current; they were a 2020 snapshot, and some have since improved by more than a factor of ten.",
        "The review also does not argue that circuit QED will scale to a fault-tolerant computer, and it does not rank superconducting qubits against other platforms. Questions it leaves open, or touches only briefly, include:",
      ],
      bullets: [
        "Which material and interface losses set the limit on transmon and resonator coherence, the question behind the tantalum and silicon results in the table above.",
        "How readout behaves at photon numbers near or above n_crit, where the dispersive Hamiltonian fails and the review recommends exact methods.",
        "How to keep multimode Purcell decay, crosstalk and frequency crowding under control on chips with hundreds of qubits, where the single-qubit admittance picture becomes a large network problem.",
        "How far the straddling and ultrastrong regimes can be used in practice, given that the perturbative tools that make the usual regime easy to design for no longer apply there.",
      ],
    },
  ],
  refs: [
    {
      title: "Circuit Quantum Electrodynamics",
      url: "https://arxiv.org/abs/2005.12667",
      publisher: "arXiv (Blais, Grimsmo, Girvin, Wallraff); Reviews of Modern Physics 93, 025005 (2021)",
      note: "Opened 30 December 2026. Abstract page: title, the four authors, a single version submitted 26 May 2020, journal reference Rev. Mod. Phys. 93, 025005 (2021), DOI 10.1103/RevModPhys.93.025005, 82 pages and 34 figures. Also opened the full text at arxiv.org/pdf/2005.12667; the text available covered Sections I to IV and the start of Section V. Checked there: affiliations, the table of contents, the history in the introduction, the LC example (0.8 nH, 0.4 pF, 50 Ω), Q ranges, the transmon frequency and E_C and E_J/E_C ranges, Eqs. 28, 31, 33, 38, 41 to 44 and 51, the straddling-regime discussion, Eqs. 80 and 83, the admittance form of the Purcell rate and Purcell filters, and the coherence values for aluminium and tantalum transmons, heavy fluxonium and the 0–π qubit.",
    },
    {
      title: "Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation",
      url: "https://arxiv.org/abs/cond-mat/0402216",
      publisher: "arXiv (Blais, Huang, Wallraff, Girvin, Schoelkopf); Physical Review A 69, 062320 (2004)",
      note: "Opened 30 December 2026. Abstract page: authors, submission 7 February 2004, journal reference Phys. Rev. A 69, 062320, and the proposal of transmission-line resonators for strong coupling, suppressed spontaneous emission, non-destructive readout and entanglement of distant qubits.",
    },
    {
      title: "Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box",
      url: "https://arxiv.org/abs/cond-mat/0407325",
      publisher: "arXiv (Wallraff, Schuster, Blais and others); journal DOI 10.1038/nature02851",
      note: "Opened 30 December 2026. Abstract page: the nine authors, submission 13 July 2004, DOI 10.1038/nature02851, and the claim of strong coupling between a superconducting two-level system and a single on-chip photon.",
    },
    {
      title: "Charge insensitive qubit design derived from the Cooper pair box",
      url: "https://arxiv.org/abs/cond-mat/0703002",
      publisher: "arXiv (Koch, Yu, Gambetta and others); Physical Review A, DOI 10.1103/PhysRevA.76.042319",
      note: "Opened 30 December 2026. Abstract page: the ten authors, submission 28 February 2007, DOI 10.1103/PhysRevA.76.042319, and the claims that charge dispersion falls exponentially in E_J/E_C while anharmonicity falls only as a weak power law, with stronger photon coupling.",
    },
    {
      title: "A Quantum Engineer’s Guide to Superconducting Qubits",
      url: "https://arxiv.org/abs/1904.06560",
      publisher: "arXiv (Krantz, Kjaergaard, Yan, Orlando, Gustavsson, Oliver); journal DOI 10.1063/1.5089550",
      note: "Opened 30 December 2026. Abstract page: the six authors, first submission 13 April 2019 with version 5 dated 7 July 2021, DOI 10.1063/1.5089550, and its scope: qubit design, noise, control and readout for engineers, linked to circuit QED.",
    },
    {
      title: "Realizing Rapid, High-Fidelity, Single-Shot Dispersive Readout of Superconducting Qubits",
      url: "https://arxiv.org/abs/1701.06933",
      publisher: "arXiv (Walter, Kurpiers, Gasparinetti and others, ETH Zurich); Physical Review Applied 7, 054020 (2017)",
      note: "Opened 30 December 2026. Abstract page: authors, submission 24 January 2017, DOI 10.1103/PhysRevApplied.7.054020, readout fidelity 98.25 percent in 48 ns and 99.2 percent in 88 ns, limited mainly by a 7.6 μs qubit lifetime, with a Purcell filter, increased χ and an optimal resonator linewidth.",
    },
    {
      title: "Rapid high-fidelity multiplexed readout of superconducting qubits",
      url: "https://arxiv.org/abs/1801.07904",
      publisher: "arXiv (Heinsoo, Andersen, Remm and others, ETH Zurich); Physical Review Applied 10, 034040 (2018)",
      note: "Opened 30 December 2026. Abstract page: authors, submission 24 January 2018, DOI 10.1103/PhysRevApplied.10.034040, five qubits read on one 1.2 GHz channel with 80 ns pulses, 97 percent average correct assignment, individual and simultaneous errors within 1 percent, and individual Purcell filters.",
    },
    {
      title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds",
      url: "https://arxiv.org/abs/2003.00024",
      publisher: "arXiv (Place, Rodgers, Mundada and others); journal DOI 10.1038/s41467-021-22030-5",
      note: "Opened 30 December 2026. Abstract page: authors, submission 28 February 2020, DOI 10.1038/s41467-021-22030-5, tantalum-based transmons with lifetimes and dynamical-decoupling coherence times above 0.3 ms, improvement seen across seventeen devices.",
    },
    {
      title: "Millisecond coherence in a superconducting qubit",
      url: "https://arxiv.org/abs/2103.08578",
      publisher: "arXiv (Somoroff, Ficheux, Mencia, Xiong, Kuzmin, Manucharyan)",
      note: "Opened 30 December 2026. Abstract page: the six authors, submission 15 March 2021, a fluxonium with Ramsey coherence time T₂* = 1.48 ± 0.13 ms and average single-qubit gate fidelity above 0.9999.",
    },
    {
      title: "2D transmons with lifetimes and coherence times exceeding 1 millisecond",
      url: "https://arxiv.org/abs/2503.14798",
      publisher: "arXiv (Bland, Bahrami, Martinez and others)",
      note: "Opened 30 December 2026. Abstract page: authors, submission 19 March 2025, tantalum on high-resistivity silicon, T₁ up to 1.68 ms, time-averaged quality factor above 1.5 × 10⁷ with a maximum of 2.5 × 10⁷, single-qubit gate fidelity 99.994 percent.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "arXiv (Acharya and colleagues, Google Quantum AI); journal DOI 10.1038/s41586-024-08449-y",
      note: "Opened 30 December 2026. Abstract page: first authors and a list of over 200 names, submission 24 August 2024, DOI 10.1038/s41586-024-08449-y, distance-7 code on 101 qubits with 0.143 ± 0.003 percent error per cycle, Λ = 2.14 ± 0.02, logical lifetime 2.4 ± 0.3 times the best physical qubit, 1.1 μs cycle and 63 μs decoder latency at distance 5. Values are the company’s reported results.",
    },
    {
      title: "The Nobel Prize in Physics 2025",
      url: "https://www.kva.se/en/news/the-nobel-prize-in-physics-2025/",
      publisher: "Royal Swedish Academy of Sciences",
      note: "Opened 30 December 2026. Checked the laureates John Clarke, Michel H. Devoret and John M. Martinis with their affiliations, the motivation (macroscopic quantum tunnelling and energy quantisation in an electric circuit) and the dating of the experiments to 1984 and 1985.",
    },
  ],
};
