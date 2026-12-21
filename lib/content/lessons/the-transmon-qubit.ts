import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const theTransmonQubitLesson: Lesson = {
  slug: "the-transmon-qubit",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "The Transmon Qubit",
  seoTitle: "The Transmon Qubit: Cooper-Pair Box Hamiltonian, E_J/E_C, Charge Dispersion vs Anharmonicity in NumPy, f01 ≈ √(8E_J E_C) − E_C, Leakage, DRAG, Tunable SQUID Transmons and Fluxonium",
  description:
    "How the transmon works, built from its Hamiltonian H = 4E_C(n − n_g)² − E_J cos φ: what E_C = e²/2C and E_J mean in femtofarads and nanoamps, a charge-basis diagonalisation in NumPy for E_J/E_C = 1, 5, 20, 50 and 100 showing charge dispersion falling by a factor of about 1,600 from 50 to 100 while relative anharmonicity shrinks only as (E_J/E_C)^(−1/2), a full worked example with E_C/h = 250 MHz and E_J/h = 12.5 GHz, why weak anharmonicity limits gate speed and causes leakage to |2⟩, a three-level simulation of Gaussian and DRAG pulses, flux-tunable SQUID transmons and flux noise, fixed-frequency transmons with cross-resonance gates, tantalum transmons with T1 above 0.3 ms, and a short comparison with fluxonium.",
  intro: [
    "Many superconducting quantum processors, including the fixed-frequency IBM designs discussed later in this lesson, use a circuit called the transmon. It is a Josephson junction in parallel with a fairly large capacitor, cooled to around 20 millikelvin. Its two lowest energy levels are the qubit. The design came out of a 2007 paper by Jens Koch and colleagues, who started from an older circuit, the Cooper-pair box, and asked what happens when the junction energy is made much larger than the charging energy.",
    "Their answer is a trade-off, and this lesson computes both sides of it. Raising the ratio E_J/E_C makes the qubit almost blind to stray electric charge, with the sensitivity falling exponentially. The cost is that the energy ladder becomes nearly evenly spaced, so the qubit levels are harder to address on their own, and fast pulses can push the state into the third level, |2⟩. That cost falls only slowly, as one over the square root of E_J/E_C, which is why the trade is worth making.",
    "The lesson starts from the Hamiltonian, solves it numerically in the charge basis, works through one realistic set of parameters from capacitance to qubit frequency, then follows the consequences into control (gate speed, leakage, DRAG pulses), tunability (SQUIDs and flux noise), fixed-frequency designs with cross-resonance gates, materials and coherence, and a brief comparison with the fluxonium. It assumes the Superconducting Qubits lesson, or at least the idea that a Josephson junction is a nonlinear inductor.",
  ],
  youWillLearn: [
    "What the Cooper-pair box Hamiltonian H = 4E_C(n − n_g)² − E_J cos φ means, term by term, and how E_C and E_J translate into capacitance and critical current.",
    "How to write the Hamiltonian as a matrix in the charge basis and diagonalise it with NumPy.",
    "Why charge dispersion falls exponentially with E_J/E_C while relative anharmonicity falls only as (E_J/E_C)^(−1/2), with computed numbers for ratios from 1 to 100.",
    "How to use the approximations f01 ≈ √(8E_J E_C) − E_C and α ≈ −E_C, and how far they are from the exact values.",
    "Why weak anharmonicity sets a limit on gate speed, how leakage to |2⟩ arises, and how DRAG pulses suppress it.",
    "How a SQUID makes the transmon tunable, where flux noise enters, and why sweet spots and asymmetric junctions help.",
    "Why many processors use fixed-frequency transmons with cross-resonance gates, and the frequency-collision problem this creates.",
    "How the transmon compares with the fluxonium, using reported device numbers.",
  ],
  prerequisites: [
    { slug: "superconducting-qubits", title: "Superconducting Qubits" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
  ],
  next: [
    { slug: "control-electronics-for-qubits", title: "Control Electronics for Qubits" },
    { slug: "t1-t2-and-decoherence", title: "T1, T2 and Decoherence" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Energy levels, charge dispersions, anharmonicities, the Gaussian and DRAG leakage simulation, the tunable-transmon curves and the widget probabilities were computed in NumPy 2.5.3 (QuantumAtlas calculation); the parameter choices E_C/h = 250 MHz and E_J/h = 12.5 GHz are illustrations, not a specific device. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 21 December 2026, and its note says what was checked there. Hardware figures (coherence times, gate fidelities, frequencies) are the authors’ reported values at the date of each paper.",
  sections: [
    {
      id: "from-cpb",
      heading: "From the Cooper-pair box to the transmon",
      blocks: [
        p("Start with the simplest superconducting circuit that has a useful nonlinearity: a small superconducting island connected to a reservoir through a Josephson junction, with a gate electrode nearby that can bias the island with a voltage. Electrons in a superconductor pair up into Cooper pairs, and the junction lets pairs tunnel on and off the island one at a time. This circuit is the Cooper-pair box. Two numbers describe it."),
        ul(
          "The charging energy E_C = e²/2C_Σ, where C_Σ is the total capacitance of the island to everything around it. It is the energy cost of putting one extra electron charge on the island. Moving a whole Cooper pair (charge 2e) costs 4E_C, which is where the factor 4 in the Hamiltonian comes from.",
          "The Josephson energy E_J = I_c·Φ0/2π, where I_c is the junction’s critical current and Φ0 = h/2e is the flux quantum. It measures how strongly pairs tunnel across the junction.",
        ),
        p("Two variables describe the state of the circuit: n, the number of Cooper pairs that have tunnelled onto the island, and φ, the superconducting phase difference across the junction. They are conjugate, like position and momentum, so a state with sharp n has completely uncertain φ and the other way round. The Hamiltonian, in the form used by Koch and colleagues and in the review by Blais and colleagues, is:"),
        math([
          "H = 4E_C (n − n_g)² − E_J cos φ",
          "E_C = e²/2C_Σ,   E_J = I_c Φ0/2π,   Φ0 = h/2e",
          "n_g = C_g V_g / 2e  (plus any stray offset charge, in units of 2e)",
        ], "The first term is the electrostatic energy of the island; the second is the energy stored in the junction. n_g is the offset charge set by the gate voltage and by whatever random charges sit nearby."),
        p("The first term is a parabola in n, centred on n_g. The second is a cosine well in φ. Which one dominates decides how the circuit behaves. In the original Cooper-pair box, E_J was comparable to or smaller than E_C, so the eigenstates were close to definite charge states, and the energy depended strongly on n_g. That is a problem, because n_g is not only the gate voltage: any charged defect in the substrate or oxide that moves shifts n_g too, and such charges fluctuate slowly and unpredictably. The qubit frequency then wanders and the stored phase is scrambled."),
        p("The transmon’s change looks small on a circuit diagram. A large capacitor is placed in parallel with the junction. This raises C_Σ, lowers E_C, and so raises E_J/E_C, typically to somewhere between about 20 and 100. Koch and colleagues describe the transmon regime as E_J/E_C of several tens up to several hundreds; the Blais review gives typical values of E_J/E_C ∼ 20 to 80; the engineering review by Krantz and colleagues gives a design target of E_J/E_C ≥ 50. In that regime the phase φ is fairly well localised near the bottom of the cosine well, n is spread over many values, and the energy hardly cares what n_g is."),
        callout("Why the factor 4 looks odd", "Krantz and colleagues point out that the 4 in front of E_C is a historical leftover: E_C was defined per electron charge, but the charge that tunnels is a pair. Some papers write the Hamiltonian as E_C′ n² with E_C′ = 4E_C. Always check which definition a paper uses before comparing numbers, because a factor of 4 in E_C changes every formula below."),
        example(
          "What E_C/h = 250 MHz and E_J/h = 12.5 GHz mean as circuit elements",
          "These are illustrative values chosen for this lesson; their ratio is E_J/E_C = 50. Energies on chips are usually quoted as frequencies, E/h.",
          "Capacitance: C_Σ = e²/(2E_C) = (1.602176634 × 10⁻¹⁹)² / (2 × 6.62607015 × 10⁻³⁴ × 2.5 × 10⁸) = 7.75 × 10⁻¹⁴ F, about 77.5 fF. In a transmon most of this comes from the shunt capacitor, which is the point of the design.",
          "Critical current: I_c = 2πE_J/Φ0 = 2eE_J/ħ = 4πe × (12.5 × 10⁹ Hz) = 2.52 × 10⁻⁸ A, about 25.2 nA.",
          "Junction inductance: L_J = (Φ0/2π)²/E_J = 13.1 nH. Then 1/(2π√(L_J C_Σ)) = 5.00 GHz, which is the plasma frequency √(8E_J E_C)/h, as it should be.",
          "As temperatures: E_C/k_B = 12.0 mK and E_J/k_B = 600 mK. All values computed in NumPy with the exact SI constants. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "charge-basis",
      heading: "Solving the Hamiltonian in the charge basis",
      blocks: [
        p("The Hamiltonian has no simple closed-form solution for general E_J/E_C, but it is easy to solve numerically. The trick is to use the charge states |n⟩ as a basis, where n is an integer (the number of extra Cooper pairs on the island). In that basis the first term is diagonal: it simply multiplies |n⟩ by 4E_C(n − n_g)²."),
        p("The second term needs one identity. Because n and φ are conjugate, the operator e^(iφ) shifts the charge by one pair: e^(iφ)|n⟩ = |n + 1⟩. Writing cos φ = (e^(iφ) + e^(−iφ))/2 shows that cos φ links each charge state to its two neighbours with amplitude 1/2. So the Hamiltonian is a tridiagonal matrix."),
        math([
          "⟨n|H|n⟩ = 4E_C (n − n_g)²",
          "⟨n ± 1|H|n⟩ = −E_J/2",
          "cos φ = (Σ_n |n+1⟩⟨n| + |n⟩⟨n+1|) / 2",
        ], "The charge-basis matrix elements. All other elements are zero."),
        p("Real eigenstates spread over only a handful of charge states, so the infinite matrix can be cut off. I kept n from −20 to +20, a 41 × 41 matrix, and diagonalised it with numpy.linalg.eigvalsh. To check the cut-off, I repeated the calculation with n from −40 to +40 at E_J/E_C = 100, the most demanding case here: the lowest four energies agreed to the last printed digit. The recipe is short:"),
        ol(
          "Build the vector ns = −20, −19, …, 20.",
          "Put 4E_C(ns − n_g)² on the diagonal.",
          "Put −E_J/2 on the two diagonals just above and below.",
          "Call eigvalsh; the sorted eigenvalues are E0, E1, E2, …",
          "Repeat for many n_g between 0 and 1 to see how much each level moves with offset charge.",
        ),
        p("Two derived quantities matter for a qubit. The transition frequency f01 = (E1 − E0)/h is the frequency of the drive that flips the qubit. The anharmonicity α = (E2 − E1) − (E1 − E0) says how different the next step up the ladder is. If α were zero, every rung would be the same height and a pulse tuned to 0 → 1 would also drive 1 → 2, 2 → 3, and so on; the circuit would behave like a harmonic oscillator and no two levels could be singled out. The relative anharmonicity α_r = α/(E1 − E0) compares this difference with the transition itself."),
        p("A third quantity is the charge dispersion: how far a level moves as n_g sweeps from 0 to 1. Koch and colleagues define ε_m = E_m(n_g = 1/2) − E_m(n_g = 0) for level m. For the qubit, what matters is how far f01 moves, which is about |ε1| + |ε0| because the two levels move in opposite directions. I measured it directly as the peak-to-peak change of E1 − E0 over 401 values of n_g."),
        callout("Why n_g only matters between 0 and 1", "Shifting n_g by a whole number just relabels the charge states (n → n + 1), so every energy is periodic in n_g with period 1. The two special points are n_g = 0 and n_g = 1/2, where the levels reach their extremes. The old Cooper-pair box was run at n_g = 1/2, a ‘sweet spot’ where the slope with respect to n_g is zero, but the slope is not zero for long once a stray charge jumps."),
      ],
    },
    {
      id: "trade-off",
      heading: "The trade-off in numbers: charge dispersion against anharmonicity",
      blocks: [
        p("Here is the central calculation of the lesson. Fix E_C = 1 (so every energy is in units of E_C) and solve the 41 × 41 matrix for E_J/E_C = 1, 5, 20, 50 and 100. For each ratio, the table gives the qubit transition at n_g = 0, how much that transition moves as n_g varies, and the anharmonicity."),
        table(
          ["E_J/E_C", "(E1 − E0)/E_C at n_g = 0", "f01 swing over n_g, in E_C", "Swing / f01", "α/E_C at n_g = 0", "α_r = α/f01", "−(8E_J/E_C)^(−1/2)"],
          [
            ["1", "4.101", "3.10", "0.757", "−3.979", "−0.970", "−0.354"],
            ["5", "5.646", "1.07", "0.190", "−3.525", "−0.624", "−0.158"],
            ["20", "11.555", "1.74 × 10⁻²", "1.51 × 10⁻³", "−1.455", "−0.126", "−0.079"],
            ["50", "18.942", "3.96 × 10⁻⁵", "2.09 × 10⁻⁶", "−1.149", "−0.061", "−0.050"],
            ["100", "27.245", "2.51 × 10⁻⁸", "9.22 × 10⁻¹⁰", "−1.096", "−0.040", "−0.035"],
          ],
          "Charge-basis diagonalisation, n from −20 to 20, 401 values of n_g. The last column is the large-ratio formula of Koch and colleagues. QuantumAtlas calculation in NumPy 2.5.3."
        ),
        p("Read the swing column first. From E_J/E_C = 20 to 50 the frequency swing caused by offset charge falls by a factor of about 440; from 50 to 100 it falls by another factor of about 1,600. Each step multiplies the suppression rather than adding to it, which is the signature of an exponential. Now read the relative anharmonicity: from 20 to 50 it falls only by a factor of 2.1, and from 50 to 100 by a factor of 1.5. The qubit gets enormously quieter while staying almost as addressable."),
        p("Koch and colleagues derived the asymptotic forms of both effects. For the charge dispersion of level m they found (their Eq. 2.5):"),
        math([
          "ε_m ≈ (−1)^m E_C · (2^(4m+5)/m!) · √(2/π) · (E_J/2E_C)^(m/2 + 3/4) · e^(−√(8E_J/E_C))",
          "α ≈ −E_C,   α_r ≈ −(8E_J/E_C)^(−1/2)",
        ], "Large-ratio formulas from Koch and colleagues. The exponential factor e^(−√(8E_J/E_C)) is what makes the transmon insensitive to charge."),
        p("Adding |ε0| + |ε1| from this formula and comparing with the numerically exact swing gives a ratio of 1.37 at E_J/E_C = 20, 1.20 at 50 and 1.14 at 100. The formula overestimates a little, and it gets better as the ratio grows, which is what an asymptotic formula should do. At E_J/E_C = 1 and 5 it is off by factors of 3.6 and 2.2, because those ratios are not in its regime."),
        h3("The anharmonicity barrier"),
        p("Something interesting happens at small ratios. At n_g = 0 the anharmonicity is negative for every ratio in the table, but at n_g = 1/2, the old Cooper-pair box operating point, it is positive at small ratios (6.55 E_C at E_J/E_C = 1, 2.12 E_C at 5). Scanning the ratio in steps of 0.01, I found that α at n_g = 1/2 crosses zero at E_J/E_C ≈ 9.0. Koch and colleagues call this the anharmonicity barrier: near it, the circuit is momentarily almost harmonic at its operating point, and the minimum usable pulse length grows without bound. A transmon is a Cooper-pair box pushed well past this barrier, into the region where α settles towards −E_C."),
        diagram("energy-levels", "The transmon’s ladder: the lowest two levels form the qubit, and the next gap, 1 → 2, is smaller by |α| ≈ E_C, so a pulse at f01 is slightly off resonance with the 1 → 2 step. In a transmon the gaps shrink only by a few per cent per rung."),
        callout("What ‘exponentially suppressed’ buys in hertz", "With E_C/h = 250 MHz, the swings in the table become 776 MHz at E_J/E_C = 1, 268 MHz at 5, 4.35 MHz at 20, 9.9 kHz at 50 and 6.3 Hz at 100. A qubit whose frequency can jump by hundreds of megahertz is unusable for gates; one that can jump by a few kilohertz is usable, though not perfect, as the worked example below shows."),
      ],
    },
    {
      id: "oscillator-picture",
      heading: "The weakly anharmonic oscillator picture and its formulas",
      blocks: [
        p("Numerics answer every question, but a formula shows why. When E_J ≫ E_C the phase stays near φ = 0, so the cosine can be expanded: cos φ ≈ 1 − φ²/2 + φ⁴/24. Keeping only the φ² term gives a harmonic oscillator, with the junction acting as an inductor and the shunt as a capacitor. Its level spacing is the Josephson plasma frequency, √(8E_J E_C)/h. The φ⁴ term is a small negative correction that bends the ladder."),
        p("Blais and colleagues write this out with ladder operators. The phase becomes φ = (2E_C/E_J)^(1/4)(b + b†), so the size of the zero-point phase fluctuation is (2E_C/E_J)^(1/4). Inserting this into the quartic term and keeping only the terms that conserve the number of excitations gives a Kerr oscillator:"),
        math([
          "H ≈ 4E_C n² + (E_J/2) φ² − (E_J/24) φ⁴",
          "φ = (2E_C/E_J)^(1/4) (b + b†)",
          "H ≈ ħω_q b†b − (E_C/2) b†b†bb,   ħω_q = √(8E_J E_C) − E_C",
          "E_m ≈ −E_J + √(8E_C E_J)(m + 1/2) − (E_C/12)(6m² + 6m + 3)",
        ], "The first three lines follow Blais and colleagues (their Eqs. 22, 23 and 25); the last is the asymptotic level formula of Koch and colleagues (their Eq. 2.11). Blais and colleagues warn that the quartic approximation is only valid within a truncated set of low levels."),
        p("Differences of the last line give every transition in the ladder. The step from level m to m + 1 is √(8E_J E_C) − E_C(m + 1). So f01 = √(8E_J E_C) − E_C, f12 = √(8E_J E_C) − 2E_C, and each step is E_C lower than the one before: α ≈ −E_C. Dividing gives the relative anharmonicity α_r ≈ −E_C/√(8E_J E_C) = −(8E_J/E_C)^(−1/2), the last column of the earlier table. This is the whole trade-off in two lines: the anharmonicity is set by E_C alone, while the qubit frequency grows as √E_J, so a larger ratio makes the ladder relatively more even, but only as a square root."),
        example(
          "The formulas against the exact answer for E_C/h = 250 MHz, E_J/h = 12.5 GHz",
          "Plasma frequency: √(8 × 12.5 × 0.25) GHz = √25 GHz = 5.000 GHz.",
          "Approximate f01 = 5.000 − 0.250 = 4.750 GHz. Exact (41 × 41 matrix, n_g = 0): 4.7355 GHz, an error of 14.5 MHz, or 0.3%.",
          "Approximate f12 = 5.000 − 0.500 = 4.500 GHz. Exact: 4.4482 GHz.",
          "Approximate α = −250 MHz. Exact: 4.4482 − 4.7355 = −287.3 MHz, about 15% larger in size.",
          "Zero-point phase spread: (2 × 0.25/12.5)^(1/4) = 0.447 rad, small enough that the expansion of the cosine is reasonable but not exact; the next terms are what make |α| exceed E_C.",
          "QuantumAtlas calculation in NumPy 2.5.3.",
        ),
        table(
          ["Quantity", "Approximate formula", "Approximate value", "Exact (numerical)"],
          [
            ["f01", "√(8E_J E_C) − E_C", "4.750 GHz", "4.7355 GHz"],
            ["f12", "√(8E_J E_C) − 2E_C", "4.500 GHz", "4.4482 GHz"],
            ["f23", "√(8E_J E_C) − 3E_C", "4.250 GHz", "4.1272 GHz"],
            ["α = f12 − f01", "−E_C", "−250 MHz", "−287.3 MHz"],
            ["α_r = α/f01", "−(8E_J/E_C)^(−1/2)", "−0.050", "−0.061"],
          ],
          "Approximations against the charge-basis solution for the lesson’s illustrative transmon (E_J/E_C = 50). QuantumAtlas calculation."
        ),
        p("The size of the correction depends on the ratio. In the earlier table, α/E_C at n_g = 0 is −1.149 at E_J/E_C = 50, −1.096 at 100, and, from a further run, −1.064 at 200. It approaches −1 slowly. In practice, designers use the simple formulas to pick a starting point and then a numerical solver, often one that also includes the readout resonator, for the final numbers. Krantz and colleagues quote typical designs with |α| of 100 to 300 MHz and qubit frequencies of 3 to 6 GHz; the Blais review gives typical E_C/h of about 100 to 400 MHz."),
      ],
    },
    {
      id: "worked-example",
      heading: "Worked example: one transmon from capacitor to coherence budget",
      blocks: [
        p("Take the illustrative transmon from above, E_C/h = 250 MHz and E_J/h = 12.5 GHz, and follow it through the numbers an experimentalist would check. The ladder from the exact solution, measured from the ground state, is 0, 4.7355, 9.1837, 13.3108 and 17.0155 GHz for the first five levels."),
        example(
          "Spectroscopy, temperature and charge noise for the illustrative transmon",
          "Qubit drive frequency: f01 = 4.7355 GHz. The 1 → 2 transition sits 287.3 MHz lower, at 4.4482 GHz.",
          "A two-photon transition from |0⟩ straight to |2⟩ appears at half the 0 → 2 energy: 9.1837/2 = 4.5918 GHz, exactly midway between f01 and f12. Measuring f01 and this two-photon line is one common way to find α without preparing |1⟩ first.",
          "Thermal excitation: Krantz and colleagues quote dilution-refrigerator temperatures of about 20 mK. There k_B T/h = 0.417 GHz, so hf01/k_B T = 11.4 and the Boltzmann factor is e^(−11.4) = 1.1 × 10⁻⁵. If the qubit were really at the refrigerator temperature, about 1 in 89,000 preparations would start in |1⟩.",
          "Charge dispersion: as n_g sweeps from 0 to 1, E0 moves by 140 Hz and E1 by 9.77 kHz, so f01 moves by 9.91 kHz. Koch’s asymptotic formula gives 147 Hz and 11.8 kHz.",
          "What 9.91 kHz means: a frequency error δf makes the qubit phase drift by 2π·δf·t. Over 10 µs that is up to 0.62 rad; over 100 µs it is up to 6.2 rad, a full turn. So even at E_J/E_C = 50, a sudden jump of the offset charge matters for long experiments. This matches the remark of Krantz and colleagues that charge dispersion becomes relevant below a ratio of around 60.",
          "QuantumAtlas calculation in NumPy 2.5.3.",
        ),
        p("The three widgets below stand for a Ramsey experiment, the standard way to see a frequency error. A first π/2 pulse puts the qubit on the equator of the Bloch sphere; during a wait, any detuning δf rotates the state about z by φ = 2π·δf·t; a second π/2 pulse turns that phase into a population. Here the wait is written as an RZ gate with the accumulated phase. The simulator is noiseless, so each widget shows a fixed, known phase, not random noise."),
        circuit({
          title: "Ramsey with a 4.35 MHz offset for 57 ns (an E_J/E_C = 20 device)",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2)], [g.RZ(0, Math.PI / 2)], [g.RX(0, Math.PI / 2)]],
          shots: 1024,
          predict: "At E_J/E_C = 20 and E_C/h = 250 MHz, a full swing of n_g moves f01 by 4.35 MHz. Over a 57.4 ns wait that is a phase of π/2. With no phase error the two π/2 pulses add to a π pulse and every shot reads 1. What fraction reads 1 now?",
          explain: "About half the shots read 1, since P(1) = cos²(φ/2) = cos²(π/4) = 0.5. A single stray charge jump has turned a deterministic outcome into a coin toss within 57 ns. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The same Ramsey wait for an E_J/E_C = 50 transmon",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2)], [g.RZ(0, 0.0036)], [g.RX(0, Math.PI / 2)]],
          shots: 1024,
          predict: "At E_J/E_C = 50 the worst-case swing is 9.91 kHz, so the same 57.4 ns wait builds up only 0.0036 rad. How many of 1,024 shots should read 0?",
          explain: "Essentially none: P(1) = cos²(0.0018) = 0.999997, so a run of 1,024 shots almost always shows 1 every time. Charge noise that ruined the previous device is invisible on this timescale. QuantumAtlas simulation.",
        }),
        circuit({
          title: "A spin echo cancels a static offset",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2)], [g.RZ(0, Math.PI / 2)], [g.RX(0, Math.PI)], [g.RZ(0, Math.PI / 2)], [g.RX(0, Math.PI / 2)]],
          shots: 1024,
          predict: "Now the wait is split in two with a π pulse in the middle, and the same phase π/2 builds up in each half. Without any phase, the pulses add to 2π and the qubit returns to |0⟩. What does the π/2 phase do here?",
          explain: "Every shot reads 0, exactly as with no phase at all. The π pulse reverses the sign of the phase picked up in the first half, so the second half undoes it. This is why slowly drifting offset charge does less damage in echo experiments than in Ramsey experiments. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "speed-limit",
      heading: "Why weak anharmonicity limits gate speed: leakage to |2⟩",
      blocks: [
        p("A transmon is driven by microwave pulses at f01. A pulse of duration τ is not a single frequency: its spectrum has a width of roughly 1/τ. If that width becomes comparable to |α|, the pulse also contains power at f12, and population that has reached |1⟩ can be pushed on to |2⟩. That is leakage: the state leaves the two-level space that the computer assumes. Leakage is worse than an ordinary gate error because later gates and most error-correcting codes are not designed to handle a third level."),
        p("Koch and colleagues turn this into an estimate of the shortest usable pulse, τ_p ∼ 1/|ω01 α_r|, which is just 1/|α| in angular-frequency units. Their example: for a 10 ns pulse on a qubit near 10 GHz, the relative anharmonicity must satisfy |α_r| ≳ 1/(200π) ≈ 0.0016. Using α_r ≈ −(8E_J/E_C)^(−1/2), this caps the ratio at about 49,000, the origin of the transmon window 20 ≲ E_J/E_C ≪ 5 × 10⁴ in their paper. Real designs sit near the bottom of that window because gates are wanted much faster than 10 ns would allow at the top."),
        math([
          "τ_p ∼ 1/|ω01 α_r| = 1/|2π α|",
          "|α| = 287.3 MHz  ⇒  1/(2π|α|) = 0.55 ns,  1/|α| = 3.5 ns",
        ], "The speed limit for the illustrative transmon. Useful pulses must be several times longer than these scales."),
        h3("A three-level simulation"),
        p("To see the scale, I simulated the lowest three levels in a frame rotating at f01. The Hamiltonian is H/ħ = 2πα|2⟩⟨2| + (Ω(t)/2)(a + a†), where a has matrix elements ⟨0|a|1⟩ = 1 and ⟨1|a|2⟩ = √2, the harmonic-oscillator ratio that Motzoi and colleagues also use (their λ = √2). The pulse is a Gaussian with σ = τ/4, shifted down so it starts and ends at zero, scaled to give a π rotation, and α = −287.3 MHz. The time evolution was built from 4,000 small exact steps. The table reports the population left in |2⟩ after a π pulse that starts in |0⟩."),
        table(
          ["Pulse length τ", "Leakage to |2⟩, plain Gaussian", "Leakage starting in |1⟩"],
          [
            ["2 ns", "0.56", "0.12"],
            ["4 ns", "0.17", "0.080"],
            ["6 ns", "1.5 × 10⁻²", "1.4 × 10⁻²"],
            ["10 ns", "2.7 × 10⁻⁴", "3.5 × 10⁻⁴"],
            ["20 ns", "1.6 × 10⁻⁵", "1.8 × 10⁻⁵"],
          ],
          "Leakage after a Gaussian π pulse on a three-level transmon with α = −287.3 MHz, no decoherence. QuantumAtlas calculation in NumPy 2.5.3."
        ),
        p("Below about 5 ns the pulse is simply unusable: at 2 ns more than half the population ends in |2⟩. Between 6 and 20 ns the leakage falls by about a factor of 1,000. Each doubling of the duration helps a lot, but slower gates cost coherence, because every nanosecond spent on a gate is a nanosecond in which T1 and T2 act. The leakage numbers here also ignore a second effect of the third level: even without leaving the qubit space, the nearby |2⟩ shifts the |1⟩ energy during the pulse (an AC Stark shift), which shows up as a phase error. Both effects motivated DRAG."),
        callout("Why not just make |α| bigger?", "|α| ≈ E_C, so a bigger anharmonicity means a bigger E_C, a smaller capacitor, and, for a fixed frequency, a smaller E_J/E_C. That brings back charge dispersion exponentially. The transmon’s design point is a compromise, and the better strategy turned out to be smarter pulses rather than a larger E_C."),
      ],
    },
    {
      id: "drag",
      heading: "DRAG: cancelling leakage with a second quadrature",
      blocks: [
        p("In 2009 Motzoi, Gambetta, Rebentrost and Wilhelm proposed a fix that needs no extra hardware. A microwave drive has two quadratures, in-phase (x) and out-of-phase (y), which the control electronics can shape independently. Their idea, now called DRAG, adds to the main x pulse a y pulse proportional to its time derivative, scaled by the anharmonicity. To first order, the y term cancels the drive’s coupling to |2⟩ that the fast edges of the x pulse would otherwise cause. A second part of the recipe, a time-dependent detuning of the drive, removes the phase error from the AC Stark shift."),
        math([
          "Ω_y(t) = −Ω̇_x(t) / Δ",
          "δ(t) = (λ² − 4) Ω_x(t)² / (4Δ)",
          "Δ = 2π·α (the anharmonicity in angular units),  λ = √2",
        ], "The first-order DRAG controls of Motzoi and colleagues (their Eq. 9), in this lesson’s notation. Δ is negative for a transmon, so the sign of the y pulse follows."),
        p("Motzoi and colleagues used λ = √2 and Δ = 2π × (−400 MHz), which they call typical of phase and transmon qubits. They report that a plain Gaussian pulse has an error of 1% at a gate time of 6 ns, and that DRAG reduces the error by orders of magnitude, four orders at 6 ns in their example. Their abstract concludes that even weak anharmonicity is sufficient and is generally not a limiting factor for gates."),
        p("I added the y quadrature, Ω_y = −Ω̇_x/(2πα), to the three-level simulation above, keeping everything else the same. I did not add the detuning term, so this column shows the leakage part of DRAG only; the remaining in-subspace phase error would be removed by the detuning term or, in practice, by calibration."),
        table(
          ["Pulse length τ", "Leakage, plain Gaussian", "Leakage, Gaussian + DRAG quadrature", "Improvement"],
          [
            ["2 ns", "0.56", "0.13", "4×"],
            ["4 ns", "0.17", "4.5 × 10⁻³", "38×"],
            ["6 ns", "1.5 × 10⁻²", "6.0 × 10⁻⁵", "250×"],
            ["10 ns", "2.7 × 10⁻⁴", "1.4 × 10⁻⁶", "180×"],
            ["20 ns", "1.6 × 10⁻⁵", "1.1 × 10⁻¹⁰", "about 1.5 × 10⁵×"],
          ],
          "Leakage to |2⟩ after a π pulse from |0⟩, α = −287.3 MHz, no decoherence. QuantumAtlas calculation in NumPy 2.5.3."
        ),
        p("Two features stand out. First, DRAG moves the usable range down: with the derivative term, a 6 ns pulse leaks less than a plain 20 ns pulse. Second, at 2 ns DRAG barely helps, because the correction is first order in Ω̇/α and that expansion fails once the pulse is shorter than about 1/|α| = 3.5 ns. Krantz and colleagues list DRAG, alongside a large enough |α|, as the way higher levels are kept out of the dynamics, while reminding the reader that those levels physically exist and must be considered in design and control. The Control Electronics lesson takes up how such shaped pulses are actually generated."),
      ],
    },
    {
      id: "tunable",
      heading: "Tunable transmons: replacing the junction with a SQUID",
      blocks: [
        p("A fixed junction gives a fixed E_J and so a fixed frequency. Replacing it with two junctions in a small loop, a SQUID, makes E_J depend on the magnetic flux Φ through the loop, which a nearby current line can set. Krantz and colleagues give the effective Josephson energy for junctions E_J1 and E_J2 (their Eqs. 21 and 22):"),
        math([
          "E_J(Φ) = E_JΣ √(cos²(πΦ/Φ0) + d² sin²(πΦ/Φ0))",
          "E_JΣ = E_J1 + E_J2,   d = (γ − 1)/(γ + 1),   γ = E_J2/E_J1",
          "Symmetric loop (d = 0): E_J(Φ) = E_JΣ |cos(πΦ/Φ0)|",
        ], "The frequency then follows f01 ≈ √(8E_J(Φ)E_C) − E_C."),
        p("Tunability is useful: qubits can be moved apart to avoid unwanted interactions and brought together for two-qubit gates. Blais and colleagues note that the transmon frequency can be tuned by as much as 1 GHz in as little as 10 to 20 ns. The price is a new noise channel. Superconducting circuits suffer from slow, random flux noise, and if f01 depends on Φ, that noise becomes frequency noise. The sensitivity is the slope df01/dΦ."),
        table(
          ["Φ/Φ0", "f01, symmetric SQUID (exact)", "Slope df01/dΦ", "Shift from a 10 µΦ0 flux error"],
          [
            ["0", "4.7355 GHz", "0 (sweet spot)", "about 1 Hz (second order)"],
            ["0.1", "4.6112 GHz", "−2.49 GHz per Φ0", "25 kHz"],
            ["0.2", "4.2308 GHz", "−5.13 GHz per Φ0", "51 kHz"],
            ["0.25", "3.9367 GHz", "−6.60 GHz per Φ0", "66 kHz"],
            ["0.4", "2.5055 GHz", "−13.4 GHz per Φ0", "134 kHz"],
          ],
          "Symmetric SQUID transmon with E_JΣ/h = 12.5 GHz and E_C/h = 250 MHz. Frequencies from the charge-basis solution; slopes from the approximate formula. The 10 µΦ0 error is an illustration, not a measured noise level. QuantumAtlas calculation."
        ),
        p("At Φ = 0 the slope vanishes, so small flux errors shift the frequency only through the curvature, −24.7 GHz per Φ0², giving about 1 Hz for 10 µΦ0. Operating there is the flux sweet spot. Koch and colleagues estimated, for their assumed noise level, a flux-noise dephasing time of roughly a microsecond away from the sweet spot and about 3.6 ms at it, and concluded that a transmon at the sweet spot should be limited mainly by relaxation. Asymmetric junctions are the other defence: with γ = 3 (d = 0.5) the illustrative qubit tunes only from 4.75 GHz down to 3.29 GHz (approximate formula), but the slope at Φ = Φ0/4 drops from −6.60 to −4.19 GHz per Φ0. Blais and colleagues state the general rule: larger asymmetry means a smaller tuning range and less susceptibility to flux noise."),
      ],
    },
    {
      id: "fixed-frequency",
      heading: "Fixed-frequency transmons and the cross-resonance gate",
      blocks: [
        p("The alternative is to give up tunability on the qubits entirely. A single-junction transmon has no flux loop, so flux noise does not move its frequency at all. Two-qubit gates must then be made with microwaves alone. In 2011 Chow and colleagues demonstrated such a gate for superconducting qubits that, in their words, were fixed in frequency at optimal bias points: one qubit is driven at the other qubit’s transition frequency, and the strength of the interaction is set by the amplitude of that drive. That early demonstration reported a maximal concurrence of 0.88 and a process-tomography gate fidelity of 81%."),
        p("This cross-resonance interaction, refined with echo sequences, became the basis of fixed-frequency transmon architectures such as the one studied by Hertzberg and colleagues below. Qiskit exposes its echoed form as ECRGate, which its documentation describes as an echoed cross-resonance gate, maximally entangling, equal to (1/√2)(IX − XY), convertible to a CNOT with single-qubit rotations, with the echo cancelling interaction terms other than ZX. When a circuit is compiled for hardware with this native gate, CNOTs are rewritten in terms of it."),
        p("Fixed frequencies bring their own problem. The frequency of each transmon is set during fabrication by the junction’s E_J, and junctions cannot be made perfectly identical. Since f01 ∝ √E_J to a good approximation, a fractional spread in E_J becomes half that fractional spread in frequency: δf ≈ (1/2)·√(8E_J E_C)·(δE_J/E_J)."),
        example(
          "How junction spread becomes frequency spread",
          "Suppose, as an illustration, the junction energy comes out 2% off target on the lesson’s transmon.",
          "δf ≈ 0.5 × 5.000 GHz × 0.02 = 50 MHz.",
          "With an anharmonicity of 287 MHz and neighbours deliberately placed at a few hundred megahertz from one another, a 50 MHz random error is enough to land some pairs on top of each other, or on top of a neighbour’s 1 → 2 transition. QuantumAtlas calculation.",
        ),
        p("IBM researchers Hertzberg and colleagues (npj Quantum Information, 2021) studied exactly this for fixed-frequency architectures built from transmons and cross-resonance gates. Their abstract identifies several types of frequency collision, uses statistical modelling to estimate the chance of a collision-free lattice as a function of frequency precision, and states that without post-fabrication tuning that chance quickly approaches zero as lattices grow. They report adjusting qubit frequencies after fabrication by laser annealing the junctions, with a nearly tenfold improvement in the precision of setting frequencies, enough for collision-free lattices with favourable yield."),
      ],
    },
    {
      id: "coherence-materials",
      heading: "Coherence and materials: where the transmon now stands",
      blocks: [
        p("Once charge noise is suppressed and the qubit sits at a flux sweet spot, or has no flux loop, the main limit is energy relaxation, T1. Most of it comes from microscopic defects in the surfaces and interfaces of the metal and substrate rather than from the circuit design. Place and colleagues (2020 preprint) addressed this by replacing niobium with tantalum in otherwise conventional two-dimensional transmons. Their abstract argues that losses come from uncontrolled surfaces, interfaces and contaminants rather than from the bulk materials."),
        table(
          ["Quantity reported by Place and colleagues", "Value"],
          [
            ["Best device, peak T1", "0.36 ± 0.01 ms"],
            ["Best device, time-averaged T1", "0.30 ms (303 ± 32 µs)"],
            ["Average T1 over all tantalum devices", "0.23 ms"],
            ["Best device, T2 echo / T2 with CPMG decoupling", "0.20 ms / 0.38 ms"],
            ["Niobium comparison device, T1", "79 ± 1 µs (another 23 ± 1 µs)"],
            ["Transmon frequencies", "3.1 to 5.5 GHz"],
            ["Highest listed quality factor", "7.1 million"],
            ["Base temperature", "about 9 to 20 mK"],
          ],
          "Authors’ reported values from the paper’s main text and supplementary table, as read on 21 December 2026. The abstract reports improved lifetimes across seventeen devices."
        ),
        p("A quality factor relates T1 to frequency: Q = 2π·f·T1. As a consistency check of my own, the reported Q of 7.1 million and time-averaged T1 of 303 µs imply f = 7.1 × 10⁶ / (2π × 303 µs) = 3.73 GHz, inside the reported 3.1 to 5.5 GHz range. For the lesson’s 4.74 GHz illustrative qubit, a T1 of 0.3 ms would correspond to Q ≈ 8.9 million. These numbers are a 2020 snapshot from one group; T1 values vary from qubit to qubit and drift over time, which the T1, T2 and Decoherence lesson treats in detail."),
        callout("What the transmon has not solved", "Charge insensitivity does not protect a transmon from energy loss to materials or from leakage. Its weak anharmonicity remains a design constraint that pulse shaping manages rather than removes."),
      ],
    },
    {
      id: "fluxonium",
      heading: "A brief comparison with fluxonium",
      blocks: [
        p("The fluxonium, introduced by Manucharyan, Koch, Glazman and Devoret in 2009, takes a different route to charge insensitivity. Instead of a large capacitor, the small junction is shunted by a large inductance made from a series array of bigger junctions, so every island is connected through at least one large junction; their abstract describes the result as insensitive to offset charges while keeping the anharmonic spectrum of a single Cooper-pair circuit. Its lowest transition can sit far below the transmon’s, as the device in the table shows."),
        table(
          ["Quantity", "Lesson’s illustrative transmon", "Fluxonium of Somoroff et al. (reported)"],
          [
            ["f01", "4.7355 GHz", "163 MHz"],
            ["f12", "4.4482 GHz", "4.88 GHz"],
            ["f12 / f01", "0.94", "about 30"],
            ["Thermal |1⟩ population at an illustrative 20 mK", "1.1 × 10⁻⁵", "0.40"],
            ["Reported coherence", "(not a real device)", "average T1 1.20 ms; Ramsey T2* 1.48 ms"],
            ["Reported single-qubit gates", "—", "80 ns pulses, average fidelity 0.99991"],
          ],
          "Fluxonium values are those reported by Somoroff and colleagues (arXiv 2021), with E_J/h = 5.57 GHz, E_C/h = 1.08 GHz and E_L/h = 0.64 GHz. Ratios and thermal populations computed here. QuantumAtlas calculation."
        ),
        p("The comparison shows the opposite trade. The fluxonium’s ladder is very uneven, with f12 about 30 times f01, so a drive on the qubit transition is far from every other transition and leakage is much less of a design constraint than for a transmon, whose f12 is only 6% below f01. But at 163 MHz, hf/k_BT at 20 mK is only 0.39, so a two-level thermal estimate puts 40% of the population in |1⟩; a qubit like this cannot rely on simply cooling down to start in |0⟩. The reported device also shows that a slow transition and long coherence can coexist with high single-qubit fidelity. The transmon’s strengths are its simple circuit and the large body of engineering built around it; the fluxonium is one of the circuits being developed alongside it."),
      ],
    },
    {
      id: "practice",
      heading: "Practice",
      blocks: [
        check(
          ["A transmon has E_C/h = 200 MHz and E_J/h = 16 GHz. Estimate f01 and α.", "√(8 × 16 × 0.2) = √25.6 = 5.06 GHz, so f01 ≈ 5.06 − 0.20 = 4.86 GHz and α ≈ −200 MHz. E_J/E_C = 80. The exact charge-basis values are 4.851 GHz and −222 MHz, so |α| is 11% larger than E_C."],
          ["What total capacitance gives E_C/h = 200 MHz?", "C = e²/(2hE_C) = (1.602 × 10⁻¹⁹)² / (2 × 6.626 × 10⁻³⁴ × 2 × 10⁸) = 96.9 fF."],
          ["Why does doubling E_J/E_C from 50 to 100 help charge noise far more than it hurts addressability?", "The charge swing scales as e^(−√(8E_J/E_C)) and fell by about 1,600 in our table, while α_r scales as (E_J/E_C)^(−1/2) and fell only from −0.061 to −0.040."],
          ["Write the charge-basis matrix elements of H.", "Diagonal: 4E_C(n − n_g)². Nearest neighbours: −E_J/2, because cos φ = (e^(iφ) + e^(−iφ))/2 and e^(±iφ) shifts n by ±1."],
          ["A frequency offset of 10 kHz persists for 25 µs. What Ramsey phase accumulates, and what would an echo do?", "φ = 2π × 10⁴ × 2.5 × 10⁻⁵ = 1.57 rad, about π/2, so P(1) would drop to about 0.5. A π pulse halfway reverses the first half’s phase and cancels a constant offset."],
          ["Using Koch’s estimate τ_p ∼ 1/|2πα|, compare the speed limits for α = −200 MHz and −300 MHz.", "0.80 ns and 0.53 ns. Practical pulses must be several times longer; our simulation needed about 6 ns for 1.5% leakage at α = −287 MHz."],
          ["What does the DRAG y quadrature look like for a Gaussian x pulse?", "It is −Ω̇_x/Δ: an antisymmetric pulse, positive on one edge and negative on the other, zero at the centre, with amplitude growing as |α| shrinks."],
          ["A symmetric SQUID transmon is parked at Φ = 0.25Φ0 with slope −6.60 GHz per Φ0. What frequency shift does a 5 µΦ0 error cause, and how would you avoid it?", "6.60 × 10⁹ × 5 × 10⁻⁶ = 33 kHz. Park at the Φ = 0 sweet spot, or use asymmetric junctions to reduce the slope."],
          ["If E_J comes out 3% high on a transmon with √(8E_J E_C)/h = 5 GHz, how far does f01 move?", "δf ≈ 0.5 × 5 GHz × 0.03 = 75 MHz upward. On a fixed-frequency chip this cannot be tuned away by flux, which is why post-fabrication junction trimming matters."],
          ["Why would a 163 MHz fluxonium at 20 mK start in |1⟩ much more often than a 4.7 GHz transmon?", "hf/k_BT is 0.39 instead of 11.4. The two-level thermal population 1/(1 + e^(hf/k_BT)) is 0.40 instead of 1.1 × 10⁻⁵."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Charge insensitive qubit design derived from the Cooper pair box", url: "https://arxiv.org/pdf/cond-mat/0703002", publisher: "J. Koch et al., arXiv:cond-mat/0703002 (2007)", note: "Opened 21 December 2026 (full text PDF). Checked: the Hamiltonian 4E_C(n − n_g)² − E_J cos φ with E_C = e²/2C_Σ; the charge-dispersion formula (Eq. 2.5) with the factor e^(−√(8E_J/E_C)); the asymptotic levels (Eq. 2.11); α ≈ −E_C and α_r ≈ −(8E_J/E_C)^(−1/2); the anharmonicity barrier near E_J/E_C ≈ 9; τ_p ∼ |ω01 α_r|⁻¹ with the 10 ns, 1/(200π) example and the window 20 ≲ E_J/E_C ≪ 5 × 10⁴; flux-noise dephasing estimates of about 1 µs off and 3.6 ms at the sweet spot." },
    { title: "A Quantum Engineer’s Guide to Superconducting Qubits", url: "https://arxiv.org/pdf/1904.06560", publisher: "P. Krantz, M. Kjaergaard, F. Yan, T. P. Orlando, S. Gustavsson, W. D. Oliver, DOI 10.1063/1.5089550, arXiv:1904.06560", note: "Opened 21 December 2026 (full text PDF). Checked: transmon Hamiltonian and the remark that the factor 4 is historical; E_J = I_c Φ0/2π; design target E_J/E_C ≥ 50 and charge dispersion relevant below about 60; α designed at 100 to 300 MHz; qubit frequencies 3 to 6 GHz; T ≈ 20 mK; SQUID formulas with asymmetry d (Eqs. 21 and 22); DRAG named as a control technique against higher levels." },
    { title: "Circuit quantum electrodynamics", url: "https://arxiv.org/pdf/2005.12667", publisher: "A. Blais, A. L. Grimsmo, S. M. Girvin, A. Wallraff, Rev. Mod. Phys. 93, 025005 (2021), arXiv:2005.12667", note: "Opened 21 December 2026 (full text PDF). Checked: transmon Hamiltonian (Eq. 20); quartic expansion (Eq. 22); φ = (2E_C/E_J)^(1/4)(b + b†) (Eq. 23); Kerr form with ħω_q = √(8E_C E_J) − E_C (Eq. 25) and the warning that it is valid only in a truncated space; typical E_J/E_C of 20 to 80 and E_C/h of 100 to 400 MHz; tuning by up to 1 GHz in 10 to 20 ns; larger asymmetry gives less tunability and less flux-noise sensitivity." },
    { title: "Simple pulses for elimination of leakage in weakly nonlinear qubits", url: "https://arxiv.org/pdf/0901.0534", publisher: "F. Motzoi, J. M. Gambetta, P. Rebentrost, F. K. Wilhelm, Phys. Rev. Lett. 103, 110501 (2009), arXiv:0901.0534", note: "Opened 21 December 2026 (full text PDF). Checked: the DRAG quadrature E_y = −Ė_x/Δ and detuning correction (λ² − 4)E_x²/(4Δ) (Eq. 9); Δ = ω2 − 2ω1; example parameters λ = √2 and Δ = 2π(−400 MHz); Gaussian error of 1% at 6 ns; reduction by orders of magnitude (4 at 6 ns); the abstract’s conclusion that weak anharmonicity is generally not limiting." },
    { title: "New material platform for superconducting transmon qubits with coherence times exceeding 0.3 milliseconds", url: "https://arxiv.org/pdf/2003.00024", publisher: "A. P. M. Place et al., DOI 10.1038/s41467-021-22030-5, arXiv:2003.00024", note: "Opened 21 December 2026 (full text PDF). Checked: tantalum in place of niobium; peak T1 0.36 ms and time-averaged 0.30 ms on the best device; average T1 0.23 ms; T2 echo 0.20 ms and CPMG 0.38 ms; niobium devices at 79 µs and 23 µs; frequencies 3.1 to 5.5 GHz; Q of 7.1 million in the supplementary table; base temperature 9 to 20 mK; seventeen devices in the abstract." },
    { title: "A simple all-microwave entangling gate for fixed-frequency superconducting qubits", url: "https://arxiv.org/abs/1106.0553", publisher: "J. M. Chow et al., Phys. Rev. Lett. 107, 080502 (2011), arXiv:1106.0553", note: "Opened 21 December 2026 (abstract page). Checked: qubits fixed in frequency at optimal bias points; gate tuned by the amplitude of a microwave drive on one qubit at the other’s transition frequency; maximal concurrence 0.88; process-tomography gate fidelity 81%." },
    { title: "ECRGate", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/1.4/qiskit.circuit.library.ECRGate", publisher: "IBM Quantum, Qiskit API documentation (version 1.4)", note: "Opened 21 December 2026. Checked: described as an echoed cross-resonance gate; maximally entangling; operator (1/√2)(IX − XY); convertible to a CNOT with single-qubit pre-rotations; the echo suppresses interaction terms other than ZX." },
    { title: "Laser-annealing Josephson junctions for yielding scaled-up superconducting quantum processors", url: "https://research.ibm.com/publications/laser-annealing-josephson-junctions-for-yielding-scaled-up-superconducting-quantum-processors", publisher: "J. B. Hertzberg et al., npj Quantum Information (2021), IBM Research publication page", note: "Opened 21 December 2026. Checked the authors, date and abstract: fixed-frequency qubit architectures; frequency collisions in a transmon and cross-resonance architecture; statistical modelling of collision-free lattices; without post-fabrication tuning the probability of a workable lattice approaches zero; a nearly tenfold improvement in frequency-setting precision." },
    { title: "Fluxonium: single Cooper pair circuit free of charge offsets", url: "https://arxiv.org/abs/0906.0831", publisher: "V. E. Manucharyan, J. Koch, L. Glazman, M. H. Devoret, Science (2009), arXiv:0906.0831", note: "Opened 21 December 2026 (abstract page). Checked: small junction shunted by the kinetic inductance of a series array of large junctions; every island connected through at least one large junction; insensitive to offset charges while keeping an anharmonic spectrum." },
    { title: "Millisecond coherence in a superconducting qubit", url: "https://arxiv.org/pdf/2103.08578", publisher: "A. Somoroff, Q. Ficheux, R. A. Mencia, H. Xiong, R. V. Kuzmin, V. E. Manucharyan, arXiv:2103.08578 (2021)", note: "Opened 21 December 2026 (full text PDF). Checked: fluxonium with ω01/2π = 163 MHz; E_J/h = 5.57 GHz, E_C/h = 1.08 GHz, E_L/h = 0.64 GHz; 1 → 2 transition at 4.88 GHz; averaged T1 = 1.20 ms; Ramsey T2* = 1.48 ms; 80 ns pulses; average single-qubit gate fidelity 0.99991." },
  ],
};
