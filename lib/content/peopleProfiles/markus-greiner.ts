import type { Person } from "../people";

export const person: Person = {
  slug: "markus-greiner",
  name: "Markus Greiner",
  nationality:
    "Not stated in the sources we opened. His schooling (1980–1993), physics diploma and doctorate all took place in Munich, Germany; since 2003 his career has been in the United States, first at JILA in Boulder, Colorado, and from 2005 at Harvard University in Cambridge, Massachusetts",
  field: "Experimental physics: ultracold atoms, optical lattices, quantum gas microscopy and quantum simulation",
  affiliations: [
    "Harvard University, Department of Physics (since 2005; George Vasmer Leverett Professor of Physics since 2019)",
    "Harvard-MIT Center for Ultracold Atoms (co-director since 2020)",
    "Max Planck-Harvard Research Center for Quantum Optics (co-director since 2018)",
    "JILA, Boulder, Colorado (postdoctoral researcher, 2003–2005)",
    "Ludwig-Maximilians-Universität (LMU) Munich and Max Planck Institute of Quantum Optics (diploma and doctorate, 1994–2003)",
    "QuEra Computing (named as a scientific co-founder in the company’s 2021 launch release)",
  ],
  era: "experiments",
  shortBio:
    "Harvard experimental physicist who built the first quantum gas microscope, a camera that sees single atoms in a lattice of laser light, and used it to study quantum matter site by site.",
  whyTheyMatter:
    "Greiner made it possible to look at a quantum many-body system one atom at a time. As a doctoral student in Munich he was first author of the 2002 experiment that switched a gas of rubidium atoms between a superfluid and a Mott insulator. At Harvard he built a microscope, reported in 2009, that images single atoms on individual sites of an optical lattice with better than 98% fidelity. His group then used it to watch Mott insulator shells form, to measure entanglement entropy by interfering two copies of a many-body state, to follow thermalisation inside an isolated quantum system and to see long-range antiferromagnetic order in fermions described by the Hubbard model. These tools now underpin much of analogue quantum simulation with neutral atoms.",
  life: [
    { year: "1993", event: "Completes the Abitur at a school in Munich, which he attended from 1980." },
    { year: "1994", event: "Begins physics studies at LMU Munich (April 1994)." },
    { year: "2000", event: "Completes his diploma with distinction after a thesis in Theodor Hänsch’s group on magnetic transport of trapped atoms; starts his doctorate in March." },
    { year: "2002", event: "First author of the Nature paper reporting the quantum phase transition from a superfluid to a Mott insulator in an optical lattice." },
    { year: "2003", event: "Completes his PhD summa cum laude at LMU; joins Deborah Jin’s group at JILA in Boulder; in November posts the molecular Bose-Einstein condensate from a Fermi gas, published in Nature." },
    { year: "2005", event: "Joins Harvard as Assistant Professor of Physics; receives the Otto Klung–Weberbank Award." },
    { year: "2009", event: "His group reports the quantum gas microscope, published in Nature in November." },
    { year: "2010", event: "Promoted to Associate Professor; Science publishes the group’s single-atom study of the superfluid to Mott insulator transition." },
    { year: "2011", event: "Named a MacArthur Fellow, at age 38, in the area of physics." },
    { year: "2012", event: "Promoted to Professor of Physics; receives the AAAS Newcomb Cleveland Prize." },
    { year: "2013", event: "Receives the APS I. I. Rabi Prize in Atomic, Molecular and Optical Physics and the BEC Award." },
    { year: "2015", event: "Nature publishes the group’s measurement of entanglement entropy using two copies of a many-body state." },
    { year: "2017", event: "Elected APS Fellow; Nature publishes the Fermi-Hubbard antiferromagnet and, with the Lukin and Vuletić groups, the 51-atom Rydberg simulator." },
    { year: "2018", event: "Receives a Vannevar Bush Faculty Fellowship; becomes co-director of the Max Planck-Harvard Research Center for Quantum Optics." },
    { year: "2020", event: "Becomes co-director of the Harvard-MIT Center for Ultracold Atoms." },
    { year: "2021", event: "QuEra Computing’s launch release of 17 November names him as a scientific co-founder." },
  ],
  story: [
    {
      heading: "Munich: school, diploma and a first trap",
      paras: [
        "Greiner’s curriculum vitae, posted by the Harvard physics department, places almost all of his early life and training in one city. He attended school in Munich from August 1980 to August 1993 and finished with the Abitur, the German school-leaving exam. In April 1994 he began physics at Ludwig-Maximilians-Universität (LMU) Munich and completed the diploma, the German degree that then combined undergraduate and master’s study, in February 2000 with distinction. The sources we opened do not give his date or place of birth or his citizenship, so this profile leaves those out.",
        "His diploma thesis, written from January 1999 to February 2000 in the group of Theodor Hänsch, is titled “Transport of magnetically trapped atoms: a simple approach to Bose-Einstein condensation”. The idea is practical: atoms are collected and laser-cooled in one region, but evaporative cooling to a condensate needs much lower background pressure, and moving the trapped cloud magnetically lets the two jobs happen in different places.",
        "He stayed in the same group for his doctorate, from March 2000 to April 2003, working at LMU and at the Max Planck Institute of Quantum Optics in Garching. The CV records summa cum laude and lists the thesis as “Ultracold Quantum Gases in Three-dimensional Optical Lattice Potentials” (2003). In 2004 he received the thesis award of the American Physical Society’s Division of Atomic, Molecular and Optical Physics, and the William L. McMillan Award of the University of Illinois.",
      ],
    },
    {
      heading: "The 2002 experiment: from superfluid to Mott insulator",
      paras: [
        "The doctoral work produced the paper that first made his name. Markus Greiner, Olaf Mandel, Tilman Esslinger, Theodor W. Hänsch and Immanuel Bloch reported in Nature (volume 415, 2002; DOI 10.1038/415039a) a quantum phase transition in a Bose-Einstein condensate held in a three-dimensional optical lattice. The full text was posted to arXiv in June 2025, and that is the version we read.",
        "An optical lattice is made by crossing laser beams so that their standing waves form an egg-crate of light. Atoms are pulled towards the bright spots, so each spot is a tiny well. The team loaded up to 2×10⁵ rubidium-87 atoms into a lattice made with 852 nm light. The atoms spread over more than 150,000 wells, about 65 along each direction, with up to roughly 2.5 atoms per well at the centre.",
        "With a shallow lattice the atoms tunnel easily from well to well. Each atom is then spread across the whole lattice with a common phase, which is what makes the gas a superfluid. Releasing the atoms and letting them fly apart produces sharp interference peaks, because waves from many wells add up in step. As the lattice was made deeper, those peaks faded. The paper places the transition near 12 to 13 recoil energies (a unit defined below), and at 22 recoil energies no interference pattern remained. The atoms had settled into a Mott insulator, with a fixed number of atoms in each well and no phase relation between wells.",
        "Two details showed that this was a quantum phase transition and not just heating. First, lowering the lattice again brought the interference back: coherence returned after about 4 ms and the peaks were fully sharp by 14 ms. Second, tilting the lattice with a brief field gradient showed that the insulating state absorbs energy only at particular values, the gap that marks a Mott insulator.",
      ],
    },
    {
      heading: "What the lattice depth controls: recoil energy, tunnelling and interaction",
      paras: [
        "Lattice depths in these papers are quoted in recoil energies, written E_r. One recoil energy is the kinetic energy an atom gains when it absorbs or emits one photon of the lattice light. It sets the natural energy scale of the lattice because both the spacing of the wells and the momentum kick come from the same wavelength.",
        "Two numbers describe the atoms once they sit in the wells. The tunnelling energy J measures how easily an atom hops to a neighbouring well; it falls steeply as the lattice gets deeper. The interaction energy U is the extra energy paid when two atoms share one well; it rises slowly with depth because the wells get tighter. The model built from these two numbers is the Bose-Hubbard model. When J is large compared with U, atoms spread out and the gas is a superfluid. When U is large compared with J, spreading costs too much and each well keeps a fixed number of atoms.",
        "The 2002 paper compares its observation with a predicted critical ratio U/J of about 5.8 times z, where z is the number of nearest neighbours. In a cubic lattice z is 6, which gives about 34.8. The paper calculates U/J of about 36 at 13 E_r, close to that estimate. The same rule of thumb is less accurate in two dimensions: for a square lattice it gives 4 × 5.8 = 23.2, but the 2010 Harvard paper discussed below uses a value of 16.7 for the transition in a homogeneous two-dimensional system.",
      ],
      worked: {
        title: "Worked example: the energy scale of the 852 nm lattice",
        steps: [
          "The recoil energy is E_r = h²/(2mλ²), where h is Planck’s constant, m the atom’s mass and λ the laser wavelength.",
          "For rubidium-87, m = 86.909 atomic mass units = 1.443 × 10⁻²⁵ kg. With λ = 852 nm, E_r/h = h/(2mλ²) = 6.626 × 10⁻³⁴ / (2 × 1.443 × 10⁻²⁵ × (852 × 10⁻⁹)²) ≈ 3,160 Hz.",
          "The wells sit half a wavelength apart: 852/2 = 426 nm.",
          "The deepest lattice in the paper, 22 E_r, is therefore about 22 × 3.16 kHz ≈ 70 kHz in frequency units. Dividing hf by Boltzmann’s constant turns that into a temperature of about 3.3 microkelvin.",
          "The transition near 13 E_r sits at about 41 kHz, or roughly 2.0 microkelvin. So a well only a few millionths of a degree deep is enough to localise the atoms, which shows how cold the gas has to be before the lattice is loaded.",
          "Mean-field check: z = 6 neighbours gives a predicted critical U/J of 5.8 × 6 = 34.8, compared with the paper’s calculated U/J of about 36 at 13 E_r.",
        ],
      },
    },
    {
      heading: "Boulder: fermions and a molecular condensate",
      paras: [
        "In April 2003 Greiner moved to JILA in Boulder, Colorado, as a postdoctoral researcher in the group of Deborah Jin, where he stayed until August 2005. The switch was from bosons, which can pile into one quantum state, to fermions, which cannot. Two identical fermions are forbidden from sharing a state, so a cold Fermi gas fills up energy levels one by one, forming a Fermi sea. To become a superfluid, fermions must first pair up.",
        "Within months the team posted “A molecular Bose-Einstein condensate emerges from a Fermi sea” by Greiner, Cindy A. Regal and Jin (arXiv, 7 November 2003). The CV lists it as “Emergence of a Molecular Bose-Einstein Condensate from a Fermi Gas”, Nature 426 (2003). The abstract describes it as the first molecular condensate in thermal equilibrium, one end of the predicted continuum between superfluidity of loosely bound Cooper pairs (the BCS limit) and condensation of tightly bound molecules (the BEC limit).",
        "The atoms were potassium-40, in an equal mix of two internal states. The tool was a Feshbach resonance: a magnetic field value at which two colliding atoms couple strongly to a bound molecular state. The paper puts this resonance at 202.1 ± 0.1 gauss with a width of 7.8 gauss. Sweeping the field slowly across it, typically over 7 ms from 202.78 to 201.54 gauss, turned 78 to 88% of the atoms into weakly bound molecules. A condensate of molecules appeared only when the starting Fermi gas was colder than 0.17 of its Fermi temperature. One image in the paper counts 470,000 molecules, and the condensed fraction in the examples shown is 12 to 14%. Near the resonance the paper’s formula gives a scattering length of about 3,300 Bohr radii, roughly 176 nm, so these molecules are enormous and bound by only about 8 kHz in frequency units.",
      ],
    },
    {
      heading: "Harvard, and the idea of a quantum gas microscope",
      paras: [
        "Greiner joined the Harvard physics faculty as an assistant professor in 2005. His CV lists promotion to associate professor in 2010 and to professor in 2012, the George Vasmer Leverett Professorship from 2019, co-direction of the Max Planck-Harvard Research Center for Quantum Optics from 2018 and of the Harvard-MIT Center for Ultracold Atoms from 2020.",
        "The project he set up at Harvard addressed a gap in the Munich experiments. In 2002 the evidence for a Mott insulator came from images of the whole cloud after it was released and had expanded. That tells you about averages over many thousands of wells, but not where each atom sits. The 2009 arXiv paper by Waseem S. Bakr, Jonathon I. Gillen, Amy Peng, Simon Fölling and Greiner frames the problem as two separate routes in atomic physics: studying large ensembles to learn bulk behaviour, and assembling small systems atom by atom with full control. Their “quantum gas microscope” was meant to join the two by detecting every atom inside a large, strongly correlated sample.",
        "The paper was posted on 3 August 2009 and published in Nature volume 462. The Harvard Gazette reported it on 5 November 2009, describing a rubidium gas at about 5 billionths of a degree above absolute zero, with neighbouring atoms 640 nm apart, and a device able to observe tens of thousands of atoms at once. It quotes Greiner: “There are many unsolved questions regarding quantum materials,” with high-temperature superconductors as his example.",
        "The MacArthur Foundation, naming him a fellow in 2011 at age 38, described the aim as arranging ultracold atoms in two-dimensional lattices so that they behave somewhat like electrons in a crystal.",
      ],
    },
    {
      heading: "How the microscope sees one atom",
      paras: [
        "Seeing a single atom in a lattice is hard for two reasons. The wells must be close together, a few hundred nanometres, so that atoms can tunnel between them in a useful time. And an atom gives out only a little light. The 2009 paper solves the first problem with resolving power and the second with patience.",
        "The optics combine an external objective lens with a numerical aperture (NA) of 0.55 and a solid hemispherical lens placed just above the atoms. Light leaving the atoms enters the glass of the hemisphere, whose refractive index raises the effective NA to 0.8. The atoms are trapped only 1.5 to 3 micrometres from the hemisphere’s surface. The measured resolution is about 600 nm (full width at half maximum), against a diffraction limit of 500 nm at the 780 nm imaging wavelength. The lattice itself was made by projecting a holographic pattern through the same optics, so the wells and the camera share one optical path, and the paper notes that the pattern can take an arbitrary geometry.",
        "To image, the team made the lattice enormously deep, 5,500 recoil energies or about 380 microkelvin, so that atoms stay pinned while they scatter laser-cooling light. Each atom scattered up to 2×10⁴ photons per second, and about 10% of them reached the camera. Exposures lasted 200 to 1,000 ms. The paper gives a conservative lower bound of 98% for the fidelity of detecting an atom on a site.",
        "There is a catch, which the group turned into a measurement. When two or more atoms share a site, the imaging light drives collisions that throw atoms out in pairs. A site with two atoms appears empty, a site with three shows one. The camera therefore records the parity of the occupation, odd or even, rather than the number itself.",
      ],
      table: {
        caption: "Quantum gas microscope figures reported in the 2009 and 2010 papers (as stated in each paper)",
        head: ["Quantity", "2009 paper (arXiv:0908.0174)", "2010 paper (arXiv:1006.0754)"],
        rows: [
          ["Atom", "Rubidium-87", "Rubidium-87"],
          ["Lattice spacing", "640 nm", "680 nm (square lattice)"],
          ["Numerical aperture", "0.55 objective, 0.8 with hemisphere lens", "Not restated; resolution about 600 nm"],
          ["Resolution", "About 600 nm FWHM (diffraction limit 500 nm)", "About 600 nm point spread function"],
          ["Exposure", "200–1,000 ms", "1 s, roughly 2,000 photons per atom"],
          ["Detection", "At least 98% fidelity (lower bound)", "94.9 ± 0.7% per atom at 16 E_r"],
        ],
      },
      worked: {
        title: "Worked example: resolution and photon budget",
        steps: [
          "A common estimate of the smallest resolvable feature is λ/(2 NA). With λ = 780 nm and NA = 0.8: 780/1.6 ≈ 490 nm, close to the 500 nm limit the paper quotes.",
          "Without the hemisphere lens, NA = 0.55 gives 780/1.1 ≈ 710 nm, larger than the 640 nm site spacing. Neighbouring atoms would blur together, which is why the extra lens matters.",
          "Photons: up to 2×10⁴ scattered per second, times about 10% collection, gives about 2,000 detected photons per second per atom.",
          "Over a 1 s exposure that is about 2,000 photons, matching the 2010 paper’s figure of roughly 2,000 photons per atom. Over the shortest 200 ms exposure in the 2009 paper it is about 400.",
          "Even 400 photons concentrated in a spot about 600 nm wide stand well above the camera’s background, which is why single atoms can be counted with high fidelity.",
        ],
      },
    },
    {
      heading: "Watching a Mott insulator form, atom by atom",
      paras: [
        "In June 2010 the group posted “Probing the Superfluid to Mott Insulator Transition at the Single Atom Level”, by Bakr, Peng, M. Eric Tai, Ruichao Ma, Jonathan Simon, Gillen, Fölling, Lode Pollet and Greiner. It appeared in Science (volume 329, DOI 10.1126/science.1192368). This was the 2002 experiment repeated with a camera that could see each site, now in a two-dimensional square lattice.",
        "Because the atoms also sit in a gentle overall trap, the density is highest in the centre. In a deep lattice this produces rings: an outer ring with one atom per site, then a ring with two, then three, and so on. With parity imaging these rings alternate between bright (odd occupation) and dark (even occupation). The paper shows up to four such shells as the atom number grows from about 120 to about 1,350.",
        "Counting defects inside a ring gave a thermometer. In a low-entropy Mott region the probability of a wrong site was 0.8 ± 0.8%. Fits with quantum Monte Carlo simulations gave a temperature T/U of about 0.16, which the paper converts to about 1.8 nanokelvin at the first transition. The abstract describes the Mott regions as microscopic heterostructures of low entropy.",
        "The paper also timed how quickly the shells form when the lattice is deepened. The fitted time constant was 3.5 ± 0.5 ms for the first shell, far shorter than the critical tunnelling time h/J of 68 ms that one might use as a naive guess. The abstract calls these timescales unexpectedly fast and suggests they could serve as a test for theories of quantum dynamics.",
      ],
      worked: {
        title: "Worked example: what parity imaging shows in each phase",
        steps: [
          "In a perfect Mott insulator with one atom per site, every site holds exactly 1 atom. The probability of an odd count is 1, so every site looks bright.",
          "In a Mott shell with two atoms per site, every count is 2, which is even. The light-assisted collisions remove the pair, so the probability of seeing an atom is 0 and the shell looks dark.",
          "In a superfluid the number on each site fluctuates. For an ideal coherent state the count follows a Poisson distribution with mean n̄, and the probability of an odd count is (1 − e^(−2n̄))/2.",
          "For n̄ = 1 that gives (1 − e^(−2))/2 = (1 − 0.135)/2 ≈ 0.43. So a superfluid region with one atom per site on average looks bright only 43% of the time, while a Mott region with the same average looks bright 100% of the time.",
          "That contrast, 0.43 against 1.00, is why number fluctuations are visible directly in a single image, and why a few dark sites in a bright ring act as a sensitive thermometer.",
        ],
      },
    },
    {
      heading: "Measuring entanglement with two identical copies",
      paras: [
        "Entanglement is easy to define and hard to measure in a system of many particles. The usual measure for a pure state is the entanglement entropy of a subsystem: if you look at only part of an entangled system, that part appears mixed, and the entropy quantifies how mixed. Measuring it normally requires reconstructing the full quantum state, which grows exponentially harder with size.",
        "The 2015 paper by Rajibul Islam, Ruichao Ma, Philipp M. Preiss, M. Eric Tai, Alexander Lukin, Matthew Rispoli and Greiner (arXiv, 3 September 2015; Nature 528, 77–83) took a shortcut. They prepared two identical copies of the same many-body state side by side and let them interfere, much as two identical photons interfere on a beam splitter. The arXiv title calls this “the interference of quantum many-body twins”. After the interference, counting atoms on each site and multiplying the parities gives the purity Tr(ρ²) of the measured region. From purity follows the second-order Rényi entropy, S₂ = −log Tr(ρ²).",
        "Each copy was a four-site chain of rubidium-87 atoms, 680 nm apart, cut from a two-dimensional Mott insulator with one atom per site. The two chains formed a 2 × 4 block of eight atoms. The beam splitter was tunnelling between paired sites of the two chains, with a tunnelling rate of 193 Hz, stopped after one eighth of a tunnelling period. Only runs with an even total atom number across both copies were kept, about 60% of the data.",
        "The results matched what entanglement should look like. Deep in the Mott regime, each part of the chain had low entropy and the parts shared no information, as expected for a product state. In the superfluid regime, small subsystems had more entropy than the whole system, which is impossible classically and is the signature of entanglement between the parts.",
      ],
      worked: {
        title: "Worked example: from parity to Rényi entropy",
        steps: [
          "Start with the simplest test the paper reports: one atom in each of two paired sites, a pure state with purity 1 in principle.",
          "After the beam splitter, two identical bosons should leave together. The paper measures the chance that they still end up one on each side as P(1,1) ≈ 0.05.",
          "The average parity, and hence the purity, is 1 − 2 × P(1,1) = 1 − 0.10 = 0.90. The paper reports 0.90(4).",
          "The Rényi entropy is S₂ = −ln(0.90) ≈ 0.11. This small non-zero value measures imperfections in preparation and interference.",
          "For the four-atom ground state across the crossover, the paper reports a full-system purity of about 0.6. Then S₂ = −ln(0.6) ≈ 0.51, which matches the paper’s value of about 0.5.",
          "Entanglement shows up when a subsystem’s S₂ exceeds the full system’s 0.51: a part being more mixed than the whole can only happen if the parts are entangled.",
        ],
      },
    },
    {
      heading: "Thermalisation inside a system that stays pure",
      paras: [
        "A closed quantum system that starts in a pure state stays in a pure state forever, so its total entropy stays at zero. Yet ordinary objects left alone reach thermal equilibrium, which statistical mechanics describes as maximum entropy. The 2016 paper by Adam M. Kaufman, M. Eric Tai, Alexander Lukin, Matthew Rispoli, Robert Schittko, Philipp M. Preiss and Greiner (arXiv, 14 March 2016; Science 353, 2016) set out to watch how both statements can be true at once.",
        "The answer the paper gives is entanglement. Each copy was a chain of six sites with six atoms, one per site, again prepared twice so that the twin-interference method could measure entropy. The paper gives the dimension of the space of possible arrangements as 462, the number of ways to place six identical bosons on six sites, C(11, 6). The tunnelling rate J was 66 Hz and the interaction U was 103 Hz, both in frequency units. Suddenly lowering the lattice let the atoms spread and interact. The whole six-site chain stayed close to pure, but small parts of it became mixed, and their entanglement entropy grew until it matched the thermal entropy a statistical ensemble would predict.",
        "Plotted against subsystem size, the entropy grew almost linearly, the near-volume law of the abstract, before bending back down as the subsystem approached the full, pure system. On a single site the measured atom-number distribution agreed with thermal ensembles with a fidelity above 99%. The paper links this to the eigenstate thermalisation hypothesis, the idea that individual energy eigenstates of a complex quantum system already look thermal to small observers.",
        "The authors also note where agreement was weaker. For three-site subsystems, the match with a single-eigenstate ensemble and a grand-canonical ensemble was less good, especially at the lower of the two effective temperatures, which the paper gives as 3.8J. Six sites is a small system, and the paper does not claim that its findings carry over unchanged to large ones.",
      ],
    },
    {
      heading: "Fermions under the microscope: a Hubbard antiferromagnet",
      paras: [
        "The Fermi-Hubbard model is the fermionic cousin of the Bose-Hubbard model: spin-up and spin-down fermions hop on a lattice with tunnelling t and pay energy U to share a site. With one particle per site and strong repulsion, neighbouring spins prefer to point in opposite directions, an antiferromagnet. When the lattice is doped away from one particle per site, the model is widely studied as a candidate description of high-temperature superconductors, but its low-temperature behaviour is hard to compute.",
        "Greiner’s group built a second microscope for fermionic lithium-6. In December 2016 Anton Mazurenko, Christie S. Chiu, Geoffrey Ji, Maxwell F. Parsons, Márton Kanász-Nagy, Richard Schmidt, Fabian Grusdt, Eugene Demler, Daniel Greif and Greiner posted the result, published in Nature (volume 545, 2017; DOI 10.1038/nature22362) under the title “A cold-atom Fermi-Hubbard antiferromagnet”.",
        "The key step was cooling. A ring-shaped light pattern, projected with a digital micromirror device, split the cloud into a dense central disc and a dilute outer reservoir, and entropy flowed into the reservoir. The disc held more than 75 sites, about 10 across, with about 400 atoms in the coldest samples. Removing one spin state before imaging let the camera map spin order site by site. At the lowest temperature, T/t = 0.25(2), which with t/h = 0.90 kHz works out to about 11 nanokelvin, the spin correlation length reached 8.3(9) sites, roughly the size of the system. Long-range order was gone by about T/t = 0.64, leaving only nearest-neighbour correlations. Doping with holes, the order survived up to about 15% doping.",
        "The results were compared with quantum Monte Carlo calculations on a 10 × 10 lattice with no free parameters, and agreed across the measured temperature range. The abstract stresses that this is finite-size order in about 80 sites, not order in an infinite system.",
      ],
      table: {
        caption: "Parameters of the 2017 lithium-6 antiferromagnet (arXiv:1612.08436)",
        head: ["Quantity", "Value reported"],
        rows: [
          ["Lattice spacing", "569 nm"],
          ["Lattice depth", "7.4(1) E_R, with E_R/h = 25.6 kHz"],
          ["Tunnelling t/h", "0.90(2) kHz"],
          ["Interaction U/h", "6.50(3) kHz"],
          ["U/t", "7.2(2)"],
          ["Lowest temperature", "T/t = 0.25(2), about 0.1 of the Fermi temperature"],
          ["Correlation length", "8.3(9) sites"],
          ["Order persists to", "About 15% hole doping"],
        ],
      },
    },
    {
      heading: "Tweezers, Rydberg atoms and a company",
      paras: [
        "Greiner’s work also feeds a second neutral-atom approach, in which atoms are held in individually movable optical tweezers rather than a fixed lattice and are made to interact by exciting them to Rydberg states, very large atomic orbitals whose interactions are strong over micrometres. The 2017 paper “Probing many-body dynamics on a 51-atom quantum simulator” (arXiv, 13 July 2017; Nature 551; DOI 10.1038/nature24622) has twelve authors, beginning with Hannes Bernien and ending with Greiner, Vladan Vuletić and Mikhail D. Lukin. Its abstract describes a programmable Ising-type spin model with up to 51 qubits, ordered phases, and persistent oscillations after a sudden quench.",
        "The three senior authors are named, with others, as scientific co-founders in QuEra Computing’s launch press release of 17 November 2021. The release names Lukin, Greiner and Vuletić as scientific co-founders, Nathan Gemelke as chief technology officer and Alex Keesling as chief executive, among others, and states a $17 million funding round. It claims that the Boston company had completed its first 256-qubit device and that its Rydberg-blockade gates take a few nanoseconds. These are the company’s claims; the release gives no independent benchmark.",
        "The collaboration continues. In June 2025 the groups posted “Continuous operation of a coherent 3,000-qubit system”, with Neng-Chun Chiu and Elias C. Trapp as first authors and Greiner, Vuletić and Lukin as senior authors. It was published in Nature (volume 646, pages 1075–1080) and revised on arXiv in May 2026. The abstract reports two optical-lattice conveyor belts that bring in fresh atoms, a reloading rate of 300,000 atoms per second producing over 30,000 initialised qubits per second, and an array of over 3,000 atoms kept running for more than two hours while stored qubits stayed coherent.",
      ],
    },
    {
      heading: "What the experiments did not show, and where the field stands",
      paras: [
        "Each result above comes with limits that the papers themselves state or that follow from their numbers. The 2002 transition was seen in a trapped, inhomogeneous gas, so the cloud contained superfluid and insulating regions together. The 2010 single-atom images measured parity, not atom number, so a site with two atoms and an empty site look the same unless extra steps are taken.",
        "The entanglement and thermalisation experiments used four and six sites. Their methods are general, but the purity of a large system falls exponentially with size, so the twin-copy measurement needs many more repetitions as systems grow, and the 2015 data already discarded about 40% of runs through post-selection. The thermalisation paper reports weaker agreement for some ensembles and does not claim results for large systems.",
        "The antiferromagnet covered about 80 sites at T/t = 0.25. That is long-range order within the sample, not proof of order in the infinite-size limit. It also did not show superconductivity or the pairing that the doped Hubbard model is studied for; it established that a fermion microscope could reach the temperatures needed to start asking. The 51-atom paper described its persistent oscillations as an observation to be explained, not as an explained effect.",
        "Analogue simulators of this kind answer questions about one family of models; they are not universal, error-corrected quantum computers. The 2025 continuous-operation paper describes its result as a step towards continuously operated clocks, sensors and fault-tolerant computers, which marks how far the field still has to go. As of December 2026, the sources we opened show the Harvard groups running arrays of over 3,000 atoms for hours, while the company that grew partly from their work describes its own hardware in claims it has published itself.",
      ],
      table: {
        caption: "Selected Greiner experiments, dated from the arXiv records and CV",
        head: ["Year", "System", "Atoms", "Scale reported", "Headline result"],
        rows: [
          ["2002", "3D optical lattice, 852 nm", "Rubidium-87", "Up to 2×10⁵ atoms, over 150,000 sites", "Reversible superfluid to Mott insulator transition"],
          ["2003", "Fermi gas near a Feshbach resonance", "Potassium-40", "Up to 470,000 molecules in one image", "Molecular condensate below T/T_F of 0.17"],
          ["2009", "2D lattice, 640 nm", "Rubidium-87", "Thousands of atoms imaged", "Single-site detection, fidelity at least 98%"],
          ["2015", "Two 4-site chains", "Rubidium-87", "8 atoms", "Purity and Rényi entropy measured directly"],
          ["2016", "Two 6-site chains", "Rubidium-87", "12 atoms, 462-state space per copy", "Local thermalisation through entanglement"],
          ["2017", "2D lattice, 569 nm", "Lithium-6", "About 80 sites, about 400 atoms", "Antiferromagnetic correlation length 8.3 sites"],
          ["2025", "Tweezer array with conveyor belts", "Neutral atoms", "Over 3,000 atoms for over 2 hours", "Continuous reloading while qubits stay coherent"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Superfluid to Mott insulator transition",
      year: "2002",
      description:
        "As first author with Mandel, Esslinger, Hänsch and Bloch, loaded up to 2×10⁵ rubidium-87 atoms into a three-dimensional 852 nm lattice and drove them from a superfluid into a Mott insulator by deepening the lattice. Interference vanished near 12 to 13 recoil energies and returned within milliseconds on lowering it, and a tilt revealed the gapped spectrum. The work showed that the Bose-Hubbard model could be realised and tuned in the laboratory.",
    },
    {
      title: "Molecular Bose-Einstein condensate from a Fermi gas",
      year: "2003",
      description:
        "At JILA with Cindy Regal and Deborah Jin, converted a Fermi gas of potassium-40 into weakly bound molecules by sweeping a magnetic field across a Feshbach resonance at 202.1 gauss, and showed that the molecules form a condensate when the starting gas is colder than 0.17 of the Fermi temperature. The abstract presents it as the first molecular condensate in thermal equilibrium, at one end of the BCS-BEC continuum.",
    },
    {
      title: "The quantum gas microscope",
      year: "2009",
      description:
        "With Bakr, Gillen, Peng and Fölling, built an imaging system with an effective numerical aperture of 0.8, using a hemispherical lens a few micrometres from the atoms, that detects single rubidium atoms on individual sites of a Hubbard-regime lattice with at least 98% fidelity. The lattice was projected through the same optics. The design made site-by-site measurement of quantum gases a standard technique.",
    },
    {
      title: "Single-atom view of the Mott transition",
      year: "2010",
      description:
        "Used the microscope to image Mott insulator shells in a two-dimensional lattice, with up to four shells visible through parity imaging. Site-by-site defect counting served as a thermometer, giving about 1.8 nanokelvin, and timing the shell formation revealed a first-shell time constant of 3.5 ms, much shorter than the naive tunnelling time of 68 ms. The paper offered the data as a benchmark for quantum dynamics theory.",
    },
    {
      title: "Entanglement entropy from twin copies",
      year: "2015",
      description:
        "With Islam and colleagues, prepared two identical copies of a four-site Bose-Hubbard chain and interfered them, so that site parities gave the purity and second-order Rényi entropy directly. Small subsystems in the superfluid regime were more mixed than the whole, the signature of entanglement. A year later the same method showed local thermalisation through entanglement in six-site chains, with single-site agreement with thermal ensembles above 99%.",
    },
    {
      title: "Fermi-Hubbard antiferromagnet",
      year: "2017",
      description:
        "With Mazurenko, Greif and colleagues, cooled lithium-6 atoms in a 569 nm lattice to T/t = 0.25 by moving entropy into a reservoir with a projected light pattern, and imaged spin order site by site. The antiferromagnetic correlation length reached 8.3 sites, about the size of the 80-site sample, and order persisted to about 15% hole doping, in agreement with quantum Monte Carlo where it could be computed.",
    },
  ],
  honors: [
    { year: "2004", name: "APS Division of Atomic, Molecular and Optical Physics thesis award" },
    { year: "2004", name: "William L. McMillan Award, University of Illinois" },
    { year: "2005", name: "Otto Klung–Weberbank Award" },
    { year: "2007", name: "Alfred P. Sloan award" },
    { year: "2011", name: "MacArthur Foundation Fellowship" },
    { year: "2012", name: "AAAS Newcomb Cleveland Prize" },
    { year: "2013", name: "I. I. Rabi Prize in Atomic, Molecular and Optical Physics (APS)" },
    { year: "2013", name: "BEC Award" },
    { year: "2017", name: "Fellow of the American Physical Society" },
    { year: "2018", name: "Vannevar Bush Faculty Fellowship" },
  ],
  publications: [
    { title: "Quantum phase transition from a superfluid to a Mott insulator in a gas of ultracold atoms", year: "2002", venue: "Nature 415 (full text posted to arXiv in 2025)", url: "https://arxiv.org/abs/2506.21303" },
    { title: "A molecular Bose-Einstein condensate emerges from a Fermi sea", year: "2003", venue: "Nature 426 (listed in the CV as “Emergence of a Molecular Bose-Einstein Condensate from a Fermi Gas”)", url: "https://arxiv.org/abs/cond-mat/0311172" },
    { title: "A quantum gas microscope - detecting single atoms in a Hubbard regime optical lattice", year: "2009", venue: "Nature 462 (arXiv title; the CV lists the published paper as “A Quantum Gas Microscope for Imaging Individual Atoms in a Hubbard Regime Optical Lattice”)", url: "https://arxiv.org/abs/0908.0174" },
    { title: "Probing the superfluid to Mott insulator transition at the single atom level", year: "2010", venue: "Science 329", url: "https://arxiv.org/abs/1006.0754" },
    { title: "Measuring entanglement entropy in a quantum many-body system", year: "2015", venue: "Nature 528, 77–83 (arXiv title: “Measuring entanglement entropy through the interference of quantum many-body twins”)", url: "https://arxiv.org/abs/1509.01160" },
    { title: "Quantum thermalization through entanglement in an isolated many-body system", year: "2016", venue: "Science 353", url: "https://arxiv.org/abs/1603.04409" },
    { title: "A cold-atom Fermi-Hubbard antiferromagnet", year: "2017", venue: "Nature 545, 462–466 (arXiv title: “Experimental realization of a long-range antiferromagnet in the Hubbard model with ultracold atoms”)", url: "https://arxiv.org/abs/1612.08436" },
    { title: "Probing many-body dynamics on a 51-atom quantum simulator", year: "2017", venue: "Nature 551, 579–584", url: "https://arxiv.org/abs/1707.04344" },
  ],
  legacy: [
    "The quantum gas microscope changed what counts as a measurement in cold-atom physics. Before 2009, lattice experiments mostly inferred correlations from images of whole expanded clouds. After it, groups could record snapshots of every site, then compute correlations, defects and order directly from those snapshots. The 2010, 2015, 2016 and 2017 papers in this profile all rest on that capability.",
    "The twin-copy method gave experimenters a way to measure entanglement entropy in an itinerant many-body system without full state reconstruction. Its use to study thermalisation tied a laboratory measurement to a question from the foundations of statistical mechanics: how a pure quantum state can look thermal to any small observer.",
    "With a fermion microscope, the group brought the Fermi-Hubbard model into a regime where long-range antiferromagnetic correlations span the sample and where doping can be varied, a regime the 2017 abstract describes as one where numerical methods become intractable. That made cold-atom microscopes a tool for testing theory, not only for confirming it.",
    "Through joint work with the Lukin and Vuletić groups on Rydberg atom arrays, and through his named role as a QuEra scientific co-founder, the experimental line he helped build connects to programmable neutral-atom quantum processors. The 2025 continuous-operation paper, with over 3,000 atoms running for over two hours, shows that collaboration still active.",
  ],
  misconceptions: [
    {
      myth: "The quantum gas microscope counts exactly how many atoms are on each site.",
      fact: "In the 2009 and 2010 papers it records parity. Imaging light drives collisions that remove atoms in pairs, so two atoms look like none and three look like one. The group used this as a feature, since parity reveals number fluctuations, but it is not a direct count.",
    },
    {
      myth: "Greiner led the 2002 superfluid to Mott insulator experiment alone.",
      fact: "He was first author of a five-author paper with Olaf Mandel, Tilman Esslinger, Theodor W. Hänsch and Immanuel Bloch, done during his doctorate in Hänsch’s group in Munich and Garching.",
    },
    {
      myth: "The 2017 antiferromagnet showed high-temperature superconductivity in a cold-atom system.",
      fact: "It showed antiferromagnetic order spanning an 80-site sample at T/t = 0.25, persisting to about 15% hole doping. It did not report superconductivity or pairing; it showed that a fermion microscope could reach the temperatures needed to probe that regime.",
    },
    {
      myth: "Atom-array simulators like these are general-purpose quantum computers.",
      fact: "The lattice experiments are analogue simulators of specific models. The 51-atom paper describes a programmable Ising-type model, and the 2025 continuous-operation paper calls its result a step towards fault-tolerant computers. Company statements about qubit counts, such as QuEra’s 2021 256-qubit claim, are claims by the company.",
    },
  ],
  faq: [
    {
      q: "What is a quantum gas microscope?",
      a: "It is an imaging system that detects individual atoms sitting on individual sites of an optical lattice while the atoms form a many-body quantum state. Greiner’s 2009 version used an objective lens plus a hemispherical lens placed a few micrometres from the atoms, giving an effective numerical aperture of 0.8 and about 600 nm resolution, enough to separate sites 640 nm apart. The paper gives a detection fidelity of at least 98%.",
    },
    {
      q: "What did Greiner do in his PhD?",
      a: "From 2000 to 2003 he worked in Theodor Hänsch’s group at LMU Munich and the Max Planck Institute of Quantum Optics. His thesis, listed in his CV as “Ultracold Quantum Gases in Three-dimensional Optical Lattice Potentials”, earned summa cum laude. Its best-known result is the 2002 Nature paper, with Greiner as first author, that drove a Bose-Einstein condensate reversibly from a superfluid to a Mott insulator. He received the APS DAMOP thesis award in 2004.",
    },
    {
      q: "What is the difference between a superfluid and a Mott insulator in a lattice?",
      a: "In a superfluid, atoms tunnel freely and each one is spread over many sites with a common phase, so a released cloud shows sharp interference peaks. In a Mott insulator, the energy cost U of putting two atoms on one site beats the tunnelling energy J, so each site holds a fixed number of atoms and there is no phase relation between sites. The 2002 experiment switched between them by changing the lattice depth, which changes U/J.",
    },
    {
      q: "How can two copies of a quantum state measure entanglement?",
      a: "If two identical copies are interfered, like two photons on a beam splitter, the product of atom-number parities measured afterwards equals the purity Tr(ρ²) of the region measured. Purity gives the second-order Rényi entropy, −log of the purity. In the 2015 experiment, small parts of a four-site superfluid chain had higher entropy than the whole chain, which can happen only if those parts are entangled with one another.",
    },
    {
      q: "What did the 2016 thermalisation experiment find?",
      a: "Six atoms on six sites were suddenly allowed to tunnel and interact. The whole chain stayed nearly pure, but small subsystems became mixed through entanglement, and their entropy matched what a thermal ensemble predicts. Single-site atom-number distributions agreed with thermal ensembles with fidelity above 99%. The authors connect this to the eigenstate thermalisation hypothesis and note weaker agreement for some ensembles on three-site subsystems.",
    },
    {
      q: "Why simulate the Fermi-Hubbard model with atoms?",
      a: "The model, of spin-up and spin-down fermions hopping on a lattice and repelling each other on the same site, is studied as a possible description of high-temperature superconductors, but it is very hard to solve numerically away from one particle per site. Atoms in a lattice obey the same rules with tunable parameters. In 2017 Greiner’s group realised it with lithium-6 at U/t = 7.2 and saw antiferromagnetic order to about 15% hole doping.",
    },
    {
      q: "What is Greiner’s connection to QuEra Computing?",
      a: "QuEra’s launch press release of 17 November 2021 names Mikhail Lukin, Markus Greiner and Vladan Vuletić as scientific co-founders, alongside others including chief executive Alex Keesling and chief technology officer Nathan Gemelke. The release claims a completed 256-qubit device and a $17 million funding round. Those statements are the company’s claims. Greiner’s academic papers with Lukin and Vuletić on Rydberg atom arrays, such as the 2017 51-atom simulator, are the published research behind that collaboration.",
    },
    {
      q: "What is Greiner’s nationality?",
      a: "The sources we opened do not state it, and neither do they give his date or place of birth, so we do not guess. What they do show is where his career took place: school from 1980 to 1993 and university studies from 1994 to 2003 in Munich, Germany, then a postdoctoral position at JILA in Boulder, Colorado, from 2003 and the Harvard physics faculty in Cambridge, Massachusetts, from 2005.",
    },
  ],
  famousQuote: {
    text: "We hope this ultracold atom model system can provide answers to some of these important questions",
    source: "Markus Greiner, quoted in the Harvard Gazette, 5 November 2009, on the quantum gas microscope and open questions about high-temperature superconductors",
  },
  related: [
    { label: "Hubbard model", href: "/dictionary/hubbard-model" },
    { label: "Quantum simulator", href: "/dictionary/quantum-simulator" },
    { label: "Neutral-atom qubit", href: "/dictionary/neutral-atom-qubit" },
    { label: "Optical tweezers", href: "/dictionary/optical-tweezers" },
    { label: "Rydberg blockade", href: "/dictionary/rydberg-blockade" },
    { label: "Entanglement entropy", href: "/dictionary/entanglement-entropy" },
    { label: "Purity of a quantum state", href: "/dictionary/purity" },
    { label: "Eigenstate thermalisation", href: "/dictionary/eigenstate-thermalization" },
    { label: "QuEra Computing", href: "/companies/quera" },
    { label: "Neutral atom lab", href: "/neutral-atom-lab" },
  ],
  relatedPeople: ["immanuel-bloch", "mikhail-lukin", "peter-zoller", "ignacio-cirac", "antoine-browaeys"],
  reviewed: "December 2026",
  sources: [
    { title: "Markus Greiner, curriculum vitae (Harvard Department of Physics)", url: "https://www.physics.harvard.edu/resource/cvgreinerpdf", note: "School in Munich 1980–1993 and Abitur, LMU diploma 1994–2000 with distinction and diploma thesis title, PhD 2000–2003 summa cum laude in the Hänsch group and thesis title, every position with years, honours with years, and journal volumes of selected papers. No birth date, birthplace or nationality given." },
    { title: "MacArthur Foundation: Markus Greiner, Class of 2011", url: "https://www.macfound.org/fellows/class-of-2011/markus-greiner", note: "Fellowship year, age 38 at the award, Cambridge, Massachusetts, associate professor at the time, and the foundation’s description of the work on ultracold atoms in two-dimensional lattices." },
    { title: "Harvard Gazette: Quantum gas microscope created (5 November 2009)", url: "https://news.harvard.edu/gazette/story/2009/11/quantum-gas-microscope-created/", note: "Publication week, co-authors, 640 nm spacing, temperature of about 5 billionths of a degree, tens of thousands of atoms, and Greiner’s quoted words used here." },
    { title: "Greiner, Mandel, Esslinger, Hänsch and Bloch, Quantum phase transition from a superfluid to a Mott insulator (arXiv record of the Nature paper)", url: "https://arxiv.org/abs/2506.21303", note: "Abstract and DOI, plus the full text via its ar5iv rendering: atom number, 852 nm lattice, site count, transition near 12–13 E_r, U/J estimates, ramp and coherence restoration times." },
    { title: "Greiner, Regal and Jin, A molecular Bose-Einstein condensate emerges from a Fermi sea (arXiv)", url: "https://arxiv.org/abs/cond-mat/0311172", note: "Authors, 7 November 2003 posting and abstract, plus the full text via ar5iv: potassium-40 states, resonance at 202.1 G and width, sweep values, conversion fraction, T/T_F threshold, molecule numbers, scattering length formula and binding energy." },
    { title: "Bakr, Gillen, Peng, Fölling and Greiner, A quantum gas microscope (arXiv abstract and PDF)", url: "https://arxiv.org/abs/0908.0174", note: "Authors, 3 August 2009 posting, abstract and Nature DOI, plus the PDF: NA 0.55 and 0.8, about 600 nm resolution, 640 nm spacing, imaging lattice depth, photon rate and collection efficiency, exposures, 98% fidelity bound and pair loss." },
    { title: "Bakr et al., Probing the superfluid to Mott insulator transition at the single atom level (arXiv)", url: "https://arxiv.org/abs/1006.0754", note: "Authors, June 2010 posting, Science DOI and abstract, plus the full text via ar5iv: 680 nm square lattice, U/J of 16.7, shell atom numbers, T/U and 1.8 nK, defect probability, detection probability and formation time constants." },
    { title: "Islam et al., Measuring entanglement entropy through the interference of quantum many-body twins (arXiv)", url: "https://arxiv.org/abs/1509.01160", note: "Authors, 3 September 2015 posting, Nature 528 journal reference and abstract, plus full text via ar5iv: 2 × 4 plaquette, tunnelling rate, beam-splitter timing, P(1,1), purity values and post-selection fraction." },
    { title: "Kaufman et al., Quantum thermalization through entanglement in an isolated many-body system (arXiv)", url: "https://arxiv.org/abs/1603.04409", note: "Authors, March 2016 posting, Science DOI and abstract, plus full text via ar5iv: six atoms on six sites, J and U values, 462-state Hilbert space, single-site fidelity above 99% and limits of ensemble agreement." },
    { title: "Mazurenko et al., Experimental realization of a long-range antiferromagnet in the Hubbard model with ultracold atoms (arXiv)", url: "https://arxiv.org/abs/1612.08436", note: "Authors, December 2016 posting, DOI and abstract, plus full text via ar5iv: lithium-6, 569 nm spacing, t, U and U/t, T/t of 0.25, correlation length, about 80 sites, doping limit, entropy-redistribution method and QMC comparison." },
    { title: "Bernien et al., Probing many-body dynamics on a 51-atom quantum simulator (arXiv abstract)", url: "https://arxiv.org/abs/1707.04344", note: "Full author list with Greiner, Vuletić and Lukin as senior authors, July 2017 posting, DOI, and the abstract’s claims on up to 51 qubits, ordered phases and persistent oscillations after a quench." },
    { title: "Chiu et al., Continuous operation of a coherent 3,000-qubit system (arXiv abstract)", url: "https://arxiv.org/abs/2506.20660", note: "Author list, June 2025 posting and May 2026 revision, Nature 646 pages 1075–1080, and the abstract’s figures: conveyor belts, 300,000 atoms per second, 30,000 qubits per second, over 3,000 atoms for over two hours." },
    { title: "QuEra Computing press release: Harvard and MIT scientists launch QuEra Computing (17 November 2021)", url: "https://www.quera.com/press-releases/harvard-and-mit-scientists-launch-quera-computing-inc-to-build-quantum-computers-for-todays-impossible-problems", note: "Release date, named scientific co-founders including Greiner, CEO and CTO, $17 million round, and the company’s own claims about a 256-qubit device and gate speeds, which we label as claims." },
  ],
};
