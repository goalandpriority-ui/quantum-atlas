import type { DeepProfile } from "../deepTypes";

export const wallraffStrongCouplingCircuitQed2004Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The claim, and the three rates it rests on",
      body: [
        "The paper’s central claim can be put in one line: a fabricated circuit and one microwave photon reached the strong-coupling regime of cavity QED, so that coherent exchange between them beat every loss channel. Everything turns on comparing three rates, and the paper reports all three. The coupling g comes from the resonant doublet, the cavity decay κ from the empty-cavity line, and the qubit decoherence γ from a fit of the doublet’s width.",
        "A reader has to be careful with factors of two. Wallraff and colleagues define the vacuum Rabi frequency as ν_Rabi = g/π, and they report ν_Rabi ≈ 11.6 MHz, which is the full distance between the two peaks. The coupling is then g/2π ≈ 5.8 MHz. Their γ is a total decoherence rate, γ₁/2 + γ_φ, where γ₁ is the energy relaxation rate and γ_φ the pure dephasing rate. The Blais proposal of the same year uses g/π for the same quantity in its Table I, so the two papers can be compared directly.",
        "With all three numbers in hand the strong-coupling test is arithmetic. The table below lists the reported rates and the ratios computed from them for this page. Two different figures of merit are in use in the literature. The first is simply g against κ and γ. The second, used by Blais and colleagues, is the number of vacuum Rabi flops 2g/(κ + γ), the number of photon exchanges that fit into one damping time; the Steven Girvin profile on this site works that count through for this device, so it is not repeated here.",
      ],
      table: {
        caption: "Rates reported by Wallraff and colleagues (arXiv full text, read 30 December 2026) and ratios computed for this page",
        headers: ["Quantity", "Value", "Source"],
        rows: [
          ["Vacuum Rabi splitting g/π", "≈ 11.6 MHz", "Reported (Fig. 4b)"],
          ["Coupling g/2π", "≈ 5.8 MHz", "Half the splitting"],
          ["Cavity decay κ/2π", "0.8 MHz", "Reported (Fig. 4a Lorentzian)"],
          ["Qubit decoherence γ/2π", "0.7 MHz", "Reported (fit parameter)"],
          ["Photon lifetime 1/κ", "≈ 199 ns", "Computed for this page"],
          ["Qubit coherence time 1/γ", "≈ 227 ns", "Computed for this page"],
          ["g/κ and g/γ", "7.3 and 8.3", "Computed for this page"],
          ["g/ω_r", "9.6 × 10⁻⁴", "Computed for this page"],
        ],
      },
    },
    {
      heading: "Inside the chip: a 24 mm line and a two-knob Cooper pair box",
      body: [
        "The resonator is a coplanar waveguide: a centre strip of niobium 10 µm wide, with 5 µm gaps to ground planes on either side, on an oxidised silicon chip of 10 × 3 mm². A line of this shape has a wave impedance of 50 Ω, the same as standard microwave cables, so it can be fed and read with ordinary instruments. Breaks in the centre strip at each end, formed as small interdigitated finger capacitors, turn the 24 mm line into a resonator. The mode used here is the full-wave one, a single wavelength along the line, at 6.044 GHz.",
        "The finger capacitors set how strongly the resonator talks to the outside lines, and therefore κ. The authors give an internal quality factor of about 10⁶, set by losses in the chip itself, and a loaded quality factor of about 10⁴, which includes leakage through the ports. Leakage dominates, and it is the useful kind of loss: a photon that leaves through the output port is the measurement signal.",
        "The Cooper pair box sits in one of the gaps between centre strip and ground, where it feels the mode’s electric field. The authors write its transition energy as E_a = √((E_J,max cos πΦ_b)² + 16E_C²(1 − n_g)²). The first term is the Josephson energy of the two junctions in parallel, scaled by the flux Φ_b through their loop in units of the flux quantum. The second term is the electrostatic energy difference between the two charge states, set by the gate charge n_g. At n_g = 1 the second term vanishes and the qubit frequency equals E_J,max|cos πΦ_b|/h. With the fitted E_J,max/h = 8.0 GHz, reaching 6.044 GHz requires |cos πΦ_b| = 0.756, which is Φ_b ≈ 0.227 or 0.773 of a flux quantum (computed for this page).",
        "The two knobs act on very different time scales. The flux comes from an external coil and is set once for a data run. The gate voltage can be swept in situ, which is what produced the anticrossing maps of Fig. 4c and 4d. With E_C/h = 5.2 GHz, the charge term changes by 4E_C/h = 20.8 GHz per unit of n_g, so a sweep of a few hundredths of a Cooper pair is enough to move the qubit through the whole resonance.",
      ],
    },
    {
      heading: "Worked example: estimating the 1 µV vacuum voltage from the chip’s dimensions",
      body: [
        "The paper states that the vacuum voltage on the centre strip, V_rms = √(ħω_r/2C), is about 1 µV, where C is the resonator’s capacitance. It does not give C. This example checks that 1 µV is consistent with the stated geometry, using only the length, the frequency and the 50 Ω impedance. The intermediate numbers are computed for this page, not taken from the paper.",
      ],
      bullets: [
        "Step 1, wave speed. A full-wave resonator has length equal to one wavelength, so the wave speed on the line is v = l × ν_r = 0.024 m × 6.044 × 10⁹ Hz ≈ 1.45 × 10⁸ m/s, a little under half the speed of light.",
        "Step 2, capacitance per metre. For a transmission line, impedance and speed fix the capacitance per unit length: c = 1/(Zv) = 1/(50 Ω × 1.45 × 10⁸ m/s) ≈ 1.38 × 10⁻¹⁰ F/m, or 138 pF per metre.",
        "Step 3, total capacitance. Multiplying by 24 mm gives C ≈ 3.3 pF.",
        "Step 4, photon energy. ħω_r = h × 6.044 GHz ≈ 4.0 × 10⁻²⁴ J, about 25 µeV.",
        "Step 5, vacuum voltage. V_rms = √(4.0 × 10⁻²⁴ J / (2 × 3.3 × 10⁻¹² F)) ≈ 0.78 µV. Spread over the 5 µm gap this is a field of about 0.16 V/m.",
        "Step 6, what fraction of a Cooper pair the qubit feels. The paper writes ħg = eV_rms C_q/C_Σ, where C_q/C_Σ is the share of the island’s capacitance that connects it to the centre strip. With g/2π = 5.8 MHz and V_rms = 0.78 µV, C_q/C_Σ ≈ 0.031; with the paper’s rounded 1 µV it is ≈ 0.024.",
      ],
      after: [
        "The estimate lands within the rounding of the paper’s 1 µV and 0.2 V/m. It also shows why the vacuum voltage is so large by atomic standards: the photon’s energy is stored in a capacitance of a few picofarads, and the field is concentrated across a gap a few micrometres wide. The capacitance ratio of about three per cent is well below the β = 0.1 that the Blais proposal assumed, which is one way to see why the measured g was smaller than the design value.",
      ],
    },
    {
      heading: "Worked example: drawing the vacuum Rabi doublet from three numbers",
      body: [
        "Fig. 4b of the paper shows the doublet together with calculated curves. A simpler model reproduces its main features from the three reported rates. For a probe so weak that at most one excitation is present, the transmitted amplitude of a cavity coupled to a two-level system is proportional to (κ/2)/[iδ + κ/2 + g²/(i(δ − Δ) + γ/2)], where δ is the probe offset from the cavity and Δ the qubit detuning. In this model κ and γ are taken as the power linewidths of cavity and qubit, which is one convention among several; with the paper’s κ/2π = 0.8 MHz and γ/2π = 0.7 MHz it gives lines of width (κ + γ)/2, the paper’s “average” of the two rates.",
        "The listing evaluates this formula on a fine grid with the qubit on resonance and then detuned. It was run for this page; it is a weak-probe model, not the authors’ full calculation, which also included thermal photons.",
      ],
      code: {
        caption: "Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (saved with this page’s checks)",
        lines: [
          "import numpy as np",
          "kappa, gamma, g = 0.8, 0.7, 11.6 / 2       # MHz, Wallraff et al. 2004",
          "f = np.linspace(-15, 15, 600001)             # probe offset, MHz",
          "def transmission(f, detuning=0.0):",
          "    qubit = g**2 / (1j * (f - detuning) + gamma / 2)",
          "    return np.abs((kappa / 2) / (1j * f + kappa / 2 + qubit))**2",
          "T = transmission(f)",
          "right = f > 0",
          "peak = f[right][np.argmax(T[right])]",
          "above_half = right & (T >= T[right].max() / 2)",
          "fwhm = f[above_half].max() - f[above_half].min()",
          "print(2 * peak, fwhm, 2 * peak / fwhm, T[right].max())",
          "print(transmission(np.array([0.0]))[0])",
          "for d in (5.0, 20.0, 100.0):",
          "    print(d, f[np.argmax(transmission(f, d))])",
          "# printed: splitting 11.624 MHz, FWHM 0.750 MHz, ratio 15.5, peak 0.285",
          "# printed: centre 1.72e-05",
          "# printed: cavity-like line at -3.821, -1.561, -0.335 MHz",
        ],
      },
      after: [
        "Three things follow. First, the peaks sit at ±5.81 MHz, so the model returns the splitting it was given, and each line is 0.75 MHz wide: the doublet is about 15 linewidths across, which is why Fig. 4b shows two clean peaks rather than a shoulder. Second, each peak reaches only 0.285 of the empty-cavity transmission, close to (κ/(κ + γ))² = 0.284, because each dressed state is half qubit and part of its energy is lost through the qubit rather than the output port. Third, between the peaks the transmission falls by a factor of about 17,000 in this lossless-background model; the real spectrum is limited by noise and background long before that.",
        "Detuning the qubit 5, 20 and 100 MHz above the cavity moves the cavity-like line by −3.82, −1.56 and −0.335 MHz. The exact Jaynes–Cummings shift, (Δ − √(Δ² + 4g²))/2, gives −3.82, −1.56 and −0.335 MHz, while the dispersive estimate −g²/Δ gives −6.73, −1.68 and −0.336 MHz. The small-shift formula used for readout is only good once Δ is many times g.",
      ],
    },
    {
      heading: "How sensitive the box was to stray charge",
      body: [
        "The paper attributes the qubit’s 0.7 MHz decoherence rate possibly to non-radiative processes and names low-frequency charge fluctuations in the substrate or junction barrier as one likely source. The energy formula shows why the box was run at n_g = 1. There the slope of the qubit frequency with gate charge is zero, so small charge jumps shift it only in second order: δν ≈ (4E_C/h)² δn_g² / (2ν_a), with energies in frequency units.",
        "The table puts numbers on this for the resonant operating point, E_J/h = 6.044 GHz and E_C/h = 5.2 GHz. The charge offsets are illustrations chosen for this page; the paper does not report the size of the charge noise in this device.",
      ],
      table: {
        caption: "Qubit frequency shift at the sweet spot for a stray charge offset δn_g (computed for this page from the paper’s energy formula and fitted E_C; offsets are illustrations)",
        headers: ["Charge offset δn_g (Cooper pairs)", "Exact shift (MHz)", "Second-order estimate (MHz)", "Shift compared with γ/2π = 0.7 MHz"],
        rows: [
          ["0.001", "0.036", "0.036", "0.05 ×"],
          ["0.005", "0.895", "0.895", "1.3 ×"],
          ["0.01", "3.58", "3.58", "5.1 ×"],
          ["0.02", "14.3", "14.3", "20 ×"],
          ["0.05", "88.8", "89.5", "127 ×"],
        ],
      },
      after: [
        "A charge offset of only 0.0044 of a Cooper pair moves the qubit by 0.7 MHz, a full linewidth, and an offset of 0.01 moves it by 3.6 MHz, more than half of g. Even at the sweet spot, then, a box with E_J/E_C ≈ 1.5 is fragile against slow charge drifts. This is the weakness that Koch and colleagues addressed in 2007: their transmon raises E_J/E_C so that charge dispersion falls off exponentially, and the site’s summary of the transmon paper covers that design.",
      ],
    },
    {
      heading: "The thermal-photon test: why below 100 mK was cold enough",
      body: [
        "A doublet could in principle come from a resonator already holding photons, because the Jaynes–Cummings ladder has transitions between higher rungs too. The authors therefore compared their resonant spectrum with calculations for a mean thermal photon number of 0.06 and of 0.5, and found the larger value clearly incompatible with the data. They give the resonator’s energy scale as T* = hν_r/k_B ≈ 300 mK and the operating temperature as below 100 mK.",
        "The Bose–Einstein occupation n_th = 1/(exp(hν/k_BT) − 1) shows how steeply this depends on temperature at 6.044 GHz. The values below are computed for this page; the temperatures are illustrations except where marked.",
      ],
      table: {
        caption: "Mean thermal photon number of a 6.044 GHz mode (computed for this page; T* = 290 mK by the same constants)",
        headers: ["Temperature", "n_th", "Chance the mode holds one or more photons"],
        rows: [
          ["20 mK", "5 × 10⁻⁷", "5 × 10⁻⁷"],
          ["50 mK", "0.0030", "0.0030"],
          ["100 mK (paper’s upper bound)", "0.058", "0.055"],
          ["150 mK", "0.169", "0.145"],
          ["300 mK (about T*)", "0.61", "0.38"],
        ],
      },
      after: [
        "At 100 mK the computed occupation is 0.058, matching the 0.06 curve the authors found compatible, and the 0.5 curve would need a temperature near 0.26 K. The bound matters for interpretation: with the resonator empty more than 94% of the time, the doublet is the splitting of the first excited rung, one photon or one qubit excitation, not an average over many photons. Later experiments ran colder; Schuster and colleagues worked at 20 mK and Fink and colleagues below 20 mK.",
      ],
    },
    {
      heading: "The dispersive map of Fig. 3, and the phase shifts it implies",
      body: [
        "Before the resonant data, the authors used the qubit detuned from the resonator. In that regime the qubit cannot absorb a photon, but it pulls the resonator frequency by g²/Δ, with a sign that depends on the qubit state and on the sign of Δ. At a fixed probe frequency this pull appears as a phase shift, which the authors write as tan⁻¹(2g²/κΔ). They mapped the phase against gate charge and flux and fitted the curve where it changes sign, ν_a = ν_r, to extract E_J,max and E_C.",
        "The table applies the paper’s phase formula with its g and κ at several detunings. The detunings are illustrations chosen for this page; the paper does not tabulate them.",
      ],
      table: {
        caption: "Dispersive pull and phase shift for g/2π = 5.8 MHz and κ/2π = 0.8 MHz (computed for this page with the paper’s formula; detunings are illustrations)",
        headers: ["Detuning Δ/2π", "Pull g²/Δ (MHz)", "Pull ÷ κ", "Phase tan⁻¹(2g²/κΔ)"],
        rows: [
          ["50 MHz", "0.673", "0.84", "59.3°"],
          ["100 MHz", "0.336", "0.42", "40.1°"],
          ["200 MHz", "0.168", "0.21", "22.8°"],
          ["500 MHz", "0.067", "0.08", "9.5°"],
          ["1 GHz", "0.034", "0.04", "4.8°"],
        ],
      },
      after: [
        "Even a qubit detuned by 500 MHz still turns the phase by about 10 degrees, because κ is small. This is the observation that the paper’s outlook turns into a proposal for single-shot non-demolition readout. In this device the pull g²/Δ was smaller than κ for every detuning above about 42 MHz. The 2006 experiment of Schuster and colleagues was designed the other way round, with a pull many times κ, and it resolved individual photon numbers.",
      ],
    },
    {
      heading: "The 2004 chip against atoms and against its own design",
      body: [
        "Blais and colleagues’ proposal gave a table comparing optical and microwave atomic cavity QED with the circuit they planned. Two of its rows, the critical atom number N₀ = 2γκ/g² and the critical photon number m₀ = γ²/2g², measure how few atoms or photons are needed to change the system’s response; smaller means more strongly coupled. The last column applies the same formulas to the rates Wallraff and colleagues measured.",
      ],
      table: {
        caption: "Blais et al. 2004, Table I (arXiv full text, read 30 December 2026) next to values computed for this page from the measured rates of Wallraff et al. 2004",
        headers: ["Parameter", "Optical (atoms)", "Microwave (Rydberg)", "Circuit design, 2004 proposal", "Circuit measured, computed here"],
        rows: [
          ["Frequency", "350 THz", "51 GHz", "10 GHz", "6.044 GHz"],
          ["Vacuum Rabi frequency g/π", "220 MHz", "47 kHz", "100 MHz", "≈ 11.6 MHz"],
          ["g/ω", "3 × 10⁻⁷", "1 × 10⁻⁷", "5 × 10⁻³", "9.6 × 10⁻⁴"],
          ["Cavity Q", "3 × 10⁷", "3 × 10⁸", "10⁴", "≈ 7,600 from κ"],
          ["Critical atom number N₀", "6 × 10⁻³", "3 × 10⁻⁶", "≤ 6 × 10⁻⁵", "0.033"],
          ["Critical photon number m₀", "3 × 10⁻⁴", "3 × 10⁻⁸", "≤ 1 × 10⁻⁶", "0.0073"],
          ["Vacuum Rabi flops 2g/(κ + γ)", "≈ 10", "≈ 5", "≈ 10²", "≈ 8"],
        ],
      },
      after: [
        "The comparison is less flattering than the abstract suggests. On g/ω the circuit is thousands of times ahead of atoms. On the critical numbers, which weigh coupling against losses, the 2004 device was behind both atomic systems, because its qubit decayed about nine times faster than the 2 µs lifetime the proposal had assumed and its g was nearly nine times below the design value. What the circuit offered that atoms did not was permanence: the Blais table lists the circuit’s transit time as infinite, against at least 50 µs and 100 µs for atoms flying through the optical and microwave cavities.",
      ],
    },
    {
      heading: "Six years of circuit QED records after the first doublet",
      body: [
        "The coupling, the cavity loss and the qubit linewidth all moved quickly after 2004. The table collects values reported in papers opened for this page; ratios are computed here. Different groups define linewidths differently, so the ratios are a rough guide.",
      ],
      table: {
        caption: "Reported circuit QED parameters, 2004–2010 (values as reported in each arXiv full text; ratios computed for this page)",
        headers: ["Experiment (arXiv posting)", "Qubit", "g/2π", "κ/2π", "g/ω", "What it added"],
        rows: [
          ["Wallraff et al. (July 2004)", "Cooper pair box", "≈ 5.8 MHz", "0.8 MHz", "9.6 × 10⁻⁴", "First vacuum Rabi splitting in a circuit"],
          ["Schuster et al. (Aug 2006)", "Cooper pair box", "105 MHz", "0.25 MHz", "1.8 × 10⁻²", "About ten photon-number lines resolved, at Δ/2π = 1.2 GHz"],
          ["Fink et al. (Nature 2008)", "Transmon", "154 MHz", "≈ 0.9 MHz", "2.2 × 10⁻²", "Second Jaynes–Cummings rung; splitting ratio 1.34 vs √2"],
          ["Niemczyk et al. (Mar 2010)", "Flux qubit", "636 MHz (λ mode)", "not used here", "0.118", "Breakdown of the Jaynes–Cummings model"],
        ],
      },
      after: [
        "In six years g/2π grew more than a hundredfold, from about 6 MHz to over 600 MHz, and the photon-number regime opened up. The Majer and colleagues experiment of 2007, not in the table because it reports a two-qubit bus rather than a new coupling record, showed the other half of the 2004 outlook: one resonator linking two qubits on opposite sides of a chip through virtual photons.",
      ],
    },
    {
      heading: "What the paper is misquoted as showing, and what stayed open",
      body: [
        "Four misreadings are common. The paper did not report the first superconducting qubit: Cooper pair box qubits had been studied before, and Koch and colleagues’ abstract cites the 2002 sweet-spot work of Vion and colleagues. It reported the first such qubit strongly coupled to a single photon. It did not show photons swapping in time; it showed energy levels. It did not demonstrate a quantum gate, readout of a qubit state, or a bus between qubits; those appear in its outlook. And the doublet alone does not prove that the field is quantised, a point Fink and colleagues later answered with the √n ladder.",
        "A fifth point concerns priority. Chiorescu, Bertet, Semba, Nakamura, Harmans and Mooij at Delft posted a flux qubit coupled to an on-chip harmonic oscillator 17 days later, and saw Rabi oscillations of the entangled qubit–oscillator system. The two experiments used different qubits and different oscillators, and both were published in Nature (DOIs 10.1038/nature02851 and 10.1038/nature02831). Presenting either as the only qubit–oscillator result of 2004 is incomplete.",
      ],
      bullets: [
        "Resolved by later work: photon-number splitting (Schuster et al.), a resonator bus between qubits (Majer et al.), the √n ladder (Fink et al.), and a less charge-sensitive qubit (Koch et al.).",
        "Pushed past the paper’s model: ultrastrong coupling, where g/ω reaches about 12% and counter-rotating terms matter (Niemczyk et al.).",
        "Still a working problem, in the language of the 2021 review by Blais and colleagues: coupling to the environment is what allows control and measurement, and it is also a source of decoherence.",
      ],
    },
  ],
  refs: [
    {
      title: "Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box",
      url: "https://arxiv.org/abs/cond-mat/0407325",
      publisher: "arXiv (A. Wallraff, D. I. Schuster, A. Blais, L. Frunzio, R.-S. Huang, J. Majer, S. Kumar, S. M. Girvin, R. J. Schoelkopf)",
      note: "Opened 30 December 2026. Abstract page: preprint title, nine authors, submitted 13 July 2004 as a single version, DOI 10.1038/nature02851, and the abstract. Also opened the full text at arxiv.org/pdf/cond-mat/0407325: Yale and Indiana affiliations; niobium coplanar resonator, 10 µm strip, 5 µm gaps, 50 Ω, 24 mm, 6.044 GHz, loaded Q about 10⁴ and internal Q about 10⁶; κ/2π = 0.8 MHz; V_rms about 1 µV and 0.2 V/m; E_J,max/h = 8.0 GHz and E_C/h = 5.2 GHz with the energy formula; ν_Rabi = g/π ≈ 11.6 MHz; γ/2π = 0.7 MHz and γ = γ₁/2 + γ_φ; the tan⁻¹(2g²/κΔ) phase; n_th 0.06 against 0.5; T* ≈ 300 mK and T below 100 mK; dipole and field comparisons; Fig. 3 and Fig. 4 descriptions and the outlook.",
    },
    {
      title: "Strong coupling of a single photon to a superconducting qubit using circuit quantum electrodynamics",
      url: "https://link.springer.com/article/10.1038/nature02851",
      publisher: "Nature (Springer Nature journal record)",
      note: "Opened 30 December 2026. Checked the published title, journal Nature, volume 431, pages 162–167, DOI 10.1038/nature02851 and the abstract; the page lists only the first three authors and gives no received or published dates.",
    },
    {
      title: "Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation",
      url: "https://arxiv.org/abs/cond-mat/0402216",
      publisher: "arXiv (A. Blais, R.-S. Huang, A. Wallraff, S. M. Girvin, R. J. Schoelkopf); Phys. Rev. A 69, 062320 (2004)",
      note: "Opened 30 December 2026. Abstract page: submitted 7 February 2004, journal reference Phys. Rev. A 69, 062320, and the proposed benefits. Also opened the full text at arxiv.org/pdf/cond-mat/0402216 for Table I (optical, Rydberg and circuit columns: frequency, g/π, g/ω, dipole, 1/κ, Q, 1/γ, transit time, N₀ = 2γκ/g², m₀ = γ²/2g², Rabi flops), the 10 GHz, Q = 10⁴ design, β = 0.1 and the formula g = βeV_rms/ħ.",
    },
    {
      title: "Observation of normal-mode splitting for an atom in an optical cavity",
      url: "https://authors.library.caltech.edu/records/46ycy-vdn94",
      publisher: "Caltech Authors repository (R. J. Thompson, G. Rempe, H. J. Kimble; Phys. Rev. Lett. 68, 1132–1135, 1992)",
      note: "Opened 30 December 2026. Checked authors, journal, volume 68, pages 1132–1135, publication on 24 February 1992, DOI 10.1103/PhysRevLett.68.1132, and the abstract: mean atom number 10 or fewer, splitting visible with one atom, described as a direct measurement of the vacuum Rabi splitting. The page gives no size for the splitting.",
    },
    {
      title: "Coherent dynamics of a flux qubit coupled to a harmonic oscillator",
      url: "https://arxiv.org/abs/cond-mat/0407810",
      publisher: "arXiv (I. Chiorescu, P. Bertet, K. Semba, Y. Nakamura, C. J. P. M. Harmans, J. E. Mooij)",
      note: "Opened 30 December 2026. Checked authors, submission on 30 July 2004, DOI 10.1038/nature02831 and the abstract: a flux qubit entangled with the SQUID that measures it, which with a shunt capacitor forms a harmonic oscillator, with Rabi oscillations of the coupled system. The abstract gives no coupling values.",
    },
    {
      title: "Resolving photon number states in a superconducting circuit",
      url: "https://arxiv.org/abs/cond-mat/0608693",
      publisher: "arXiv (D. I. Schuster, A. A. Houck, J. A. Schreier, A. Wallraff, J. M. Gambetta, A. Blais and others)",
      note: "Opened 30 December 2026. Abstract page: 11 authors, submitted 30 August 2006, DOI 10.1038/nature05461, the strong dispersive regime. Also opened the full text at arxiv.org/pdf/cond-mat/0608693 for g/2π = 105 MHz, Δ/2π = 1.2 GHz, κ/2π = 250 kHz, γ/2π = 1.9 MHz, 2χ/2π = −17 MHz, about ten resolved peaks and 20 mK.",
    },
    {
      title: "Coupling Superconducting Qubits via a Cavity Bus",
      url: "https://arxiv.org/abs/0709.2135",
      publisher: "arXiv (J. Majer, J. M. Chow, J. M. Gambetta, J. Koch and others, with R. J. Schoelkopf)",
      note: "Opened 30 December 2026. Checked the 14 authors, submission on 13 September 2007, DOI 10.1038/nature06184 and the abstract: two qubits on opposite sides of a chip coupled through virtual photons in a transmission-line cavity, coupling switched by fast qubit tuning, quantum state transfer between the qubits.",
    },
    {
      title: "Charge insensitive qubit design derived from the Cooper pair box",
      url: "https://arxiv.org/abs/cond-mat/0703002",
      publisher: "arXiv (J. Koch, T. M. Yu, J. Gambetta, A. A. Houck, D. I. Schuster, J. Majer, A. Blais, M. H. Devoret, S. M. Girvin, R. J. Schoelkopf)",
      note: "Opened 30 December 2026. Checked authors, submission on 28 February 2007 with a revision on 26 September 2007, DOI 10.1103/PhysRevA.76.042319, and the abstract: short dephasing times as the obstacle, a large E_J/E_C ratio, exponential fall of charge dispersion, power-law fall of anharmonicity, stronger qubit–photon coupling, and the citation of the Vion et al. sweet-spot work.",
    },
    {
      title: "Climbing the Jaynes-Cummings Ladder and Observing its Sqrt(n) Nonlinearity in a Cavity QED System",
      url: "https://arxiv.org/abs/0902.1827",
      publisher: "arXiv (J. M. Fink, M. Göppl, M. Baur, R. Bianchetti, P. J. Leek, A. Blais, A. Wallraff); Nature 454, 315–318 (2008)",
      note: "Opened 30 December 2026. Abstract page: seven authors, arXiv posting 11 February 2009, DOI 10.1038/nature07112, and the point that classical normal-mode splitting can mimic vacuum Rabi splitting. Also opened the full text at arxiv.org/pdf/0902.1827 for the transmon, g/2π = 154 MHz, κ/2π ≈ 0.9 MHz, resonator near 6.94 GHz, below 20 mK, a splitting over 100 linewidths and the two-photon ratio 1.34 against √2; and the IDEAS record of the Nature article for volume 454, pages 315–318, 2008.",
    },
    {
      title: "Beyond the Jaynes-Cummings model: circuit QED in the ultrastrong coupling regime",
      url: "https://arxiv.org/abs/1003.2376",
      publisher: "arXiv (T. Niemczyk, F. Deppe, H. Huebl and others, with R. Gross)",
      note: "Opened 30 December 2026. Abstract page: 12 authors, submitted 11 March 2010, DOI 10.1038/nphys1730, the breakdown of the Jaynes–Cummings model and the statement that earlier circuit QED reached coupling ratios above the percent level. Also opened the full text at arxiv.org/pdf/1003.2376 for the flux qubit and the mode table: g/2π = 314, 636 and 568 MHz at 2.782, 5.357 and 7.777 GHz, ratios 11.2%, 11.8% and 7.3%.",
    },
    {
      title: "Circuit Quantum Electrodynamics",
      url: "https://arxiv.org/abs/2005.12667",
      publisher: "arXiv (A. Blais, A. L. Grimsmo, S. M. Girvin, A. Wallraff); Rev. Mod. Phys. 93, 025005 (2021)",
      note: "Opened 30 December 2026. Checked authors, submission on 26 May 2020, the 82-page and 34-figure comment, journal reference Rev. Mod. Phys. 93, 025005 (2021), DOI 10.1103/RevModPhys.93.025005, and the abstract’s scope: the Jaynes–Cummings model and its dispersive limit, coupling to the environment as both a means of control and measurement and a source of decoherence, dispersive readout and applications.",
    },
  ],
};
