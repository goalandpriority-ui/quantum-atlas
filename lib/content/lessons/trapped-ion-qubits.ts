import type { Lesson } from "../lessonTypes";
import { p, h3, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const trappedIonQubitsLesson: Lesson = {
  slug: "trapped-ion-qubits",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Trapped-Ion Qubits",
  seoTitle: "Trapped-Ion Qubits: Paul Traps and Earnshaw’s Theorem, 171Yb+, 40Ca+, 137Ba+ and 9Be+, Hyperfine (12.642812 GHz), Optical and Zeeman Qubits, Laser Cooling, Fluorescence Readout, Cirac–Zoller and Mølmer–Sørensen Gates, QCCD Shuttling, with Worked Numbers",
  description:
    "How a single charged atom held in vacuum becomes a qubit: why static fields cannot trap a charge (Earnshaw) and how a radio-frequency Paul trap does it (Mathieu q and secular frequency computed in NumPy), ion chains and their shared motional modes, hyperfine, optical and Zeeman qubits with the 12.642812 GHz 171Yb+ clock transition, laser cooling and optical pumping, fluorescence readout with Poisson photon statistics, the Cirac–Zoller and Mølmer–Sørensen gates (the XX(π/4) matrix and a NumPy simulation of the gate with the ion motion included), all-to-all connectivity versus gate speed, the QCCD architecture of Quantinuum’s H2, reported fidelities from opened sources, and what makes ions hard to scale.",
  intro: [
    "A trapped-ion qubit is one atom with one electron removed. The missing electron gives the atom a positive charge, and electric fields then hold it in an ultra-high vacuum, 30 µm to 1 mm from the nearest electrode, according to the Bruzewicz review. Two of the ion’s internal energy levels serve as |0⟩ and |1⟩. Because every ion of a given isotope is identical, the qubits do not need to be designed or calibrated one by one in the way chip-based qubits do: nature fixes the qubit frequency. Lasers or microwaves rotate the qubit, and the shared vibration of a string of ions lets any ion in the string interact with any other.",
    "This lesson builds the picture from physics you can check with a few lines of NumPy: why a static field cannot hold a charge and an oscillating one can, the trap voltage and ion spacing, the shared motional modes, how many photons a readout needs, and the Mølmer–Sørensen entangling gate simulated together with the motion that carries it.",
    "Device numbers come only from papers, data sheets and pages opened for this lesson, and are labelled as the authors’ or companies’ reported values at the date of the source. Numbers that I chose to make an example concrete are labelled as illustrations. The comparison with other platforms has its own lesson; here the focus is on ions themselves.",
  ],
  youWillLearn: [
    "Why Earnshaw’s theorem forbids a static electric trap, and how the rotating saddle of a Paul trap gives a stable trap when the Mathieu parameter q stays below about 0.91.",
    "How to estimate trap voltage, ion spacing and the chain’s shared motional modes.",
    "How hyperfine, optical and Zeeman qubits differ, using 171Yb+ (12.642812 GHz), 40Ca+ (729 nm), 137Ba+ and 9Be+ as examples.",
    "How cooling, optical pumping and fluorescence prepare and read a qubit, with a Poisson photon-count example.",
    "How the Cirac–Zoller and Mølmer–Sørensen gates use the shared motion, why the Mølmer–Sørensen gate tolerates a warm crystal, and how XX(π/4) turns |00⟩ into a Bell state.",
    "Why ions offer all-to-all connectivity but slow gates, and what that does to circuit run time.",
    "How the QCCD architecture moves ions between zones, as in Quantinuum’s H2, and what its data sheet reports.",
    "What limits scaling: heating, crowding, optics, ion loss and transport.",
  ],
  prerequisites: [
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "entanglement", title: "Entanglement" },
  ],
  next: [
    { slug: "neutral-atom-qubits", title: "Neutral-Atom Qubits" },
    { slug: "gate-fidelity-and-benchmarking", title: "Gate Fidelity and Benchmarking" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every formula and calculated value (photon energies and temperature equivalents, Mathieu parameters, trap voltages and secular frequencies, ion spacings, normal-mode frequencies, Lamb–Dicke parameters, thermal phonon numbers, Poisson readout errors, the Mølmer–Sørensen matrix and its time evolution with the motion included, SWAP overheads, error budgets and timing estimates) was checked in NumPy 2.5.3 (QuantumAtlas calculation), using the exact SI values of h, e, c and k_B and the CODATA 2022 values of the atomic mass constant and ε0. Circuit widgets are QuantumAtlas simulations, which are noiseless. Each reference below was opened on 21 December 2026, and its note says what was checked there. Hardware figures are the authors’ or companies’ reported values at the date of the source, not rankings.",
  sections: [
    {
      id: "one-atom-one-qubit",
      heading: "One atom, one qubit",
      blocks: [
        p("Take a neutral ytterbium atom, strip one electron, and you have a Yb⁺ ion with a single electron left in its outer shell. That lone electron behaves much like the electron of hydrogen: it has a ground state and a ladder of excited states, each with a sharply defined energy. Pick two long-lived levels, call them |0⟩ and |1⟩, and the ion is a qubit. Atomic clocks use the same idea; Partner’s thesis builds a frequency standard on the ¹⁷¹Yb⁺ qubit transition."),
        p("Three properties make ions attractive. First, the qubits are identical: every ¹⁷¹Yb⁺ ion in the universe has the same level structure, so there is no fabrication spread to calibrate away. Second, the ion sits in vacuum, touching nothing, so the qubit levels can be extremely well isolated; Bruzewicz and colleagues, in their 2019 review, report hyperfine-qubit coherence of about 50 s without and up to 600 s with dynamical decoupling. Third, ions repel each other through the Coulomb force, so a line of them in a trap vibrates together, and that shared vibration can be used as a bus to entangle any pair."),
        p("The price is speed and size. Gates that use the shared motion take microseconds to hundreds of microseconds, compared with tens of nanoseconds on superconducting chips, and a single trap holds tens of ions rather than thousands."),
        h3("The common species"),
        p("Alkaline-earth ions (Be⁺, Mg⁺, Ca⁺, Sr⁺, Ba⁺) and Yb⁺ all keep a single outer electron after ionisation, which keeps the level scheme simple. The isotope matters: an odd isotope such as ¹⁷¹Yb⁺ or ⁴³Ca⁺ has a nuclear spin, which splits the ground state into hyperfine levels; an even isotope such as ⁴⁰Ca⁺ has none."),
        table(
          ["Ion", "Typical qubit", "Where it appears in the sources opened"],
          [
            ["¹⁷¹Yb⁺", "Hyperfine ground-state pair, 12.642812 GHz apart", "Quantinuum’s H2 data sheet and IonQ’s Forte page both name ¹⁷¹Yb⁺; Strohm and colleagues note its drawback of needing ultraviolet lasers"],
            ["⁴⁰Ca⁺", "Optical qubit on the 729 nm S–D transition, or a Zeeman qubit", "Strohm and colleagues use it as their running example for Doppler and sideband cooling"],
            ["⁴³Ca⁺", "Hyperfine qubit", "Several of the record single- and two-qubit gates in the Bruzewicz review’s gate table"],
            ["¹³⁷Ba⁺", "Hyperfine qubit driven with visible light", "Named by Strohm and colleagues as a visible-wavelength alternative to Yb⁺"],
            ["⁹Be⁺", "Hyperfine qubit", "The 1995 NIST logic-gate experiment, and the 99.91% Mølmer–Sørensen gate in the Bruzewicz review"],
          ],
          "Ion species discussed in this lesson. The splitting for ¹⁷¹Yb⁺ is from Partner’s thesis on a ¹⁷¹Yb⁺ frequency standard; the other entries summarise the sources named in each row."
        ),
      ],
    },
    {
      id: "paul-trap",
      heading: "Holding a charge in empty space: Earnshaw and the Paul trap",
      blocks: [
        p("The obvious way to hold a positive ion is to surround it with positive electrodes so that it is pushed back towards the centre from every side. It does not work, and the reason is a short argument from electrostatics. In the empty region where the ion sits there is no charge, so the electric potential Φ obeys Laplace’s equation. A trap needs the potential energy eΦ to have a minimum, which means Φ must curve upwards along x, along y and along z at the same point. Laplace’s equation forbids that: the three curvatures must add to zero."),
        math(
          [
            "∇²Φ = ∂²Φ/∂x² + ∂²Φ/∂y² + ∂²Φ/∂z² = 0   (no charge inside the trap region)",
            "a minimum would need all three second derivatives > 0, so their sum > 0, a contradiction",
            "example: Φ = (V0/2r0²)(x² − y²) curves up along x, down along y: a saddle",
          ],
          "Earnshaw’s theorem in one line: a static potential in free space can have saddles but no three-dimensional minimum."
        ),
        p("This is Earnshaw’s theorem, and Strohm and colleagues cite it in their 2024 end-user survey of ion hardware as the reason a purely electrostatic potential cannot hold an ion. Bruzewicz and colleagues state the same fact: ‘trapping of charged particles in three dimensions is not possible with static electric fields alone’. There are two ways round it. A Penning trap adds a strong static magnetic field; Strohm and colleagues note it is used less for computing because the ion crystal rotates. The Paul trap, which almost all ion computers use, makes the saddle oscillate."),
        h3("The rotating saddle"),
        p("Apply the saddle potential above but multiply it by cos(Ωt), where Ω is a radio frequency. For half of each cycle the ion is pushed inward along x and outward along y; for the other half the roles swap. A ball on a saddle-shaped surface that is turned fast enough stays near the middle, and the same happens here. Averaged over one radio-frequency cycle, the ion feels an effective restoring force, called the pseudopotential, and moves slowly back and forth in it at the secular frequency ω. On top of this slow motion it jiggles at Ω itself, a small motion called micromotion."),
        math(
          [
            "Φ(x, y, t) = (V0/2r0²)(x² − y²)·cos(Ωt)",
            "m·ẍ = −(e·V0/r0²)·cos(Ωt)·x",
            "with τ = Ωt/2:  d²x/dτ² + 2q·cos(2τ)·x = 0,   q = 2e·V0/(m·r0²·Ω²)",
            "for small q:  ω ≈ q·Ω/(2√2)",
            "the motion is bounded only for q below about 0.91 (with no static term)",
          ],
          "The Mathieu equation for one radial direction of a linear Paul trap. V0 is the radio-frequency amplitude, r0 the distance from the trap axis to the electrodes, m the ion’s mass."
        ),
        p("The parameter q compares the strength of the radio-frequency push with the speed of the oscillation. If q is small, the field changes direction long before the ion can be pushed far, and the averaging argument works. If q grows past about 0.908, the ion gains energy each cycle and flies out. I located that edge numerically by integrating the equation over one radio-frequency period and checking when the motion stops being periodic; q = 0.905 is stable and q = 0.91 is not. In practice traps run at q of a few tenths."),
        example(
          "What voltage gives a 3 MHz trap for ¹⁷¹Yb⁺?",
          "Strohm and colleagues quote, as a typical example, a drive frequency Ω = 2π × 27.4 MHz and a trap frequency ω ≈ 2π × 3 MHz. Take those two numbers.",
          "From ω ≈ qΩ/(2√2): q = 2√2 × 3 / 27.4 = 0.310.",
          "Mass: m ≈ 171 u = 171 × 1.66054 × 10⁻²⁷ kg = 2.84 × 10⁻²⁵ kg (using the mass number, which is within 0.1% of the true isotope mass).",
          "Choose r0 = 250 µm as an illustration (Bruzewicz and colleagues give ion–electrode distances of 30 µm to 1 mm).",
          "V0 = q·m·r0²·Ω²/(2e) = 0.310 × 2.84 × 10⁻²⁵ × (2.5 × 10⁻⁴)² × (2π × 2.74 × 10⁷)² / (2 × 1.602 × 10⁻¹⁹) ≈ 508 V.",
          "The same q with ⁴⁰Ca⁺ needs only about 119 V, because V0 scales with the mass. Both values sit inside the 10–1000 V range the Bruzewicz review gives for radio-frequency amplitudes.",
          "Check without the approximation: solving the Mathieu equation exactly (Floquet method in NumPy) at q = 0.310 gives a secular frequency of 3.06 MHz rather than 3.00 MHz. The small-q formula is about 2% low here and 5.4% low at q = 0.5 (5.12 MHz exact versus 4.84 MHz).",
        ),
        p("The Bruzewicz review notes that the secular frequency is ‘somewhat less than half’ the drive frequency, as the formula gives for q below about 0.9. In a linear trap the radio-frequency field vanishes along a whole line, the trap axis, rather than at a single point. Ions placed on that line feel no radio-frequency field and so have almost no micromotion. Static (DC) voltages on segmented end electrodes then confine the ions along the axis with a weaker, ordinary harmonic potential, so the ions settle into a string along the axis."),
        callout("Surface traps", "Many current designs, including the Honeywell cryogenic trap described by Pino and colleagues, are surface traps: all electrodes lie in one plane on a lithographed chip and the ion floats above it. The field is less ideal, but many electrode segments can be patterned, which makes moving ions between zones possible."),
      ],
    },
    {
      id: "ion-chain",
      heading: "A chain of ions and its shared motion",
      blocks: [
        p("Put two ions in the same linear trap. The axial DC potential pushes them toward the centre; their Coulomb repulsion pushes them apart. They settle where the two forces balance. With each ion a distance d/2 from the centre and an axial frequency ω_z, the balance gives a closed formula for the spacing."),
        math(
          [
            "m·ω_z²·(d/2) = e²/(4πε0·d²)",
            "d = (e²/(2πε0·m·ω_z²))^(1/3)",
            "¹⁷¹Yb⁺, ω_z = 2π × 1 MHz:  d = 3.45 µm",
            "⁴⁰Ca⁺, ω_z = 2π × 1 MHz:  d = 5.60 µm",
          ],
          "Equilibrium spacing of two ions (ε0 = 8.8541878188 × 10⁻¹² F/m from CODATA 2022). The 1 MHz axial frequency is an illustration."
        ),
        p("A few micrometres lets a focused laser beam hit one ion and not its neighbour, yet the ions stay strongly coupled: push one, and the others move."),
        h3("Normal modes: the motion all ions share"),
        p("Small oscillations of N coupled ions break up into N independent patterns along the axis, called normal modes, each with its own frequency. The lowest is the centre-of-mass mode, in which all ions swing together; its frequency equals ω_z exactly, because the Coulomb forces between the ions are internal and cancel when they move as a block. The next is the breathing or stretch mode, in which neighbours move in opposite directions. I computed the mode frequencies by finding the equilibrium positions numerically and diagonalising the matrix of second derivatives of the total energy."),
        table(
          ["Ions N", "Equilibrium positions (units of ℓ)", "Axial mode frequencies / ω_z"],
          [
            ["2", "±0.630", "1, 1.732"],
            ["3", "0, ±1.077", "1, 1.732, 2.408"],
            ["5", "0, ±0.822, ±1.743", "1, 1.732, 2.412, 3.055, 3.671"],
          ],
          "Axial normal modes of short ion chains, computed in NumPy. ℓ = (e²/(4πε0·m·ω_z²))^(1/3) is the natural length scale; for two ions the separation 2 × 0.630 ℓ = 1.26 ℓ reproduces the formula above."
        ),
        p("The first two mode frequencies, ω_z and √3·ω_z, do not depend on N, and the highest climbs as the chain grows. In the transverse (radial) direction the opposite happens: the modes bunch together just below the radial trap frequency as N grows. Strohm and colleagues list this spectral crowding among the main scaling problems, because a gate that must address one mode without disturbing its neighbours has to be slow enough to resolve them, and they note gate times that may grow as N² for radial modes."),
        h3("How light grabs the motion: the Lamb–Dicke parameter"),
        p("For the motion to act as a bus, a laser driving the qubit must also be able to give or take a quantum of motion, a phonon. The strength of that link is set by how far the ion’s zero-point wobble is compared with the wavelength of the light. If the ion’s motional ground state has spread x0 and the light has wavenumber k, the Lamb–Dicke parameter is η = k·x0."),
        math(
          [
            "x0 = √(ħ/(2m·ω)),   η = k·x0 = (2π/λ)·√(ħ/(2m·ω))",
            "⁴⁰Ca⁺, ω = 2π × 1 MHz:  x0 = 11.2 nm",
            "λ = 729 nm along the axis:  η = 0.097",
            "carrier: |0, n⟩ ↔ |1, n⟩ at Rabi frequency Ω",
            "red sideband: |0, n⟩ ↔ |1, n − 1⟩ at about η√n·Ω;  blue: |0, n⟩ ↔ |1, n + 1⟩ at about η√(n+1)·Ω",
          ],
          "The Lamb–Dicke parameter for ⁴⁰Ca⁺ on its 729 nm transition at a 1 MHz mode (illustrative trap frequency). Sideband rates are the standard small-η approximations."
        ),
        p("An η of about 0.1 means a sideband transition is roughly ten times slower than a plain qubit flip at the same laser power. That is the root of the speed gap with superconducting qubits: the entangling interaction is a weak side effect of light that mainly rotates the qubit. With two ions, the centre-of-mass mode involves twice the mass, so each ion’s coupling to it falls by √2, to about 0.069 in this example. The same √N dilution continues for longer chains."),
        callout("Why the microwave splitting alone cannot do this", "A 12.6 GHz microwave has a wavelength of 2.37 cm, about two million times the 11 nm zero-point spread computed above for ⁴⁰Ca⁺ (a ¹⁷¹Yb⁺ ion’s spread is of the same order). Its η is effectively zero, so a plain microwave cannot excite the motion. Hyperfine qubits therefore use two laser beams whose difference frequency matches the qubit (a Raman transition): the momentum kick comes from the optical photons, the frequency from their difference."),
      ],
    },
    {
      id: "qubit-encodings",
      heading: "Which two levels? Hyperfine, optical and Zeeman qubits",
      blocks: [
        p("Three kinds of level pair are used. Their spacing decides what drives them and what limits their lifetime."),
        table(
          ["Qubit type", "Splitting (Bruzewicz review)", "Driven by", "Main lifetime limit"],
          [
            ["Hyperfine", "about 1–10 GHz", "Microwaves, or two Raman laser beams", "Magnetic-field noise; almost none for clock states"],
            ["Optical", "about 100–1000 THz", "One narrow-linewidth laser", "Spontaneous decay of the upper level; laser phase noise"],
            ["Zeeman", "about 1–10 MHz (tens of MHz in the text)", "Radio frequency, or Raman beams", "First-order sensitivity to magnetic fields"],
          ],
          "Splitting ranges as given in the Bruzewicz review (its Figure 3 caption and Section I C). Strohm and colleagues give the same three orders of magnitude."
        ),
        p("A hyperfine qubit uses two ground-state levels that differ only in how the electron’s spin lines up with the nucleus’s spin. For ¹⁷¹Yb⁺, whose nucleus has spin ½, the ground state splits into an F = 0 level and an F = 1 level. Partner’s thesis on a miniature ¹⁷¹Yb⁺ frequency standard gives the separation between |F = 0, m_F = 0⟩ and |F = 1, m_F = 0⟩ as 12.642812 GHz and calls it the magnetically insensitive hyperfine clock transition. Neither level has a first-order shift with magnetic field, so slow field drifts barely move the qubit frequency. ¹⁷¹Yb⁺ hyperfine qubits are used in both Quantinuum’s H2 and IonQ’s Forte, according to their pages."),
        example(
          "What is 12.642812 GHz in other units?",
          "Energy: E = h·f = 6.62607015 × 10⁻³⁴ × 1.2642812 × 10¹⁰ = 8.38 × 10⁻²⁴ J = 52.3 µeV.",
          "Temperature equivalent: E/k_B = 8.38 × 10⁻²⁴ / 1.380649 × 10⁻²³ = 0.607 K.",
          "Wavelength: c/f = 299,792,458 / 1.2642812 × 10¹⁰ = 2.37 cm.",
          "Compare the 729 nm optical transition of ⁴⁰Ca⁺: c/λ = 411.2 THz, about 32,500 times higher.",
          "Ions need no dilution refrigerator for the qubit itself: the initial state is set by optical pumping, not by cooling below 0.6 K. Some traps are still cooled to a few kelvin; the Bruzewicz review notes this cuts motional heating by about two orders of magnitude.",
        ),
        p("An optical qubit uses the ground state and a long-lived excited state reached by a single narrow laser, such as the S to D transition at 729 nm in ⁴⁰Ca⁺. It needs only one laser beam to drive and gives a large Lamb–Dicke parameter, but the excited state decays and the laser’s own phase noise enters the qubit. The Bruzewicz review lists an optical-qubit coherence of 0.2 s in ⁴⁰Ca⁺, against 50 s (600 s with dynamical decoupling) for hyperfine qubits and 300 ms (2.1 s with decoupling) for Zeeman qubits."),
        p("A Zeeman qubit uses two magnetic sublevels of the same ground state, split by an applied magnetic field. It is easy to set up in an even isotope like ⁴⁰Ca⁺, but field noise turns straight into phase noise."),
        callout("Clock states versus other hyperfine pairs", "The m_F = 0 to m_F = 0 pair in ¹⁷¹Yb⁺ is insensitive to the field to first order; hyperfine pairs with m_F ≠ 0 shift like a Zeeman qubit. Choosing the clock pair is a main reason hyperfine coherence reaches tens of seconds."),
      ],
    },
    {
      id: "cooling-and-preparation",
      heading: "Cooling the ions and preparing |0⟩",
      blocks: [
        p("A freshly loaded ion is hot: it bounces around the trap with energies of many phonons. Two cooling stages bring it down. Doppler cooling comes first. A laser tuned slightly below a strong, fast-cycling transition is absorbed more readily by an ion moving toward the beam, because the Doppler shift brings the light closer to resonance. Each absorbed photon kicks the ion back; the re-emitted photon leaves in a random direction. On average the ion slows. Strohm and colleagues describe, for ⁴⁰Ca⁺, a 397 nm laser red-detuned by half a natural linewidth, which leaves an average of about 1 to 10 quanta of motion."),
        example(
          "What temperature does ‘about 10 phonons’ mean?",
          "A mode of frequency ω in thermal equilibrium at temperature T has mean occupation n̄ = 1/(exp(ħω/k_BT) − 1).",
          "For ω = 2π × 1 MHz (illustration): ħω/k_B = 4.80 × 10⁻⁵ K = 48 µK.",
          "At T = 0.5 mK: n̄ = 9.93. At T = 1 mK: n̄ = 20.3.",
          "For a stiffer 2 MHz mode at 0.5 mK, n̄ = 4.7. So Doppler cooling reaches the sub-millikelvin range, and the stiffer the trap, the fewer phonons remain.",
        ),
        p("Resolved-sideband cooling follows. The laser is tuned to the red sideband, which drives |0, n⟩ to |1, n − 1⟩: every flip removes one phonon. Optical pumping then returns the ion to |0⟩ without adding a phonon on average, and the cycle repeats until the mode is mostly in n = 0. Strohm and colleagues give the ⁴⁰Ca⁺ example, in which the red sideband of the 729 nm transition is used. In a chain of two species, one species can be cooled without disturbing the other’s qubit; Strohm and colleagues list beryllium, magnesium, aluminium and strontium among the partner ions used this way, and note that such sympathetic cooling can take a few milliseconds and often dominates the run time."),
        h3("Optical pumping into |0⟩"),
        p("Preparing the qubit is done by optical pumping: light drives every level except the target out of place, and spontaneous emission eventually drops the ion into the one level the light cannot touch, where it stays. For ¹⁷¹Yb⁺, Partner’s thesis describes the 369 nm S₁/₂ to P₁/₂ transition as the cycling transition used for both detection and preparation, with a repumper near 935 nm clearing the long-lived D₃/₂ level the ion occasionally falls into. The thesis notes that preparation and readout both happen during the same 369 nm pulse in its clock. The Bruzewicz review reports a combined preparation and readout fidelity of 99.93%, with preparation errors inferred at about 2 × 10⁻⁴."),
      ],
    },
    {
      id: "fluorescence-readout",
      heading: "Reading the qubit by fluorescence",
      blocks: [
        p("Measurement uses the same cycling transition. The detection laser is tuned so that one qubit state, called bright, scatters photons over and over, while the other, dark, is off resonance and scatters almost nothing. In the convention of the Bruzewicz review’s Figure 1, |1⟩ scatters and |0⟩ stays dark. A lens sends a small fraction of the photons to a detector, and the count in a fixed window decides the result. In optical qubits the same effect is called electron shelving: the ion parked in the long-lived upper level cannot scatter the detection light."),
        p("Each detected photon arrives at random, so the count in a fixed window follows a Poisson distribution: P(n) = μⁿ·e^(−μ)/n!, where μ is the mean count. A bright ion with μ_b and a dark ion with μ_d (stray light and dark counts) give two overlapping distributions, and the readout chooses a threshold: n ≥ t means bright."),
        example(
          "Choosing a threshold for 10 bright counts and 0.1 background counts",
          "Illustrative numbers: a collection rate of 50,000 counts per second from a bright ion and a 200 µs window give μ_b = 10. Background gives μ_d = 0.1.",
          "Threshold t = 1: a bright ion is misread if it gives 0 counts, P = e^(−10) = 4.5 × 10⁻⁵. A dark ion is misread if it gives 1 or more, P = 1 − e^(−0.1) = 0.095. Average error 4.8%.",
          "Threshold t = 2: bright misread P(n ≤ 1) = e^(−10)(1 + 10) = 5.0 × 10⁻⁴; dark misread P(n ≥ 2) = 1 − e^(−0.1)(1.1) = 4.7 × 10⁻³. Average 0.26%.",
          "Threshold t = 3: bright misread 2.8 × 10⁻³; dark misread 1.5 × 10⁻⁴. Average 0.15%, the best of the four.",
          "Threshold t = 4: bright misread 1.0 × 10⁻²; dark misread 3.8 × 10⁻⁶. Average 0.52%.",
          "Halving the window to 100 µs (μ_b = 5) raises the bright-ion error at t = 2 to 4.0%. More time or better collection both help, but the window cannot grow without limit (see below).",
        ),
        table(
          ["Count n", "P(n), bright ion (μ = 10)", "P(n), dark ion (μ = 0.1)"],
          [
            ["0", "4.5 × 10⁻⁵", "0.905"],
            ["1", "4.5 × 10⁻⁴", "0.0905"],
            ["2", "2.3 × 10⁻³", "4.5 × 10⁻³"],
            ["3", "7.6 × 10⁻³", "1.5 × 10⁻⁴"],
            ["4", "1.9 × 10⁻²", "3.8 × 10⁻⁶"],
            ["5", "3.8 × 10⁻²", "7.5 × 10⁻⁸"],
          ],
          "Poisson probabilities for the illustrative readout example, computed in NumPy. The two distributions cross between n = 2 and n = 3, which is why a threshold of 3 minimises the average error here."
        ),
        p("Real readout has one more error: the detection light is only slightly off resonance for the dark state, so a dark ion is occasionally pumped bright partway through the window (and a bright one can leak dark). These leaks grow with window length, so there is a best window as well as a best threshold. The Bruzewicz review reports readout above 99.99% in under 200 µs and 99.93% in 11 µs; the Strohm survey’s Table 1 lists readout times of 300–1000 µs and single-shot readout fidelity of 0.995 across systems it reviewed. Quantinuum’s H2 data sheet gives a typical combined state-preparation-and-measurement (SPAM) error of 1 × 10⁻³, and IonQ’s Forte page gives 0.5%."),
        callout("Readout disturbs neighbours", "A bright ion scatters thousands of photons, some of which a neighbour can absorb. Mid-circuit readout therefore needs a separate zone or a second species. Quantinuum’s H2 data sheet lists a typical mid-circuit measurement crosstalk of 5 × 10⁻⁶ for its zoned trap."),
      ],
    },
    {
      id: "cirac-zoller",
      heading: "The first ion gate: Cirac–Zoller",
      blocks: [
        p("In 1995 Ignacio Cirac and Peter Zoller proposed a scheme for quantum computing with cold trapped ions. As the NIST primer by Wineland and colleagues summarises it, each qubit is stored in two internal levels of an ion, the ions share a motional mode that starts in its ground state, and a two-qubit gate takes three steps: map the control qubit onto the motion (one phonon or none), flip the target conditionally on that phonon, and map the motion back onto the control. The motion acts as a one-bit wire between the two ions."),
        p("The same primer credits the first experimental version to Monroe and colleagues at NIST in 1995, using a single ⁹Be⁺ ion: a reduced controlled-NOT in which the ion’s motional state itself was the control and its internal state the target. The authors note that this one-ion version is not useful for computation, but it showed the conditional logic working. Its weakness is that any leftover phonon corrupts the mapping. The Bruzewicz review’s gate table lists Cirac–Zoller-type gates on ⁴⁰Ca⁺ with fidelities of 71% (in 600 µs) and 77% (in 400 µs), far below the gates that replaced them."),
      ],
    },
    {
      id: "molmer-sorensen",
      heading: "The Mølmer–Sørensen gate",
      blocks: [
        p("In 1998 Anders Sørensen and Klaus Mølmer proposed a gate that does not need the motion to be cold. In the words of their abstract, it uses virtual vibrational excitations: the paths through unpopulated vibrational states interfere so that the gate rate does not depend on the vibrational quantum numbers, which makes computation possible even with ions in thermal motion. It, and close relatives, are the entangling gates on most ion machines today; Strohm and colleagues list XX, MS and ZZ-type gates as native, and note that CNOT is native on none of the systems they surveyed."),
        p("Two frequencies shine on both ions, detuned by δ from the red and blue sidebands. Neither alone is resonant; together they drive |00⟩ ↔ |11⟩ and |01⟩ ↔ |10⟩, briefly borrowing and returning a phonon. In phase space, the motion is pushed around a circle whose direction depends on the qubits’ joint X value, and closes after a time 2π/δ. When it closes, the motion is back where it started, whatever it started in, and the qubits have picked up a phase proportional to the area enclosed."),
        math(
          [
            "H(t) = g·S·(a·e^(−iδt) + a†·e^(iδt)),   S = X₁ + X₂,   g = ηΩ/2",
            "U(t) = D(α(t)·S)·exp(−iΦ(t)·S²),   Φ(t) = (g²/δ)·(t − sin(δt)/δ)",
            "at t = 2πK/δ:  α = 0 (motion returns) and Φ = 2πK·g²/δ²",
            "S² = 2 + 2·X₁X₂, so U ∝ exp(−i·2Φ·X₁X₂);  2Φ = π/4 needs δ = 2ηΩ√K",
            "gate time τ = 2πK/δ = π√K/(ηΩ)",
          ],
          "The Mølmer–Sørensen gate for one motional mode, with ħ = 1. D is a displacement of the motion; K is the number of loops in phase space. Up to the sign convention of δ."
        ),
        math(
          [
            "XX(χ) = exp(−iχ·X⊗X) = cos χ·I − i sin χ·X⊗X",
            "XX(π/4) = (1/√2) ×",
            "[ 1   0   0  −i ]",
            "[ 0   1  −i   0 ]",
            "[ 0  −i   1   0 ]",
            "[ −i  0   0   1 ]",
            "XX(π/4)|00⟩ = (|00⟩ − i|11⟩)/√2",
          ],
          "The ideal Mølmer–Sørensen gate at χ = π/4. Applied to |00⟩ it gives a maximally entangled state (concurrence 1, checked in NumPy)."
        ),
        example(
          "A 20 µs gate, simulated with the motion included",
          "Illustrative numbers: η = 0.1, carrier Rabi frequency Ω = 2π × 250 kHz, one loop (K = 1).",
          "Detuning δ = 2ηΩ = 2π × 50 kHz; gate time τ = 1/(50 kHz) = 20 µs. This sits inside the 15–900 µs range of two-qubit gate times in the Strohm survey’s Table 1, and near the 30 µs ⁹Be⁺ gate in the Bruzewicz review.",
          "I simulated the time-dependent Hamiltonian above in NumPy, with the two qubits and a motional mode truncated at 30 phonons, starting from |00⟩ and a motional state with n = 0, 1 or 3 phonons.",
          "In every case the qubits end in the Bell state with fidelity above 0.99999999, and for a thermal motional state with n̄ = 1 the fidelity is 0.99999998. The gate really does not care how warm the mode is, as Sørensen and Mølmer’s abstract states.",
          "Halfway through (t = 10 µs) the qubits are entangled with the motion: the two-qubit state has purity 0.56 and overlaps the target Bell state with probability only 0.18. Stopping early is not a weaker gate; it is a mess.",
          "Running the gate 2% too long gives a fidelity of 0.998, because the loop does not quite close. Timing and detuning errors of this kind, along with heating during the gate, are what limit real Mølmer–Sørensen gates.",
          "With the opposite sign of δ the simulation gives (|00⟩ + i|11⟩)/√2 instead; both are maximally entangled and differ only by a single-qubit phase.",
        ),
        p("The widget cannot include the motion, but it can build XX(π/4) exactly from simulator gates. Since H·X·H = Z, conjugating by Hadamards turns exp(−iχ·X⊗X) into exp(−iχ·Z⊗Z), and CX·(I ⊗ RZ(2χ))·CX is exp(−iχ·Z⊗Z). I checked in NumPy that the five columns below equal XX(π/4) with no leftover phase."),
        circuit({
          title: "XX(π/4), the ideal Mølmer–Sørensen gate, built from H, CX and RZ",
          n: 2,
          cols: [[g.H(0), g.H(1)], [g.CX(0, 1)], [g.RZ(1, Math.PI / 2)], [g.CX(0, 1)], [g.H(0), g.H(1)]],
          shots: 1024,
          predict: "The circuit is H on both qubits, then exp(−i(π/4)Z⊗Z) written as CX, RZ(π/2), CX, then H on both again. Starting from |00⟩, which outcomes appear and how often? Results show q0 as the rightmost bit.",
          explain: "Only 00 and 11, each with probability 0.5: the state is (|00⟩ − i|11⟩)/√2. The −i phase on |11⟩ is invisible in these counts; it is what distinguishes this Bell state from the H-plus-CNOT one. On ion hardware the whole block is a single laser pulse sequence. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Two Mølmer–Sørensen gates in a row",
          n: 2,
          cols: [[g.H(0), g.H(1)], [g.CX(0, 1)], [g.RZ(1, Math.PI / 2)], [g.CX(0, 1)], [g.H(0), g.H(1)], [g.H(0), g.H(1)], [g.CX(0, 1)], [g.RZ(1, Math.PI / 2)], [g.CX(0, 1)], [g.H(0), g.H(1)]],
          shots: 1024,
          predict: "XX(π/4) twice is XX(π/2) = −i·X⊗X. What does that do to |00⟩?",
          explain: "Every shot reads 11 (probability 1, checked in NumPy). Doubling the enclosed phase-space area flips both qubits. Calibrating the gate angle by repeating it many times and watching the population drift is a standard way to catch small over- or under-rotations. QuantumAtlas simulation.",
        }),
        p("A CNOT is made from one XX(π/4) plus single-qubit rotations. One version I verified in NumPy, with the control on q0: apply RY(−π/2) to the control, then RX(−π/2) to the control and RX(π/2) to the target, then XX(π/4), then RY(π/2) to the control. The product equals CNOT up to a global phase of e^(−iπ/4)."),
      ],
    },
    {
      id: "connectivity-speed-performance",
      heading: "All-to-all connectivity, slow clocks and reported numbers",
      blocks: [
        p("Because every ion shares the same modes, beams aimed at any two ions can entangle them directly. IonQ’s Forte page describes its 36-qubit machine as a single-core processor; in a chain of 30 ions that would be 30 × 29/2 = 435 directly connectable pairs. On a chip where only neighbours interact, distant qubits must first be brought together with SWAP gates, each costing three CNOTs."),
        example(
          "What all-to-all connectivity saves",
          "Twenty qubits in a line; a CNOT is needed between the two ends.",
          "With nearest-neighbour coupling, 18 SWAPs bring them together: 54 extra CNOTs.",
          "At 99.9% per two-qubit gate those extra gates alone succeed with probability 0.999⁵⁴ = 0.947; at 99% it is 0.99⁵⁴ = 0.581.",
          "In an ion chain the gate is applied directly, so the 54 gates and their errors never happen.",
        ),
        p("The cost is time. The Strohm survey’s Table 1 gives single-qubit gate times of 1–110 µs and two-qubit gate times of 15–900 µs, and cites a circuit-time budget in which gates took 1% of the run, ion transport 58% and cooling 41%. The Bruzewicz review notes that the fastest high-fidelity two-qubit gate it found took 1.6 µs, and that sub-microsecond gates had not exceeded 76% fidelity. What ions lose in speed they partly win back in coherence: the review puts the ratio of coherence time to gate time at about 10⁶, and 50 s divided by a 30 µs gate is 1.7 × 10⁶."),
        example(
          "How long does a circuit take on an ion machine?",
          "Illustration: 100 layers of two-qubit gates at 200 µs per layer give 20 ms of gate time.",
          "If, as in the budget Strohm and colleagues cite, gates are 1% of the total, one shot takes about 2 s.",
          "A thousand shots then take about 33 minutes. The same circuit on a chip with 100 ns gates would spend 10 µs per shot on gates. Ions trade wall-clock time for fewer, cleaner gates.",
        ),
        table(
          ["Source (date)", "Reported value", "Kind of claim"],
          [
            ["Quantinuum H2 data sheet (v4.00, Sept 2025)", "56 qubits, ¹⁷¹Yb⁺; typical errors: 1-qubit 3 × 10⁻⁵, 2-qubit 1 × 10⁻³, SPAM 1 × 10⁻³, memory 2 × 10⁻⁴ per qubit per layer", "Company specification"],
            ["DeCross and colleagues, arXiv 2406.02501 (2024)", "H2 upgraded to 56 qubits with arbitrary connectivity, two-qubit fidelity about 99.84%", "Authors’ reported value (abstract)"],
            ["IonQ Forte page (2026)", "36 qubits, ¹⁷¹Yb⁺; 1-qubit error 0.02%, 2-qubit error 0.4%, SPAM 0.5%", "Company specification"],
            ["Bruzewicz and colleagues (2019)", "MS gate 99.91% in 30 µs (⁹Be⁺); microwave 1-qubit gate 99.9999% in 12 µs (⁴³Ca⁺)", "Review of published experiments"],
          ],
          "Reported trapped-ion figures from the sources opened for this lesson. Snapshots at the date of each source, measured by different methods; not a ranking."
        ),
        diagram("fidelity-budget", "The chance that a circuit runs with no error falls as fidelity^n with the number of gates n, shown for 99%, 99.9% and 99.99% fidelity; the halfway points are about 69, 693 and 6,931 gates."),
        example(
          "An error budget with the H2 typical numbers",
          "Illustrative circuit on 56 qubits: 100 two-qubit gates, 200 single-qubit gates, 56 measurements and 20 layers, assuming independent errors.",
          "Two-qubit gates: 0.999¹⁰⁰ = 0.905. Single-qubit: (1 − 3 × 10⁻⁵)²⁰⁰ = 0.994. Measurement: 0.999⁵⁶ = 0.946. Memory: (1 − 2 × 10⁻⁴)^(56 × 20) = 0.799.",
          "Product: 0.68. Idle qubits waiting while others are moved and gated cost more here than the gates themselves, which is why the data sheet reports memory error at all.",
        ),
      ],
    },
    {
      id: "qccd-and-scaling",
      heading: "Moving ions: the QCCD architecture, and what makes scaling hard",
      blocks: [
        p("A single long chain does not scale well: modes crowd, gates slow and one stray collision disturbs everything. The quantum charge-coupled device (QCCD) idea keeps each crystal small and moves ions instead. A surface trap is divided into zones for gates, storage and readout, and changing the voltages on many small DC electrodes slides ions from zone to zone, splits pairs apart and merges them. Pino and colleagues reported integrating these pieces into a programmable computer on a Honeywell cryogenic surface trap, tested with a teleported CNOT using mid-circuit measurement and a quantum volume of 64. Quantinuum’s H2 data sheet describes the current version: four gate zones in a trap made of two connected linear sections, ions moved individually or in pairs, up to four two-qubit operations in parallel, and any pair able to interact after rearrangement."),
        p("Strohm and colleagues cite about 10 µs to move an ion 200 µm, an average speed of 20 m/s. The Bruzewicz review notes that ions heat during transport, most of all when chains are split and merged, so re-cooling, often sympathetically with a second species, follows. That is why transport and cooling dominate the time budget quoted above."),
        table(
          ["Challenge", "What the sources say", "Directions being pursued"],
          [
            ["Motional heating", "Anomalous heating grows roughly as d⁻⁴ with ion–electrode distance d (Bruzewicz); halving d raises it 16-fold while raising trap frequency only √2-fold. Cooling electrodes to about 4 K cut it by about two orders of magnitude", "Cryogenic electrodes (Bruzewicz)"],
            ["Spectral crowding", "Radial modes bunch up; gate times may grow as N² (Strohm)", "Small crystals plus shuttling; optical tweezers that localise modes (Strohm)"],
            ["Optics and addressing", "Bulk optics and individual beams become impractical at scale (Bruzewicz, Strohm)", "Fixed laser zones that ions are moved into, as in the H2 data sheet’s QCCD layout"],
            ["Ion loss", "In arrays of tens of thousands of ions, about one loss every few seconds expected (Bruzewicz)", "Reloading and re-sorting ions between zones (part of the ‘sorting’ problem Strohm and colleagues describe)"],
            ["Size of one module", "Single-trap registers of tens of ions", "Photonic links between traps (Strohm, Section 3.2.4)"],
          ],
          "Scaling challenges for trapped ions as described in the two reviews opened for this lesson."
        ),
        callout("What has not been shown yet", "None of the sources opened here reports a trapped-ion machine with thousands of qubits, and photonic links between separate traps remain a research topic. Strohm and colleagues quote an estimate that factoring a 2048-bit number would take about 110 days with about 2 × 10⁹ ions and a 235 µs error-correction cycle; that is a projection, not a plan anyone has built."),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        check(
          ["Why can no arrangement of static charges hold an ion at a stable point in empty space?", "In charge-free space Φ obeys ∇²Φ = 0, so the three second derivatives sum to zero. A minimum needs all three positive, which is impossible; at best the potential is a saddle (Earnshaw’s theorem)."],
          ["A linear trap runs at Ω = 2π × 20 MHz and should give a radial secular frequency of 2 MHz. Estimate q.", "q ≈ 2√2·ω/Ω = 2√2 × 2/20 = 0.283, well inside the stable range below about 0.91."],
          ["Two ⁴⁰Ca⁺ ions sit 5.60 µm apart at ω_z = 2π × 1 MHz. What is the spacing at 2π × 2 MHz?", "d scales as ω_z^(−2/3), so d = 5.60 × 2^(−2/3) = 5.60 × 0.630 = 3.53 µm."],
          ["What are the two lowest axial mode frequencies of a 4-ion chain with ω_z = 2π × 1.5 MHz?", "The centre-of-mass mode is at ω_z = 1.5 MHz and the stretch mode at √3·ω_z = 2.60 MHz, independent of the number of ions."],
          ["Convert the 12.642812 GHz ¹⁷¹Yb⁺ clock transition into a temperature, and say why ions do not need cooling below it to start in |0⟩.", "h·f/k_B = 0.607 K. The qubit is prepared by optical pumping, which puts the ion in |0⟩ whatever its temperature, so no thermal equilibrium below 0.6 K is needed."],
          ["A readout gives μ_b = 8 bright counts and μ_d = 0.05 background counts. With threshold n ≥ 2, find both error probabilities.", "Bright misread: e^(−8)(1 + 8) = 3.0 × 10⁻³. Dark misread: 1 − e^(−0.05)(1.05) = 1.2 × 10⁻³. Average 2.1 × 10⁻³."],
          ["Compute η for ⁴⁰Ca⁺ on 729 nm light at a 4 MHz mode, starting from η = 0.097 at 1 MHz.", "η ∝ ω^(−1/2), so η = 0.097/2 = 0.048. Sideband transitions get slower relative to the carrier as the trap gets stiffer."],
          ["Write XX(π/4)|01⟩.", "From the matrix, the |01⟩ column is (0, 1, −i, 0)/√2, so the result is (|01⟩ − i|10⟩)/√2, also maximally entangled."],
          ["For a Mølmer–Sørensen gate with η = 0.08, Ω = 2π × 200 kHz and K = 1, find δ and the gate time.", "δ = 2ηΩ = 2π × 32 kHz, and τ = 2π/δ = 1/(32 kHz) = 31.3 µs. With K = 2 loops, δ = 2π × 45.3 kHz and τ = 2 × 22.1 µs = 44.2 µs."],
          ["A circuit needs 60 extra CNOTs on a nearest-neighbour chip at 99.5% each. What success probability do they cost, and what does an ion chain pay instead?", "0.995⁶⁰ = 0.740, a 26% loss before any useful gate. An ion chain applies the gate directly, paying time (tens to hundreds of µs per gate) rather than extra gates."],
          ["With H2’s typical memory error of 2 × 10⁻⁴ per qubit per layer, what fraction of runs survive memory errors for 40 qubits over 50 layers?", "(1 − 2 × 10⁻⁴)^2000 = 0.670, about two runs in three."],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Trapped-Ion Quantum Computing: Progress and Challenges",
      url: "https://arxiv.org/pdf/1904.04178v1",
      publisher: "arXiv (Bruzewicz, Chiaverini, McConnell and Sage), full text, DOI 10.1063/1.5088164",
      note: "Opened 21 December 2026. Read the full text for: static electric fields alone cannot trap in three dimensions; RF amplitudes of 10–1000 V at 10–100 MHz and ion–electrode distances of 30 µm to 1 mm; secular frequency somewhat less than half the drive frequency, micromotion and the RF null line of linear traps; qubit splittings (hyperfine 1–10 GHz, Zeeman 1–10 MHz in the Figure 3 caption, optical 100–1000 THz); coherence of 50 s and 600 s (hyperfine), 0.2 s (optical ⁴⁰Ca⁺), 300 ms and 2.1 s (Zeeman); the coherence-to-gate-time ratio of about 10⁶; readout above 99.99% in under 200 µs and 99.93% in 11 µs; combined preparation and readout of 99.93% with about 2 × 10⁻⁴ preparation error; |1⟩ bright and |0⟩ dark in Figure 1; gate-table entries (MS 99.91% in 30 µs on ⁹Be⁺, 1.6 µs fastest high-fidelity gate, sub-microsecond gates up to 76%, Cirac–Zoller-type gates at 71% in 600 µs and 77% in 400 µs, microwave single-qubit gate 99.9999% in 12 µs); heating scaling as d⁻⁴, about two orders lower with electrodes near 4 K; ion loss of about one every few seconds in arrays of tens of thousands; transport heating worst during splitting and merging.",
    },
    {
      title: "Ion-Based Quantum Computing Hardware: Performance and End-User Perspective",
      url: "https://arxiv.org/pdf/2405.11450",
      publisher: "arXiv (Strohm, Wintersperger, Dommert, Basilewitsch, Reuber, Hoursanov, Ehmer, Vodola and Luber), full text, 2024",
      note: "Opened 21 December 2026. Read the full text for: Earnshaw’s theorem as the reason for RF trapping and the rotating crystal in Penning traps; the example Ω ≈ 2π × 27.4 MHz and ω ≈ 2π × 3 MHz; Zeeman, hyperfine and optical qubit scales; ⁴⁰Ca⁺, ¹⁷¹Yb⁺ (ultraviolet drawback) and ¹³⁷Ba⁺ (visible alternative); Doppler cooling of ⁴⁰Ca⁺ at 397 nm leaving about 1–10 quanta and sideband cooling on 729 nm; Be, Mg, Al and Sr as sympathetic-cooling partners taking a few milliseconds; Table 1 (1-qubit gates 1–110 µs, 2-qubit gates 15–900 µs, readout 300–1000 µs, single-shot readout 0.995); native gates (XX/MS, ZZ; CNOT native on none); about 10 µs per 200 µm of transport; the cited 1% gates, 58% transport, 41% cooling time budget; spectral crowding with gate times growing as N² for radial modes and the other scaling challenges and remedies (Sections 3.1–3.2); the 110-day, 2 × 10⁹-ion, 235 µs-cycle factoring estimate.",
    },
    {
      title: "Quantum computation with ions in thermal motion",
      url: "https://arxiv.org/abs/quant-ph/9810039",
      publisher: "arXiv (Sørensen and Mølmer), abstract page; Phys. Rev. Lett. 82, 1971 (1999)",
      note: "Opened 21 December 2026. Checked the abstract only: gates using virtual vibrational excitations, interference of paths through unpopulated vibrational states so that gate rates do not depend on vibrational quantum numbers, and feasibility with ions in thermal motion.",
    },
    {
      title: "Experimental Primer on the Trapped Ion Quantum Computer",
      url: "https://tf.nist.gov/general/pdf/1399.pdf",
      publisher: "NIST (Wineland, Monroe, Itano, King, Leibfried, Meekhof, Myatt and Wood); Fortschritte der Physik 46, 363 (1998)",
      note: "Opened 21 December 2026. Checked the description of the 1995 Cirac–Zoller scheme (qubits in two internal levels, coupling through shared motion, three-step gate mapping the control onto the motion and back) and the attribution of the first demonstration to Monroe and colleagues in 1995 with a single ⁹Be⁺ ion, a reduced CNOT with the motion as control, described as not useful for computation.",
    },
    {
      title: "Demonstration of the trapped-ion quantum-CCD computer architecture",
      url: "https://arxiv.org/abs/2003.01293",
      publisher: "arXiv (Pino, Dreiling, Figgatt and colleagues, Honeywell), abstract page, DOI 10.1038/s41586-021-03318-4",
      note: "Opened 21 December 2026. Checked the abstract only: the QCCD components integrated into a programmable computer on a Honeywell cryogenic surface trap, small ion crystals kept for low error with ions moved to connect qubits, a teleported CNOT using mid-circuit measurement, and quantum volume 64.",
    },
    {
      title: "The computational power of random quantum circuits in arbitrary geometries",
      url: "https://arxiv.org/abs/2406.02501",
      publisher: "arXiv (DeCross, Haghshenas, Liu and colleagues, Quantinuum), abstract page; Phys. Rev. X, DOI 10.1103/PhysRevX.15.021052",
      note: "Opened 21 December 2026. Checked the abstract only: upgrades to Quantinuum’s H2 allowing up to 56 qubits with arbitrary connectivity and a two-qubit gate fidelity of about 99.84%, and the claim that QCCD can scale to larger devices.",
    },
    {
      title: "Quantinuum H2 Product Data Sheet",
      url: "https://docs.quantinuum.com/systems/data_sheets/Quantinuum%20H2%20Product%20Data%20Sheet.pdf",
      publisher: "Quantinuum documentation (Version 4.00, 17 September 2025)",
      note: "Opened 21 December 2026. Checked: 56 qubits of ¹⁷¹Yb⁺ hyperfine states; all-to-all connectivity by rearranging ions; 4 parallel two-qubit operations; typical (max) errors of 3 × 10⁻⁵ (2 × 10⁻⁴) single-qubit, 1 × 10⁻³ (2 × 10⁻³) two-qubit, 1 × 10⁻³ (5 × 10⁻³) SPAM, 2 × 10⁻⁴ memory per qubit for a depth-1 circuit, 5 × 10⁻⁶ mid-circuit measurement crosstalk; QCCD trap with 4 gate zones in two connected linear sections, ions moved individually or in pairs. No gate or transport times are listed.",
    },
    {
      title: "Development and Characterization of a 171Yb+ Miniature Ion Trap Frequency Standard",
      url: "https://arxiv.org/pdf/1208.5622",
      publisher: "arXiv (Heather L. Partner, doctoral thesis), full text, 2012",
      note: "Opened 21 December 2026. Checked the 12.642812 GHz separation between |F = 0, m_F = 0⟩ and |F = 1, m_F = 0⟩ described as the magnetically insensitive clock transition (Section 4.1), the 369 nm S₁/₂–P₁/₂ cycling transition used for detection and preparation, the 935 nm repumper for the D₃/₂ level, and preparation and readout occurring during the same 369 nm pulse.",
    },
    {
      title: "Fundamental Physical Constants, Complete Listing (2022 CODATA adjustment)",
      url: "https://physics.nist.gov/cuu/Constants/Table/allascii.txt",
      publisher: "NIST Reference on Constants, Units and Uncertainty",
      note: "Opened 21 December 2026. Checked the atomic mass constant 1.66053906892 × 10⁻²⁷ kg and the vacuum electric permittivity 8.8541878188 × 10⁻¹² F/m, and that h, e, k_B and c are exact.",
    },
    {
      title: "IonQ Forte",
      url: "https://ionq.com/quantum-systems/forte",
      publisher: "IonQ (company product page)",
      note: "Opened 21 December 2026. Checked IonQ’s stated figures: 36 qubits of Yb-171⁺ in its largest single-core processor, 1-qubit gate error 0.02% (Clifford randomised benchmarking), 2-qubit gate error 0.4% (direct randomised benchmarking), SPAM error 0.5%, and coherence listed as ‘10–100s, ~1s’.",
    },
  ],
};
