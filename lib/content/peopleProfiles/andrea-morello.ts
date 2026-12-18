import type { Person } from "../people";

export const person: Person = {
  slug: "andrea-morello",
  name: "Andrea Morello",
  nationality:
    "Not stated in the sources we opened; he studied in Italy (Politecnico di Torino) and the Netherlands (Leiden University), held a postdoctoral post in Canada (University of British Columbia) and has worked in Australia at UNSW Sydney since 2006",
  field: "Quantum engineering: spin qubits built from single donor atoms in silicon",
  affiliations: [
    "Politecnico di Torino (Master’s degree in electronics engineering, 1998)",
    "Kamerlingh Onnes Laboratory, Leiden University (PhD in physics, 2004)",
    "University of British Columbia, Vancouver (postdoctoral researcher)",
    "UNSW Sydney, School of Electrical Engineering and Telecommunications (since 2006; Scientia Professor of Quantum Engineering)",
    "ARC Centre of Excellence for Quantum Computation and Communication Technology (Chief Investigator and Program Manager, from 2008)",
  ],
  era: "experiments",
  shortBio:
    "UNSW quantum engineer whose team read and controlled the electron and nucleus of single phosphorus atoms, and the nucleus of single antimony atoms, inside silicon chips.",
  whyTheyMatter:
    "Morello’s group at UNSW Sydney showed that a single impurity atom inside a silicon chip can serve as a high-quality qubit, and that its nucleus can serve as an even better one. Their papers run from the first single-shot readout of an electron spin in silicon in 2010, to nuclear coherence above 30 seconds in 2014, to two-qubit logic between nuclei at about 99.4% average fidelity in 2022. Later work uses the eight-level antimony nucleus as a qudit and links nuclei about 20 nm apart through their electrons. None of this is yet a fault-tolerant computer, but it is a detailed, numbers-first record of what single atoms in silicon can do.",
  life: [
    { year: "1998", event: "Master’s degree in electronics engineering from the Politecnico di Torino, Italy, graded 110/110 cum laude." },
    { year: "2004", event: "PhD in physics, cum laude, from Leiden University in the Netherlands, for experimental work at the Kamerlingh Onnes Laboratory." },
    { year: "Mid-2000s", event: "Two years as a postdoctoral researcher at the University of British Columbia, Vancouver, on nuclear spin dynamics in molecular magnets. The sources give the length of the post, not its dates." },
    { year: "2006", event: "Joins UNSW Sydney as a senior postdoctoral researcher." },
    { year: "2008", event: "Becomes a Chief Investigator and Program Manager in the ARC Centre of Excellence for Quantum Computation and Communication Technology (CQC2T)." },
    { year: "2010", event: "First author of the first single-shot readout of an electron spin in silicon, on an implanted phosphorus donor." },
    { year: "2011", event: "Shares the Eureka Prize for Scientific Research with Andrew Dzurak." },
    { year: "2012", event: "His group reports coherent control of the electron of a single phosphorus atom in silicon (Nature, 19 September 2012)." },
    { year: "2013", event: "His group reports a qubit in the nucleus of a single phosphorus atom. He receives the Malcolm McIntosh Prize for Physical Scientist of the Year and the David Syme Research Prize." },
    { year: "2014", event: "His group reports coherence above 30 seconds for a single nuclear spin in enriched silicon-28 (Nature Nanotechnology)." },
    { year: "2017", event: "Receives the Rolf Landauer and Charles H. Bennett Award for Quantum Computing and is elected a Fellow of the American Physical Society and of the Royal Society of New South Wales." },
    { year: "2019", event: "Awarded the Walter Boas Medal of the Australian Institute of Physics." },
    { year: "2020", event: "UNSW announces on 12 March that his team has driven a single antimony nucleus with electric fields alone, published in Nature." },
    { year: "2022", event: "His group publishes gate set tomography of a three-qubit processor of two phosphorus nuclei and one electron." },
    { year: "2024", event: "Begins an ARC Laureate Fellowship (2024–2029) on practical quantum information in higher dimensions." },
    { year: "2025", event: "His group reports cat states in an antimony nucleus (Nature Physics; UNSW release of 15 January) and entanglement of two phosphorus nuclei up to 20 nm apart (Science)." },
  ],
  story: [
    {
      heading: "From electronics engineering in Turin to low-temperature physics in Leiden",
      paras: [
        "Andrea Morello trained first as an engineer. UNSW’s profile pages record a Master’s degree in electronics engineering from the Politecnico di Torino in Italy, completed in 1998 with the top grade of 110/110 cum laude. That background shows in the rest of his career: his title today is Scientia Professor of Quantum Engineering, in UNSW’s School of Electrical Engineering and Telecommunications, and his group’s 2012 paper stresses that its devices are compatible with modern integrated-circuit technology.",
        "He then moved into experimental physics. His PhD, awarded cum laude by Leiden University in the Netherlands in 2004, was carried out at the Kamerlingh Onnes Laboratory. Very low temperatures remain central to his work. The 2014 paper, for example, reports a refrigerator base temperature of 20 mK, because the energy gaps between spin states are tiny and ordinary thermal motion would scramble them.",
        "None of the sources we opened state his nationality, birth year or birthplace, so this profile leaves them out. What the sources do show is where the career took place: Italy for the engineering degree, the Netherlands for the doctorate, Canada for a postdoctoral post, and Australia from 2006 onwards.",
        "One thread runs through all of it: spin. A spin is a tiny built-in magnetic moment carried by electrons and many atomic nuclei. In a magnetic field it lines up with the field or against it, giving two energy levels, which is exactly what a qubit needs. In a 2020 UNSW release Morello said he had “worked on spin resonance for 20 years” of his life.",
      ],
    },
    {
      heading: "Vancouver, Sydney and a redesign around 2008",
      paras: [
        "After Leiden, Morello spent two years as a postdoctoral researcher at the University of British Columbia in Vancouver. A December 2024 UNSW profile says his work there concerned nuclear spin dynamics in molecular magnets and their possible use in quantum computing. Molecular magnets are crystals of identical molecules, each holding a cluster of magnetic ions, and their nuclear spins are a natural training ground for someone who would later control a single nucleus.",
        "He joined UNSW Sydney in 2006, starting as a senior postdoc and, the same profile says, rising through the ranks to his current post. From 2008 he has been a Chief Investigator and Program Manager in the Australian Research Council Centre of Excellence for Quantum Computation and Communication Technology, known as CQC2T; UNSW lists the centre grant as running from 2008 to 2024.",
        "The 2024 profile records an episode that shaped the group. Around 2008, it says, the team realised that an experiment by a predecessor had been misinterpreted, and redesigned its platform for donor spin qubits in silicon. The profile gives no technical detail, so we do not guess which experiment it was. By 2012, the papers show, the group’s chips combined phosphorus atoms implanted just below the surface, a small silicon transistor sensitive to single electrons, and on-chip delivery of oscillating fields to drive the spins.",
        "The author lists show who built this with him. Andrew Dzurak co-authored the 2010, 2012, 2013, 2014, 2022 and cat-state papers and shared the 2011 Eureka Prize with Morello. David Jamieson, Jeffrey McCallum, Brett Johnson and Alexander Jakob are co-authors on donor papers in which atoms were placed by ion implantation, and UNSW’s 2025 release says University of Melbourne colleagues inserted the antimony atom for the cat-state experiment. Jarryd Pla, Juha Muhonen, Mateusz Mądzik, Xi Yu and Holly Stemp are first authors on the milestone results, with Morello as last or corresponding author.",
      ],
    },
    {
      heading: "Why a single phosphorus atom in silicon makes a qubit",
      paras: [
        "Silicon atoms have four outer electrons and bond to four neighbours. Phosphorus has five. When a phosphorus atom replaces a silicon atom, four of its outer electrons form bonds and the fifth is left over, loosely held by the phosphorus nucleus. Such an atom is called a donor. At very low temperature the spare electron stays bound to it, forming something like a large artificial hydrogen atom inside the crystal.",
        "That gives two spins in one atom. The bound electron has spin one-half, with states called up and down, and so does the phosphorus-31 nucleus. They interact through the hyperfine interaction, whose strength depends on how much of the electron’s wave function sits on the nucleus. In the 2013 nuclear qubit paper the measured hyperfine constant was 114.30 MHz, slightly below a bulk value of about 117.5 MHz quoted in the same paper.",
        "In a magnetic field B, the electron’s two states are split by the Zeeman energy. The 2014 paper uses an electron gyromagnetic ratio of 27.97 GHz per tesla, so the flip frequency rises by about 28 GHz for every tesla. The nucleus is far less magnetic: numbers in the 2013 paper give about 17 MHz per tesla, more than a thousand times slower. That weakness makes the nucleus hard to disturb, good for storing information, and hard to measure, a problem the group later solved by reading the nucleus through the electron.",
        "Why silicon? The 2012 paper notes that its device architecture is compatible with modern integrated-circuit technology. Silicon can also be purified so that almost every atom is silicon-28, which has no nuclear spin, leaving the donor in a magnetically quiet environment.",
      ],
      worked: {
        title: "Worked example: why the experiments run at high field and about 0.1 kelvin",
        steps: [
          "Electron flip frequency: f = 27.97 GHz/T × B. At B = 1.5 T (Device B in the 2014 paper), f = 27.97 × 1.5 = 41.96 GHz.",
          "Energy of one flip: E = h × f = 6.626 × 10^-34 J s × 41.96 × 10^9 Hz ≈ 2.78 × 10^-23 J, about 174 microelectronvolts.",
          "Thermal energy at that paper’s electron temperature of about 100 mK: k_B × T = 1.381 × 10^-23 J/K × 0.1 K ≈ 1.38 × 10^-24 J, about 8.6 microelectronvolts.",
          "Ratio: E / (k_B T) ≈ 174 / 8.6 ≈ 20. The Boltzmann factor e^-20 ≈ 2 × 10^-9, so in equilibrium almost every electron sits in spin down: a clean starting state.",
          "For the 2010 readout at B = 5 T: f = 139.85 GHz and E ≈ 578 microelectronvolts. At an electron temperature of about 200 mK, k_B T ≈ 17 microelectronvolts, a ratio of about 34. That wide gap lets a charge sensor tell the two spin energies apart.",
        ],
      },
    },
    {
      heading: "2010: reading one electron spin in a single shot",
      paras: [
        "Before a spin can be a qubit, someone has to read it. A spin’s magnetic moment is far too small for a circuit to detect directly, so the 2010 experiment, with Morello as first author, converted spin into charge. Phosphorus donors were implanted into a 90 by 90 nanometre window beside a silicon single-electron transistor (SET), a tiny island of electrons whose current switches on and off when a single charge nearby changes.",
        "The method is called spin-to-charge conversion. Gate voltages place the SET island’s energy level between the donor’s spin-down and spin-up energies. A spin-up electron then has enough energy to tunnel onto the island; a spin-down electron does not. When a spin-up electron leaves, the donor becomes charged, the SET current changes, and soon a spin-down electron tunnels back in. A brief blip in current means up; no blip means down.",
        "The numbers show how delicate this is. Of about 18 donors expected in the window, roughly 3 sat close enough, about 30 to 60 nm from the island, to be tunnel-coupled. Simulated tunnel times were about 10 microseconds for a spin-up electron to leave and about 40 microseconds for a spin-down electron to return. The abstract reports readout fidelity better than 90%; at the best threshold the visibility was about 92%, with about 99% fidelity for spin down and 93% for spin up.",
        "The team also measured the spin lifetime T1 at several fields and fitted the relaxation rate to a constant plus a term growing as B to the fifth power, the law expected when a spin relaxes by emitting a lattice vibration at low temperature. The abstract reports lifetimes approaching a second below 2 T. In 2010 the group had a long-lived spin and a single-shot way to read it, but not yet coherent control.",
      ],
      worked: {
        title: "Worked example: the spin lifetime from the 2010 fit",
        steps: [
          "The paper fits 1/T1 = K0 + K5 × B^5 for B of 2 T and above, with K0 = 1.84 per second and K5 = 0.0076 per second per tesla^5.",
          "At B = 2 T: B^5 = 32, so 1/T1 = 1.84 + 0.24 = 2.08 per second, and T1 ≈ 0.48 s.",
          "At B = 3 T: B^5 = 243, so 1/T1 = 1.84 + 1.85 = 3.69 per second, and T1 ≈ 0.27 s.",
          "At B = 5 T, the readout field: B^5 = 3125, so 1/T1 = 1.84 + 23.75 = 25.59 per second, and T1 ≈ 39 ms.",
          "Even at 5 T, T1 is about 390 times longer than the 100 microsecond window in which the team looked for spin-up events, so the spin rarely relaxes during a measurement.",
          "Doubling the field multiplies the fifth-power term by 2^5 = 32. The later qubit papers we opened ran at about 1.4 to 1.8 T, where this term is small.",
        ],
      },
    },
    {
      heading: "2012: the electron of one phosphorus atom becomes a qubit",
      paras: [
        "Two years later the group, with Jarryd Pla as first author, added coherent control. “A single-atom electron spin qubit in silicon” appeared in Nature on 19 September 2012 (volume 489, pages 541–545). The device used natural silicon and kept the single-shot readout of 2010. What was new was electron spin resonance performed on the chip: microwaves delivered through the device produced an oscillating magnetic field at the donor.",
        "When that field’s frequency matches the spin’s Zeeman frequency, the spin rotates steadily from down towards up and back. These Rabi oscillations are the standard proof that a two-level system is being driven coherently rather than simply heated. Stopping the drive at a chosen moment leaves the spin in a chosen superposition, which is a single-qubit gate.",
        "To test how long a superposition survives, the team used a Hahn echo. A first pulse creates an equal superposition, which then drifts because the local magnetic field varies slightly. Halfway through the wait, a second pulse flips the spin so that the drift of the first half is undone in the second half. If the spin returns to its starting point, coherence survived. The Hahn echo coherence time T2 exceeded 200 microseconds.",
        "The abstract says T2 should be longer in isotopically enriched silicon-28. Natural silicon contains some silicon-29, which carries a nuclear spin; those spins slowly flip and create a fluctuating background that the electron feels. UNSW’s 2024 profile calls this result the world’s first demonstration of a spin qubit in silicon; that is the university’s own description of its work.",
      ],
    },
    {
      heading: "2013: reading a single nucleus through its electron",
      paras: [
        "The next target was the phosphorus nucleus. A nucleus is far better isolated than an electron, and for the same reason harder to read. The 2013 paper, again first-authored by Pla, used the electron as a messenger. Because of the hyperfine interaction, the electron’s flip frequency depends on whether the nucleus points up or down: the two possible lines are separated by the hyperfine constant A. A microwave pulse at one of them flips the electron only if the nucleus is in the matching state, and the electron is then read in a single shot.",
        "This hardly disturbs the nucleus, so it can be repeated on the same nuclear state, a property called quantum non-demolition. Repetition builds confidence. The paper reports nuclear readout fidelity above 99.8%, with non-demolition fidelities of 99.84% for down and 99.993% for up, from an optimised 100-shot sequence lasting 104 ms.",
        "To rotate the nucleus the team used radio-frequency pulses: nuclear magnetic resonance on one atom. The nuclear frequency depends on the electron. With the electron removed (the ionised donor, D+), the nucleus precesses at its bare Zeeman frequency; with it present (the neutral donor, D0), the frequency becomes half the hyperfine constant plus or minus that Zeeman frequency, depending on the electron’s state. Putting the electron on or off the donor works like a switch.",
        "The coherence numbers show what the switch is worth: a nuclear Hahn echo time of 60 ms with the electron removed and 3.5 ms with it present. Single-qubit control fidelity exceeded 98%. One phosphorus atom now carried two working qubits, its electron and its nucleus.",
      ],
      table: {
        caption: "Single phosphorus-31 nuclear spin in natural silicon, 2013 paper (arXiv:1302.0047)",
        head: ["Quantity", "Ionised donor (D+)", "Neutral donor (D0)"],
        rows: [
          ["Hahn echo coherence time T2", "60.0 ms", "3.5 ms"],
          ["Dephasing time T2*", "3.3 ms", "0.84 ms"],
          ["Nuclear resonance frequency", "γn × B0", "A/2 ± γn × B0"],
          ["Measured hyperfine constant A", "not applicable (no electron)", "114.30 MHz"],
        ],
      },
      worked: {
        title: "Worked example: three nuclear resonance lines at 1.77 tesla",
        steps: [
          "The paper reports the ionised-donor line at 30.5485 MHz with B0 = 1.77 T. Dividing, γn ≈ 30.5485 / 1.77 ≈ 17.26 MHz per tesla (our division).",
          "Half the measured hyperfine constant: A/2 = 114.30 / 2 = 57.15 MHz.",
          "Electron down: ν = A/2 + γn B0 = 57.15 + 30.55 = 87.70 MHz. Electron up: ν = A/2 − γn B0 = 57.15 − 30.55 = 26.60 MHz.",
          "So one nucleus has three possible frequencies, about 26.6, 30.5 and 87.7 MHz. A pulse at one of them rotates the nucleus only when the electron is in the matching state.",
        ],
      },
    },
    {
      heading: "2014: thirty seconds of quantum memory in purified silicon",
      paras: [
        "The 2014 paper, first-authored by Juha Muhonen and published in Nature Nanotechnology (volume 9, page 986), built the same kind of device on isotopically engineered silicon-28 with a residual silicon-29 concentration of 800 parts per million. The abstract states the open question: bulk silicon-28 was known to give long coherence, but would a single donor a few nanometres from a disordered oxide interface and metal gates keep that advantage?",
        "It did. The paper reports coherence above 30 seconds and control fidelity above 99.99% for a single solid-state qubit, and its noise spectroscopy indicated that the interface was not what limited coherence. The authors say this contradicts common belief; that is their reading of their own measurements.",
        "The 30 second figure relies on dynamical decoupling. A single Hahn echo cancels noise that stays constant; noise that changes slowly leaks through. Many refocusing pulses in quick succession, as in the Carr-Purcell-Meiboom-Gill (CPMG) sequence, cancel slower fluctuations too. The longest time in the paper, 35.6 s, is the CPMG coherence of the ionised nucleus; its Hahn echo time was 1.75 s and its free dephasing time 0.6 s.",
        "Measurement fidelities were about 97% for the electron and 99.99% for the nucleus. Control fidelities, estimated from Carr-Purcell sequences rather than randomized benchmarking, were about 99.6% for the electron, 99.9% for the neutral-donor nucleus and 99.99% for the ionised one. These were single-qubit results; two-qubit gates between donors came later. Compared with the 2013 device, purification lengthened the ionised nucleus’s Hahn echo from 60 ms to 1.75 s, a factor of about 29, and decoupling added a further factor of about 20.",
      ],
      table: {
        caption: "Coherence times in isotopically enriched silicon-28, 2014 paper (values reported in the main text)",
        head: ["Qubit", "T2* (free dephasing)", "Hahn echo T2", "CPMG T2"],
        rows: [
          ["Electron on phosphorus donor", "270 µs (Device A)", "about 1 ms", "0.56 s (Device B)"],
          ["Phosphorus nucleus, neutral donor", "about 500 µs", "20 ms (Device B)", "given only in the supplement"],
          ["Phosphorus nucleus, ionised donor", "0.6 s (Device B)", "1.75 s (Device B)", "35.6 s (Device B)"],
        ],
      },
    },
    {
      heading: "2020: driving a nucleus with an electric field, by accident",
      paras: [
        "Magnetic resonance has a drawback on a chip: strong oscillating magnetic fields need large antenna currents, which spread over a wide area. Electric fields can be confined by small gates, the way transistors are controlled. A UNSW release of 12 March 2020 describes how Morello’s team flipped a nucleus with an electric field alone, in a paper published in Nature.",
        "According to the release, the team was attempting nuclear magnetic resonance on a single antimony atom. They applied so much power that the antenna was damaged. The experiment kept working, because the broken antenna now produced a strong oscillating electric field, and the team realised they were doing electric resonance. The release quotes Morello saying they “rediscovered” the effect “by complete accident”. It had first been proposed in 1961 by Nicolaas Bloembergen, a Nobel laureate and pioneer of magnetic resonance.",
        "The physics needs a nucleus that is not a perfect sphere. A nucleus with spin above one-half has an electric quadrupole moment, a slightly squashed or stretched charge distribution. Antimony has a large nuclear spin; the 2025 cat-state paper uses antimony-123, with spin 7/2. The release says modelling showed the electric field distorting the atomic bonds around the nucleus, which makes it reorient. At the right frequency the nucleus steps between its levels, as it would under an oscillating magnetic field.",
        "Morello’s analogy in the release is a billiard table: magnetic resonance is like moving one ball by shaking the whole table, and electric resonance is like being handed a cue. The result opened the way to the antimony qudit experiments that followed.",
      ],
    },
    {
      heading: "2022: two nuclei, one electron and gate set tomography",
      paras: [
        "A computer needs two-qubit gates. The 2022 paper, first-authored by Mateusz Mądzik, used two implanted phosphorus nuclei that shared one electron. UNSW’s staff page lists it in Nature in 2022. Its abstract states the challenge: nuclear spins were early qubit candidates because of their coherence and small size, but coupling them in a device and running multi-qubit operations at fault-tolerant fidelity had been hard.",
        "The two-qubit gate is a controlled-Z. Each nucleus shifts the electron’s resonance through the hyperfine interaction, so the electron has four possible frequencies, one per combination of nuclear states. A pulse that rotates the electron through a full circle, for one combination only, returns the electron to its start while adding a geometric phase of minus one to that combination. That conditional sign flip is a controlled-Z gate on the two nuclei, and with it the team made Bell states between them with fidelity up to 94.2%.",
        "The gates were checked with gate set tomography, which characterises a whole set of operations together, including state preparation and measurement errors, instead of assuming those are perfect. Average gate fidelities were up to 99.95% for one-qubit gates and 99.37% for the two-qubit gate, with 98.95% for two-qubit preparation and measurement. Entangling both nuclei with the electron gave a three-qubit GHZ state with 92.5% fidelity.",
        "The abstract concludes that nuclear spins in silicon are approaching the performance needed for fault-tolerant processors. Approaching is not reaching, and the device held two nuclear qubits around one electron. The abstract points to the next step: electrons can be coupled or moved over larger distances.",
      ],
      worked: {
        title: "Worked example: an error budget from the 2022 fidelities",
        steps: [
          "Two-qubit gate error = 1 − 0.9937 = 0.63%. One-qubit gate error = 1 − 0.9995 = 0.05%.",
          "Take a small circuit of 10 two-qubit and 20 one-qubit gates, with independent errors.",
          "All two-qubit gates succeed: 0.9937^10 ≈ 0.939. All one-qubit gates succeed: 0.9995^20 ≈ 0.990.",
          "Whole circuit without a gate error: 0.939 × 0.990 ≈ 0.929, about 93%. The two-qubit gates cause about six times more failures than the one-qubit gates, though there are half as many.",
          "Add preparation and measurement at 98.95%: 0.929 × 0.9895 ≈ 0.919. For this device, improving the two-qubit gate and readout matters far more than improving single-qubit rotations.",
        ],
      },
    },
    {
      heading: "2025: an eight-level nucleus and Schrödinger cat states",
      paras: [
        "A phosphorus nucleus has two levels. An antimony-123 nucleus, with spin 7/2, has eight, because a spin I has 2I + 1 orientations along the field. A many-level system used for quantum information is called a qudit. Morello’s ARC Laureate Fellowship (2024–2029) is titled “Establishing practical quantum information in higher dimensions”, and the antimony experiments fit that aim.",
        "In the 2025 paper, first-authored by Xi Yu and published in Nature Physics according to UNSW’s January 2025 release, one antimony atom sat in a silicon device fabricated at UNSW by Danielle Holmes. At 1.384 T the eight levels are separated by a Zeeman frequency near 7.7 MHz, and the quadrupole interaction makes neighbouring transitions differ by about 28 kHz. That small difference lets each of the seven transitions be driven separately.",
        "The team built a Schrödinger cat state, an equal superposition of the two most extreme orientations, fully down (−7/2) and fully up (+7/2), and encoded logical 0 and 1 in those states. In the release, Xi Yu explains that turning a 0 into a 1 would take seven consecutive errors, and Morello adds that an error can be detected and corrected before more accumulate. A multi-frequency drive rotates the whole eight-level spin as one object, acting as a logical operation on the encoded qubit.",
        "The paper also uses a “virtual SNAP” operation, which gives each level its own phase by changing the reference phases in the control software rather than sending a pulse; the paper calls it instantaneous and error-free to the 4 ns resolution of the electronics. The best cat-state fidelity was 0.874, or 0.913 after removing a known phase offset. The cat state dephased faster than an ordinary spin state, the price of making its two parts as different as possible.",
      ],
      table: {
        caption: "Antimony-123 nuclear qudit at 1.384 T, 2025 paper (arXiv:2405.15494)",
        head: ["Quantity", "Value reported"],
        rows: [
          ["Nuclear spin and number of levels", "I = 7/2, d = 8 levels"],
          ["Separately addressable nuclear transitions", "7"],
          ["Spacing between neighbouring transitions (quadrupole)", "about 28 kHz"],
          ["T2* of a spin coherent state (Ramsey)", "49 ms"],
          ["Hahn echo T2 of a spin coherent state", "114 ms"],
          ["T2* of the largest cat state", "15.0 ms"],
          ["Cat state fidelity, virtual-SNAP method", "0.874 (0.913 after removing a 24.1° phase shift)"],
        ],
      },
      worked: {
        title: "Worked example: how many errors flip a cat-encoded bit?",
        steps: [
          "Spin 7/2 has orientations m = −7/2, −5/2, −3/2, −1/2, +1/2, +3/2, +5/2, +7/2: 2 × 7/2 + 1 = 8 levels.",
          "A typical nuclear error changes m by one step. Going from logical 0 (m = −7/2) to logical 1 (m = +7/2) needs 7/2 − (−7/2) = 7 steps, matching the seven errors in UNSW’s release. For an ordinary qubit, one error flips 0 into 1.",
          "Toy model only: if each step error had probability 0.01 and all seven pointed the same way independently, the chance would be 0.01^7 = 10^-14, against 10^-2 for one error.",
          "The real gain is smaller, since errors point both ways and the cat dephases about 3.3 times faster than a coherent state (49 / 15 ≈ 3.3). The key benefit is detectability: a state one or two steps from −7/2 is still far from +7/2, so the error can be found and undone.",
        ],
      },
    },
    {
      heading: "2025: linking nuclei through two separate electrons",
      paras: [
        "The 2022 processor had a hard limit: its two nuclei interacted only because they shared one electron, and one electron can reach only a few nuclei. A 2025 Science paper first-authored by Holly Stemp (volume 389, pages 1234–1238) took the next step, entangling the nuclei of two phosphorus donors that each had their own electron.",
        "The method uses the exchange interaction. When two electrons’ wave functions overlap, the pair’s energy depends on whether their spins are parallel or antiparallel. Each electron’s resonance frequency then depends on the other electron and, through the hyperfine interaction, on both nuclei. With the right pulses this chain produces a controlled-Z gate between the two nuclei. The arXiv abstract reports donor separations of up to 20 nm.",
        "The entanglement was real but modest: a nuclear Bell state with fidelity of 76 ± 5% and concurrence of 0.67 ± 0.05, where concurrence runs from 0 for no entanglement to 1 for a perfect Bell pair. The paper presents the method as a route to scalable nuclear-spin processors; for now its Bell fidelity is well below the 94.2% of the 2022 shared-electron scheme.",
        "Twenty nanometres is dozens of times the distance between neighbouring silicon atoms, which are about a quarter of a nanometre apart. Together, the 2022 and 2025 papers outline how a donor processor could grow: small registers of nuclei around a shared electron, linked through electron exchange or moving electrons. Neither paper claims to have built that larger machine.",
      ],
    },
    {
      heading: "What the work has not shown, and where it stands in late 2026",
      paras: [
        "A list of records is not a finished computer. The largest register in the sources we opened is three qubits, two nuclei and one electron, in 2022, with a best two-qubit fidelity of 99.37%. The 2025 entanglement through two electrons reached a Bell fidelity of 76 ± 5%. No opened source reports an error-corrected logical qubit made from donor spins, and the 2022 abstract describes the platform as approaching, not reaching, fault-tolerant performance.",
        "There are practical limits too. Donors were placed by ion implantation, and not every implanted atom ends up usable: the 2010 device expected about 18 donors in its window, of which roughly 3 were usable. High-fidelity nuclear readout takes tens of milliseconds, such as 104 ms for 100 shots in 2013. The experiments need millikelvin temperatures and fields of about one to five tesla. And the cat encoding guards against step errors while making the state more sensitive to dephasing.",
        "As of December 2026, the most recent result in the sources we opened is the September 2025 Science paper. UNSW’s research profile lists a US Army Research Office grant, “Novel Integrated Nuclear-Electron Spins (NINES)”, for 2023–2027, and the Laureate Fellowship on higher-dimensional quantum information for 2024–2029, which show where the group’s effort is aimed. We did not open sources on later results and make no claim about them.",
      ],
      table: {
        caption: "Milestones from Morello’s group, as reported in the papers we opened",
        head: ["Year", "Result", "Key number reported"],
        rows: [
          ["2010", "Single-shot readout of an electron spin on a phosphorus donor", "Readout fidelity above 90%"],
          ["2012", "Coherent control of a single donor electron in natural silicon", "Hahn echo T2 above 200 µs"],
          ["2013", "Single phosphorus nuclear spin qubit", "Readout fidelity above 99.8%; T2 60 ms (ionised)"],
          ["2014", "Donor spins in enriched silicon-28", "Coherence above 30 s; control fidelity above 99.99%"],
          ["2022", "Two nuclei plus one electron, gate set tomography", "Two-qubit gate fidelity 99.37%; GHZ fidelity 92.5%"],
          ["2025", "Antimony nuclear qudit cat states", "8 levels; cat fidelity up to 0.913 after phase correction"],
          ["2025", "Nuclei entangled via two exchange-coupled electrons", "Bell fidelity 76 ± 5% at up to 20 nm"],
        ],
      },
    },
    {
      heading: "Teaching, outreach and recognition",
      paras: [
        "UNSW’s December 2024 profile says Morello helped establish the university’s Bachelor of Quantum Engineering and contributed to several YouTube videos on quantum technology. He describes his aim there as inspiring younger generations to take up the challenge of working in the field, and his advice is to “always put people first”. The same article reports his selection as one of Cell Press’s “50 Scientists that Inspire”.",
        "His UNSW research profile lists awards on both sides of that work. On the research side are the 2011 Eureka Prize shared with Dzurak, the 2013 Malcolm McIntosh Prize and David Syme Research Prize, a 2014 NSW Science and Engineering Award, the 2019 Walter Boas Medal, and the 2017 Rolf Landauer and Charles H. Bennett Award for Quantum Computing, cited “for remarkable achievements in the experimental development of spin qubits in silicon”. On the teaching side are a 2017 UNSW Vice-Chancellor’s Award for Teaching Excellence and the Australian Institute of Physics Community Outreach to Physics Award in 2021.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Single-shot readout of an electron spin in silicon",
      year: "2010",
      description:
        "As first author, Morello led the experiment that read the spin of an electron on an implanted phosphorus donor in one shot. A silicon single-electron transistor beside the donor detected whether the electron tunnelled out, which at high field happens only for spin up. Readout fidelity exceeded 90% at 5 T, and spin lifetimes approached a second below 2 T.",
    },
    {
      title: "Electron and nuclear spin qubits in a single phosphorus atom",
      year: "2012–2013",
      description:
        "With Jarryd Pla as first author, the group showed coherent control of the donor’s electron, with Hahn echo T2 above 200 µs (Nature, 2012). A year later they used the electron as a messenger to read the phosphorus nucleus with fidelity above 99.8% and rotated it with radio-frequency pulses, reaching 60 ms coherence for the ionised donor. One atom carried two qubits.",
    },
    {
      title: "Coherence above 30 seconds in a nanoelectronic device",
      year: "2014",
      description:
        "Building the device on enriched silicon-28 with 800 ppm residual silicon-29, Juha Muhonen, Morello and colleagues measured a CPMG coherence time of 35.6 s for an ionised phosphorus nucleus and control fidelity above 99.99%. Their noise spectroscopy indicated that the nearby oxide interface did not limit coherence, which the authors described as contrary to common belief.",
    },
    {
      title: "Nuclear electric resonance in a single antimony atom",
      year: "2020",
      description:
        "After an antenna was damaged by high power, the group found that a single antimony nucleus could be driven by an oscillating electric field instead of a magnetic one. The effect works through the nuclear electric quadrupole moment and had been proposed by Nicolaas Bloembergen in 1961. UNSW’s release says the method could allow single-atom quantum computers without oscillating magnetic fields.",
    },
    {
      title: "Precision tomography of a three-qubit donor processor",
      year: "2022",
      description:
        "Mateusz Mądzik, Morello and colleagues ran a geometric controlled-Z gate between two phosphorus nuclei sharing one electron and characterised it by gate set tomography: 99.95% for one-qubit gates and 99.37% for the two-qubit gate. They also made a three-qubit GHZ state with 92.5% fidelity, and concluded that nuclear spins in silicon are approaching fault-tolerant performance.",
    },
    {
      title: "Cat states and scalable entanglement of nuclei",
      year: "2025",
      description:
        "Xi Yu and colleagues prepared Schrödinger cat states in the eight-level antimony-123 nucleus, encoding a bit so that seven step errors are needed to flip it. Holly Stemp and colleagues entangled two phosphorus nuclei up to 20 nm apart through the exchange interaction between their own electrons, with a Bell fidelity of 76 ± 5%.",
    },
  ],
  honors: [
    { year: "2011", name: "Eureka Prize for Scientific Research (with Andrew Dzurak)" },
    { year: "2013", name: "Malcolm McIntosh Prize for Physical Scientist of the Year" },
    { year: "2013", name: "David Syme Research Prize" },
    { year: "2014", name: "NSW Science and Engineering Award, Emerging Technologies category" },
    { year: "2016", name: "APS Outstanding Referee" },
    { year: "2017", name: "Rolf Landauer and Charles H. Bennett Award for Quantum Computing" },
    { year: "2017", name: "Fellow of the American Physical Society" },
    { year: "2017", name: "Fellow of the Royal Society of New South Wales" },
    { year: "2017", name: "Pollock Memorial Lectureship, Royal Society of New South Wales" },
    { year: "2017", name: "UNSW Vice-Chancellor’s Award for Teaching Excellence" },
    { year: "2019", name: "Walter Boas Medal, Australian Institute of Physics" },
    { year: "2021", name: "Community Outreach to Physics Award, Australian Institute of Physics" },
    { year: "2024", name: "ARC Laureate Fellowship (2024–2029)" },
    { year: "2024", name: "Selected as one of Cell Press’s “50 Scientists that Inspire” (reported by UNSW in December 2024)" },
  ],
  publications: [
    {
      title: "Single-shot readout of an electron spin in silicon",
      year: "2010",
      venue: "arXiv:1003.2679 (A. Morello et al.)",
      url: "https://ar5iv.labs.arxiv.org/html/1003.2679",
    },
    {
      title: "A single-atom electron spin qubit in silicon",
      year: "2012",
      venue: "Nature 489, 541–545",
      url: "https://www.nature.com/articles/nature11449",
    },
    {
      title: "High-fidelity readout and control of a nuclear spin qubit in silicon",
      year: "2013",
      venue: "arXiv:1302.0047 (J. J. Pla et al.)",
      url: "https://arxiv.org/pdf/1302.0047",
    },
    {
      title: "Storing quantum information for 30 seconds in a nanoelectronic device",
      year: "2014",
      venue: "Nature Nanotechnology 9, 986",
      url: "https://www.arxiv.org/abs/1402.7140",
    },
    {
      title: "Precision tomography of a three-qubit donor quantum processor in silicon",
      year: "2022",
      venue: "Nature (arXiv:2106.03082)",
      url: "https://arxiv.org/abs/2106.03082v3",
    },
    {
      title: "Schrödinger cat states of a nuclear spin qudit in silicon",
      year: "2025",
      venue: "Nature Physics (arXiv:2405.15494)",
      url: "https://arxiv.org/html/2405.15494v2",
    },
    {
      title: "Scalable entanglement of nuclear spins mediated by electron exchange",
      year: "2025",
      venue: "Science 389, 1234–1238",
      url: "https://arxiv.org/abs/2503.06872v2",
    },
  ],
  legacy: [
    "Morello’s group supplied, step by step, the experimental chain that a single-atom qubit in silicon needs: single-shot readout of one electron spin, coherent rotation of it, readout and control of the nucleus through the electron, and evidence that these spins stay coherent for seconds inside a gated nanostructure. Each link was published with its numbers, giving other groups a clear baseline to compare against.",
    "The work changed how nuclear spins are seen. The 2022 abstract notes that nuclei were early qubit candidates but had been hard to couple and operate with high fidelity inside a device. Single-nucleus readout above 99.8% (2013), coherence above 30 seconds (2014) and tomographically checked two-qubit gates between nuclei (2022) moved them from passive memory to working qubits.",
    "The antimony programme added two ideas with reach beyond silicon: local electric gates can drive a nucleus, and a single high-spin nucleus can host a small error-detecting encoding with no extra qubits. Alongside the research, UNSW credits Morello with helping to set up its Bachelor of Quantum Engineering, and his awards include recognition for teaching and for community outreach in physics.",
  ],
  misconceptions: [
    {
      myth: "The 30 second result means the qubit kept its state for 30 seconds without help.",
      fact: "The 35.6 s figure is a CPMG coherence time, obtained with many refocusing pulses that cancel slow noise. The same ionised nucleus had a Hahn echo time of 1.75 s and a free dephasing time of 0.6 s.",
    },
    {
      myth: "Morello’s group has built a fault-tolerant silicon quantum computer.",
      fact: "The largest register in the sources we opened has three qubits, and the 2022 paper says nuclear spins are approaching, not reaching, the performance needed for fault tolerance. No opened source reports an error-corrected logical qubit made from donors.",
    },
    {
      myth: "A Schrödinger cat state in a nucleus is a large object in two states at once.",
      fact: "It is a superposition of the two most extreme orientations of one antimony nucleus, fully down and fully up. It is called a cat because its two parts are as different as the system allows, so seven step errors are needed to turn one into the other.",
    },
  ],
  faq: [
    {
      q: "What is Andrea Morello known for?",
      a: "He leads a group at UNSW Sydney that turned single donor atoms in silicon into qubits. The milestones include the first single-shot readout of an electron spin in silicon (2010), control of the electron (2012) and nucleus (2013) of one phosphorus atom, coherence above 30 seconds (2014), electric control of an antimony nucleus (2020), a three-qubit donor processor checked by gate set tomography (2022), and in 2025 cat states in an antimony nucleus and nuclear entanglement through two electrons.",
    },
    {
      q: "Where did he study and work, and what is his nationality?",
      a: "UNSW’s pages list a Master’s in electronics engineering from the Politecnico di Torino, Italy (1998), a PhD in physics from Leiden University, the Netherlands (2004), two postdoctoral years at the University of British Columbia, Canada, and a post at UNSW Sydney, Australia, since 2006. None of the sources we opened state his nationality, birth year or birthplace, so we do not give them and do not infer them from places of study.",
    },
    {
      q: "Why use phosphorus atoms in silicon as qubits?",
      a: "A phosphorus atom in silicon has one spare electron, bound to it at low temperature, and a nucleus with spin one-half; both spins can store a qubit. Silicon can be purified so that almost every atom is silicon-28, which has no nuclear spin, giving a magnetically quiet environment. The 2012 paper also stresses that the devices are compatible with standard integrated-circuit technology.",
    },
    {
      q: "How do you read the spin of a single electron?",
      a: "By turning spin into charge. In a strong field spin up has more energy than spin down, and the device is tuned so that only a spin-up electron can tunnel from the donor onto a nearby single-electron transistor. When it does, the transistor current changes briefly until a spin-down electron refills the donor. In the 2010 experiment at 5 T this gave readout fidelity above 90%.",
    },
    {
      q: "How is a single nucleus read and controlled?",
      a: "Through the electron. The hyperfine interaction makes the electron’s resonance frequency depend on whether the nucleus is up or down. A microwave pulse at one frequency flips the electron only if the nucleus matches, and the electron is then read in one shot. Repeating this gave nuclear readout above 99.8% in 2013. Radio-frequency pulses at the nuclear frequencies rotate the nucleus itself.",
    },
    {
      q: "What is nuclear electric resonance?",
      a: "Flipping a nuclear spin with an oscillating electric field rather than a magnetic one. It works for nuclei with spin above one-half, such as antimony, whose electric quadrupole moment responds to changes in the local electric field gradient. Nicolaas Bloembergen proposed it in 1961; UNSW announced in March 2020 that Morello’s team had shown it on a single antimony atom, after a damaged antenna began producing strong electric fields.",
    },
    {
      q: "How good are the two-qubit gates between nuclei?",
      a: "In the 2022 device, where two phosphorus nuclei shared one electron, gate set tomography gave a two-qubit average gate fidelity of 99.37% and one-qubit fidelities up to 99.95%, with Bell state fidelity up to 94.2%. In the 2025 Science paper, where each nucleus had its own electron and the electrons were coupled by exchange, the Bell state fidelity was 76 ± 5% at separations of up to 20 nm.",
    },
    {
      q: "What is a qudit, and why use antimony?",
      a: "A qudit is a quantum system with more than two levels used to carry information. The antimony-123 nucleus has spin 7/2 and so eight levels, and quadrupole shifts of about 28 kHz between neighbouring transitions at 1.384 T let each of its seven transitions be driven separately. Morello’s ARC Laureate Fellowship (2024–2029) is about practical quantum information in higher dimensions, and the 2025 cat-state experiment builds on this nucleus.",
    },
  ],
  famousQuote: {
    text: "If an error occurs, we detect it straight away, and we can correct it before further errors accumulate.",
    source: "Andrea Morello, UNSW Sydney news release on the antimony cat-state experiment, 15 January 2025",
  },
  related: [
    { label: "Spin qubit", href: "/dictionary/spin-qubit" },
    { label: "Nuclear spin qubit", href: "/dictionary/nuclear-spin-qubit" },
    { label: "Qudit", href: "/dictionary/qudit" },
    { label: "Spin echo", href: "/dictionary/spin-echo" },
    { label: "T1 and T2 times", href: "/dictionary/t1-t2-times" },
    { label: "Quantum non-demolition measurement", href: "/dictionary/quantum-non-demolition-measurement" },
    { label: "Gate set tomography", href: "/dictionary/gate-set-tomography" },
    { label: "Controlled-Z gate", href: "/dictionary/controlled-z-gate" },
    { label: "GHZ state", href: "/dictionary/ghz-state" },
    { label: "Quantum hardware", href: "/hardware" },
  ],
  relatedPeople: ["michelle-simmons", "lieven-vandersypen", "david-divincenzo", "david-wineland", "isaac-chuang"],
  reviewed: "December 2026",
  sources: [
    {
      title: "UNSW Research: Scientia Professor Andrea Morello",
      url: "https://research.unsw.edu.au/people/scientia-professor-andrea-morello",
      note: "UNSW research profile: degrees and years (Turin 1998, Leiden 2004), UBC postdoc, joining UNSW in 2006, CQC2T role from 2008, ARC Laureate and NINES grants with dates, the full list of awards with years, and publication counts.",
    },
    {
      title: "UNSW staff page: Scientia Professor Andrea Morello",
      url: "https://www.unsw.edu.au/staff/andrea-morello",
      note: "UNSW staff page: confirms education, current title and research areas, and lists the three-qubit precision tomography paper as Nature, 2022. No nationality or birthplace stated.",
    },
    {
      title: "UNSW news (December 2024): Quantum engineer Andrea Morello on his goal of demystifying quantum science",
      url: "https://www.unsw.edu.au/news/2024/12/quantum-engineer-andrea-morello-on-his-goal-of-demystifying-quantum-science",
      note: "UNSW profile article: two-year UBC postdoc on molecular magnets, start at UNSW as senior postdoc, the circa 2008 redesign, Bachelor of Quantum Engineering, Cell Press selection, and short quotes on advice.",
    },
    {
      title: "Morello et al., Single-shot readout of an electron spin in silicon (arXiv:1003.2679, ar5iv full text)",
      url: "https://ar5iv.labs.arxiv.org/html/1003.2679",
      note: "Full text of the 2010 paper: author list, device layout, temperatures, readout fidelity and visibility, tunnel times, and the T1 fit with K0 and K5 values used in our worked example.",
    },
    {
      title: "Pla et al., A single-atom electron spin qubit in silicon (Nature 489, 541–545, 2012)",
      url: "https://www.nature.com/articles/nature11449",
      note: "Nature article page: authors, volume, pages, online date of 19 September 2012, and the abstract’s Hahn echo coherence time above 200 µs in natural silicon.",
    },
    {
      title: "Pla et al., High-fidelity readout and control of a nuclear spin qubit in silicon (arXiv:1302.0047)",
      url: "https://arxiv.org/pdf/1302.0047",
      note: "Full text of the 2013 nuclear qubit paper: readout and QND fidelities, D+ and D0 coherence times, measured hyperfine constant, NMR frequency formulas and the 30.5485 MHz line at 1.77 T.",
    },
    {
      title: "Muhonen et al., Storing quantum information for 30 seconds in a nanoelectronic device (arXiv abstract)",
      url: "https://www.arxiv.org/abs/1402.7140",
      note: "arXiv abstract page: author list, journal reference Nature Nanotechnology 9, 986 (2014), coherence above 30 s, control fidelity above 99.99%, and the interface conclusion.",
    },
    {
      title: "Muhonen et al., Storing quantum information for 30 seconds in a nanoelectronic device (ar5iv full text)",
      url: "https://ar5iv.arxiv.org/html/1402.7140",
      note: "Full text of the 2014 paper: T2*, Hahn and CPMG times for electron and nucleus, 800 ppm residual silicon-29, fields, electron temperature, the 27.97 GHz/T electron gyromagnetic ratio, and measurement and control fidelities.",
    },
    {
      title: "Mądzik et al., Precision tomography of a three-qubit donor quantum processor in silicon (arXiv:2106.03082)",
      url: "https://arxiv.org/abs/2106.03082v3",
      note: "arXiv abstract page: authors, geometric controlled-Z gate via a shared electron, gate set tomography fidelities (99.95%, 99.37%, 98.95%), Bell fidelity 94.2% and GHZ fidelity 92.5%.",
    },
    {
      title: "UNSW news (12 March 2020): Engineers crack 58-year-old puzzle on way to quantum breakthrough",
      url: "https://www.unsw.edu.au/newsroom/news/2020/03/engineers-crack-58-year-old-puzzle-on-way-to-quantum-breakthroug",
      note: "UNSW release on nuclear electric resonance: Nature publication, Bloembergen’s 1961 proposal, the damaged antenna, the modelling explanation, and Morello’s billiard analogy and short quotes.",
    },
    {
      title: "Yu et al., Schrödinger cat states of a nuclear spin qudit in silicon (arXiv:2405.15494v2)",
      url: "https://arxiv.org/html/2405.15494v2",
      note: "Full text: antimony-123 spin 7/2 with 8 levels, field 1.384 T, 7.7 MHz and 28 kHz splittings, coherence times, virtual-SNAP method and cat-state fidelities.",
    },
    {
      title: "UNSW news (15 January 2025): This metaphorical cat is both dead and alive",
      url: "https://www.unsw.edu.au/newsroom/news/2025/01/quantum-computing-schroedingers-cat-silicon-chip",
      note: "UNSW release on the cat-state paper: Nature Physics publication, Xi Yu as first author, chip by Danielle Holmes, antimony implanted by University of Melbourne colleagues, the seven-errors point, and the quote used on this page.",
    },
    {
      title: "Stemp et al., Scalable entanglement of nuclear spins mediated by electron exchange (arXiv:2503.06872v2)",
      url: "https://arxiv.org/abs/2503.06872v2",
      note: "arXiv abstract page: journal reference Science 389(6766), 1234–1238 (2025), controlled-Z between nuclei of two donors with separate electrons, separation up to 20 nm, Bell fidelity 76 ± 5% and concurrence 0.67.",
    },
  ],
};
