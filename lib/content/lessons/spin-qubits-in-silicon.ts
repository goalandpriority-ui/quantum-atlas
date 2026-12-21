import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check, circuit, g } from "../lessonBuild";

export const spinQubitsInSiliconLesson: Lesson = {
  slug: "spin-qubits-in-silicon",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Spin Qubits in Silicon",
  seoTitle: "Spin Qubits in Silicon: Zeeman Splitting (about 14 GHz at 0.5 T), Gate-Defined Quantum Dots and Phosphorus Donors, the Loss–DiVincenzo Exchange Gate and √SWAP, ²⁸Si Purification, ESR and EDSR, Elzerman and Pauli-Blockade Readout, Reported Fidelities and 1.5 K Operation, with Worked Numbers",
  description:
    "How a single electron in silicon becomes a qubit: the Zeeman splitting f = g·µB·B/h computed for real fields (about 14.0 GHz at 0.5 T), thermal populations from 20 mK to 1.5 K, gate-defined MOS and Si/SiGe quantum dots and Kane-style donors, the Loss–DiVincenzo exchange interaction with √SWAP and a CZ built from it verified in NumPy, the controlled-phase gate from exchange plus a Zeeman difference, ²⁸Si purification and the 120 µs and 28 ms coherence times reported by Veldhorst and colleagues, ESR and micromagnet EDSR, Elzerman and Pauli-blockade readout, fidelities reported by Xue, Noiri, Mądzik and Yang, and Intel’s Tunnel Falls chip as a company claim.",
  intro: [
    "An electron carries a tiny magnet, its spin. Put it in a magnetic field and the spin has two allowed energies, one with the magnet aligned to the field and one against it. Those two energies make a qubit. The hard part is holding exactly one electron still, in a place where almost nothing else magnetic is nearby, and being able to push it around with voltages on wires a few tens of nanometres wide. Silicon turns out to be a good host for this, and it is also the material that the whole chip industry already knows how to pattern.",
    "This lesson builds a silicon spin qubit from the physics up. It computes the qubit frequency from the field, explains how a quantum dot or a donor atom traps one electron, derives the exchange gate that Loss and DiVincenzo proposed in 1997 and checks in NumPy that it produces √SWAP and, with single-qubit rotations, a CNOT-class gate. It then covers why isotopically purified silicon changed coherence times, how spins are rotated with ESR and EDSR, and how a spin is read out by turning it into a charge.",
    "Device numbers come only from papers and pages opened for this lesson and are given as the authors’ or company’s reported values at the date of the source. Numbers chosen to make an example concrete are labelled as illustrations. Platform comparisons live in Quantum Hardware and Qubit Types at a Glance.",
  ],
  youWillLearn: [
    "How the Zeeman splitting f = g·µB·B/h sets a spin qubit’s frequency, and why 0.5 T gives about 14 GHz.",
    "What thermal energy at 20 mK, 100 mK and 1.5 K does to the qubit, computed from the Boltzmann factor.",
    "How gate-defined quantum dots (MOS and Si/SiGe) and donor atoms (Kane’s 1998 proposal) hold single spins.",
    "How the exchange interaction J gives SWAP and √SWAP, and how two √SWAPs and Z rotations make a CZ, checked in NumPy.",
    "Why a Zeeman difference between neighbouring spins turns exchange into a controlled-phase gate, and why smooth J pulses matter.",
    "Why removing ²⁹Si nuclear spins lengthened coherence, using the 120 µs and 28 ms times reported by Veldhorst and colleagues.",
    "How ESR, EDSR, spin-to-charge readout and Pauli spin blockade work, and what fidelities groups have reported.",
    "What operation near 1.5 K would buy, and why uniformity, yield and wiring are the open problems for scaling.",
  ],
  prerequisites: [
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "spin-and-stern-gerlach", title: "Spin and the Stern–Gerlach Experiment" },
  ],
  next: [
    { slug: "nv-centres-and-other-defect-qubits", title: "NV Centres and Other Defect Qubits" },
    { slug: "control-electronics-for-qubits", title: "Control Electronics for Qubits" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Zeeman frequencies, thermal populations, readout error estimates, exchange-gate matrices (SWAP, √SWAP and the CZ built from them), the controlled-phase simulation with square and raised-cosine pulses, fidelity products and the yield arithmetic were computed in NumPy 2.5.3 (QuantumAtlas calculation). Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 21 December 2026, and its note says what was checked there; for some arXiv papers the full text was opened, for others only the abstract, and the note says which. Hardware figures are the authors’ reported values, or the company’s claims, at the date of each source.",
  sections: [
    {
      id: "spin-in-a-field",
      heading: "One electron spin in a magnetic field",
      blocks: [
        p("An electron’s spin behaves like a small bar magnet with a magnetic moment of about one Bohr magneton, µB. In a static magnetic field B the energy depends on whether that moment points along or against the field. Measured along the field, the spin has only two outcomes, which the Stern–Gerlach lesson showed directly. Call the lower-energy state |0⟩ and the higher-energy state |1⟩. Their energy gap is the Zeeman energy, and dividing by Planck’s constant gives the qubit frequency."),
        math([
          "E_Z = g·µB·B",
          "f = E_Z / h = g·µB·B / h",
          "µB / h = 13.996 GHz per tesla,  so  f ≈ 27.99 GHz/T × B  for g = 2",
        ], "µB = 9.2740100657 × 10⁻²⁴ J/T from the CODATA 2022 table; h = 6.62607015 × 10⁻³⁴ J·s is exact. QuantumAtlas calculation."),
        p("The number g, the g-factor, measures how strongly the spin couples to the field. For a free electron CODATA lists its magnitude as 2.00231930436092. An electron bound in silicon has a value very close to 2 that shifts slightly with the local electric field, and that small shift turns out to be useful for addressing individual qubits, as a later section shows."),
        example(
          "The qubit frequency at 0.5 T",
          "Take g = 2 and B = 0.5 T. Then E_Z = 2 × 9.2740 × 10⁻²⁴ J/T × 0.5 T = 9.274 × 10⁻²⁴ J.",
          "f = E_Z / h = 9.274 × 10⁻²⁴ / 6.62607 × 10⁻³⁴ = 1.3996 × 10¹⁰ Hz, about 14.0 GHz.",
          "With the free-electron value g = 2.00232 the answer is 14.012 GHz, only 16 MHz higher. For hardware planning, 28 GHz per tesla is the rule of thumb.",
          "In other units: E_Z = 57.9 µeV, and E_Z / k_B = 0.672 K. The qubit gap is equivalent to a temperature below one kelvin, which is the first hint of why these qubits are cooled.",
        ),
        table(
          ["Field B", "Frequency (g = 2)", "Energy E_Z", "E_Z / k_B"],
          [
            ["0.1 T", "2.80 GHz", "11.6 µeV", "0.134 K"],
            ["0.32 T", "8.96 GHz", "37.1 µeV", "0.430 K"],
            ["0.5 T", "14.00 GHz", "57.9 µeV", "0.672 K"],
            ["1.0 T", "27.99 GHz", "115.8 µeV", "1.343 K"],
            ["1.4 T", "39.19 GHz", "162.1 µeV", "1.881 K"],
          ],
          "Zeeman splitting of an electron spin with g = 2. These fields appear in the experiments discussed below. QuantumAtlas calculation."
        ),
        example(
          "Reading g from a published resonance",
          "Veldhorst and colleagues report an electron spin resonance at about 39.1408 GHz in a static field of 1.4 T, in the full text of their 2014 paper.",
          "Solving f = g·µB·B/h for g: g = h·f / (µB·B) = 6.62607 × 10⁻³⁴ × 39.1408 × 10⁹ / (9.27401 × 10⁻²⁴ × 1.4) = 1.9975.",
          "The paper states g* ≈ 1.998, which matches. The bound electron’s g sits slightly below the free-electron 2.0023. QuantumAtlas calculation from the reported frequency and field.",
        ),
        h3("How cold is cold enough?"),
        p("A qubit must start in |0⟩. If the spin is in thermal equilibrium at temperature T, the chance of finding it in the upper state is 1/(1 + e^(E_Z/k_B·T)). When E_Z is much larger than k_B·T the spin relaxes almost entirely into |0⟩, which gives free initialisation. When they are comparable, the spin is close to a coin toss and some other method of preparing |0⟩ is needed."),
        table(
          ["Temperature", "k_B·T", "Excited population at 14 GHz", "At 39.14 GHz"],
          [
            ["20 mK", "1.7 µeV", "2.6 × 10⁻¹⁵", "1.6 × 10⁻⁴¹"],
            ["50 mK", "4.3 µeV", "1.5 × 10⁻⁶", "4.8 × 10⁻¹⁷"],
            ["100 mK", "8.6 µeV", "1.2 × 10⁻³", "7.0 × 10⁻⁹"],
            ["0.5 K", "43 µeV", "0.207", "0.023"],
            ["1.5 K", "129 µeV", "0.390", "0.222"],
          ],
          "Thermal probability of the upper spin state, 1/(1 + e^(hf/k_B·T)). QuantumAtlas calculation."
        ),
        p("At tens of millikelvin the spin is extremely well polarised. At 1.5 K it is not: even at 39 GHz one spin in five is thermally excited. Groups that run spins near 1 K therefore prepare and read them by moving electrons between dots rather than by waiting for the spin to cool, a point taken up in the section on hot qubits."),
      ],
    },
    {
      id: "dots-and-donors",
      heading: "Holding one electron: quantum dots and donors",
      blocks: [
        p("A spin qubit needs exactly one electron (or sometimes a small, known number) held in a small region, with its neighbours close enough to interact on demand. Silicon offers two ways to do this."),
        h3("Gate-defined quantum dots"),
        p("A quantum dot is a small pocket of low electrical potential, about tens of nanometres across, made by metal gate electrodes on top of a semiconductor. A positive voltage on a plunger gate pulls electrons into the pocket; barrier gates between pockets set how easily an electron can tunnel from one to the next. Because the charging energy of such a small region is large, the dot can be tuned until it holds exactly one electron, which a nearby charge sensor confirms. Two stacks are common."),
        ul(
          "Silicon MOS (metal-oxide-semiconductor): the electron sits at the interface between silicon and a thin silicon dioxide layer, directly under aluminium or polysilicon gates, much like the channel of an ordinary transistor. Veldhorst and colleagues describe their 2014 device as a silicon MOS quantum dot made with a multi-level gate stack of three aluminium layers on an isotopically purified ²⁸Si epilayer, and Yang and colleagues used a Si-MOS double dot for their 1.5 K work.",
          "Si/SiGe heterostructure: a strained silicon quantum well is buried between silicon-germanium layers, so the electron sits away from the oxide and its defects, under gates patterned on top. Xue and colleagues at QuTech describe their processor as built on an isotopically enriched ²⁸Si/SiGe heterostructure, and Noiri and colleagues at RIKEN write that their device was made on an isotopically enriched silicon/silicon-germanium heterostructure, with the dots defined in the enriched silicon quantum well. Both groups add a micromagnet on top for control, which a later section explains.",
        ),
        p("A gate-defined dot is engineered: its size, tunnel couplings and even its g-factor depend on gate voltages and interface disorder. That allows tuning, and it is also why no two dots are identical."),
        h3("Donor atoms"),
        p("The other route uses nature’s own quantum dot. A phosphorus atom in place of a silicon atom brings one extra electron, which stays loosely bound to it at low temperature. Bruce Kane’s 1998 Nature paper, ‘A silicon-based nuclear spin quantum computer’, proposed encoding quantum information in the nuclear spins of donor atoms in doped silicon, with single-spin logic operations driven by externally applied electric fields and spin measurement through currents of spin-polarised electrons, according to its abstract. The nucleus is very well isolated, and the bound electron acts as a handle for control and readout."),
        p("Mądzik and colleagues reported in 2021 a working version of this picture: two ion-implanted phosphorus-31 donor nuclei sharing one electron, which makes a three-qubit system of two nuclear spins and one electron spin. Their abstract describes a nuclear controlled-Z gate made by giving the shared electron a geometric phase, and a three-qubit GHZ state between the two nuclei and the electron. Their fidelities appear in the comparison section below."),
        table(
          ["Approach", "Where the qubit lives", "What sets it in place", "Example from the sources"],
          [
            ["Si-MOS dot", "Electron at the Si/SiO₂ interface", "Gate voltages", "Veldhorst et al. 2014; Yang et al. 2019"],
            ["Si/SiGe dot", "Electron in a buried Si quantum well", "Gate voltages", "Xue et al. 2021; Noiri et al. 2021"],
            ["Donor electron or nucleus", "A donor atom in the crystal (³¹P in Mądzik et al.)", "The atom itself", "Kane 1998 proposal; Mądzik et al. 2021"],
          ],
          "Three ways to hold a single spin in silicon. Device details are as described in each paper."
        ),
        callout("Identical atoms, imperfect placement", "A donor is identical to every other donor of the same isotope, which removes one source of spread. But ion implantation places atoms with some randomness in position, and the electron’s wavefunction around a donor is sensitive to exactly where its neighbour sits. Dots trade the identity of atoms for the tunability of gates. Neither approach removes the variability problem; each moves it."),
      ],
    },
    {
      id: "loss-divincenzo",
      heading: "The Loss–DiVincenzo proposal and the exchange interaction",
      blocks: [
        p("In 1997 Daniel Loss and David DiVincenzo wrote ‘Quantum computation with quantum dots’. Its abstract proposes a universal set of one- and two-qubit gates using the spin states of coupled single-electron quantum dots, with operations performed by gating the tunnelling barrier between neighbouring dots, and evaluates gate quality with a spin master equation that includes decoherence from a magnetic environment. The central idea is that the two-qubit gate needs no direct spin–spin magnetic coupling at all. It comes from the Pauli exclusion principle and electron tunnelling."),
        p("Here is the mechanism. Put one electron in each of two neighbouring dots. If the electrons’ spins form a singlet, the antisymmetric spin combination, their spatial wavefunction is symmetric, and both electrons may briefly hop onto the same dot. If they form a triplet, Pauli exclusion forbids both sitting in the same orbital, so the hop is blocked. Virtual hopping lowers the singlet’s energy relative to the triplets. That energy difference is the exchange energy J, and it acts on the spins as if they were coupled by a Heisenberg interaction."),
        math([
          "H_ex = J · S₁·S₂ = (J/4)·(X⊗X + Y⊗Y + Z⊗Z)",
          "S₁·S₂ = −3/4 on the singlet,  +1/4 on each of the three triplets",
          "J ≈ 4·t_c² / U    (two-site Hubbard estimate)",
        ], "J is written in frequency units (H/h). S = σ/2 for each spin; the eigenvalues −3/4 and +1/4 were checked numerically. t_c is the tunnel coupling, U the on-site charging energy. QuantumAtlas calculation."),
        example(
          "Why J is so easy to switch, and so easy to disturb",
          "Take illustrative values t_c = 20 µeV and U = 5 meV. Then J = 4 × (20 µeV)² / 5 meV = 0.32 µeV, which is J/h = 77 MHz.",
          "Halve the tunnel coupling to 10 µeV and J falls by four, to 19 MHz. Double it to 40 µeV and J rises to 310 MHz.",
          "The tunnel coupling itself depends roughly exponentially on the height and width of the barrier between the dots, so a modest change in barrier-gate voltage moves J by orders of magnitude. That is the on-off switch Loss and DiVincenzo wanted.",
          "The flip side: a 10% wobble in t_c from charge noise becomes a 21% wobble in J (1.1² = 1.21). The exchange gate inherits any electrical noise on the gates. Illustrative numbers; QuantumAtlas calculation.",
        ),
        p("The measured devices fit this picture. Noiri and colleagues report that they can control J from a few MHz to tens of MHz by changing the barrier-gate voltage, and Xue and colleagues write that their barrier gate tunes the exchange coupling from below 100 kHz to 20 MHz, both in the full texts of their papers. A range of more than two orders of magnitude from one gate voltage is what makes exchange a practical two-qubit switch."),
      ],
    },
    {
      id: "swap-and-sqrt-swap",
      heading: "From exchange to SWAP, √SWAP and a CNOT-class gate",
      blocks: [
        p("Switch J on for a time t and nothing else happens. The two spins evolve under U(t) = exp(−i·2π·J·t·S₁·S₂). Because S₁·S₂ has only two eigenvalues, the evolution is easy to follow. The three triplet states pick up one phase, the singlet another, and the gap between those phases grows as 2π·J·t. When the gap reaches π the singlet has flipped sign relative to the triplets, and flipping the sign of the antisymmetric part of a state is exactly what exchanging the two spins does."),
        math([
          "U(t) = exp(−i·2π·J·t·S₁·S₂)",
          "J·t = 1/2  →  U = e^(−iπ/4)·SWAP",
          "J·t = 1/4  →  U = e^(−iπ/8)·√SWAP",
          "√SWAP = [[1, 0, 0, 0], [0, (1+i)/2, (1−i)/2, 0], [0, (1−i)/2, (1+i)/2, 0], [0, 0, 0, 1]]",
        ], "Basis order |00⟩, |01⟩, |10⟩, |11⟩. NumPy agrees with both lines to 3 × 10⁻¹⁶ in operator norm after removing the global phase. QuantumAtlas calculation."),
        p("SWAP itself does not entangle; it only relabels which spin is which, although that is useful for moving quantum information along a chain of dots. Half of it is different. Applied to |01⟩, √SWAP gives ((1+i)/2)|01⟩ + ((1−i)/2)|10⟩, an equal-weight superposition of the two spins being exchanged and not exchanged, which is entangled. Loss and DiVincenzo showed that two √SWAP pulses separated by a single-qubit rotation, and followed by single-qubit rotations, give a controlled-phase gate. In our spin-up = |0⟩ convention, with Rz(θ) = diag(e^(−iθ/2), e^(iθ/2)), the sequence below is checked in NumPy."),
        math([
          "CZ = e^(iφ) · [Rz(π/2) ⊗ Rz(−π/2)] · √SWAP · [Rz(−π) ⊗ I] · √SWAP",
          "CNOT = (I ⊗ H) · CZ · (I ⊗ H)",
        ], "Matrices act right to left in time. Both identities hold to 3 × 10⁻¹⁶ (global phase i). The signs of the Rz angles depend on whether spin up is called |0⟩ or |1⟩. QuantumAtlas calculation."),
        example(
          "Gate times for a given exchange strength",
          "With J = 10 MHz, √SWAP needs t = 1/(4J) = 25 ns and a full SWAP needs 1/(2J) = 50 ns.",
          "With J = 1 MHz the same gates take 250 ns and 500 ns.",
          "So the speed of a spin two-qubit gate is set directly by how far J can be raised without driving the electrons into each other’s dots. QuantumAtlas calculation.",
        ),
        p("Is √SWAP itself in the same family as CNOT? Not quite. Two-qubit gates are grouped into families that differ only by single-qubit gates before and after, and a standard test, Makhlin’s invariants, gives (0, 1) for CNOT and (−i/4, 0) for √SWAP in our calculation. So one √SWAP is not locally equivalent to CNOT, but two of them, with the single Rz between, are. That is why the Loss–DiVincenzo recipe needs two exchange pulses."),
        circuit({
          title: "√SWAP built from CNOTs, acting on |q1 q0⟩ = |01⟩",
          n: 2,
          cols: [[g.X(0)], [g.CX(0, 1)], [g.H(0)], [g.CP(1, 0, Math.PI / 2)], [g.H(0)], [g.CX(0, 1)]],
          shots: 1024,
          predict: "The middle three gates are a controlled-√X, and the whole block CX · controlled-√X · CX equals √SWAP exactly. The X first puts the excitation on q0. What two outcomes should appear, and in what proportion?",
          explain: "About half the shots read 01 and half read 10 (exact probabilities 0.5 and 0.5; results show q0 as the rightmost bit). The excitation is shared between the two qubits: the entangled state ((1+i)/2)|01⟩ + ((1−i)/2)|10⟩. On spin hardware this would be one exchange pulse with J·t = 1/4; here it is rebuilt from the widget’s gate set. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Two √SWAPs make a SWAP",
          n: 2,
          cols: [[g.X(0)], [g.CX(0, 1)], [g.H(0)], [g.CP(1, 0, Math.PI / 2)], [g.H(0)], [g.CX(0, 1)], [g.CX(0, 1)], [g.H(0)], [g.CP(1, 0, Math.PI / 2)], [g.H(0)], [g.CX(0, 1)]],
          shots: 1024,
          predict: "Running the exchange for twice as long doubles J·t to 1/2. Which single outcome should every shot give?",
          explain: "Every shot reads 10: the excitation started on q0 and has moved entirely to q1 (probability 1.0, q0 rightmost). Two √SWAPs compose to SWAP, just as two exchange pulses of J·t = 1/4 make one of J·t = 1/2. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The textbook SWAP: three CNOTs",
          n: 2,
          cols: [[g.X(0)], [g.CX(0, 1)], [g.CX(1, 0)], [g.CX(0, 1)]],
          shots: 1024,
          predict: "Three alternating CNOTs are another way to write SWAP. Starting again from |01⟩, what is read out?",
          explain: "Every shot reads 10, the same as the previous circuit (probability 1.0). Gate-model hardware with CNOT as its native gate pays three two-qubit gates for a SWAP; an exchange-coupled spin pair can do it with one pulse, which is part of why SWAP chains are attractive for shuttling spin states. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "controlled-phase",
      heading: "Exchange plus a Zeeman difference: the controlled-phase gate",
      blocks: [
        p("The two-qubit devices in this lesson’s sources do not use √SWAP. They give the two spins different Zeeman frequencies, through a field gradient or different g-factors, and then pulse J. If the frequency difference ΔE_Z is much larger than J, the flip-flop part of the exchange (X⊗X + Y⊗Y) cannot swap the spins, because swapping would not conserve energy. What survives is the Z⊗Z part, which shifts the energies of the parallel and antiparallel spin states in opposite directions."),
        math([
          "H/h = (E_Z1·Z₁ + E_Z2·Z₂)/2 + J·S₁·S₂",
          "(E↑↑ + E↓↓) − (E↑↓ + E↓↑) = J   exactly, for any ΔE_Z",
          "conditional phase φ = 2π·∫J(t) dt,   CZ when ∫J dt = 1/2",
        ], "The sum of the two antiparallel eigenvalues is −J/2 and of the two parallel ones +J/2, whatever the gradient; checked by diagonalising H for J = 1, 10 and 50 MHz. QuantumAtlas calculation."),
        p("There is a catch. The true eigenstates in the antiparallel block are not exactly |01⟩ and |10⟩; they are tilted by an amount of order J/ΔE_Z. A pulse that switches J on and off abruptly leaves a little population swapped. Switching smoothly lets the states follow the tilt and return, so the only effect left is the conditional phase. The simulation below shows how large the difference is."),
        example(
          "Square pulse versus raised-cosine pulse",
          "Use the two qubit frequencies that Xue and colleagues report, 11.993 GHz and 11.890 GHz, so ΔE_Z = 103 MHz, and a gate time of 100 ns.",
          "Square pulse: J = 5 MHz for 100 ns gives ∫J dt = 0.5, a conditional phase of exactly π. But 0.16% of the population is left swapped between |01⟩ and |10⟩, and the average gate fidelity to the nearest CZ-type gate is 99.935%.",
          "Raised-cosine pulse: J(t) = J_max·(1 − cos(2πt/T))/2 with J_max = 10 MHz has the same area, ∫J dt = J_max·T/2 = 0.5. The leftover swap falls to 1.5 × 10⁻⁷ and the fidelity rises to 99.99999%.",
          "Xue and colleagues describe their 100 ns controlled-phase pulse as a windowed exchange envelope and list a value of 10.06 MHz for its amplitude parameter, the same size as the 10 MHz this ideal calculation needs. Noise-free model; QuantumAtlas calculation.",
        ),
        table(
          ["Error in ∫J dt", "Phase error", "Average gate fidelity", "Infidelity"],
          [
            ["1%", "0.031 rad", "99.985%", "1.5 × 10⁻⁴"],
            ["3%", "0.094 rad", "99.867%", "1.3 × 10⁻³"],
            ["5%", "0.157 rad", "99.631%", "3.7 × 10⁻³"],
            ["10%", "0.314 rad", "98.532%", "1.5 × 10⁻²"],
          ],
          "A controlled-phase gate whose exchange integral is off by a fraction ε applies a phase π(1 + ε) instead of π. Fidelity uses F_avg = (4·F_pro + 1)/5 for two qubits. QuantumAtlas calculation."
        ),
        p("Combine this table with the Hubbard estimate. A 5% error in the pulse area costs about 0.4% fidelity, and a 5% error in J needs only a 2.5% wobble in the tunnel coupling. Keeping two-qubit errors below the roughly 1% level often quoted for the surface code therefore means holding the barrier potential very steady, which is why charge noise in the gate stack is a central concern for this platform."),
      ],
    },
    {
      id: "isotopes",
      heading: "Quiet silicon: removing ²⁹Si nuclear spins",
      blocks: [
        p("Early spin qubits were made in gallium arsenide, where every gallium and arsenic nucleus carries a nuclear spin. An electron in a dot overlaps with a large number of nuclei, and their combined random magnetic field, the Overhauser field, shifts the qubit frequency by a different amount from one run to the next. Averaging over those shifts dephases the qubit quickly. Veldhorst and colleagues write in their 2014 paper that using ²⁸Si removes the dephasing effect of the nuclear spin bath present in those earlier studies."),
        p("Silicon helps because its main isotope, ²⁸Si, has no nuclear spin. Only the less common isotope ²⁹Si does. Growing the qubit layer from isotopically enriched source material leaves very few spinful nuclei. The enriched layers in the papers opened for this lesson all quote the same level: Veldhorst and colleagues, Yang and colleagues and Noiri and colleagues each report 800 parts per million of residual ²⁹Si."),
        example(
          "How many nuclear spins does one electron see?",
          "Suppose, for illustration, that a dot’s electron spreads over about 10⁵ silicon atoms.",
          "At 800 ppm ²⁹Si, the electron overlaps on average 10⁵ × 8 × 10⁻⁴ = 80 spinful nuclei.",
          "Their random field scales roughly as the square root of the number: √80 ≈ 8.9 units of a single nuclear contribution. Reducing ²⁹Si further to 50 ppm would leave 5 nuclei and √5 ≈ 2.2 units, four times smaller.",
          "The square-root rule is a statistical estimate for randomly oriented spins, not a measured value; the dot size is an illustration. QuantumAtlas calculation.",
        ),
        p("The measured coherence followed. In the full text of their paper, Veldhorst and colleagues report a Ramsey dephasing time T₂* = 120 µs, a Hahn-echo time of 1.2 ms, and T₂ = 28 ms with a Carr–Purcell sequence of 500 refocusing pulses, at a static field of 1.4 T and a base temperature of about 50 mK. They narrowed the resonance linewidth to 2.4 kHz and state that these coherence times exceed those of previous quantum dot qubits by two orders of magnitude."),
        example(
          "Does the linewidth match T₂*?",
          "A resonance that dephases with time constant T₂* has a linewidth of order 1/(π·T₂*).",
          "1/(π × 120 µs) = 2.65 kHz. Veldhorst and colleagues report (2.4 ± 0.2) kHz.",
          "The two numbers agree to about 10%, as they should if the same slow frequency noise sets both. QuantumAtlas calculation from the reported values.",
        ),
        table(
          ["Time scale (Veldhorst et al. 2014)", "Value", "Ratio to the 1.6 µs π pulse"],
          [
            ["T₂* (Ramsey)", "120 µs", "75"],
            ["T₂ (Hahn echo)", "1.2 ms", "750"],
            ["T₂ (CPMG, 500 pulses)", "28 ms", "17,500"],
          ],
          "Reported coherence times and the π-pulse length used in their randomised benchmarking. The ratio is how many π pulses fit in one coherence time. QuantumAtlas arithmetic."
        ),
        p("The ratios show the value of refocusing. Without echoes, only about 75 slow π pulses fit inside T₂*. With dynamical decoupling the spin stays coherent for thousands of pulse times, which means the remaining noise is slow and can be undone. Removing nuclear spins does not remove every noise source: charge noise acting through the g-factor and through any magnetic field gradient remains, and it is now often the limiting one."),
      ],
    },
    {
      id: "control",
      heading: "Rotating one spin: ESR, EDSR and frequency addressing",
      blocks: [
        p("A single-qubit gate is a resonant drive. An oscillating magnetic field at the qubit frequency, perpendicular to the static field, makes the spin precess from |0⟩ towards |1⟩ at the Rabi frequency; the drive’s duration sets the rotation angle and its phase sets the axis. This is electron spin resonance, ESR. Veldhorst and colleagues delivered it through an on-chip microwave transmission line; their fastest measured Rabi period was 400 ns, and their benchmarking used π pulses of 1.6 µs."),
        p("Magnetic drives are weak and hard to confine to one dot, so most Si/SiGe devices use electric dipole spin resonance, EDSR, instead. A micromagnet patterned next to the dots creates a field that changes with position. An oscillating voltage on a gate shakes the electron back and forth inside that gradient, so the electron feels an oscillating magnetic field and rotates. Noiri and colleagues describe a titanium–cobalt micromagnet generating the gradient, with gates implemented by fast EDSR and a Rabi frequency of 4.867 MHz at their operating point."),
        example(
          "Gate time from a Rabi frequency",
          "A π rotation takes half a Rabi period: t_π = 1/(2·f_R). For f_R = 4.867 MHz, t_π = 102.7 ns and a π/2 rotation takes 51.4 ns.",
          "Noiri and colleagues report a CNOT gate time of 103 ns, which matches one π rotation at this Rabi frequency: their CNOT is a controlled rotation, a π pulse that only flips the target when the control is in the right state. QuantumAtlas calculation from the reported values.",
        ),
        p("The micromagnet also gives each dot a slightly different total field, so neighbouring qubits resonate at different frequencies and a drive at one frequency addresses one qubit. A second way to separate frequencies needs no magnet: the g-factor of a MOS dot shifts with the electric field from the gates. Veldhorst and colleagues report moving their resonance by more than 8 MHz this way, over 3,000 times their 2.4 kHz linewidth (8 MHz / 2.4 kHz = 3,333)."),
        example(
          "What the reported frequencies imply about the micromagnet",
          "Noiri and colleagues apply 0.408 T in-plane and report an average Zeeman energy of about 15.7 GHz, with the two qubits about 300 MHz apart.",
          "At g = 2, 15.7 GHz corresponds to a total field of 0.561 T. The applied field alone would give only 11.42 GHz, so about 0.15 T along the quantisation axis must come from elsewhere, and the micromagnet is the natural candidate. The 300 MHz split corresponds to a field difference of about 10.7 mT between the two dots.",
          "Xue and colleagues apply about 320 mT and report 11.993 and 11.890 GHz, implying about 0.43 T in total and a 3.7 mT difference. These field values are our inference from g = 2, not numbers stated in either paper. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "readout",
      heading: "Reading a spin: spin-to-charge conversion and Pauli blockade",
      blocks: [
        p("A single spin’s magnetic moment is far too small to measure directly with electronics. Every silicon spin qubit is read by converting spin into charge, and charge is easy to sense: a nearby single-electron transistor or sensing dot changes its current by a large factor when one electron enters or leaves a neighbouring dot."),
        h3("Energy-selective tunnelling (Elzerman readout)"),
        p("Elzerman and colleagues demonstrated electrical single-shot readout of an individual electron spin in a quantum dot in 2004. Their abstract describes converting the spin state into a charge state and detecting it with a quantum point contact, with a measurement visibility of about 65% and spin relaxation times up to 0.85 ms at 8 T. The recipe in general form:"),
        ol(
          "Tune the dot so that the electrochemical energy of the spin-up (higher Zeeman) state lies above the Fermi level of a nearby electron reservoir, and the spin-down state lies below it.",
          "If the electron is in the upper spin state, it can tunnel out to the reservoir; a spin-down electron cannot.",
          "The charge sensor sees a brief blip while the dot is empty, until a spin-down electron tunnels back in. A blip means |1⟩; no blip means |0⟩. Noiri and colleagues read their qubits by this kind of energy-selective tunnelling to neighbouring reservoirs; Xue and colleagues use a sensing dot as the charge detector.",
        ),
        example(
          "Why the Zeeman energy must beat the temperature",
          "Simple model: place the reservoir’s Fermi level midway between the two spin levels, so each sits E_Z/2 away. The chance of a thermally wrong tunnelling event is then about 1/(1 + e^(E_Z/(2·k_B·T))).",
          "14 GHz (57.9 µeV) with electrons at 100 mK (k_B·T = 8.6 µeV): exponent 3.36, error about 3.4%.",
          "15.7 GHz with the 60 mK electron temperature that Noiri and colleagues report: exponent 6.28, error about 0.19%.",
          "39.14 GHz at 100 mK: exponent 9.39, error about 8 × 10⁻⁵. At 1.5 K the same model gives 35% to 44% errors, so reservoir-based readout fails for hot qubits. A one-parameter illustration; real readout errors also include tunnelling-time and sensor-noise limits. QuantumAtlas calculation.",
        ),
        h3("Pauli spin blockade"),
        p("The second method needs no reservoir. Two electrons sit in neighbouring dots, the (1,1) charge configuration. Tilting the potential invites the left electron to move onto the right dot, giving (0,2). In the lowest orbital of one dot, two electrons can only form a spin singlet. So of the four two-spin states, only the singlet (or the one state that maps onto it when the qubits have different frequencies) is allowed to move; the three triplets are blocked and stay in (1,1). The charge sensor sees whether the electron moved, and that reveals a spin property of the pair. Yang and colleagues describe their 1.5 K readout as based on a variation of Pauli spin blockade, giving spin parity readout: it reports whether the two spins are parallel or antiparallel rather than each spin separately."),
        callout("Counting outcomes", "Elzerman readout measures one spin against a reservoir. Blockade readout measures a property of a pair: one outcome for one state out of four, or for two out of four in the parity version. To read a specific qubit with blockade, the partner spin must be in a known state, which costs extra operations."),
      ],
    },
    {
      id: "fidelities",
      heading: "What groups have reported",
      blocks: [
        p("Two-qubit fidelity above 99% was a long-standing target for semiconductor spins, because about 1% is the error level usually quoted for the surface code threshold. Three groups reported crossing it in 2021 preprints, with different hardware and different benchmarking methods."),
        table(
          ["Group and device", "Single-qubit", "Two-qubit", "Method"],
          [
            ["Veldhorst et al. 2014, Si-MOS dot, 1 qubit", "99.59% average control fidelity", "Not part of the work", "Clifford randomised benchmarking"],
            ["Xue et al. 2021, Si/SiGe, 2 qubits", "99.61% to 99.87% per gate (99.72% average)", "Controlled-phase 99.65 ± 0.15%", "Gate set tomography"],
            ["Noiri et al. 2021, Si/SiGe, 2 qubits", "99.84% for each qubit", "CNOT 99.51 ± 0.02%, 103 ns", "Randomised and interleaved benchmarking"],
            ["Mądzik et al. 2021, two ³¹P nuclei and one electron", "Up to 99.95(2)%", "99.37(11)%", "Gate set tomography"],
            ["Yang et al. 2019, Si-MOS double dot at 1.5 K", "98.6%", "CZ above 90%", "Randomised benchmarking; repeated CZ cycles"],
          ],
          "Reported values as stated by each group. Xue, Noiri, Yang and Veldhorst values were read in the full texts; Mądzik values are from the abstract. Different methods are not directly comparable."
        ),
        p("Caveats apply. Xue and colleagues note that with crosstalk and idling errors on the neighbouring qubit included, average single-qubit fidelities stay above 99% but fall below the 99.72% of the single-qubit subspace. Randomised benchmarking averages over a gate set, while gate set tomography reconstructs each gate. And these are two- or three-qubit devices; gate quality in a large array with shared control lines is a separate question."),
        example(
          "What a fidelity means for a circuit",
          "If every two-qubit gate fails independently, a circuit of 100 such gates succeeds with probability about F¹⁰⁰.",
          "At 99.65% (Xue): 0.9965¹⁰⁰ = 0.704. At 99.51% (Noiri): about 0.61. At 99.37% (Mądzik): 0.532. At 99%: 0.366.",
          "Small differences in the third decimal place decide whether a 100-gate circuit mostly works. This simple product ignores single-qubit, idle and readout errors, which make things worse. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "hot-qubits",
      heading: "Hot qubits: operating near 1.5 K",
      blocks: [
        p("A dilution refrigerator reaches tens of millikelvin but has little cooling power at its coldest stage, which limits how much control electronics can sit beside the qubits. Yang and colleagues argued that spin qubits might tolerate far warmer conditions. Their 2019 paper reports a two-qubit silicon unit cell operating at about 1.5 K, with single-qubit gate fidelity of 98.6% and T₂* of 2.0 ± 0.3 µs at that temperature, in isotopically enriched ²⁸Si with 800 ppm ²⁹Si."),
        p("The trick follows from the earlier tables. At 1.5 K, k_B·T = 129 µeV, comparable to the Zeeman energy, so a reservoir would randomise the spins and spoil Elzerman readout. Their abstract describes isolating the dots from the reservoir and initialising and reading the qubits through tunnelling between the two dots, which the full text identifies as a variation of Pauli spin blockade. The singlet–triplet energy gap of a doubly occupied dot can be much larger than the Zeeman energy, so blockade survives where energy-selective tunnelling does not."),
        example(
          "What warmth costs",
          "At 1.4 T (39 GHz), the thermal excited-state population is 7 × 10⁻⁹ at 100 mK but 0.22 at 1.5 K. Spins cannot be initialised by simply waiting.",
          "T₂* was 2 µs, against 120 µs for Veldhorst and colleagues’ 2014 device at about 50 mK, a factor of 60, though the devices and fields differ.",
          "The gain is cooling power. Yang and colleagues state that a pumped ⁴He system offers orders of magnitude more cooling power than dilution refrigerators; they give no figure in the text, so none is quoted here.",
        ),
        callout("What has and has not been shown", "Operation above one kelvin has been demonstrated for small unit cells, with fidelities below those of the best millikelvin devices (98.6% single-qubit, two-qubit CZ above 90% in this paper). It is evidence that warmer operation is possible, not that a warm large-scale processor exists."),
      ],
    },
    {
      id: "manufacturing",
      heading: "Manufacturing, uniformity and Intel’s Tunnel Falls",
      blocks: [
        p("The platform’s main promise is industrial: if a qubit is essentially a transistor-like device, perhaps the fabs that make billions of transistors can make millions of qubits. Intel’s press release of 15 June 2023 announced Tunnel Falls, which the company describes as a 12-qubit silicon spin chip released to research labs. The following are Intel’s claims as stated in that release:"),
        ul(
          "Each qubit device is essentially a single-electron transistor, and the information is stored in the spin of a single electron.",
          "Silicon spin qubits are up to a million times smaller than other qubit types, at roughly 50 nm by 50 nm (the release also captions the chip itself as about 50 nm square, so the wording is loose).",
          "Chips are fabricated on 300 mm wafers in Intel’s D1 facility using techniques including EUV lithography; each wafer provides over 24,000 quantum dot devices, and the 12-qubit device has a 95% yield rate across the wafer.",
          "A 12-dot device can be configured as four to twelve usable qubits; a next-generation chip was expected in 2024; first recipients included the Laboratory for Physical Sciences, Sandia National Laboratories, the University of Rochester and the University of Wisconsin-Madison.",
        ),
        p("The release reports yield and device counts. It does not give gate fidelities or coherence times for Tunnel Falls, so none are attached to it here."),
        example(
          "Why yield is harder than it sounds",
          "Illustration: suppose a 12-dot device works only if all 12 dots work, and dots fail independently. A 95% device yield then needs each dot to work with probability 0.95^(1/12) = 0.99573.",
          "With that same per-dot yield, a 100-dot array is fully working 65% of the time, a 1,000-dot array 1.4% of the time, and a million-dot array essentially never; it would contain about 4,265 dead dots on average.",
          "Large arrays therefore need architectures that route around dead sites, or a per-dot yield far closer to 1. This is our model, not Intel’s definition of yield. QuantumAtlas calculation.",
        ),
        p("Yield is only the first hurdle. A working dot still differs from its neighbours in g-factor, tunnel couplings and charge offsets, so each qubit needs its own calibrated voltages and pulses. Wiring is the other wall. If each qubit needed about two dedicated gate lines (a plunger and a barrier, an illustrative count), a million qubits would need two million lines into the cryostat. Shared control and cryogenic electronics are active research directions, taken up in the Control Electronics lesson."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["Compute the spin qubit frequency at B = 0.25 T with g = 2.", "f = 27.99 GHz/T × 0.25 T = 7.00 GHz."],
          ["What field gives a 20 GHz qubit with g = 2?", "B = 20 / 27.99 = 0.715 T."],
          ["At 50 mK, what fraction of 14 GHz spins is thermally excited, and why is that good news?", "hf/k_BT = 13.44, so the fraction is 1/(1 + e^13.44) = 1.5 × 10⁻⁶. The spins relax almost entirely into |0⟩, so waiting initialises them."],
          ["With J = 5 MHz, how long does √SWAP take, and how long does a full SWAP take?", "√SWAP needs J·t = 1/4, so t = 50 ns; SWAP needs J·t = 1/2, so t = 100 ns."],
          ["What does √SWAP do to |01⟩, and what are the measurement probabilities?", "It gives ((1+i)/2)|01⟩ + ((1−i)/2)|10⟩. Each squared magnitude is 1/2, so 01 and 10 each appear half the time; the state is entangled."],
          ["Why is one √SWAP not enough to make a CNOT, while two are?", "√SWAP lies in a different local-equivalence family from CNOT (different Makhlin invariants), so no single-qubit gates can turn it into CNOT. Two √SWAPs separated by a Z rotation, followed by Z rotations, give CZ, and Hadamards on the target turn CZ into CNOT."],
          ["In the large-gradient regime, a raised-cosine exchange pulse lasts 80 ns. What peak J gives a CZ?", "The area is J_max·T/2 and must equal 1/2, so J_max = 1/T = 12.5 MHz."],
          ["The exchange estimate is J = 4t_c²/U. If charge noise changes t_c by 2%, by how much does J change, and roughly what gate error follows for a CZ?", "J scales as t_c², so it changes by about 4% (1.02² = 1.0404). A 4% area error gives a phase error of 0.127 rad and an infidelity of roughly 2.4 × 10⁻³, between the 3% and 5% rows of the table."],
          ["Veldhorst and colleagues report T₂* = 120 µs. Estimate the resonance linewidth and compare with their measured value.", "1/(π × 120 µs) = 2.65 kHz, against a reported (2.4 ± 0.2) kHz."],
          ["Why does isotopic enrichment improve coherence, and why does it not remove all dephasing?", "²⁸Si has no nuclear spin, so enrichment removes most of the random nuclear field that shifts the qubit frequency. Charge noise still shifts the frequency through the g-factor and through motion in a micromagnet gradient."],
          ["A device has two-qubit fidelity 99.5%. Estimate the success probability of a 50-gate circuit, ignoring other errors.", "0.995⁵⁰ = 0.778, so about 78%."],
          ["Why does Elzerman readout stop working near 1.5 K, and what replaces it in Yang and colleagues’ work?", "k_B·T = 129 µeV is comparable to the Zeeman energy, so electrons tunnel to and from the reservoir regardless of spin. Yang and colleagues isolate the dots from the reservoir and read spin parity through a variation of Pauli spin blockade between the two dots."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum computation with quantum dots", url: "https://arxiv.org/abs/cond-mat/9701055", publisher: "D. Loss, D. P. DiVincenzo, Phys. Rev. A 57, 120 (1998), arXiv:cond-mat/9701055", note: "Opened 21 December 2026 (abstract). Checked: a universal set of one- and two-qubit gates using spin states of coupled single-electron quantum dots; operations by gating the tunnelling barrier between neighbouring dots; gate quality evaluated with a spin master equation including decoherence from a magnetic environment; DOI 10.1103/PhysRevA.57.120." },
    { title: "A silicon-based nuclear spin quantum computer", url: "https://ideas.repec.org/a/nat/nature/v393y1998i6681d10.1038_30156.html", publisher: "B. E. Kane, Nature 393, 133–137 (1998); abstract listing on RePEc IDEAS", note: "Opened 21 December 2026 (bibliographic record with abstract; the nature.com page did not load). Checked: information encoded onto the nuclear spins of donor atoms in doped silicon; single-spin logic operations driven by externally applied electric fields; spin measurement with currents of spin-polarised electrons; volume, issue and pages. The abstract does not name the donor species." },
    { title: "An addressable quantum dot qubit with fault-tolerant control fidelity", url: "https://arxiv.org/pdf/1407.1950", publisher: "M. Veldhorst et al., arXiv:1407.1950 (2014), DOI 10.1038/nnano.2014.216", note: "Opened 21 December 2026 (abstract page and full text). Checked: silicon MOS dot with a three-layer aluminium gate stack; 800 ppm residual ²⁹Si; B₀ = 1.4 T and resonance near 39.1408 GHz with g* ≈ 1.998; base temperature about 50 mK; on-chip transmission line for ESR; fastest Rabi period 400 ns and 1.6 µs π pulses in benchmarking; T₂* = 120 µs, Hahn echo 1.2 ms, CPMG T₂ = 28 ms; linewidth 2.4 kHz; Stark tuning over 8 MHz; 99.59% control fidelity by Clifford randomised benchmarking; spin-to-energy readout with an SET." },
    { title: "Single-shot read-out of an individual electron spin in a quantum dot", url: "https://arxiv.org/abs/cond-mat/0411232", publisher: "J. M. Elzerman et al., arXiv:cond-mat/0411232 (2004), DOI 10.1038/nature02693", note: "Opened 21 December 2026 (abstract). Checked: electrical single-shot measurement of one electron spin by converting spin to charge and detecting it with a quantum point contact; measurement visibility about 65%; spin relaxation times up to 0.85 ms at 8 T." },
    { title: "Computing with spin qubits at the surface code error threshold", url: "https://arxiv.org/pdf/2107.00628", publisher: "X. Xue et al., arXiv:2107.00628 (2021), DOI 10.1038/s41586-021-04273-w", note: "Opened 21 December 2026 (abstract page and full text). Checked: isotopically enriched ²⁸Si/SiGe heterostructure; external field about 320 mT; qubit frequencies 11.993 and 11.890 GHz; exchange tunable from below 100 kHz to 20 MHz; 100 ns controlled-phase pulse with a 10.06 MHz amplitude parameter; GST fidelities 99.61% to 99.87% for single-qubit gates (99.72% average) and 99.65 ± 0.15% for the controlled phase; readout with a sensing dot; abstract’s statement that fidelities stay above 99% with crosstalk and idling included." },
    { title: "Fast universal quantum control above the fault-tolerance threshold in silicon", url: "https://arxiv.org/pdf/2108.02626", publisher: "A. Noiri et al., Nature 601, 338–342 (2022), arXiv:2108.02626", note: "Opened 21 December 2026 (abstract page and full text). Checked: enriched silicon/silicon-germanium heterostructure with a titanium–cobalt micromagnet; in-plane field 0.408 T; average Zeeman energy about 15.7 GHz with about 300 MHz splitting; Rabi frequency 4.867 MHz; J tunable from a few MHz to tens of MHz; CNOT by EDSR controlled rotation, 99.51 ± 0.02% in 103 ns (interleaved RB); single-qubit 99.84% for each qubit; 800 ppm ²⁹Si; electron temperature about 60 mK; readout by energy-selective tunnelling to reservoirs." },
    { title: "Precision tomography of a three-qubit donor quantum processor in silicon", url: "https://arxiv.org/abs/2106.03082v3", publisher: "M. T. Mądzik et al., arXiv:2106.03082 (2021), DOI 10.1038/s41586-021-04292-7", note: "Opened 21 December 2026 (abstract). Checked: two ion-implanted ³¹P donor nuclei and one shared electron; nuclear CZ gate via a geometric phase on the electron; Bell-state fidelities up to 94.2(2.7)%; GST single-qubit fidelities up to 99.95(2)%, two-qubit 99.37(11)%, two-qubit preparation and measurement 98.95(4)%; three-qubit GHZ state at 92.5(1.0)%." },
    { title: "Silicon quantum processor unit cell operation above one Kelvin", url: "https://arxiv.org/pdf/1902.09126", publisher: "C. H. Yang et al., arXiv:1902.09126 (2019), DOI 10.1038/s41586-020-2171-6", note: "Opened 21 December 2026 (abstract page and full text). Checked: Si-MOS double dot isolated from the reservoir, operated at about 1.5 K; readout by a variation of Pauli spin blockade giving spin parity; single-qubit fidelity 98.6% and T₂* = 2.0 ± 0.3 µs at 1.5 K; CZ by pulsing the J gate with fidelity above 90%; 800 ppm residual ²⁹Si; operation down to 0.1 T quoted as a 3.5 GHz control frequency; statement that pumped ⁴He offers orders of magnitude more cooling power than dilution refrigerators, with no figure given." },
    { title: "Intel’s New Chip to Advance Silicon Spin Qubit Research for Quantum Computing", url: "https://www.intc.com/news-events/press-releases/detail/1626/intels-new-chip-to-advance-silicon-spin-qubit-research", publisher: "Intel Corporation press release, 15 June 2023", note: "Opened 21 December 2026. Checked (company claims): Tunnel Falls as a 12-qubit silicon spin chip; four to twelve usable qubits per 12-dot device; qubits as single-electron transistors; up to a million times smaller than other qubit types, about 50 nm by 50 nm; 300 mm wafers in the D1 facility with EUV lithography; over 24,000 quantum dot devices per wafer; 95% yield rate across the wafer; next-generation chip expected in 2024; first research recipients." },
    { title: "CODATA Recommended Values of the Fundamental Physical Constants: 2022 (wall chart)", url: "https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf", publisher: "NIST, Special Publication 961 (May 2024)", note: "Opened 21 December 2026. Checked: Bohr magneton 9.2740100657(29) × 10⁻²⁴ J/T; electron g-factor magnitude 2.00231930436092; exact values of h, k and e." },
  ],
};
