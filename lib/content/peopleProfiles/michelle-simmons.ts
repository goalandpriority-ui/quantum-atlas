import type { Person } from "../people";

export const person: Person = {
  slug: "michelle-simmons",
  name: "Michelle Simmons",
  born: "1967",
  birthplace: "London, United Kingdom",
  nationality:
    "Not stated in the sources we opened. She was born in London, earned her PhD at Durham University, worked at the Cavendish Laboratory in Cambridge until 1998, and has worked in Australia, at UNSW Sydney, since 1999.",
  field: "Experimental condensed matter physics: atomic-scale electronics and phosphorus-donor spin qubits in silicon",
  affiliations: [
    "Durham University (PhD 1992)",
    "Cavendish Laboratory, University of Cambridge (Research Fellow, 1992–1998)",
    "University of New South Wales, Sydney (from 1999; Scientia Professor of Quantum Physics from 2009)",
    "ARC Centre of Excellence for Quantum Computation and Communication Technology (Director)",
    "Silicon Quantum Computing Pty Ltd (founded 2017; founder and chief executive)",
  ],
  era: "experiments",
  shortBio:
    "Physicist at UNSW Sydney whose group places single phosphorus atoms in silicon with a scanning tunnelling microscope to build atom-scale wires, transistors and spin qubits.",
  whyTheyMatter:
    "Simmons’s group in Sydney started from a manufacturing question: can individual phosphorus atoms be placed inside a silicon crystal exactly where a circuit design says they should go? Using a scanning tunnelling microscope as a lithography tool, her team placed single dopants with about 1 nm accuracy in 2003, built wires four atoms wide that still obeyed Ohm’s law in 2012, made a transistor whose active element is one phosphorus atom the same year, and went on to two-qubit gates and a four-qubit processor built from atoms. She also founded the company Silicon Quantum Computing.",
  life: [
    { year: "1967", event: "Born on 14 July in London." },
    { year: "1992", event: "Completes her PhD at Durham University in the United Kingdom." },
    { year: "1992–1998", event: "Research Fellow at the Cavendish Laboratory, University of Cambridge." },
    { year: "1999", event: "Settles in Australia and takes up a Queen Elizabeth II Research Fellowship at the University of New South Wales, held until 2004." },
    { year: "2000", event: "Becomes director of the Atomic Fabrication Facility at UNSW." },
    { year: "2003", event: "Co-authors a paper showing single phosphorus atoms placed in silicon with about 1 nm accuracy; awarded an ARC Federation Fellowship." },
    { year: "2005–2006", event: "Receives the Pawsey Medal of the Australian Academy of Science (2005) and is elected a Fellow of the Academy (2006)." },
    { year: "2009", event: "Appointed Scientia Professor of Quantum Physics at UNSW." },
    { year: "2010", event: "Becomes Director of the ARC Centre of Excellence for Quantum Computation and Communication Technology, according to her UNSW profile." },
    { year: "2012", event: "Her group reports four-atom-wide phosphorus wires with bulk-like resistivity (Science, 6 January) and a single-atom transistor (Nature Nanotechnology)." },
    { year: "2013", event: "Awarded an Australian Research Council Laureate Fellowship." },
    { year: "2017", event: "Founds Silicon Quantum Computing Pty Ltd; her group reports electron spin lifetimes of about 30 seconds in engineered phosphorus clusters (Science Advances, 31 March)." },
    { year: "2018", event: "Named Australian of the Year on 25 January and elected a Fellow of the Royal Society." },
    { year: "2019", event: "Her team reports an 800-picosecond √SWAP gate between phosphorus donor electrons (Nature 571); she is appointed an Officer of the Order of Australia." },
    { year: "2022", event: "A ten-dot chain of phosphorus quantum dots is used to simulate a topological model (Nature 606, published 22 June); awarded the Royal Society’s Bakerian Medal." },
    { year: "2023–2026", event: "Prime Minister’s Prize for Science (2023); a four-qubit atom processor is posted in April 2024; Companion of the Order of Australia (2026)." },
  ],
  story: [
    {
      heading: "London, Durham and the Cavendish Laboratory",
      paras: [
        "The Encyclopedia of Australian Science and Innovation records that Michelle Yvonne Simmons was born in London on 14 July 1967. It lists a PhD from Durham University in 1992, followed by six years as a Research Fellow at the Cavendish Laboratory of the University of Cambridge, from 1992 to 1998. The sources we opened for this profile do not give her undergraduate degree, the title of her doctoral thesis or the name of her supervisor, so we do not guess at them here.",
        "Her UNSW profile describes her group’s method as a combination of scanning tunnelling microscopy, which images and moves individual atoms on a surface, and molecular beam epitaxy, which grows crystals one atomic layer at a time in ultra-high vacuum. Both are tools of semiconductor physics: she came to quantum computing as a device and materials physicist.",
        "The Encyclopedia of Australian Science and Innovation lists her as having settled in Australia in 1999, when she took up a Queen Elizabeth II Research Fellowship at the University of New South Wales, held until 2004. UNSW’s 2018 Australian of the Year announcement quotes her: “I firmly believe there is no better place to undertake research than in Australia”. No source we opened states her nationality, and we do not infer it. The record shows a training and early career in England and, from 1999, a career built in Sydney.",
        "In 2000 she became director of UNSW’s Atomic Fabrication Facility. She received Australian Research Council Federation Fellowships in 2003 and 2008 and a Laureate Fellowship in 2013, became a Scientia Professor of Quantum Physics in 2009, and, according to her UNSW profile, has directed the ARC Centre of Excellence for Quantum Computation and Communication Technology (CQC2T) since 2010. UNSW described the centre in 2018 as more than 200 researchers across eight Australian universities.",
      ],
    },
    {
      heading: "Kane’s 1998 proposal: why phosphorus in silicon makes a qubit",
      paras: [
        "The project Simmons joined in Sydney had a clear origin. In 1998 Bruce Kane proposed a quantum computer that stores information in the spins of donor atoms embedded in silicon. A 2025 roadmap on atomic-scale semiconductor devices, co-authored by Simmons and about forty others, describes that proposal as the start of a field whose central problem was placing single impurity atoms exactly, by ion implantation, which accepts some statistical spread, or by scanning tunnelling microscopy, which became Simmons’s programme.",
        "A silicon atom has four outer electrons, each bonded to a neighbour. Phosphorus has five. When phosphorus replaces a silicon atom, the fifth electron is left over, still attracted to the phosphorus nucleus but weakly, because silicon screens electric fields strongly. The result is a large orbit, like a hydrogen atom blown up inside the crystal. The 2012 Science paper on buried wires quotes a Bohr radius of about 2.5 nm for a single phosphorus donor.",
        "That extra electron has a spin, which in a magnetic field points either along the field or against it. These two directions have slightly different energies, and the energy gap can be driven with microwaves. That makes the electron spin a qubit. The phosphorus-31 nucleus also has a spin, with two possible orientations, so each donor carries a second, much better isolated qubit. The two are linked through the hyperfine interaction, which comes from the electron’s wavefunction overlapping the nucleus. The 2024 four-qubit processor paper uses exactly this link: three nuclear spins and one electron spin, with the hyperfine coupling giving every nuclear spin an individual address.",
        "The second ingredient is the host. Natural silicon contains about 5% silicon-29, whose nuclear spin creates a fluctuating magnetic background that disturbs electron spins. Silicon-28 has no nuclear spin. The four-qubit device was built in isotopically pure silicon, which removes most of that background. Spin qubits in such a crystal can keep their state for very long times, which is why the field speaks of seconds rather than microseconds.",
        "The third ingredient is the reason Simmons’s approach exists. Two donors a few nanometres apart share their electrons through tunnelling, and that sharing, called exchange, falls off steeply with distance. The silicon unit cell is 0.543 nm on a side, so a design that needs a particular exchange strength needs placement at that scale. Placement by microscope was meant to remove the guesswork about where each donor sits.",
      ],
    },
    {
      heading: "Writing with hydrogen: scanning tunnelling microscope lithography",
      paras: [
        "The method begins with a clean silicon (001) surface in ultra-high vacuum. The surface atoms pair up into rows of dimers, and the whole surface is then covered with a single layer of hydrogen, one hydrogen atom on each dangling bond. Hydrogen acts as a resist, in the same sense that photoresist protects parts of a wafer in conventional chipmaking: gas molecules that would react with bare silicon do not stick to the hydrogen-covered surface.",
        "Next, the tip of a scanning tunnelling microscope is brought within about a nanometre of the surface, and pulses at chosen points knock off individual hydrogen atoms, exposing bare silicon only where the pattern requires. The microscope can then image the result and check, site by site, what has been exposed. The pen has a tip one atom wide.",
        "The surface is then exposed to phosphine gas, PH₃. Phosphine molecules attach only to the bare silicon patches. A gentle anneal causes the phosphorus to swap into the top layer of the silicon lattice. Schofield, Curson, Simmons and co-workers showed in their 2003 paper, posted on arXiv in July of that year and published in Physical Review Letters, that this incorporation can happen at temperatures below the point where the hydrogen resist desorbs, so the pattern survives. They reported single phosphorus atoms positioned with about 1 nm accuracy and nanometre-wide lines of incorporated phosphorus.",
        "Finally, the device is buried. Molecular beam epitaxy grows new silicon on top at low temperature, so the phosphorus atoms do not wander, and the patterned layer ends up inside a perfect crystal, away from the messy surface. The UNSW profile summarises this combination of microscopy and epitaxy as the group’s core technique for placing phosphorus atoms in silicon with atomic precision.",
      ],
      worked: {
        title: "Counting surface sites: how small is 1.5 nm²?",
        steps: [
          "The cubic unit cell of silicon has side a = 0.543 nm (a standard textbook value).",
          "On an unreconstructed (001) surface, each surface atom occupies a square of side a/√2 = 0.543/1.414 ≈ 0.384 nm.",
          "Area per surface atom: 0.384 × 0.384 ≈ 0.147 nm².",
          "The four-qubit processor described later was patterned within a 1.5 nm² area. Number of surface sites in that area: 1.5 / 0.147 ≈ 10.",
          "So the whole active region of that processor is about ten surface lattice sites. An error of one site in placing a donor is a 10% shift in the layout, which is why site-level placement, rather than nanometre-level placement, is the target.",
        ],
      },
    },
    {
      heading: "Wires four atoms wide that still obey Ohm’s law",
      paras: [
        "Before atoms can be used as qubits, the circuit around them has to work. Silicon nanowires grown by other methods were known to become far more resistive as they got narrower, and the paper discussed here uses that trend as its comparison. The January 2012 Science paper by Bent Weber, S. Mahapatra and colleagues, with G. Klimeck and L. C. L. Hollenberg among the co-authors and Simmons as the last author, tested whether wires drawn by microscope and buried in crystal behave the same way.",
        "The team made five wires with lithographic widths from 11.0 nm down to 1.5 nm, the narrowest one atom tall and four atoms wide. Each was doped at about a quarter of a monolayer, roughly 2 × 10¹⁴ phosphorus atoms per square centimetre, near 10²¹ per cubic centimetre, with dopants less than 1 nm apart on average. At 4.2 K the resistivities averaged 0.3 ± 0.2 mΩ·cm, close to bulk silicon at similar doping, and stayed roughly constant from the widest wire, with an effective electronic diameter of 13.1 nm, to the narrowest, at 2.3 nm.",
        "In plain terms, two features set these wires apart. They are buried inside crystal, away from a rough surface, and their dopants sit far closer together than the 2.5 nm size of one donor’s orbit, so the electrons spread across many of them as in a metal. Grown nanowires, by contrast, showed resistivity rising exponentially below about 10 nm, according to the paper’s comparison. The buried wires carried up to 5 × 10⁵ A/cm² at 500 mV, about half the figure quoted for state-of-the-art copper.",
        "For quantum devices this mattered as plumbing. In the all-epitaxial approach, leads and gates can be patterned in the same phosphorus layer as the qubits; the ten-dot chain described below, for example, is tuned by six in-plane gates. The Ohm’s law paper showed that such leads could be as narrow as the qubits themselves without losing conductance, so the wiring need not grow larger than the devices it serves.",
      ],
      table: {
        caption: "The five buried phosphorus wires in Weber et al., Science 335, 64 (2012), measured at 4.2 K",
        head: ["Wire", "Lithographic width (nm)", "Length (nm)", "Effective diameter (nm)", "Resistivity (mΩ·cm)"],
        rows: [
          ["W1", "11.0", "312", "13.1", "0.43"],
          ["W2", "4.6", "47", "5.2", "0.11"],
          ["W3", "2.3", "54", "2.9", "0.10"],
          ["W4", "2.3", "20", "2.9", "0.42"],
          ["W5", "1.5", "106", "2.3", "0.26"],
        ],
      },
      worked: {
        title: "What resistance does a four-atom-wide wire have?",
        steps: [
          "Use the textbook relation R = ρL/A, where ρ is resistivity, L is length and A is cross-sectional area.",
          "Wire W5 has ρ = 0.26 mΩ·cm = 0.26 × 10⁻³ Ω·cm = 2.6 × 10⁻⁶ Ω·m, and L = 106 nm = 1.06 × 10⁻⁷ m.",
          "Treat the effective diameter of 2.3 nm as a circle: A = π × (1.15 × 10⁻⁹ m)² ≈ 4.15 × 10⁻¹⁸ m².",
          "R ≈ (2.6 × 10⁻⁶ × 1.06 × 10⁻⁷) / (4.15 × 10⁻¹⁸) ≈ 6.6 × 10⁴ Ω, about 66 kΩ.",
          "For comparison, wire W1 (ρ = 0.43 mΩ·cm, L = 312 nm, diameter 13.1 nm, A ≈ 135 nm²) gives about 10 kΩ. The narrow wire has higher resistance because it is thinner, not because its material is worse: its resistivity is in fact lower. That is the sense in which Ohm’s law ‘survives’.",
        ],
      },
    },
    {
      heading: "A transistor made from one atom",
      paras: [
        "The result UNSW’s 2018 announcement put first appeared in Nature Nanotechnology in 2012: M. Fuechsle, J. Miwa, S. Mahapatra and colleagues, with Simmons, Klimeck and Hollenberg among the authors, reported a transistor whose active region was a single phosphorus atom. The abstract states that the dopant was placed by scanning tunnelling microscopy and hydrogen-resist lithography in an epitaxial silicon device, with a spatial accuracy of one lattice site.",
        "A transistor of this kind is a single-electron transistor. Current from source to drain must pass through the island in between, here the one phosphorus atom. Adding an electron to so small an island costs a charging energy, because it is repelled by the charge already there. When that energy far exceeds the thermal energy, electrons pass one at a time, only when a gate voltage lines up the island’s levels with the leads, and sweeping the gate gives sharp current peaks, one per change of charge.",
        "For a single phosphorus atom the relevant states are simple: the ionised donor with no extra electron, the neutral donor with one, and a negatively charged donor with two. The abstract reports that millikelvin transport measurements resolved the atom’s discrete quantum levels, and that the measured charging energy was close to the value for phosphorus in bulk silicon, a value previously seen only in optical spectroscopy. In other words, a phosphorus atom buried inside a working device still behaved like an isolated phosphorus atom. The device worked as a transistor at liquid helium temperatures.",
        "It is tempting to read this as the smallest possible transistor for computer chips. It was not a candidate for that: it needed cryogenic temperatures and was made one device at a time with a microscope. Its significance was that a donor could be placed deterministically, contacted electrically and measured without being disturbed by its surroundings, the first three things a donor qubit needs.",
      ],
    },
    {
      heading: "Reading one electron’s spin, and keeping it for 30 seconds",
      paras: [
        "A qubit that cannot be read is useless. Spin up and spin down carry the same charge, so the Simmons group, like others in silicon, uses spin-to-charge conversion: the donor sits next to an electron reservoir, tuned so that a spin-up electron can tunnel out and a spin-down electron cannot. A nearby single-electron transistor senses the charge. A blip in its current means spin up; no blip means spin down.",
        "In March 2017 Thomas Watson, Bent Weber and colleagues, with Simmons as the last author, reported in Science Advances on two donor dots built by microscope about 20 nm apart, one containing three phosphorus atoms and the other two, each roughly 19 nm from a single-electron transistor sensor. With the magnetic field at 1.5 T they measured spin relaxation times, called T1, of about 30 seconds for the three-donor dot and 15 seconds for the two-donor dot. The paper states that a single phosphorus donor relaxes about 16 times faster than the three-donor dot.",
        "The explanation is about confinement. More phosphorus atoms in a cluster pull the electron in more tightly, which raises the energy gap to the next valley-orbit state of silicon’s conduction band and makes it harder for lattice vibrations, phonons, to flip the spin. The relaxation rate followed a fifth-power dependence on field above 3 T, consistent with phonon-driven relaxation, and deviated at lower fields, where the authors concluded that another mechanism dominates. Engineering the number of donors, which is possible only with deterministic placement, therefore engineers the spin lifetime.",
        "The same paper reported combined sequential readout fidelity of 99.8% for both dots, with spin-down detection at 100% and spin-up detection at 99.7% and 99.8%. The authors pointed out that this exceeds the readout requirement commonly quoted for the surface code, and estimated that about five qubits could be read in sequence at about 99% fidelity.",
      ],
      worked: {
        title: "Why a spin at 1.5 tesla and 100 millikelvin is easy to read",
        steps: [
          "Zeeman energy of an electron spin: E = g μ_B B, with g ≈ 2 for a donor electron and μ_B = 57.88 μeV per tesla (textbook values).",
          "At B = 1.5 T: E = 2 × 57.88 × 1.5 ≈ 174 μeV.",
          "In frequency terms, E/h ≈ 42 GHz, which is the microwave frequency that would drive this spin.",
          "Watson et al. estimated an electron temperature of about 100 mK. Thermal energy k_B T = 8.617 × 10⁻⁵ eV/K × 0.1 K ≈ 8.6 μeV.",
          "Ratio E / k_B T ≈ 174 / 8.6 ≈ 20, so the Boltzmann factor exp(−20) ≈ 2 × 10⁻⁹. The reservoir almost never hands the donor a thermally excited spin-up electron, which keeps false ‘up’ readings rare.",
        ],
      },
    },
    {
      heading: "An 800-picosecond gate between two atom qubits",
      paras: [
        "Single qubits are not enough. A quantum computer needs a gate that entangles two of them. For donor electrons the natural mechanism is exchange: when two electrons’ wavefunctions overlap, the energy of the pair depends on whether their spins are parallel or antiparallel, and that energy difference swaps spin states back and forth between the two sites. Run the interaction for exactly half a swap and the result is a √SWAP gate, which, combined with single-qubit rotations, forms a universal set.",
        "In 2019 Y. He, S. K. Gorman, D. Keith and colleagues, with Simmons among the authors, reported such a gate in Nature 571. The abstract describes a fast, roughly 800-picosecond √SWAP exchange gate between phosphorus donor electron spin qubits in silicon, and independent single-shot readout of both spins with about 94% fidelity on a complete set of basis states. The device was mounted on a cold finger at 50 mK. The UNSW profile describes this as the first two-qubit gate between atom qubits in silicon; that is UNSW’s characterisation.",
        "The speed matters because exchange is strong at short distances, and atom-placed donors can be set close enough for the gate to run in under a nanosecond. The abstract cites earlier single-donor work with coherence times of seconds and single-qubit control above 99.9%. The ratio of coherence time to gate time sets how many operations fit inside one qubit lifetime, and on paper this ratio is enormous.",
        "On paper is the key qualification. The abstract reports no fidelity for the √SWAP itself, and 94% readout across basis states is below what error correction needs. Exchange is also very sensitive to donor spacing and to electric noise. The result proved that a fast gate exists in an atom-placed device; later work had to make it accurate.",
      ],
    },
    {
      heading: "Ten quantum dots and a topological toy model",
      paras: [
        "Placed atoms can also make an analogue simulator, a chip whose electrons hop on a lattice designed to mimic a physics problem. In June 2022 M. Kiczynski, S. K. Gorman and colleagues, with Simmons as the last author, reported in Nature a line of ten quantum dots, each about 25 phosphorus donors in roughly 25 nm², spaced 7 to 11 nm apart with subnanometre precision. Six in-plane gates tuned the array, with lever-arm variation below 2.5% and levels aligned to about 0.5 meV. The mean tunnel coupling was about 3.4 meV, the on-site Coulomb energy about 25 meV and the intersite Coulomb energy below 5 meV.",
        "The model they chose was the Su–Schrieffer–Heeger (SSH) model, the textbook example of a one-dimensional topological insulator. In the SSH chain the bonds alternate between two hopping strengths, v inside each pair of sites and w between pairs. If v is larger than w, the chain is ordinary, or trivial. If v is smaller than w, the chain is topological: it holds states pinned at its two ends, at zero energy, that are protected by the chain’s symmetry. The team built two devices with the alternation reversed, simply by placing the dots at different distances. Device I had v/w = 2.08 and Device II had v/w = 0.265.",
        "The transport data matched the model. The trivial chain showed a single ground state at quarter filling and ten zero-bias conductance peaks. The topological chain showed two closely spaced peaks near zero gate voltage, about 0.2 meV apart, consistent with a nearly four-fold degenerate ground state produced by the end states. Device I was measured at about 10 mK and Device II at about 100 mK in a different refrigerator.",
        "The limitation is size. Ten sites can be simulated exactly on a laptop, so the 2022 chip did not compute anything beyond classical reach. Its value was as a calibration: the measured spectra agreed with what the layout predicted, which is evidence that the hopping strengths in a larger chip could be set by design rather than tuned afterwards.",
      ],
      worked: {
        title: "How quickly does an SSH edge state fade into the chain?",
        steps: [
          "In the SSH model, a zero-energy end state has amplitude only on one sublattice, and its amplitude shrinks by a factor of v/w from one unit cell to the next.",
          "For Device II, v/w = 0.265. Amplitude in cell 1 = 1, cell 2 = 0.265, cell 3 = 0.265² ≈ 0.070, cell 4 = 0.265³ ≈ 0.019.",
          "Probability is the amplitude squared, so the weight in cell 2 is 0.070 and in cell 3 about 0.005: almost all of the state sits in the first cell.",
          "Decay length in units of cells: 1 / ln(w/v) = 1 / ln(3.77) ≈ 1 / 1.33 ≈ 0.75 cells.",
          "Ten dots make five cells, so the two end states, one at each end, sit roughly four cells, or more than five decay lengths, apart and barely overlap. That is why they stay close to zero energy, matching the paper’s report of two closely spaced peaks and a nearly four-fold degenerate ground state.",
          "For Device I, v/w = 2.08 > 1, and no decaying zero-energy solution exists: the chain is trivial.",
        ],
      },
    },
    {
      heading: "Four atom qubits above threshold, and Grover’s algorithm",
      paras: [
        "The most complete processor from the group among the papers we opened was posted on arXiv on 12 April 2024 and revised on 2 March 2025: “Grover’s algorithm in a four-qubit silicon processor above the fault-tolerant threshold”, by Ian Thorvaldson and seventeen co-authors, with Ludwik Kranz and Simmons last. The journal version carries DOI 10.1038/s41565-024-01853-5.",
        "The device uses four qubits: the nuclear spins of three phosphorus atoms and one electron spin, all patterned within a 1.5 nm² area of isotopically pure silicon. Confinement comes from the atomic structure itself rather than from extra gate electrodes, which the authors say avoids gate-induced crosstalk. The single electron interacts with each nucleus through the hyperfine coupling, and because each nucleus sits at a slightly different position its coupling is different, so each nuclear spin responds at its own frequency and can be addressed individually. Through the shared electron, every nucleus is effectively connected to every other.",
        "The reported numbers are: single-qubit gate fidelities above 99.9% for all four qubits, controlled-Z gates between every pair of nuclear spins above 99%, and readout of all nuclear spins above 99%. With these the team prepared a three-qubit GHZ state with 96.2% fidelity, which the abstract describes as the highest reported for semiconductor spin qubits at the time, and ran Grover’s search algorithm, finding the marked item with about 95% probability.",
        "The phrase “above the fault-tolerant threshold” needs careful reading. It means each operation was more accurate than the error rate below which surface-code error correction is expected to help, often quoted as around 1% for two-qubit gates. It does not mean the device corrected errors or made a logical qubit; four physical qubits are far too few. The abstract’s narrower point is that multi-qubit algorithms in silicon had previously run at high fidelity only on two spin qubits.",
      ],
      worked: {
        title: "A rough error budget for a short circuit",
        steps: [
          "This is an illustration, not the gate count of the actual experiment. Suppose a circuit uses 10 single-qubit gates at 99.9% fidelity and 4 two-qubit gates at 99%.",
          "If errors are independent, the chance that no gate fails is the product of the fidelities: 0.999¹⁰ × 0.99⁴.",
          "0.999¹⁰ ≈ 0.990 and 0.99⁴ ≈ 0.961.",
          "Product ≈ 0.990 × 0.961 ≈ 0.951, about 95%.",
          "The lesson: with these fidelities the two-qubit gates dominate the error, and a few dozen two-qubit gates would push the success probability well below one half. Readout errors (here above 99% per nuclear spin) and preparation errors come on top. That is why error correction, not just better gates, is needed for long algorithms.",
        ],
      },
    },
    {
      heading: "From centre to company: Silicon Quantum Computing",
      paras: [
        "In 2017 Simmons founded Silicon Quantum Computing Pty Ltd (SQC). UNSW’s announcement of 25 January 2018 called it “a unique $83 million consortium based at UNSW to develop and commercialise the Centre’s world-leading research”, aiming at “producing a 10-qubit integrated circuit prototype in silicon by 2022”. The sources we opened do not say whether that target was met; the 2022 ten-dot chain was a simulator, not a ten-qubit processor.",
        "Her UNSW profile lists her as a director of the company from 2017; the Encyclopedia of Australian Science and Innovation and the company’s About page name her as chief executive. Everything else in this section is the company’s own description of itself.",
        "On its About page SQC claims more than 25 years of materials engineering behind it, more than 200 patents and patents pending, more than 250 refereed journal publications and more than 50 PhDs and PhD candidates. It calls its product line “14|15” qubits, after the atomic numbers of silicon and phosphorus, and says it controls the full stack from atomic-scale chip manufacturing to control electronics and software. It states a one-week chip iteration time and a target of universal, fault-tolerant quantum computers by 2033.",
        "Its Qubits page, also read in December 2026, claims single-qubit gate fidelity up to 99.99%, two-qubit fidelity above 99.90%, Bell-state fidelity up to 99.50%, a 30-second coherence time, a 0.8 ns gate time and the lowest charge noise of any solid-state qubit, without citing papers beside the figures. The table below sets these against the papers we opened. Some match closely; the 99.99% and above-99.9% gate figures go beyond those papers and may come from later work.",
      ],
      table: {
        caption: "Company claims (SQC Qubits page, December 2026) next to peer-reviewed figures in the papers we opened",
        head: ["Quantity", "SQC website claim", "Figure in an opened paper", "Paper"],
        rows: [
          ["Single-qubit gate fidelity", "Up to 99.99%", "Above 99.9% (all four qubits)", "Thorvaldson et al., arXiv 2404.08741"],
          ["Two-qubit gate fidelity", "Above 99.90%", "Above 99% (nuclear CZ gates)", "Thorvaldson et al., arXiv 2404.08741"],
          ["Gate time", "0.8 ns", "About 800 ps (√SWAP)", "He et al., Nature 571 (2019)"],
          ["30 seconds", "Called coherence time", "T1 ≈ 30 s at 1.5 T (relaxation)", "Watson et al., Sci. Adv. 3 (2017)"],
          ["Entangled state fidelity", "Bell state up to 99.50%", "Three-qubit GHZ 96.2%", "Thorvaldson et al., arXiv 2404.08741"],
        ],
      },
    },
    {
      heading: "What the work did not show, and where it stands",
      paras: [
        "It helps to be exact about the limits. First, every device here was measured cold, from 4.2 K for the wires to 10–100 mK for the qubits and simulators. Nothing in the papers we opened claims room-temperature quantum operation.",
        "Second, the qubit counts are small. The most advanced processor in our sources has four qubits in a 1.5 nm² region, and no opened source reports an error-corrected logical qubit on this platform. Scaling to many donor clusters, each with its own electron and readout sensor and all linked together, is the open engineering problem. SQC’s 2033 target for fault-tolerant machines is a company goal, not a result.",
        "Third, manufacturing speed. Microscope lithography writes patterns serially, and every device needs ultra-high vacuum from patterning to overgrowth. The company claims a one-week chip iteration time, but writing a million qubits is a different problem from writing four. The 2025 roadmap lists new dopants, new resist chemistries, three-dimensional architectures and photon- and electron-beam methods among the directions being explored.",
        "Fourth, variation. A selling point of atoms is that every phosphorus atom is identical, but the devices are not just atoms: the exact number of donors in a cluster, their positions to within a lattice site, and the electrostatic environment all change the qubit frequencies and couplings. The 2017 spin lifetime paper turned that sensitivity into a design knob. The 2022 simulator showed that layout predicted the outcome well enough to set a topological phase by geometry. Whether that predictability holds across hundreds of clusters is not yet shown in the sources we opened.",
        "Where it stands, as of December 2026: phosphorus donors in silicon are one of several spin-qubit approaches, and Simmons’s group and company pursue the all-epitaxial, microscope-written version of it. According to the 2024–2025 paper, its single-qubit, two-qubit and readout fidelities now sit above the thresholds that error correction needs, for a small register. An obvious next test is a processor with many such registers that keeps the same fidelities.",
      ],
      table: {
        caption: "Dated milestones from the papers we opened",
        head: ["Year", "Result", "Headline number"],
        rows: [
          ["2003", "Single P atoms placed by STM hydrogen lithography", "About 1 nm accuracy"],
          ["2012", "Buried P wires keep bulk-like resistivity", "1.5 nm wide, ≈0.3 mΩ·cm at 4.2 K"],
          ["2012", "Single-atom transistor", "One lattice site placement accuracy"],
          ["2017", "Spin lifetime in 3P cluster", "T1 ≈ 30 s at 1.5 T; readout 99.8%"],
          ["2019", "Exchange gate between donor electrons", "√SWAP in ≈800 ps; readout ≈94%"],
          ["2022", "Ten-dot SSH chain", "v/w = 2.08 vs 0.265"],
          ["2024–2025", "Four-qubit processor", "1Q > 99.9%, CZ > 99%, GHZ 96.2%, Grover ≈95%"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Atomically precise placement of single dopants",
      year: "2003",
      description:
        "With S. R. Schofield, N. J. Curson and others, showed that phosphorus from phosphine can be incorporated into silicon below the temperature at which the hydrogen resist desorbs, so a pattern written by a scanning tunnelling microscope survives. Single phosphorus atoms were placed with about 1 nm accuracy. Her group’s later devices build on this route.",
    },
    {
      title: "Ohm’s law at the atomic scale",
      year: "2012",
      description:
        "Buried phosphorus wires down to four atoms wide and one atom tall kept a resistivity close to bulk doped silicon, about 0.3 mΩ·cm at 4.2 K, instead of the steep rise seen in grown nanowires below 10 nm. In-plane leads could therefore be as small as the devices they connect.",
    },
    {
      title: "A single-atom transistor",
      year: "2012",
      description:
        "A single-electron transistor whose island was one phosphorus atom placed with one-lattice-site accuracy. Millikelvin transport resolved the atom’s discrete levels and a charging energy close to the bulk value, showing that a deliberately placed, electrically contacted donor still behaves like an isolated donor.",
    },
    {
      title: "Engineered spin lifetimes and high-fidelity readout",
      year: "2017",
      description:
        "The number of phosphorus atoms in a cluster set how fast its electron spin relaxed: a three-donor dot reached T1 of about 30 seconds at 1.5 T, around 16 times longer than one donor. Sequential single-shot readout of two dots reached 99.8%, above the readout level usually quoted for the surface code.",
    },
    {
      title: "Fast exchange gate between donor electrons",
      year: "2019",
      description:
        "A √SWAP gate of about 800 picoseconds between electron spins on microscope-placed phosphorus donors, with single-shot readout of both qubits at about 94% across the basis states. UNSW describes it as the first two-qubit gate between atom qubits in silicon. The paper did not report a fidelity for the gate itself.",
    },
    {
      title: "Ten-dot analogue simulator of a topological model",
      year: "2022",
      description:
        "Chains of ten phosphorus quantum dots, about 25 donors each, were switched between the trivial and topological phases of the Su–Schrieffer–Heeger model by layout alone (v/w of 2.08 versus 0.265). Transport spectra matched the predicted end states, evidence that couplings in such chips can be set by design.",
    },
    {
      title: "Four-qubit atom processor with every operation above threshold",
      year: "2024–2025",
      description:
        "Three nuclear spins and one electron spin within 1.5 nm² of isotopically pure silicon, with single-qubit gates above 99.9%, nuclear controlled-Z gates above 99% and nuclear readout above 99%. The register made a three-qubit GHZ state at 96.2% fidelity and ran Grover’s search with about 95% success.",
    },
  ],
  honors: [
    { year: "2003", name: "Australian Research Council Federation Fellowship (a second followed in 2008)" },
    { year: "2005", name: "Pawsey Medal, Australian Academy of Science" },
    { year: "2006", name: "Fellow of the Australian Academy of Science" },
    { year: "2012", name: "New South Wales Scientist of the Year (UNSW gives 2012; the Encyclopedia of Australian Science and Innovation gives 2011)" },
    { year: "2013", name: "Australian Research Council Laureate Fellowship; Walter Burfitt Prize, Royal Society of New South Wales" },
    { year: "2014", name: "Member of the American Academy of Arts and Sciences" },
    { year: "2015", name: "Thomas Ranken Lyle Medal, Australian Academy of Science; Eureka Prize for Leadership in Science; Fellow of the Australian Academy of Technological Sciences and Engineering" },
    { year: "2016", name: "Foresight Institute Feynman Prize in Nanotechnology (UNSW gives 2016; the Encyclopedia of Australian Science and Innovation gives 2015)" },
    { year: "2017", name: "L’Oréal-UNESCO For Women in Science, Asia-Pacific Laureate in the Physical Sciences; George R. Stibitz Computing Pioneer Award, American Computer Museum" },
    { year: "2018", name: "Australian of the Year; Fellow of the Royal Society" },
    { year: "2019", name: "Officer of the Order of Australia (AO)" },
    { year: "2021", name: "Fellow of the American Physical Society" },
    { year: "2022", name: "Bakerian Medal, Royal Society" },
    { year: "2023", name: "Prime Minister’s Prize for Science; Erna Hamburger Prize, EPFL WISH Foundation" },
    { year: "2026", name: "Companion of the Order of Australia (AC)" },
  ],
  publications: [
    {
      title: "Atomically precise placement of single dopants in Si",
      year: "2003",
      venue: "Physical Review Letters 91, 136104 (arXiv cond-mat/0307599)",
      url: "https://arxiv.org/abs/cond-mat/0307599",
    },
    {
      title: "Ohm’s Law Survives to the Atomic Scale",
      year: "2012",
      venue: "Science 335, 64",
      url: "https://engineering.purdue.edu/gekcogrp/publications/pubs_src/DOC1165_Science-2012-Weber-64-7.pdf",
    },
    {
      title: "A single-atom transistor",
      year: "2012",
      venue: "Nature Nanotechnology 7, 242–246",
      url: "https://www.doi.org/10.1038/NNANO.2012.21",
    },
    {
      title: "Atomically engineered electron spin lifetimes of 30 s in silicon",
      year: "2017",
      venue: "Science Advances 3, e1602811",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5477090",
    },
    {
      title: "A two-qubit gate between phosphorus donor electrons in silicon",
      year: "2019",
      venue: "Nature 571, 371–375",
      url: "https://www.nature.com/articles/s41586-019-1381-2",
    },
    {
      title: "Engineering topological states in atom-based semiconductor quantum dots",
      year: "2022",
      venue: "Nature 606, 694–699",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9217742",
    },
    {
      title: "Grover’s algorithm in a four-qubit silicon processor above the fault-tolerant threshold",
      year: "2024–2025",
      venue: "arXiv 2404.08741 (journal DOI 10.1038/s41565-024-01853-5)",
      url: "https://arxiv.org/abs/2404.08741v2",
    },
  ],
  legacy: [
    "Simmons’s main legacy is a manufacturing method. Before her group’s work, putting a single atom at a chosen site in a chip was an assumption in Kane’s 1998 proposal. Her team turned it into a repeatable process: hydrogen-resist lithography with a scanning tunnelling microscope, phosphine dosing, incorporation below the resist’s desorption temperature, and burial by low-temperature epitaxy. The 2025 roadmap on atomic-scale semiconductor devices, with more than forty authors, names microscope placement as one of the two main routes to donor devices.",
    "Her group also showed that the precision buys physics, not just neatness. The number of donors in a cluster set the spin lifetime in 2017; the spacing of dots set a topological phase in 2022; the positions of nuclei around one electron gave each qubit its own address in the four-qubit processor. In each case the layout, rather than tuning after fabrication, fixed the behaviour, which is what a large processor would need.",
    "Outside the laboratory she has been one of the most visible scientists in Australian public life since being named Australian of the Year in 2018, and as founder of Silicon Quantum Computing she moved the method into a company with a stated target of fault-tolerant machines by 2033. Whether that target is met will decide how the commercial side of her work is judged.",
  ],
  misconceptions: [
    {
      myth: "The 2012 single-atom transistor was a step towards smaller classical computer chips.",
      fact: "It was a single-electron transistor that worked at liquid helium temperature and was made one device at a time with a scanning tunnelling microscope. Its importance was for quantum devices: a deliberately placed phosphorus atom could be contacted and measured and still behave like an isolated donor.",
    },
    {
      myth: "Atom qubits keep quantum superpositions for 30 seconds.",
      fact: "The 30-second figure from the 2017 Science Advances paper is a spin relaxation time, T1, for a three-donor cluster at 1.5 T: how long a spin-up state survives before flipping down. Coherence of superpositions is a separate, usually shorter, quantity. The company website calls 30 seconds a coherence time; that is its wording.",
    },
    {
      myth: "A processor ‘above the fault-tolerant threshold’ is already fault tolerant.",
      fact: "It means each individual gate and readout was more accurate than the error rate below which error correction is expected to work. Fault tolerance needs many physical qubits combined into logical qubits with repeated error correction. The device has four physical qubits and does not perform error correction.",
    },
  ],
  faq: [
    {
      q: "Where was Michelle Simmons born and where did she train?",
      a: "The Encyclopedia of Australian Science and Innovation records her birth on 14 July 1967 in London, a PhD from Durham University in 1992 and a research fellowship at the Cavendish Laboratory, Cambridge, from 1992 to 1998. She settled in Australia in 1999 with a Queen Elizabeth II Research Fellowship at UNSW. The sources we opened do not state her nationality or describe her undergraduate studies, so we leave those out.",
    },
    {
      q: "What is a single-atom transistor?",
      a: "A transistor in which current from source to drain must pass through one atom, here a phosphorus atom in silicon. Adding an electron to the atom costs a definite charging energy, so electrons pass one at a time and only at particular gate voltages, giving sharp current peaks. The 2012 device placed the atom with one-lattice-site accuracy, and its energy levels matched phosphorus in bulk silicon.",
    },
    {
      q: "How does scanning tunnelling microscope lithography work?",
      a: "A clean silicon surface is covered with one layer of hydrogen. The microscope tip removes hydrogen from chosen sites, phosphine gas sticks only to the exposed silicon, and a gentle anneal moves phosphorus into the lattice. Fresh silicon is then grown on top by molecular beam epitaxy, burying the pattern in crystal. Her group showed in 2003 that this places single atoms with about 1 nm accuracy.",
    },
    {
      q: "Why use phosphorus atoms rather than gate-defined quantum dots?",
      a: "Every phosphorus atom is identical, so the basic qubit has no fabrication spread, and its nuclear spin offers a second, well isolated qubit. Strong atomic confinement also helps spin lifetimes. The cost is that qubit properties depend sharply on exact atomic positions, which is why deterministic placement matters. Gate-defined dots are easier to tune after fabrication but vary more from device to device.",
    },
    {
      q: "What did the 2019 two-qubit gate paper show?",
      a: "Published in Nature 571, it demonstrated a √SWAP gate of about 800 picoseconds between the electron spins of microscope-placed phosphorus donors, using exchange between their overlapping wavefunctions. Both spins were read in a single shot with about 94% fidelity across the basis states. The abstract gave no fidelity for the gate itself, so the result established speed rather than accuracy.",
    },
    {
      q: "What did the four-qubit processor achieve?",
      a: "Described in arXiv 2404.08741 (April 2024, revised March 2025), it combines three phosphorus nuclear spins and one electron spin within 1.5 nm² of isotopically pure silicon. Single-qubit gates exceeded 99.9%, nuclear controlled-Z gates 99% and nuclear readout 99%. It made a three-qubit GHZ state at 96.2% fidelity and ran Grover’s algorithm, finding the marked item about 95% of the time.",
    },
    {
      q: "Is Silicon Quantum Computing’s 99.99% fidelity independently verified?",
      a: "That figure is on the company’s own Qubits page, read in December 2026, which cites no paper beside it. The peer-reviewed numbers we checked are above 99.9% for single-qubit gates and above 99% for two-qubit gates, from the 2024–2025 four-qubit paper. The company may have later results we did not review, but its website figures should be read as company claims.",
    },
    {
      q: "What stands between this approach and a large quantum computer?",
      a: "Scale, speed of manufacture and uniformity. The largest processor in our sources has four qubits, and no opened source reports an error-corrected logical qubit on this platform. Microscope lithography writes patterns atom by atom, and every device so far runs at millikelvin or liquid helium temperatures. Qubit frequencies depend on exact positions, so reproducing them across many clusters is still to be shown.",
    },
  ],
  famousQuote: {
    text: "Keep your sights high, defy others’ expectations, and be the creators, rather than just the users, of new technology",
    source: "Quoted in UNSW Newsroom, “UNSW scientist Michelle Simmons is Australian of the Year”, 25 January 2018",
  },
  related: [
    { label: "Spin qubit", href: "/dictionary/spin-qubit" },
    { label: "Nuclear spin qubit", href: "/dictionary/nuclear-spin-qubit" },
    { label: "Quantum dot", href: "/dictionary/quantum-dot" },
    { label: "Quantum tunnelling", href: "/dictionary/quantum-tunneling" },
    { label: "GHZ state", href: "/dictionary/ghz-state" },
    { label: "Gate fidelity", href: "/dictionary/gate-fidelity" },
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Spin qubit lab", href: "/spin-qubit-lab" },
    { label: "Qubit types at a glance", href: "/learn/qubit-types-at-a-glance" },
    { label: "Quantum hardware", href: "/learn/quantum-hardware" },
  ],
  relatedPeople: ["andrea-morello", "lieven-vandersypen", "david-divincenzo", "david-wineland", "john-martinis"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Encyclopedia of Australian Science and Innovation: Simmons, Michelle Yvonne",
      url: "https://eoas.info/biogs/P006232b.htm",
      note: "Birth date and place (14 July 1967, London), 1992 Durham PhD, Cavendish fellowship 1992–1998, 1999 settling in Australia and QEII fellowship, career positions with dates, and the dated list of honours from 2003 to the 2026 AC. Does not state nationality.",
    },
    {
      title: "UNSW Research profile: Scientia Professor Michelle Yvonne Simmons",
      url: "https://research.unsw.edu.au/people/scientia-professor-michelle-yvonne-simmons",
      note: "Positions with dates (Scientia Professor from 2009, CQC2T director from 2010, SQC director from 2017, npj Quantum Information editor 2014), research summary (STM plus MBE), UNSW’s claim of the first two-qubit gate between atom qubits, and honours with years.",
    },
    {
      title: "UNSW Newsroom: UNSW scientist Michelle Simmons is Australian of the Year (25 January 2018)",
      url: "https://www.unsw.edu.au/newsroom/news/2018/01/unsw-scientist-michelle-simmons-is-australian-of-the-year",
      note: "Award date, CQC2T size (more than 200 researchers at eight universities), the $83 million SQC consortium and 10-qubit-by-2022 target, honours list, and exact wording of her quoted statements.",
    },
    {
      title: "Silicon Quantum Computing: About",
      url: "https://sqc.com/about",
      note: "Company’s own claims: founded 2017, Simmons as CEO and founder, 200+ patents, 250+ publications, 50+ PhDs, 14|15 qubit naming, one-week chip iteration and a 2033 fault-tolerance target. Read December 2026.",
    },
    {
      title: "Silicon Quantum Computing: Qubits",
      url: "https://sqc.com/qubits",
      note: "Company’s own performance claims: single-qubit fidelity up to 99.99%, two-qubit above 99.90%, Bell state up to 99.50%, 30 s coherence, 0.8 ns gate time, 0.13 nm feature scale. Read December 2026; no papers cited beside the figures.",
    },
    {
      title: "arXiv 2501.04535: Roadmap on Atomic-scale Semiconductor Devices (2025)",
      url: "https://arxiv.org/abs/2501.04535",
      note: "Author list including Simmons, Keizer and Morello; abstract on Kane’s 1998 donor proposal as the field’s origin, 25 years of progress and the topics covered, including new dopants, chemistries and lithography methods.",
    },
    {
      title: "arXiv cond-mat/0307599: Atomically precise placement of single dopants in Si",
      url: "https://arxiv.org/abs/cond-mat/0307599",
      note: "Authors (Schofield, Curson, Simmons, Ruess, Hallam, Oberbeck, Clark), July 2003 submission, PRL DOI, incorporation below hydrogen desorption temperature, about 1 nm placement accuracy and nanometre-wide P lines.",
    },
    {
      title: "Weber et al., Ohm’s Law Survives to the Atomic Scale, Science 335, 64 (2012), full text hosted by Purdue",
      url: "https://engineering.purdue.edu/gekcogrp/publications/pubs_src/DOC1165_Science-2012-Weber-64-7.pdf",
      note: "Authors, 6 January 2012 publication, five wires’ widths, lengths, effective diameters and resistivities at 4.2 K, doping densities, Bohr radius of 2.5 nm, comparison with grown nanowires and current density.",
    },
    {
      title: "Fuechsle et al., A single-atom transistor, Nature Nanotechnology 7, 242–246 (2012)",
      url: "https://www.doi.org/10.1038/NNANO.2012.21",
      note: "Authors, volume and pages, and abstract: STM hydrogen-resist lithography, one-lattice-site accuracy, operation at liquid helium temperature, discrete levels in millikelvin transport, charging energy close to bulk.",
    },
    {
      title: "Watson et al., Atomically engineered electron spin lifetimes of 30 s in silicon, Science Advances 3, e1602811 (2017)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5477090",
      note: "Publication date 31 March 2017, T1 of 30 s and 15 s at 1.5 T for 3P and 2P dots, 16-fold comparison with one donor, B⁵ scaling above 3 T, 99.8% readout, 20 mK base and 100 mK electron temperature, device distances.",
    },
    {
      title: "He et al., A two-qubit gate between phosphorus donor electrons in silicon, Nature 571, 371–375 (2019)",
      url: "https://www.nature.com/articles/s41586-019-1381-2",
      note: "Abstract: √SWAP exchange gate of about 800 ps, about 94% single-shot readout across basis states, earlier work on second-scale coherence and >99.9% single-qubit control; device at 50 mK.",
    },
    {
      title: "Kiczynski et al., Engineering topological states in atom-based semiconductor quantum dots, Nature 606, 694–699 (2022)",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9217742",
      note: "Received and published dates, ten-dot chains of about 25 donors per dot, 7–11 nm spacings, six gates, tunnel and Coulomb energies, v/w of 2.08 and 0.265, conductance peak results, 10 mK and 100 mK measurements.",
    },
    {
      title: "arXiv 2404.08741: Grover’s algorithm in a four-qubit silicon processor above the fault-tolerant threshold",
      url: "https://arxiv.org/abs/2404.08741v2",
      note: "Authors, v1 12 April 2024 and v2 2 March 2025, journal DOI, three nuclear plus one electron spin in 1.5 nm², fidelities (>99.9% 1Q, >99% CZ, >99% readout), GHZ 96.2% and Grover success about 95%.",
    },
  ],
};
