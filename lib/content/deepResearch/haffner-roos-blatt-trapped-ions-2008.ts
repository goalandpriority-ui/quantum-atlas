import type { DeepProfile } from "../deepTypes";

export const haffnerRoosBlattTrappedIons2008Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "What the review claims, requirement by requirement",
      body: [
        "Häffner, Roos and Blatt do not propose a new scheme. Their central claim is a status report: by 2008 every item on DiVincenzo’s list of requirements for a quantum computer had been demonstrated with trapped ions, each one well enough to be useful, but none yet at the level that fault-tolerant error correction needs, and never all together in a register of more than a handful of ions. The review is organised so that a reader can check this claim item by item.",
        "The table below collects the numbers the review gives for each requirement in its Section 2. They are the authors’ descriptions of typical and best values at the time, not results of one experiment, and each one is attributed in the review to specific groups. The authors also list the two extra requirements for quantum networks, converting stationary qubits into flying photons and sending them faithfully; they are left out of the table because the review gives no figures for them.",
      ],
      table: {
        caption: "Ion-trap status against DiVincenzo’s requirements, as given in Section 2 of Häffner, Roos and Blatt (2008)",
        headers: ["Requirement", "Typical value in 2008", "Best value cited", "What limited it"],
        rows: [
          ["Initialisation", "0.99 by optical pumping", "above 0.999 (Innsbruck); 0.9999 estimated within about 1 ms", "Off-resonant pumping; needs Rabi frequencies below 2π × 10 kHz for 10⁻⁴"],
          ["Coherence", "a few ms", "above 10 s (⁹Be⁺ clock pair, NIST); over 10 min (microwave transition, Bollinger et al.)", "Magnetic-field noise on field-sensitive levels"],
          ["Single-qubit gates", "fidelity above 0.99", "addressing error about 3% on a neighbour 5 µm away (Innsbruck)", "Beam wings, intensity noise of about 10⁻²"],
          ["Two-qubit gates", "0.1 to 500 µs per operation", "99.3(1)% Bell state (Mølmer–Sørensen, Benhelm et al.)", "Laser phase and intensity noise, spontaneous emission, motional heating"],
          ["Measurement", "above 0.99 in about 1 ms", "about 0.9999 in 145 µs average (Myerson et al.)", "Photon collection of 10⁻³ to 10⁻²; decay of the shelved level"],
        ],
      },
      after: [
        "The review adds a requirement that DiVincenzo’s list leaves implicit: the ratio of coherence time to gate time. With coherence of a few milliseconds and gates of tens of microseconds, the 2008 ratio was about 100, which is why the authors spend so much space on magnetic shielding and field-insensitive transitions.",
      ],
    },
    {
      heading: "From one light–ion Hamiltonian to carrier and sidebands",
      body: [
        "Everything in the gate chapters follows from Section 2.2. A two-level ion with transition frequency ω₀ sits in a harmonic well of frequency ω_t and is lit by a laser. The laser’s phase varies across space as e^{ikz}, and because the ion’s position z is itself a quantum operator, z = z₀(a + a†), the coupling contains the operator e^{iη(a + a†)} with η = k·z₀. Expanding that exponential in powers of η gives the carrier (order η⁰), the first red and blue sidebands (order η), and weaker higher sidebands.",
        "In the Lamb–Dicke regime, where η√(2n̄ + 1) is small, the review’s Equation 5 gives the blue-sideband Rabi frequency as Ω_{n,n+1} = √(n + 1)·η·Ω, and the red sideband as √n·η·Ω. Those factors are what make ion gates work and also what makes them slow: a sideband π pulse takes about 1/η times as long as a carrier π pulse at the same laser power, so η = 0.08 means 12.5 times longer.",
        "For several ions, the motion breaks into normal modes. The review gives the three axial modes of a three-ion string: the centre-of-mass mode at ω₁, in which all ions move together with mode vector (1, 1, 1)/√3; the breathing mode at √3·ω₁ with vector (1, 0, −1)/√2; and a third mode at √(29/5)·ω₁ with vector (1, −2, 1)/√6. We checked these by minimising the Coulomb plus trap energy of three ions and diagonalising the curvature matrix: the frequencies come out as 1, 1.7321 and 2.4083 times ω₁, matching √3 and √(29/5) to four decimal places, with the same mode vectors.",
        "Two practical consequences are spelled out. First, the effective η depends on the angle between the beam and the mode, so a beam can be aimed to couple mainly to the axial modes; in the review’s Figure 9 a single ⁴⁰Ca⁺ ion has (ηx, ηy, ηz) ≈ (0.01, 0.01, 0.08). Second, two co-propagating Raman beams transfer almost no momentum, giving η of order 10⁻⁷, so they flip a hyperfine qubit without touching the motion; that is how single-qubit gates on hyperfine ions avoid sideband errors.",
      ],
    },
    {
      heading: "Worked example: the Lamb–Dicke parameter of a calcium ion, step by step",
      body: [
        "This example rebuilds the size of η from the constants, using numbers the review gives for its Innsbruck setup. It is computed for this page; the geometry is an illustration, not a description of one experiment. The ion is ⁴⁰Ca⁺ (mass 39.9626 atomic mass units), the qubit laser is at 729 nm, and the mode is the centre-of-mass mode at 1.2 MHz that the review gives for its two-ion Innsbruck string.",
      ],
      bullets: [
        "Step 1, wavenumber: k = 2π/λ = 2π/(729 × 10⁻⁹ m) = 8.619 × 10⁶ m⁻¹.",
        "Step 2, zero-point spread of one ion in a 1.2 MHz well: z₀ = √(ħ/(2mω)) with ω = 2π × 1.2 × 10⁶ s⁻¹ gives z₀ = 10.27 nm. At 1.0 MHz it is 11.25 nm.",
        "Step 3, projection: a beam at 22.5° to the trap axis has an axial wavevector k·cos 22.5° = 0.924·k. (The review lists 22.5 among the beam angles for its Figure 9 without defining the axes, so this choice is ours.)",
        "Step 4, single-ion η: η = 0.924 × 8.619 × 10⁶ × 10.27 × 10⁻⁹ = 0.082 at 1.2 MHz, or 0.090 at 1.0 MHz. Both are close to the review’s ηz ≈ 0.08 for a single ion in a trap of about 1 MHz.",
        "Step 5, two ions: in the centre-of-mass mode the mass that moves is doubled, so each ion’s coupling drops by √2, to 0.058. The breathing mode sits at √3 × 1.2 = 2.08 MHz, which shrinks z₀ by a further 3^(1/4), giving 0.044 per ion. Schmidt-Kaler and colleagues used this breathing mode, at 2.1 MHz, as the bus for their 2003 Cirac–Zoller gate; 2.1/√3 = 1.21 MHz is consistent with the review’s 1.2 MHz centre-of-mass value.",
        "Step 6, is the ion in the Lamb–Dicke regime? After Doppler cooling the review gives n̄z ≈ 16 for its single ion. With η = 0.08, η√(2n̄ + 1) = 0.08 × √33 = 0.46, not small. After sideband cooling to 99% ground-state population (the figure Schmidt-Kaler and colleagues report), n̄ = 1/0.99 − 1 = 0.0101 and η√(2n̄ + 1) = 0.081.",
      ],
      table: {
        caption: "Lamb–Dicke parameters for ⁴⁰Ca⁺ at 729 nm with a beam at 22.5° to the axis (computed for this page; illustrative geometry)",
        headers: ["Case", "Mode frequency", "z₀ per ion", "η per ion", "η√(2n̄+1) at n̄ = 16", "η√(2n̄+1) at n̄ = 0.0101"],
        rows: [
          ["One ion", "1.0 MHz", "11.25 nm", "0.090", "0.51", "0.090"],
          ["One ion", "1.2 MHz", "10.27 nm", "0.082", "0.47", "0.082"],
          ["Two ions, centre of mass", "1.2 MHz", "10.27 nm (÷√2 in η)", "0.058", "0.33", "0.058"],
          ["Two ions, breathing", "2.08 MHz", "7.80 nm (÷√2 in η)", "0.044", "0.25", "0.044"],
        ],
      },
      after: [
        "Two lessons follow. The Lamb–Dicke regime is not a property of the ion alone; it depends on how hot the motion is, and Doppler cooling leaves a calcium ion outside it. And every extra ion in the centre-of-mass mode dilutes the coupling by a further √N, which is one reason the review, like later architecture papers, favours small groups of ions per gate.",
      ],
    },
    {
      heading: "Worked example: what Doppler-cooled motion does to carrier and sideband pulses",
      body: [
        "The Lamb–Dicke formulas hide how badly thermal motion spoils a pulse. To see it, use the exact matrix element from the NIST review by Wineland and colleagues (1998), Ω_{n,n′} = Ω·e^{−η²/2}·√(n_<!/n_>!)·η^{|n−n′|}·L_{n_<}^{|n−n′|}(η²), where L is a generalised Laguerre polynomial. With η = 0.08, the carrier Rabi frequency is 0.9968·Ω for n = 0 but 0.8972·Ω for n = 16 and 0.757·Ω for n = 40; the blue sideband is 0.0797·Ω at n = 0 and 0.312·Ω at n = 16, below the first-order value η√17·Ω = 0.330·Ω.",
        "A Doppler-cooled mode is a thermal mixture: the probability of n phonons is P(n) = n̄ⁿ/(n̄ + 1)ⁿ⁺¹. At n̄ = 16 only P(0) = 1/17 = 5.9% of runs start in the ground state, and the spread of n means each run flops at a different rate. The short program below averages the excitation after a pulse calibrated on the ground state, for three temperatures: after sideband cooling (n̄ = 0.01), a moderately cold mode (n̄ = 3, the radial temperature in the review’s Figure 9, used here with the axial η for comparison) and the Doppler-cooled axial mode (n̄ = 16).",
      ],
      code: {
        caption: "Thermal averaging of carrier and blue-sideband pulses at η = 0.08. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for the Laguerre polynomials); the last four lines are its output.",
        lines: [
          "import numpy as np",
          "from math import lgamma",
          "from scipy.special import eval_genlaguerre",
          "def rabi(n, dn, eta):  # |<n+dn| exp(i eta (a + a†)) |n>|",
          "    logr = 0.5 * (lgamma(n + 1) - lgamma(n + dn + 1))",
          "    return np.exp(-eta**2 / 2 + logr) * eta**dn * abs(eval_genlaguerre(n, dn, eta**2))",
          "def thermal(nbar, nmax=1500):",
          "    n = np.arange(nmax)",
          "    p = np.exp(n * np.log(nbar) - (n + 1) * np.log(nbar + 1))",
          "    return n, p / p.sum()",
          "eta = 0.08",
          "for nbar in (0.01, 3, 16):",
          "    n, p = thermal(nbar)",
          "    wc = np.array([rabi(k, 0, eta) for k in n]) / rabi(0, 0, eta)",
          "    wb = np.array([rabi(k, 1, eta) for k in n]) / rabi(0, 1, eta)",
          "    car = [np.sum(p * np.sin(a * np.pi * wc / 2)**2) for a in (1, 5, 11)]",
          "    blue = np.sum(p * np.sin(np.pi * wb / 2)**2)",
          "    print(nbar, round(p[0], 3), [round(c, 3) for c in car], round(blue, 3))",
          "nbar   P(n=0)  carrier: pi   5pi   11pi | blue sideband pi",
          " 0.01  0.990   1.000  1.000  1.000  |  0.996",
          "    3  0.250   0.998  0.954  0.840  |  0.556",
          "   16  0.059   0.958  0.644  0.547  |  0.509",
        ],
      },
      after: [
        "The output gives the reason for the review’s insistence on cooling. A single carrier π pulse is fairly robust: even at n̄ = 16 it transfers 95.8% of the population. But errors grow with pulse area, and after the equivalent of 11 π pulses the Doppler-cooled ion is only 54.7% excited, close to a coin toss. Sideband pulses, the ones that entangle qubit and motion, are much worse: a blue-sideband π pulse calibrated for n = 0 transfers 99.6% after sideband cooling, 55.6% at n̄ = 3 and 50.9% at n̄ = 16.",
        "For the Cirac–Zoller gate the damage is starker still, because the gate assumes the bus is in |0⟩ or |1⟩. Only the runs that start in n = 0 are handled correctly, 5.9% at n̄ = 16 against 99% after sideband cooling. This is the quantitative content behind the review’s statement that the Cirac–Zoller gate needs ground-state cooling while the Mølmer–Sørensen gate needs only the Lamb–Dicke regime. The calculation leaves out heating during the pulses, laser noise and off-resonant carrier excitation, so its numbers are upper limits for an ideal pulse, not predictions for a device.",
      ],
    },
    {
      heading: "Three ways to entangle two ions, set side by side",
      body: [
        "The review’s Section 2.6 explains three gate mechanisms. In the Cirac–Zoller gate a red-sideband π pulse on the control ion maps |e, 0⟩ into |g, 1⟩, storing the qubit as a phonon. A 2π pulse on the red sideband between the target’s |g, 1⟩ and an auxiliary level |a, 0⟩ multiplies only that state by −1. A second π pulse on the control ion maps the phonon back. A four-pulse composite version, described in Section 2.7.3, gives the same phase gate on a two-level ion without the auxiliary level.",
        "In the Mølmer–Sørensen gate both ions are lit by a two-colour field, one tone near the red sideband and one near the blue. Neither tone alone is resonant, but the sum of one photon from each is resonant with flipping both ions together, so |gg⟩ is coupled to |ee⟩ through paths that pass virtually through states with one phonon more or less. Sørensen and Mølmer showed in 1999 that those paths interfere so that the rates do not depend on the phonon number, which is what lets the gate work with ions in thermal motion. With the right interaction time it produces (|ee⟩ + i|gg⟩)/√2 from |ee⟩, the review’s Equation 15.",
        "The geometric phase gate, run at NIST, uses two beams that form a moving standing wave. The resulting optical force depends on the qubit state, F↓ = −2F↑ in the NIST experiment, and drives the ions round a closed loop in motional phase space. When the loop closes the motion is left as it started, but each two-ion state has picked up a phase proportional to the enclosed area. The review notes a catch: on magnetic-field-insensitive clock states both qubit levels feel nearly the same light shift, so the gate in its original form works poorly there.",
      ],
      table: {
        caption: "The three gate families as described in the review, with the experiments it cites (fidelities are the authors’ reported values; the geometric gate duration is computed for this page from δ/2π = 26 kHz)",
        headers: ["Gate", "Individual addressing", "Motional state needed", "Works on clock qubits", "Reported result", "Source"],
        rows: [
          ["Cirac–Zoller", "Yes", "Ground state of the bus mode", "Yes", "Entangled-state fidelity 0.71(3); gate fidelity about 70–80%, two ⁴⁰Ca⁺, bus at 2.1 MHz", "Schmidt-Kaler et al., Nature 2003"],
          ["Geometric phase (σz force)", "No", "Lamb–Dicke regime", "Poorly in original form", "Fidelity 0.97 ± 0.02, two ⁹Be⁺, T = 2π/δ ≈ 38.5 µs, spontaneous emission about 2.2%", "Leibfried et al., Nature 2003"],
          ["Mølmer–Sørensen", "No", "Lamb–Dicke regime", "Yes", "Bell-state fidelity 99.3(1)%, two ⁴⁰Ca⁺ on the optical qubit", "Benhelm et al., Nature Physics 2008"],
        ],
      },
      after: [
        "Read across the rows and the review’s preference is clear. The gate that tolerates warm motion and needs no tight focusing had, by 2008, the best fidelity by a wide margin, with an error of 0.7%, against 3% for the geometric gate and roughly 20–30% for the 2003 Cirac–Zoller gate. Leibfried and colleagues themselves estimated that cutting frequency and intensity drifts to about 10⁻³ and using a species with less spontaneous emission could bring the geometric gate’s infidelity to about 10⁻⁴.",
      ],
    },
    {
      heading: "Rechecking the error arithmetic in Section 3",
      body: [
        "Section 3 is full of short estimates. Several can be checked with one line of arithmetic, and doing so shows how the authors reason from a measured noise level to a gate error. All values below are the review’s or the cited papers’; the arithmetic is ours.",
      ],
      bullets: [
        "Light-shift phase: in an Innsbruck controlled-NOT the light shift adds a phase of about 20π. Holding that phase to 0.1π needs the intensity to repeat to 0.1π/20π = 0.005, half a percent, while typical intensity fluctuations are 10⁻².",
        "Addressing crosstalk: cutting the intensity on a neighbour 1000-fold leaves a Rabi frequency √(10⁻³) = 0.032 of the target’s, the 3% addressing error the review quotes. Schmidt-Kaler and colleagues list an intensity suppression of 2.5 × 10⁻³ and a 5% Rabi-frequency error; √(2.5 × 10⁻³) = 0.050 matches.",
        "Decay during readout: with a D5/2 lifetime of 1.16 s, the chance that a shelved ion decays during a 1 ms detection window is 1 − e^(−0.001/1.16) = 8.6 × 10⁻⁴. In a 145 µs window it is 1.25 × 10⁻⁴, which is why faster detection matters for 0.9999-level readout.",
        "Photon budget: 10⁷ to 10⁸ scattered photons per second, a collection efficiency of 10⁻³ to 10⁻², and a 30% efficient detector give 3 to 300 detected photons per millisecond; the review’s typical 30 per millisecond sits in the middle, against a background below one count per millisecond.",
        "Memory error: Langer and colleagues’ coherence above 10 s, compared with an operation time t₀ = 200 µs, gives t₀/τ = 2 × 10⁻⁵, the order 10⁻⁵ the review states.",
        "Heating: Johnson noise in a 100 µm trap would allow about 200 s per phonon; NIST measured a few phonons per millisecond, a gap of about five to six orders of magnitude. The MIT 4 K trap at 2 phonons per second was 150 times quieter than the 300 per second NIST reported for a ²⁵Mg⁺ ion 40 µm above a room-temperature gold trap.",
        "Laser stability: the 729 nm transition is at c/λ = 411.2 THz, so the review’s 200 mHz linewidth requirement is a fractional width of 4.9 × 10⁻¹⁶, consistent with the review’s round figure of about 10⁻¹⁵.",
        "Classical cost of 40 qubits: the review’s footnote says a 40-qubit state needs 2⁴⁰ complex numbers. That is 1.10 × 10¹² numbers, or 17.6 terabytes at 16 bytes each.",
      ],
    },
    {
      heading: "How the 2008 numbers moved: later results",
      body: [
        "The review’s numbers make a useful baseline because later papers attacked the same error sources. The table lists results from papers opened for this page, in date order. They come from different groups, species and methods, so they show the direction of progress rather than a ranked comparison.",
      ],
      table: {
        caption: "Selected trapped-ion results before and after the review (authors’ reported values; sources in the reference list)",
        headers: ["Year", "Group", "Quantity", "Reported value", "Paper"],
        rows: [
          ["2003", "Innsbruck", "Cirac–Zoller CNOT, two ⁴⁰Ca⁺", "Gate fidelity about 70–80%; entangled state 0.71(3)", "Schmidt-Kaler et al."],
          ["2003", "NIST", "Geometric phase gate, two ⁹Be⁺", "0.97 ± 0.02", "Leibfried et al."],
          ["2005", "Innsbruck", "W states with full tomography", "4 to 8 ions", "Häffner et al."],
          ["2008", "Innsbruck", "Mølmer–Sørensen gate, ⁴⁰Ca⁺ optical qubit", "99.3(1)%", "Benhelm et al."],
          ["2014", "Oxford", "⁴³Ca⁺ clock qubit: memory, single-qubit gate, SPAM", "T₂* = 50(10) s; gate error 1.0(3) × 10⁻⁶; SPAM 99.93%", "Harty et al."],
          ["2016", "Oxford", "Laser-driven two-qubit gate, ⁴³Ca⁺", "99.9(1)% at 100 µs; error 29(2) × 10⁻³ at 3.8 µs", "Ballance et al."],
          ["2025", "Hughes et al. (preprint)", "Electronically controlled two-qubit gate", "Estimated error 8.4(7) × 10⁻⁵; at most about 5 × 10⁻⁴ up to n̄ = 9.4(3)", "Hughes et al."],
        ],
      },
      after: [
        "Three patterns stand out. Two-qubit error fell from 0.7% in Benhelm and colleagues’ 2008 gate to 1.1 × 10⁻³ in 2016 and an estimated 8.4 × 10⁻⁵ in the 2025 preprint, a factor of about 83 in seventeen years. Memory moved from milliseconds to tens of seconds by using the field-insensitive ⁴³Ca⁺ transition the review discusses. And the 2025 result returns to the thermal-motion question of the review’s gate chapter: Hughes and colleagues report errors near 10⁻⁴ with no ground-state cooling at all, by ramping the gate detuning so that residual spin–motion entanglement is removed adiabatically.",
        "Ballance and colleagues’ error budget also confirms the review’s ranking of causes. At their best point, photon scattering from the Raman beams contributes 0.4 × 10⁻³, motional heating and dephasing 0.2 × 10⁻³, spin dephasing 0.2 × 10⁻³ and the motional temperature below 0.04 × 10⁻³; they note that scattering is the only one of these that is fundamentally limited.",
      ],
    },
    {
      heading: "What the review is often quoted as saying, and what it says",
      body: [
        "Because it is long and widely assigned, the review is often cited for statements it does not quite make. Four are common.",
      ],
      bullets: [
        "“Ions need ground-state cooling.” Only some gates do. The review states that the Mølmer–Sørensen and geometric gates need the Lamb–Dicke regime, not the ground state; the worked example above shows the difference in numbers.",
        "“Ion qubits keep coherence for minutes.” That is the best microwave result it cites. The typical figure it gives for 2008 experiments is a few milliseconds, set by magnetic-field noise.",
        "“Trapped ions had a 99.3% gate in 2008, so they were ready for error correction.” The 99.3(1)% is a Bell-state fidelity for one pair of ions on one apparatus. The review itself asks for 0.9999-level preparation for fault tolerance and lists crosstalk, heating and scaling as unsolved.",
        "“The review says how to scale to large machines.” Its scaling chapters are short and describe the 2008 state of shuttling, sympathetic cooling and surface traps. The heating it reports in small traps was unexplained at the time.",
      ],
      after: [
        "A further caution concerns this page. The full text read for it covers the review’s Sections 1 to 3.3, including all of the qubit, gate and decoherence material; for the experiments and algorithms of Sections 4 to 8 this page relies on the review’s contents list and on the original experimental papers.",
      ],
    },
    {
      heading: "Questions the review left open, and where they stand",
      body: [
        "The review ends with future challenges, and several of its open questions can be phrased as numbers. Heating: Johnson noise predicts hundreds of seconds per phonon in a 100 µm trap, while measured rates were thousands of times faster, with a fitted distance scaling exponent of 3.5 in the Ann Arbor data the review cites. Cryogenic traps narrowed the gap, but the review does not identify the mechanism, and neither did any paper opened for this page.",
        "Speed: gates of tens to hundreds of microseconds against coherence of milliseconds left little room. Ballance and colleagues later showed that a 3.8 µs gate is possible but carries an error of 29 × 10⁻³, so the trade between speed and fidelity the review describes is still a design choice rather than a solved problem.",
        "Scale: the review discusses strings of up to eight ions and notes that mode crowding and the √N dilution of the centre-of-mass coupling make long strings hard. The answers it points to, moving ions between zones and cooling them with a second species, are the subject of the site’s summaries of the QCCD proposal of Kielpinski, Monroe and Wineland and of the later QCCD processor papers. Bruzewicz and colleagues’ 2019 review is the place to continue from this one.",
      ],
    },
  ],
  refs: [
    { title: "Quantum computing with trapped ions (arXiv abstract page)", url: "https://arxiv.org/abs/0809.4368", publisher: "arXiv:0809.4368; Physics Reports, DOI 10.1016/j.physrep.2008.09.003", note: "Opened 30 December 2026. Checked the title, the three authors (H. Haeffner, C. F. Roos, R. Blatt), submission on 25 September 2008, the DOI 10.1016/j.physrep.2008.09.003, and the abstract’s scope: qubit implementations, gates, key experiments, teleportation and an error-correction scheme." },
    { title: "Quantum computing with trapped ions (full text)", url: "https://arxiv.org/pdf/0809.4368", publisher: "arXiv:0809.4368v1 (2008), preprint submitted to Physics Reports", note: "Opened 30 December 2026. Read the full text from the title page to the start of Section 3.3: affiliations (Innsbruck IQOQI and university, UC Berkeley, LBNL), the contents list, the DiVincenzo discussion, Eq. 5 for sideband Rabi frequencies, η values (0.01, 0.01, 0.08) and n̄ (3, 3, 16) for Fig. 9, three-ion mode frequencies, the 2 µm addressing beam and 3% error, the D5/2 lifetime of 1.16 s, coherence and readout figures, the three gate mechanisms with Benhelm’s 99.3(1)% and NIST’s 0.97, the 20π light-shift estimate and the heating rates in Section 3.2." },
    { title: "Experimental issues in coherent quantum-state manipulation of trapped atomic ions", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4898965", publisher: "D. J. Wineland et al., Journal of Research of NIST 103, 259 (1998)", note: "Opened 30 December 2026. Checked the definition η = k·z₀ with z₀ = (ħ/2mω_z)^(1/2), the Lamb–Dicke criterion stated in terms of the motional amplitude, and Eq. 18 for Ω_{n′,n} with the Debye–Waller factor and generalised Laguerre polynomials, used in this page’s thermal-averaging example." },
    { title: "Quantum computation with ions in thermal motion (Sørensen and Mølmer)", url: "https://arxiv.org/abs/quant-ph/9810039", publisher: "arXiv:quant-ph/9810039; Physical Review Letters, DOI 10.1103/PhysRevLett.82.1971", note: "Opened 30 December 2026. Checked the authors, versions (October 1998, January 1999), the DOI, and the abstract’s claim that interfering paths through unpopulated vibrational states remove the dependence on vibrational quantum numbers." },
    { title: "Realization of the Cirac–Zoller controlled-NOT quantum gate (Schmidt-Kaler et al.)", url: "https://www.quantumoptics.at/publications/papers/nature03_fsk.pdf", publisher: "Nature 422, 408 (2003), PDF on the Innsbruck group site", note: "Opened 30 December 2026. Read the paper: two ⁴⁰Ca⁺ ions, breathing-mode bus at 2.1 MHz, Doppler then sideband cooling to about 99% ground-state population, gate fidelity limited to about 70–80%, entangled-state fidelity 0.71(3), and the error budget listing a 5% Rabi-frequency addressing error from a 2.5 × 10⁻³ intensity suppression." },
    { title: "Experimental demonstration of a robust, high-fidelity geometric two ion-qubit phase gate (Leibfried et al.)", url: "https://tf.nist.gov/general/pdf/1862.pdf", publisher: "Nature 422, 412 (2003), PDF on a NIST server", note: "Opened 30 December 2026. Read the paper: two ⁹Be⁺ ions, fidelity 0.97 ± 0.02 as a lower bound, η = 0.19 on the 6.1 MHz stretch mode, detuning δ/2π = 26 kHz with T = 2π/δ, Raman detuning about 82 GHz, about 2.2% spontaneous emission, and the authors’ estimate of about 10⁻⁴ infidelity with better stability." },
    { title: "Scalable multi-particle entanglement of trapped ions (Häffner et al.)", url: "https://arxiv.org/abs/quant-ph/0603217", publisher: "arXiv:quant-ph/0603217; Nature, DOI 10.1038/nature04279", note: "Opened 30 December 2026. Checked the 14 authors, the DOI, and the abstract: deterministic W states of 4 to 8 ions analysed by full state tomography, and the mention of GHZ states of up to six ions made independently in Boulder." },
    { title: "Towards fault-tolerant quantum computing with trapped ions (Benhelm, Kirchmair, Roos and Blatt)", url: "https://arxiv.org/abs/0803.2798", publisher: "arXiv:0803.2798; Nature Physics, DOI 10.1038/nphys961", note: "Opened 30 December 2026. Checked the four authors, submission on 19 March 2008, the DOI, and the abstract’s 99.3(1)% fidelity for a Mølmer–Sørensen-type gate turning separable states of two calcium ions into maximally entangled ones." },
    { title: "High-fidelity preparation, gates, memory and readout of a trapped-ion quantum bit (Harty et al.)", url: "https://arxiv.org/pdf/1403.1524", publisher: "arXiv:1403.1524 (2014)", note: "Opened 30 December 2026. Read the full text: ⁴³Ca⁺ clock qubit at a field-independent point near 146 G, T₂* = 50(10) s, single-qubit gate error 1.0(3) × 10⁻⁶, combined preparation and readout error 6.8(5) × 10⁻⁴, readout by shelving to D5/2 and 397 nm fluorescence." },
    { title: "High-fidelity quantum logic gates using trapped-ion hyperfine qubits (Ballance et al.)", url: "https://arxiv.org/pdf/1512.04600.pdf", publisher: "arXiv:1512.04600; Physical Review Letters, DOI 10.1103/PhysRevLett.117.060504", note: "Opened 30 December 2026. Read the full text and supplement: two-qubit fidelity 99.9(1)%, error 1.1(7) × 10⁻³ at 100 µs and 29(2) × 10⁻³ at 3.8 µs, single-qubit 99.9934(3)%, η = 0.123 on the centre-of-mass mode, trap frequencies 1.95 and 4.5 MHz, and the Table I error budget led by photon scattering." },
    { title: "Trapped-ion quantum computing: progress and challenges (Bruzewicz, Chiaverini, McConnell and Sage)", url: "https://arxiv.org/abs/1904.04178v1", publisher: "arXiv:1904.04178 (2019), DOI 10.1063/1.5088164", note: "Opened 30 December 2026. Checked the four authors, submission on 8 April 2019, the DOI, and the abstract’s scope: ions as qubits, efforts to scale while cutting decoherence and control errors, near-term applications and design considerations." },
    { title: "Trapped-ion two-qubit gates with >99.99% fidelity without ground-state cooling (Hughes et al.)", url: "https://arxiv.org/abs/2510.17286", publisher: "arXiv:2510.17286 (preprint, 2025)", note: "Opened 30 December 2026. Checked the nine authors, submission on 20 October 2025, the abstract’s estimated gate error of 8.4(7) × 10⁻⁵, errors at or below about 5 × 10⁻⁴ up to n̄ = 9.4(3), the smooth-gate method of ramping the detuning, and that no ground-state cooling is used." },
  ],
};
