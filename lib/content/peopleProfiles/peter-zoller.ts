import type { Person } from "../people";

export const person: Person = {
  slug: "peter-zoller",
  name: "Peter Zoller",
  born: "1952",
  birthplace: "Innsbruck, Austria",
  nationality: "Austrian",
  field: "Theoretical physics: quantum optics and quantum information",
  affiliations: [
    "University of Innsbruck",
    "Institute for Quantum Optics and Quantum Information (IQOQI) Innsbruck, Austrian Academy of Sciences",
    "JILA, University of Colorado Boulder",
  ],
  era: "algorithms",
  shortBio:
    "Austrian theorist who, with Ignacio Cirac, proposed the 1995 trapped-ion quantum computer and later showed how cold atoms in light can act as quantum simulators.",
  whyTheyMatter:
    "Zoller turned quantum computing from an abstract circuit diagram into a list of laser pulses that a real laboratory could apply. The 1995 Cirac-Zoller paper explained how a string of cold ions in a trap could store qubits and how their shared vibration could carry a two-qubit gate between any pair. Three years later, with Dieter Jaksch and colleagues, he showed that atoms held in a lattice of laser light obey the Bose-Hubbard model, which made cold atoms a controllable test bed for many-body physics. Rydberg-atom gates, atomic-ensemble quantum repeaters and, with Innsbruck experimentalists, trapped-ion simulations of lattice gauge theories followed. Trapped-ion and neutral-atom machines in use today still follow the routes he laid out.",
  life: [
    { year: "1952", event: "Born on 16 September in Innsbruck, Austria." },
    { year: "1977", event: "Completes a PhD in theoretical physics at the University of Innsbruck in February, advised by F. Ehlotzky, and becomes Universitätsdozent at the Institute for Theoretical Physics (to 1990)." },
    { year: "1978", event: "Spends 1978–1979 as a Max Kade Fellow at the University of Southern California, working with P. Lambropoulos." },
    { year: "1981", event: "Habilitation and tenure at Innsbruck; receives the City of Innsbruck award for scientific research; first visiting fellowship at JILA, Boulder (1981–1982)." },
    { year: "1991", event: "Becomes professor of physics at the University of Colorado and a JILA Fellow (1991–1994)." },
    { year: "1994", event: "Returns at the end of the year to a chair at the Institute for Theoretical Physics, University of Innsbruck." },
    { year: "1995", event: "Physical Review Letters publishes the Cirac-Zoller proposal for quantum computation with cold trapped ions on 15 May." },
    { year: "1998", event: "Receives the Wittgenstein Award, the Erwin Schrödinger Prize and the Max Born Award; the Jaksch et al. paper on cold bosonic atoms in optical lattices appears." },
    { year: "2003", event: "Becomes research director at the new Institute for Quantum Optics and Quantum Information (IQOQI) of the Austrian Academy of Sciences." },
    { year: "2004", event: "Third edition of Quantum Noise, written with Crispin Gardiner, published by Springer." },
    { year: "2005", event: "Awarded the Max Planck Medal of the German Physical Society and the Niels Bohr/UNESCO Gold Medal." },
    { year: "2006", event: "Awarded the Dirac Medal of ICTP Trieste." },
    { year: "2010", event: "Awarded the Benjamin Franklin Medal in Physics." },
    { year: "2013", event: "Wolf Prize in Physics, shared with Ignacio Cirac, announced on 3 January." },
    { year: "2018", event: "Receives the APS Norman F. Ramsey Prize and the Willis E. Lamb Award; co-founds Alpine Quantum Technology (AQT)." },
    { year: "2023", event: "Becomes research director emeritus at IQOQI, having been reappointed at the university after becoming emeritus in October 2020." },
  ],
  story: [
    {
      heading: "Innsbruck beginnings and the theory of lasers and atoms",
      paras: [
        "Peter Zoller was born in Innsbruck on 16 September 1952 and has spent most of his working life in the same city. His curriculum vitae, published by IQOQI, lists the Reithmann-Gymnasium in Innsbruck as his school from 1962 to 1970. He then studied physics at the University of Innsbruck and finished a doctorate in theoretical physics there in February 1977, with F. Ehlotzky as adviser. From 1977 to 1990 he held the post of Universitätsdozent, roughly an assistant professor, at the Institute for Theoretical Physics.",
        "His early research was on how laser light interacts with atoms. That topic sounds far from computing, but it trains exactly the skills that quantum computing later needed. A laser is never a perfect wave: its phase drifts and its intensity flickers. An atom is never truly alone: it sits in the electromagnetic vacuum and can emit a photon at any moment. A theorist who wants to predict what an experiment will see has to describe the atom and the light together, include the noise from the laser and the vacuum, and still end up with numbers that can be compared with a measurement. The University of Innsbruck’s biography of him describes his early contributions in these terms, as theory of the interaction of laser light with atoms and foundational work in quantum optics.",
        "The CV shows a young theorist who travelled to the groups doing this work. In 1978–1979 he was a Max Kade Fellow at the University of Southern California with P. Lambropoulos. In 1980 he worked with Dan Walls in New Zealand. He returned to Innsbruck, completed his habilitation in 1981 and was tenured the same year, when the city of Innsbruck also gave him its award for scientific research. In 1983 the Austrian Physical Society awarded him the Ludwig Boltzmann Prize.",
        "The 1981–1982 academic year took him to JILA in Boulder, Colorado, as a visiting fellow, and he returned there in 1988. He was a guest professor at the University Paris-Sud in Orsay in 1986. These visits matter for the later story: JILA was a centre of precision atomic physics, and the habits of a theorist who talks daily with experimentalists run through all of Zoller’s later proposals. His best-known papers are not abstract existence proofs. They name the atom, the laser transitions and the sequence of pulses, and they estimate the errors.",
      ],
    },
    {
      heading: "Boulder, the return to Innsbruck and IQOQI",
      paras: [
        "In 1991 Zoller moved to the University of Colorado as a tenured professor of physics and a JILA Fellow. His CV also records that from 1990 he co-directed the NSF Institute for Atomic and Molecular Physics with C. Greene. He stayed in Boulder until 1994. At the end of that year he went back to Innsbruck to take a chair at the Institute for Theoretical Physics, and he has kept a link to Boulder ever since as an adjoint fellow of JILA from 1995.",
        "The move back coincided with a period of growth for quantum physics in Innsbruck. Ignacio Cirac, who had been working with him, became a professor at the University of Innsbruck from 1996 to 2001, according to the IQOQI announcement of their joint Wolf Prize. The Cirac-Zoller paper of 1995 lists both authors at the Institut für Theoretische Physik in Innsbruck. Experimental groups in the city, including Rainer Blatt’s ion-trap group, later carried out several of the proposals that came out of the theory institute.",
        "In 2003 Zoller became a research director at the Institute for Quantum Optics and Quantum Information, IQOQI, of the Austrian Academy of Sciences in Innsbruck. He and served as managing director in 2009–2012 and again in 2017–2019. His CV lists him as research director emeritus since October 2023. At the university he became emeritus in October 2020 and was reappointed in the same month.",
        "Through these years he held a string of visiting posts that show how widely his work was read. He gave the Loeb Lectures at Harvard in 2004, held the Yan Jici chair at the University of Science and Technology of China in Hefei and a chair at Tsinghua University the same year, was Lorentz Professor in Leiden in 2005, and was a Gordon and Betty Moore Distinguished Scholar at Caltech in 2008 and 2010. In 2012 he spent seven months as a distinguished fellow at the Max Planck Institute of Quantum Optics in Garching, where Cirac had become director, and since 2014 he has been an external member of the Max Planck Society.",
        "The IQOQI note on the 2013 Wolf Prize gave a snapshot of his standing at that point: work cited well over 30,000 times and an h-index of 90. It also mentioned a European Research Council Synergy Grant shared with researchers in Germany, France and Israel. In 2018 he co-founded the company Alpine Quantum Technology, AQT, and in 2022 he co-chaired the Solvay Conference, whose proceedings he co-edited in 2023.",
      ],
    },
    {
      heading: "Quantum noise: the language of open quantum systems",
      paras: [
        "Before the ion trap paper there was a book, and the book explains a lot about how Zoller thinks. Quantum Noise, written with Crispin Gardiner, is subtitled a handbook of Markovian and non-Markovian quantum stochastic methods with applications to quantum optics. Springer published the third edition in 2004 in its Series in Synergetics, at about 450 pages. The publisher’s description lists photodetection, quantum amplifiers, input-output theory, non-Markovian processes and positive P-representations, with earlier editions adding the stochastic Schrödinger equation and cascaded quantum systems. The third edition added a chapter on newer topics: laser cooling, Bose-Einstein condensation, quantum feedback and quantum information.",
        "Why does a quantum computer need a theory of noise? Because every real qubit is an open system. A trapped ion can spontaneously emit a photon; a laser beam that drives it has phase noise; the trap’s electric field fluctuates. The ideal circuit model assumes a closed system evolving by perfect unitary gates. Real hardware does not behave like that, and the gap between the two is where most engineering effort goes.",
        "The tools in the book describe that gap in two complementary ways. A master equation tracks the density matrix of the qubit, which averages over everything the environment might have done; it predicts, for example, how fast a superposition loses its phase. A quantum trajectory, or stochastic Schrödinger equation, follows one run of the experiment, in which the system evolves smoothly until a photon is detected and then jumps. Averaging many trajectories gives back the master equation, but each trajectory corresponds to what one would see in one shot of the laboratory, which makes it a natural language for measurement and feedback.",
        "Input-output theory, another theme of the book, treats a cavity or an atom as a box with light going in and light coming out. It lets a theorist compute the shape of an outgoing photon from the dynamics inside the box. That idea underlies later proposals by Zoller and co-workers for sending quantum states between distant atoms using photons, and the cascaded-systems formalism describes exactly the situation where the light leaving one node is fed into the next.",
        "In 2014, 2015 and 2017 Gardiner and Zoller extended this project into a three-volume series, The Quantum World of Ultra-Cold Atoms and Light, listed in Zoller’s CV. For a reader of this site, the important point is that noise was not an afterthought in Zoller’s proposals. Each scheme was written with an estimate of what would go wrong, and that habit is a large part of why experimental groups took the proposals seriously.",
      ],
    },
    {
      heading: "How the ion-trap proposal came about",
      paras: [
        "By the early 1990s quantum algorithms existed on paper, and the obvious question was what physical system could run one. Many candidates were discussed, and most failed one of three tests: the qubits must keep their coherence, it must be possible to make them interact on demand, and it must be possible to read each one out. Atomic physicists already knew how to do the first and third with trapped ions. A single ion held in a radio-frequency trap and cooled by lasers can keep a superposition of two internal states for a long time, and it can be read out by shining a laser that makes one state fluoresce brightly while the other stays dark.",
        "The missing piece was the interaction. Two ions in a trap repel each other through the Coulomb force, but that force is not directly a controllable gate between internal states. Cirac and Zoller saw that the right handle was the ions’ shared motion. Their paper, received by Physical Review Letters on 30 November 1994 and published on 15 May 1995, proposed a quantum computer made of cold ions in a linear trap, manipulated with laser beams. The abstract states the core claim: gates between any set of ions are carried out through their collective quantized motion, decoherence is expected to be negligible, and the register can be read out with high efficiency.",
        "The proposal was a theorist’s design for an experiment. It assumed specific capabilities: the ion string cooled to the ground state of a vibrational mode, lasers focused on individual ions, and laser frequencies tuned to sidebands of the atomic transition so that a pulse could change both the internal state and the motional state at once. Each of these was demanding in 1995, but none required new physics. That combination of ambition and realism is why the paper became a reference point for experimentalists.",
        "The paper also changed how the field talked about hardware. Before it, an abstract quantum computer was a string of two-level systems with arbitrary gates between them. After it, the discussion was about a particular architecture with a particular bus, error sources that could be named and estimated, and a scaling path. The IQOQI announcement of the 2013 Wolf Prize describes the concept as realised experimentally and as one of the most promising routes to a scalable machine.",
        "The partnership with Cirac continued for decades. Their joint papers cover ion traps, quantum networks, cold atoms in lattices and quantum simulation. The Wolf Foundation honoured them together in 2013, with a prize of US$100,000; the IQOQI announcement said it was to be presented at the Knesset in Jerusalem in May 2013.",
      ],
    },
    {
      heading: "Inside the Cirac-Zoller gate",
      paras: [
        "The physics of the gate can be followed with a little care. Several ions sit in a line along the axis of a trap. Because they repel one another, any push on one ion is felt by the others, and the string vibrates in collective modes. The simplest is the mode in which the whole string sloshes back and forth together; the Innsbruck experiment described below used the breathing mode, whose frequency is √3 times the axial trap frequency. Quantum mechanically each mode is a harmonic oscillator, and its excitations are phonons. If the mode is cooled to its ground state, it holds zero phonons, and it can serve as a shared one-bit memory: zero phonons or one phonon.",
        "Each ion carries a qubit in two internal levels. A laser tuned exactly to the qubit transition, the carrier, rotates the qubit without touching the motion. A laser tuned below the transition by one vibrational quantum, the red sideband, can flip the qubit only by removing a phonon; one tuned above, the blue sideband, flips the qubit while adding a phonon. These sideband pulses are what tie the internal state to the motion.",
        "The gate then works in three moves. First, a sideband π-pulse on the control ion copies its qubit onto the bus: if the control was in one state, the bus gains a phonon, otherwise nothing happens. Second, a pulse sequence on the target ion acts only when a phonon is present, giving a sign change to one of the target’s states. Third, the first pulse is reversed, which moves the information from the bus back to the control ion and leaves the bus empty. The net effect is a controlled phase gate between two ions that need not be neighbours, and adding carrier rotations on the target turns it into a controlled-NOT.",
        "Two features made this attractive. Because every ion shares the bus, any pair can be coupled without moving them, so connectivity inside a string is complete. And because the bus is emptied at the end of each gate, errors in the motional state do not, in the ideal case, accumulate from one gate to the next.",
        "The cost is also clear from the description. The gate is sequential, with one ion at a time talking to the bus, so it is slow compared with the vibration frequency. It requires ground-state cooling, because a stray phonon looks like a control signal. And it needs a laser that hits one ion without disturbing its neighbours, which becomes harder as the string grows. The worked example below uses the published Innsbruck numbers to put sizes on these costs.",
      ],
      worked: {
        title: "Worked example: a time and error budget for the 2003 Innsbruck CNOT",
        steps: [
          "The Innsbruck group used two 40Ca+ ions. The qubit was stored in the S1/2 ground level and the metastable D5/2 level, whose lifetime the paper gives as about 1 s.",
          "Timing from the paper: the blue-sideband π-pulse that maps the control qubit onto the bus took 95 μs, the single-ion CNOT on the target used 6 concatenated pulses lasting 380 μs, and the whole sequence ended near t = 500 μs.",
          "Ratio of lifetime to gate time: 1 s divided by 500 μs is 2,000. Spontaneous decay alone would allow roughly two thousand such gates before the qubit is lost, which is why the D5/2 level was a good choice. In practice laser and magnetic-field noise limit coherence sooner.",
          "Readout: the paper gives a state-detection accuracy of 0.98 per qubit. For two qubits read together, both are assigned correctly with probability 0.98 × 0.98 = 0.9604, so about 4% of runs are misread even if the gate were perfect.",
          "Entangling test: starting from a superposition on the control, the ideal output contains only SS and DD. The measured probabilities were P(SS) = 0.42 and P(DD) = 0.45, so 0.42 + 0.45 = 0.87 of the population landed in the right pair of states and 0.13 leaked into SD or DS.",
          "The gate fidelity, which also checks the phase between SS and DD, was 0.71(3), and computational-basis inputs reached their targets with fidelities of 71% to 77%. The gap between 0.87 and 0.71 shows that losing phase coherence cost more than flipping the wrong population.",
        ],
      },
      table: {
        caption: "Published figures for the first Cirac-Zoller CNOT in Innsbruck (Schmidt-Kaler et al., 2003)",
        head: ["Quantity", "Value", "What it means"],
        rows: [
          ["Ions and qubit", "Two 40Ca+ ions, S1/2 and D5/2", "Optical qubit on a metastable level"],
          ["Axial trap frequency", "1.2 MHz", "Bus mode at √3 times this value"],
          ["Bus ground-state population", "About 99%", "Needed so the bus starts empty"],
          ["Control mapping pulse", "95 μs", "Copies control qubit onto the bus"],
          ["Target CNOT", "6 pulses, 380 μs", "Phase gate between two carrier π/2 pulses"],
          ["Detection accuracy", "0.98 per qubit", "Readout error of about 2% per ion"],
          ["Gate fidelity", "0.71(3)", "Includes phase coherence of the output"],
        ],
      },
    },
    {
      heading: "From proposal to working processors",
      paras: [
        "The Innsbruck experiment used exactly the ingredients the 1995 paper called for. In Nature in 2003, F. Schmidt-Kaler, Rainer Blatt and colleagues reported a controlled-NOT between two calcium ions, using the ions’ collective motion as the bus and individual laser pulses as the controls, and they used it to entangle the two ions. A longer companion paper explained the method in detail: a blue-sideband pulse maps the control qubit onto the breathing mode, a composite sequence of four blue-sideband pulses gives the target a conditional sign change, and carrier π/2 pulses before and after turn the phase gate into a CNOT.",
        "One subtlety in that experiment shows how much engineering hides behind a three-line protocol. A single sideband pulse cannot give an exact 2π rotation for both the zero-phonon and one-phonon cases, because the sideband coupling strength depends on the phonon number, scaling with the square root of n + 1. The Innsbruck group therefore used a composite pulse built from four pulses with carefully chosen areas and phases, so that both two-level subsystems received an effective 2π rotation. Ideas from nuclear magnetic resonance, where composite pulses were developed, met ideas from quantum optics on the same ion.",
        "The early numbers were modest by later standards: fidelities in the 70% range, gate sequences lasting about half a millisecond, and two qubits. But the proposal had passed its main test. The gate worked as described, and the errors could be traced to identifiable causes such as laser addressing errors and residual motion, which the paper measured.",
        "The longer history of trapped-ion computing moved partly away from the exact Cirac-Zoller sequence. Later gate schemes act on two ions at once with bichromatic light and tolerate some motional excitation, so they do not need the bus to start in its ground state. Large processors also split ions between trap zones and shuttle them, rather than keeping everything in one long string, which addresses the crowding of vibrational modes. These developments solved problems that the 1995 paper had identified rather than overturning its central idea, which was to use shared motion as a quantum bus between atomic qubits.",
        "Zoller himself kept working with the Innsbruck ion experiments, but the questions shifted from single gates to whole algorithms and simulations, discussed in later sections. The link to industry also became direct: his CV lists him as a co-founder of Alpine Quantum Technology in 2018.",
      ],
    },
    {
      heading: "Atoms in a crystal of light: the Bose-Hubbard proposal",
      paras: [
        "In 1998 Dieter Jaksch, C. Bruder, Ignacio Cirac, Crispin Gardiner and Peter Zoller posted a short paper titled Cold bosonic atoms in optical lattices, published in Physical Review Letters later that year. It made a connection that had large consequences for physics well beyond quantum computing.",
        "An optical lattice is made by crossing laser beams so that their interference forms a standing wave. An atom whose transition is detuned from the light feels a potential that is periodic in space: a three-dimensional egg-crate of wells, spaced half a wavelength apart. Atoms cooled to nanokelvin temperatures, as in a Bose-Einstein condensate, can be loaded into this crate.",
        "The paper showed that such a system is described by the Bose-Hubbard model, a model condensed-matter theorists had studied for years. Its Hamiltonian has two competing terms. The hopping term, with strength J, lets an atom tunnel from a well to a neighbouring well and lowers the energy when atoms spread out. The on-site term, with strength U, costs energy whenever two atoms sit in the same well, because they collide. When J dominates, atoms spread across the lattice with a common phase: a superfluid. When U dominates and the number of atoms matches the number of sites, each atom is pinned to its own well and a gap of order U opens: a Mott insulator. Between the two lies a quantum phase transition at zero temperature.",
        "The crucial point in the abstract is that laser light controls the parameters. Making the lattice deeper squeezes each atom’s wavefunction, which raises U slowly, and also raises the barrier between wells, which cuts J exponentially. So the ratio U/J can be tuned across the transition simply by turning up the laser power. The paper also discussed what happens with a harmonic trap on top of the lattice, where Mott regions with different filling form shells, and with superlattices.",
        "This was a new kind of quantum simulator. Richard Feynman had suggested that quantum systems might best be simulated by other quantum systems; here was a concrete, tunable laboratory system that would realise a model of strongly correlated particles, with every parameter set by optics. The table below collects published critical values of U/J, which tell an experimenter how far to turn the dial.",
      ],
      table: {
        caption: "Published critical values of U/J for the superfluid to Mott insulator transition at one atom per site (from the Bloch, Dalibard and Zwerger review)",
        head: ["Lattice and method", "Critical U/J", "Note"],
        rows: [
          ["3D simple cubic, mean-field theory", "5.8 z = 34.8", "z = 6 nearest neighbours"],
          ["3D simple cubic, quantum Monte Carlo", "29.36", "Capogrosso-Sansone et al., 2007; about 0.1% accuracy"],
          ["1D chain, DMRG", "3.37", "Kollath et al. and Kühner et al."],
          ["3D, large filling n, mean-field", "4 n z", "Grows with the number of atoms per site"],
        ],
      },
    },
    {
      heading: "Superfluid to Mott insulator: from prediction to measurement",
      paras: [
        "The prediction did not wait long. In Nature in 2002, Markus Greiner, Olaf Mandel, Tilman Esslinger, Theodor Hänsch and Immanuel Bloch, working in Munich and Garching, reported the superfluid to Mott insulator transition in a three-dimensional optical lattice. Physics Today’s account in March 2002 describes the main observation. While the lattice was shallow, releasing the atoms and letting them fly apart produced sharp interference peaks, the signature of a common phase across the lattice. As the well depth was raised step by step from zero to 20 recoil energies, the peaks faded and vanished between two of the steps, showing that phase coherence had been lost.",
        "The experiment also measured the gap. By tilting the lattice, the team found that atoms could hop onto an already occupied neighbour only when the energy difference between neighbouring wells matched U. That resonance is the hallmark of a Mott insulator, where the cheapest excitation costs the interaction energy. Physics Today notes that the observed transition point was consistent with the Innsbruck-Victoria University prediction of Jaksch and colleagues.",
        "The review by Immanuel Bloch, Jean Dalibard and Wilhelm Zwerger puts numbers on this. It quotes observations of the transition at lattice depths of 12 to 13 recoil energies, and its own estimate for one atom per site in a simple cubic lattice is 11.89 recoil energies. The worked example below shows how such an estimate comes out of two simple formulas.",
        "Two cautions matter. First, the deep-lattice formula for J used below is accurate to about 10% only for depths above 15 recoil energies, according to the review, so an estimate near 13 recoil energies carries real uncertainty. Second, a real cloud sits in a harmonic trap, so the density varies across it; different regions cross the transition at different depths, and the experiment sees an average. Neither caution weakens the main conclusion: the model and the measurement agreed well enough that optical lattices became the standard laboratory for Hubbard physics.",
        "Over the following decades the same toolbox grew to fermionic atoms, single-site imaging and lattices with engineered geometries. The 1998 paper is usually cited as the starting point of this line, and the review credits Jaksch and colleagues with the original idea for the Mott-Hubbard transition in optical lattices.",
      ],
      worked: {
        title: "Worked example: how deep must the lattice be for the Mott transition?",
        steps: [
          "Write the lattice depth as s = V0/Er, where Er is the recoil energy. The review gives two deep-lattice formulas: J/Er = (4/√π) s^(3/4) exp(−2√s) and U/Er = √(8/π) k a s^(3/4), with k the lattice wavevector and a the scattering length.",
          "Divide them. The factor s^(3/4) cancels, and √(8/π) divided by 4/√π equals 1/√2. So U/J = (k a/√2) exp(2√s). The ratio grows exponentially with the square root of the depth.",
          "Use the typical values the review quotes: a ≈ 5 nm and lattice spacing d ≈ 0.5 μm. Since d = π/k, k a = π × 5/500 = 0.0314.",
          "Check one depth. At s = 10, 2√10 = 6.32 and exp(6.32) ≈ 558. Then U/J ≈ 0.0314 × 558/1.414 ≈ 12.4, still far below the critical value, so the gas is superfluid.",
          "Solve for the transition. Setting U/J = 29.36 gives exp(2√s) = 29.36 × 1.414/0.0314 ≈ 1,322. Taking the logarithm, 2√s ≈ 7.19, so √s ≈ 3.59 and s ≈ 12.9 recoil energies.",
          "Compare: the review quotes observed transitions at 12 to 13 recoil energies and its own estimate of 11.89. Using the mean-field value 34.8 instead gives s ≈ 13.5, so the choice of theory moves the answer by about half a recoil energy.",
          "Sensitivity: near s = 12.9, adding one recoil energy multiplies U/J by exp(2(√13.9 − √12.9)) ≈ 1.31. A modest change in laser power moves the system across the transition.",
        ],
      },
      table: {
        caption: "U/J against lattice depth from the deep-lattice formulas, with k a = 0.0314 (a ≈ 5 nm, d ≈ 0.5 μm)",
        head: ["Depth s = V0/Er", "J/Er", "U/Er", "U/J"],
        rows: [
          ["5", "0.0862", "0.168", "1.94"],
          ["8", "0.0375", "0.239", "6.36"],
          ["10", "0.0227", "0.282", "12.4"],
          ["12", "0.0143", "0.323", "22.7"],
          ["14", "0.0092", "0.363", "39.5"],
          ["16", "0.0061", "0.401", "66.2"],
          ["20", "0.0028", "0.474", "170"],
        ],
      },
    },
    {
      heading: "Rydberg atoms and the blockade gate",
      paras: [
        "Neutral atoms have one big advantage over ions: they barely interact, so thousands can sit close together without disturbing each other. That is also their big disadvantage for computing, because a two-qubit gate needs a strong interaction. In 2000, Dieter Jaksch, Ignacio Cirac, Peter Zoller, S. L. Rolston, R. Côté and Mikhail Lukin proposed a way round this in Physical Review Letters under the title Fast quantum gates for neutral atoms.",
        "The idea uses Rydberg states, in which one electron is excited to a very high orbit. Such an atom is huge, and two Rydberg atoms a few micrometres apart interact strongly through their electric dipoles. The abstract describes schemes in which this dipole-dipole interaction between atoms excited to Rydberg states provides a gate that runs much faster than the atoms’ motion in their traps, and it includes a detailed error analysis.",
        "The most influential mechanism in this line is the blockade. Shine a laser that would excite an atom to a Rydberg state. If a nearby atom is already in a Rydberg state, the interaction shifts the energy of the doubly excited state far away from the laser frequency, so the second excitation simply does not happen. One atom’s state therefore decides whether its neighbour can be excited, which is exactly the conditional logic a controlled gate needs.",
        "The blockade has a property that makes it forgiving. It does not depend on knowing the exact interaction strength, only on the interaction being much larger than the laser’s Rabi frequency. Atoms can be at slightly different distances and the gate still works, provided both are inside a blockade radius. The worked example below estimates that radius from numbers published for a modern Rydberg array.",
        "This proposal sat for years as theory while trapping and laser technology caught up. In 2017, H. Bernien and colleagues reported a programmable simulator with up to 51 rubidium atoms in optical tweezers, using the 70S1/2 Rydberg state with a quoted blockade radius of 9 μm. Neutral-atom processors built on Rydberg interactions are now one of the main hardware routes, and the 2000 paper is one of their starting points.",
      ],
      worked: {
        title: "Worked example: the blockade radius from published Rydberg-array numbers",
        steps: [
          "Two atoms in the same Rydberg S state interact through a van der Waals potential V(R) = C6/R^6. A common way to define the blockade radius R_b is the distance where V equals ħΩ, so R_b = (C6/ħΩ)^(1/6).",
          "Bernien et al. (2017) used the 70S1/2 state of rubidium-87 with an effective Rabi frequency Ω = 2π × 2 MHz and quoted R_b = 9 μm.",
          "Rearranging, C6/h = (Ω/2π) × R_b^6 = 2 MHz × 9^6 μm^6 = 2 × 531,441 ≈ 1.06 × 10^6 MHz μm^6. This is the coefficient implied by the stated convention, not a separately quoted value.",
          "Nearest neighbours in their ordered phase sat 5.74 μm apart. Since 5.74^6 ≈ 35,770, V/h ≈ 1.06 × 10^6/35,770 ≈ 29.7 MHz, about 15 times the 2 MHz drive. Neighbours block each other strongly.",
          "Next-nearest neighbours at 11.48 μm: 11.48^6 ≈ 2.29 × 10^6, so V/h ≈ 0.46 MHz, under a quarter of the drive. These pairs are only weakly blocked.",
          "The sixth root makes the radius stubborn. Halving the drive to 1 MHz raises R_b by 2^(1/6) ≈ 1.12, to about 10.1 μm; doubling it to 4 MHz lowers R_b to about 8.0 μm.",
        ],
      },
      table: {
        caption: "Interaction against distance for the implied C6/h ≈ 1.06 × 10^6 MHz μm^6 (70S1/2 rubidium, Ω = 2π × 2 MHz)",
        head: ["Distance (μm)", "V/h (MHz)", "V compared with Ω/2π = 2 MHz", "Regime"],
        rows: [
          ["3.0", "1,458", "About 730 times larger", "Deep blockade"],
          ["5.74", "29.7", "About 15 times larger", "Strong blockade"],
          ["9.0", "2.0", "Equal", "Blockade radius"],
          ["11.48", "0.46", "About 0.23 times", "Weak interaction"],
          ["17.22", "0.04", "About 0.02 times", "Effectively free"],
        ],
      },
    },
    {
      heading: "Quantum networks and repeaters built from atomic ensembles",
      paras: [
        "A quantum computer in one room is only part of the picture. Linking processors, or sending keys for quantum cryptography, means moving quantum states over long distances, and photons are the only practical carrier. The trouble is loss. A photon sent down a fibre has a fixed chance of being absorbed in each kilometre, so the probability of arrival falls exponentially with distance, and unlike a classical signal a quantum state cannot be copied and amplified along the way.",
        "The general answer is a quantum repeater. Instead of sending one photon over the whole distance, the channel is divided into shorter segments. Entanglement is created over each segment, improved if necessary, and then extended by entanglement swapping, in which a joint measurement on two particles at a middle station leaves the two outer particles entangled. The hard part is doing all this with hardware that can actually be built, and that is where Zoller and his collaborators made their best-known contribution to networking.",
        "The most cited proposal in this line is the 2001 Nature paper by Lu-Ming Duan, Mikhail Lukin, Ignacio Cirac and Peter Zoller, usually called DLCZ. Its abstract sets the problem plainly: with ordinary photonic channels the fidelity of communication falls exponentially with channel length. The proposed scheme uses laser manipulation of atomic ensembles, beam splitters and single-photon detectors of moderate efficiency, and the authors argue that its overall efficiency scales polynomially with the channel length.",
        "The trick is heralding. A weak laser pulse on a cloud of atoms occasionally scatters a photon and leaves behind a single collective excitation shared by the whole cloud. If the photons from two distant clouds are combined on a beam splitter and one detector clicks, there is no way to tell which cloud emitted, and the two clouds end up entangled. Most attempts fail, but failures are known at once and simply repeated, and the stored excitation waits in the atoms. Successful links can then be joined by converting the stored excitations back into photons and repeating the interference trick.",
        "Polynomial scaling is the key phrase. Suppose a direct transmission over a long link succeeded with probability one in a million. A repeater that only needs each short segment to succeed, retries the segments independently, and then joins them, replaces that one-in-a-million gamble with many short-range attempts whose waiting time grows far more slowly with distance. DLCZ did not solve every problem, since memories must hold their state while the other segments are still trying, but it gave experimental groups a recipe built from available components.",
      ],
    },
    {
      heading: "Quantum simulation with trapped ions and Rainer Blatt",
      paras: [
        "From around 2010 a large share of Zoller’s work moved to quantum simulation, often in close collaboration with Rainer Blatt’s and Christian Roos’s experimental groups in Innsbruck. A quantum simulator is a controllable quantum system made to imitate another one that is hard to compute. Two styles exist. An analogue simulator builds the target Hamiltonian directly, as the optical lattice does for the Bose-Hubbard model. A digital simulator breaks the time evolution into a sequence of gates, in the spirit of a quantum computer running a Trotter decomposition.",
        "In 2011 B. P. Lanyon and co-authors from the Innsbruck groups, with Zoller, Blatt and Roos among them, demonstrated a universal digital quantum simulation with trapped ions. The abstract reports sequences of up to 100 gates on 6 qubits, used to simulate the time dynamics of several spin models, including interactions that the hardware does not have natively, with quantitative bounds on the quality of the simulation.",
        "In 2016 E. A. Martinez and co-authors, again with Zoller and Blatt, reported what their abstract calls the first experimental digital quantum simulation of a lattice gauge theory. They simulated the Schwinger model, quantum electrodynamics in one space and one time dimension, on a few-qubit trapped-ion quantum computer. They watched electron-positron pairs appear from an unstable vacuum and tracked the entanglement generated. To save qubits they eliminated the gauge field, turning the problem into a spin model with long-range interactions, which trapped ions implement naturally.",
        "In 2019 Christian Kokail and colleagues, with Zoller as senior theorist, returned to the lattice Schwinger model with a different method. A classical computer and a trapped-ion analogue simulator of up to 20 qubits worked in a feedback loop to find ground states variationally. By measuring the variance of the target Hamiltonian, the team attached error bars to the energies they found, a direct answer to the question of how one can trust a quantum simulation that no classical computer can check.",
        "Throughout this work the theory group’s role was to find mappings: how to translate a gauge theory or a spin model into operations that the ions perform well, and how to measure the quantities that matter. The worked example below counts what such a mapping has to handle as the number of ions grows.",
      ],
      worked: {
        title: "Worked example: counting couplings and states in an ion-chain simulator",
        steps: [
          "In a string of n ions, every pair can in principle interact through the shared motion. The number of pairs is n(n − 1)/2.",
          "For the 6 qubits of the 2011 digital simulation: 6 × 5/2 = 15 pairs. A chain with only nearest-neighbour couplings would have 6 − 1 = 5 bonds, so all-to-all connectivity offers three times as many couplings.",
          "For 20 qubits, as in the 2019 variational experiment: 20 × 19/2 = 190 pairs, against 19 nearest-neighbour bonds.",
          "The state space grows much faster. Six qubits have 2^6 = 64 amplitudes; twenty have 2^20 = 1,048,576. A classical computer can still store a million amplitudes, which is why verification methods were tested at this scale.",
          "A counting exercise on gate budgets: if every one of the 15 pair terms of a 6-ion model had to be applied once per Trotter step as a separate gate, a budget of 100 gates would allow about 100/15 ≈ 6 steps, before counting single-qubit gates. This is an illustration of why gate counts limit digital simulation, not a description of the circuits actually used in 2011.",
        ],
      },
      table: {
        caption: "Pairs, nearest-neighbour bonds and state-space size for chains of n qubits",
        head: ["n", "All pairs n(n − 1)/2", "Nearest-neighbour bonds", "Amplitudes 2^n"],
        rows: [
          ["2", "1", "1", "4"],
          ["6", "15", "5", "64"],
          ["10", "45", "9", "1,024"],
          ["20", "190", "19", "1,048,576"],
          ["51", "1,275", "50", "About 2.25 × 10^15"],
        ],
      },
    },
    {
      heading: "What the work did not show, and where it stands",
      paras: [
        "None of the proposals in this profile, on its own, produced a useful quantum computer. The 1995 paper showed that a trapped-ion architecture could in principle run any quantum algorithm with known error sources; it did not show how to keep a long string of ions controllable, or how to bring error rates low enough for fault-tolerant error correction. The first realisation in 2003 had gate fidelities around 0.71, far from what error correction needs, and ran for about half a millisecond per gate.",
        "Scaling a single ion string runs into well-known problems. As more ions are added, the vibrational modes crowd together in frequency, the bus slows down, and individual addressing becomes harder. The response of the field, splitting ions into zones and moving them, or using gates that tolerate warmer motion, solved these problems in engineering rather than in the original theory. The dictionary entries on the QCCD architecture and on the Mølmer-Sørensen gate cover these later steps.",
        "The optical-lattice proposal, likewise, produced an analogue simulator rather than a computer. Analogue simulators answer questions about one class of models and are hard to verify once they go beyond what classical computers can check, which is why later work, including the 2019 Innsbruck paper with its variance-based error bars, put so much weight on verification. The Rydberg blockade worked as proposed, but high-fidelity gates needed better lasers and trapping than were available in 2000, and the first large arrays appeared only in the late 2010s.",
        "DLCZ promised polynomial rather than exponential scaling, but polynomial is not small. Practical repeaters need memories that hold their state for long times and efficient conversion between atoms and photons, and long-distance quantum networks remain an engineering challenge.",
        "The current state, as far as the sources opened for this profile show: trapped-ion processors are one of the leading platforms, and the IQOQI announcement of 2013 called the Cirac-Zoller concept one of the most promising approaches to a scalable quantum computer. Neutral-atom arrays with Rydberg interactions had reached 51 atoms by 2017, and Innsbruck’s variational simulator had reached 20 qubits by 2019. Zoller himself has been research director emeritus at IQOQI since October 2023 and remains active in Innsbruck.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Cirac-Zoller trapped-ion quantum computer",
      year: "1995",
      description:
        "With Ignacio Cirac, proposed a quantum computer made of cold ions in a linear trap. Laser pulses on sideband transitions copy one ion’s qubit onto the string’s shared vibration and back, so any two ions can be linked by a controlled-phase or controlled-NOT gate. The proposal named specific requirements: ground-state cooling, individual addressing and fluorescence readout. Innsbruck experimentalists carried it out with two calcium ions in 2003, and the scheme set the template for trapped-ion processors.",
    },
    {
      title: "Bose-Hubbard model for atoms in optical lattices",
      year: "1998",
      description:
        "With Dieter Jaksch, C. Bruder, Ignacio Cirac and Crispin Gardiner, showed that ultracold bosons in a lattice of laser light realise the Bose-Hubbard model, with the ratio of interaction to tunnelling set by the lattice depth. The paper predicted a superfluid to Mott insulator transition as the lattice deepens. Greiner and colleagues observed it in Munich in 2002, and optical lattices became a standard platform for analogue quantum simulation of many-body physics.",
    },
    {
      title: "Fast Rydberg gates for neutral atoms",
      year: "2000",
      description:
        "With Jaksch, Cirac, Rolston, Côté and Lukin, proposed two-qubit gates for neutral atoms that use the strong dipole-dipole interaction between atoms excited to Rydberg states. The gates run much faster than the atoms’ motion in their traps, and the paper analysed the main errors. The related blockade mechanism, in which one Rydberg excitation prevents a second nearby, became the basis of modern neutral-atom quantum processors and simulators.",
    },
    {
      title: "DLCZ quantum repeater with atomic ensembles",
      year: "2001",
      description:
        "With Lu-Ming Duan, Mikhail Lukin and Ignacio Cirac, proposed a way to distribute entanglement over long lossy channels using clouds of atoms, linear optics and single-photon detectors. Heralded collective excitations store entanglement while other segments retry, and the authors argued that the overall efficiency scales polynomially with distance rather than exponentially. The scheme was designed around components that experimental groups already had.",
    },
    {
      title: "Quantum Noise, with Crispin Gardiner",
      year: "2004",
      description:
        "Co-wrote Quantum Noise, a handbook of Markovian and non-Markovian quantum stochastic methods whose third edition Springer published in 2004. It covers master equations, quantum trajectories, input-output theory and cascaded systems, and the third edition added laser cooling, Bose-Einstein condensation, feedback and quantum information. These tools describe real qubits as open systems and underpin the error analysis that accompanied Zoller’s hardware proposals.",
    },
    {
      title: "Digital and variational simulation with trapped ions",
      year: "2011–2019",
      description:
        "Worked with Rainer Blatt’s and Christian Roos’s groups on trapped-ion quantum simulation: a universal digital simulation with up to 100 gates on 6 qubits in 2011, the first digital simulation of a lattice gauge theory, the Schwinger model, in 2016, and a self-verifying variational simulation with up to 20 qubits in 2019, which attached measured error bars to ground-state energies.",
    },
  ],
  honors: [
    { year: "1981", name: "City of Innsbruck Award for Scientific Research" },
    { year: "1983", name: "Ludwig Boltzmann Prize, Austrian Physical Society" },
    { year: "1998", name: "Wittgenstein Award, Austrian Science Fund" },
    { year: "1998", name: "Erwin Schrödinger Prize, Austrian Academy of Sciences" },
    { year: "1998", name: "Max Born Award, Optical Society (now Optica)" },
    { year: "2000", name: "Senior Humboldt Research Award" },
    { year: "2005", name: "Niels Bohr/UNESCO Gold Medal" },
    { year: "2005", name: "Max Planck Medal, German Physical Society" },
    { year: "2006", name: "Dirac Medal, ICTP Trieste" },
    { year: "2006", name: "6th International Quantum Communication Award" },
    { year: "2008", name: "BBVA Foundation Frontiers of Knowledge Award" },
    { year: "2010", name: "Benjamin Franklin Medal in Physics" },
    { year: "2011", name: "Hamburg Prize for Theoretical Physics" },
    { year: "2011", name: "Blaise Pascal Medal, European Academy of Sciences" },
    { year: "2013", name: "Wolf Prize in Physics (shared with Ignacio Cirac)" },
    { year: "2016", name: "Herbert Walther Award, German Physical Society and Optica" },
    { year: "2018", name: "Norman F. Ramsey Prize, American Physical Society" },
    { year: "2018", name: "Willis E. Lamb Award" },
    { year: "2019", name: "John Stewart Bell Prize" },
    { year: "2019", name: "Micius Quantum Prize" },
    { year: "2022", name: "Austrian Cross of Honour for Science and Art, First Class" },
  ],
  publications: [
    { title: "Quantum Computations with Cold Trapped Ions (with J. I. Cirac)", year: "1995", venue: "Physical Review Letters 74, 4091", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.74.4091" },
    { title: "Cold bosonic atoms in optical lattices (Jaksch, Bruder, Cirac, Gardiner, Zoller)", year: "1998", venue: "Physical Review Letters 81, 3108", url: "https://arxiv.org/abs/cond-mat/9805329" },
    { title: "Fast quantum gates for neutral atoms (Jaksch, Cirac, Zoller, Rolston, Côté, Lukin)", year: "2000", venue: "Physical Review Letters 85, 2208", url: "https://arxiv.org/abs/quant-ph/0004038" },
    { title: "Long-distance quantum communication with atomic ensembles and linear optics (Duan, Lukin, Cirac, Zoller)", year: "2001", venue: "Nature 414, 413", url: "https://arxiv.org/abs/quant-ph/0105105" },
    { title: "Quantum Noise, third edition (with C. W. Gardiner)", year: "2004", venue: "Springer Series in Synergetics", url: "https://link.springer.com/book/9783540223016" },
    { title: "Universal digital quantum simulation with trapped ions (Lanyon et al.)", year: "2011", venue: "Science", url: "https://arxiv.org/abs/1109.1512" },
    { title: "Real-time dynamics of lattice gauge theories with a few-qubit quantum computer (Martinez et al.)", year: "2016", venue: "Nature", url: "https://arxiv.org/abs/1605.04570" },
    { title: "Self-verifying variational quantum simulation of lattice models (Kokail et al.)", year: "2019", venue: "Nature", url: "https://arxiv.org/abs/1810.03421" },
  ],
  legacy: [
    "Zoller’s lasting influence comes from a style of proposal: start from a physical system that a laboratory can already trap and cool, find the interaction that can be switched on and off with light, and write down the pulse sequence and its error budget. The Cirac-Zoller gate, the Bose-Hubbard lattice, the Rydberg gate and the DLCZ repeater all follow this pattern, and all four became experimental programmes in several laboratories.",
    "Two of today’s main hardware routes, trapped ions and neutral atoms with Rydberg interactions, trace their basic two-qubit mechanisms to papers he co-wrote in 1995 and 2000. Later engineering, from warmer gates to segmented traps and tweezer arrays, built on those foundations rather than replacing them.",
    "The 1998 optical-lattice paper had an impact well outside quantum computing. It turned ultracold atoms into a tool for condensed-matter physics, where models that had only been studied with pencil and paper or numerical simulation could now be built and measured. Quantum simulation as a field owes much of its experimental form to that paper and to the Munich experiment that followed.",
    "His later work with the Innsbruck experiments pushed quantum simulation toward questions from particle physics, such as real-time dynamics of gauge theories, and toward the practical question of verification. Attaching measured error bars to a quantum simulation, as in the 2019 Schwinger-model experiment, is the kind of step that decides whether such machines can produce trusted scientific results.",
  ],
  misconceptions: [
    {
      myth: "Cirac and Zoller built the first trapped-ion quantum computer.",
      fact: "Both are theorists. Their 1995 paper proposed the architecture and gate. Experimental groups built the devices; for example, Rainer Blatt’s group in Innsbruck reported the first Cirac-Zoller CNOT between two calcium ions in Nature in 2003.",
    },
    {
      myth: "Today’s trapped-ion machines all run the exact Cirac-Zoller pulse sequence.",
      fact: "The 1995 idea of using shared motion as a bus survives, but many later systems use gates that act on two ions at once and tolerate some motional excitation, and they split ions across trap zones. These refinements address the slowness and cooling demands that the original sequence carried.",
    },
    {
      myth: "The 1998 lattice paper was about building a quantum computer.",
      fact: "It was about simulation. Jaksch, Zoller and co-authors showed that atoms in an optical lattice realise the Bose-Hubbard model and predicted a superfluid to Mott insulator transition. That made cold atoms an analogue quantum simulator for many-body physics, a different goal from running general algorithms.",
    },
    {
      myth: "A quantum repeater copies and amplifies quantum signals the way a telecom repeater does.",
      fact: "Quantum states cannot be copied. The repeaters Zoller co-proposed instead create entanglement over short segments, keep trying until each succeeds, and join the segments by entanglement swapping, which turns exponential loss into polynomial scaling of the overall rate.",
    },
  ],
  faq: [
    {
      q: "What is Peter Zoller best known for?",
      a: "He is best known for the 1995 proposal, with Ignacio Cirac, of a quantum computer built from cold ions in a linear trap, in which the ions’ shared vibration acts as a bus for two-qubit gates. He is equally known in physics for the 1998 paper with Dieter Jaksch and colleagues showing that cold atoms in optical lattices realise the Bose-Hubbard model, which launched cold-atom quantum simulation. He shared the 2013 Wolf Prize in Physics with Cirac.",
    },
    {
      q: "Is Peter Zoller an experimental or a theoretical physicist?",
      a: "He is a theorist. His doctorate in 1977 was in theoretical physics at Innsbruck, and he held chairs in theoretical physics at the University of Colorado and the University of Innsbruck. His work is unusually close to experiment, however: most of his proposals specify atoms, laser transitions, pulse sequences and error estimates, and many were carried out by experimental groups in Innsbruck, Munich, Boulder and elsewhere.",
    },
    {
      q: "How does the Cirac-Zoller gate work in simple terms?",
      a: "Ions in a trap repel each other, so they vibrate together. A laser pulse tuned to a sideband copies the control ion’s qubit into that shared vibration: one phonon or none. A second pulse sequence on the target ion changes its sign only if a phonon is present. A final pulse moves the information back to the control ion and empties the vibration. The result is a controlled-phase gate, which carrier rotations turn into a CNOT.",
    },
    {
      q: "When was the Cirac-Zoller gate first demonstrated?",
      a: "The Innsbruck group of Rainer Blatt reported a Cirac-Zoller controlled-NOT between two calcium ions in Nature in 2003, with Ferdinand Schmidt-Kaler as first author. Their detailed write-up reports a gate fidelity of 0.71(3), truth-table fidelities of 71% to 77% and a sequence lasting about half a millisecond. The experiment used the breathing mode of the two-ion string as the bus and composite pulses to make the conditional phase.",
    },
    {
      q: "What is the Bose-Hubbard model and why did Zoller’s paper matter?",
      a: "It is a model of bosons hopping between lattice sites with tunnelling strength J and paying an energy U when two share a site. Weak U gives a superfluid; strong U at integer filling gives a Mott insulator. The 1998 paper showed that atoms in a laser lattice obey this model and that the lattice depth tunes U/J. That turned a theorists’ model into a laboratory system, and the predicted transition was observed in 2002.",
    },
    {
      q: "What is a Rydberg blockade and what did Zoller contribute?",
      a: "A Rydberg atom has one electron in a very high orbit, so it interacts strongly with nearby Rydberg atoms. That interaction shifts the energy of a second excitation so far that a laser cannot produce it, so one excited atom blocks its neighbours. The 2000 paper by Jaksch, Cirac, Zoller and co-authors proposed fast two-qubit gates for neutral atoms based on this strong interaction. It is a foundation of neutral-atom quantum computing.",
    },
    {
      q: "What was the DLCZ protocol?",
      a: "DLCZ, named after Duan, Lukin, Cirac and Zoller, is a 2001 proposal for long-distance quantum communication using clouds of atoms, beam splitters and single-photon detectors. A detected photon heralds a stored collective excitation, which entangles distant atomic clouds. Segments are retried until they succeed and then joined. The authors argued that efficiency scales polynomially with distance, avoiding the exponential decay of direct photon transmission.",
    },
    {
      q: "What prizes has Peter Zoller received?",
      a: "His CV lists, among others, the Wittgenstein Award, the Schrödinger Prize and the Max Born Award in 1998, the Max Planck Medal and the Niels Bohr/UNESCO Gold Medal in 2005, the Dirac Medal of ICTP in 2006, the Wolf Prize in Physics in 2013 with Ignacio Cirac, the APS Norman F. Ramsey Prize in 2018 and the John Stewart Bell Prize and Micius Quantum Prize in 2019. A University of Innsbruck biography adds the Benjamin Franklin Medal in Physics in 2010.",
    },
    {
      q: "What is IQOQI and what was Zoller’s role there?",
      a: "IQOQI is the Institute for Quantum Optics and Quantum Information of the Austrian Academy of Sciences. Zoller became a research director at its Innsbruck institute in 2003, served as managing director in 2009–2012 and 2017–2019, and has been research director emeritus since October 2023. His theory work there has been closely tied to Innsbruck’s experimental groups, as the joint trapped-ion simulation papers of 2011, 2016 and 2019 show.",
    },
    {
      q: "Did Peter Zoller work in industry?",
      a: "His CV lists him as a co-founder of Alpine Quantum Technology, AQT, in 2018, and it also lists patents granted in 2009 and 2020. His main career has been academic, at the University of Innsbruck, the University of Colorado and IQOQI. This profile makes no claims about the company’s products or performance beyond what his CV states.",
    },
  ],
  related: [
    { label: "Trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
    { label: "Paul trap", href: "/dictionary/paul-trap" },
    { label: "Rydberg blockade", href: "/dictionary/rydberg-blockade" },
    { label: "Hubbard model", href: "/dictionary/hubbard-model" },
    { label: "Quantum simulator", href: "/dictionary/quantum-simulator" },
    { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Lindblad master equation", href: "/dictionary/lindblad-master-equation" },
    { label: "Lattice gauge theory simulation", href: "/dictionary/lattice-gauge-theory-simulation" },
    { label: "Trapped-ion lab", href: "/trapped-ion-lab" },
    { label: "Neutral-atom lab", href: "/neutral-atom-lab" },
  ],
  relatedPeople: ["ignacio-cirac", "david-wineland", "richard-feynman", "peter-shor", "seth-lloyd"],
  reviewed: "December 2026",
  sources: [
    { title: "Peter Zoller, curriculum vitae (IQOQI, October 2024)", url: "https://resource.iqoqi.at/staff_db/20241001_PZ_Curriculum-Vitae.pdf", note: "Birth date, schooling, PhD (February 1977, adviser F. Ehlotzky), positions in Innsbruck, Boulder and IQOQI with dates, emeritus dates, honours, memberships, books, editorial roles, AQT co-founding in 2018." },
    { title: "Peter Zoller, University of Innsbruck biography (2012 press archive)", url: "https://uibk.ac.at/archive/public-relations/presse/archiv/2012/091801/zoller_peter.pdf", note: "Birthplace Innsbruck and birth date, return to Innsbruck at the end of 1994, IQOQI directorship from 2003, Benjamin Franklin Medal 2010, description of laser-atom and quantum simulator research." },
    { title: "IQOQI: Peter Zoller awarded Wolf Prize 2013", url: "https://iqoqi.at/en/current/news/50-archive/34-year-2013/314-peter-zoller-awarded-wolf-prize", note: "Announcement date 3 January 2013, sharing with Ignacio Cirac, Cirac’s Innsbruck professorship 1996–2001, citation and h-index figures, description of the ion-trap concept." },
    { title: "Cirac and Zoller, Quantum Computations with Cold Trapped Ions (Phys. Rev. Lett. abstract)", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.74.4091", note: "Received 30 November 1994, published 15 May 1995, Innsbruck affiliation, abstract claims on collective motion, decoherence and readout." },
    { title: "Jaksch et al., Cold bosonic atoms in optical lattices (arXiv abstract)", url: "https://arxiv.org/abs/cond-mat/9805329", note: "Authors, May 1998 submission, Bose-Hubbard description, laser control of parameters, superfluid to Mott insulator transition, harmonic trap and superlattice examples." },
    { title: "Jaksch et al., Fast quantum gates for neutral atoms (arXiv abstract)", url: "https://arxiv.org/abs/quant-ph/0004038", note: "Authors, April 2000 submission, dipole-dipole interaction between Rydberg-excited atoms, gates faster than trap motion, error analysis, PRL 85, 2208 reference." },
    { title: "Duan, Lukin, Cirac and Zoller, Long-distance quantum communication with atomic ensembles and linear optics (arXiv abstract)", url: "https://arxiv.org/abs/quant-ph/0105105", note: "Nature 414, 413 (2001) reference, exponential loss of direct channels, atomic ensembles with linear optics, polynomial scaling claim." },
    { title: "Gardiner and Zoller, Quantum Noise, third edition (Springer)", url: "https://link.springer.com/book/9783540223016", note: "Third edition 2004 in the Springer Series in Synergetics, about 450 pages, list of topics and the material added in the third edition." },
    { title: "Lanyon et al., Universal digital quantum simulation with trapped ions (arXiv abstract)", url: "https://arxiv.org/abs/1109.1512", note: "Author list including Zoller, Blatt and Roos; up to 100 gates on 6 qubits; simulation of several spin models with quality bounds." },
    { title: "Martinez et al., Real-time dynamics of lattice gauge theories with a few-qubit quantum computer (arXiv abstract)", url: "https://arxiv.org/abs/1605.04570", note: "Author list, first digital simulation of a lattice gauge theory, Schwinger model, pair creation and the elimination of gauge fields into long-range spin interactions." },
    { title: "Kokail et al., Self-verifying variational quantum simulation (arXiv abstract)", url: "https://arxiv.org/abs/1810.03421", note: "Author list with Zoller, trapped-ion simulator with up to 20 qubits, lattice Schwinger model ground states, variance-based error bars." },
    { title: "Physics Today, From superfluid to insulator: Bose-Einstein condensate undergoes a quantum phase transition (March 2002)", url: "https://physicstoday.aip.org/news/from-superfluid-to-insulator-bose-einstein-condensate-undergoes-a-quantum-phase-transition", note: "Greiner et al. Nature 415, 39 (2002), Munich and Garching team, well depth raised from 0 to 20 recoil energies, gap measured by tilting, agreement with the Jaksch et al. prediction." },
    { title: "Bloch, Dalibard and Zwerger, Many-body physics with ultracold gases (arXiv)", url: "https://arxiv.org/pdf/0704.3011", note: "Deep-lattice formulas for J and U, typical a ≈ 5 nm and d ≈ 0.5 μm, critical U/J values (mean-field 5.8z, QMC 29.36, 1D 3.37), observed transition at 12 to 13 recoil energies and estimate 11.89." },
    { title: "Schmidt-Kaler et al., How to realize a universal quantum gate with trapped ions (arXiv, ar5iv HTML)", url: "https://ar5iv.arxiv.org/html/quant-ph/0312162", note: "40Ca+ qubit levels, trap frequencies, breathing-mode bus, composite phase gate, pulse durations, detection accuracy 0.98, gate fidelity 0.71(3), output populations." },
    { title: "Bernien et al., Probing many-body dynamics on a 51-atom quantum simulator (arXiv)", url: "https://arxiv.org/pdf/1707.04344", note: "Up to 51 rubidium atoms, 70S1/2 Rydberg state, effective Rabi frequency 2π × 2 MHz, blockade radius 9 μm, lattice spacing 5.74 μm." },
  ],
};
