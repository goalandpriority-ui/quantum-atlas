import type { Person } from "../people";

export const person: Person = {
  slug: "antoine-browaeys",
  name: "Antoine Browaeys",
  nationality: "Not stated in the sources we opened (studied and works in France, with a postdoc at NIST in the United States)",
  field: "Experimental atomic physics, quantum optics and quantum many-body physics",
  affiliations: [
    "CNRS, research director at the Laboratoire Charles Fabry",
    "Institut d'Optique Graduate School",
    "Université Paris-Saclay",
    "National Institute of Standards and Technology, USA (postdoc)",
    "Pasqal (co-founder, March 2019)",
  ],
  era: "experiments",
  shortBio:
    "CNRS physicist at the Institut d'Optique who turned single atoms in optical tweezers into programmable Rydberg arrays for quantum simulation, and co-founded Pasqal.",
  whyTheyMatter:
    "Neutral atoms held by focused laser beams are one of the main hardware routes to large quantum processors, and Browaeys's group near Paris built much of that route step by step. In 2008 and 2009 his team, with Philippe Grangier, showed that two single atoms 4 micrometres apart block each other's excitation to a Rydberg state, and then used that effect to entangle them. In 2016 they assembled defect-free arrays of up to 50 atoms one atom at a time, and by late 2020 they ran a 196-atom simulator of two-dimensional magnets. Optica and the German Physical Society cite exactly this line of work for his 2026 Herbert Walther Award. The same techniques became the basis of Pasqal, the company he co-founded in 2019.",
  life: [
    { year: "1997", event: "Begins a PhD at the Laboratoire Charles Fabry of the Institut d'Optique under Alain Aspect, on laser cooling of metastable helium aimed at Bose-Einstein condensation." },
    { year: "c. 2000", event: "Moves to the United States, where he works on Bose-Einstein condensates as a postdoctoral researcher at the National Institute of Standards and Technology (NIST)." },
    { year: "2008", event: "With Philippe Grangier and colleagues, posts the first observation of Rydberg blockade between two individual atoms held 4 μm apart (arXiv, 16 October 2008)." },
    { year: "2009", event: "The blockade paper appears in Nature Physics 5. In August the team posts the entanglement of two rubidium-87 atoms using the blockade." },
    { year: "2010", event: "The entanglement result is published in Physical Review Letters 104, 010502: 61% of atom pairs survive and the survivors reach a fidelity of 0.75." },
    { year: "2015", event: "With Thierry Lahaye and co-workers, posts a study of quantum Ising dynamics with up to 30 Rydberg atoms in one- and two-dimensional trap arrays." },
    { year: "2016", event: "The group posts its atom-by-atom assembler, building defect-free two-dimensional arrays of up to 50 single atoms in user-chosen shapes (arXiv, 11 July 2016)." },
    { year: "2019", event: "Co-founds Pasqal in March 2019, a company that builds neutral-atom quantum processors." },
    { year: "2020", event: "Publishes a review with Thierry Lahaye in Nature Physics 16 and receives an ERC Advanced Grant for the five-year project ATARAXIA. In December the team posts its 196-atom antiferromagnet simulation." },
    { year: "2021", event: "Receives the CNRS Silver Medal and the Alfred Verdaguer Prize of the Fondation de l'Institut de France. The 196-atom study is published." },
    { year: "2022", event: "A Université Paris-Saclay profile (25 February) reports that his team has made more than 200 atoms interact. In July the team posts a two-dimensional dipolar XY magnet experiment." },
    { year: "2023", event: "Elected to the French Académie des sciences, physics section, in the elections announced on 12 December 2023." },
    { year: "2025", event: "On 3 December Optica and the Deutsche Physikalische Gesellschaft name him the recipient of the 2026 Herbert Walther Award." },
    { year: "2026", event: "Holds the Herbert Walther Award, cited for single-atom tweezer arrays as a platform for quantum simulation and as a candidate for scalable quantum computation." },
  ],
  story: [
    {
      heading: "Training at ENS Cachan and a PhD with Alain Aspect",
      paras: [
        "A profile published by Université Paris-Saclay on 25 February 2022 gives the outline of his early path. He graduated from the École normale supérieure de Cachan, now ENS Paris-Saclay, and passed the agrégation, the competitive French qualification for teaching. He then did his military service as a contingent scientist at the Institut d'Optique Graduate School. In 1997 he began a PhD at the Laboratoire Charles Fabry, the research laboratory of the Institut d'Optique, under the supervision of Alain Aspect.",
        "The thesis project was a laser cooling experiment on metastable helium. The aim, according to the Paris-Saclay profile, was to find out whether that gas could be brought to Bose-Einstein condensation, the state in which a large fraction of the atoms occupy the same quantum state and behave as one matter wave. Metastable helium is helium excited into a long-lived, energetic state, which makes single atoms easy to detect but collisions costly.",
        "None of this was quantum computing yet. In the Paris-Saclay article Browaeys explains laser cooling with a ball analogy, starting with the words “If you ran towards me and I threw a ball at you at high speed, you would move backwards and your speed would be reduced.” Each absorbed photon is such a ball, and many of them slow an atom moving at several hundred metres per second.",
        "The sources we opened do not give his date or place of birth and do not state his nationality, so this profile leaves those fields out.",
      ],
    },
    {
      heading: "NIST, CNRS and the move to single atoms",
      paras: [
        "Around 2000, the Paris-Saclay profile says, he went to the United States and deepened his knowledge of Bose-Einstein condensates. The Optica release for his 2026 award states that this postdoctoral work was at the National Institute of Standards and Technology (NIST). When he returned to France he was recruited by the CNRS, the national research agency, and rejoined the Institut d'Optique, this time in the team of Philippe Grangier, whom the profile describes as a pioneer of quantum optics in France.",
        "That move changed the scale of his experiments. Grangier's group had already shown that a single atom can be held in a tightly focused laser beam. Thierry Lahaye, a long-time colleague at the same laboratory, dates this to a 2001 experiment by Schlosser and co-workers in Grangier's group, and pairs it with a 2000 theory proposal by Jaksch and co-workers from the groups of Peter Zoller and Mikhail Lukin on Rydberg quantum gates. In Lahaye's account, these two papers are where the neutral-atom array platform began.",
        "The Paris-Saclay profile describes the change in plain terms: from handling cold atoms in bulk, as a gas of millions, to trapping and controlling individual atoms with an optical tweezer. A single trapped atom is a natural qubit: two internal levels store 0 and 1, and every atom of an isotope is identical. What a lone atom lacks is a way to talk to its neighbours.",
        "The answer the group pursued, and the one that defines Browaeys's later work, was to excite the atoms to Rydberg states, where interactions become enormous. Today he is a CNRS research director at the Laboratoire Charles Fabry, part of Université Paris-Saclay, the Institut d'Optique and the CNRS, and the laboratory lists him in its Quantum Optics group, Atoms team.",
      ],
    },
    {
      heading: "How a laser beam holds exactly one atom",
      paras: [
        "An optical tweezer is a laser beam focused to a spot about a micrometre wide. The laser is tuned to a wavelength the atom does not absorb strongly; in the setup Lahaye sketches for rubidium, the trapping light is at 850 nm while the atoms emit fluorescence at 780 nm. The light's oscillating electric field polarises the atom slightly, and because the laser frequency sits below the atomic resonance, the polarised atom is pulled towards the brightest point. The focus becomes a tiny potential well, deep enough to hold an atom that has already been laser cooled.",
        "The striking feature is that a sufficiently small tweezer never holds two atoms for long. When two atoms find themselves in the same microscopic trap while the cooling light is on, light-assisted collisions eject both of them. The result, as Lahaye summarises it, is that each tweezer ends up either empty or holding exactly one atom, each with probability close to one half. An imaging lens (numerical aperture 0.5 in his figure) collects the fluorescence and a camera shows which traps are occupied.",
        "One half is fine for a single trap and terrible for an array. A register of many traps is almost never completely filled, and each run starts from a different random pattern of atoms and holes. For quantum simulation, where the geometry defines the problem, that randomness is a serious obstacle, as the worked example shows.",
      ],
      worked: {
        title: "Why random loading cannot fill a large array",
        steps: [
          "Assume each tweezer is filled independently with probability p = 0.5, the value Lahaye gives for single-atom loading.",
          "For one trap the chance of being filled is 0.5. For two traps, both filled: 0.5 × 0.5 = 0.25.",
          "For N traps all filled, the probability is 0.5 to the power N. For N = 10 that is 1/1024, about 0.1%.",
          "For N = 50, the size of the 2016 arrays, it is 0.5^50 ≈ 8.9 × 10^-16. At one attempt per second you would wait far longer than the age of the universe for a single perfect array.",
          "Conclusion: random loading alone caps useful defect-free arrays at a handful of atoms. Some active step that moves atoms from filled traps into empty ones is needed.",
        ],
      },
    },
    {
      heading: "Rydberg atoms: making neutral atoms talk",
      paras: [
        "A Rydberg atom is an atom with one electron promoted to a state of very high principal quantum number n. Lahaye's survey gives the working range in these experiments as n between 50 and 100. The electron's orbit grows roughly as n squared, so at these values the atom is more than a micrometre across, thousands of times larger than in its ground state. Such states are fragile but not short-lived on experimental timescales: their lifetime is a few hundred microseconds.",
        "Two Rydberg atoms interact through a van der Waals force whose energy falls as C6 divided by the sixth power of the distance R. The coefficient C6 grows extremely fast with n, roughly as n to the eleventh power according to the same article. That is the key fact. Two ground-state rubidium atoms 5 micrometres apart interact so weakly that it hardly matters; two Rydberg atoms at the same distance can have an interaction energy, expressed as a frequency, of many megahertz, larger than the strength of the laser that excites them.",
        "In practice the atoms are taken from a ground state to the Rydberg state with lasers; Lahaye's figure shows a two-photon scheme with beams at 421 nm and 1013 nm. The laser drives Rabi oscillations, a periodic swapping of population between ground and Rydberg states, at rates of order one megahertz. Each atom can then be treated as a two-level system: ground state and Rydberg state. That two-level picture, plus a strong distance-dependent interaction, is the entire toolkit behind gates and simulators built from Rydberg arrays.",
        "Because C6 scales so steeply with n, choosing the Rydberg level tunes the interaction strength, as the table shows.",
      ],
      table: {
        caption: "Relative van der Waals strength at fixed distance from the scaling C6 ∝ n^11 (computed here, normalised to n = 50)",
        head: ["Principal quantum number n", "C6 relative to n = 50", "Blockade radius relative to n = 50"],
        rows: [
          ["50", "1", "1.00"],
          ["60", "7.4", "1.40"],
          ["70", "40.5", "1.85"],
          ["80", "176", "2.37"],
          ["100", "2,048", "3.56"],
        ],
      },
    },
    {
      heading: "The 2009 blockade: two atoms, one excitation",
      paras: [
        "On 16 October 2008 A. Gaëtan, Y. Miroshnychenko, T. Wilk, A. Chotia, M. Viteau, D. Comparat, P. Pillet, A. Browaeys and P. Grangier posted the paper Observation of collective excitation of two individual atoms in the Rydberg blockade regime. It appeared in Nature Physics, volume 5, in 2009. The abstract reports Rydberg blockade between two single atoms held 4 μm apart, and a collective two-atom effect that enhances the excitation and is linked to an entangled state.",
        "Blockade works like this. Shine a laser on two atoms that are close together. Exciting one of them to the Rydberg state is easy: the laser is on resonance. Exciting the second as well would require extra energy equal to the interaction between the two Rydberg atoms. If that interaction is much larger than the laser's strength, the doubly excited state is pushed out of resonance and never gets populated. The pair can hold at most one Rydberg excitation. The distance below which this happens is called the blockade radius.",
        "The collective effect is the subtle part. When the pair is blockaded, the laser does not excite atom 1 or atom 2. It excites a superposition in which the single excitation is shared: (|rg⟩ + |gr⟩)/√2, with g the ground and r the Rydberg state. That shared state couples to the laser √2 times more strongly than a single atom, so the population oscillates √2 times faster. Seeing that faster oscillation is a direct signature that the two atoms are acting together in an entangled state, not just switching each other off.",
        "Lahaye's article notes that blockade between two atoms was demonstrated in 2009 both at the Institut d'Optique and at the University of Wisconsin. The Paris version used two separately controlled tweezers, the arrangement later scaled up to arrays.",
      ],
      worked: {
        title: "Estimating a blockade radius and the √2 speed-up",
        steps: [
          "Blockade holds when the interaction C6/R^6 is larger than the laser coupling ħΩ. The crossover distance is R_b = (C6/ħΩ)^(1/6).",
          "Take an illustrative coefficient C6/h = 100 GHz·μm^6 (a round number for teaching, not a measured value for any particular state) and a Rabi frequency Ω/2π = 1 MHz, the order of magnitude Lahaye quotes.",
          "Then R_b = (100 × 10^9 / 1 × 10^6)^(1/6) μm = (10^5)^(1/6) μm ≈ 6.8 μm.",
          "At the 4 μm spacing of the 2009 experiment the interaction would be 100 GHz / 4^6 = 100,000 MHz / 4,096 ≈ 24 MHz, about 24 times the laser coupling: deep in the blockade regime.",
          "Doubling the laser strength to 2 MHz shrinks R_b only to about 6.1 μm, because of the sixth root. The blockade radius is a forgiving quantity.",
          "In the blockaded pair the collective Rabi frequency is √2 × Ω ≈ 1.41 MHz, so a full oscillation that takes 1 μs for one atom takes about 0.71 μs for the pair. For N blockaded atoms the factor becomes √N.",
        ],
      },
    },
    {
      heading: "Entangling two atoms in 2010, and what the numbers meant",
      paras: [
        "The next step was to turn blockade into entanglement of qubit states that live in the ground state, where they can be stored. T. Wilk, A. Gaëtan, C. Evellin, J. Wolters, Y. Miroshnychenko, P. Grangier and A. Browaeys posted Entanglement of two individual neutral atoms using Rydberg blockade on 4 August 2009, and it was published in Physical Review Letters 104, 010502, in 2010.",
        "According to the abstract, they used two rubidium-87 atoms in tweezers 4 μm apart, with qubit levels in two hyperfine ground states, labelled |F=1, M=1⟩ and |F=2, M=2⟩. Pulsed two-photon excitation, combined with the blockade, created the entangled state in about 200 ns. They verified the entanglement by rotating both atoms' internal states with global Raman laser pulses and watching how the measured correlations changed. Of the initial atom pairs, 61% survived the sequence, and the surviving pairs were in the target entangled state with a fidelity of 0.75.",
        "Those two numbers should be read together. A fidelity of 0.75 is well above 0.5, the threshold above which a two-qubit state must be entangled if the target is a maximally entangled state. So the entanglement was real. But it applied to the pairs that remained, and nearly four in ten pairs were lost. Atom loss is a distinctive error for neutral atoms: an atom left in a Rydberg state, or heated out of its trap, simply disappears from the register.",
        "This experiment also did not perform a full controlled gate on arbitrary input states. Lahaye's article credits the first two-qubit CNOT gate with neutral atoms, in 2010, to Saffman's group at Wisconsin, with fidelity 0.58. Both results were steps on a long road; by 2023, the same article notes, the Harvard group reported parallel two-qubit gates with fidelity 0.995.",
      ],
      worked: {
        title: "Reading a fidelity of 0.75 with 61% survival",
        steps: [
          "For a target maximally entangled two-qubit state, any unentangled state has fidelity at most 0.5 with it. A measured 0.75 therefore certifies entanglement among the surviving pairs.",
          "Fraction of all starting pairs that end up as surviving pairs in the target state, if we simply multiply: 0.61 × 0.75 ≈ 0.46.",
          "Time budget: the Rydberg lifetime is a few hundred microseconds. Take 300 μs as an example. The chance of spontaneous decay during a 200 ns excitation is about 200 ns / 300 μs ≈ 6.7 × 10^-4, under 0.1%.",
          "Conclusion: decay of the Rydberg state during the pulse was not the main limitation. The losses and imperfect fidelity came mainly from other technical sources, which the abstract does not itemise.",
        ],
      },
    },
    {
      heading: "From pairs to arrays: Ising dynamics with 30 atoms",
      paras: [
        "Once two atoms could be controlled, the group turned to many. On 15 September 2015 Henning Labuhn, Daniel Barredo, Sylvain Ravets, Sylvain de Léséleuc, Tommaso Macrì, Thierry Lahaye and Antoine Browaeys posted Realizing quantum Ising models in tunable two-dimensional arrays of single Rydberg atoms. The final version is dated 25 July 2016 (DOI 10.1038/nature18274).",
        "The abstract describes arrays of optical microtraps in arbitrary two-dimensional geometries with filling fractions between 60% and 100% and with the initial pattern of atoms known exactly. The atoms were excited to Rydberg D states, whose interactions are strong but anisotropic: they depend on the angle between the line joining two atoms and the quantisation axis. With up to 30 atoms the group studied the dynamics of an Ising-like system of spin-1/2 particles in a transverse field, in one and two dimensions, over a range of interaction strengths.",
        "For geometries where anisotropy mattered little, the measured dynamics agreed well with numerical simulations of the ideal spin model. Where anisotropy was strong, the extra internal levels of the D states visibly changed the result. That negative finding is useful in itself. It shows where the simple two-level picture fails, which matters when choosing which Rydberg state to use for a given simulation.",
        "The idea of mapping atoms onto spins is worth spelling out, because it underlies everything that followed. Call the ground state spin down and the Rydberg state spin up. The laser's coupling acts like a magnetic field pointing sideways (the transverse field), and the laser detuning acts like a field along the vertical axis. The van der Waals interaction adds an energy cost whenever two nearby spins both point up. That is the transverse-field Ising model, one of the standard models of quantum magnetism. Changing the geometry of the tweezers changes the lattice, and changing laser settings changes the fields.",
      ],
    },
    {
      heading: "The atom-by-atom assembler of 2016",
      paras: [
        "Partial filling remained a limitation. On 11 July 2016 Daniel Barredo, Sylvain de Léséleuc, Vincent Lienhard, Thierry Lahaye and Antoine Browaeys posted An atom-by-atom assembler of defect-free arbitrary 2D atomic arrays, published in Science (DOI 10.1126/science.aah3778). The abstract reports fully loaded two-dimensional arrays of up to 50 microtraps, each holding one atom, in arbitrary shapes.",
        "The method starts from a larger matrix of traps that is about half filled after random loading. A camera takes a picture, a real-time control system works out which atoms should go where, and a second, movable optical tweezer picks atoms up from surplus sites and drops them into empty sites of the target pattern. The abstract stresses that the moves are rapid. Speed matters because trapped atoms are lost after a finite time, so a slow rearrangement would lose atoms while placing others.",
        "Lahaye's article describes the recipe as loading 2N tweezers to obtain N atoms, and credits the 2016 demonstrations of reordering to two teams: the Paris group and Mikhail Lukin's group at Harvard. The Paris assembler worked in two dimensions with user-defined shapes. Together the two demonstrations removed the main obstacle to scaling, and the technique is now standard in the field.",
      ],
      worked: {
        title: "How many extra traps does rearrangement need?",
        steps: [
          "Goal: 50 atoms in a chosen pattern. Each trap loads with probability 0.5.",
          "With exactly 100 traps, the number of loaded atoms follows a binomial distribution with mean 50. The probability of getting at least 50 atoms is about 0.54 (computed by summing the binomial terms from 50 to 100).",
          "So with 2N traps, roughly every second attempt has enough atoms to fill all N target sites, provided the moves themselves do not lose atoms.",
          "With 120 traps the probability of at least 50 loaded atoms rises to about 0.97, at the cost of 20% more laser power and space.",
          "Compare the random-loading example earlier: 8.9 × 10^-16 for 50 out of 50. Rearrangement turns an impossible wait into a coin flip or better.",
        ],
      },
    },
    {
      heading: "Counting states: why a few hundred atoms is hard for computers",
      paras: [
        "The Paris-Saclay profile quotes Browaeys saying, “Each time an atom is added, it doubles the computing capacity.” The precise statement behind this is about the size of the state space. N two-level atoms have 2^N basis configurations, and a general quantum state assigns a complex amplitude to each one. Adding one atom doubles the number of amplitudes a classical computer would need to store to describe the state exactly.",
        "Lahaye gives a concrete case. In a 36-atom square array driven slowly from a disordered state into the antiferromagnetic (Néel) state, where Rydberg excitations sit on alternating sites like a chessboard, the two Néel patterns turn out to be the most probable measurement outcomes among 2^36 possible configurations. That is about 69 billion configurations, and the experiment finds the right two most often.",
        "The doubling does not mean that a quantum device is 2^N times more powerful at every task. Most of those amplitudes are not directly accessible: each run of the experiment gives one snapshot of N measured spins, and the device must be run many times to estimate averages. Many states also have structure that classical methods can exploit. The real claim is narrower. For certain dynamics and certain strongly correlated states, no known classical method keeps up as N grows, and an analogue quantum simulator might.",
      ],
      table: {
        caption: "Basis configurations for N two-level atoms and memory for an exact state vector at 16 bytes per complex amplitude (computed here)",
        head: ["Atoms N", "Configurations 2^N", "Exact state-vector memory"],
        rows: [
          ["2", "4", "64 bytes"],
          ["30", "about 1.1 × 10^9", "about 17 GB"],
          ["36", "about 6.9 × 10^10", "about 1.1 TB"],
          ["50", "about 1.1 × 10^15", "about 18 PB"],
          ["196", "about 1.0 × 10^59", "far beyond any computer"],
        ],
      },
      worked: {
        title: "Turning “each atom doubles” into numbers",
        steps: [
          "Configurations for N atoms: 2^N. Taking logarithms, log10(2^N) = N × 0.301.",
          "For N = 36: 36 × 0.301 ≈ 10.8, so 2^36 ≈ 6.9 × 10^10.",
          "Exact storage at 16 bytes per amplitude (two 8-byte numbers): 6.9 × 10^10 × 16 ≈ 1.1 × 10^12 bytes, about 1.1 terabytes. A large workstation cannot hold it; a supercomputer can.",
          "For N = 50: 2^50 × 16 bytes ≈ 1.8 × 10^16 bytes, about 18 petabytes, near the limit of the largest machines.",
          "For N = 196: 196 × 0.301 ≈ 59, so about 10^59 amplitudes, more than the number of atoms in the Earth by many orders of magnitude.",
          "This is why the 196-atom experiment described next could be checked against numerical calculations only up to about 100 atoms.",
        ],
      },
    },
    {
      heading: "Hundreds of atoms: simulating two-dimensional antiferromagnets",
      paras: [
        "On 22 December 2020 Pascal Scholl, Michael Schuler, Hannah J. Williams, Alexander A. Eberharter, Daniel Barredo, Kai-Niklas Schymik, Vincent Lienhard, Louis-Paul Henry, Thomas C. Lang, Thierry Lahaye, Andreas M. Läuchli and Antoine Browaeys posted Programmable quantum simulation of 2D antiferromagnets with hundreds of Rydberg atoms. Lahaye's article lists it as a 2021 study; its DOI is 10.1038/s41586-021-03585-1.",
        "The abstract names two problems for every quantum simulator: scaling up while keeping control, and verifying the output. Using tweezer arrays with Rydberg interactions, the team implemented the two-dimensional antiferromagnetic transverse-field Ising model with up to 196 atoms. They probed antiferromagnetic order by sweeping the Hamiltonian's parameters over time, on square and triangular arrays of various sizes, and found good agreement with numerical calculations up to about 100 particles, the largest size that was computationally feasible.",
        "The triangular lattice matters because it is frustrated: if two corners of a triangle are opposite, the third cannot be opposite to both. Frustrated magnets have many competing low-energy states and are hard to treat numerically.",
        "This illustrates the verification problem. Up to about 100 atoms, comparison with advanced numerics builds confidence that the simulator is doing what it should. Beyond that, trust rests on the agreement at smaller sizes, and the paper did not claim a quantum advantage. In February 2022 the Paris-Saclay profile reported that the team had made more than 200 atoms interact, calling it a record for cold-atom qubit systems at the time; that is the university's dated description, not a current ranking.",
      ],
      table: {
        caption: "Growth of single-atom Rydberg arrays in Browaeys's group, from the opened papers and articles",
        head: ["Year (posting or report)", "System", "Size reported"],
        rows: [
          ["2008", "Rydberg blockade between two tweezers", "2 atoms, 4 μm apart"],
          ["2009", "Blockade entanglement of two qubits", "2 atoms, fidelity 0.75"],
          ["2015", "Ising dynamics in 1D and 2D arrays", "Up to 30 atoms"],
          ["2016", "Atom-by-atom assembler, defect-free 2D arrays", "Up to 50 atoms"],
          ["2020", "2D antiferromagnets on square and triangular lattices", "Up to 196 atoms"],
          ["2022", "Paris-Saclay profile of the team", "More than 200 interacting atoms"],
        ],
      },
    },
    {
      heading: "Beyond Ising: dipolar exchange and the XY magnet",
      paras: [
        "The 2020 review that Browaeys wrote with Thierry Lahaye, Many-body physics with individually controlled Rydberg atoms (Nature Physics 16, 132), explains a point that is easy to miss: the Rydberg toolkit offers more than one kind of interaction, and each maps onto a different spin model. The abstract summarises how techniques from quantum gas microscopes and tweezer arrays combine with the different Rydberg interactions to realise various quantum spin models.",
        "The van der Waals interaction between two atoms in the same Rydberg state gives the Ising model described above. A different choice gives a different model. If the two spin states are both Rydberg states of neighbouring angular momentum, for example an S state and a P state, the atoms interact by resonant dipole-dipole exchange: an atom in one state and an atom in the other can swap states. It falls as 1/R^3 and acts as an XY coupling that flips one spin up and the other down.",
        "On 26 July 2022 a larger collaboration posted Continuous symmetry breaking in a two-dimensional Rydberg array, with Cheng Chen as first author and Norman Y. Yao and Antoine Browaeys as the final two authors, published under DOI 10.1038/s41586-023-05859-2. The abstract reports a two-dimensional dipolar XY model, the adiabatic preparation of low-temperature states of both the XY ferromagnet and the XY antiferromagnet, and long-range XY order in the ferromagnet.",
        "The interest here is a classic theorem of statistical physics: in two dimensions, a continuous symmetry cannot be spontaneously broken at finite temperature if the interactions are short ranged. The abstract notes that the observed long-range order would not be possible without the long-range dipolar interactions. A table-top array of atoms thus tested a basic statement about phases of matter, in a regime set by the physics of the Rydberg interaction itself.",
      ],
    },
    {
      heading: "Pasqal: from laboratory to company",
      paras: [
        "Pasqal's own news page dates the company's founding to March 2019. The Paris-Saclay profile says Browaeys co-founded it together with Georges-Olivier Reymond, and Lahaye's article lists the founders as Lahaye himself with Browaeys, Alain Aspect, Georges-Olivier Reymond and Christophe Jurczak. His title there differs between sources: Pasqal's 2021 announcement calls him Chief Science Officer, while the Laboratoire Charles Fabry describes him as co-founder and scientific director. This profile does not try to settle current titles.",
        "In 2022 the Paris-Saclay profile described the start-up as funded in particular by the French Ministry of Armed Forces, with two aims: to make the quantum simulator transportable, and to apply it to real-world problems such as logistics. Its example partner was EDF, on optimising the charging of electric vehicle fleets. Browaeys described the problem with the words “Let's take a city, which has a fleet of electric cars but few charging points.” Such scheduling problems can be phrased as finding the lowest-energy state of an Ising-like model.",
        "Statements about Pasqal's products are the company's claims. Its newsroom says it builds and operates neutral-atom quantum computers offered on premises and through the cloud with a full software stack, and names customers and partners. Lahaye's article says the company sells processors with several hundred qubits. This profile does not evaluate those statements, and nothing here is investment advice. The laboratory ties are explicit: the Laboratoire Charles Fabry's 2020 note on his ERC grant says the methods developed over the previous ten years led to the creation of Pasqal.",
        "The ERC Advanced Grant awarded in 2020 funds a five-year project, ATARAXIA, on the fundamental physics of many-atom systems.",
      ],
    },
    {
      heading: "Limits, errors and where neutral atoms stand in 2026",
      paras: [
        "Browaeys has been careful about what his platform is. The Paris-Saclay profile calls it a programmable quantum simulator, not yet a full quantum computer, and quotes him describing large-scale quantum computing as a long-term goal.",
        "Several limits recur in the papers discussed here. Atoms are lost, as in the 61% survival of 2010. Numerical verification runs out, as in the 196-atom study checked only to about 100 atoms. Simple models break down, as with the anisotropic D states of 2016. Analogue simulations cannot be error corrected like digital circuits, so their output is approximate.",
        "Lahaye's recent survey in Reflets de la Physique (issue 84, filed under 2026 on the journal's site) summarises the field as a whole. Arrays now reach about a thousand atoms thanks to better rearrangement algorithms and optics; dozens of groups work on the platform and several companies sell processors. Two-qubit gate fidelity rose from 0.58 in 2010 to 0.995 in 2023, in results from Wisconsin and Harvard respectively. Early fault-tolerant demonstrations now use logical qubits in zoned architectures that separate storage, entangling and readout. These are field-wide results, not all from Browaeys's group.",
        "One claim in the 2022 profile deserves care: Browaeys's statement that a quantum computer would use much less energy than a conventional one for the same functions, with figures of tens of kilowatts versus tens of megawatts. It is not a measured benchmark for a specific problem, and it applies only where a quantum advantage exists at all.",
      ],
      worked: {
        title: "Why 99.5% gates still limit deep circuits",
        steps: [
          "Take the 2023 two-qubit gate fidelity of 0.995 quoted by Lahaye, and assume errors simply multiply (a rough model).",
          "Probability that 100 such gates all succeed: 0.995^100 ≈ 0.61.",
          "With 99% gates the same 100-gate circuit succeeds with probability 0.99^100 ≈ 0.37.",
          "So halving the error per gate (1% to 0.5%) raises the success of a 100-gate circuit from about 37% to about 61%.",
          "Useful algorithms need millions of gates. At 0.995 per gate, the success probability for even 10,000 gates is effectively zero, which is why the field is moving to error-corrected logical qubits rather than relying on raw gate quality.",
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Rydberg blockade between two individual atoms",
      year: "2009",
      description:
        "With Philippe Grangier and colleagues, he showed that two single rubidium atoms held in tweezers 4 μm apart cannot both be excited to a Rydberg state, and that the pair is excited collectively with a faster, √2-enhanced oscillation linked to an entangled state. Published in Nature Physics 5, this result, together with a parallel one in Wisconsin, established blockade as a working tool for neutral-atom quantum information rather than a proposal.",
    },
    {
      title: "Blockade-based entanglement of two neutral-atom qubits",
      year: "2010",
      description:
        "The team entangled two rubidium-87 atoms in hyperfine ground states in about 200 ns, using blockade and global Raman rotations to verify the result. Surviving pairs reached a fidelity of 0.75 with the target state, enough to prove entanglement, while 61% of pairs survived. The Physical Review Letters paper showed that ground-state qubits in separate tweezers could be entangled on demand, the basis of later Rydberg gates.",
    },
    {
      title: "Programmable Ising magnets in tweezer arrays",
      year: "2016",
      description:
        "With Thierry Lahaye and co-workers, he used arbitrary two-dimensional trap arrays of up to 30 Rydberg atoms to study transverse-field Ising dynamics, with 60% to 100% filling and exactly known starting patterns. The work showed where the ideal spin model holds and where anisotropic D-state interactions break it, and set out the spin mapping that later simulations used.",
    },
    {
      title: "Atom-by-atom assembly of defect-free arrays",
      year: "2016",
      description:
        "His group built a system that images a half-filled trap matrix, computes moves in real time and uses a movable tweezer to place atoms into user-chosen patterns, producing defect-free two-dimensional arrays of up to 50 atoms. Published in Science, and demonstrated the same year by Mikhail Lukin's group at Harvard, this rearrangement approach removed the random-loading barrier and is now standard practice.",
    },
    {
      title: "Quantum simulation of 2D antiferromagnets with up to 196 atoms",
      year: "2021",
      description:
        "The team realised the antiferromagnetic transverse-field Ising model on square and triangular arrays with up to 196 atoms, probing order by sweeping the Hamiltonian in time. Results matched advanced numerics up to about 100 atoms, the largest size that could be computed, which made the paper a reference case both for scaling analogue simulators and for the problem of verifying them.",
    },
    {
      title: "Dipolar XY magnets and continuous symmetry breaking",
      year: "2023",
      description:
        "Using resonant dipolar exchange instead of van der Waals interactions, a collaboration that included Norman Y. Yao realised a two-dimensional dipolar XY model, prepared low-temperature ferromagnetic and antiferromagnetic states, and observed long-range XY order in the ferromagnet. This showed that the same hardware could explore physics with a continuous symmetry, beyond the Ising models of earlier work.",
    },
  ],
  honors: [
    { year: "2020", name: "ERC Advanced Grant for the five-year project ATARAXIA" },
    { year: "2021", name: "CNRS Silver Medal" },
    { year: "2021", name: "Alfred Verdaguer Prize, Fondation de l'Institut de France (French Academy of Sciences), 3,000 euros" },
    { year: "2023", name: "Elected member of the French Académie des sciences, physics section" },
    { year: "2026", name: "Herbert Walther Award of Optica and the Deutsche Physikalische Gesellschaft (announced 3 December 2025)" },
    { year: "Year not given in our sources", name: "Aimé Cotton Prize of the French Physical Society" },
    { year: "Year not given in our sources", name: "La Recherche Prize in Physics" },
  ],
  publications: [
    {
      title: "Observation of collective excitation of two individual atoms in the Rydberg blockade regime",
      year: "2009",
      venue: "Nature Physics 5, 115-118",
      url: "https://www.arxiv.org/abs/0810.2960",
    },
    {
      title: "Entanglement of two individual neutral atoms using Rydberg blockade",
      year: "2010",
      venue: "Physical Review Letters 104, 010502",
      url: "https://www.arxiv.org/abs/0908.0454",
    },
    {
      title: "Realizing quantum Ising models in tunable two-dimensional arrays of single Rydberg atoms",
      year: "2016",
      venue: "Nature (DOI 10.1038/nature18274)",
      url: "https://arxiv.org/abs/1509.04543v3",
    },
    {
      title: "An atom-by-atom assembler of defect-free arbitrary two-dimensional atomic arrays",
      year: "2016",
      venue: "Science (DOI 10.1126/science.aah3778)",
      url: "https://arxiv.org/abs/1607.03042",
    },
    {
      title: "Many-body physics with individually controlled Rydberg atoms",
      year: "2020",
      venue: "Nature Physics 16, 132",
      url: "https://www.arxiv.org/abs/2002.07413",
    },
    {
      title: "Programmable quantum simulation of 2D antiferromagnets with hundreds of Rydberg atoms",
      year: "2021",
      venue: "Nature (DOI 10.1038/s41586-021-03585-1)",
      url: "https://arxiv.org/abs/2012.12268v1",
    },
    {
      title: "Continuous symmetry breaking in a two-dimensional Rydberg array",
      year: "2023",
      venue: "Nature (DOI 10.1038/s41586-023-05859-2)",
      url: "https://arxiv.org/abs/2207.12930v1",
    },
  ],
  legacy: [
    "The central legacy is a working method: trap single atoms in tweezers, arrange them into any pattern, and switch on strong, tunable interactions with Rydberg lasers. Each piece was developed in steps that can be followed paper by paper, from two atoms in 2008 to 196 atoms in 2020, and the combination is now used by dozens of groups and several companies, according to Lahaye's survey in Reflets de la Physique.",
    "His group helped define what an analogue quantum simulator is for. Rather than racing for a single headline number, the papers pair each experiment with a comparison to the best available numerics, report where the simple model breaks down, and say openly when the system has grown beyond what can be checked. The 196-atom antiferromagnet study is a clear example of that habit of verification.",
    "Through Pasqal, the laboratory techniques moved into a company that sells neutral-atom processors. The Laboratoire Charles Fabry says explicitly that a decade of methods developed in the lab led to the start-up, and the academic group continued to publish basic physics alongside it, funded by an ERC Advanced Grant.",
  ],
  misconceptions: [
    {
      myth: "Browaeys's Rydberg arrays are already full general-purpose quantum computers.",
      fact: "The Université Paris-Saclay profile of 2022 describes his platform as a programmable quantum simulator, not yet a full quantum computer, and quotes him calling large-scale quantum computing a long-term goal. Most of his group's landmark results are analogue simulations of spin models, not gate-based algorithms.",
    },
    {
      myth: "The Paris group alone invented Rydberg blockade and atom rearrangement.",
      fact: "Rydberg gates were proposed theoretically in 2000 by Jaksch and co-workers from the groups of Peter Zoller and Mikhail Lukin, and blockade was first demonstrated with two atoms in 2009 both at the Institut d'Optique and at the University of Wisconsin. Atom rearrangement into ordered arrays was demonstrated in 2016 by the Paris group and by Lukin's group at Harvard.",
    },
    {
      myth: "If each atom doubles the computing capacity, 200 atoms give 2^200 times more computing power.",
      fact: "Adding an atom doubles the number of basis configurations a classical computer would need to track, which makes exact simulation hard. It does not multiply speed on every task. Each run yields one measured snapshot, and many problems have structure that classical methods exploit.",
    },
  ],
  faq: [
    {
      q: "Who is Antoine Browaeys?",
      a: "He is an experimental physicist and CNRS research director at the Laboratoire Charles Fabry of the Institut d'Optique, part of Université Paris-Saclay. He works on atomic physics, quantum optics, quantum many-body physics and quantum information. His group is known for arrays of single atoms held in optical tweezers and made to interact through Rydberg states, used to simulate quantum magnets. He co-founded the neutral-atom company Pasqal in 2019 and was elected to the French Académie des sciences in 2023.",
    },
    {
      q: "Where did he study and who supervised his PhD?",
      a: "A 2022 Université Paris-Saclay profile says he graduated from ENS Cachan, now ENS Paris-Saclay, and passed the agrégation. In 1997 he began a PhD at the Laboratoire Charles Fabry under Alain Aspect, on laser cooling of metastable helium towards Bose-Einstein condensation. Optica's 2025 release adds that his postdoctoral work was at NIST in the United States, after which the CNRS recruited him.",
    },
    {
      q: "What is the Rydberg blockade?",
      a: "An atom excited to a Rydberg state interacts so strongly with nearby atoms that the same laser cannot excite a second atom within the blockade radius. One atom thereby controls another, which is the basis of neutral-atom gates. His team, with Philippe Grangier, observed it between two single atoms 4 μm apart; Lahaye dates the first two-atom demonstrations to 2009, in Paris and at Wisconsin.",
    },
    {
      q: "What did the 2010 entanglement paper achieve?",
      a: "It entangled two rubidium-87 atoms whose qubits were stored in hyperfine ground states, using the blockade and pulsed two-photon excitation, in about 200 ns. Of the starting pairs, 61% survived, and those pairs had a fidelity of 0.75 with the target entangled state. That fidelity is above the 0.5 limit for unentangled states, so entanglement was confirmed, while the loss showed how much engineering remained before reliable gates.",
    },
    {
      q: "What is the atom-by-atom assembler?",
      a: "It is the 2016 system his group used to build defect-free arrays. Atoms load randomly into a larger matrix of traps, about half of which end up filled. A camera locates them and a movable tweezer, under real-time control, carries atoms into the empty sites of a chosen pattern. The Science paper reported fully filled two-dimensional arrays of up to 50 atoms in arbitrary shapes. Lukin's group at Harvard demonstrated reordering of atoms the same year.",
    },
    {
      q: "How large were his group's biggest simulations?",
      a: "The December 2020 study of two-dimensional antiferromagnets used up to 196 atoms on square and triangular arrays, and matched numerical calculations up to about 100 atoms, the largest size those calculations could handle. In February 2022 Université Paris-Saclay reported that the team had made more than 200 atoms interact. Lahaye's survey in Reflets de la Physique says arrays across the field now reach about a thousand atoms.",
    },
    {
      q: "What is his role at Pasqal?",
      a: "Pasqal says it was founded in March 2019, and the sources name him as a co-founder along with Georges-Olivier Reymond, Thierry Lahaye, Alain Aspect and Christophe Jurczak. His title is given differently in different places: Pasqal's 2021 announcement calls him Chief Science Officer and the Laboratoire Charles Fabry calls him scientific director. Descriptions of Pasqal's products and customers come from the company and are its claims.",
    },
    {
      q: "What does his work not show?",
      a: "It does not show that neutral-atom machines already outperform classical computers on useful problems, and the papers do not claim that. The analogue simulations are approximate and cannot be error corrected in the usual way, results beyond about 100 atoms could not be checked exactly, and early entanglement suffered heavy atom loss. Fault-tolerant computing with logical qubits is newer work across the field, much of it by other groups.",
    },
  ],
  famousQuote: {
    text: "Each time an atom is added, it doubles the computing capacity.",
    source: "Quoted in Université Paris-Saclay news, “Antoine Browaeys: The quest for quantum computing using cold atoms”, 25 February 2022",
  },
  related: [
    { label: "Rydberg blockade", href: "/dictionary/rydberg-blockade" },
    { label: "Rydberg state", href: "/dictionary/rydberg-state" },
    { label: "Optical tweezers", href: "/dictionary/optical-tweezers" },
    { label: "Neutral-atom qubit", href: "/dictionary/neutral-atom-qubit" },
    { label: "Atom rearrangement", href: "/dictionary/atom-rearrangement" },
    { label: "Ising model", href: "/dictionary/ising-model" },
    { label: "Quantum simulator", href: "/dictionary/quantum-simulator" },
    { label: "Pasqal", href: "/companies/pasqal" },
    { label: "Pasqal Fresnel", href: "/hardware/pasqal-fresnel" },
  ],
  relatedPeople: ["alain-aspect", "mikhail-lukin", "peter-zoller", "immanuel-bloch"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Optica: Optica and DPG name Antoine Browaeys 2026 Herbert Walther Award recipient (3 December 2025)",
      url: "https://www.optica.org/about/newsroom/news_releases/2025/optica_and_dpg_name_antoine_browaeys_2026_herbert_walther_award_recipient/",
      note: "Award citation, release date, research director post at the Laboratoire Charles Fabry, PhD at the Institut d'Optique, NIST postdoc, and the list of earlier prizes (without years). Nationality not stated.",
    },
    {
      title: "Université Paris-Saclay: Antoine Browaeys, the quest for quantum computing using cold atoms (25 February 2022)",
      url: "https://universite-paris-saclay.fr/en/news/antoine-browaeys-quest-quantum-computing-using-cold-atoms",
      note: "ENS Cachan, agrégation, military service, 1997 PhD start under Alain Aspect on metastable helium, US stay around 2000, CNRS recruitment into Grangier's team, the 200-atom statement, Pasqal funding and EDF example, and the quotes used here.",
    },
    {
      title: "Laboratoire Charles Fabry: Antoine Browaeys winner of the Alfred Verdaguer Prize 2021",
      url: "https://www.lcf.institutoptique.fr/en/news/antoine-browaeys-winner-alfred-verdaguer-prize-2021",
      note: "Alfred Verdaguer Prize 2021 (3,000 euros), CNRS Silver Medal 2021, CNRS research director in the Quantum Optics group, Atoms team, and his description as Pasqal co-founder and scientific director.",
    },
    {
      title: "Académie des sciences: communiqué on 18 new members elected (12 December 2023, PDF)",
      url: "https://www.academie-sciences.fr/pdf/communique/231212_elections_nouveaux_membres.pdf",
      note: "Confirms his election in the physics section and his post as CNRS research director at the Laboratoire Charles Fabry in Palaiseau. No birth details given.",
    },
    {
      title: "Laboratoire Charles Fabry: 2020 ERC Advanced Grant awarded to Antoine Browaeys",
      url: "https://www.lcf.institutoptique.fr/en/news/2020-erc-advanced-grant-awarded-antoine-browaeys",
      note: "ERC Advanced Grant for the five-year ATARAXIA project on many-atom physics, and the statement that ten years of laboratory methods led to Pasqal.",
    },
    {
      title: "Pasqal newsroom: Antoine Browaeys awarded the CNRS Médaille d'Argent 2021",
      url: "https://www.pasqal.com/newsroom/antoine-browaeys-awarded-the-cnrs-medaille-dargent-2021",
      note: "Company page: CNRS Silver Medal 2021, his title as Chief Science Officer, founding in March 2019, and the company's own description of its products, treated here as company claims.",
    },
    {
      title: "Thierry Lahaye, Calcul et simulation quantiques avec des matrices d'atomes de Rydberg, Reflets de la Physique 84 (PDF)",
      url: "https://www.refletsdelaphysique.fr/articles/refdp/pdf/2026/02/refdp202684p7.pdf",
      note: "Field history and status: 2000 and 2001 founding papers, 50% loading, Rydberg n range, lifetimes and C6 scaling, 2009 blockade in Paris and Wisconsin, gate fidelities 0.58 (2010) and 0.995 (2023), about 1,000 atoms today, Pasqal founders and the 36-atom Néel example.",
    },
    {
      title: "arXiv:0810.2960, Observation of collective excitation of two individual atoms in the Rydberg blockade regime",
      url: "https://www.arxiv.org/abs/0810.2960",
      note: "Authors, 16 October 2008 posting, Nature Physics 5, 115-118 (2009), and the abstract's 4 μm blockade and collective excitation result.",
    },
    {
      title: "arXiv:0908.0454, Entanglement of two individual neutral atoms using Rydberg blockade",
      url: "https://www.arxiv.org/abs/0908.0454",
      note: "Authors, August 2009 posting, Physical Review Letters 104, 010502 (2010), and the abstract's numbers: rubidium-87, 4 μm, about 200 ns, 61% survival, fidelity 0.75.",
    },
    {
      title: "arXiv:1509.04543, Realizing quantum Ising models in tunable two-dimensional arrays of single Rydberg atoms",
      url: "https://arxiv.org/abs/1509.04543v3",
      note: "Authors, September 2015 and July 2016 versions, DOI, and the abstract: arbitrary 2D arrays, 60% to 100% filling, up to 30 spins, anisotropic D-state interactions.",
    },
    {
      title: "arXiv:1607.03042, An atom-by-atom assembler of defect-free arbitrary 2D atomic arrays",
      url: "https://arxiv.org/abs/1607.03042",
      note: "Authors, 11 July 2016 posting, Science DOI, and the abstract: up to 50 traps filled from half-filled matrices with a moving tweezer under real-time control.",
    },
    {
      title: "arXiv:2002.07413, Many-body physics with individually controlled Rydberg atoms",
      url: "https://www.arxiv.org/abs/2002.07413",
      note: "Browaeys and Lahaye review, February 2020, Nature Physics 16, 132; abstract on mapping Rydberg interactions onto quantum spin models.",
    },
    {
      title: "arXiv:2012.12268, Programmable quantum simulation of 2D antiferromagnets with hundreds of Rydberg atoms",
      url: "https://arxiv.org/abs/2012.12268v1",
      note: "Authors, 22 December 2020 posting, Nature DOI, and the abstract: up to 196 atoms, square and triangular arrays, agreement with numerics up to about 100 particles.",
    },
    {
      title: "arXiv:2207.12930, Continuous symmetry breaking in a two-dimensional Rydberg array",
      url: "https://arxiv.org/abs/2207.12930v1",
      note: "Authors, 26 July 2022 posting, Nature DOI, and the abstract: 2D dipolar XY model, ferromagnet and antiferromagnet, long-range XY order requiring dipolar interactions.",
    },
  ],
};
