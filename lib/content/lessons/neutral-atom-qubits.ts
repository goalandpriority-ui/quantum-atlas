import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, table, check, circuit, g } from "../lessonBuild";

export const neutralAtomQubitsLesson: Lesson = {
  slug: "neutral-atom-qubits",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Neutral-Atom Qubits",
  seoTitle: "Neutral-Atom Qubits: Optical Tweezers, 50% Loading Statistics, AOD Rearrangement, Hyperfine and Nuclear-Spin Qubits, Rydberg States, the Blockade Radius, the CZ Gate, 99.5% Fidelity, Atom Loss and Analogue Mode, with Worked Numbers",
  description:
    "How single uncharged atoms held by focused laser beams become qubits: why each optical tweezer loads with about 50% probability and what that means for a defect-free array (0.5^N, computed), rearrangement with acousto-optic deflectors, hyperfine qubits in ⁸⁷Rb and ¹³³Cs and nuclear-spin qubits in ¹⁷¹Yb, how Rydberg states grow with n, the blockade radius from C6 and Ω (8.4 µm for QuEra’s published C6), the Jaksch and Levine CZ protocols checked in NumPy, the 99.5% gates of Evered and colleagues, the 6,100-atom Caltech array, atom loss and continuous reloading, millisecond readout against microsecond superconducting cycles, and analogue simulation.",
  intro: [
    "A neutral-atom quantum computer stores each qubit in one uncharged atom, usually rubidium, caesium or ytterbium, held in a vacuum chamber by a tightly focused laser beam called an optical tweezer. Hundreds or thousands of tweezers can be made at once, and the atoms in them can be moved around while the machine runs. The qubit states are two long-lived internal levels of the atom. To make two atoms interact, a laser lifts them briefly into a Rydberg state, a level so highly excited that the outer electron orbits far from the core and the atom becomes enormously sensitive to its neighbours.",
    "This lesson works through the platform from the bottom up with numbers you can check. It computes the odds that a randomly loaded array has no gaps, the expected number of atoms, how the size and lifetime of a Rydberg atom scale with its principal quantum number n, and the blockade radius from a published interaction coefficient. It simulates the two-pulse CZ gate of Levine and colleagues in NumPy to confirm that the published pulse parameters really give a controlled-phase gate, and it turns reported fidelities, loss rates and imaging times into error and time budgets.",
    "Every device number comes from a paper or technical document opened for this lesson and is labelled as the authors’ or company’s reported value at the date of the source. Numbers I chose myself are labelled as illustrations, and every calculated value was checked in NumPy. The comparison lesson on hardware platforms and the error-correction lesson already summarise the headline results; here the aim is to explain why the hardware behaves as it does, and where it still falls short.",
  ],
  youWillLearn: [
    "How an optical tweezer traps a single atom, why collisions leave each tweezer with one atom only about half the time, and why a defect-free array of N sites has probability 0.5^N without rearrangement.",
    "How acousto-optic deflectors move atoms into a gap-free pattern, and how per-move success rates multiply into the success of a whole rearrangement.",
    "The main qubit encodings: hyperfine clock states in ⁸⁷Rb and ¹³³Cs, the nuclear spin of ¹⁷¹Yb, and the ground–Rydberg pair used for analogue simulation.",
    "How a Rydberg atom’s orbit size (n²), radiative lifetime (about n³) and van der Waals coefficient C6 (about n¹¹) scale with n, and what that means for gates.",
    "How the Rydberg blockade works, how to compute the blockade radius R_b = (C6/Ω)^(1/6), and why blockade gives a CZ gate.",
    "The Jaksch π–2π–π gate and the two-pulse global gate of Levine and colleagues, with a NumPy check of the published pulse parameters.",
    "What limits fidelity at the 99.5% level reported by Evered and colleagues, how atom loss and reloading are handled, and why a run takes milliseconds while gates take hundreds of nanoseconds.",
    "How the same hardware runs in an analogue mode, evolving a whole array under one programmable Hamiltonian.",
  ],
  prerequisites: [
    { slug: "quantum-hardware", title: "Quantum Hardware" },
    { slug: "cnot-and-controlled-gates", title: "CNOT and Controlled Gates" },
  ],
  next: [
    { slug: "photonic-qubits", title: "Photonic Qubits" },
    { slug: "the-surface-code", title: "The Surface Code" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every formula and calculated value (loading and rearrangement probabilities, binomial tails, Rydberg scaling ratios, van der Waals shifts and blockade radii, the simulation of the Levine–Keesling two-pulse CZ protocol, gate durations, error budgets, loss rates and time budgets) was checked in NumPy 2.5.3 (QuantumAtlas calculation). Circuit widgets are QuantumAtlas simulations, which are noiseless. Each reference below was opened on 21 December 2026, and its note says what was checked there. Hardware figures are the authors’ or companies’ reported values at the date of the source, not rankings.",
  sections: [
    {
      id: "holding-atoms-with-light",
      heading: "Holding one atom with a beam of light",
      blocks: [
        p("An optical tweezer is a laser beam focused through a high-quality lens to a spot about a micrometre across. The laser is tuned to a wavelength longer than the atom’s strong absorption lines, at which the light’s electric field pulls the atom’s electron cloud slightly out of shape and the atom is drawn towards the brightest point. The result is a small three-dimensional well, deep enough to hold an atom that has first been laser-cooled to a few microkelvin, but far too shallow to hold a room-temperature atom. The Pasqal review by Henriet and colleagues describes tweezers about 1 µm in diameter with a trapping volume of a few cubic micrometres, fed from a magneto-optical trap that holds about a million atoms in roughly a cubic millimetre."),
        p("To make an array, the light is shaped before the lens. A spatial light modulator (SLM) imprints a computed phase pattern on the beam so that the lens produces hundreds or thousands of spots at once; acousto-optic deflectors (AODs) instead split and steer beams with radio-frequency sound waves in a crystal, which makes them fast and movable. The Caltech team of Manetsch, Endres and colleagues generated 12,001 tweezer spots, of which 11,998 were usable, spaced 7.2 µm apart over a field of view 1.5 mm across, with an average depth equivalent to k_B × 0.18 mK and about 1.4 mW of laser power per tweezer at the atoms."),
        example(
          "How cold must an atom be to stay in a 0.18 mK trap?",
          "A trap depth quoted as k_B × 0.18 mK means the well is 1.380649 × 10⁻²³ J/K × 1.8 × 10⁻⁴ K = 2.49 × 10⁻²⁷ J deep.",
          "An atom at temperature T has thermal energy of order k_B·T. Manetsch and colleagues infer about 4.3 µK during their microwave operations, which they ran at a lowered depth of k_B × 55 µK. The ratio of depth to temperature there is 55/4.3 = 12.8, so the atom sits near the bottom of the well.",
          "At room temperature, 300 K, k_B·T is 300/1.8 × 10⁻⁴ ≈ 1.7 million times the full trap depth. That is why loading always starts from a laser-cooled cloud. QuantumAtlas calculation from the reported values.",
        ),
        h3("Why each tweezer holds one atom only about half the time"),
        p("When a tweezer is switched on inside a cold cloud, atoms fall into it at random. Once two atoms are in the same tiny volume, light-assisted collisions eject them in pairs. The net effect is that a tweezer ends up with either zero or one atom, with roughly equal chance. Henriet and colleagues state that each tweezer is filled only about 50% of the time, holding at most one atom. Manetsch and colleagues report an average filling of 51.2% across their array, 6,139 atoms per loading on average over 16,000 repetitions, with the lowest single site at 25.1%."),
        p("This is good news and bad news. Good, because a site never holds two atoms, which would spoil the qubit. Bad, because the pattern of filled sites is random every time. If the sites fill independently with probability p, the number of atoms N_atoms in an array of M sites follows a binomial distribution, and the chance that every site is full is p^M."),
        math([
          "P(all M sites filled) = p^M",
          "E[N_atoms] = p·M,     standard deviation = √(M·p·(1 − p))",
          "P(N_atoms ≥ k) = Σ_{j=k}^{M} C(M, j)·p^j·(1 − p)^(M − j)",
        ], "Independent loading with probability p per site. QuantumAtlas calculation."),
        table(
          ["Sites M", "P(no gaps) at p = 0.5", "Expected atoms", "Standard deviation"],
          [
            ["1", "0.5", "0.5", "0.50"],
            ["5", "0.031", "2.5", "1.12"],
            ["10", "9.8 × 10⁻⁴", "5", "1.58"],
            ["20", "9.5 × 10⁻⁷", "10", "2.24"],
            ["50", "8.9 × 10⁻¹⁶", "25", "3.54"],
            ["100", "7.9 × 10⁻³¹", "50", "5.00"],
            ["256", "8.6 × 10⁻⁷⁸", "128", "8.00"],
          ],
          "Defect-free probability and atom count for stochastic loading at p = 0.5. QuantumAtlas calculation in NumPy."
        ),
        example(
          "Waiting for a lucky 100-site array",
          "At p = 0.5, P(all 100 filled) = 0.5¹⁰⁰ = 7.9 × 10⁻³¹. The Pasqal review gives an overall cycle of about 200 ms, about 5 attempts per second.",
          "Expected number of attempts before success: 1/7.9 × 10⁻³¹ = 1.3 × 10³⁰. At 5 per second that is 2.5 × 10²⁹ seconds, about 8 × 10²¹ years, far longer than the age of the universe.",
          "Even 10 sites succeed only once in 1,024 tries. Random loading alone does not produce a useful register beyond a handful of atoms. QuantumAtlas calculation.",
        ),
        example(
          "How many random sites do you need to collect at least 100 atoms?",
          "Ask instead for at least 100 atoms anywhere in a larger array, then move them into place. With p = 0.5, the binomial tail P(N_atoms ≥ 100) is 0.528 for 200 sites, 0.922 for 220, 0.980 for 230, 0.996 for 240 and 0.9994 for 250.",
          "So about 2.4 sites per wanted atom gives better than 99% odds. The expected count for 240 sites is 120 ± 7.7, comfortably above 100.",
          "The same logic explains the Caltech numbers: 11,998 × 0.512 = 6,143 expected atoms, close to the reported average of 6,139, with a binomial spread of about 55. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "rearrangement",
      heading: "Filling the gaps: rearrangement with moving tweezers",
      blocks: [
        p("The standard fix is to photograph the array, find which sites are occupied, and then use a second set of movable tweezers to pick atoms up and drop them into the target pattern. Henriet and colleagues describe moving tweezers steered by two-dimensional acousto-optic deflectors, with a computer reading the camera image and planning the moves: the whole feedback runs within a few tens of milliseconds, a single move takes less than 1 ms, and they report a success rate above 99%. After rearrangement a second image confirms the result."),
        p("QuEra’s Aquila white paper (Wurtz and colleagues) gives the same scheme in numbers for a commercial machine. Each static SLM trap fills with about 60% probability, so about 600 traps are needed to collect up to 256 atoms; AOD tweezers then sort atoms into the user’s chosen sites, with sorting succeeding with probability over 99%, and the paper quotes a probability of about 0.007 that a requested site is left empty. The white paper advises users to post-select their data on fully filled arrays."),
        example(
          "Is 600 sites enough for 256 atoms at 60% loading?",
          "Expected atoms: 600 × 0.6 = 360, with standard deviation √(600 × 0.6 × 0.4) = 12.0.",
          "256 is (360 − 256)/12 = 8.7 standard deviations below the mean. The exact binomial tail P(N_atoms ≥ 256) computed in NumPy is 1 − 1.5 × 10⁻¹³, so running short of atoms is essentially never the problem.",
          "The weak point is elsewhere: each of 256 target sites is left empty with probability 0.007, so P(all 256 filled) = 0.993²⁵⁶ = 0.166. About one shot in six has no defect, which is why post-selection matters. QuantumAtlas calculation from the white paper’s numbers.",
        ),
        p("Moving an atom is itself an operation that can fail. Manetsch and colleagues measured how well a qubit survives being handed from a static SLM tweezer to a moving AOD tweezer and back: a one-way transfer fidelity of 99.81% for up to about 12 transfers, and coherent transport over 610 µm in 1.6 ms with an instantaneous fidelity of 99.953% for up to about 30 moves. They describe these as proof-of-principle steps towards moving qubits during a computation, not as a full rearrangement of all 6,100 atoms."),
        table(
          ["Operation (reported value)", "Per-operation success", "Repetitions", "Overall success"],
          [
            ["SLM-to-AOD transfer (Manetsch et al.)", "0.9981", "12", "0.977"],
            ["Pick-up plus transport (Manetsch et al.)", "0.9987", "12", "0.985"],
            ["Coherent transport, 610 µm (Manetsch et al.)", "0.99953", "30", "0.986"],
            ["Filled target site (Aquila white paper)", "0.993", "256 sites", "0.166"],
            ["Filled target site (illustration)", "0.99", "100 sites", "0.366"],
          ],
          "Per-operation numbers are the authors’ reported values; the overall column is the product, assuming independent failures. QuantumAtlas calculation."
        ),
      ],
    },
    {
      id: "qubit-encodings",
      heading: "Where the qubit lives inside the atom",
      blocks: [
        p("An alkali atom such as rubidium or caesium has one outer electron. Its ground state is split into two hyperfine levels by the magnetic interaction between that electron and the nucleus, and each hyperfine level is further split into magnetic sublevels m_F. The usual qubit takes one sublevel with m_F = 0 from each hyperfine level. These are called clock states, because their energy difference changes only weakly (to second order) with small magnetic fields, the same property that makes them useful in atomic clocks."),
        table(
          ["Encoding", "|0⟩ and |1⟩", "Used by (opened source)", "Reported coherence"],
          [
            ["⁸⁷Rb hyperfine clock qubit", "5S₁/₂ |F=1, m_F=0⟩ and |F=2, m_F=0⟩, about 6.8 GHz apart", "Levine et al. 2019; Evered et al. 2023; Bluvstein et al. 2023", "T₂ > 1 s (Bluvstein et al., Methods)"],
            ["¹³³Cs hyperfine clock qubit", "|F=3, m_F=0⟩ and |F=4, m_F=0⟩", "Manetsch et al. 2024 (6,100-atom array)", "T₂ = 12.6 s with XY16 decoupling; T₁ = 119 s; ensemble T₂* = 14.0 ms"],
            ["¹⁷¹Yb nuclear-spin qubit", "The two nuclear-spin states m_F = +1/2 and −1/2 of the ¹S₀ ground state", "Norcia et al. 2024 (Atom Computing)", "Not given in the text checked; the paper reports a vacuum lifetime of about 30 s"],
            ["Ground–Rydberg qubit (analogue mode)", "5S₁/₂ ground state and 70S₁/₂ Rydberg state of ⁸⁷Rb", "Wurtz et al. 2023 (QuEra Aquila)", "T₂* = 5.8 µs, spin-echo T₂ = 11.4 µs"],
          ],
          "Qubit encodings in the sources opened for this lesson. All values are the authors’ reported values at the date of each paper."
        ),
        p("Ytterbium is different. It has two outer electrons whose spins cancel in the ground state, so the electrons carry no net magnetic moment there. In ¹⁷¹Yb the ¹S₀ ground state still has two magnetic sublevels, m_F = +1/2 and −1/2, and since the electrons contribute no spin they come from the nucleus alone: the qubit is the orientation of the nuclear spin. A nucleus is a much weaker magnet than an electron, so a nuclear-spin qubit is far less disturbed by stray magnetic fields, which is the main reason it is attractive. Norcia and colleagues at Atom Computing drive this qubit with Raman transitions between the m_F = +1/2 and m_F = −1/2 states of the ¹S₀ ground level."),
        p("The ground–Rydberg encoding is the odd one out. It uses the ground state as |0⟩ and a Rydberg state as |1⟩. Since the Rydberg state is the one that interacts, every laser pulse acts on the qubit directly, which suits analogue simulation. The price is coherence: QuEra’s white paper reports a Ramsey dephasing time T₂* of 5.8 µs for this qubit, against about 1 s it quotes for the hyperfine qubit, which Aquila did not use at the time of writing."),
        example(
          "How many gates fit inside the reported coherence times?",
          "Take the 270 ns CZ duration Bluvstein and colleagues report and the 12.6 s T₂ that Manetsch and colleagues report (different experiments, so this is an illustration of scales, not a device).",
          "12.6 s / 270 ns = 4.7 × 10⁷. Against the ensemble T₂* of 14.0 ms the same ratio is 14.0 × 10⁻³ / 270 × 10⁻⁹ = 5.2 × 10⁴.",
          "For the ground–Rydberg qubit: 5.8 µs / 270 ns = 21. Storing information in hyperfine states and visiting the Rydberg level only during gates is what makes long digital circuits possible. QuantumAtlas calculation from the reported values.",
        ),
      ],
    },
    {
      id: "rydberg-states",
      heading: "Rydberg states: giant, fragile and strongly interacting",
      blocks: [
        p("A Rydberg state is an atomic level with a large principal quantum number n, typically 50 to 100 in these experiments. The outer electron is so far from the nucleus that the atom behaves almost like hydrogen, and its properties follow simple powers of n. The review by Saffman, Walker and Mølmer collects them: the orbital radius grows as about a₀·n² (a₀ is the Bohr radius), the binding energy shrinks as Ry/(n − δ)² with a small correction δ called the quantum defect, the radiative lifetime grows as n³, the dipole moment in a field is of order n²·e·a₀, and the van der Waals coefficient C6 typically scales as n¹¹."),
        math([
          "orbit radius ∝ n²,   binding energy ∝ 1/n²",
          "radiative lifetime ∝ n³,   C6 ∝ n¹¹",
          "V(r) = C6 / r⁶   (van der Waals interaction between two Rydberg atoms)",
        ], "Scaling laws as stated in the Saffman–Walker–Mølmer review. Real alkali atoms add quantum-defect corrections, and blackbody radiation shortens lifetimes."),
        table(
          ["n", "Radius relative to n = 53", "C6 relative to n = 53 (n¹¹ rule)", "Pure n³ lifetime relative to n = 50"],
          [
            ["50", "0.89", "0.53", "1.00"],
            ["53", "1.00", "1.00", "1.19"],
            ["70", "1.74", "21.3", "2.74"],
            ["100", "3.56", "1,079", "8.00"],
          ],
          "Ratios from the scaling laws only, for n used in the papers cited here (n = 53 by Evered and Bluvstein, n = 70 by Levine and QuEra). QuantumAtlas calculation."
        ),
        p("The n¹¹ growth of C6 is the reason Rydberg states are used at all: going from n = 53 to n = 70 multiplies the interaction at a fixed distance by about 21 on this rule. Lifetimes grow too, but more slowly, and at room temperature thermal radiation from the chamber walls drives transitions that shorten them. The review gives lifetimes for ⁸⁷Rb ns states that include this blackbody effect: 70 µs at n = 50, 180 µs at n = 75, 340 µs at n = 100, 860 µs at n = 150 and 1,600 µs at n = 200."),
        example(
          "Do the published lifetimes follow n³?",
          "From n = 50 to n = 100 the pure radiative rule predicts a factor 2³ = 8, which would take 70 µs to 560 µs. The review’s value is 340 µs, a factor of 340/70 = 4.86.",
          "Fitting a power law through all seven tabulated values (n = 50 to 200) in NumPy gives lifetime ∝ n^2.26. Blackbody transitions, whose rate falls more slowly with n than spontaneous decay, pull the exponent below 3.",
          "Evered and colleagues report a Rydberg T₁ of 88 µs for their n = 53 state in their error budget, the same order as the review’s 70 µs at n = 50. QuantumAtlas calculation from the reported values.",
        ),
        callout("Why not use n = 200?", "Bigger n gives stronger interactions and longer lifetimes, but the laser coupling to the Rydberg state weakens as n grows, so the Rabi frequency Ω falls, and very large atoms are extremely sensitive to stray electric fields. Evered and colleagues chose n = 53 rather than n = 70 and cite a 50% gain in Rabi frequency from doing so. The choice of n is a trade between interaction, speed and sensitivity."),
      ],
    },
    {
      id: "rydberg-blockade",
      heading: "The Rydberg blockade and the blockade radius",
      blocks: [
        p("Shine a laser resonant with the ground-to-Rydberg transition on one atom and its population oscillates between the two levels at the Rabi frequency Ω. Put a second atom nearby and drive both. If both were excited, the pair would sit in the state |rr⟩, whose energy is shifted by the interaction V = C6/r⁶. When V is much larger than Ω, the laser is no longer resonant with |rr⟩, and that state is never reached. One atom can be excited, but not both. This is the Rydberg blockade."),
        p("QuEra’s white paper writes the Hamiltonian its machine implements in this form, with n̂ᵢ = |rᵢ⟩⟨rᵢ| counting whether atom i is in the Rydberg state, and gives C6 = 5,420,503 rad·µm⁶/µs for the ⁸⁷Rb 70S₁/₂ state, in units of rad/µs and µm. That is 2π × 862,700 MHz·µm⁶."),
        math([
          "H(t) = Σᵢ (Ω(t)/2)(e^(iφ(t))|gᵢ⟩⟨rᵢ| + e^(−iφ(t))|rᵢ⟩⟨gᵢ|) − Δ(t) Σᵢ n̂ᵢ + Σ_(i<j) C6/|xᵢ − xⱼ|⁶ · n̂ᵢn̂ⱼ",
          "R_b = (C6/Ω)^(1/6)      (V(R_b) = Ω)",
          "R_b = (C6/√(Ω² + Δ²))^(1/6)   when a detuning Δ is also present",
        ], "The Rydberg Hamiltonian and blockade radius as defined in the Aquila white paper (Wurtz et al.)."),
        example(
          "Computing the blockade radius from a published C6",
          "Use C6 = 5,420,503 rad·µm⁶/µs (Aquila white paper) and the machine’s maximum Rabi frequency, Ω = 15.8 rad/µs.",
          "C6/Ω = 5,420,503/15.8 = 3.43 × 10⁵ µm⁶. The sixth root is R_b = 8.37 µm.",
          "With detuning Δ = 30 rad/µs alone, R_b = (5,420,503/30)^(1/6) = 7.52 µm, matching the 7.51 µm the white paper quotes for that case. With both Ω = 15.8 and Δ = 30, √(Ω² + Δ²) = 33.9 rad/µs and R_b = 7.37 µm.",
          "The sixth root makes R_b very insensitive to Ω: doubling Ω shrinks R_b only by 2^(−1/6) = 0.89. QuantumAtlas calculation.",
        ),
        table(
          ["Distance r (µm)", "V = C6/r⁶ (rad/µs)", "V/2π (MHz)", "Compared with Ω = 15.8 rad/µs"],
          [
            ["4", "1,323", "210.6", "84 × Ω: deep blockade"],
            ["5", "346.9", "55.2", "22 × Ω"],
            ["6", "116.2", "18.5", "7.4 × Ω"],
            ["8", "20.7", "3.29", "1.3 × Ω: edge of blockade"],
            ["10", "5.42", "0.86", "0.34 × Ω: weak"],
          ],
          "Interaction between two ⁸⁷Rb atoms in 70S₁/₂ using the Aquila C6. The white paper itself gives V ≈ 20 rad/µs at 8 µm, and 4 µm is its minimum site spacing. QuantumAtlas calculation."
        ),
        example(
          "Simulating two blockaded atoms",
          "Two atoms 4 µm apart, both driven at Ω = 15.8 rad/µs on resonance, start in |gg⟩. I solved the four-level problem (|gg⟩, |gr⟩, |rg⟩, |rr⟩) in NumPy with the Hamiltonian above.",
          "After the single-atom π time, π/Ω = 0.199 µs, an isolated atom would be fully excited. For the blockaded pair the result is P(gg) = 0.367, P(gr) + P(rg) = 0.633, P(rr) = 0.0000.",
          "After π/(√2·Ω) = 0.141 µs instead, P(gr) + P(rg) = 1.000: the pair is fully in (|gr⟩ + |rg⟩)/√2, with the single excitation shared. The collective Rabi frequency is √2·Ω because two atoms couple to one shared excited state.",
          "At 10 µm, outside the blockade radius, the same π/Ω pulse leaves P(rr) = 0.93: the atoms behave almost independently. QuantumAtlas simulation in NumPy.",
        ),
        p("The blockade is not perfect. The residual chance of reaching |rr⟩ during a gate is of order (Ω/V)², and the Saffman–Walker–Mølmer review writes this blockade error as E ∼ Ω²/B², where B is the blockade shift. With the numbers Levine and colleagues report, Ω/2π = 3.5 MHz and a nearest-neighbour interaction of 2π × 24 MHz, (Ω/V)² = 0.021. With Evered and colleagues’ Ω/2π = 4.6 MHz and V/2π ≈ 450 MHz at 2 µm spacing, it is 1.0 × 10⁻⁴. Closer atoms and stronger interactions bought a factor of about 200 in this one error term. (Order-of-magnitude estimates; the prefactor depends on the protocol.)"),
      ],
    },
    {
      id: "cz-gate",
      heading: "From blockade to a CZ gate",
      blocks: [
        p("The blockade turns into a logic gate because only one of the two qubit states is coupled to the Rydberg level. In the original proposal by Jaksch, Cirac, Zoller, Rolston, Côté and Lukin (2000), the laser couples one ground hyperfine state to a Rydberg state and leaves the other alone. Their blockade-regime scheme, for interaction u much larger than Ω, applies a π pulse to atom 1, a 2π pulse to atom 2, and another π pulse to atom 1. The review by Saffman, Walker and Mølmer writes the same sequence with |1⟩ as the coupled state."),
        ul(
          "|00⟩: neither atom is coupled, nothing happens, phase 0.",
          "|01⟩ or |10⟩: exactly one atom makes a full round trip to the Rydberg state and back (a 2π rotation in total), and any two-level system that completes a 2π rotation returns with a sign of −1.",
          "|11⟩: the π pulse puts atom 1 into |r⟩. Atom 2’s 2π pulse is now blocked, so atom 2 does nothing. The final π pulse brings atom 1 back. Only atom 1 has completed a 2π cycle, so the sign is again −1.",
        ),
        math([
          "U = diag(1, −1, −1, −1)   in the basis |00⟩, |01⟩, |10⟩, |11⟩",
          "U = (Z ⊗ Z) · CZ,   so   CZ = (Z ⊗ Z) · U",
          "gate time (π–2π–π) = π/Ω + 2π/Ω + π/Ω = 4π/Ω",
        ], "The ideal π–2π–π blockade gate, as given in the Saffman–Walker–Mølmer review, and its relation to the standard CZ. Multiplying diag(1, −1, −1, −1) by Z on each qubit gives diag(1, 1, 1, −1). QuantumAtlas calculation."),
        p("Jaksch and colleagues stressed two advantages. The gate time is set by the laser Rabi frequency, not by the slow motion of atoms in their traps. And because the doubly excited state is never populated in the ideal limit, the gate is only weakly sensitive to the exact distance between the atoms. Their worked example with spontaneous decay included gave a loss probability of about 3.4% per gate, a reminder of how far the field has come."),
        h3("The two-pulse global gate of Levine and colleagues"),
        p("Addressing each atom separately takes extra optics. Levine, Keesling and colleagues (2019) found a protocol that drives both atoms with the same global laser: two pulses of equal length τ and detuning Δ, with a jump ξ in the laser phase between them. They give Δ = 0.377371 Ω, ξ = 3.90242 rad and Ωτ = 4.29268, for a total time 2τ ≈ 2.732π/Ω. With their Ω/2π ≈ 3.5 MHz that is 390 ns; they quote 0.4 µs. The π–2π–π sequence at the same Ω would take 4π/Ω = 571 ns."),
        example(
          "Checking the published pulse parameters in NumPy",
          "Under perfect blockade, |01⟩ behaves as a single two-level atom driven with Rabi frequency Ω, and |11⟩ behaves as a two-level system (|11⟩ coupled to the shared excitation) with Rabi frequency √2·Ω. |00⟩ is not driven.",
          "I evolved each with H = (Ω/2)(e^(iξ_k)|r⟩⟨g| + h.c.) + Δ|r⟩⟨r|, using ξ_1 = 0 for the first pulse and ξ_2 = 3.90242 for the second. (Sign conventions for Δ differ between papers; with the opposite sign the |01⟩ atom does not return.)",
          "Results: both |01⟩ and |11⟩ return to their starting states with amplitude magnitude 1.0000. The phases are φ₀₁ = −2.381 rad and φ₁₁ = −1.620 rad, and φ₁₁ − 2φ₀₁ = 3.1416 = π to five digits.",
          "So the gate is diag(1, e^(iφ), e^(iφ), e^(i(2φ + π))) with φ = φ₀₁. Applying RZ-type phase corrections of −φ to each atom leaves diag(1, 1, 1, −1), an exact CZ. QuantumAtlas simulation of the published parameters.",
        ),
        p("Levine and colleagues report a SPAM-corrected entangling fidelity of at least 97.4% with this gate on five pairs in parallel, using the ⁸⁷Rb 70S₁/₂ Rydberg state, and a three-qubit Toffoli-class gate with a SPAM-corrected truth-table fidelity of at least 87.0% on four triplets. The circuits below show what the CZ does logically. A real device replaces each CZ with the laser pulses above; the widget only applies the ideal matrix."),
        circuit({
          title: "A Bell pair from the blockade gate: H, CZ, H",
          n: 2,
          cols: [[g.H(0), g.H(1)], [g.CZ(0, 1)], [g.H(1)]],
          shots: 1024,
          predict: "Both qubits start in |0⟩. H on each makes |++⟩, the CZ (the blockade gate’s logical action) flips the sign of |11⟩, and a final H on q1 rotates that phase into a bit correlation. Which outcomes appear, and how often?",
          explain: "NumPy gives P(00) = 0.5 and P(11) = 0.5, with 01 and 10 never seen: the Bell state (|00⟩ + |11⟩)/√2. H, CZ, H on the target is a CNOT, so this is the usual Bell circuit in the gate set neutral-atom machines run natively. Expect roughly 512 counts each. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The CZ plus two Hadamards acts as a CNOT",
          n: 2,
          cols: [[g.X(0)], [g.H(1)], [g.CZ(0, 1)], [g.H(1)]],
          shots: 1024,
          predict: "X sets the control q0 to 1. The target q1 is sandwiched between H gates around the CZ. Results are shown with q0 as the rightmost bit. What single outcome do you expect?",
          explain: "Every shot reads 11: q0 = 1 (rightmost) and q1 flipped to 1. Without the X, the result would be 00. The NumPy truth table of H–CZ–H on q1 maps 00→00, 01→11, 10→10 and 11→01 (q1 q0 order), which is exactly a CNOT controlled by q0. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "gate-fidelity",
      heading: "Reaching 99.5%: what limits a Rydberg gate",
      blocks: [
        p("Evered and colleagues (2023) reported two-qubit gates with 99.5% fidelity on up to 60 atoms in parallel, which they describe as exceeding the surface-code threshold. Their full text gives the details: ⁸⁷Rb clock qubits, the n = 53 Rydberg state reached with 420 nm and 1013 nm light, a two-photon Rabi frequency Ω/2π = 4.6 MHz, atoms 2 µm apart with V/2π ≈ 450 MHz, and a single smooth pulse whose laser phase is modulated in time, designed with optimal control. The duration is ΩT/2π = 1.215, which at 4.6 MHz is 1.215/4.6 MHz = 264 ns; the paper’s calibration example shows 275 ns."),
        table(
          ["Measurement (Evered et al.)", "Reported fidelity"],
          [
            ["Bell-state decay, time-optimal CZ", "99.52(4)%"],
            ["Global benchmarking, 20 atoms", "99.54(2)%"],
            ["Global benchmarking, 60 atoms", "99.48(2)%"],
            ["Smooth-amplitude variant", "99.55(3)%"],
            ["CCZ (three-qubit), from a GHZ-decay fit", "97.9(2)%, not a rigorous benchmark per the authors"],
          ],
          "The authors note they used global randomized-benchmarking-style sequences, not interleaved benchmarking."
        ),
        p("Their simulated error budget for the time-optimal gate shows that no single cause dominates. Decay of the Rydberg state (T₁ = 88 µs) costs about 0.11%, Rydberg dephasing (T₂* = 3 µs, mostly from laser light-shift fluctuations and atom temperature) about 0.13%, scattering from the intermediate state 0.04–0.10% depending on the sign of detuning, coupling to another Rydberg sublevel 0.06–0.15%, and position fluctuations 0.01%. The simulation gives a total fidelity of 99.53–99.62%. Of the total error, about 41% is Z-type phase error, 17% leakage to other sublevels and 38% atom loss."),
        example(
          "Rydberg decay during one gate",
          "If the atom spent the whole 264 ns in the Rydberg state with T₁ = 88 µs, the decay probability would be 1 − e^(−264 ns/88 µs) = 0.0030.",
          "The paper’s budget charges only 0.113% to decay, because the atoms are in |r⟩ for only part of the pulse and only for some input states.",
          "The ratio of gate time to Rydberg lifetime, about 0.3%, is the floor that faster lasers or longer-lived states must push down. QuantumAtlas calculation from the reported values.",
        ),
        example(
          "What 99.5% buys in a circuit",
          "Treat each CZ as failing independently with probability 0.005 (an illustration that ignores correlations). One layer of 30 parallel gates on 60 atoms succeeds with 0.995³⁰ = 0.860.",
          "A chain of gates falls to 50% success after ln 0.5/ln 0.995 = 138 gates. At 99.9% the same 100 gates would succeed with 0.999¹⁰⁰ = 0.905, against 0.995¹⁰⁰ = 0.606 now.",
          "This is why 99.5% is described relative to an error-correction threshold rather than as enough for long algorithms by itself. QuantumAtlas calculation.",
        ),
        p("The Saffman–Walker–Mølmer review derives an optimum for the π–2π–π gate: balancing blockade leakage against spontaneous emission gives a minimum error E_min = [3(7π)^(2/3)/8]·(Bτ)^(−2/3), where B is the blockade shift and τ the Rydberg lifetime. Inserting Evered’s B = 2π × 450 MHz and τ = 88 µs gives Bτ = 2.49 × 10⁵ and E_min = 7.4 × 10⁻⁴ at an optimal Ω/2π of about 20 MHz. This mixes a textbook formula with numbers from a different protocol, so it is an illustration of headroom, not a prediction; the review itself calls errors below 0.001 a realistic goal."),
      ],
    },
    {
      id: "logical-processor",
      heading: "Moving atoms during a computation: the zoned processor",
      blocks: [
        p("The Quantum Error Correction lesson summarises the headline results of Bluvstein and colleagues (2023): logical qubits in surface, colour and [[8,3,2]] codes on up to 280 physical atoms. What matters for hardware is how the machine is organised. Their full text describes three zones: storage, an entangling zone where the Rydberg laser acts on up to 160 qubits at once, and a readout zone about 100 µm away. AODs move whole rows and columns of atoms between zones, taking roughly 200 µs per move, with an infidelity of 0.1% or less per transfer between tweezer types. Their CZ uses the n = 53 state, lasts 270 ns and has a fidelity of 99.3–99.5%."),
        p("Moving atoms replaces fixed wiring: any two atoms can become neighbours. The cost is time. A 200 µs move is about 740 times longer than the 270 ns gate it prepares for, so these machines move many atoms in parallel and arrange circuits in a few large steps."),
        callout("What the logical processor did not yet do", "Bluvstein and colleagues state that stabilizers were measured in a single round, and call repeated syndrome extraction a key future milestone. They also note that deep circuits will need continuous reloading of atoms from a reservoir, which they had not implemented, and their mid-circuit feed-forward cycle took slightly less than 1 ms. Those three gaps lead to the next two sections."),
      ],
    },
    {
      id: "loss-and-reloading",
      heading: "Atom loss and continuous reloading",
      blocks: [
        p("A superconducting qubit cannot leave its chip; an atom can leave its tweezer. Collisions with residual gas in the vacuum, heating, imaging light and Rydberg excitation all knock atoms out. Manetsch and colleagues report a vacuum-limited 1/e trapping lifetime of 22.9 minutes with pulsed cooling, an 80 ms image with 99.99374% fidelity, and 99.98952% survival per image."),
        example(
          "How fast does a 6,100-atom array leak?",
          "Per-atom loss in one second from a 22.9-minute (1,374 s) lifetime: 1 − e^(−1/1374) = 7.3 × 10⁻⁴. Across 6,139 atoms that is 4.5 atoms lost per second.",
          "Per image: 1 − 0.9998952 = 1.05 × 10⁻⁴ per atom, or 0.64 atoms per image. The chance that all 6,139 survive one image is 0.9998952⁶¹³⁹ = 0.53.",
          "So at this scale roughly every second image loses an atom somewhere, even though each atom survives 99.99% of the time. QuantumAtlas calculation from the reported values.",
        ),
        p("Loss is also a gate error: Evered and colleagues attribute 38% of their CZ error to it, about 0.38 × 0.48% = 0.18% per gate. Repeated 100 times on one atom pair, that is a 1 − (1 − 0.0018)¹⁰⁰ = 17% chance of losing an atom. A lost atom at least shows up as a dark site when imaged, which tells a decoder where the damage is."),
        p("The remedy is to keep refilling. Norcia and colleagues at Atom Computing built a ¹⁷¹Yb array of 1,225 target sites (35 × 35, 3.3 µm spacing) fed by a reservoir of tweezers that is reloaded from a cold atom cloud every cycle. About 45 atoms are moved into empty target sites per cycle, with about 300 ms between images, and they report 99% per-site occupancy and state that the array can be kept filled indefinitely. Their measured loss per image is 2 × 10⁻³, or 1,225 × 0.002 = 2.45 atoms per image, well inside the 45 atoms per cycle that refilling supplies. This is refilling of the array, not yet replacement of qubits inside a running algorithm."),
      ],
    },
    {
      id: "cycle-time",
      heading: "Fast gates, slow cycles",
      blocks: [
        p("Neutral-atom gates take hundreds of nanoseconds, but most of a run is spent loading, sorting, cooling and imaging. The numbers in the sources opened for this lesson show the scale of the gap."),
        table(
          ["Step", "Reported duration", "Source"],
          [
            ["CZ gate", "270 ns", "Bluvstein et al."],
            ["Atom move between zones", "about 200 µs", "Bluvstein et al."],
            ["Mid-circuit imaging exposure", "500 µs", "Bluvstein et al."],
            ["Feed-forward cycle (image, decode, correct)", "slightly under 1 ms", "Bluvstein et al."],
            ["High-fidelity array image", "80 ms", "Manetsch et al."],
            ["Full cycle including loading and readout", "about 200 ms (about 5 Hz)", "Henriet et al. (Pasqal)"],
            ["Shot rate", "under 10 per second", "Wurtz et al. (QuEra Aquila)"],
            ["Superconducting surface-code cycle", "1.1 µs", "Google Quantum AI"],
          ],
          "Snapshot of reported durations from different machines and years; they are not one device."
        ),
        example(
          "Gate time against readout and cycle time",
          "A 500 µs image is 500 µs / 270 ns = 1,852 neutral-atom gate times. Google Quantum AI reports a 1.1 µs cycle for its surface code, so 1 ms of feed-forward equals about 1 ms / 1.1 µs = 909 superconducting cycles.",
          "Statistics take time too. 10,000 shots at 5 Hz take 2,000 s, about 33 minutes; a million shots take 2.3 days.",
          "Pasqal’s review gives processing times under 100 µs inside a 200 ms cycle, so the quantum part is 0.05% of the cycle. QuantumAtlas calculation from the reported values.",
        ),
      ],
    },
    {
      id: "analogue-mode",
      heading: "Analogue mode: programming the Hamiltonian itself",
      blocks: [
        p("The same hardware can skip gates. Henriet and colleagues describe two modes: digital, where hyperfine qubits are driven by gate pulses, and analogue, where the whole register evolves under a tailored Hamiltonian, such as an Ising model, and each atom is read out at the end. The Rydberg Hamiltonian earlier in this lesson is already an Ising-type model: n̂ᵢ is a spin, Δ is a field, and C6/r⁶ is a coupling fixed by where the atoms were placed."),
        p("QuEra’s Aquila, as its white paper describes it, works only in this mode. The user chooses positions and time-dependent Ω(t), Δ(t) and φ(t), within limits: up to 256 atoms in a 75 × 76 µm area, at least 4 µm between sites, Ω up to 15.8 rad/µs, |Δ| up to 125 rad/µs and at most 4 µs of evolution on Amazon Braket. Readout misreads a Rydberg atom as ground with probability 0.08."),
        example(
          "What fits into one analogue run?",
          "At Ω = 15.8 rad/µs, 4 µs allows 4 × 15.8/2π = 10.1 full Rabi cycles of a single atom, or a single-atom π pulse in π/15.8 = 0.199 µs.",
          "Against T₂* = 5.8 µs for the ground–Rydberg qubit, a 4 µs run is already comparable to the dephasing time, so analogue programs are short by design.",
          "Readout: if a configuration has 10 atoms in |r⟩, each misread with probability 0.08, the whole pattern is read correctly with probability 0.92¹⁰ = 0.43. QuantumAtlas calculation from the white paper’s numbers.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["An array of 16 sites loads each with p = 0.5. What is the chance of no gaps, and the expected atom count?", "0.5¹⁶ = 1.5 × 10⁻⁵ (about 1 in 65,536). Expected atoms 16 × 0.5 = 8, standard deviation √(16 × 0.25) = 2."],
          ["With 60% loading, how many sites give an expected 256 atoms, and what is the spread?", "256/0.6 = 427 sites. Spread √(427 × 0.6 × 0.4) = 10.1 atoms. Aquila’s roughly 600 sites give 360 ± 12, a large margin."],
          ["A rearrangement leaves each of 100 sites empty with probability 0.005. What fraction of shots are defect-free?", "0.995¹⁰⁰ = 0.606, about 61%."],
          ["Using C6 = 5,420,503 rad·µm⁶/µs, find V at 7 µm and the blockade radius for Ω = 2π × 2 MHz.", "7⁶ = 117,649, so V = 46.1 rad/µs (2π × 7.33 MHz). Ω = 12.57 rad/µs, C6/Ω = 4.31 × 10⁵ µm⁶, R_b = 8.69 µm."],
          ["By the n¹¹ rule, how much stronger is C6 at n = 60 than at n = 53?", "(60/53)¹¹ = 3.91."],
          ["Why does |01⟩ pick up a minus sign in the π–2π–π gate?", "The coupled atom completes a 2π rotation through the Rydberg state, and any two-level system rotated by 2π returns with a sign of −1."],
          ["Show that Z on each qubit turns diag(1, −1, −1, −1) into CZ.", "Z ⊗ Z = diag(1, −1, −1, 1). The product with diag(1, −1, −1, −1) is diag(1, 1, 1, −1), which is CZ."],
          ["What is the Levine gate time for Ω/2π = 5 MHz, and the π–2π–π time?", "2 × 4.29268/(2π × 5 × 10⁶) = 273 ns. The π–2π–π sequence takes 4π/Ω = 2/5 MHz = 400 ns."],
          ["Evered’s CZ has ΩT/2π = 1.215. What is T at Ω/2π = 6 MHz, and the decay chance with T₁ = 88 µs if all of T were spent in |r⟩?", "T = 1.215/6 MHz = 203 ns. 1 − e^(−203/88,000) = 0.0023, an upper bound."],
          ["An array of 2,000 atoms loses each atom with probability 10⁻⁴ per image. What is the chance that all survive?", "0.9999²⁰⁰⁰ = 0.819. Expected losses 0.2 per image."],
          ["How many 1.1 µs superconducting cycles fit in an 80 ms image?", "80 ms/1.1 µs = 72,727."],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Fast quantum gates for neutral atoms",
      url: "https://arxiv.org/pdf/quant-ph/0004038",
      publisher: "arXiv (D. Jaksch, J. I. Cirac, P. Zoller, S. L. Rolston, R. Côté and M. D. Lukin), full text; Physical Review Letters (2000)",
      note: "Opened 21 December 2026. Read the full text for: qubits in two ground hyperfine levels with only one coupled to a Rydberg state, the phase truth table with only the doubly coupled input picking up the interaction phase, the strong-driving scheme and the blockade-regime scheme (π pulse on atom 1, 2π on atom 2, π on atom 1, valid for interaction much larger than Ω), the point that the doubly excited state is never populated in the ideal limit and the gate is weakly sensitive to atom separation, the gate time set by the Rabi frequency, and the example loss probability of about 3.4%.",
    },
    {
      title: "Quantum information with Rydberg atoms",
      url: "https://arxiv.org/pdf/0909.4777",
      publisher: "arXiv (M. Saffman, T. G. Walker and K. Mølmer), review, full text",
      note: "Opened 21 December 2026. Read the full text for: scaling of orbital radius (a₀n²), binding energy (Ry/(n − δ)²), radiative lifetime (n³), dipole moment (of order n²ea₀) and C6 (typically n¹¹); calculated ⁸⁷Rb ns lifetimes including blackbody radiation of 70, 180, 340, 860 and 1,600 µs at n = 50, 75, 100, 150 and 200; the π–2π–π gate with ideal U = diag(1, −1, −1, −1); blockade error of order Ω²/B²; and the minimum error E_min = [3(7π)^(2/3)/8](Bτ)^(−2/3), with errors below 0.001 called a realistic goal.",
    },
    {
      title: "Parallel implementation of high-fidelity multi-qubit gates with neutral atoms",
      url: "https://arxiv.org/pdf/1908.06101",
      publisher: "arXiv (H. Levine, A. Keesling, G. Semeghini, A. Omran, T. T. Wang, S. Ebadi, H. Bernien, M. Greiner, V. Vuletić, H. Pichler and M. D. Lukin), full text, 2019",
      note: "Opened 21 December 2026. Read the full text for: ⁸⁷Rb clock qubits |F=1, m_F=0⟩ and |F=2, m_F=0⟩, the 70S₁/₂ Rydberg state, Ω/2π ≈ 3.5 MHz and nearest-neighbour interaction 2π × 24 MHz, the two-pulse global CZ protocol with Δ = 0.377371Ω, ξ = 3.90242 and Ωτ = 4.29268 (total 2.732π/Ω, quoted as 0.4 µs), SPAM-corrected entangling fidelity of at least 97.4% on five pairs in parallel, and the Toffoli gate with SPAM-corrected truth-table fidelity of at least 87.0% on four triplets. The atom spacing was not given in the text checked.",
    },
    {
      title: "High-fidelity parallel entangling gates on a neutral atom quantum computer",
      url: "https://arxiv.org/pdf/2304.05420",
      publisher: "arXiv (S. J. Evered, D. Bluvstein, M. Kalinowski and colleagues, with M. D. Lukin), full text, 2023",
      note: "Opened 21 December 2026. Read the full text for: 99.5% two-qubit gates on up to 60 atoms in parallel; n = 53 Rydberg state via 420 nm and 1013 nm light; two-photon Ω/2π = 4.6 MHz; 2 µm spacing with V/2π ≈ 450 MHz; ΩT/2π = 1.215 for the time-optimal gate and a 275 ns calibration example; fidelities 99.52(4)%, 99.54(2)%, 99.48(2)% and 99.55(3)%; CCZ 97.9(2)% from a GHZ fit; the simulated error budget (Rydberg T₁ = 88 µs, T₂* = 3 µs, intermediate-state scattering, position fluctuations, total 99.53–99.62%) with about 41% Z-type error, 17% leakage and 38% atom loss.",
    },
    {
      title: "Logical quantum processor based on reconfigurable atom arrays",
      url: "https://arxiv.org/pdf/2312.03982",
      publisher: "arXiv (D. Bluvstein and colleagues, with M. D. Lukin), full text, 2023",
      note: "Opened 21 December 2026. Read the full text for: ⁸⁷Rb clock qubits with T₂ above 1 s; storage, entangling and readout zones with the readout zone about 100 µm away; up to 280 physical qubits and gates on up to 160 qubits at once; CZ of 270 ns at n = 53 with fidelity 99.3–99.5%; AOD moves of roughly 200 µs and transfer infidelity of 0.1% or less; 500 µs mid-circuit imaging and a feed-forward cycle slightly under 1 ms; and the stated limits (single-round stabilizer measurement, continuous reloading not yet implemented).",
    },
    {
      title: "A tweezer array with 6100 highly coherent atomic qubits",
      url: "https://arxiv.org/pdf/2403.12021",
      publisher: "arXiv (Manetsch, Nomura, Bataille, Leung, Lv and Endres, Caltech), full text, 2024",
      note: "Opened 21 December 2026. Read the full text for: ¹³³Cs clock qubits |F=3, m_F=0⟩ and |F=4, m_F=0⟩; 11,998 usable of 12,001 sites at 7.2 µm spacing over a 1.5 mm field; average 6,139 atoms (51.2% filling, lowest site 25.1%); trap depth k_B × 0.18 mK, about 1.4 mW per tweezer, 55 µK operating depth and about 4.3 µK atom temperature; 80 ms imaging with 99.99374% fidelity and 99.98952% survival; 22.9 min vacuum-limited lifetime; T₂ = 12.6 s, T₁ = 119 s, ensemble T₂* = 14.0 ms; transfer fidelity 99.81%, pick-up plus transport 99.87% and transport 99.953% over 610 µm in 1.6 ms.",
    },
    {
      title: "Iterative assembly of ¹⁷¹Yb atom arrays with cavity-enhanced optical lattices",
      url: "https://arxiv.org/pdf/2401.16177",
      publisher: "arXiv (M. A. Norcia, H. Kim, W. B. Cairncross and colleagues, Atom Computing), full text; PRX Quantum (2024)",
      note: "Opened 21 December 2026. Read the full text for: the ¹⁷¹Yb nuclear-spin qubit in the ¹S₀ m_F = ±1/2 states with Raman transitions; a 1,225-site (35 × 35, 3.3 µm) target array fed from a reloaded reservoir; about 45 atoms transferred per cycle and about 300 ms between images; 99% per-site occupancy and the statement that the array can be kept filled indefinitely; per-image loss of 2 × 10⁻³; vacuum lifetime of about 30 s. No nuclear-spin coherence time was given in the text checked.",
    },
    {
      title: "Quantum computing with neutral atoms",
      url: "https://arxiv.org/pdf/2006.12326",
      publisher: "arXiv (L. Henriet and colleagues, Pasqal), full text; Quantum (2020)",
      note: "Opened 21 December 2026. Read the full text for: tweezers about 1 µm across fed from a magneto-optical trap of about 10⁶ atoms; each tweezer filled about 50% of the time with at most one atom; rearrangement by AOD-steered moving tweezers with feedback in a few tens of milliseconds, single moves under 1 ms and success above 99%; processing under 100 µs within an overall cycle of about 200 ms (about 5 Hz); hyperfine digital qubits and ground–Rydberg analogue encoding; and the description of digital versus analogue (Ising Hamiltonian) processing.",
    },
    {
      title: "Aquila: QuEra’s 256-qubit neutral-atom quantum computer",
      url: "https://arxiv.org/pdf/2306.11727",
      publisher: "arXiv (J. Wurtz, A. Bylinskii, B. Braverman and colleagues, QuEra Computing), white paper, full text, 2023",
      note: "Opened 21 December 2026. Read the full text for: the Rydberg Hamiltonian with V = C6/r⁶ and C6 = 5,420,503 rad·µm⁶/µs for ⁸⁷Rb 70S₁/₂; V ≈ 20 rad/µs at 8 µm; blockade radius R_b = (C6/Ω)^(1/6) and (C6/√(Ω² + Δ²))^(1/6), with R_b ≈ 7.51 µm for Δ = 30 rad/µs; about 60% loading of about 600 traps for up to 256 atoms, sorting success over 99% and a 0.007 chance of an empty requested site; 75 × 76 µm area and 4 µm minimum spacing; Ω up to 15.8 rad/µs, |Δ| up to 125 rad/µs, 4 µs maximum evolution; under 10 shots per second; 0.08 Rydberg-to-ground misread; ground–Rydberg T₂* = 5.8 µs and echo T₂ = 11.4 µs; hyperfine qubit about 6.8 GHz with coherence about 1 s, not used on Aquila. These are QuEra’s descriptions of its own machine.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/abs/2408.13687",
      publisher: "arXiv 2408.13687 (Google Quantum AI and collaborators), abstract page",
      note: "Opened 21 December 2026. Checked in the abstract: the 1.1 µs cycle time used here for comparison, along with the distance-7 code on 101 qubits, logical error per cycle of 0.143%, Λ = 2.14 and average decoder latency of 63 µs at distance 5.",
    },
  ],
};
