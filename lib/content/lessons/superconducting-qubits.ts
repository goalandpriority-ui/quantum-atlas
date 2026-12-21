import type { Lesson } from "../lessonTypes";
import { p, h3, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const superconductingQubitsLesson: Lesson = {
  slug: "superconducting-qubits",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Superconducting Qubits",
  seoTitle: "Superconducting Qubits: Cooper Pairs, the Josephson Junction (Φ0 = h/2e), Nonlinear LC Circuits, Charge, Flux, Phase and Fluxonium Qubits, Circuit QED, CZ and Cross-Resonance Gates, Fabrication and Noise, with Worked Numbers",
  description:
    "How a cooled metal circuit becomes a qubit: Cooper pairs and the flux quantum Φ0 = h/2e = 2.068 × 10⁻¹⁵ Wb, the Josephson relations and the junction as a nonlinear inductor, why an LC oscillator alone cannot be a qubit while a junction circuit can (spectrum computed in NumPy), the charge, flux, phase and fluxonium families, circuit QED and dispersive readout, cross-resonance and tunable-coupler CZ gates on IBM and Google hardware, Al/AlOx/Al junction fabrication and wiring, the TLS, quasiparticle and crosstalk limits, and how many gates fit in a reported T1.",
  intro: [
    "A superconducting qubit is a piece of electrical engineering: a circuit of capacitors, inductors and wires on a silicon or sapphire chip, made with the same kind of lithography used for ordinary chips. What makes it quantum is temperature and one special component. Cooled to a few hundredths of a kelvin, the metal superconducts, the circuit loses almost no energy, and the current and voltage across it take only discrete energy values, like the levels of an atom. The special component, the Josephson junction, makes those levels unevenly spaced, so that two of them can be addressed on their own and used as |0⟩ and |1⟩.",
    "This lesson builds that picture step by step with numbers you can check. It computes the flux quantum from h and e, turns a junction’s critical current into an energy and an inductance, finds the frequency of an LC resonator from its L and C, and diagonalises the junction circuit’s Hamiltonian in NumPy to show the unequal spacing appear. It then walks through the families of superconducting qubits, how a qubit talks to a microwave resonator (circuit QED), how two qubits are made to interact, how junctions are fabricated, and what currently limits coherence.",
    "Device numbers come only from papers and documentation pages opened for this lesson, and are labelled as the authors’ or company’s reported values at the date of the source. The transmon, today’s dominant design, gets its own lesson next; readout, cryogenics, decoherence and benchmarking also have their own Level 4 lessons, so here they appear only as far as they explain how a superconducting qubit works.",
  ],
  youWillLearn: [
    "What Cooper pairs are, why a superconductor can be described by one shared phase, and how that gives the flux quantum Φ0 = h/2e ≈ 2.068 × 10⁻¹⁵ Wb.",
    "The two Josephson relations, I = Ic·sin φ and V = (Φ0/2π)·dφ/dt, and how they make a junction act as a nonlinear inductor with energy E_J = Ic·Φ0/2π.",
    "Why an LC resonator with ω = 1/√(LC) has evenly spaced levels and cannot be a qubit, and how the junction’s cosine potential produces an anharmonicity of a few hundred MHz.",
    "How charge, flux, phase, transmon and fluxonium qubits differ, and why the ratio E_J/E_C controls sensitivity to charge noise.",
    "How circuit QED couples a qubit to a resonator, and how the dispersive shift χ = g²/Δ lets the resonator read the qubit.",
    "How two-qubit gates work: cross-resonance on fixed-frequency qubits and CZ gates with tunable couplers, as described in IBM and Google sources.",
    "How Al/AlOx/Al junctions are made, why a few percent spread in critical current becomes about 100 MHz of frequency spread, and why the wiring needs heavy attenuation.",
    "What limits coherence today (two-level-system defects, quasiparticles, crosstalk) and how to turn reported T1, T2 and gate times into a gate budget.",
  ],
  prerequisites: [
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "what-is-a-qubit", title: "What Is a Qubit?" },
  ],
  next: [
    { slug: "the-transmon-qubit", title: "The Transmon Qubit" },
    { slug: "cryogenics-and-dilution-refrigerators", title: "Cryogenics and Dilution Refrigerators" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every formula and calculated value (the flux quantum, Josephson energies and inductances, LC frequencies, energy and temperature conversions, the charge-basis spectra, dispersive shifts, Purcell rates, frequency spreads, gate budgets and circuit probabilities) was checked in NumPy 2.5.3 (QuantumAtlas calculation), using the exact SI values of h, e and k_B. Circuit widgets are QuantumAtlas simulations, which are noiseless. Each reference below was opened on 21 December 2026, and its note says what was checked there. Hardware figures are the authors’ or companies’ reported values at the date of the source, not rankings.",
  sections: [
    {
      id: "a-circuit-as-an-atom",
      heading: "An electrical circuit that behaves like an atom",
      blocks: [
        p("An atom makes a natural qubit because its electron can sit only in certain energy levels, and light of the right frequency moves it between two of them. A superconducting qubit copies this behaviour with a circuit. The circuit as a whole has a ladder of allowed energies; microwave pulses at the frequency of the lowest step move it between the bottom two rungs; the rest of the ladder is avoided. The difference from an atom is that the ladder is designed. Change the size of a capacitor or a junction on the drawing, and the qubit frequency changes on the chip."),
        p("That a circuit containing billions of electrons can behave this way was not obvious. The 2025 Nobel Prize in Physics went to John Clarke, Michel Devoret and John Martinis for showing it. According to the Nobel Prize’s popular information page, their experiments in 1984 and 1985 at the University of California, Berkeley used a Josephson junction (two superconductors separated by a thin insulating layer) on a chip about a centimetre across. A weak current was fed in; the circuit sat in a state with zero voltage and then escaped from it by quantum tunnelling, which showed up as a voltage appearing. Shining microwaves of certain frequencies on it shortened the time before escape, because the circuit absorbed energy only in fixed steps. The page notes that Martinis later used the lowest level and the first step up as the 0 and 1 of a qubit."),
        p("Two practical facts follow from treating a circuit as an artificial atom. First, its level spacing sits in the microwave range, a few gigahertz, so the qubit is controlled with the same kind of signal generators and coaxial cables used in radar and mobile phones. Second, a few gigahertz corresponds to a very small energy, so the circuit must be colder than that energy, which is why superconducting processors live in dilution refrigerators."),
        example(
          "How much energy is one 5 GHz photon?",
          "A transition at frequency f absorbs or emits energy E = h·f. With h = 6.62607015 × 10⁻³⁴ J·s (exact in the SI) and f = 5 × 10⁹ Hz: E = 3.313 × 10⁻²⁴ J.",
          "In electron-volts, divide by e = 1.602176634 × 10⁻¹⁹ C: E = 2.068 × 10⁻⁵ eV = 20.68 µeV. A visible photon carries about 2 eV, roughly 100,000 times more.",
          "As a temperature, divide by k_B = 1.380649 × 10⁻²³ J/K: E/k_B = 0.240 K, or 240 mK.",
          "So the environment must be far colder than 240 mK for the qubit not to be excited by heat. QuantumAtlas calculation.",
        ),
        table(
          ["Temperature", "hf/(k_B·T) for 5 GHz", "Ratio P(1)/P(0) = e^(−hf/k_BT)", "What it means"],
          [
            ["300 K (room)", "0.0008", "0.9992", "Levels equally populated: no qubit"],
            ["4 K (liquid helium)", "0.060", "0.942", "Still almost equally populated"],
            ["100 mK", "2.40", "0.091", "About 8% of the time excited"],
            ["20 mK", "12.0", "6.2 × 10⁻⁶", "Ground state almost certain"],
            ["10 mK", "24.0", "3.8 × 10⁻¹¹", "Thermal excitation negligible"],
          ],
          "Boltzmann ratio for a 5 GHz two-level system at several temperatures, ignoring every other heat source. QuantumAtlas calculation. Krantz and colleagues give 20 mK as a typical operating temperature for qubits designed near 5 GHz; the Quantum Hardware lesson plots the same thermal curve."
        ),
        callout("Why not use a higher frequency?", "A qubit at 50 GHz would tolerate ten times more heat, but microwave electronics, cables and amplifiers at that frequency are harder to build and lossier, and the junction parameters needed are less convenient. Krantz and colleagues state that typical qubits are designed near 5 GHz and operated near 20 mK; the frequency is a compromise between thermal noise and practical engineering, not a law of nature."),
      ],
    },
    {
      id: "superconductivity",
      heading: "Superconductivity and Cooper pairs, for a programmer",
      blocks: [
        p("In a normal metal, current is carried by many electrons that bump into vibrating atoms and impurities, which turns electrical energy into heat. That loss is exactly what a qubit cannot afford: every bit of energy lost to the environment is information about the qubit leaking out. Some metals, aluminium and niobium among them, lose all electrical resistance when cooled below a critical temperature. The electrons near the top of the energy distribution pair up into Cooper pairs, bound pairs of electrons with total charge 2e, and the pairs all fall into one shared quantum state."),
        p("For a programmer, the useful model is this: a superconductor is like a single variable holding one complex number, ψ = √n·e^(iθ), shared by every Cooper pair in the piece of metal. The magnitude tells you how many pairs there are per unit volume; the phase θ is the interesting part. Inside a single piece of superconductor the phase is fixed up to slow variations. Between two separate pieces it can differ, and that phase difference becomes the variable that describes the whole circuit. A circuit with billions of electrons is described by one or two numbers like this, which is why it can behave quantum mechanically at all."),
        p("Pairing also opens an energy gap. Breaking a Cooper pair into two independent electrons costs a finite energy, so at low temperature and low frequency the pairs cannot be scattered and the current flows without loss. Broken pairs do exist in real devices, and those leftover excitations, called quasiparticles, are one of the loss mechanisms discussed later."),
        h3("The flux quantum"),
        p("Because the phase must take a single value at every point, going once around a closed superconducting loop must change it by a whole multiple of 2π. Magnetic flux through the loop shifts the phase, and the consequence is that the flux trapped in a superconducting ring comes in whole units of the flux quantum Φ0 = h/2e. The factor 2e, rather than e, is the fingerprint of Cooper pairs. Krantz and colleagues define Φ0 = h/(2e) as the superconducting magnetic flux quantum, and it appears in every formula below."),
        math([
          "Φ0 = h/(2e) = 6.62607015 × 10⁻³⁴ J·s / (2 × 1.602176634 × 10⁻¹⁹ C)",
          "Φ0 = 2.0678 × 10⁻¹⁵ Wb",
          "Φ0/2π = ħ/(2e) = 3.2911 × 10⁻¹⁶ Wb",
        ], "Because h and e are exact in the 2019 SI, Φ0 is exact too. QuantumAtlas calculation."),
        example(
          "Computing Φ0 and getting a feel for its size",
          "Φ0 = h/(2e) = 6.62607015 × 10⁻³⁴ / 3.204353268 × 10⁻¹⁹ = 2.0678 × 10⁻¹⁵ weber (a weber is a tesla times a square metre).",
          "A square loop 10 µm on a side has area 10⁻¹⁰ m². One flux quantum through it corresponds to a field of 2.07 × 10⁻¹⁵ / 10⁻¹⁰ = 2.07 × 10⁻⁵ T, about 20 µT.",
          "The Earth’s field is a few tens of µT, so a stray field of everyday size already threads about one flux quantum through a loop this small. That is why flux-sensitive qubits need magnetic shielding and why stray flux shows up as noise.",
          "QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "josephson-junction",
      heading: "The Josephson junction: a lossless nonlinear inductor",
      blocks: [
        p("A Josephson junction is two superconducting electrodes separated by an insulating barrier about a nanometre thick. Cooper pairs tunnel through the barrier without breaking, so a current can flow with no voltage across the junction. The state of the junction is described by φ, the difference between the superconducting phases on the two sides. Two relations, both written this way in the guide by Krantz and colleagues, tie φ to the current I through the junction and the voltage V across it."),
        math([
          "I = Ic·sin φ",
          "V = (ħ/2e)·dφ/dt = (Φ0/2π)·dφ/dt",
        ], "The Josephson relations. Ic is the critical current, the largest current the junction carries without a voltage."),
        p("The first relation says the current is a sine of the phase, not proportional to it. The second says a voltage makes the phase wind forward in time. Put together, they make the junction behave like an inductor. For an ordinary inductor V = L·dI/dt. Differentiating the first relation gives dI/dt = Ic·cos φ·dφ/dt, and substituting the second gives V = (Φ0/2π)/(Ic·cos φ)·dI/dt. So the junction is an inductor with L_J = Φ0/(2π·Ic·cos φ): its inductance depends on the phase, and therefore on the current. That dependence is the nonlinearity that the rest of the lesson relies on, and unlike a resistor it dissipates nothing."),
        math([
          "L_J(φ) = Φ0 / (2π·Ic·cos φ),     L_J0 = Φ0/(2π·Ic) at φ = 0",
          "U(φ) = −E_J·cos φ,     E_J = Ic·Φ0/2π",
        ], "The junction as a phase-dependent inductor, and the energy stored in it. E_J is the Josephson energy; the form E_J = Ic·Φ0/2π is the one given by Krantz and colleagues."),
        example(
          "From a critical current to an energy and an inductance",
          "Take a junction with Ic = 30.2 nA, a value chosen for illustration so that the numbers line up with the example in the next section.",
          "Josephson energy: E_J = Ic·Φ0/2π = 30.2 × 10⁻⁹ A × 3.2911 × 10⁻¹⁶ Wb = 9.94 × 10⁻²⁴ J. Divided by h: E_J/h = 15.0 GHz. Circuit physicists quote energies as frequencies like this because the qubit is driven by microwaves.",
          "Small-signal inductance: L_J0 = Φ0/(2π·Ic) = 3.2911 × 10⁻¹⁶ / 30.2 × 10⁻⁹ = 10.9 nH. A 10 nH inductor made from a coil would be visible under a microscope; here it is a junction about 150 by 200 nm.",
          "A junction with Ic = 100 nA would have E_J/h = 49.7 GHz and L_J0 = 3.29 nH: more current, more energy, less inductance. QuantumAtlas calculation.",
        ),
        h3("The ac Josephson effect: voltage becomes frequency"),
        p("The second relation has a striking consequence. If a constant voltage V is held across the junction, φ grows at the steady rate 2eV/ħ, and the current I = Ic·sin φ oscillates at the frequency f = 2eV/h = V/Φ0. Voltage and frequency are tied by fundamental constants alone. The conversion factor 2e/h is about 483.6 GHz per millivolt, or 483.6 MHz per microvolt."),
        example(
          "How small a voltage corresponds to a qubit frequency?",
          "The Josephson frequency is f = V/Φ0. For f = 5 GHz, V = 5 × 10⁹ Hz × 2.0678 × 10⁻¹⁵ Wb = 1.03 × 10⁻⁵ V, about 10 µV.",
          "Check the other way: 2e/h = 483.6 MHz per µV, and 10.34 µV × 483.6 MHz/µV = 5.0 GHz.",
          "This is why a qubit circuit is driven with microwave currents and read with microwave signals rather than with dc voltages: the relevant voltages are tiny, and a junction held at a dc voltage would oscillate instead of storing a quantum state. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "lc-versus-junction",
      heading: "Why an LC circuit is not a qubit, and a junction circuit is",
      blocks: [
        p("Start with the simplest resonant circuit, an inductor L connected to a capacitor C. Energy sloshes between the capacitor’s electric field and the inductor’s magnetic field at the angular frequency ω = 1/√(LC). Treated quantum mechanically, the LC circuit is a harmonic oscillator, the same mathematics as a mass on a spring. Krantz and colleagues write its Hamiltonian as H = 4E_C·n² + ½E_L·φ², where n counts Cooper pairs moved onto the capacitor, E_C = e²/(2C) is the charging energy and E_L = (Φ0/2π)²/L is the inductive energy, and note that its levels are equidistant."),
        math([
          "ω_r = 1/√(LC) = √(8·E_L·E_C)/ħ",
          "E_k = ħω_r·(k + ½),   k = 0, 1, 2, …",
          "E_1 − E_0 = E_2 − E_1 = E_3 − E_2 = ħω_r",
        ], "The quantum LC oscillator: every step on the ladder is the same size."),
        example(
          "Frequency of an on-chip LC resonator",
          "Take L = 1 nH and C = 0.5 pF, values in the range of a coplanar-waveguide readout resonator (chosen for illustration).",
          "LC = 10⁻⁹ × 0.5 × 10⁻¹² = 5 × 10⁻²² s², so √(LC) = 2.236 × 10⁻¹¹ s and ω = 1/√(LC) = 4.472 × 10¹⁰ rad/s.",
          "f = ω/2π = 7.12 GHz. Its characteristic impedance √(L/C) = 44.7 Ω is close to the 50 Ω of standard microwave cables, one reason resonators of this kind couple easily to the outside world.",
          "A second example closer to a qubit’s own values: L = 10 nH and C = 100 fF give LC = 10⁻⁸ × 10⁻¹³ = 10⁻²¹ s², √(LC) = 3.162 × 10⁻¹¹ s, ω = 3.162 × 10¹⁰ rad/s and f = 5.03 GHz. Its impedance √(L/C) = 316 Ω is much higher than 50 Ω. QuantumAtlas calculation.",
        ),
        p("The problem with the harmonic oscillator is in the last line of the math block. A microwave pulse tuned to move the circuit from E_0 to E_1 is equally resonant with E_1 to E_2, E_2 to E_3 and so on. The circuit cannot be confined to two levels; driving it produces a coherent state spread over many levels, which is a classical-looking oscillation, not a qubit. What is needed is a ladder whose steps differ in size."),
        h3("Adding the junction"),
        p("Replace the linear inductor with a Josephson junction (with a capacitor in parallel, either the junction’s own or an added shunt). The inductive energy ½E_L·φ², a parabola, becomes −E_J·cos φ, a cosine. Near the bottom of the well the cosine looks like a parabola, so the lowest step is close to the harmonic value, but higher up the cosine is flatter than the parabola, so the steps shrink. The Hamiltonian in Krantz and colleagues’ notation is H = 4E_C·n² − E_J·cos φ, and they note that the cosine makes the spectrum non-degenerate, which gives the anharmonicity needed to pick out two levels."),
        math([
          "H = 4E_C·(n − n_g)² − E_J·cos φ",
          "α = (E_2 − E_1) − (E_1 − E_0) = h·(f_12 − f_01)",
        ], "The junction circuit, with n_g an offset charge set by stray electric fields or a gate voltage, and the anharmonicity α. For a harmonic oscillator α = 0."),
        example(
          "Diagonalising the junction circuit in NumPy",
          "Use the energies from the previous section: E_J/h = 15 GHz (from Ic = 30.2 nA) and E_C/h = 0.3 GHz, which corresponds to a total capacitance C = e²/(2E_C) = 64.6 fF. These match the illustrative transmon parameters Krantz and colleagues show (E_J/h = 15 GHz, E_C/h = 0.3 GHz).",
          "If the junction were a linear inductor L_J0 = 10.9 nH, the circuit would ring at f = 1/(2π√(LC)) = 1/(2π√(10.9 nH × 64.6 fF)) = 6.00 GHz, exactly √(8E_J·E_C)/h = √(8 × 15 × 0.3) = 6.00 GHz, as it should.",
          "Now write H in the basis of Cooper-pair numbers n = −30 … 30 (cos φ couples n to n ± 1 with strength E_J/2) and find the eigenvalues. With n_g = 0 the result is f_01 = 5.683 GHz and f_12 = 5.338 GHz.",
          "Anharmonicity: α/h = 5.338 − 5.683 = −0.345 GHz. The step from 1 to 2 is 345 MHz smaller than the qubit step.",
          "The approximate transmon formula quoted by Krantz and colleagues, f_01 ≈ √(8E_J·E_C)/h − E_C/h = 6.0 − 0.3 = 5.7 GHz with α ≈ −E_C = −0.3 GHz, is close to the exact numbers; the difference comes from higher-order terms. QuantumAtlas calculation.",
        ),
        diagram("energy-levels", "A ladder of four levels E0 to E3 with the lowest two used as the qubit. The steps shrink going up, so a pulse at f₀₁ = (E1 − E0)/h does not drive E1 → E2. In the worked example the shrink is 345 MHz."),
        example(
          "Is 345 MHz of anharmonicity enough?",
          "A pulse of duration t has a frequency spread of roughly 1/t. A 25 ns pulse (Google’s reported single-qubit gate length on its 105-qubit processor) spreads over about 1/(25 ns) = 40 MHz.",
          "345 MHz is about 8.6 times 40 MHz, so the pulse mostly misses the 1 → 2 transition. Mostly is not entirely: the small overlap is why real devices shape their pulses and why leakage to level 2 is tracked as an error of its own.",
          "Shorter pulses spread wider, so anharmonicity sets a speed limit on single-qubit gates. QuantumAtlas calculation, order-of-magnitude reasoning.",
        ),
      ],
    },
    {
      id: "qubit-families",
      heading: "The families: charge, flux, phase, transmon and fluxonium",
      blocks: [
        p("Every superconducting qubit is some arrangement of junctions, capacitors and inductors. The families differ in which energy dominates and in which variable carries the quantum information. The ratio E_J/E_C is the main dial: a small ratio means the number of Cooper pairs on an island is well defined and the phase is spread out; a large ratio means the phase is well defined and the charge is spread out. Kjaergaard and colleagues’ review traces how the field moved between these regimes."),
        h3("Charge qubits (the Cooper-pair box)"),
        p("A small superconducting island connected to a reservoir through a junction, with a gate electrode nearby. With E_J ≲ E_C, the states with N and N + 1 Cooper pairs on the island form the qubit. Kjaergaard and colleagues write that the first temporal coherence in a superconducting circuit was observed in a charge qubit (Nakamura and colleagues, 1999), and that charge qubits were strongly limited by charge noise and poor reproducibility. The reason is visible in the Hamiltonian: n_g, the offset charge, enters directly, and stray charges in the substrate move it around."),
        h3("Flux qubits"),
        p("A superconducting loop interrupted by three or four junctions, biased with an external magnetic flux. Near half a flux quantum of bias the two lowest states correspond to persistent currents circulating clockwise and anticlockwise. Krantz and colleagues distinguish the persistent-current flux qubit (a double-well potential) from the capacitively shunted flux qubit (a single well). Kjaergaard and colleagues report that persistent-current flux qubits reached coherence times as high as 23 µs with large anharmonicity but poor reproducibility, while capacitively shunted versions reached 50 to 100 µs with anharmonicity above 500 MHz."),
        h3("Phase qubits"),
        p("A single junction biased with a current close to Ic. The tilted cosine potential then has a shallow well holding a few levels, and the lowest two are the qubit; this is the circuit of the 1984–85 Berkeley experiments, where escape from the well by tunnelling was the signal. Kjaergaard and colleagues mention the phase qubit as the platform for the first √iSWAP two-qubit gate. Phase qubits have largely given way to the designs below."),
        h3("Transmons"),
        p("A charge qubit with a large shunt capacitor, run at E_J/E_C of 50 or more (Krantz and colleagues give E_J/E_C ≥ 50; Kjaergaard and colleagues write ≳ 50). The large ratio makes the energy levels almost independent of n_g at the cost of a smaller anharmonicity, about −E_C. Kjaergaard and colleagues give transmon coherence of about 50 to 100 µs, anharmonicity near −200 MHz and frequencies around 5 GHz. The next lesson, The Transmon Qubit, covers it in detail."),
        h3("Fluxonium"),
        p("A small junction shunted by a very large inductance, built from a chain of about 100 larger junctions according to Krantz and colleagues (a superinductance). Kjaergaard and colleagues describe fluxonium as combining advantages of the Cooper-pair box and the flux qubit, with coherence exceeding 100 µs, but needing many junctions per qubit."),
        example(
          "Charge sensitivity as a function of E_J/E_C, computed",
          "Keep E_C/h = 0.3 GHz and diagonalise H = 4E_C(n − n_g)² − E_J·cos φ at two offset charges, n_g = 0 and n_g = 0.5. The difference in f_01 between them, called the charge dispersion, is how far a stray charge can shift the qubit frequency.",
          "E_J/E_C = 1: f_01 swings from 1.230 GHz to 0.299 GHz, a change of 931 MHz. A random charge in the substrate can move the qubit frequency by almost a gigahertz.",
          "E_J/E_C = 5: change of 322 MHz. E_J/E_C = 20: change of 5.2 MHz. E_J/E_C = 50: change of 0.012 MHz, about 12 kHz.",
          "Going from E_J/E_C = 1 to 50 cuts the charge sensitivity by a factor of about 78,000, while (from the previous example) the anharmonicity is still 345 MHz. This exponential suppression is the trade Krantz and colleagues describe for the transmon. QuantumAtlas calculation.",
        ),
        table(
          ["Family", "Key element", "Regime or bias", "Reported coherence (Kjaergaard et al.)"],
          [
            ["Charge (Cooper-pair box)", "Small island and junction", "E_J ≲ E_C", "Limited by charge noise"],
            ["Flux (persistent current)", "Loop with 3–4 junctions", "Biased near Φ0/2", "Up to 23 µs"],
            ["Flux (capacitively shunted)", "Loop plus shunt capacitor", "Single-well potential", "50–100 µs"],
            ["Phase", "Current-biased junction", "I close to Ic", "Mentioned only in passing"],
            ["Transmon", "Junction plus large capacitor", "E_J/E_C ≳ 50", "About 50–100 µs"],
            ["Fluxonium", "Junction plus junction-array inductance", "Large shunt inductance", "Exceeding 100 µs"],
          ],
          "Superconducting qubit families. Coherence figures are the ranges stated in Kjaergaard and colleagues’ 2019–2020 review, a snapshot of that date; individual devices have since gone beyond some of them."
        ),
      ],
    },
    {
      id: "circuit-qed",
      heading: "Circuit QED: a qubit talking to a resonator",
      blocks: [
        p("A qubit on its own is hard to measure without disturbing it. The standard solution is to couple it to a linear LC resonator, like the 7 GHz example above, through a small capacitance. Blais, Grimsmo, Girvin and Wallraff’s review calls this circuit quantum electrodynamics (circuit QED): an artificial atom coupled to microwave photons in a high-quality oscillator, described by the Jaynes–Cummings model. The coupling strength is written g, and the detuning between qubit and resonator Δ = ω_q − ω_r."),
        p("When |Δ| is much larger than g, the two do not exchange energy; instead each shifts the other’s frequency. Kjaergaard and colleagues describe this dispersive regime: the resonator frequency moves by an amount χ that depends on whether the qubit is in |0⟩ or |1⟩. Sending a weak microwave tone to the resonator and looking at the reflected or transmitted signal therefore reveals the qubit state without driving the qubit transition. How that signal is amplified and turned into a bit is the subject of the Readout and Measurement Errors lesson."),
        math([
          "χ = g²/Δ   (two-level qubit)",
          "χ = (g²/Δ)·α/(α + Δ)   (transmon)",
          "Γ_Purcell ≈ (g/Δ)²·κ",
        ], "Dispersive shift and Purcell decay as given by Kjaergaard and colleagues. κ is the resonator’s energy decay rate."),
        example(
          "Dispersive shift and the Purcell limit, with illustrative values",
          "Choose g/2π = 100 MHz, Δ/2π = −1.5 GHz, α/2π = −300 MHz and κ/2π = 2 MHz (illustrations in the ranges these reviews discuss; Kjaergaard and colleagues give κ as typically a few MHz).",
          "Two-level formula: χ/2π = 0.1²/(−1.5) GHz = −6.67 MHz. Transmon formula: multiply by α/(α + Δ) = −0.3/−1.8 = 0.167, giving χ/2π = −1.11 MHz. The transmon’s extra levels reduce the shift by a factor of 6.",
          "Purcell decay: (g/Δ)² = 0.00444, so Γ = 0.00444 × 2π × 2 MHz = 5.59 × 10⁴ s⁻¹, a T1 limit of 1/Γ = 17.9 µs.",
          "A qubit that could otherwise live 100 µs would be limited to 18 µs by leaking energy through its own readout resonator. This is why Kjaergaard and colleagues describe Purcell filters, which block the qubit frequency from escaping while letting the readout tone pass. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "single-qubit-control",
      heading: "Single-qubit control: microwave pulses and frequency calibration",
      blocks: [
        p("A single-qubit gate is a shaped microwave pulse at f_01, sent down a coaxial line to the chip. The pulse’s amplitude and duration set the rotation angle; its phase sets the axis (x or y). Rotations about z need no pulse at all: Google Quantum AI’s 2024 below-threshold error-correction paper lists virtual Z rotations among its operations, meaning a z rotation is applied by shifting the phase reference of all later pulses in software."),
        p("All of this depends on knowing f_01 precisely, and fabrication only sets it to within a few percent (see the fabrication section). The standard measurement is a Ramsey experiment: a π/2 pulse, a wait, a second π/2 pulse. If the drive is detuned from the qubit by δf, the qubit picks up an extra phase 2π·δf·t during the wait, and the final probability of |1⟩ oscillates with t. Fitting that oscillation gives δf. On a real device the oscillation also decays, which is how T2* is measured; the T1, T2 and Decoherence lesson covers that part."),
        circuit({
          title: "A Ramsey sequence with a 1 MHz detuning and a 125 ns wait",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2)], [g.RZ(0, Math.PI / 4)], [g.RX(0, Math.PI / 2)]],
          shots: 1024,
          predict: "RX(π/2) is the first pulse. RZ(π/4) stands for the phase 2π × 1 MHz × 125 ns = π/4 picked up during the wait because the drive is 1 MHz off the qubit frequency. The second RX(π/2) closes the sequence. With zero detuning the two pulses add to RX(π) and give P(1) = 1. What is P(1) here?",
          explain: "P(1) = cos²(π/8) = 0.854, so about 874 of 1,024 shots read 1. Scanning the wait time and fitting the oscillation gives the detuning, which is then corrected. The widget is noiseless, so it shows the phase effect only, not the decay a real Ramsey signal also has. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Adding an echo pulse cancels the same detuning",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2)], [g.RZ(0, Math.PI / 4)], [g.RX(0, Math.PI)], [g.RZ(0, Math.PI / 4)], [g.RX(0, Math.PI / 2)]],
          shots: 1024,
          predict: "The wait is split into two halves, each standing for the same π/4 detuning phase, with an RX(π) refocusing pulse in the middle. Does the result still depend on the detuning?",
          explain: "P(1) = 0 for this phase, and NumPy gives 0 for any equal pair of phases: the π pulse reverses the direction in which the phase accumulates, so a constant detuning cancels. This is the idea behind the Hahn echo and the dynamical decoupling that Google’s paper lists in its error-correction cycle. Real noise that changes during the wait is only partly cancelled; this noiseless widget cannot show that. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "two-qubit-gates",
      heading: "Two-qubit gates: cross-resonance and tunable couplers",
      blocks: [
        p("Two qubits interact when something links them, usually a small capacitor or a shared resonator. The engineering problem is switching that link: strong during a gate, negligible otherwise. Two approaches dominate, and IBM’s documentation shows both in use, because the native two-qubit gate differs between its processor families."),
        h3("Cross-resonance on fixed-frequency qubits"),
        p("In a cross-resonance gate the coupling is always on but weak, and the gate is activated by driving the control qubit with a microwave tone at the target qubit’s frequency. Kjaergaard and colleagues describe it as driving one qubit at the frequency of another and credit the first demonstration to Chow and colleagues in 2011. The appeal is that the qubits need no frequency tuning, so they can be fixed-frequency transmons, which are insensitive to flux noise. IBM’s native-gates page lists ECR, an echoed cross-resonance gate, as the two-qubit gate of its Eagle family."),
        h3("CZ gates with tunable couplers"),
        p("The alternative puts a tunable element, itself a small junction circuit, between the qubits. Yan and colleagues proposed a coupler that turns the qubit–qubit coupling on and off by changing the coupler’s frequency, with errors from known parasitic effects strongly suppressed in their simulations. During the gate the qubits are brought into an interaction that returns |11⟩ with a phase of −1, which is a CZ. IBM’s documentation lists CZ as the native two-qubit gate of its Heron family and mentions Heron’s couplers; Google reports CZ gates of 42 ns on its 105-qubit processor."),
        table(
          ["Source", "Processor or family", "Native two-qubit gate", "Reported detail"],
          [
            ["IBM native-gates page", "Heron", "CZ (with RZ, SX, X)", "Heron r1 133 qubits, r2 156 qubits (processor-types page)"],
            ["IBM native-gates page", "Eagle", "ECR (with RZ, SX, X)", "Echoed cross-resonance"],
            ["IBM native-gates page", "Falcon", "CX (with RZ)", "Older family"],
            ["Google Quantum AI, 2024", "105-qubit processor", "CZ", "42 ns CZ, 25 ns single-qubit XY gates"],
          ],
          "Native two-qubit gates as listed by the cited pages on 21 December 2026. Company figures are the companies’ own reported values."
        ),
        circuit({
          title: "A Bell pair from a Heron-style gate list: RZ, RX(π/2) and CZ only",
          n: 2,
          cols: [
            [g.RZ(0, Math.PI / 2), g.RZ(1, Math.PI / 2)],
            [g.RX(0, Math.PI / 2), g.RX(1, Math.PI / 2)],
            [g.RZ(0, Math.PI / 2), g.RZ(1, Math.PI / 2)],
            [g.CZ(0, 1)],
            [g.RZ(1, Math.PI / 2)],
            [g.RX(1, Math.PI / 2)],
            [g.RZ(1, Math.PI / 2)],
          ],
          shots: 1024,
          predict: "RZ(π/2)·RX(π/2)·RZ(π/2) equals a Hadamard up to a global phase (RX(π/2) stands in for IBM’s SX, which differs only by a phase). So this is H on both qubits, CZ, then H on q1, which is the same as H on q0 followed by CNOT from q0 to q1. Results show q0 as the rightmost bit. Which outcomes appear?",
          explain: "00 and 11, each with probability 0.5; 01 and 10 never appear. The transpiler does exactly this kind of rewriting when a circuit written with H and CX is sent to a device whose native list contains only RZ, SX, X and CZ. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "fabrication-and-wiring",
      heading: "Fabrication and wiring",
      blocks: [
        p("Kjaergaard and colleagues summarise the recipe: thin films of a superconductor, typically aluminium or niobium, on a silicon or sapphire substrate, patterned by lithography, deposition, etching and controlled oxidation, packaged in copper or aluminium and cooled to about 10 mK. The junction is the one part that needs an insulating barrier only a nanometre or two thick, and its process deserves a closer look."),
        p("Moskalev and colleagues describe the common junction process in detail. An electron-beam-patterned two-layer resist mask (the Dolan technique) is used for shadow evaporation: a bottom aluminium electrode is evaporated at one angle, oxidised in a controlled oxygen atmosphere to grow an AlOx tunnel barrier of 1 to 2 nm, and a top electrode is evaporated at a second angle, so the two overlap only in a small area. The result is an Al/AlOx/Al junction. They report a junction size of 150 × 200 nm² as widely used in qubits, a critical-current spread σ/⟨Ic⟩ below 3.9% for junctions from 150 × 200 to 150 × 600 nm² over a 20 × 20 mm² chip (7.7% for 100 × 100 nm²), and transmon frequency spreads of about 1.5% within a chip and under 2% across three chips, for 18 qubits designed near 4.3 GHz."),
        example(
          "What a 3.9% spread in critical current does to frequency",
          "E_J is proportional to Ic, and f_01 ≈ √(8E_J·E_C)/h − E_C/h, so a fractional change s in Ic changes f_01 by about s/2 in relative terms.",
          "Using the worked transmon (E_J/h = 15 GHz, E_C/h = 0.3 GHz): raising E_J by 3.9% moves f_01 from 5.700 to 5.816 GHz, a shift of 116 MHz, or 2.0%.",
          "116 MHz is a third of the 345 MHz anharmonicity computed earlier. Two neighbouring qubits meant to differ by a few hundred MHz can land on top of each other’s transitions, a frequency collision. That is why junction reproducibility gets whole papers of its own and why fixed-frequency designs need careful frequency planning. QuantumAtlas calculation.",
        ),
        h3("Wiring into the refrigerator"),
        p("Each qubit needs at least one control line, and flux-tunable designs need another, all running from room-temperature electronics to the coldest stage. Every line is also a path for heat and noise. Krantz and colleagues list the countermeasures: optimised attenuators, better heat sinking, absorptive material and filters. The arithmetic below shows why attenuation is essential."),
        example(
          "Thermal photons from room temperature, an illustration",
          "The mean number of thermal photons at 5 GHz in a 300 K line is n = 1/(e^(hf/k_BT) − 1) = 1/(e^0.0008 − 1) ≈ 1,250.",
          "Suppose 60 dB of attenuation (a factor of 10⁶) is spread over the colder stages so that each attenuator mostly emits at its own low temperature. The room-temperature noise reaching the qubit falls to 1,250 × 10⁻⁶ ≈ 0.0013 photons, added to about 6 × 10⁻⁶ from a 20 mK environment.",
          "The 60 dB figure is an illustration, not a quoted design; the Cryogenics and Dilution Refrigerators lesson covers real wiring and cooling budgets. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "what-limits-them",
      heading: "What limits them: defects, quasiparticles and crosstalk",
      blocks: [
        table(
          ["Mechanism", "What happens", "What the opened sources say"],
          [
            ["Two-level-system (TLS) defects", "Atomic-scale defects in amorphous oxides absorb energy at their own frequencies", "Müller, Cole and Lisenfeld: losses from defects in the oxides around aluminium or niobium limit these circuits. Google forecasts TLS frequencies to keep qubits away from them; IBM lists TLS mitigation for Heron r2"],
            ["Quasiparticles", "Broken Cooper pairs tunnel through junctions and cause decay and dephasing", "Krantz et al.: excess densities of about 10⁻⁸ to 10⁻⁶ per Cooper pair; traps reduce them. Google credits gap-engineered junctions with mitigating high-energy impact events"],
            ["Crosstalk", "Control and coupling meant for one qubit acts on another", "Google: stray CZ interactions and leakage are about 17% of its 1/Λ error budget. Kjaergaard et al. discuss cancelling cross-resonance crosstalk"],
            ["Flux noise", "Fluctuating surface spins shift the frequency of flux-tunable qubits", "Krantz et al.: a 1/f spectrum with amplitude about (1 µΦ0)²/Hz"],
          ],
          "Main loss and noise mechanisms. Numbers are the cited authors’ reported values."
        ),
        p("TLS defects are the most stubborn because they are built into the materials: the surfaces and interfaces of every film, and the barrier of every junction, are amorphous. A defect whose frequency drifts into resonance with a qubit can shorten its T1 suddenly, which is why Google describes moving qubit frequencies to avoid them during calibration. Google’s 2024 paper also reports rare correlated bursts, about once an hour, spread over roughly 30 qubits, whose cause it says is not yet understood. These are open engineering problems, not solved ones."),
      ],
    },
    {
      id: "gate-budget",
      heading: "How many gates fit in the coherence time?",
      blocks: [
        p("Google Quantum AI reports, for its 105-qubit processor, mean T1 = 68 µs and mean T2 (CPMG) = 89 µs, with 25 ns single-qubit gates, 42 ns CZ gates and a 1.1 µs error-correction cycle. The Qubit Types at a Glance lesson divides T1 by the CZ time (about 1,600); here the other ratios and the error they imply."),
        diagram("t1-decay", "Left: excited-state population decaying exponentially, at 37% after one T1. Right: a Ramsey signal oscillating inside an envelope that decays with T2, which is at most 2·T1."),
        example(
          "Gate counts and the T1-limited error floor",
          "T1/t_1q = 68 µs / 25 ns = 2,720. T2/t_CZ = 89 µs / 42 ns = 2,119. T1 / cycle = 68 / 1.1 = 62 cycles.",
          "Energy decay during one gate, averaged over input states, gives an infidelity of about t/(3T1). For the 25 ns gate: 1.2 × 10⁻⁴. For a 42 ns CZ, with both qubits decaying: 4.9 × 10⁻⁴ (exact amplitude-damping calculation).",
          "These are floors set by T1 alone. Measured gate errors are higher because dephasing, leakage, crosstalk and control errors add to them; the Gate Fidelity and Benchmarking lesson shows how they are measured.",
          "T2 = 89 µs is below 2·T1 = 136 µs, so there is pure dephasing too: 1/T_φ = 1/T2 − 1/(2T1) gives T_φ = 258 µs. QuantumAtlas calculation from Google’s reported values.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["Compute Φ0 and the Josephson frequency for 20 µV.", "Φ0 = h/2e = 6.626 × 10⁻³⁴ / 3.204 × 10⁻¹⁹ = 2.068 × 10⁻¹⁵ Wb. f = V/Φ0 = 20 × 10⁻⁶ / 2.068 × 10⁻¹⁵ = 9.67 GHz (or 20 × 483.6 MHz)."],
          ["A junction has Ic = 50 nA. Find E_J/h and L_J0.", "E_J = Ic·Φ0/2π = 50 × 10⁻⁹ × 3.291 × 10⁻¹⁶ = 1.646 × 10⁻²³ J, so E_J/h = 24.8 GHz. L_J0 = Φ0/(2π·Ic) = 3.291 × 10⁻¹⁶ / 5 × 10⁻⁸ = 6.58 nH."],
          ["Find f for L = 2 nH, C = 400 fF. Why can this circuit not be a qubit?", "LC = 8 × 10⁻²² s², √(LC) = 2.83 × 10⁻¹¹ s, ω = 3.54 × 10¹⁰ rad/s, f = 5.63 GHz. Its levels are evenly spaced, so a pulse at f drives every transition and cannot isolate two levels."],
          ["Express a 6 GHz transition in µeV and kelvin.", "E = hf = 3.976 × 10⁻²⁴ J = 24.8 µeV, and E/k_B = 0.288 K. (Scale the 5 GHz values, 20.68 µeV and 0.240 K, by 1.2.)"],
          ["What capacitance gives E_C/h = 0.3 GHz?", "C = e²/(2E_C) = (1.602 × 10⁻¹⁹)² / (2 × 6.626 × 10⁻³⁴ × 3 × 10⁸) = 6.46 × 10⁻¹⁴ F = 64.6 fF."],
          ["Why does raising E_J/E_C from 1 to 50 help?", "Charge dispersion falls from 931 MHz to about 12 kHz (computed above), so stray charges barely move the frequency, while the anharmonicity stays at a few hundred MHz."],
          ["With g/2π = 80 MHz and Δ/2π = −2 GHz, find χ for a two-level qubit and the Purcell T1 for κ/2π = 1 MHz.", "χ/2π = 0.08²/(−2) GHz = −3.2 MHz. (g/Δ)² = 0.0016; Γ = 0.0016 × 2π × 10⁶ = 1.005 × 10⁴ s⁻¹, so T1 ≤ 99.5 µs."],
          ["What does a 3% spread in Ic do to a 5.7 GHz transmon with E_J/h = 15 GHz, E_C/h = 0.3 GHz?", "f_01 ≈ √(8 × 15 × 1.03 × 0.3) − 0.3 = 5.789 GHz, a shift of 89 MHz (1.6%), about half the Ic spread."],
          ["Which native two-qubit gates do IBM’s Heron and Eagle families use, and how do they differ physically?", "Heron: CZ, using couplers between the qubits. Eagle: ECR, an echoed cross-resonance gate, driving one fixed-frequency qubit at the other’s frequency."],
          ["How many 1.1 µs cycles fit in T1 = 68 µs, and what is the T1-limited error of a 25 ns gate?", "68/1.1 = 62 cycles. Infidelity ≈ t/(3T1) = 25 ns / 204 µs = 1.2 × 10⁻⁴."],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "A Quantum Engineer’s Guide to Superconducting Qubits",
      url: "https://arxiv.org/pdf/1904.06560",
      publisher: "arXiv (Krantz, Kjaergaard, Yan, Orlando, Gustavsson and Oliver), full text",
      note: "Opened 21 December 2026. Read the full text for: the Josephson relations I = Ic sin φ and V = (ħ/2e) dφ/dt, Φ0 = h/(2e), the LC Hamiltonian H = 4E_C n² + ½E_L φ² with ω_r = 1/√(LC) and equidistant levels, the junction Hamiltonian H = 4E_C n² − E_J cos φ with E_J = Ic Φ0/2π and E_C = e²/(2C_Σ), the transmon regime E_J/E_C ≥ 50 with α ≈ −E_C and the example E_J/h = 15 GHz, E_C/h = 0.3 GHz, flux-qubit and fluxonium descriptions (array of about 100 junctions), typical design near 5 GHz at about 20 mK, quasiparticle densities of about 10⁻⁸ to 10⁻⁶ per Cooper pair and quasiparticle traps, flux noise of about (1 µΦ0)²/Hz, and the cryogenic countermeasures (attenuators, heat sinking, absorptive material, filters).",
    },
    {
      title: "Superconducting Qubits: Current State of Play",
      url: "https://arxiv.org/pdf/1905.13641",
      publisher: "arXiv (Kjaergaard, Schwartz, Braumüller, Krantz, Wang, Gustavsson and Oliver), full text; Annual Review of Condensed Matter Physics 11 (2020)",
      note: "Opened 21 December 2026. Read the full text for: first coherence observed in a charge qubit (Nakamura et al.), coherence of persistent-current flux qubits up to 23 µs, capacitively shunted flux qubits 50–100 µs with anharmonicity above 500 MHz, transmons at E_J/E_C ≳ 50 with 50–100 µs, about −200 MHz anharmonicity and about 5 GHz, fluxonium exceeding 100 µs, cross-resonance as driving one qubit at another’s frequency (first shown by Chow et al., 2011), tunable couplers, materials (aluminium or niobium films on silicon or sapphire, copper or aluminium packages, about 10 mK), and the dispersive formulas χ = g²/Δ, χ = (g²/Δ)α/(α + Δ), Purcell decay (g/Δ)²κ with κ of a few MHz.",
    },
    {
      title: "Circuit Quantum Electrodynamics",
      url: "https://arxiv.org/abs/2005.12667",
      publisher: "arXiv (Blais, Grimsmo, Girvin and Wallraff), abstract page; Rev. Mod. Phys. 93 (2021)",
      note: "Opened 21 December 2026. Checked the abstract only: superconducting qubits coupled to microwave photons in high-quality oscillators, the Jaynes–Cummings model and its dispersive limit, and dispersive qubit readout.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/pdf/2408.13687",
      publisher: "arXiv (Google Quantum AI and collaborators), full text",
      note: "Opened 21 December 2026. Read the full text for: the 105-qubit square grid of transmons with mean T1 = 68 µs and mean T2,CPMG = 89 µs, 25 ns XY gates and 42 ns CZ gates, virtual Z rotations, the 1.1 µs cycle time, dynamical decoupling in the cycle, forecasting TLS frequencies during calibration, gap-engineered junctions credited with mitigating high-energy impacts, stray CZ interactions and leakage estimated at about 17% of the 1/Λ budget, and rare correlated bursts about once an hour over about 30 qubits with unknown cause.",
    },
    {
      title: "Popular information: The Nobel Prize in Physics 2025",
      url: "https://www.nobelprize.org/prizes/physics/2025/popular-information/2",
      publisher: "The Nobel Prize (nobelprize.org)",
      note: "Opened 21 December 2026. Checked the laureates (John Clarke, Michel H. Devoret, John M. Martinis), the motivation on macroscopic quantum tunnelling and energy quantisation in an electric circuit, the 1984–85 experiments at UC Berkeley with a Josephson junction on a chip about a centimetre across, the zero-voltage state and its escape by tunnelling, microwave absorption showing quantised energy, and Martinis’s later use of the two lowest levels as a qubit.",
    },
    {
      title: "Processor types",
      url: "https://quantum.cloud.ibm.com/docs/en/guides/processor-types",
      publisher: "IBM Quantum documentation",
      note: "Opened 21 December 2026. Checked the Heron revisions (r1, 133 qubits, December 2023; r2, 156 qubits in a heavy-hexagonal lattice with a TLS mitigation feature, July 2024; r3, July 2025), the Nighthawk family (120 qubits) and the mention of Heron’s couplers.",
    },
    {
      title: "Native gates and operations",
      url: "https://docs.quantum.ibm.com/guides/native-gates",
      publisher: "IBM Quantum documentation",
      note: "Opened 21 December 2026. Checked the native gate table: Heron uses CZ, RZ, SX and X; Eagle uses ECR, RZ, SX and X; Falcon uses CX and RZ.",
    },
    {
      title: "A tunable coupling scheme for implementing high-fidelity two-qubit gates",
      url: "https://arxiv.org/abs/1803.09813",
      publisher: "arXiv (Yan, Krantz, Sung, Kjaergaard, Campbell, Wang, Orlando, Gustavsson and Oliver), abstract page; Phys. Rev. Applied 10, 054062 (2018)",
      note: "Opened 21 December 2026. Checked the abstract only: a coupler switch turns the qubit–qubit coupling on and off by modulating the coupler frequency, gates run with the coupler in the dispersive regime, and simulations show errors from known parasitic effects strongly suppressed.",
    },
    {
      title: "Towards understanding two-level-systems in amorphous solids: insights from quantum circuits",
      url: "https://arxiv.org/abs/1705.01108",
      publisher: "arXiv (Müller, Cole and Lisenfeld), abstract page",
      note: "Opened 21 December 2026. Checked the abstract only: superconducting circuits are limited by losses from two-level defects in the amorphous oxide layers around their aluminium or niobium parts, and quantum circuits now allow individual defects to be probed.",
    },
    {
      title: "Optimization of shadow evaporation and oxidation for reproducible quantum Josephson junction circuits",
      url: "https://www.nature.com/articles/s41598-023-31003-1",
      publisher: "Scientific Reports 13, 4174 (2023) (Moskalev and colleagues)",
      note: "Opened 21 December 2026, together with its PubMed Central copy for the author list. Checked the Dolan-technique shadow evaporation of Al/AlOx/Al junctions, the 1–2 nm barrier, the 150 × 200 nm² junction size, the critical-current spread below 3.9% (150 × 200 to 150 × 600 nm²) and 7.7% (100 × 100 nm²) over a 20 × 20 mm² chip, and the frequency spreads for 18 transmons designed near 4.3 GHz (about 1.5% within a chip, under 2% across three chips).",
    },
  ],
};
