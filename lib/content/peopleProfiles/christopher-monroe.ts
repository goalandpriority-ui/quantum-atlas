import type { Person } from "../people";

export const person: Person = {
  slug: "christopher-monroe",
  name: "Christopher R. Monroe",
  nationality:
    "Not stated in the sources we opened. They say he grew up near Detroit, Michigan, and every position they list is in the United States.",
  field: "Experimental atomic physics: trapped-ion qubits, photonic links between atoms, quantum simulation and modular quantum computer design",
  affiliations: [
    "Massachusetts Institute of Technology (SB in physics, 1987)",
    "University of Colorado Boulder (PhD in physics, 1992, advisor Carl Wieman)",
    "National Institute of Standards and Technology (NIST), Boulder, 1992–2000",
    "University of Michigan, 2000–2007",
    "University of Maryland, College Park, 2007 onwards (Bice Zorn Professor, Joint Quantum Institute fellow)",
    "IonQ, Inc. (co-founder; Chief Scientist 2016–2023, Chief Executive Officer 2018–2019)",
    "Duke University, 2021 onwards (Gilhuly Family Presidential Distinguished Professor; founding director of the Duke Quantum Center)",
  ],
  era: "experiments",
  shortBio:
    "Experimental physicist who helped run the first quantum logic gate at NIST in 1995, linked distant trapped ions with photons, and co-founded the trapped-ion company IonQ.",
  whyTheyMatter:
    "Monroe’s career follows one physical system, the single atomic ion held in a vacuum by electric fields, from a one-atom demonstration to a commercial product. At NIST in 1995 he was first author of the paper reporting a controlled-NOT gate whose two qubits were stored in one trapped atom. His later groups in Michigan and Maryland showed that two ions in separate traps about a metre apart could be entangled by interfering the photons they emit, and then used that link to teleport a qubit state. In Maryland his team ran a five-qubit programmable processor and a 53-ion simulation of magnetism. In 2015 he and Jungsang Kim founded IonQ, and since 2021 he has led the Duke Quantum Center.",
  life: [
    { year: "1983", event: "Graduates from Detroit Catholic Central High School in Redford, Michigan, according to his Duke curriculum vitae." },
    { year: "1987", event: "Receives an SB in physics from the Massachusetts Institute of Technology, where his CV names Michael Feld as his advisor." },
    { year: "1990", event: "Wins the University of Colorado Feldkamp Award for Graduate Research while a doctoral student in Boulder." },
    { year: "1992", event: "Completes a PhD in physics at the University of Colorado Boulder under Carl Wieman, and starts a National Research Council postdoctoral fellowship at NIST Boulder with David Wineland as mentor." },
    { year: "1994", event: "Becomes a staff physicist and project leader at NIST Boulder, a post he holds until 2000." },
    { year: "1995", event: "First author of “Demonstration of a Fundamental Quantum Logic Gate” in Physical Review Letters, received 14 July and published 18 December." },
    { year: "1997", event: "Receives the US Presidential Early Career Award for Scientists and Engineers." },
    { year: "2000", event: "Moves to the University of Michigan as associate professor of physics, becoming full professor in 2003; receives the International Quantum Communication Award from Tamagawa University, Japan." },
    { year: "2001", event: "Receives the American Physical Society I. I. Rabi Award." },
    { year: "2007", event: "Nature publishes his group’s entanglement of two trapped-ion qubits one metre apart (6 September); the same year he moves to the University of Maryland as Bice Zorn Professor of Physics and fellow of the Joint Quantum Institute." },
    { year: "2009", event: "His group’s teleportation of a qubit state between two ytterbium ions about a metre apart is reported in Science; the arXiv copy is posted on 30 July." },
    { year: "2010", event: "Nature publishes his group’s quantum simulation of frustrated Ising spins with three trapped ions (3 June)." },
    { year: "2015", event: "Co-founds IonQ with Jungsang Kim of Duke; becomes a Distinguished University Professor at Maryland and receives the APS Arthur Schawlow Prize for Laser Science." },
    { year: "2016", event: "Elected a member of the US National Academy of Sciences; his group reports a five-qubit programmable trapped-ion quantum computer." },
    { year: "2018–2019", event: "Serves as IonQ’s chief executive officer while remaining its chief scientist; receives the Willis E. Lamb Award for Laser Science and Quantum Optics in 2019." },
    { year: "2021", event: "Joins Duke University on 1 January as Gilhuly Family Presidential Distinguished Professor of physics and of electrical and computer engineering, and founding director of the Duke Quantum Center; IonQ becomes a public company the same year." },
  ],
  story: [
    {
      heading: "Detroit, MIT and the Boulder cold-atom laboratory",
      paras: [
        "The biographies we opened say Monroe was raised near Detroit, Michigan, and his CV lists Detroit Catholic Central High School in Redford, Michigan, against the year 1983. None of those pages gives a birth date, a birthplace or a nationality, so this profile leaves them out. Every post they record is at a US university, a US government laboratory or a US company.",
        "He took an SB in physics at the Massachusetts Institute of Technology in 1987, with Michael Feld named as advisor, and then went to the University of Colorado Boulder. His CV names Carl Wieman as his doctoral advisor, and a biography prepared for a US House of Representatives hearing in October 2017 says he worked with both Wieman and Eric Cornell, in the line of research that led to Bose–Einstein condensation in 1995 and to the 2001 Nobel Prize in Physics for Wieman and Cornell. A 2020 Duke profile says Boulder taught him how to make extremely cold states of matter.",
        "Those skills carried straight over to quantum computing. Cooling atoms with laser light, holding them in vacuum with shaped fields and measuring them without needless disturbance are exactly what a trapped-ion machine needs. Colorado gave him its Feldkamp Award for Graduate Research in 1990, and he finished the PhD in 1992. The same year he moved to the trapped-ion group led by David Wineland at the National Institute of Standards and Technology (NIST) in Boulder.",
      ],
    },
    {
      heading: "Eight years in David Wineland’s group at NIST",
      paras: [
        "His CV splits the NIST years into two parts: a National Research Council postdoctoral fellowship from 1992 to 1994, with Wineland as mentor, and six years as a staff physicist and project leader to 2000. From 1995 he also taught at the University of Colorado as an adjunct lecturer. The 2020 Duke profile says that at NIST he applied entangling techniques for atoms to improving atomic clocks.",
        "An ion trap is simple in principle and hard to build well. An atom missing one electron is charged, so electric fields can hold it. Static fields alone cannot confine a charge in every direction at once, so a radio-frequency trap uses an oscillating field that, averaged over time, pushes the ion back towards the centre from all sides. In high vacuum the ion can sit for long periods touching nothing, while lasers cool it, set its internal state, change that state and read it out by making it glow or stay dark.",
        "An ion offers two kinds of quantum information. Its internal levels form a near-ideal two-level system, since every ion of an isotope is identical. Its motion in the trap is quantised like a mass on a spring, so the lowest motional states can also hold information. When several ions share a trap their charges couple their motion, so a laser push on one moves them all, and that shared motion can carry information between ions.",
        "The 2017 House biography credits Monroe with leading the NIST team that demonstrated the first quantum logic gate in any physical system, and links that work to Wineland’s 2012 Nobel Prize. He received the Presidential Early Career Award for Scientists and Engineers in 1997.",
      ],
      table: {
        caption: "Monroe’s academic and research positions, from his Duke CV (March 2025 version)",
        head: ["Years", "Institution", "Role"],
        rows: [
          ["1992–1994", "NIST, Boulder", "National Research Council postdoctoral researcher (mentor David Wineland)"],
          ["1994–2000", "NIST, Boulder", "Staff physicist and project leader"],
          ["2000–2003", "University of Michigan", "Associate professor of physics"],
          ["2003–2007", "University of Michigan", "Professor of physics (also of EECS 2006–2007)"],
          ["2007–2021", "University of Maryland", "Bice Zorn Professor of Physics; Joint Quantum Institute fellow"],
          ["2015–2021", "University of Maryland", "Distinguished University Professor"],
          ["2021–", "Duke University", "Gilhuly Family Presidential Distinguished Professor; founding director, Duke Quantum Center"],
        ],
      },
    },
    {
      heading: "1995: a controlled-NOT gate stored in one atom",
      paras: [
        "The Physical Review Letters paper of December 1995 has five NIST authors: C. Monroe, D. M. Meekhof, B. E. King, W. M. Itano and D. J. Wineland. Its abstract reports a two-qubit controlled-NOT gate, notes that this gate plus simple single-qubit operations is enough for universal quantum computing, and says both qubits lived in one trapped atom: one in its internal electronic state and one in its motion, after the atom had been laser-cooled close to its motional ground state.",
        "A controlled-NOT, or CNOT, flips its target qubit only when its control qubit is 1. On ordinary bits that is a conditional switch. On qubits the control can be in a superposition, so the gate flips the target in one branch and not in the other. Starting from the control in (|0⟩ + |1⟩)/√2 and the target in |0⟩, a CNOT gives (|00⟩ + |11⟩)/√2, an entangled state that cannot be written as two separate qubit states. Any quantum algorithm can be built from CNOTs and single-qubit rotations, which made a working CNOT the obvious first target.",
        "Using one atom tested the hardest step of a trapped-ion gate, the link between internal state and motion. In a chain, a gate between two ions copies information from one ion into the shared motion, uses the motion to act on the second ion, and then restores the motion. The 1995 experiment ran a gate with the motion as control and the internal state as target. Two conditions had to be met: the motion had to start in its lowest state, which needs cooling beyond ordinary laser cooling, and the lasers had to change internal and motional states together.",
        "The abstract also lists decoherence effects that degraded the gate and says the approach could plausibly be extended to more qubits. It did not claim a scalable computer. Its value was that a gate from theory papers now ran in a laboratory, with its errors measured and their causes named.",
      ],
    },
    {
      heading: "Michigan, 2000–2007: chips and photons",
      paras: [
        "At the University of Michigan Monroe was associate professor of physics from 2000 and full professor from 2003. In 2006 he added a professorship in electrical engineering and computer science and became director of FOCUS, the NSF Frontier Center on Ultrafast Science. His CV lists for these years the APS I. I. Rabi Award (2001), fellowships of the UK Institute of Physics (2002) and the American Physical Society (2005), and a Scientific American “50” Research Award (2006).",
        "The House biography picks out two Michigan results. One was the first atom trap integrated on a semiconductor chip. Hand-assembled metal traps cannot be multiplied into the hundreds or thousands of zones a large machine would need, while a chip trap draws its electrodes with the lithography used for electronics. The other was the use of single photons as a quantum link between isolated atoms.",
        "The photon link addressed a problem the NIST work had made plain. A chain of ions in one trap is a good small processor, but as it grows its shared motion crowds with modes, gates slow down and control gets harder. Monroe’s answer was to keep each trap small and connect separate traps with light. An ion can emit a single photon whose properties are entangled with the ion’s internal state, and photons can be brought together from traps that are far apart.",
        "In September 2007 Nature published the first full result of this programme, with D. L. Moehring, P. Maunz, S. Olmschenk, K. C. Younge, D. N. Matsukevich, L.-M. Duan and Monroe among the authors: two trapped-ion qubits in separate traps one metre apart were entangled although they never interacted directly. The same year Monroe moved to the University of Maryland.",
      ],
    },
    {
      heading: "The ytterbium hyperfine qubit",
      paras: [
        "Monroe’s groups have mostly used the ytterbium ion of mass 171, ¹⁷¹Yb⁺. A 2007 group paper, “Manipulation and Detection of a Trapped Yb+ Ion Hyperfine Qubit”, set out the method. The qubit sits in two hyperfine levels of the ground state, split by the magnetic interaction between the outer electron and the nucleus; the 2016 five-qubit paper gives the splitting as 12.642821 GHz.",
        "These are clock states: to first order their energy difference does not shift when a small magnetic field changes, which protects them from one of the main sources of noise. The 2016 paper reports coherence times above 0.5 seconds without magnetic shielding and expected shielding to extend them beyond 1,000 seconds.",
        "Ultraviolet light near 369.5 nm drives a strong transition used for cooling, preparation and readout: one qubit state scatters many photons and glows, the other stays dark. Gates use a mode-locked laser at 355 nm. Pairs of frequencies from it, differing by the 12.6 GHz splitting, drive Raman transitions between the qubit levels, and the momentum the light transfers also lets the beams push on the ions’ motion, which is how two-qubit gates work. The House biography credits his Maryland team with pioneering this kind of ultrafast optical control of atomic qubits.",
      ],
      worked: {
        title: "How big is a 12.642821 GHz qubit, and how many gates fit in its coherence time?",
        steps: [
          "Wavelength at the qubit frequency: λ = c/ν₀ = (2.998 × 10⁸ m/s)/(1.2642821 × 10¹⁰ Hz) ≈ 2.37 cm, in the microwave band. One oscillation lasts 1/ν₀ ≈ 79 picoseconds.",
          "Energy splitting: E = hν₀ = 6.626 × 10⁻³⁴ J s × 1.2642821 × 10¹⁰ Hz ≈ 8.38 × 10⁻²⁴ J, about 5.23 × 10⁻⁵ eV.",
          "A 369.5 nm photon carries E ≈ 1240 eV nm / 369.5 nm ≈ 3.36 eV, about 64,000 times more, which is why an optical transition can tell the two qubit levels apart so clearly.",
          "In 0.5 s of coherence the qubit oscillates about 1.264 × 10¹⁰ × 0.5 ≈ 6.3 × 10⁹ times with a well-defined phase.",
          "With the 2016 two-qubit gate time of 235 µs, 0.5 s / 235 µs ≈ 2,100 gate durations fit in the coherence time, so gate errors, not memory loss, limited circuit length.",
        ],
      },
    },
    {
      heading: "Entangling ions that never meet",
      paras: [
        "The 2007 Nature abstract describes the method briefly. Each of two remote trapped ions emits a single photon; the photons are made to interfere, and their detection signals that the two atomic qubits are entangled. The team then measured correlations between the qubits directly, with near-perfect detection efficiency.",
        "Two ideas make this work. First, ion–photon entanglement: a short laser pulse excites an ion, which decays to one of its two qubit levels while emitting a photon, and which level it lands in is tied to a property of the photon such as its frequency. Second, a joint measurement on two photons can pass entanglement to their sources. The photons meet at a 50:50 beam splitter with a detector on each output. One detection pattern, a click on both detectors at once, occurs only for one entangled combination of the photons, and seeing it projects the two ions into a matching entangled state. This is heralded entanglement: the detectors announce success.",
        "The price is efficiency. Most photons miss the collection lens, some are lost in fibre, detectors miss some of the rest, and only one pattern counts. A failed attempt leaves the ions in a known state, so the system tries again, but successes are rare; the abstract calls the process probabilistic. The gain is that distance hardly matters to the trap physics: one metre here, and in principle much more, limited by fibre loss.",
      ],
    },
    {
      heading: "2009: teleporting a qubit between two ytterbium ions",
      paras: [
        "The group then used the link to teleport a quantum state. “Quantum Teleportation Between Distant Matter Qubits”, by S. Olmschenk, D. N. Matsukevich, P. Maunz, D. Hayes, L.-M. Duan and C. Monroe, appeared in Science, with an arXiv copy posted on 30 July 2009. Two ytterbium ions sat in separate traps about one metre apart.",
        "Teleportation moves an unknown qubit state without moving the particle that holds it. It needs a shared entangled pair and a classical message. The sender measures the qubit to be sent together with their half of the pair and sends the two-bit result; the receiver applies a correction chosen by those bits. Nothing useful travels faster than light, because the receiver’s particle is useless until the message arrives.",
        "In the experiment a 1 µs pulse of 369.5 nm light prepared each ion with better than 99% probability. Microwave pulses wrote the input state onto ion A and placed ion B in a known superposition. A picosecond pulse made each ion emit a photon; the photons, whose two possible frequencies differed by 14.7 GHz, met at a beam splitter after single-mode fibres, and a coincidence heralded the entangling step. A microwave rotation and fluorescence measurement on ion A gave the classical result, and a conditional microwave π pulse on ion B finished the protocol.",
        "The average fidelity over six input states was 0.90 ± 0.02, with individual values from 0.88 to 0.93, against a best classical value of 2/3. The cost was speed: success probability per attempt was about 2.2 × 10⁻⁸ at 40 to 75 kHz, about one event every 12 minutes.",
      ],
      worked: {
        title: "From the success probability to “once every 12 minutes”",
        steps: [
          "Paper values: success probability per attempt P ≈ 2.2 × 10⁻⁸; attempt rate R from 40 kHz to 75 kHz.",
          "At 40 kHz, successes per second = P × R = 2.2 × 10⁻⁸ × 4.0 × 10⁴ = 8.8 × 10⁻⁴, so the mean wait is 1/(8.8 × 10⁻⁴) ≈ 1,140 s, about 19 minutes.",
          "At 75 kHz, P × R = 1.65 × 10⁻³ per second and the mean wait is about 606 s, about 10 minutes.",
          "The reported one event per 12 minutes (720 s) lies in this range and matches an effective rate of 1/(2.2 × 10⁻⁸ × 720) ≈ 63 kHz.",
          "Fidelity margin: 0.90 − 2/3 ≈ 0.23, about 11 times the ±0.02 uncertainty, so the result is clearly beyond any classical strategy.",
          "Lesson: the state arrived with high quality but very slowly, far slower than gates inside one trap. Closing that gap became the main task for modular designs.",
        ],
      },
    },
    {
      heading: "Maryland: simulating magnets with ions",
      paras: [
        "Monroe joined Maryland in 2007 as Bice Zorn Professor of Physics and a fellow of the Joint Quantum Institute; from 2014 he was also a fellow of Maryland’s Center for Quantum Information and Computer Science (QuICS). Besides the photon work, his group used ion chains as quantum simulators of magnetism.",
        "Each qubit plays a tiny magnet, a spin pointing up or down, and laser forces make the spins interact. The model was the Ising model with a transverse field: each pair of spins prefers to be aligned or anti-aligned, depending on the sign of its coupling, while the transverse field tips spins sideways into superpositions. Changing the balance between the two drives the system between ordered and disordered phases.",
        "In June 2010 Nature published “Quantum simulation of frustrated Ising spins with trapped ions” by K. Kim, M.-S. Chang, S. Korenblit, R. Islam, E. E. Edwards, J. K. Freericks, G.-D. Lin, L.-M. Duan and C. Monroe. With three ions and optically controlled couplings, the team started from spins polarised along the transverse field and changed the couplings slowly so the system followed its ground state. Frustration means competing interactions cannot all be satisfied. The abstract reports that frustration added degeneracy to the ground state and that the team found a link between frustration and ground-state entanglement. Three spins are easy to compute; the point, as the abstract says, was that the setup could scale to sizes beyond classical simulation.",
      ],
      worked: {
        title: "Why three anti-aligned spins on a triangle are frustrated",
        steps: [
          "Take spins s₁, s₂, s₃, each +1 or −1, with energy E = J(s₁s₂ + s₂s₃ + s₁s₃) and J > 0, so each anti-aligned pair lowers the energy by J.",
          "There are 2³ = 8 configurations. All up or all down gives E = +3J: 2 configurations.",
          "One spin opposite the other two gives products +1, −1, −1, so E = −J. There are 3 choices for the odd spin and 2 overall signs: 6 configurations.",
          "The lowest energy, −J, is shared by 6 of the 8 configurations, each with one unsatisfied bond. No configuration satisfies all three: that is frustration.",
          "For ferromagnetic bonds (J < 0) the lowest energy −3|J| is reached only by all up or all down: 2 configurations. Frustration raises the ground degeneracy from 2 to 6. In the experiment a transverse field mixes these configurations into superpositions, which is where entanglement enters.",
        ],
      },
    },
    {
      heading: "2017: a 53-qubit quantum simulator",
      paras: [
        "In August 2017 the group posted “Observation of a Many-Body Dynamical Phase Transition with a 53-Qubit Quantum Simulator”, by J. Zhang, G. Pagano, P. W. Hess, A. Kyprianidis, P. Becker, H. Kaplan, A. V. Gorshkov, Z.-X. Gong and C. Monroe; its DOI places it in Nature. Up to 53 ¹⁷¹Yb⁺ ions in one chain each held a qubit in the 12.642821 GHz clock states.",
        "The ions followed a transverse-field Ising model with couplings that fall with distance, J_ij ≈ J₀/|i − j|^α, created by 355 nm beams, with the transverse field supplied by a controllable light shift. For 53 ions α was near 1 (the paper says it could be tuned between about 0.5 and 1.8) and J₀ was 0.65 kHz. Each qubit was read with close to 99% accuracy by imaging the chain on a camera, collecting about 20 photons per bright ion in 300 µs.",
        "This was a quench: spins prepared in a simple state, interactions switched on suddenly, and the system watched long afterwards. The long-time magnetisation, the average pair correlation and the largest ordered domain all changed sharply at a field-to-coupling ratio of about 0.89 ± 0.07, a dynamical phase transition far from equilibrium. Because every ion is imaged in every run, any correlation can be computed afterwards; the paper says exact treatment of the 53-spin dynamics is out of reach. It was an analogue simulator for one family of models, not a programmable gate-based computer.",
      ],
      worked: {
        title: "How fast the 53-ion couplings fall off, and how big the state space is",
        steps: [
          "Paper values for 53 ions: J₀ = 0.65 kHz and α ≈ 1, so J_ij ≈ 0.65 kHz / |i − j|.",
          "Nearest neighbours: 0.65 kHz. Ten sites apart: 65 Hz. The two end ions, 52 sites apart: 0.65/52 ≈ 12.5 Hz, weaker but not zero, so every ion couples to every other.",
          "Coupled pairs: 53 × 52 / 2 = 1,378.",
          "State size: 2⁵³ ≈ 9.0 × 10¹⁵ complex amplitudes. At 16 bytes each, one state vector needs about 1.4 × 10¹⁷ bytes, roughly 144 petabytes, which is why exact simulation is out of reach.",
        ],
      },
    },
    {
      heading: "2016: a small programmable quantum computer",
      paras: [
        "A general-purpose machine must run any sequence of gates. In March 2016 the group posted “Demonstration of a small programmable quantum computer with atomic qubits” by S. Debnath, N. M. Linke, C. Figgatt, K. A. Landsman, K. Wright and C. Monroe; its DOI places it in Nature. The 2017 House biography calls it the first programmable, reconfigurable quantum computer.",
        "Five ¹⁷¹Yb⁺ ions sat about 5 µm apart. Raman beams from a 355 nm mode-locked laser drove single-qubit rotations and two-qubit “XX” Ising gates on any pair of ions through the shared motion, with pulses shaped to leave the motion undisturbed afterwards. A two-qubit gate took 235 µs, a single-qubit rotation about a tenth of that. Because any pair could be entangled directly, the gate set was fully connected, unlike a grid where distant qubits must first be swapped together.",
        "Software compiled algorithms into these native gates, whose mean fidelity was 98%. Readout of single qubits reached 99.74% and 99.09% for the two states, and 95.3% on average for the whole register. The circuits were textbook cases: Deutsch–Jozsa, Bernstein–Vazirani and the quantum Fourier transform. None beat a laptop. What the paper showed was that one device could be reprogrammed from algorithm to algorithm in software, close to the cloud-access model the House biography describes for IonQ. At 98% per gate, a 10-gate circuit succeeds only about 0.98¹⁰ ≈ 82% of the time on a simple independent-error estimate, so longer circuits need better gates or error correction.",
      ],
      table: {
        caption: "Results reported in the 2016 five-qubit paper (arXiv:1603.04512)",
        head: ["Task", "Reported figure"],
        rows: [
          ["Compiled native gates", "98% mean fidelity"],
          ["Deutsch–Jozsa", "95% average success"],
          ["Bernstein–Vazirani", "90% average success"],
          ["QFT, phase estimation", "62% average fidelity"],
          ["QFT, period finding", "84% average fidelity"],
          ["Five-qubit register readout", "95.3% average single-shot fidelity"],
        ],
      },
    },
    {
      heading: "A modular design: logic units joined by light",
      paras: [
        "The two lines of work came together in a design paper posted in August 2012 and published in Physical Review A in 2014: “Large Scale Modular Quantum Computer Architecture with Atomic Memory and Photonic Interconnects” by C. Monroe, R. Raussendorf, A. Ruthven, K. R. Brown, P. Maunz, L.-M. Duan and J. Kim. The paper calls its example machine MUSIQC.",
        "The building block is the elementary logic unit, or ELU: one crystal of trapped ions, estimated at 10 to 100 qubits, with gates through the shared motion. Some ions in each ELU emit photons into fibres that run to an optical cross-connect switch, which can route any input to any output; the paper notes that MEMS-based switches with 200 to 1,100 ports already existed. Detectors behind the switch herald entanglement between pairs of ELUs, so any unit can be linked to any other and up to half of them in parallel.",
        "The introduction mentions processors with up to 10⁶ qubits, and the paper argues the design can be made fault-tolerant using the Steane seven-qubit code. Its example ELU has 100 physical qubits and 6 communication ports, with 60 of the qubits used to raise remote-link bandwidth. That bandwidth matters because, as the table shows, the authors assumed a remote link 300 times slower than a local gate, and estimated connection times of about 5 ms or 250 ms with the optics of the day, possibly below 1 ms with better light collection.",
      ],
      table: {
        caption: "Operation times assumed in Table 1 of the 2014 modular-architecture paper (arXiv:1208.0391)",
        head: ["Operation", "Assumed time", "Relative to a two-qubit gate"],
        rows: [
          ["Single-qubit gate", "1 µs", "0.1×"],
          ["Two-qubit gate", "10 µs", "1×"],
          ["Toffoli gate", "10 µs", "1×"],
          ["Qubit measurement", "30 µs", "3×"],
          ["Remote entanglement generation", "3,000 µs", "300×"],
        ],
      },
      worked: {
        title: "How many modules would a 1,024-bit adder need?",
        steps: [
          "The paper finds that adding two n-bit integers needs 6n logical qubits on 6n/4 = 1.5n ELUs, at one level of Steane encoding.",
          "For n = 1,024: 6 × 1,024 = 6,144 logical qubits on 1.5 × 1,024 = 1,536 ELUs.",
          "With the example ELU of 100 ions: 1,536 × 100 = 153,600 physical qubits, well below the 10⁶ scale the paper mentions.",
          "With 6 ports per ELU the switch would need 1,536 × 6 = 9,216 fibre connections, more than the 200 to 1,100 port switches the paper cites, so a machine this size would need several switches.",
        ],
      },
    },
    {
      heading: "IonQ: from university labs to a listed company",
      paras: [
        "In 2015 Monroe and Jungsang Kim, an engineer at Duke, founded IonQ to build trapped-ion quantum computers. That year comes from IonQ’s company page, the House biography and Duke’s 2020 profile; Monroe’s CV lists him as co-founder and chief scientist from 2016 to 2023. IonQ says it drew on more than 30 years of trapped-ion research licensed from Maryland and Duke, with early support from New Enterprise Associates. The House biography gave its 2017 funding as $22 million, mainly from NEA and GV, for atom-based modules with a software stack reached over the cloud.",
        "His CV records that he was also chief executive in 2018 and 2019, and that IonQ became public in 2021 with a market capitalisation above $2 billion. The 2020 Duke profile put investor funding above $80 million. IonQ’s current page lists Monroe as Chief Scientific Advisor, with Niccolo de Masi as chairman and chief executive.",
        "IonQ’s page states a goal of “2 million qubits by 2030” and describes “world-record fidelity” without a figure. These are the company’s claims, which the sources we opened do not test. The Duke profile also records Monroe’s view of the superconducting teams at Microsoft, IBM and Google, which it says were further along in qubit count and user interfaces: “They’ve had a 75-year head start on engineering their systems, while we are just beginning.”",
      ],
    },
    {
      heading: "Duke, 2021 onward, and what the work did not show",
      paras: [
        "Duke announced in August 2020 that Monroe would join it on 1 January 2021 with a joint appointment in electrical and computer engineering and physics. His CV lists him as Gilhuly Family Presidential Distinguished Professor and founding director of the Duke Quantum Center, while he keeps a physics professorship at Maryland; the Duke profile also calls him an architect of the US National Quantum Initiative. It described a centre in the Chesterfield Building in Durham building custom machines for particular research problems, run as a user facility, with the aim of cutting the roughly 18 months from a research question to a paper to weeks or months.",
        "His recent publication list continues both lines: photon-mediated entanglement of continuously cooled ions for networking (Physical Review Letters, 2024), remote entanglement with time-bin photons (Nature Communications, 2025), continuous symmetry breaking in an ion spin chain (Nature, 2023) and a finite-energy phase transition in a one-dimensional simulator (Nature Physics, 2025).",
        "Each landmark has a clear limit. The 1995 gate used one atom’s motion, not a second atom. The 2009 teleportation succeeded about once every 12 minutes. The 2016 processor had five qubits at 98% mean gate fidelity, too few and too noisy for error correction. The 53-qubit run was an analogue simulation. The 2014 architecture was a design study, and the papers we opened report no machine built to it. Faster photon links, better two-qubit gates and control of thousands of ions remain the open questions.",
      ],
      table: {
        caption: "Milestone experiments from Monroe’s groups, as reported in the papers we opened",
        head: ["Year", "Result", "Ions or qubits", "Key reported number"],
        rows: [
          ["1995", "Controlled-NOT gate in one atom (NIST)", "1 ion, 2 qubits", "Motion cooled near ground state"],
          ["2007", "Heralded entanglement of remote ions", "2 ions, 1 m apart", "Probabilistic, photon herald"],
          ["2009", "Teleportation between ions", "2 Yb⁺ ions, about 1 m apart", "Fidelity 0.90 ± 0.02; one event per 12 min"],
          ["2010", "Frustrated Ising simulation", "3 ions", "Extra ground-state degeneracy"],
          ["2016", "Programmable processor", "5 ¹⁷¹Yb⁺ ions", "98% mean native gate fidelity"],
          ["2017", "Dynamical phase transition", "Up to 53 ¹⁷¹Yb⁺ ions", "Critical ratio about 0.89 ± 0.07"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "First demonstration of a quantum logic gate",
      year: "1995",
      description:
        "As first author with Meekhof, King, Itano and Wineland at NIST, reported a controlled-NOT gate between the internal state and the motion of one laser-cooled trapped atom. The experiment showed that the step linking an ion’s internal qubit to its quantised motion, the step needed for gates between ions in a chain, worked in practice, and it identified the decoherence sources that limited it.",
    },
    {
      title: "Heralded entanglement of distant trapped ions",
      year: "2007",
      description:
        "With Moehring, Maunz, Olmschenk, Younge, Matsukevich and Duan, entangled two trapped-ion qubits held in separate traps one metre apart by interfering the single photons they emitted. A coincidence of two detector clicks announced success. The method is probabilistic but independent of distance, and it became the basis of the photonic links in Monroe’s modular designs.",
    },
    {
      title: "Teleportation between matter qubits",
      year: "2009",
      description:
        "Used the photon-heralded link to teleport a qubit state from one ytterbium ion to another about a metre away, with an average fidelity of 0.90 ± 0.02, well above the classical limit of 2/3. Success came about once every 12 minutes, which made plain how much faster photon links would need to become.",
    },
    {
      title: "Trapped-ion quantum simulation of magnetism",
      year: "2010–2017",
      description:
        "Turned chains of ions into simulators of the transverse-field Ising model. A three-ion experiment in 2010 showed frustration adding ground-state degeneracy and linked it to entanglement; a 2017 experiment with up to 53 ions observed a dynamical phase transition after a quench, using single-shot readout of every spin with close to 99% accuracy.",
    },
    {
      title: "A fully connected programmable five-qubit processor",
      year: "2016",
      description:
        "With Debnath, Linke, Figgatt, Landsman and Wright, built a five-ion machine in which any pair of ions could be entangled directly and software compiled algorithms into native gates. It reported 98% mean native gate fidelity and ran Deutsch–Jozsa, Bernstein–Vazirani and quantum Fourier transform circuits, showing that one device could be reprogrammed for different algorithms.",
    },
    {
      title: "Modular architecture with photonic interconnects",
      year: "2012–2014",
      description:
        "With Raussendorf, Ruthven, Brown, Maunz, Duan and Kim, proposed building a large ion-trap computer from elementary logic units of 10 to 100 ions joined through an optical cross-connect switch and photon detectors. The paper analysed fault tolerance with the Steane code and estimated resources, such as 1.5n logic units for adding two n-bit numbers.",
    },
    {
      title: "Co-founding IonQ",
      year: "2015",
      description:
        "With Jungsang Kim of Duke, founded IonQ to commercialise trapped-ion quantum computing using research licensed from Maryland and Duke. Monroe served as chief scientist, as chief executive in 2018–2019, and is now listed on the company page as Chief Scientific Advisor. IonQ became public in 2021; its roadmap figures are company claims.",
    },
  ],
  honors: [
    { year: "1990", name: "University of Colorado Feldkamp Award for Graduate Research" },
    { year: "1992–1994", name: "National Research Council Postdoctoral Fellowship" },
    { year: "1997", name: "US Presidential Early Career Award for Scientists and Engineers" },
    { year: "2000", name: "International Quantum Communication Award, Tamagawa University, Japan" },
    { year: "2001", name: "American Physical Society I. I. Rabi Award" },
    { year: "2002", name: "Fellow, UK Institute of Physics" },
    { year: "2005", name: "Fellow, American Physical Society" },
    { year: "2006", name: "Scientific American “50” Research Award" },
    { year: "2012", name: "Fellow, American Association for the Advancement of Science" },
    { year: "2014", name: "University of Maryland College of Science Distinguished Faculty Award" },
    { year: "2015", name: "APS Arthur L. Schawlow Prize in Laser Science" },
    { year: "2016", name: "Member, US National Academy of Sciences" },
    { year: "2019", name: "Willis E. Lamb Award for Laser Science and Quantum Optics" },
    { year: "2020", name: "Fellow, Optical Society of America" },
  ],
  publications: [
    {
      title: "Demonstration of a Fundamental Quantum Logic Gate (Monroe, Meekhof, King, Itano, Wineland)",
      year: "1995",
      venue: "Physical Review Letters 75, 4714",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.75.4714",
    },
    {
      title: "Entanglement of single-atom quantum bits at a distance (Moehring, Maunz, Olmschenk, Younge, Matsukevich, Duan, Monroe)",
      year: "2007",
      venue: "Nature 449, 68–71",
      url: "https://www.nature.com/articles/nature06118",
    },
    {
      title: "Quantum Teleportation Between Distant Matter Qubits (Olmschenk, Matsukevich, Maunz, Hayes, Duan, Monroe)",
      year: "2009",
      venue: "Science (DOI 10.1126/science.1167209); arXiv:0907.5240",
      url: "https://arxiv.org/abs/0907.5240",
    },
    {
      title: "Quantum simulation of frustrated Ising spins with trapped ions (Kim, Chang, Korenblit, Islam, Edwards, Freericks, Lin, Duan, Monroe)",
      year: "2010",
      venue: "Nature 465, 590–593",
      url: "https://scholars.duke.edu/publication/1641512",
    },
    {
      title: "Large Scale Modular Quantum Computer Architecture with Atomic Memory and Photonic Interconnects (Monroe, Raussendorf, Ruthven, Brown, Maunz, Duan, Kim)",
      year: "2014",
      venue: "Physical Review A 89, 022317; arXiv:1208.0391",
      url: "https://www.arxiv.org/abs/1208.0391",
    },
    {
      title: "Demonstration of a small programmable quantum computer with atomic qubits (Debnath, Linke, Figgatt, Landsman, Wright, Monroe)",
      year: "2016",
      venue: "Nature (DOI 10.1038/nature18648); arXiv:1603.04512",
      url: "https://arxiv.org/abs/1603.04512v2",
    },
    {
      title: "Observation of a Many-Body Dynamical Phase Transition with a 53-Qubit Quantum Simulator (Zhang, Pagano, Hess, Kyprianidis, Becker, Kaplan, Gorshkov, Gong, Monroe)",
      year: "2017",
      venue: "Nature (DOI 10.1038/nature24654); arXiv:1708.01044",
      url: "https://arxiv.org/abs/1708.01044",
    },
  ],
  legacy: [
    "Monroe’s first-author paper of 1995, which the 2017 House biography describes as the first quantum logic gate in any physical system, moved the controlled-NOT gate from theory into a laboratory and showed which noise sources had to be beaten. His later career can be read as a sustained answer to the problem that paper exposed, which is how to go from one ion to very many without losing the control that made one ion attractive.",
    "His second legacy is the photonic link. By showing in 2007 and 2009 that ions in separate traps could be entangled and could exchange quantum states through photons, his groups made modular trapped-ion machines a serious engineering option, and the 2014 architecture paper set out what such a machine would need. The networking papers on his 2024 and 2025 publication list show that the link’s speed is still the open problem.",
    "Third, his Maryland group helped establish trapped-ion chains as quantum simulators of magnetism, scaling from three spins in 2010 to 53 in 2017 and using single-shot imaging of every ion to measure correlations that are hard to compute.",
    "Finally, by co-founding IonQ in 2015 with Jungsang Kim, Monroe took trapped ions out of university laboratories into a company; the 2020 Duke profile describes IonQ as the first company pursuing ion-trap quantum computing systems. The company’s public listing in 2021 and its roadmap claims make it a frequent reference point, though, as with any company, its performance and roadmap figures are its own statements.",
  ],
  misconceptions: [
    {
      myth: "Monroe shared the Nobel Prize for the first quantum logic gate.",
      fact: "The 1995 gate paper has five NIST authors, with Monroe first and Wineland last. The 2017 House biography links that work to Wineland’s 2012 Nobel Prize; none of the sources we opened lists a Nobel Prize for Monroe. His listed honours include the APS Rabi Award, the Schawlow Prize and membership of the National Academy of Sciences.",
    },
    {
      myth: "The 2009 experiment teleported an atom, or sent information faster than light.",
      fact: "Only a qubit state moved; both ions stayed in their own traps. The protocol needs a classical message to finish, so nothing useful arrives faster than light, and in this experiment a successful run happened only about once every 12 minutes.",
    },
    {
      myth: "The 53-qubit experiment was a 53-qubit general-purpose quantum computer.",
      fact: "It was an analogue simulator of a transverse-field Ising model, with one family of programmable interactions and single-shot readout. It did not run arbitrary gate sequences. The programmable gate-based machine from the same group in 2016 had five qubits.",
    },
    {
      myth: "IonQ’s roadmap numbers are measured results.",
      fact: "Figures such as “2 million qubits by 2030” on IonQ’s company page are the company’s own targets and claims. The sources we opened do not verify them, and they are separate from the peer-reviewed results of Monroe’s academic groups.",
    },
  ],
  faq: [
    {
      q: "What is Christopher Monroe best known for?",
      a: "Three things stand out in the sources we opened. At NIST in 1995 he was first author of the paper reporting the first controlled-NOT quantum logic gate, with both qubits stored in one trapped atom. His later groups at Michigan and Maryland entangled ions in separate traps with photons and teleported a qubit state between them. And in 2015 he co-founded IonQ with Jungsang Kim. Since 2021 he has been a professor at Duke and founding director of the Duke Quantum Center.",
    },
    {
      q: "Where did Monroe study and train?",
      a: "His CV lists an SB in physics from MIT in 1987, with Michael Feld as advisor, and a PhD in physics from the University of Colorado Boulder in 1992 under Carl Wieman; a 2017 House biography says he worked with Wieman and Eric Cornell. He then spent 1992 to 1994 as a National Research Council postdoctoral fellow at NIST Boulder with David Wineland, and stayed there as a staff physicist until 2000.",
    },
    {
      q: "What nationality is Christopher Monroe, and when was he born?",
      a: "None of the sources we opened states his nationality, birth date or birthplace, so this profile does not give them. The 2017 House biography says he was raised near Detroit, Michigan, and his CV lists a Detroit-area high school, MIT, the University of Colorado, NIST Boulder, the University of Michigan, the University of Maryland, IonQ and Duke University. All of those are in the United States.",
    },
    {
      q: "How did the 1995 gate work if it used only one atom?",
      a: "The two qubits were stored in different properties of the same trapped atom: its internal electronic state and its vibration in the trap. After the ion was cooled close to its lowest motional state, laser pulses flipped the internal state only when the ion was vibrating, which is a controlled-NOT. This tested the key step of gates between ions in a chain, where the shared vibration carries information between them.",
    },
    {
      q: "Why entangle ions with photons instead of keeping them in one trap?",
      a: "A single chain of ions works well for a modest number of qubits, but larger chains have crowded vibrational modes and slower, harder-to-control gates. Photons can carry entanglement between separate traps over fibre, so many small traps can act as one large machine. The cost is speed: in the 2009 teleportation experiment a successful heralded event came about once every 12 minutes, and making these links faster remains a central task.",
    },
    {
      q: "What did the 2016 five-qubit computer achieve?",
      a: "It was a chain of five ytterbium ions in which any pair could be entangled directly, with software compiling algorithms into native gates. The paper reported 98% mean fidelity for those gates, a 95% average success rate for the Deutsch–Jozsa algorithm, 90% for Bernstein–Vazirani, and 62% and 84% fidelity for quantum Fourier transform tasks. It showed reprogrammability, not a speed advantage over classical computers.",
    },
    {
      q: "What was the 53-qubit simulator experiment about?",
      a: "Posted in August 2017, it used up to 53 ytterbium ions to simulate a transverse-field Ising model with couplings falling off roughly as one over distance. After a sudden quench, the team measured every spin with close to 99% accuracy and saw a sharp change in magnetisation, correlations and domain sizes at a critical field-to-coupling ratio of about 0.89 ± 0.07, a dynamical phase transition. It was an analogue simulation, not a programmable computation.",
    },
    {
      q: "What is Monroe’s role at IonQ today?",
      a: "His CV lists him as IonQ co-founder and chief scientist from 2016 to 2023 and as chief executive officer from 2018 to 2019. IonQ’s current company page names him Chief Scientific Advisor, with Niccolo de Masi as chairman and CEO. IonQ’s page gives its founding year as 2015, as do the 2017 House biography and the 2020 Duke profile, and says its technology was licensed from Maryland and Duke.",
    },
  ],
  famousQuote: {
    text: "We’re on the verge of creating a quantum system that people can actually use on a regular basis.",
    source: "Monroe quoted in the Duke Pratt School of Engineering profile “Chris Monroe: Realizing Ion-Trap Quantum Computers to Solve Unsolvable Problems”, 20 August 2020",
  },
  related: [
    { label: "Trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
    { label: "Hyperfine qubit", href: "/dictionary/hyperfine-qubit" },
    { label: "CNOT gate", href: "/dictionary/cnot-gate" },
    { label: "Heralded entanglement", href: "/dictionary/heralded-entanglement" },
    { label: "Modular quantum computer", href: "/dictionary/modular-quantum-computer" },
    { label: "Mølmer–Sørensen gate", href: "/dictionary/molmer-sorensen-gate" },
    { label: "Ising model", href: "/dictionary/ising-model" },
    { label: "Quantum simulator", href: "/dictionary/quantum-simulator" },
    { label: "IonQ", href: "/companies/ionq" },
    { label: "Quantum teleportation lab", href: "/quantum-teleportation-lab" },
  ],
  relatedPeople: ["david-wineland", "robert-raussendorf", "rainer-blatt", "ignacio-cirac", "peter-zoller"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Christopher Monroe, curriculum vitae (Duke Ion Trap group, March 2025)",
      url: "https://iontrap.duke.edu/files/2025/03/Monroe_CV-Mar2025.pdf",
      note: "Education (1983 high school, 1987 MIT SB with Michael Feld, 1992 Colorado PhD with Carl Wieman), all positions and years including IonQ roles, the list of fellowships and awards, and recent publication titles. No birth date, birthplace or nationality.",
    },
    {
      title: "Biography of Christopher Monroe for a US House of Representatives committee hearing (October 2017)",
      url: "https://docs.house.gov/meetings/SY/SY15/20171024/106555/HHRG-115-SY15-Bio-MonroeC-20171024.pdf",
      note: "Raised near Detroit; work with Wieman and Cornell; NIST quantum logic gate; Michigan chip trap and photon links; Maryland teleportation and simulation; IonQ co-founded 2015 with Jungsang Kim and funded at $22 million; paper, citation and lecture counts.",
    },
    {
      title: "Duke Pratt School of Engineering: Chris Monroe, Realizing Ion-Trap Quantum Computers to Solve Unsolvable Problems (20 August 2020)",
      url: "https://pratt.duke.edu/?p=15631",
      note: "Move to Duke effective 1 January 2021, plans for the Duke Quantum Center in the Chesterfield Building, IonQ funding above $80 million, the National Quantum Initiative role, and the two Monroe quotes used here, checked word for word.",
    },
    {
      title: "IonQ: Our mission (company page)",
      url: "https://www.ionq.com/company",
      note: "Founding in 2015 by Chris Monroe and Jungsang Kim, research licensed from Maryland and Duke, the company’s stated goal of 2 million qubits by 2030 and its fidelity claim, and Monroe’s current title of Chief Scientific Advisor.",
    },
    {
      title: "Physical Review Letters 75, 4714 (1995): Demonstration of a Fundamental Quantum Logic Gate",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.75.4714",
      note: "Five NIST authors with Monroe first, received 14 July and published 18 December 1995; abstract on a CNOT between the internal and motional states of one laser-cooled trapped atom and on decoherence.",
    },
    {
      title: "Nature 449, 68–71 (2007): Entanglement of single-atom quantum bits at a distance",
      url: "https://www.nature.com/articles/nature06118",
      note: "Authors, publication date 6 September 2007, separation of one metre, photon interference and detection as the herald, probabilistic method, direct measurement of qubit correlations.",
    },
    {
      title: "arXiv:0907.5240: Quantum Teleportation Between Distant Matter Qubits",
      url: "https://arxiv.org/abs/0907.5240",
      note: "Six authors, submission 30 July 2009, Science DOI, ytterbium ions about one metre apart, average fidelity of 90%.",
    },
    {
      title: "arXiv:0907.5240 full text (ar5iv HTML rendering)",
      url: "https://ar5iv.labs.arxiv.org/html/0907.5240",
      note: "Protocol steps, 369.5 nm light, 14.7 GHz photon frequency difference, success probability 2.2 × 10⁻⁸, attempt rate 40 to 75 kHz, one event per 12 minutes, fidelity 0.90(2) and the six individual values, classical limit 2/3.",
    },
    {
      title: "Duke Scholars: Quantum simulation of frustrated Ising spins with trapped ions (Nature 465, 2010)",
      url: "https://scholars.duke.edu/publication/1641512",
      note: "Nine authors, Nature volume, pages 590–593 and date 3 June 2010, three ions, adiabatic evolution from a transverse polarised state, frustration adding degeneracy, link to entanglement.",
    },
    {
      title: "arXiv:1208.0391: Large Scale Modular Quantum Computer Architecture with Atomic Memory and Photonic Interconnects",
      url: "https://www.arxiv.org/abs/1208.0391",
      note: "Seven authors, submission 2 August 2012, journal reference Physical Review A 89, 022317 (2014), abstract on registers linked by a probabilistic photonic interface and on fault tolerance.",
    },
    {
      title: "arXiv:1208.0391 full text (ar5iv HTML rendering)",
      url: "https://ar5iv.labs.arxiv.org/html/1208.0391",
      note: "ELU size of 10 to 100 qubits, optical cross-connect switch and 200 to 1,100 port MEMS switches, 5 ms and 250 ms connection times, Table 1 operation times, 100-qubit ELU with 6 ports, 6n logical qubits on 1.5n ELUs, up to 10⁶ qubits, Steane code.",
    },
    {
      title: "arXiv:1603.04512: Demonstration of a small programmable quantum computer with atomic qubits",
      url: "https://arxiv.org/abs/1603.04512v2",
      note: "Six authors, submission 15 March 2016, Nature DOI, five qubits, 98% mean native gate fidelity, Deutsch–Jozsa 95%, Bernstein–Vazirani 90%, QFT 62% and 84%.",
    },
    {
      title: "arXiv:1603.04512 full text (ar5iv HTML rendering)",
      url: "https://ar5iv.labs.arxiv.org/html/1603.04512",
      note: "¹⁷¹Yb⁺ qubits split by 12.642821 GHz, 355 nm Raman and 369 nm detection light, XX gates of 235 µs, ion spacing about 5 µm, detection fidelities 99.74% and 99.09%, register readout 95.3%, coherence above 0.5 s.",
    },
    {
      title: "arXiv:1708.01044: Observation of a Many-Body Dynamical Phase Transition with a 53-Qubit Quantum Simulator",
      url: "https://arxiv.org/abs/1708.01044",
      note: "Nine authors, submission 3 August 2017, Nature DOI, up to 53 qubits, transverse-field Ising model, near 99% detection efficiency, single-shot correlation measurements.",
    },
    {
      title: "arXiv:1708.01044 full text (ar5iv HTML rendering)",
      url: "https://ar5iv.labs.arxiv.org/html/1708.01044",
      note: "Hamiltonian and power-law couplings, α near 1 for 53 ions and tunable 0.5 to 1.8, J₀ of 0.65 kHz for 53 spins, EMCCD imaging with about 20 photons in 300 µs, critical ratio 0.89(7), statement that exact treatment is out of reach.",
    },
  ],
};
