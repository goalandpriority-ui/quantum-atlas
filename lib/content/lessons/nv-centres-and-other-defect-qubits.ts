import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const nvCentresAndOtherDefectQubitsLesson: Lesson = {
  slug: "nv-centres-and-other-defect-qubits",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "NV Centres and Other Defect Qubits",
  seoTitle: "NV Centres and Other Defect Qubits: the Diamond Spin Triplet, D ≈ 2.87 GHz, ODMR Dips at D ± γB, Optical Readout, ¹³C Registers, Remote Entanglement, Magnetometry, and SiV, SiC, Rare-Earth and T-Centre Defects, with Worked Numbers",
  description:
    "How a single missing atom next to a nitrogen atom in diamond becomes a qubit: the NV centre’s structure and spin-1 ground state, the zero-field splitting D ≈ 2.87 GHz, ODMR dip positions f = D ± γB with γ ≈ 28.03 GHz/T computed, optical initialisation and spin-dependent fluorescence with a photon-counting readout model, Ramsey and echo sequences, the 10-qubit ¹³C register of Bradley and colleagues, the loophole-free Bell test of Hensen and colleagues, the three-node network of Pompili and colleagues, a derivation of magnetometer sensitivity, the 3–5% zero-phonon-line problem and Purcell enhancement, and what opened papers show for SiV centres, SiC divacancies, ytterbium ions and silicon T centres.",
  intro: [
    "A diamond is a near-perfect lattice of carbon atoms. Replace one carbon with a nitrogen atom, remove the carbon next to it, and the resulting nitrogen-vacancy (NV) centre traps a few electrons in a tiny, molecule-like pocket inside the crystal. Those electrons have a spin that can be set with green light, flipped with microwaves and read out by counting the red photons the defect emits. All of this works, in a basic form, at room temperature.",
    "That combination has let NV centres host a loophole-free Bell test across 1.3 km, a ten-qubit spin register and a three-node quantum network, and it makes them sensitive magnetic-field sensors. Yet nobody is building a thousand-qubit processor out of NV centres, and this lesson explains why with numbers: the defect sends only a few percent of its light into the useful colour, its neighbouring nuclear spins sit wherever chance put them, and links between defects are measured in events per second or per hour.",
    "The lesson works from the spin Hamiltonian upwards, computing resonance lines, readout statistics, magnetometer sensitivity, carbon-13 odds and the efficiency chain behind remote entanglement. It then looks at four other defect families, the silicon-vacancy centre in diamond, the divacancy in silicon carbide, rare-earth ions in crystals and the T centre in silicon, reporting only what the opened papers show. Device numbers are the authors’ reported values at the date of each paper; numbers I chose myself are labelled as illustrations.",
  ],
  youWillLearn: [
    "What an NV centre is in the diamond lattice, why it has two charge states, and which optical lines belong to each.",
    "How the spin-1 ground state works, why the zero-field splitting D ≈ 2.87 GHz exists, and how to predict ODMR dips at f = D ± γB, including what happens when the field is tilted.",
    "How green light initialises the spin into m_s = 0 and how spin-dependent fluorescence reads it out, with a photon-counting model of readout quality.",
    "How Ramsey and echo sequences turn a magnetic field into a measurable phase, and how to derive the sensitivity of an NV magnetometer.",
    "How nearby ¹³C and ¹⁴N nuclear spins become a multi-qubit register, using the 10-qubit device of Bradley and colleagues as the worked case.",
    "How two distant NV centres are entangled with photons, what the Hensen Bell test and the Pompili three-node network achieved, and why the success rates are so low.",
    "What the SiV centre, the SiC divacancy, rare-earth ions and the silicon T centre offer and where each still falls short.",
    "Why defect qubits are strong as sensors and network nodes but scale poorly as general-purpose processors.",
  ],
  prerequisites: [
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "spin-and-stern-gerlach", title: "Spin and the Stern–Gerlach Experiment" },
  ],
  next: [
    { slug: "topological-qubits-claims-and-status", title: "Topological Qubits: Claims and Status" },
    { slug: "quantum-networking-fundamentals", title: "Quantum Networking Fundamentals" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every formula and calculated value (photon energies, the gyromagnetic ratio, the spin-1 eigenvalues and ODMR line positions including tilted fields, thermal populations, the Ramsey and echo sequences, the photon-counting readout model, magnetometer sensitivities, dipole fields, ¹³C binomial probabilities, GHZ extrapolations, light-travel times, efficiency chains, Purcell-enhanced zero-phonon fractions and phonon occupations) was checked in NumPy 2.5.3 (QuantumAtlas calculation). Circuit widgets are QuantumAtlas simulations, which are noiseless. Each reference below was opened on 21 December 2026, and its note says what was checked there. Hardware figures are the authors’ reported values at the date of each source, not rankings.",
  sections: [
    {
      id: "what-is-an-nv-centre",
      heading: "A missing atom that behaves like a molecule",
      blocks: [
        p("Pure diamond is transparent because its electrons are tightly bound: it takes far more energy than a visible photon carries to free one. A point defect breaks that perfection in one spot. The NV centre, as Doherty and colleagues define it in their review, is a substitutional nitrogen atom paired with a lattice vacancy, with the pair oriented along one of the four [111] directions of the crystal. The defect has threefold rotational symmetry about that axis, written C3v. Because the electrons involved are bound to a few atoms rather than spread through a band, the defect has discrete energy levels with spacings that fall in the visible range, inside a host that is otherwise transparent to that light."),
        p("The defect comes in two charge states that matter, neutral NV⁰ and negatively charged NV⁻. Only NV⁻ has the spin properties used for qubits and sensing, so throughout this lesson ‘NV centre’ means NV⁻. The review lists their optical zero-phonon lines, the sharp lines emitted when no lattice vibration is created along with the photon: 1.945 eV (637 nm) for NV⁻ and 2.156 eV (575 nm) for NV⁰. A third line, at 1.190 eV (1,042 nm) in the infrared, belongs to NV⁻ and is seen only while the centre is illuminated, because it connects two states that are populated only during optical cycling."),
        example(
          "Checking the line positions with E = hc/λ",
          "A photon’s energy and wavelength are linked by λ = hc/E. With h = 6.62607015 × 10⁻³⁴ J s, c = 299,792,458 m/s and 1 eV = 1.602176634 × 10⁻¹⁹ J (all exact SI values), hc = 1.98645 × 10⁻²⁵ J m.",
          "NV⁻: E = 1.945 eV = 3.1162 × 10⁻¹⁹ J, so λ = 1.98645 × 10⁻²⁵ / 3.1162 × 10⁻¹⁹ = 637.5 nm, matching the quoted 637 nm.",
          "NV⁰: E = 2.156 eV gives λ = 575.1 nm, matching 575 nm. The infrared line, 1.190 eV, gives 1,041.9 nm, matching 1,042 nm.",
          "The 62 nm gap between the two visible lines is what lets an experiment tell the charge states apart with a colour filter. QuantumAtlas calculation.",
        ),
        table(
          ["Property", "NV⁻ (the qubit)", "Reported by"],
          [
            ["Structure", "Substitutional N plus a neighbouring vacancy along [111]; C3v symmetry", "Doherty et al. review"],
            ["Ground state", "Spin triplet (S = 1), labelled ³A₂", "Doherty et al. review"],
            ["Zero-field splitting D", "About 2.88 GHz in the overview; about 2.87 GHz at room temperature", "Doherty et al. review"],
            ["Electron g-factor", "About 2.0028, nearly isotropic", "Doherty et al. review"],
            ["Optical zero-phonon line", "1.945 eV, 637 nm", "Doherty et al. review"],
            ["Share of light in the zero-phonon line", "3–5% (Debye–Waller factor)", "Chu and Lukin"],
            ["Room-temperature T₂", "Above 1.8 ms in highly engineered samples", "Doherty et al. review"],
            ["Natural ¹³C abundance in the host", "1.1%", "Doherty et al. review"],
          ],
          "Key NV⁻ properties used in this lesson, with the opened source for each. All are the authors’ reported values."
        ),
      ],
    },
    {
      id: "spin-triplet",
      heading: "The spin-1 ground state and the 2.87 GHz splitting",
      blocks: [
        p("The NV⁻ ground state is a spin triplet: its total electron spin is S = 1, so a measurement of spin along the defect axis gives one of three values, m_s = −1, 0 or +1. The Spin and Stern–Gerlach lesson treated spin-½, which has two levels; spin-1 has three, and that difference shapes everything about the NV qubit."),
        p("Even with no magnetic field, the three levels are not degenerate. The two unpaired electrons sit close together, and their magnetic dipole–dipole interaction raises the m_s = ±1 pair above m_s = 0. The size of this zero-field splitting is called D. Doherty and colleagues quote about 2.88 GHz in their overview and note that at room temperature it reduces to about 2.87 GHz, which is the value used here. A magnetic field B along the defect axis then shifts m_s = +1 up and m_s = −1 down by the Zeeman energy. In frequency units, with the small hyperfine and strain terms left out, the ground-state Hamiltonian is:"),
        math([
          "H/h = D·S_z² + γ·B_z·S_z",
          "S_z = diag(+1, 0, −1),   S_z² = diag(1, 0, 1)",
          "Energies/h:  E(+1) = D + γB,   E(0) = 0,   E(−1) = D − γB",
          "Transition frequencies:  f₊ = D + γB,   f₋ = D − γB",
        ], "Spin-1 Hamiltonian with the field along the NV axis. Diagonalising the 3 × 3 matrix in NumPy reproduces these energies exactly."),
        p("Here γ is the electron gyromagnetic ratio in hertz per tesla: γ = g·µ_B/h. NIST’s CODATA table lists the Bohr magneton in frequency units as µ_B/h = 1.39962449171 × 10¹⁰ Hz/T. With the review’s g ≈ 2.0028 this gives γ = 2.0028 × 13.9962 GHz/T = 28.03 GHz/T, or 2.803 MHz per gauss. Rounding g to exactly 2 gives 27.99 GHz/T, which is why textbooks quote ‘about 28 GHz per tesla’ for any electron-like spin. For comparison, NIST lists the free-electron gyromagnetic ratio as 28,024.95 MHz/T."),
        example(
          "Where are the microwave resonances at 1, 5 and 10 mT?",
          "Use f± = D ± γB with D = 2.870 GHz and γ = 28.03 GHz/T = 28.03 MHz/mT.",
          "B = 1 mT: γB = 28.03 MHz, so the dips sit at 2.842 GHz and 2.898 GHz, 56.1 MHz apart.",
          "B = 5 mT: γB = 140.2 MHz, dips at 2.730 GHz and 3.010 GHz, 280.3 MHz apart.",
          "B = 10 mT: γB = 280.3 MHz, dips at 2.590 GHz and 3.150 GHz, 560.6 MHz apart.",
          "Working backwards: dips seen at 2.800 and 2.940 GHz are centred on 2.870 GHz and split by 140 MHz, so γB = 70 MHz and B = 70/28.03 = 2.50 mT along the axis. QuantumAtlas calculation; the exact eigenvalues of the 3 × 3 Hamiltonian agree to the last digit shown.",
        ),
        table(
          ["Field along the axis", "Lower dip f₋", "Upper dip f₊", "Splitting f₊ − f₋"],
          [
            ["0", "2.870 GHz", "2.870 GHz", "0"],
            ["1 mT", "2.842 GHz", "2.898 GHz", "56.1 MHz"],
            ["2 mT", "2.814 GHz", "2.926 GHz", "112.1 MHz"],
            ["5 mT", "2.730 GHz", "3.010 GHz", "280.3 MHz"],
            ["10 mT", "2.590 GHz", "3.150 GHz", "560.6 MHz"],
            ["50 mT", "1.468 GHz", "4.272 GHz", "2,803 MHz"],
          ],
          "ODMR dip positions from f = D ± γB with D = 2.870 GHz and γ = 28.03 GHz/T; QuantumAtlas calculation. At 102.4 mT the lower transition reaches zero frequency, because there γB = D and the m_s = −1 and 0 levels cross."
        ),
        h3("Two useful consequences of spin-1"),
        ul(
          "A qubit is chosen from the three levels. Most experiments use m_s = 0 as |0⟩ and one of m_s = ±1 as |1⟩. A small field separates f₊ from f₋, so a microwave pulse at f₋ drives only the 0 ↔ −1 transition and leaves +1 untouched. This is the same ‘pick two levels from a ladder’ idea as in the transmon, except that here the third level is the other Zeeman partner rather than a higher excitation.",
          "Room temperature does not polarise the spin. The energy gap is tiny compared with thermal energy: h·D/(k_B·T) at 300 K is 6.62607015 × 10⁻³⁴ × 2.87 × 10⁹ / (1.380649 × 10⁻²³ × 300) = 4.6 × 10⁻⁴, so the Boltzmann factor e^(−4.6 × 10⁻⁴) = 0.9995 and the three levels are almost equally populated. Even at 4 K the factor is 0.966. Thermal equilibrium alone never prepares |0⟩; the NV centre needs another route, which is light. QuantumAtlas calculation.",
        ),
        h3("When the field is not along the axis"),
        p("A real magnet seldom lines up with the defect. If B makes an angle θ with the NV axis, the Hamiltonian gains a term γ·B·sin θ·S_x that mixes the levels. For small fields the dips move roughly to D ± γB·cos θ, because only the projection along the axis matters to first order, but the exact positions differ. I diagonalised the full 3 × 3 matrix for B = 5 mT: at θ = 30° the dips are at 2.751 and 2.994 GHz against the projection estimate of 2.749 and 2.991 GHz; at θ = 90° the projection rule predicts no splitting at all, but the exact calculation gives two dips at 2.877 and 2.884 GHz, shifted upwards by the mixing. The lesson for practice is to fit the full Hamiltonian, not the simple formula, when the field is tilted."),
        p("In an ensemble, NV centres point along all four [111] directions, each sees its own projection of the field, and up to eight dips appear. A field along [100] makes 54.7° with all four axes, so the dips merge into two; a field along one [111] axis gives one orientation at 0° and three at 70.5°. Ensemble magnetometers use this pattern to recover the field’s direction."),
      ],
    },
    {
      id: "optical-cycle",
      heading: "Writing and reading the spin with light",
      blocks: [
        p("The NV centre’s most useful property is that its spin can be prepared and read with nothing more than a green laser and a photon counter. The mechanism lives in the excited states. Green light, at a shorter wavelength than the 637 nm zero-phonon line, lifts the defect into its excited spin triplet, ³E, and from there it usually returns to the ground state by emitting a red photon. Doherty and colleagues explain that there is a second, non-radiative route through intermediate dark singlet states, which is what polarises the spin; Chu and Lukin describe the excited state making non-spin-preserving transitions into these singlets, which then decay preferentially to m_s = 0. The dark route is entered mostly from m_s = ±1, which is why m_s = 0 is the bright state."),
        p("Two things follow. First, after a few optical cycles the spin piles up in m_s = 0: optical pumping does the job thermal equilibrium cannot. The review reports measured ground-state polarisations ranging from 42% to 96% across the literature, noting there had been no systematic study. Second, a centre that starts in m_s = ±1 spends part of its time in the dark singlets, so at the start of illumination it emits fewer photons than a centre that starts in m_s = 0. The review gives the lower singlet’s lifetime as 462 ns at 4.4 K, falling to 142 ns at 450 K, so a trip through the dark states costs a few hundred nanoseconds of missing light. Counting photons in that window reveals the spin. The same review stresses the weakness: the readout contrast amounts to a difference of a fraction of a photon between m_s = 0 and m_s = ±1, limited by low collection efficiency."),
        h3("A photon-counting model of readout quality"),
        p("Suppose a single readout shot collects on average a₀ photons when the spin was in |0⟩ and a₁ < a₀ photons when it was in |1⟩. The counts are Poisson distributed. Prepare a superposition in which the probability of |0⟩ is P, and ask how well one shot estimates a small change in phase φ. At the most sensitive point (P = ½), the mean count changes with φ at a rate (a₀ − a₁)/2, while its variance has two parts: Poisson noise (a₀ + a₁)/2 and the quantum projection noise (a₀ − a₁)²/4. Dividing gives the phase uncertainty of one shot, and its inverse is a readout quality factor C that is 1 for a perfect single-shot measurement."),
        math([
          "δφ (one shot) = √[(a₀ + a₁)/2 + (a₀ − a₁)²/4] / [(a₀ − a₁)/2]",
          "C = 1/δφ = 1 / √[1 + 2(a₀ + a₁)/(a₀ − a₁)²]",
          "C → 1 when (a₀ − a₁)² ≫ a₀ + a₁;   C ≈ (a₀ − a₁)/√(2(a₀ + a₁)) when photons are scarce",
        ], "Readout quality factor derived for this lesson from Poisson statistics plus projection noise; QuantumAtlas derivation, checked numerically."),
        example(
          "Room-temperature readout: why thousands of repetitions are normal",
          "Illustration: let a₀ = 0.030 photons per shot and a₁ = 0.021, a 30% contrast. These are numbers I chose to represent the regime the review describes, a fraction of a photon per shot.",
          "Then 2(a₀ + a₁)/(a₀ − a₁)² = 2 × 0.051 / 0.000081 = 1,259, so C = 1/√1,260 = 0.028.",
          "A perfect readout (C = 1) would need one shot per unit of phase information; this one needs 1/C² = 1,260 shots for the same information. An experiment that wants a phase to ±0.1 rad needs about 1,260 × 100 = 126,000 repetitions.",
          "At a few microseconds per repetition, that is still under a second, which is why room-temperature NV experiments average rather than read single shots. QuantumAtlas calculation from illustrative counts.",
        ),
        example(
          "Low-temperature resonant readout",
          "At about 4 K the optical lines become sharp enough to drive one spin-selective transition with a red laser tuned to it. Then a spin in |0⟩ cycles and emits repeatedly while a spin in |±1⟩ stays dark.",
          "Chu and Lukin quote early results of this kind: 0.11 ± 0.0022 counts per shot for |0⟩ and a background of 0.0057 counts per shot for |±1⟩. Their review attributes the later step to single-shot readout to better collection with a solid immersion lens and to low-strain centres.",
          "With a₀ = 0.11 and a₁ = 0.0057, C = 1/√(1 + 2 × 0.1157 / 0.01088) = 0.21, already seven times the room-temperature illustration above, even with far fewer than one photon per shot.",
          "Hensen and colleagues report combined initialisation and readout fidelities of 97.1% and 96.3% at their two nodes, with a 3.7 µs readout; Bradley and colleagues report an average single-shot electron readout fidelity of 0.945. QuantumAtlas calculation of C; fidelities are the authors’ reported values.",
        ),
      ],
    },
    {
      id: "ramsey-and-echo",
      heading: "Ramsey fringes, spin echo and room-temperature coherence",
      blocks: [
        p("Once the spin can be prepared and read, a microwave pulse rotates it. A pulse resonant with the 0 ↔ −1 transition acts as an X rotation on that two-level qubit, and leaving the spin alone for a time τ lets it pick up a phase φ = 2π·Δf·τ, where Δf is any shift of the transition frequency, for instance γ·δB from a small extra field δB. The Ramsey sequence turns that phase into a population: a π/2 pulse, free precession, a second π/2 pulse, then optical readout. The widget below writes it as RX(π/2)·RZ(φ)·RX(π/2) on one qubit, with RZ(φ) standing for the precession. The simulator is noiseless, so it shows the ideal fringe without decay."),
        math([
          "|ψ⟩ = RX(π/2)·RZ(φ)·RX(π/2)·|0⟩",
          "P(1) = cos²(φ/2),   P(0) = sin²(φ/2)",
          "φ = 2π·γ·δB·τ",
        ], "Ideal Ramsey fringe for this gate ordering; checked in NumPy for φ = 0, π/3, π/2, 2π/3 and π."),
        circuit({
          title: "Ramsey sequence standing for precession in a field",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2)], [g.RZ(0, Math.PI / 3)], [g.RX(0, Math.PI / 2)]],
          measure: [0],
          shots: 1024,
          predict: "The RZ(π/3) gate stands for the phase gained by an NV spin during free precession, for example 5.95 µs in an extra field of 1 µT, since 2π × 28.03 kHz × 5.95 µs = π/3. Using P(1) = cos²(φ/2), what fraction of shots should read 1?",
          explain: "About 75% of shots read 1, since cos²(π/6) = 0.75; NumPy gives exactly 0.75. With φ = 0 every shot would read 1 and with φ = π every shot would read 0, so the fraction of 1s measures the field. A real NV fringe also decays with T₂*, which this noiseless simulator does not model. QuantumAtlas simulation.",
        }),
        p("The fringe decays because the field is not the same on every repetition. In natural diamond the main culprit is the random bath of ¹³C nuclear spins, whose fields fluctuate slowly. A spin echo removes any part of the extra field that stays constant during one repetition: insert a π pulse halfway through, so the phase gained in the second half cancels the first. The second widget writes this as RX(π/2)·RZ(φ)·RX(π)·RZ(φ)·RX(π/2). Because X·Z·X = −Z, the π pulse flips the sign of the later phase, and the result is the same for every φ."),
        circuit({
          title: "Spin echo: a static phase cancels",
          n: 1,
          cols: [[g.RX(0, Math.PI / 2)], [g.RZ(0, Math.PI / 3)], [g.RX(0, Math.PI)], [g.RZ(0, Math.PI / 3)], [g.RX(0, Math.PI / 2)]],
          measure: [0],
          shots: 1024,
          predict: "The two RZ(π/3) gates stand for equal phases gained before and after the refocusing π pulse. Will the outcome depend on the size of the phase?",
          explain: "All shots read 0. The three X rotations add to RX(2π) = −I once the π pulse has reversed the sign of the second phase, so the output is |0⟩ for any φ; NumPy confirms P(0) = 1 for φ = 0.3, π/3 and 1.234. On hardware, only field changes faster than the echo period survive, which is why T₂ is longer than T₂*. QuantumAtlas simulation.",
        }),
        table(
          ["Quantity", "Reported value", "Conditions and source"],
          [
            ["Electron T₂ (echo)", "Above 1.8 ms", "Room temperature, highly engineered samples; Doherty et al. review"],
            ["Electron T₁", "Above 1 hour", "3.7 K; Bradley et al."],
            ["Electron coherence with dynamical decoupling", "Above 1 s", "3.7 K; Bradley et al."],
            ["Single-centre magnetic sensitivity", "About 4 nT/√Hz", "Doherty et al. review"],
          ],
          "Coherence numbers quoted in the opened sources; authors’ reported values. Cooling to a few kelvin lengthens T₁ enormously, and many decoupling pulses push coherence past a second."
        ),
        callout("Room temperature is real, but it is not the whole story", "Millisecond coherence at room temperature makes NV sensors practical outside a cryostat. But room-temperature readout is averaged, and every single-shot, register and network experiment in this lesson ran at about 4 K."),
      ],
    },
    {
      id: "magnetometry",
      heading: "Sensing: from a phase to nanotesla",
      blocks: [
        p("Quantum sensing is the most mature use of NV centres, and the Ramsey widget already contains the whole idea: an unknown field becomes a phase, and the phase becomes a photon count. How small a field can be seen in a given time follows from three facts derived above: the phase is 2πγBτ, the most sensitive point of the fringe gives a slope of one unit of P per two units of phase, and one shot measures phase with uncertainty 1/C. Repeating the measurement N = T/τ times in total time T shrinks the error by √N."),
        math([
          "δB (one shot) = 1 / (2π·γ·τ·C)",
          "δB (time T) = 1 / (2π·γ·C·√(τ·T))",
          "η = δB·√T = 1 / (2π·γ·C·√τ)     (units: T/√Hz)",
        ], "Shot-noise-limited sensitivity of a single spin, derived for this lesson; the best τ is about the coherence time, T₂* for a static field or T₂ for an oscillating one. Dead time for preparation and readout is ignored."),
        example(
          "Putting numbers into the sensitivity formula",
          "Take γ = 28.03 GHz/T and the illustrative readout C = 0.0282 from the previous section (0.028 before rounding).",
          "Static field, τ = 1 µs (an illustrative T₂* for a centre in natural diamond): η = 1 / (2π × 2.803 × 10¹⁰ × 0.0282 × 10⁻³) ≈ 201 nT/√Hz.",
          "Oscillating field with an echo, τ = 300 µs (illustrative T₂): √τ grows by √300 = 17.3, so η ≈ 11.6 nT/√Hz. With τ = 1.8 ms, the review’s engineered T₂, η ≈ 4.7 nT/√Hz, close to the review’s reported single-centre figure of about 4 nT/√Hz.",
          "A perfect readout (C = 1) at τ = 1 µs would give 5.7 nT/√Hz: readout quality matters as much as coherence. QuantumAtlas calculation; the inputs other than γ and the 1.8 ms are illustrations.",
        ),
        example(
          "How long to resolve 1 nT?",
          "Sensitivity η means the field noise after averaging for T seconds is η/√T.",
          "With η = 4 nT/√Hz, reaching 1 nT needs T = (4/1)² = 16 s, and 0.1 nT needs (4/0.1)² = 1,600 s, about 27 minutes.",
          "An ensemble of N independent centres read together improves η by √N, so a million centres would gain a factor of 1,000, at the cost of averaging over the volume they occupy. QuantumAtlas calculation.",
        ),
        h3("Why a single defect sees what bulk sensors cannot"),
        p("The NV centre’s advantage is not raw sensitivity but distance. A magnetic dipole’s field falls as 1/r³, and an NV centre a few nanometres under a diamond surface can sit almost on top of a single molecule. On the dipole’s axis, B = µ₀·2µ/(4π·r³). Using µ₀ = 1.25663706127 × 10⁻⁶ N/A² and the Bohr magneton 9.2740100657 × 10⁻²⁴ J/T from NIST, one electron-sized moment 10 nm away produces 1.85 µT, which shifts the NV line by 52 kHz. At 5 nm it is 14.8 µT, a 416 kHz shift; at 50 nm it falls to 14.8 nT, a 416 Hz shift. A proton, with NIST’s moment of 1.41 × 10⁻²⁶ J/T, gives only 2.8 nT at 10 nm. QuantumAtlas calculation. Getting closer by a factor of 2 buys a factor of 8, which no amount of averaging in a larger sensor can match. The India National Quantum Mission lesson discusses the mission’s magnetometry targets, which include NV-based sensors."),
      ],
    },
    {
      id: "nuclear-register",
      heading: "Nuclear spins: a register that chance builds",
      blocks: [
        p("An NV electron is never alone. Its own nitrogen nucleus, ¹⁴N with spin I = 1, is always there, and the Doherty review notes that ¹³C, which has nuclear spin ½, makes up 1.1% of natural diamond carbon at random positions. Each nearby nucleus feels the electron through the hyperfine interaction, so its precession frequency depends on the electron state and on its position. That dependence lets an experiment address one nucleus at a time by frequency, using the electron as the go-between. Nuclear spins are only weakly coupled to anything else, so they make long-lived memories."),
        example(
          "How many ¹³C neighbours will a given NV have?",
          "Treat each carbon site near the defect as independently ¹³C with probability p = 0.011, so the count among n sites is binomial.",
          "The vacancy has three carbon neighbours. P(at least one is ¹³C) = 1 − 0.989³ = 3.3%.",
          "Among the 100 nearest carbon sites: expected 1.1 nuclei; P(none) = 0.989¹⁰⁰ = 33.1%, P(exactly one) = 36.8%, P(two) = 20.3%, P(three) = 7.4%.",
          "Among 300 sites: expected 3.3, and P(none) = 3.6%. So almost every NV has a few ¹³C spins within reach, but their number and positions differ from centre to centre. QuantumAtlas calculation.",
        ),
        p("Bradley and colleagues built the largest such register reported in the papers opened here: ten qubits made of one NV electron spin, its ¹⁴N nucleus and eight ¹³C spins, at 3.7 K and about 403 G. The electron drives each nucleus with a gate that interleaves dynamical decoupling on the electron with phase-controlled radio-frequency pulses on the nucleus. Their main reported results are in the table."),
        table(
          ["Reported quantity", "Value (Bradley et al.)"],
          [
            ["Register", "NV electron + ¹⁴N + 8 × ¹³C = 10 qubits"],
            ["Pairs entangled", "All 45 pairs; Bell fidelities 0.63 to 0.97"],
            ["Electron–nuclear two-qubit gate", "Estimated fidelity 0.991 (Bell state 0.972)"],
            ["GHZ states", "Genuine entanglement up to 7 qubits; fidelity 0.804 (5 qubits), 0.589 (7 qubits)"],
            ["Nuclear memory", "¹⁴N coherence 63 s with 256 decoupling pulses; ¹³C 4 to 25 s"],
            ["Bell state kept entangled", "Up to 10.2 s"],
          ],
          "Results reported by Bradley and colleagues for one NV centre in one sample. The count of pairs checks: C(10, 2) = 45."
        ),
        example(
          "How quickly does GHZ fidelity fall with size?",
          "A GHZ fidelity above 0.5 certifies genuine multi-qubit entanglement. Bradley and colleagues report 0.804 for five qubits and 0.589 for seven.",
          "If each added qubit multiplied the fidelity by the same factor, that factor would be (0.589/0.804)^(1/2) = 0.856.",
          "Then an 8-qubit state would reach 0.589 × 0.856 = 0.504 and a 9-qubit state 0.431, below the threshold. This naive extrapolation is mine, not the authors’; they report that residual crosstalk pushed measured fidelities below their model as the qubit number grew.",
          "The point is the scaling, not the exact numbers: one centre with a dozen useful nuclei is a good network node, but it does not grow into a large processor. QuantumAtlas calculation.",
        ),
        circuit({
          title: "A three-qubit GHZ state, as on an electron with two nuclei",
          n: 3,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.CX(0, 2)]],
          shots: 1024,
          predict: "Let q0 stand for the NV electron and q1, q2 for two ¹³C spins. A Hadamard and two CNOTs controlled by the electron make (|000⟩ + |111⟩)/√2. Which outcomes appear?",
          explain: "Only 000 and 111 appear, about half the time each; NumPy gives 0.5 and 0.5. Results show q0 as the rightmost bit, but for this state the order does not matter. On the real register each CNOT is built from the electron-mediated gate described above, and the measured fidelities are well below the ideal 1. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "remote-entanglement",
      heading: "Entangling distant defects with photons",
      blocks: [
        p("Two NV centres in separate cryostats cannot touch, so they are linked through light. Each spin is first entangled with a photon it emits; the photons travel to a middle station and meet on a beam splitter; certain detector clicks then herald that the two distant spins are entangled, even though the photons are destroyed. The Quantum Networking Fundamentals lesson covers the network side. Here the question is what the defect contributes."),
        h3("The loophole-free Bell test"),
        p("Hensen and colleagues used two NV centres, at 4 K, in labs 1,280 m apart, with the two-photon Barrett–Kok scheme: a detection of one early and one late photon in different beam-splitter outputs projects the spins into a singlet-like state. They report 245 trials of the CHSH inequality over 220 hours, giving S = 2.42 ± 0.20 against the local bound of 2, with p = 0.039 in their complete analysis. Their success probability per entanglement attempt was about 6.4 × 10⁻⁹, with an estimated state fidelity of 0.92 ± 0.03."),
        example(
          "What those numbers mean",
          "Rate: 245 trials in 220 hours average 1.11 per hour; the paper describes a few event-ready signals per hour.",
          "Attempts: 1/(6.4 × 10⁻⁹) = 1.56 × 10⁸ attempts per success.",
          "Timing: light crosses 1,280 m in 1,280/299,792,458 s = 4.27 µs. Closing the locality loophole means finishing each measurement before light could carry news between the labs, so a readout of 3.7 µs sits inside a budget of only a few microseconds.",
          "Losses: in a two-photon scheme both photons must arrive, so the success probability scales roughly as η²/2, where η is one node’s photon detection efficiency. Under that simple model, η = √(2 × 6.4 × 10⁻⁹) = 1.1 × 10⁻⁴: about one photon in 9,000 emitted was detected. QuantumAtlas calculation; the model is a simplification, not the paper’s analysis.",
        ),
        h3("A three-node network"),
        p("Pompili and colleagues connected three NV nodes, Alice, Bob and Charlie, each at 4 K, with Bob also holding a ¹³C memory qubit. They used a single-photon scheme: each spin is put mostly in the dark state, with a small bright-state population α, so one detected photon heralds entanglement. That trades fidelity for rate: with probability of order α both nodes emitted and the heralded state is wrong, so in the simplest model F ≤ 1 − α, or 0.95 for α = 0.05. They used α between 0.05 and 0.10. They report links of fidelity 0.81–0.82 at 9 Hz and 7 Hz, a three-node GHZ state with fidelity 0.538 heralded about once per 90 s, and entanglement swapping to the outer nodes with average fidelity 0.551 about once per 40 s. Bob’s memory decayed with a constant of 1,843 entangling attempts, against a dephasing time T₂* of 11.6 ms."),
        diagram("repeater-chain", "The general pattern these experiments build towards: neighbouring nodes share entangled pairs, then Bell measurements at the middle nodes join them into one pair between the ends. The Pompili experiment performed one such swap at Bob, using his ¹³C memory to hold one link while the other was made."),
      ],
    },
    {
      id: "photon-problem",
      heading: "The photon problem: 3–5% in the right colour",
      blocks: [
        p("Remote entanglement needs photons that are identical in colour, so they can interfere. Only zero-phonon-line photons qualify; the rest come out in a broad red sideband, shifted by lattice vibrations created along with them. Chu and Lukin give the NV centre’s Debye–Waller factor, the share of emission in the zero-phonon line, as only 3–5%. They also note that total internal reflection traps most light inside high-index diamond, so only about 6% of emitted photons are collected from an NV centre in bulk diamond without extra optics."),
        example(
          "An efficiency chain for one attempt",
          "Illustration built from reported pieces: zero-phonon share 0.03 (Chu and Lukin’s lower end), total collection 0.10 (Pompili and colleagues report about 10% with their setup), detector efficiency 0.80 (their avalanche photodiodes are quoted at about 80%).",
          "Product: 0.03 × 0.10 × 0.80 = 2.4 × 10⁻³ per excitation, an upper estimate.",
          "Pompili and colleagues report detection probabilities per attempt of 3.0 × 10⁻⁴ to 4.4 × 10⁻⁴, about six times lower; the simple chain leaves out other losses along the optical path.",
          "A two-photon scheme pays this twice: (2.4 × 10⁻³)² = 5.8 × 10⁻⁶ even before other losses, which is why single-photon schemes are used for faster links. QuantumAtlas calculation.",
        ),
        p("The standard fix is an optical cavity tuned to the zero-phonon line. A cavity speeds up emission into its mode by the Purcell factor F; if only the zero-phonon line is enhanced, its share rises from ξ to Fξ/(Fξ + 1 − ξ). Chu and Lukin describe a cavity experiment in which the lifetime fell from 18.5 ns off resonance to 11.6 ns on resonance."),
        table(
          ["Purcell factor on the line", "Starting share 0.03 (NV)", "Starting share 0.23 (T centre)"],
          [
            ["1 (no cavity)", "0.030", "0.230"],
            ["10", "0.236", "0.749"],
            ["30", "0.481", "0.900"],
            ["100", "0.756", "0.968"],
          ],
          "Zero-phonon share after Purcell enhancement, Fξ/(Fξ + 1 − ξ); QuantumAtlas calculation. The 0.23 is the T-centre Debye–Waller factor reported by Bergeron and colleagues."
        ),
      ],
    },
    {
      id: "other-defects",
      heading: "Other defects: SiV, SiC divacancies, rare-earth ions and T centres",
      blocks: [
        p("The NV centre’s weak points, a dim zero-phonon line, visible-wavelength photons far from the telecom bands, and optical lines that wander as the local electric field changes (Chu and Lukin’s description of spectral diffusion), have driven a search for other defects. Each one opened for this lesson fixes some problems and adds others."),
        table(
          ["Defect and host", "What the opened paper reports", "Main catch reported"],
          [
            ["SiV⁻ in diamond (Sukachev et al.)", "Optical coherence protected by inversion symmetry; T₂ = 13 ms with decoupling; T₁ above 1 s at 100 mK; single-shot readout 89%", "Needs a dilution refrigerator: at 4 K spin coherence is limited to about 100 ns by phonons"],
            ["Divacancy in 4H-SiC (Christle et al.)", "Spin triplet ground state; Hahn-echo T₂ = 1.25 ms at 20 K; emission collected at 1.1–1.6 µm, near telecom; single defects isolated", "Natural ²⁹Si (4.7%) and ¹³C (1.1%) nuclear spins modulate the echo; the authors expect isotope purification to extend T₂"],
            ["¹⁷¹Yb³⁺ in YVO₄ (Kindem et al.)", "Spin transition near 675 MHz; coherence 30 ms with decoupling; single-shot readout 95.3% at about 40 mK", "Weak optical transition: 267 µs bulk lifetime, so a nanophotonic cavity is needed"],
            ["T centre in ²⁸Si (Bergeron et al.)", "Emission at 1,326 nm in the telecom O-band; Debye–Waller factor 0.23; electron T₂ = 2.1 ms; nuclear T₂ above 1 s", "Results from an ensemble in a 99.995% isotopically purified sample; 0.94 µs optical lifetime"],
          ],
          "Four non-NV defects, as reported in the opened papers; authors’ values. The T-centre line checks: 935.1 meV corresponds to hc/E = 1,325.9 nm."
        ),
        example(
          "Why the SiV centre needs millikelvin temperatures",
          "Sukachev and colleagues measured a ground-state orbital splitting of 48 GHz; phonons at that frequency scramble the spin. The mean number of such phonons is n̄ = 1/(e^(hf/k_BT) − 1).",
          "At 4 K: hf/k_BT = 6.62607015 × 10⁻³⁴ × 48 × 10⁹ / (1.380649 × 10⁻²³ × 4) = 0.576, so n̄ = 1.28.",
          "At 0.1 K: hf/k_BT = 23.0, so n̄ = 9.9 × 10⁻¹¹. Cooling from 4 K to 0.1 K removes these phonons almost entirely, consistent with coherence growing from about 100 ns to milliseconds. QuantumAtlas calculation from the reported splitting.",
        ),
        example(
          "Brightness from optical lifetime",
          "A two-level emitter can give at most about one photon per excited-state lifetime.",
          "Yb in YVO₄: 1/267 µs = 3,700 photons per second without a cavity; Kindem and colleagues report a Purcell-shortened lifetime of 2.27 µs, a factor of 118, raising the ceiling to 440,000 per second.",
          "T centre: 1/0.94 µs = 1.06 million per second. SiC divacancy: Christle and colleagues report a 14 ± 3 ns optical lifetime, a ceiling of about 71 million per second. QuantumAtlas calculation; real rates are lower because of collection and pumping limits.",
        ),
      ],
    },
    {
      id: "scaling",
      heading: "Why defects make good nodes and sensors but poor processors",
      blocks: [
        p("The numbers above add up to a clear picture. A defect gives an excellent single spin with long memory, optical access and, for NV sensing, room-temperature operation. What it does not give is a cheap way to make thousands of identical, connected qubits."),
        ul(
          "Placement is random. Defects form where nitrogen or implanted atoms happened to meet a vacancy, and the nuclear spins that make up a register sit where ¹³C happened to land, so every node is different and must be characterised separately.",
          "Connectivity is local. Inside one node, qubits interact through one electron, which Bradley and colleagues found produced crosstalk as the register grew. Between nodes, links run at Hz (Pompili et al.) to about one per hour (Hensen et al.), while even the slowest register gates Bradley and colleagues report take about 2.4 ms.",
          "Light is scarce. Only 3–5% of NV emission is in the zero-phonon line, and the reported per-attempt detection probabilities are a few in 10,000.",
          "Optical lines need cold. Single-shot readout and photon interference were shown at 3.7–4 K for NV, and SiV and Yb were run below 0.1 K.",
        ),
        callout("Where the field is heading", "The opened papers point to the same direction: better photonic interfaces (cavities that raise the zero-phonon share), defects that emit at telecom wavelengths (SiC divacancies near 1.1–1.6 µm, T centres at 1,326 nm) and hosts compatible with chip fabrication (silicon and silicon carbide). These are routes to networks of modest nodes, not demonstrated large processors."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["An NV centre shows ODMR dips at 2.758 and 2.982 GHz with the field along its axis. Find D and B.", "D is the midpoint: (2.758 + 2.982)/2 = 2.870 GHz. The splitting is 224 MHz = 2γB, so γB = 112 MHz and B = 112/28.03 = 4.0 mT."],
          ["At what axial field does the lower transition reach zero frequency, and why?", "When γB = D: B = 2.87 × 10⁹ / 2.803 × 10¹⁰ = 0.1024 T = 102.4 mT. There the m_s = −1 level has come down to meet m_s = 0."],
          ["A field of 5 mT points along [100]. How many dips does an ensemble show, and where, using the projection rule?", "All four NV axes make 54.7° with [100], so the projection is 5/√3 = 2.89 mT for every orientation and only two dips appear, near 2.870 ± 0.081 GHz, that is 2.789 and 2.951 GHz. The exact Hamiltonian shifts them slightly, to 2.796 and 2.958 GHz."],
          ["Why does an NV spin at room temperature start out unpolarised, and what fixes it?", "h·D/(k_B·T) = 4.6 × 10⁻⁴ at 300 K, so the Boltzmann factor is 0.9995 and the three levels are nearly equally filled. Optical pumping through the dark singlet states drives the spin into m_s = 0."],
          ["With a₀ = 0.05 and a₁ = 0.035 photons per shot, compute the readout factor C and the shots needed per unit of phase information.", "2(a₀ + a₁)/(a₀ − a₁)² = 2 × 0.085/0.000225 = 755.6, so C = 1/√756.6 = 0.0364, and 1/C² ≈ 757 shots."],
          ["In the Ramsey widget, which phase φ gives P(1) = 0.25, and what free-precession time does that correspond to at δB = 2 µT?", "cos²(φ/2) = 0.25 gives φ = 2π/3. Then τ = φ/(2πγδB) = (1/3)/(2.803 × 10¹⁰ × 2 × 10⁻⁶) = 5.95 µs."],
          ["A sensor has η = 20 nT/√Hz. How long must it average to resolve 0.5 nT, and how many identical centres read together would cut that to one second?", "T = (20/0.5)² = 1,600 s. One second needs η = 0.5 nT/√Hz, a factor of 40 better, so √N = 40 and N = 1,600 centres."],
          ["Among the 200 carbon sites nearest an NV, what is the chance of no ¹³C at all?", "0.989²⁰⁰ = 0.109, about 11%; the expected number is 2.2."],
          ["Hensen and colleagues report a success probability of 6.4 × 10⁻⁹ per attempt. If each node’s detection efficiency doubled, roughly how would that change under the two-photon model?", "The success probability scales as η², so it would rise about fourfold, to about 2.6 × 10⁻⁸, and the event rate would rise by the same factor."],
          ["Using Fξ/(Fξ + 1 − ξ), what Purcell factor raises an NV zero-phonon share of 0.03 to one half?", "Set Fξ = 1 − ξ: F = 0.97/0.03 = 32.3."],
          ["Why does cooling an SiV centre from 4 K to 0.1 K help so much?", "Its 48 GHz orbital splitting has n̄ = 1.28 thermal phonons at 4 K but about 10⁻¹⁰ at 0.1 K, so the phonon process that limits spin coherence to about 100 ns at 4 K is almost switched off."]
        ),
      ],
    },
  ],
  refs: [
    { title: "The nitrogen-vacancy colour centre in diamond", url: "https://www.arxiv.org/pdf/1302.3288", publisher: "Doherty et al., review, arXiv:1302.3288 (full text; also read in the ar5iv HTML version)", note: "Opened 21 December 2026 (full text, first sections). Checked: definition as a substitutional nitrogen and lattice vacancy along [111] with C3v symmetry; NV⁻ and NV⁰ charge states; zero-phonon lines at 1.945 eV (637 nm) and 2.156 eV (575 nm) and the infrared line at 1.190 eV (1,042 nm); ground-state spin triplet ³A₂ with zero-field resonance about 2.88 GHz, reducing to about 2.87 GHz at room temperature (Section 3.1); g-factor about 2.0028; spin polarisation through dark singlet states and reported polarisations of 42–96%; lower-singlet lifetime 462 ns at 4.4 K to 142 ns at 450 K; readout contrast of a fraction of a photon; room-temperature T₂ above 1.8 ms in engineered samples; single-centre sensitivity about 4 nT/√Hz; 1.1% ¹³C abundance; ¹⁴N spin I = 1." },
    { title: "Quantum optics with nitrogen-vacancy centers in diamond", url: "https://arxiv.org/pdf/1504.05990", publisher: "Y. Chu and M. D. Lukin, arXiv:1504.05990 (full text)", note: "Opened 21 December 2026 (full text). Checked: Debye–Waller factor of 3–5% (Sections 1.3.2 and 1.9.1); 637 nm zero-phonon line; total internal reflection and about 6% collection from an NV in bulk diamond; non-spin-preserving transitions into singlets that decay preferentially to m_s = 0; early resonant readout of 0.11 counts per shot for |0⟩ against 0.0057 background; solid immersion lens enabling single-shot readout; spectral diffusion from changes in the local electric field; cavity lifetime change from 18.5 ns to 11.6 ns." },
    { title: "Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km", url: "https://arxiv.org/pdf/1508.05949", publisher: "Hensen et al., arXiv:1508.05949 (full text)", note: "Opened 21 December 2026 (full text). Checked: 245 CHSH trials; S = 2.42 ± 0.20; p = 0.039 (complete analysis); 1,280 m separation; 220 hours of measurement; success probability about 6.4 × 10⁻⁹ per attempt; a few event-ready signals per hour; 4 K; Barrett–Kok two-photon scheme; state fidelity 0.92 ± 0.03; combined initialisation and readout fidelities of 97.1% and 96.3%; 3.7 µs readout." },
    { title: "A 10-qubit solid-state spin register with quantum memory up to one minute", url: "https://arxiv.org/pdf/1905.02094", publisher: "Bradley et al., arXiv:1905.02094 (full text)", note: "Opened 21 December 2026 (full text). Checked: 10 qubits (NV electron, ¹⁴N and 8 ¹³C); 3.7 K and about 403 G; electron T₁ above 1 h and decoupled coherence above 1 s; ¹⁴N coherence 63 s with 256 pulses and ¹³C 4 to 25 s; Bell state entangled up to 10.2 s; all 45 pairs entangled with fidelities 0.63–0.97; two-qubit gate fidelity estimate 0.991; GHZ fidelities 0.804 (5 qubits) and 0.589 (7 qubits); single-shot readout 0.945; gates up to about 2.4 ms; crosstalk as a limitation." },
    { title: "Realization of a multi-node quantum network of remote solid-state qubits", url: "https://arxiv.org/pdf/2102.04471", publisher: "Pompili et al., arXiv:2102.04471 (full text)", note: "Opened 21 December 2026 (full text). Checked: three NV nodes at 4 K with a ¹³C memory at Bob; single-photon scheme with bright-state populations 0.05–0.10; link fidelities 0.808–0.820 at 9 Hz and 7 Hz; detection probabilities per attempt 3.0–4.4 × 10⁻⁴; total collection about 10%, APD efficiency about 80%; memory decay constant 1,843 attempts and T₂* = 11.6 ms; GHZ fidelity 0.538 about once per 90 s; entanglement swapping fidelity 0.551 average about once per 40 s." },
    { title: "Silicon-vacancy spin qubit in diamond: a quantum memory exceeding 10 ms with single-shot state readout", url: "https://arxiv.org/pdf/1708.08852", publisher: "Sukachev et al., arXiv:1708.08852 (full text)", note: "Opened 21 December 2026 (full text). Checked: operation below 500 mK with measurements below 100 mK in a dilution refrigerator; coherence about 100 ns at 4 K limited by phonons; ground-state splitting about 50 GHz, measured 48 GHz; optical coherence protected by inversion symmetry; T₂ = 13 ± 1.7 ms with decoupling; T₁ above 1 s at 100 mK; single-shot readout fidelity 89%." },
    { title: "Isolated electron spins in silicon carbide with millisecond-coherence times", url: "https://arxiv.org/pdf/1406.7325", publisher: "Christle et al., arXiv:1406.7325 (full text)", note: "Opened 21 December 2026 (full text). Checked: neutral divacancy in 4H-SiC with a spin-triplet ground state; Hahn-echo T₂ = 1.25 ± 0.05 ms at 20 K and 135 G; photoluminescence collected at 1.1–1.6 µm, described as near telecom wavelengths; single defects with g²(0) below 0.5; optical lifetime 14 ± 3 ns; natural abundances 4.7% ²⁹Si and 1.1% ¹³C; expectation that isotope purification extends T₂." },
    { title: "Coherent control and single-shot readout of a rare-earth ion embedded in a nanophotonic cavity", url: "https://arxiv.org/pdf/1907.12161", publisher: "Kindem et al., arXiv:1907.12161 (full text)", note: "Opened 21 December 2026 (full text). Checked: ¹⁷¹Yb³⁺ in YVO₄; optical transition near 984.5 nm; bulk optical lifetime 267 µs shortened to 2.27 µs in the cavity (βF_P = 117); spin transition about 675 MHz; coherence 30 ms with CPMG decoupling; single-shot readout 95.3%; about 40 mK; weak optical transition as the reason a cavity is needed." },
    { title: "A silicon-integrated telecom photon-spin interface", url: "https://arxiv.org/pdf/2006.08793", publisher: "Bergeron et al., arXiv:2006.08793 (full text)", note: "Opened 21 December 2026 (full text). Checked: T centre with at least one hydrogen and two bonded carbon atoms; spin-selective transitions at 1,326 nm in the telecom O-band, zero-phonon line 935.1 meV; Debye–Waller factor 0.23; excited-state lifetime 0.94 µs; single unpaired electron; electron Hahn-echo T₂ = 2.1 ms; nuclear T₂ above 1 s; ensemble in ²⁸Si enriched to 99.995%; motivation of integration with silicon photonics." },
    { title: "CODATA Internationally Recommended Values of the Fundamental Physical Constants (ASCII table)", url: "https://physics.nist.gov/cuu/Constants/Table/allascii.txt", publisher: "NIST Physical Measurement Laboratory", note: "Opened 21 December 2026. Checked: Bohr magneton 9.2740100657 × 10⁻²⁴ J/T and 1.39962449171 × 10¹⁰ Hz/T; electron gyromagnetic ratio 28,024.9513861 MHz/T; vacuum magnetic permeability 1.25663706127 × 10⁻⁶ N/A²; proton magnetic moment 1.41060679545 × 10⁻²⁶ J/T; exact values of h, k_B, c and the electron volt." },
  ],
};
