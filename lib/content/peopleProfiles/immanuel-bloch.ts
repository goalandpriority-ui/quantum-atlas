import type { Person } from "../people";

export const person: Person = {
  slug: "immanuel-bloch",
  name: "Immanuel Bloch",
  born: "1972",
  birthplace: "Fulda, Germany",
  nationality: "Not stated in the sources we opened; born in Fulda, his whole academic career has taken place in Germany (Bonn, Munich, Mainz and Garching), apart from a 1997–1998 research stay at Stanford University in the United States",
  field: "Experimental physics: ultracold atoms in optical lattices and quantum simulation",
  affiliations: [
    "Max Planck Institute of Quantum Optics (MPQ), Garching",
    "Ludwig-Maximilians-Universität (LMU) Munich",
    "Johannes Gutenberg University Mainz (2003–2009)",
    "Munich Center for Quantum Science and Technology (MCQST)",
  ],
  era: "experiments",
  shortBio:
    "Experimental physicist in Munich who turned clouds of ultracold atoms held in laser light into controllable quantum simulators of electrons in solids.",
  whyTheyMatter:
    "Bloch showed that a grid of laser light filled with ultracold atoms can behave like a clean, tunable model of a solid. In 2002 his team in Munich drove a gas of rubidium atoms from a superfluid, where every atom is spread over the whole lattice, into a Mott insulator, where each site holds a fixed number of atoms, and back again. That experiment made the Bose-Hubbard model, a lattice model proposed for such atoms by theorists in 1998, something one could switch on in a laboratory. Later his group imaged such lattices atom by atom. This line of work is now called analogue quantum simulation, and MPQ lattice research is the stated basis of planqc, a 2022 start-up that names him as a scientific advisor.",
  life: [
    { year: "1972", event: "Born on 16 November in Fulda." },
    { year: "1991", event: "Begins physics studies at the University of Bonn (1991–1995)." },
    { year: "1995", event: "Starts diploma research in Bonn in the group of Dieter Meschede." },
    { year: "1997", event: "Research visit to Stanford University (1997–1998), hosted by Mark A. Kasevich." },
    { year: "2000", event: "Completes his PhD at LMU Munich with Theodor W. Hänsch (1998–2000) and becomes senior scientist at MPQ." },
    { year: "2002", event: "Nature publishes the observation of the superfluid to Mott insulator transition in an optical lattice; receives the Otto Hahn Medal of the Max Planck Society and moves to a senior scientist post at LMU." },
    { year: "2003", event: "Appointed full professor (C4) at Johannes Gutenberg University Mainz, at age 31; Nature publishes his team’s controlled collisions for multi-particle entanglement." },
    { year: "2005", event: "Receives the Gottfried Wilhelm Leibniz Prize of the German Research Foundation, the International Commission for Optics Prize and the Federal Order of Merit of Germany." },
    { year: "2008", event: "Becomes a scientific director at the Max Planck Institute of Quantum Optics in Garching." },
    { year: "2009", event: "Returns to Munich as full professor (W3) and chair at LMU." },
    { year: "2010", event: "His group, with Stefan Kuhr and colleagues, reports single-atom, single-site fluorescence imaging of a Mott insulator in Nature." },
    { year: "2011", event: "Elected to the Leopoldina, the German National Academy of Sciences; receives the EPS Senior Prize." },
    { year: "2013", event: "Receives the Körber European Science Prize and the International BEC Award." },
    { year: "2015", event: "Science publishes the group’s observation of many-body localization of fermions; elected Fellow of the American Physical Society." },
    { year: "2018", event: "Becomes spokesperson of the MCQST Excellence Cluster; elected to the Bavarian and Berlin-Brandenburg academies of sciences." },
    { year: "2025", event: "Elected an international member of the US National Academy of Sciences; receives the Micius Quantum Prize." },
  ],
  story: [
    {
      heading: "From Fulda to Bonn, and a year at Stanford",
      paras: [
        "Immanuel Bloch was born on 16 November 1972 (CV) in Fulda (Max Planck Society profile). He studied physics at the University of Bonn from 1991 to 1995. He then did his diploma research in Bonn, in the group of Dieter Meschede at the Institute for Applied Physics. The Max Planck profile gives the thesis title as “Stimulierte Lichtkräfte mit Pikosekunden Laserpulsen”, which translates roughly as stimulated light forces with picosecond laser pulses. The two official records give slightly different dates for this stage: the CV lists the diploma thesis as 1995–1996, while the Max Planck page lists the diploma as 1995–1997.",
        "The topic fits what came later. A light force is the push or pull a laser exerts on an atom, through absorbed and re-emitted photons or through the shift the light causes in the atom’s energy. Understanding such forces is the basic training for holding atoms in place with light alone.",
        "From 1997 to 1998 Bloch spent a research year at Stanford University, hosted by Mark A. Kasevich. The idea that matter waves can interfere, and that an interference pattern carries information about the phase of a quantum state, runs through Bloch’s doctoral work, whose title is about phase coherence, and through the 2002 experiment that made his name.",
      ],
    },
    {
      heading: "The Munich PhD: atom lasers and phase coherence",
      paras: [
        "Bloch did his doctorate at Ludwig-Maximilians-Universität Munich from 1998 to 2000 in the group of Theodor W. Hänsch. LMU’s news office describes Hänsch as a Nobel laureate. The thesis title, given on the Max Planck profile, is “Atomlaser und Phasenkohärenz atomarer Bose-Einstein-Kondensate”: atom lasers and the phase coherence of atomic Bose-Einstein condensates.",
        "A Bose-Einstein condensate is a gas cooled until a large share of its atoms occupy one quantum state and behave as a single wave. An atom laser is the matter-wave version of an optical laser: a beam of atoms let out of a condensate while keeping the condensate’s single, well-defined phase. If two parts of the gas have a fixed phase relationship, they can interfere, just as two beams from the same laser produce bright and dark fringes on a screen.",
        "Phase coherence is also one of the cleanest tests of whether a quantum gas is a superfluid, in which the phase at one end of the cloud is locked to the phase at the other. That test became the central diagnostic of the 2002 Mott insulator experiment.",
        "Bloch’s CV records that in 2000 he received a research prize from the LMU physics faculty and shared the Philip Morris Research Prize with Hänsch and Tilman Esslinger. He then worked as a senior scientist at MPQ (2000–2002) and LMU (2002–2003), which the Max Planck profile describes as project leader for ultracold quantum gases in the Hänsch group.",
      ],
    },
    {
      heading: "What an optical lattice is",
      paras: [
        "An optical lattice is a crystal made of light. Take a laser beam, reflect it back on itself, and the two counter-propagating waves form a standing wave: a fixed pattern of bright and dark planes spaced half a wavelength apart. If the laser frequency is tuned slightly below an atomic resonance (red detuning), atoms are drawn towards the bright planes, because the light lowers their energy there. Do this along three perpendicular directions and the bright spots form a cubic grid. Each spot is a tiny potential well, a lattice site, that can hold one or a few atoms.",
        "Three numbers describe a lattice: the spacing (half the wavelength), the well depth (set by laser intensity), and the recoil energy E_r, the kinetic energy an atom gains on absorbing one lattice photon. Depths are quoted in units of E_r because the physics depends on their ratio.",
        "The 2002 experiment used rubidium-87 atoms and an 852 nm lattice laser. The worked example turns those two facts into a spacing, a recoil energy and a vibration frequency inside one well, which can be checked against the paper’s stated trap frequency of about 30 kHz at 22 E_r.",
        "Unlike a real crystal, whose spacing is fixed by chemistry, an optical lattice can be made deeper or shallower in milliseconds.",
      ],
      worked: {
        title: "Lattice spacing, recoil energy and on-site vibration for rubidium-87 at 852 nm",
        steps: [
          "Lattice spacing: a = λ/2 = 852 nm / 2 = 426 nm.",
          "Mass of one rubidium-87 atom: m = 86.909 atomic mass units × 1.6605 × 10⁻²⁷ kg ≈ 1.443 × 10⁻²⁵ kg.",
          "Recoil energy: E_r = h² / (2 m λ²). With h = 6.626 × 10⁻³⁴ J s and λ = 852 × 10⁻⁹ m, E_r / h ≈ 3.16 kHz.",
          "Deep wells are close to harmonic. A standard textbook result gives the vibration frequency in one well as f = 2 × (E_r / h) × √(V₀ / E_r).",
          "At the maximum depth used, V₀ = 22 E_r: f ≈ 2 × 3.16 kHz × √22 ≈ 2 × 3.16 × 4.69 ≈ 29.7 kHz.",
          "The paper states a lattice trap frequency of about 30 kHz at 22 E_r, so the estimate agrees to within about 1%.",
        ],
      },
    },
    {
      heading: "The Bose-Hubbard model in plain language",
      paras: [
        "Once atoms sit in a lattice, two things can happen to them. An atom can tunnel to a neighbouring site, and two atoms on one site repel each other. Two energies summarise this. J, the tunnelling energy, measures how easily an atom hops to the next site. U, the on-site interaction energy, is the energy cost of putting two atoms on the same site. The Bose-Hubbard model is the simplest description that keeps only these two terms for bosonic atoms.",
        "The competition between J and U decides what the gas does. When tunnelling wins (J much larger than U), each atom spreads over many sites and all the atoms share one phase. That is a superfluid, and the number of atoms on any given site is uncertain. When repulsion wins (U much larger than J), atoms avoid sharing sites so strongly that each site ends up with a fixed whole number of atoms, typically one. The phase across the lattice becomes random. That is a Mott insulator: a state that would conduct if the particles did not repel each other, but which is frozen in place by that repulsion.",
        "The change between them is a quantum phase transition, driven not by temperature but by quantum fluctuations as U/J is tuned, even at absolute zero. The full text of the 2002 paper attributes the theory of this transition to Fisher and colleagues in 1989, and credits Jaksch and colleagues in 1998 with proposing that it could be seen with ultracold atoms in a periodic light potential.",
        "Depth controls the ratio: a deeper lattice raises the barrier between sites, which shrinks J roughly exponentially, while squeezing each atom into a smaller volume raises U. One knob, the laser intensity, therefore sweeps U/J over a wide range.",
        "The Mott insulator also has an energy gap: moving an atom onto an occupied neighbour costs roughly U. The 2002 paper states that when J is much smaller than U, the gap equals U.",
      ],
    },
    {
      heading: "2002: switching a gas between superfluid and insulator",
      paras: [
        "The paper, by Markus Greiner, Olaf Mandel, Tilman Esslinger, Theodor W. Hänsch and Immanuel Bloch, appeared in Nature volume 415, pages 39–44, in 2002, according to the publication list of MPQ’s Quantum Many Body Systems division. Greiner, Mandel, Hänsch and Bloch are listed with affiliations at LMU and MPQ, and Esslinger with ETH Zurich. The full text was posted to arXiv in June 2025, and that version is the one we read for numbers.",
        "The team started with a Bose-Einstein condensate of up to 2 × 10⁵ rubidium-87 atoms in the F = 2, m_F = 2 state, with no discernible thermal fraction. They ramped up a three-dimensional 852 nm lattice over 80 ms to a chosen depth of up to 22 E_r, then switched everything off and photographed the cloud after 15 ms of free flight.",
        "When the lattice was shallow, the picture showed sharp interference peaks: the atoms from different sites had a common phase, so their matter waves added up in fixed directions, like light diffracting from a grating. As the lattice was made deeper, the peaks faded into a blurred cloud. The paper places the transition between about 12 and 13 E_r, and gives U/J ≈ 36 at 13 E_r from a band structure calculation. Theory puts the critical point at U/J ≈ 5.8 × z, where z, the number of nearest neighbours, is six for a cubic lattice.",
        "The decisive test was reversibility. Vanishing peaks alone could mean the gas had simply heated up. Instead, when the lattice was lowered back to 9 E_r, the coherence came back within about 4 ms, and the peaks reached their steady width within about 14 ms. The paper notes that the tunnelling time at 9 E_r is about 2 ms. Coherence returning within a few tunnelling times showed a different but well-defined ground state, and the abstract states that the team could switch reversibly between the two.",
        "They also probed the gap. A magnetic field gradient applied for 300 µs tilted the lattice; when the energy step between neighbours matched the cost of a doubly occupied site, the gas absorbed energy. In the Mott regime this happened only at specific gradients, the fingerprint of a gapped spectrum.",
      ],
      table: {
        caption: "Key parameters of the 2002 superfluid to Mott insulator experiment (from the paper’s full text)",
        head: ["Quantity", "Value in the paper"],
        rows: [
          ["Atom and internal state", "Rubidium-87, F = 2, m_F = 2"],
          ["Condensate size", "Up to 2 × 10⁵ atoms"],
          ["Lattice wavelength", "852 nm"],
          ["Lattice beam waist", "125 µm"],
          ["Maximum depth", "22 E_r"],
          ["Transition depth", "About 12–13 E_r"],
          ["U/J at 13 E_r", "About 36"],
          ["Occupied lattice sites", "More than 150,000 (about 65 along one direction)"],
          ["Atoms per site at centre", "Up to about 2.5"],
          ["Time of flight before imaging", "15 ms"],
        ],
      },
    },
    {
      heading: "Checking the 2002 numbers yourself",
      paras: [
        "The paper prints enough numbers to check two claims by multiplication: that the transition depth fits theory, and that the cloud covered as many sites as stated.",
        "These checks are also a reminder of what the experiment was and was not. The atoms sat in a harmonic trap as well as in the lattice, because the Gaussian laser beams are brightest at their centre. The paper notes that the beam profile adds a harmonic confinement of 65 Hz at 22 E_r. That means the density was highest in the middle and fell towards the edges. Up to about 2.5 atoms sat on central sites, and fewer towards the edges. So the gas was not one uniform Mott insulator but a set of regions, with different fillings, each crossing the transition at a slightly different point. The images were also taken after time of flight, which shows momentum and phase coherence averaged over the whole cloud, not what happens site by site.",
        "The 2002 paper did not resolve single atoms and did not demonstrate any computation. Its claim was narrower and firmer: a controllable, reversible quantum phase transition in a clean many-body system.",
      ],
      worked: {
        title: "Critical point and site count for the 2002 lattice",
        steps: [
          "Theory quoted in the paper: (U/J) critical ≈ 5.8 × z, with z = 6 nearest neighbours in a simple cubic lattice.",
          "So (U/J) critical ≈ 5.8 × 6 = 34.8.",
          "The paper’s band-structure value at 13 E_r is U/J ≈ 36, just above 34.8. That fits the observation that the transition lies between about 12 and 13 E_r.",
          "Site count: the paper says about 65 lattice sites lie along one direction of the cloud.",
          "If the cloud were a cube 65 sites wide, it would hold 65³ = 274,625 sites.",
          "The cloud is roughly a sphere, not a cube. A sphere of diameter d holds π/6 × d³ of the cube’s volume: π/6 × 274,625 ≈ 143,800 sites.",
          "The paper states “more than 150,000 lattice sites”, the same order of magnitude as this rough sphere estimate. A slightly wider or less round cloud closes the gap.",
        ],
      },
    },
    {
      heading: "2003: collisions as an array of quantum gates",
      paras: [
        "A year later the Munich team turned to quantum information. The paper “Controlled collisions for multi-particle entanglement of optically trapped atoms”, by Olaf Mandel, Markus Greiner, Artur Widera, Tim Rom, Theodor W. Hänsch and Immanuel Bloch, appeared in Nature volume 425, pages 937–940, in 2003, according to the MPQ publication list.",
        "The abstract does not describe the apparatus, so here is only the general principle of a collisional gate. Give each atom two internal states, a and b, as a qubit. If the a part of one atom is brought onto the same site as the b part of its neighbour, the two collide and pick up an extra phase from their interaction. Separate them again and the joint state carries a phase that depends on which states the atoms were in. That conditional phase is what a two-qubit gate needs.",
        "The abstract makes three claims. Controlled collisions between neighbouring atoms were realised. Because every pair of neighbours collides at the same time, they act as an array of quantum gates working in parallel, which can create highly entangled states in a single step whatever the size of the system. And the team observed a coherent evolution in which the atoms became entangled and then disentangled as the collisional phase grew.",
        "In textbook terms the extra phase is φ = U_ab × t / ħ for interaction energy U_ab and time t. At φ = π neighbours are maximally entangled in this scheme; at 2π the conditional phase is equivalent to none, and the atoms disentangle.",
        "The experiment did not read out individual atoms, so it showed the collective signal of many parallel gates rather than the entanglement of particular pairs. That gap between global control and single-site access is one reason the later quantum gas microscope mattered.",
      ],
    },
    {
      heading: "Mainz, Garching and LMU: building a research base",
      paras: [
        "In 2003, aged 31 according to LMU, Bloch took a C4 chair at Johannes Gutenberg University Mainz, where the Max Planck profile lists him as head of a group called QUANTUM / EXAKT. He held it until 2009.",
        "In 2005 the German Research Foundation (DFG) awarded him the Gottfried Wilhelm Leibniz Prize, and in the same year he received the International Commission for Optics Prize and the Federal Order of Merit of Germany, according to his CV. In 2008 he became a scientific director at the Max Planck Institute of Quantum Optics in Garching, and in 2009 he returned to Munich as a full professor (W3) and chair at LMU. He has held both posts since.",
        "The CV also records administrative roles, listed in the table below, and a seat on the advisory board of Munich Quantum Valley since 2021.",
        "His CV also lists two teaching prizes, the student-awarded Goldener Sommerfeld (2017) and the Lehrpreis Bayern (2018). Academy memberships followed: the Leopoldina in 2011, the Bavarian and Berlin-Brandenburg academies in 2018, and the US National Academy of Sciences as an international member in 2025. LMU’s announcement of the NAS election (30 April 2025) notes that the academy has about 560 international members.",
      ],
      table: {
        caption: "Positions held by Immanuel Bloch, as listed on his CV",
        head: ["Years", "Position", "Institution"],
        rows: [
          ["2000–2002", "Senior scientist", "Max Planck Institute of Quantum Optics"],
          ["2002–2003", "Senior scientist", "LMU Munich"],
          ["2003–2009", "Full professor (C4), chair", "Johannes Gutenberg University Mainz"],
          ["2008–present", "Scientific director", "Max Planck Institute of Quantum Optics"],
          ["2009–present", "Full professor (W3), chair", "LMU Munich"],
          ["2012–present", "Vice-dean, Faculty of Physics", "LMU Munich"],
          ["2012–2014, 2020–2021, 2024", "Managing director", "Max Planck Institute of Quantum Optics"],
          ["2018–present", "Spokesperson", "MCQST Excellence Cluster"],
        ],
      },
    },
    {
      heading: "2010: seeing every atom in the lattice",
      paras: [
        "The 2002 images showed the whole cloud after release, not which sites were occupied. In 2010 Jacob Sherson, Christof Weitenberg, Manuel Endres, Marc Cheneau, Immanuel Bloch and Stefan Kuhr reported fluorescence imaging of a bosonic Mott insulator with single-atom and single-site resolution. The paper appeared in Nature volume 467, pages 68–72, according to the MPQ list.",
        "The lattice in this experiment had a spacing of 532 nm, made with 1064 nm light. A microscope objective with a numerical aperture of 0.68 collected the light. For imaging, the lattice was made very deep, about 300 µK along all three directions, so atoms stayed put while illuminated for 900 ms. Each atom scattered photons at about 60 kHz in total, and the optics caught a fraction of them, about 5,000 photons per atom.",
        "One subtlety changes how the pictures read. When two atoms share an illuminated site, light-assisted collisions remove both at once, so the camera records only whether a site holds an odd or even number of atoms. This parity imaging makes a perfect n = 2 Mott plateau look as dark as empty space.",
        "The authors reconstructed the occupation of each site with a fidelity of about 99.5%, estimated from simulations, and measured about 1% atom loss during the exposure. With that, they could do something new: count defects one by one. The abstract reports Mott plateaus with near-zero entropy, separated by high-entropy rings only about one lattice site wide, and shows the Mott insulator melting through a proliferation of local defects as the temperature rises.",
      ],
      worked: {
        title: "Can this microscope resolve neighbouring sites?",
        steps: [
          "Imaging wavelength: 780 nm. Objective numerical aperture: NA = 0.68.",
          "Rayleigh resolution limit: 0.61 × λ / NA = 0.61 × 780 nm / 0.68 ≈ 700 nm. The paper quotes an optical resolution of about 700 nm.",
          "Lattice spacing: 532 nm. So the blur from one atom is larger than the distance to its neighbour.",
          "This is why the team needed a reconstruction step: with a known lattice grid and about 5,000 photons per atom, software can decide which sites are lit even though the spots overlap. The paper reports about 99.5% reconstruction fidelity.",
          "Photon budget check: about 60,000 scattered photons per second × 0.9 s ≈ 54,000 photons per atom.",
          "With a total detection efficiency of about 9%: 54,000 × 0.09 ≈ 4,900 photons, matching the paper’s figure of about 5,000.",
          "Parity rule: detected value = atom number mod 2. A site with 0 or 2 atoms reads dark; 1 or 3 reads bright. A perfect Mott plateau with n = 2 therefore appears as a dark disc.",
        ],
      },
    },
    {
      heading: "Reading temperature and entropy off a photograph",
      paras: [
        "Single-site pictures turned statements about the Mott insulator into numbers. At absolute zero every site in a plateau holds exactly the same number of atoms. At finite temperature, thermal excitations create defects: an empty site here, a doubly occupied site there. Counting those defects in one image, and comparing the radial profile of density and its variance with theory, gives the temperature and the entropy of that single realisation.",
        "The full text of the 2010 paper gives the results. For a Mott insulator with an n = 1 plateau, the fitted temperature was T = 0.090(5) U/k_B; for one with an n = 2 plateau, T = 0.074(5) U/k_B. Temperatures are in units of U, which sets the cost of defects. At the centre of the coldest n = 1 plateau, the probability that a site held exactly one atom was 99.7(1)%. The entropy per particle was S/(N k_B) = 0.34(2), for a total of S/k_B = 200(13) in a sample of about 600 atoms.",
        "The team also heated the sample on purpose and watched the plateaus erode. The paper puts the melting temperature at about 0.2 U/k_B, and shows a series at 0.17, 0.20 and 0.25 U/k_B in which defects multiply until the plateau structure disappears.",
        "A thermometer that works site by site matters because temperature limits which phases a lattice simulator can reach; experimenters can now measure it directly rather than infer it from fits to blurred clouds.",
        "The samples were small: the paper’s Mott insulators held about 300 and 610 atoms.",
      ],
    },
    {
      heading: "2015: when disorder stops a quantum gas from forgetting",
      paras: [
        "Most isolated systems, left alone, forget where they started and settle into thermal equilibrium. Many-body localisation is the proposal that some interacting systems with enough disorder never do: local memory of the initial state survives. In 2015 an observation of this effect appeared in Science volume 349, pages 842–845, by Michael Schreiber, Sean Hodgman, Pranjal Bordia, Henrik Lüschen, Mark Fischer, Ronen Vosk, Ehud Altman, Ulrich Schneider and Immanuel Bloch.",
        "The experiment used fermions, potassium-40 atoms in an equal mixture of two internal states, about 25,000 to 30,000 atoms per state at 0.24 of the Fermi temperature. They moved in one-dimensional tubes along a 532 nm primary lattice with a weaker 738 nm lattice on top. Because 532/738 is not a simple fraction, the combined pattern never repeats, giving a quasi-random landscape of tunable disorder strength Δ. Without interactions this is the Aubry-André model, which localises all particles when Δ exceeds twice the tunnelling energy J.",
        "The team first prepared a charge density wave, with atoms only on even sites, then released it into the quasi-random lattice and measured how many atoms stayed on even versus odd sites. The imbalance I = (N_even − N_odd)/(N_even + N_odd) starts near 1 and decays to 0 if the system thermalises.",
        "The abstract reports that weak disorder led to thermalising dynamics that erased the density wave, while above a critical disorder a finite imbalance persisted and acted as an order parameter for localisation. Both the stationary imbalance and the critical disorder depended on the interaction strength, in agreement with numerical simulations. The full text adds that interactions with |U/J| up to 6 did not significantly affect localisation, and that moderate interactions raised the critical disorder above the non-interacting value.",
        "The limits are worth stating. The disorder was quasi-periodic rather than random, the system was one-dimensional, and the stationary imbalance was averaged over roughly 14 to 21 tunnelling times; the full text also reports a slow decay over several hundred. ‘Never thermalises’ is a claim about infinite time that no experiment can check directly. The measurement was global, summed over many tubes, and entanglement itself was not measured, although the abstract links the interaction dependence to the slow growth of entanglement expected in theory.",
      ],
      worked: {
        title: "Imbalance and time scales in the 2015 localisation experiment",
        steps: [
          "Quasi-periodicity: β = λ_primary / λ_disorder = 532 nm / 738 nm ≈ 0.7209. The paper gives β ≈ 0.721. Because β is not a ratio of small whole numbers, the pattern does not repeat over the length of a tube.",
          "Imbalance example: suppose 900 atoms sit on even sites and 100 on odd sites. Then I = (900 − 100)/(900 + 100) = 800/1000 = 0.8.",
          "A thermalised state (500 and 500) gives I = 0. The paper reports an initial imbalance of at least about 0.9.",
          "Non-interacting threshold: the Aubry-André model localises when Δ/J > 2.",
          "Time unit: the paper measures time in tunnelling times τ = ħ/J. It averages the stationary imbalance at 13.7τ, 17.1τ and 20.5τ.",
          "Rough size of τ (our estimate, not a figure from the paper): for potassium-40 at 532 nm, E_r/h ≈ 17.6 kHz. A standard deep-lattice approximation, J ≈ (4/√π) E_r (V₀/E_r)^(3/4) exp(−2√(V₀/E_r)), gives J/h ≈ 660 Hz at the paper’s primary depth of 8.0 E_r.",
          "Then τ = ħ/J = 1/(2π × 660 Hz) ≈ 0.24 ms, so 20.5τ is about 4.9 ms. The real lattice includes the disorder potential, so this is only an order-of-magnitude guide.",
        ],
      },
    },
    {
      heading: "Hidden order in doped Hubbard chains, and early signs of stripes",
      paras: [
        "In the Fermi-Hubbard model, spin-up and spin-down fermions hop on a lattice and repel when they share a site. Removing some particles, called hole doping, changes its behaviour, and the LMU news office notes that some of the correlations seen in doped cold-atom versions resemble those in certain high-temperature superconductors.",
        "In 2017 Timon Hilker, Guillaume Salomon, Fabian Grusdt, Ahmed Omran, Martin Boll, Eugene Demler, Immanuel Bloch and Christian Gross reported in Science volume 357, pages 484–488, that hole-doped Fermi-Hubbard chains carry hidden antiferromagnetic order. In one dimension a moving hole separates the spin pattern on its two sides, so ordinary spin correlations look washed out. The team measured non-local ‘string’ correlations that account for the holes between two spins. According to the abstract, these revealed a hidden finite-range antiferromagnetic order, which the authors attribute to spin-charge separation, the one-dimensional effect in which an electron’s spin and charge move independently.",
        "A plain picture: write an antiferromagnet as up, down, up, down, then remove one particle to get up, down, hole, up, down. Across the hole the pattern looks broken; delete the hole from the list and it reads up, down, up, down again. The string correlator does that bookkeeping, which needs a microscope that sees spins and holes on every site.",
        "In January 2025 LMU reported a related step in Nature. A team led by research group leader Timon Hilker, with Bloch among the co-authors, used a lithium quantum gas microscope in a mixed-dimensional geometry where holes can move in only one direction while spins stay two-dimensional. They found long-range correlations between holes that indicate bunching, with fragments of two to five aligned holes that may be early signs of stripe formation. The press release is careful about limits: the structures are fragmentary, they appear at temperatures well above those of the much-debated stripe phase, and superconductivity has not yet been tested in this system.",
      ],
    },
    {
      heading: "Analogue simulators, quantum computers and planqc",
      paras: [
        "Bloch’s experiments are analogue quantum simulations. A digital quantum computer breaks a problem into logic gates and needs error correction for long programmes. An analogue simulator is a physical system whose natural evolution follows the model of interest: lattice atoms do not run an algorithm for the Hubbard model, they obey it. The LMU news office, announcing his NAS election, describes him as having helped establish quantum simulation using ultracold atoms in optical lattices.",
        "An analogue simulator handles many particles at once without compiling anything into gates, but it simulates only models close to its own physics, its errors are not corrected, and its answers for large systems are hard to check. Bloch’s 2007 review with Jean Dalibard and Wilhelm Zwerger, “Many-body physics with ultracold gases”, set out the many-body problems the field could address: the Mott-Hubbard transition, strongly interacting gases in one and two dimensions, rapidly rotating gases in the lowest Landau level, and strongly correlated fermions in lattices and near Feshbach resonances.",
        "According to an MPQ announcement dated 30 June 2022, scientists from MPQ and LMU founded a company called planqc in April 2022, saying it builds on fundamental research at MPQ. Bloch is not among the founders named; the announcement says the team is supported by scientific advisors Immanuel Bloch and J. Ignacio Cirac, both MPQ directors. It reported a financing round of 4.6 million euros led by UVC Partners and Speedinvest.",
        "The company’s statements in that announcement are claims, not demonstrated results. planqc said it is building a highly scalable quantum computer that operates at room temperature using atoms trapped in optical lattices, and described its approach as the fastest way to scale to thousands of qubits. Co-founder Johannes Zeiher added that MPQ routinely traps and controls more than 2,000 atoms in its lattice simulators, which describes laboratory work, not a planqc product. The sources we opened report no delivered or benchmarked planqc machine.",
      ],
      table: {
        caption: "Selected experiments from Bloch’s groups, as described in the papers and press releases we opened",
        head: ["Year", "Result", "Venue", "System and a key number"],
        rows: [
          ["2002", "Superfluid to Mott insulator transition", "Nature 415, 39–44", "Rubidium-87; transition near 12–13 E_r"],
          ["2003", "Controlled collisions for entanglement", "Nature 425, 937–940", "Parallel gates between neighbouring atoms"],
          ["2010", "Single-site imaging of a Mott insulator", "Nature 467, 68–72", "532 nm spacing; about 99.5% reconstruction fidelity"],
          ["2015", "Many-body localisation of fermions", "Science 349, 842–845", "Potassium-40; β ≈ 0.721"],
          ["2017", "Hidden order in doped Hubbard chains", "Science 357, 484–488", "String correlators via microscopy"],
          ["2025", "Individual stripe fragments", "Nature (2025)", "Lithium; fragments of 2–5 holes"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Superfluid to Mott insulator transition in an optical lattice",
      year: "2002",
      description:
        "With Greiner, Mandel, Esslinger and Hänsch, Bloch loaded a rubidium-87 condensate into a three-dimensional lattice and tuned its depth up to 22 recoil energies. Interference peaks vanished near 12–13 recoil energies and returned within milliseconds when the lattice was lowered, showing a reversible quantum phase transition. Gradient pulses revealed the gapped excitation spectrum of the Mott insulator. The result turned the Bose-Hubbard model into a laboratory system with tunable parameters.",
    },
    {
      title: "Parallel entangling collisions between neighbouring atoms",
      year: "2003",
      description:
        "The Munich team realised controlled collisions between neighbouring atoms in an optical lattice. Every pair collided at once, so the lattice acted as an array of quantum gates. The abstract reports a coherent cycle of entangling and disentangling as the collisional phase grew, and argues that such collisions can create highly entangled states in a single step whatever the system size.",
    },
    {
      title: "Quantum gas microscope with single-site resolution",
      year: "2010",
      description:
        "With Sherson, Weitenberg, Endres, Cheneau and Kuhr, Bloch imaged a bosonic Mott insulator atom by atom in a lattice of 532 nm spacing. A 0.68 numerical aperture objective collected about 5,000 photons per atom, and reconstruction reached about 99.5% fidelity. Parity imaging showed Mott plateaus, one-site-wide rings between them, and defect-driven melting, and gave temperature and entropy from single images.",
    },
    {
      title: "Observation of many-body localisation",
      year: "2015",
      description:
        "In a one-dimensional quasi-random lattice built from 532 nm and 738 nm light, potassium-40 fermions started in a density wave and were left to evolve. Below a critical disorder the pattern washed out; above it a finite imbalance survived, acting as an order parameter for localisation. Both the surviving imbalance and the critical disorder depended on interactions, in agreement with numerical simulations.",
    },
    {
      title: "Hidden antiferromagnetic order in doped Hubbard chains",
      year: "2017",
      description:
        "Using fermionic quantum gas microscopy, Bloch’s group with Christian Gross and colleagues measured non-local string correlations in hole-doped Fermi-Hubbard chains. Ordinary spin correlations looked weakened by the holes, but string correlators that skip over holes revealed a finite-range antiferromagnetic order. The authors attribute this to spin-charge separation, and suggested extending the method to higher dimensions.",
    },
  ],
  honors: [
    { year: "2000", name: "Philip Morris Research Prize (shared with T. W. Hänsch and T. Esslinger)" },
    { year: "2002", name: "Otto Hahn Medal, Max Planck Society" },
    { year: "2003", name: "Rudolf Kaiser Prize" },
    { year: "2005", name: "Gottfried Wilhelm Leibniz Prize, German Research Foundation (DFG)" },
    { year: "2005", name: "International Commission for Optics Prize" },
    { year: "2005", name: "Federal Order of Merit of Germany" },
    { year: "2011", name: "EPS Senior Prize; elected member of the Leopoldina" },
    { year: "2013", name: "Körber European Science Prize; International BEC Award; Hector Science Prize" },
    { year: "2015", name: "Fellow of the American Physical Society" },
    { year: "2016", name: "Harvey Prize, Technion" },
    { year: "2018", name: "Elected to the Bavarian and Berlin-Brandenburg academies of sciences; Lehrpreis Bayern" },
    { year: "2021", name: "Bavarian Maximilian Order for Science and Art" },
    { year: "2022", name: "Clarivate Citation Laureate (quantum simulation)" },
    { year: "2023", name: "Zeiss Research Award" },
    { year: "2024", name: "Stern-Gerlach Medal, German Physical Society" },
    { year: "2025", name: "Micius Quantum Prize; international member, US National Academy of Sciences; Hightech Prize of the Bavarian Prime Minister" },
  ],
  publications: [
    { title: "Quantum phase transition from a superfluid to a Mott insulator in a gas of ultracold atoms", year: "2002", venue: "Nature 415, 39–44 (full text posted to arXiv in 2025)", url: "https://arxiv.org/abs/2506.21303" },
    { title: "Controlled collisions for multi-particle entanglement of optically trapped atoms", year: "2003", venue: "Nature 425, 937–940", url: "https://arxiv.org/abs/quant-ph/0308080" },
    { title: "Many-body physics with ultracold gases", year: "2007", venue: "arXiv preprint; Reviews of Modern Physics 80 (DOI 10.1103/RevModPhys.80.885)", url: "https://arxiv.org/abs/0704.3011" },
    { title: "Single-atom-resolved fluorescence imaging of an atomic Mott insulator", year: "2010", venue: "Nature 467, 68–72", url: "https://arxiv.org/abs/1006.3799" },
    { title: "Observation of many-body localization of interacting fermions in a quasirandom optical lattice", year: "2015", venue: "Science 349, 842–845", url: "https://arxiv.org/abs/1501.05661" },
    { title: "Revealing hidden antiferromagnetic correlations in doped Hubbard chains via string correlators", year: "2017", venue: "Science 357, 484–488", url: "https://arxiv.org/abs/1702.00642" },
  ],
  legacy: [
    "Lattice models such as Bose-Hubbard and Fermi-Hubbard describe particles hopping and repelling on a grid, and in solids their parameters are fixed by the material. The 2002 Munich experiment showed that a clean, tunable version could be built from atoms and light, and that its ground state could be switched at will. The later experiments described here follow the same template: prepare a gas, shape a lattice, tune a ratio of energies, read out a many-body state.",
    "The quantum gas microscope replaced averaged clouds with site-resolved snapshots and defect counts. The 2017 hidden-order result and the 2025 stripe fragments both depend on that capability, and both address questions about doped antiferromagnets that are hard to settle with classical computation alone.",
    "Bloch’s groups also helped show that cold atoms can test questions about thermalisation and memory in isolated quantum systems. The 2015 localisation experiment put a debated theoretical idea into a laboratory with tunable disorder and interactions, and was explicit about what its global, finite-time measurement could and could not show.",
    "His record also shows sustained institution-building: a Max Planck division since 2008, an LMU chair since 2009, repeated terms as MPQ managing director, and the MCQST spokesperson role since 2018.",
  ],
  misconceptions: [
    {
      myth: "Bloch built a general-purpose quantum computer.",
      fact: "His best-known experiments are analogue quantum simulations: atoms in a lattice are made to obey a chosen model, such as Bose-Hubbard or Fermi-Hubbard, and the result is measured. The 2003 controlled-collision experiment demonstrated parallel entangling operations, not a programmable computer. He is listed as a scientific advisor to planqc, whose quantum computer is a company claim.",
    },
    {
      myth: "The 2002 experiment photographed individual atoms becoming a Mott insulator.",
      fact: "The 2002 images were taken after 15 ms of free flight and showed interference peaks averaged over the whole cloud. Single-atom, single-site imaging came in 2010, in a separate experiment with Sherson, Weitenberg, Endres, Cheneau and Kuhr using a high numerical aperture microscope.",
    },
    {
      myth: "The 2015 experiment proved that the gas would never thermalise.",
      fact: "It showed that a finite density imbalance survived over the measured window, averaged around 14 to 21 tunnelling times, above a critical disorder, and that this depended on interactions as simulations predicted. No experiment can observe infinite time, the disorder was quasi-periodic rather than random, and the system was one-dimensional.",
    },
  ],
  faq: [
    {
      q: "Who is Immanuel Bloch?",
      a: "Immanuel Bloch is an experimental physicist who works with ultracold atoms in optical lattices. According to his CV he was born on 16 November 1972, and the Max Planck Society gives his birthplace as Fulda. He has been a scientific director at the Max Planck Institute of Quantum Optics in Garching since 2008 and a chair professor at LMU Munich since 2009. He is known for the 2002 superfluid to Mott insulator experiment and for quantum gas microscopy.",
    },
    {
      q: "What is Immanuel Bloch’s nationality?",
      a: "None of the sources we opened for this profile states his nationality, so we do not state one. What the sources do show is where his career took place: born in Fulda, he studied in Bonn, spent 1997–1998 at Stanford University in the United States, earned his PhD in Munich, held a chair in Mainz from 2003 to 2009, and has worked at MPQ in Garching and LMU Munich since then.",
    },
    {
      q: "What did the 2002 Mott insulator experiment show?",
      a: "It showed that a Bose-Einstein condensate of rubidium-87 atoms in a three-dimensional optical lattice can be driven from a superfluid, with phase coherence across the lattice, to a Mott insulator, with a fixed number of atoms on each site and an energy gap. The paper places the transition near 12–13 recoil energies, consistent with Bose-Hubbard theory, and shows that coherence returns within a few milliseconds when the lattice is lowered, so the transition is reversible.",
    },
    {
      q: "What is a quantum gas microscope?",
      a: "It is a high-resolution imaging system that can see individual atoms on individual lattice sites. In the 2010 MPQ experiment, a microscope objective with numerical aperture 0.68 collected fluorescence from atoms held in a deep lattice with 532 nm spacing. Because pairs of atoms on one site are lost during imaging, the picture records whether each site holds an odd or even number of atoms. Software reconstructed the occupation of each site with about 99.5% fidelity.",
    },
    {
      q: "What is many-body localisation and what did Bloch’s group find?",
      a: "Many-body localisation is the idea that some interacting quantum systems with strong disorder never forget their initial state. In 2015 Bloch’s group prepared potassium-40 fermions in an alternating pattern on a one-dimensional quasi-random lattice and measured how much of the pattern survived. With weak disorder it disappeared; above a critical disorder a finite imbalance remained. The surviving imbalance and the critical disorder depended on interaction strength, in line with numerical simulations.",
    },
    {
      q: "Is quantum simulation the same as quantum computing?",
      a: "They overlap but differ. A gate-based quantum computer runs programmes made of logic gates and needs error correction for long calculations. An analogue quantum simulator, like an atom-filled optical lattice, is built so that its own physics follows a target model, such as the Hubbard model. It can involve thousands of particles at once but is limited to models close to its native interactions, and its errors are not corrected. Bloch’s main experiments are analogue simulations.",
    },
    {
      q: "What is Bloch’s connection to the company planqc?",
      a: "An MPQ announcement dated 30 June 2022 says planqc was founded in April 2022 by scientists from MPQ and LMU, and that the team is supported by scientific advisors Immanuel Bloch and J. Ignacio Cirac. Bloch is not named among the founders in that announcement. The company claims it is building a scalable, room-temperature quantum computer from atoms in optical lattices; those are company claims, and the sources we opened do not report a delivered or benchmarked machine.",
    },
    {
      q: "What prizes has Immanuel Bloch received?",
      a: "His CV lists, among others, the Otto Hahn Medal (2002), the Leibniz Prize (2005), the Körber European Science Prize (2013), the Harvey Prize (2016), the Stern-Gerlach Medal (2024) and the Micius Quantum Prize (2025). He was named a Clarivate Citation Laureate in 2022 and elected an international member of the US National Academy of Sciences in 2025.",
    },
  ],
  related: [
    { label: "Hubbard model", href: "/dictionary/hubbard-model" },
    { label: "Quantum simulator", href: "/dictionary/quantum-simulator" },
    { label: "Neutral-atom qubit", href: "/dictionary/neutral-atom-qubit" },
    { label: "Magneto-optical trap", href: "/dictionary/magneto-optical-trap" },
    { label: "Hamiltonian simulation", href: "/dictionary/hamiltonian-simulation" },
    { label: "Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" },
    { label: "Neutral atom lab", href: "/neutral-atom-lab" },
    { label: "Comparing qubit platforms", href: "/learn/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom" },
  ],
  relatedPeople: ["peter-zoller", "ignacio-cirac", "richard-feynman", "mikhail-lukin", "antoine-browaeys", "hans-briegel"],
  reviewed: "December 2026",
  sources: [
    { title: "Immanuel Bloch, curriculum vitae (PDF on quantum-munich.de)", url: "https://www.quantum-munich.de/385628/immanuelblochcv.pdf", note: "Birth date (16 November 1972), studies in Bonn, Stanford visit with M. A. Kasevich, PhD with T. W. Hänsch, every position with dates, honours and memberships with years, committee and spokesperson roles. No birthplace, nationality or company role stated." },
    { title: "Max Planck Society researcher profile: Prof. Dr. Immanuel Bloch", url: "https://www.mpg.de/465966/quantum-optics-bloch", note: "Birth year and birthplace (1972, Fulda), diploma group of Dieter Meschede and thesis title, PhD thesis title, project leader roles in the Hänsch group, Mainz QUANTUM / EXAKT group from 2003, Körber Prize 2013." },
    { title: "MPQ Quantum Many Body Systems division, publication lists (year filters 2002, 2003, 2010, 2015 and 2017)", url: "https://www.mpq.mpg.de/4914387/publikationen?year=2002", note: "Journal, volume and page citations for the 2002, 2003, 2010, 2015 and 2017 papers; the page labels the list as that of MPQ’s Quantum Many Body Systems division. We opened the same page with each year filter." },
    { title: "Greiner, Mandel, Esslinger, Hänsch and Bloch, Quantum phase transition from a superfluid to a Mott insulator (arXiv record of the Nature paper)", url: "https://arxiv.org/abs/2506.21303", note: "Abstract and the full text (HTML version v1 of the same record, posted June 2025): atom number, species and state, 852 nm lattice, beam waist, depths, transition near 12–13 E_r, U/J values, site count, ramp and coherence times, gradient pulses, author affiliations." },
    { title: "Mandel et al., Controlled collisions for multi-particle entanglement of optically trapped atoms (arXiv abstract)", url: "https://arxiv.org/abs/quant-ph/0308080", note: "Authors, 14 August 2003 posting, abstract claims on parallel gate arrays, entanglement in one step and coherent entangling-disentangling evolution." },
    { title: "Bloch, Dalibard and Zwerger, Many-body physics with ultracold gases (arXiv abstract)", url: "https://arxiv.org/abs/0704.3011", note: "Authors, April 2007 posting, DOI pointing to Reviews of Modern Physics volume 80, and the list of topics the review covers." },
    { title: "Sherson et al., Single-atom-resolved fluorescence imaging of an atomic Mott insulator (arXiv abstract and full text)", url: "https://arxiv.org/abs/1006.3799", note: "Abstract, plus the full text of the same record read through its ar5iv rendering: 532 nm spacing, NA 0.68, about 700 nm resolution, 900 ms exposure, about 5,000 photons per atom, parity imaging, about 99.5% fidelity, temperatures, entropy and atom numbers." },
    { title: "Schreiber et al., Observation of many-body localization of interacting fermions in a quasi-random optical lattice (arXiv abstract and full text)", url: "https://arxiv.org/abs/1501.05661", note: "Authors and abstract, plus the full text via its ar5iv rendering: potassium-40 states, 532 and 738 nm lattices, β ≈ 0.721, imbalance definition, Δ/J = 2 threshold, atom numbers, temperature, lattice depths and evolution times." },
    { title: "Hilker et al., Revealing hidden antiferromagnetic correlations in doped Hubbard chains via string correlators (arXiv abstract)", url: "https://arxiv.org/abs/1702.00642", note: "Authors, February 2017 posting, DOI, and the abstract’s claims on string correlators, hidden finite-range antiferromagnetic order and spin-charge separation." },
    { title: "LMU news: Quantum simulation: First signs of stripe formation (17 January 2025)", url: "https://www.lmu.de/en/newsroom/news-overview/news/quantum-simulation-first-signs-of-stripe-formation.html", note: "Author list of the 2025 Nature paper, lithium quantum gas microscope in mixed dimensions, fragments of two to five holes, stated limits including that superconductivity has not been tested." },
    { title: "MPQ news: MPQ scientists start planqc to build highly scalable quantum computer (30 June 2022)", url: "https://www.mpq.mpg.de/6724523/06-planqc", note: "Founding date April 2022, named founding team, Bloch and Cirac as scientific advisors, 4.6 million euro round, and the company’s own claims, which we label as claims." },
    { title: "LMU news: Immanuel Bloch becomes member of US National Academy of Sciences (30 April 2025)", url: "https://www.lmu.de/en/newsroom/news-overview/news/immanuel-bloch-becomes-member-of-us-national-academy-of-sciences.html", note: "NAS international membership, Mainz professorship at age 31 in 2003, return to Munich in 2009, MCQST spokesperson role, Clarivate Citation Laureate 2022, NAS membership numbers." },
  ],
};
