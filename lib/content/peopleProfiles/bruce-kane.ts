import type { Person } from "../people";

export const person: Person = {
  slug: "bruce-kane",
  name: "Bruce Kane",
  nationality:
    "Not stated in the sources we opened; his degrees and his first job were in the United States (UC Berkeley, Princeton, Bell Laboratories), he worked in Australia at UNSW Sydney from 1995 to 1999, and he has been at the University of Maryland and its Laboratory for Physical Sciences since 1999",
  field: "Experimental condensed matter physics: semiconductor devices and spin-based quantum computing in silicon",
  affiliations: [
    "University of California, Berkeley (BA in physics, 1983)",
    "Princeton University (PhD in physics, 1988)",
    "Bell Laboratories, Murray Hill, New Jersey (Member of Technical Staff, 1988–1994)",
    "Semiconductor Nanofabrication Facility, School of Physics, University of New South Wales, Sydney (Senior Research Associate, 1995–1999)",
    "Department of Physics and Laboratory for Physical Sciences, University of Maryland (research staff from April 1999)",
  ],
  era: "experiments",
  shortBio:
    "Physicist who in 1998 proposed storing qubits in the nuclear spins of phosphorus atoms inside silicon chips, controlled by gate voltages, and later worked at Maryland’s Laboratory for Physical Sciences.",
  whyTheyMatter:
    "Kane’s 1998 Nature paper set out a detailed plan for a quantum computer built inside a silicon chip. It put each qubit in the nucleus of a single phosphorus atom, used a gate electrode above each atom to tune that qubit into resonance, and used a second set of gates to switch on interactions between neighbours. The plan reduced the idea to concrete engineering problems: placing single atoms, reading out single spins, and keeping errors below the error-correction threshold. Later donor experiments, including a single-atom electron spin qubit reported in 2012 and two-qubit nuclear logic above 99% average fidelity reported in 2021–2022, address several of those problems directly.",
  life: [
    { year: "1983", event: "Receives a BA in physics from the University of California, Berkeley, in June." },
    { year: "1987", event: "Publishes evidence for edge currents in the integral quantum Hall effect in Physical Review Letters, during his doctoral work." },
    { year: "1988", event: "Receives a PhD in physics from Princeton University in October; his thesis adviser is D. C. Tsui. Joins Bell Laboratories in Murray Hill, New Jersey, as a Member of Technical Staff." },
    { year: "1995", event: "Becomes a Senior Research Associate at the Semiconductor Nanofabrication Facility, School of Physics, University of New South Wales, Sydney." },
    { year: "1998", event: "“A silicon-based nuclear spin quantum computer” is published in Nature on 14 May (volume 393, pages 133–137), having been received on 10 November 1997." },
    { year: "1999", event: "Posts, with colleagues, a scheme for measuring a single spin in silicon with a single-electron transistor (March). Joins the Department of Physics and the Laboratory for Physical Sciences at the University of Maryland in April." },
    { year: "2000", event: "Posts “Silicon-based quantum computation” (March), a longer review of the architecture published in Fortschritte der Physik." },
    { year: "2001", event: "Co-authors a report of an atomically precise line of phosphorus-bearing molecules placed on silicon by STM (Physical Review B 64)." },
    { year: "2002", event: "Two US patents in his name are listed in his CV for this year: 6,369,404 on electron devices for single-electron and nuclear spin measurement, and 6,472,681 on a quantum computer." },
    { year: "2003", event: "Publishes, with A. J. Skinner and M. E. Davenport, a “digital” version of the silicon architecture in Physical Review Letters 90, 087901." },
    { year: "2005", event: "Publishes “Can we build a large-scale quantum computer using semiconductor materials?” in the February MRS Bulletin." },
    { year: "2007", event: "His group reports the integer quantum Hall effect on a six-valley hydrogen-passivated silicon(111) surface (Physical Review Letters 99)." },
    { year: "2010", event: "Reports micron-sized graphene flakes levitated in an ion trap and spun above 1 MHz with circularly polarised light (Physical Review B 82)." },
    { year: "2026", event: "A Maryland NanoCenter faculty listing that we opened in 2026 names him as a Senior Researcher in Physics, with his office at the Laboratory for Physical Sciences." },
  ],
  story: [
    {
      heading: "Berkeley, Princeton and the quantum Hall effect",
      paras: [
        "Bruce E. Kane’s CV, posted on his group’s University of Maryland website, gives the outline of his training. He took a BA in physics at the University of California, Berkeley, in June 1983, and a PhD in physics at Princeton University in October 1988. The CV names his thesis adviser as D. C. Tsui.",
        "The sources we opened do not give his birth year, birthplace or nationality, so this profile leaves them out. They do show where his career took place: in the United States for his degrees and his first job, in Australia from 1995 to 1999, and back in the United States at Maryland from 1999.",
        "His doctoral papers, as listed in the CV, were about the quantum Hall effect. In a thin layer of electrons held at very low temperature in a strong magnetic field, the electrons move in quantised circular orbits, and the energy splits into evenly spaced Landau levels. When the electron density fills a whole number of these levels, the sideways (Hall) resistance locks onto a value set only by fundamental constants. Kane’s 1987 Physical Review Letters paper reported evidence for edge currents in this regime, that is, current carried along the boundary of the sample rather than through its middle. A 1988 paper looked at tunnelling between Landau levels.",
        "After Princeton he spent six years, 1988 to 1994, as a Member of Technical Staff at Bell Laboratories in Murray Hill, New Jersey. The papers his CV lists from those years stay with electrons confined in layered gallium arsenide and aluminium gallium arsenide (GaAs/AlGaAs) structures: a far-infrared photovoltaic effect in a Landau level diode (1989), a field-induced phase transition in a spin-polarised two-dimensional electron gas (1992), structures with variable-density electron and hole gases (1993) and a separately contacted electron-hole double layer (1994). The common thread is careful control of electrons in thin semiconductor layers at low temperature, and attention to how small imperfections in a material change what a device does, a point his 2005 MRS Bulletin article makes central.",
      ],
    },
    {
      heading: "Sydney, 1995–1999: how the 1998 proposal came about",
      paras: [
        "In 1995 Kane moved to Australia as a Senior Research Associate at the Semiconductor Nanofabrication Facility in the School of Physics at the University of New South Wales (UNSW) in Sydney. The Nature paper lists this address. Its publication record gives the timeline: received by Nature on 10 November 1997, accepted on 24 February 1998, and published on 14 May 1998 in volume 393, pages 133–137. Kane is the only author.",
        "The paper’s summary sets out the idea in three parts. Information is stored in the nuclear spins of phosphorus donor atoms placed inside silicon devices. Logic operations on individual spins are made with electric fields applied through gates on the chip surface. Spin states are read out by measuring currents of spin-polarised electrons. The paper ends on a cautious note: building such a machine would depend on future refinements of conventional silicon electronics.",
        "The figures, described on the Nature article page, show a one-dimensional array of cells, each holding one phosphorus-31 donor and its electron in silicon, separated by a barrier from metal gates: an “A” gate above each donor and “J” gates between donors.",
        "Kane’s 2005 article later set out the background. Shor’s 1994 result had shown that a large quantum computer could solve certain cryptographic problems, which would need of order 10⁴ qubits, while experiments still typically involved one or two. The article’s case for silicon: electron and nuclear spin lifetimes there are extremely long, silicon has stable isotopes with no nuclear spin that can be purified to remove a major source of decoherence, its spin-orbit coupling is much weaker than in GaAs, and conventional silicon electronics offers a route to many devices.",
        "In March 1999, with colleagues at UNSW and the University of Queensland, he posted a scheme for measuring a single spin with a single-electron transistor. By its final version in June 1999 his address was the Laboratory for Physical Sciences at the University of Maryland, which his CV dates from April 1999.",
      ],
    },
    {
      heading: "A phosphorus atom in silicon as a natural qubit",
      paras: [
        "Silicon has four outer electrons and phosphorus has five. When a phosphorus atom replaces a silicon atom in the crystal, four of its electrons bond and the fifth is left loosely bound to the phosphorus ion, like a large, weakly bound hydrogen atom inside the crystal.",
        "Kane’s 2000 review gives the scale of this hydrogen-like state. Its effective Bohr radius, the typical size of the electron cloud, is about 15–30 Å, compared with about 0.5 Å for real hydrogen. Its binding energy is about 10–50 meV, compared with 13.6 eV for hydrogen. A cloud that large can be pushed around by a nearby gate voltage.",
        "Both the electron and the phosphorus-31 nucleus carry spin one-half, so each has two states, up and down, in a magnetic field. Those two-level systems are natural qubits. The surrounding silicon matters too. The review notes that the common isotope silicon-28 has no nuclear spin, while silicon-29, present in natural silicon at a small abundance, does carry spin and limits linewidths; a crystal purified to silicon-28 removes that magnetic noise. In silicon-28, the review states that resonance linewidths fall below 1 MHz.",
        "The review writes the energy of one donor as the sum of three terms in a magnetic field B along z: the electron Zeeman term, the nuclear Zeeman term with nuclear g-factor 1.13 for phosphorus-31, and the contact hyperfine term A, which couples the two spins in proportion to how much of the electron’s cloud sits on the nucleus. It gives the zero-field splitting between singlet and triplet as 4A = 120 MHz, which puts A at about 30 MHz. The 2003 Skinner, Davenport and Kane paper quotes A = 121.517 neV, or 29.38 MHz.",
        "In the 1998 design, the nucleus is the memory and the electron is the tool. Nuclei have no orbital motion and interact very weakly with their surroundings, so they keep their state for a long time. The electron is mobile and responds to gates, so it can mediate interactions between nuclei and carry their state out for measurement.",
      ],
    },
    {
      heading: "A-gates: tuning one nucleus into resonance",
      paras: [
        "A quantum computer needs to rotate one qubit without disturbing its neighbours. In nuclear magnetic resonance this is done with a radio-frequency (RF) magnetic field tuned to the qubit’s resonance frequency. The problem in Kane’s array is that every phosphorus nucleus is identical, so a global RF field would rotate them all at once.",
        "Kane’s answer was the A-gate. A voltage on a gate above one donor pulls its electron cloud slightly away from the nucleus. That reduces the amount of electron density at the nucleus, so the hyperfine coupling A of that one donor drops. Because the nuclear resonance frequency depends on A, the gated donor’s resonance shifts away from all the others. An RF field applied to the whole chip at the shifted frequency then rotates only the gated nucleus.",
        "This is the central trick of the proposal. It replaces the need to aim a tiny magnetic field at one atom, which is very hard, with the need to apply a voltage to one electrode, which chip technology does routinely. The 2000 review adds that idle qubits can be parked at voltages where the tuning curve is flat, making them insensitive to voltage noise.",
        "The selectivity works only if the frequency shift is much larger than the linewidth of each resonance. That is why the silicon-28 linewidth figure of below 1 MHz in the review matters. The worked example below shows that a modest change in A shifts the nuclear frequency by several megahertz, comfortably larger than that linewidth.",
        "The review also gives the speed. With an RF field of about 10⁻³ T, chosen to avoid heating nearby conductors through eddy currents, and a static field of 1 T, single nuclear spin flips run at about 10–100 kHz. Kane argued that slow logic can help, because precision is easier to reach in a slow system.",
      ],
      worked: {
        title: "How far does an A-gate move a nuclear resonance? (B = 1 T, A = 30 MHz)",
        steps: [
          "Write the donor energies in frequency units, with Pauli matrices as in Kane’s Hamiltonian. The electron Zeeman splitting at 1 T is 2μ_B·B/h = 27.99 GHz. The nuclear Zeeman splitting is 2g_n·μ_n·B/h = 2 × 1.13 × 7.62 MHz = 17.23 MHz.",
          "With the electron held in its lower (polarised) state, the hyperfine term adds 2A to the nuclear splitting. To first order the nuclear transition sits at 17.23 + 2 × 30 = 77.23 MHz.",
          "Diagonalising the full 4 × 4 Hamiltonian gives 77.36 MHz; the extra 0.13 MHz comes from the small mixing of electron and nuclear states.",
          "Now bias the A-gate so that this donor’s A falls by 10%, to 27 MHz. The first-order frequency becomes 17.23 + 54 = 71.23 MHz, and the exact value is 71.33 MHz.",
          "Shift: 77.36 − 71.33 = 6.0 MHz. Every 1 MHz of change in A moves the resonance by about 2 MHz.",
          "Compare with the linewidth below 1 MHz that the 2000 review gives for silicon-28: the gated donor’s line moves six or more linewidths away from its neighbours, so a global RF pulse at 71.3 MHz rotates it alone.",
        ],
      },
    },
    {
      heading: "J-gates: switching on exchange between neighbours",
      paras: [
        "Single-qubit rotations are not enough. A universal quantum computer also needs a two-qubit entangling operation. In Kane’s design the coupling between neighbouring nuclei is indirect. Each nucleus is coupled to its own electron by the hyperfine interaction, and the two electrons are coupled to each other by the exchange interaction when their clouds overlap.",
        "Exchange is a consequence of the Pauli principle. Two electrons whose wavefunctions overlap have slightly different energies depending on whether their combined spin state is symmetric or antisymmetric. That energy difference, written J, acts like a spin-spin coupling. Switched on for the right time it swaps two spins; for half that time, the square root of SWAP, it entangles them, which with single-qubit rotations is enough for any algorithm, as the 2005 article explains.",
        "The J-gate sits between two donors. A positive voltage lowers the barrier between them, the electron clouds overlap more and J grows; a negative voltage separates them and J falls towards zero. The 2000 review gives an approximate formula for how J depends on the distance r between donors, taken from the hydrogen molecule: J(r) is roughly E_b·(r/a_B)^(5/2)·exp(−2r/a_B), where E_b is the binding energy and a_B the Bohr radius.",
        "The exponential is the important part. For useful nuclear coupling, J needs to be comparable to the electron Zeeman energy μ_B·B, which at 1 T is 0.058 meV. The review concludes that donors must be about 100 Å apart, close to the limit of nanofabrication at the time. The table below shows how steeply J falls with distance, and why a placement error of even a few ångströms matters.",
        "The review also flags a problem that later became central. Silicon’s conduction band has six equivalent minima, called valleys. The donor electron’s wavefunction is a mixture of all six, and when two such wavefunctions overlap, contributions from different valleys interfere. The result, discussed again in the 2005 article, is that J oscillates as the donor separation changes, so moving one donor by a single lattice site can change the coupling by roughly 100%.",
      ],
      table: {
        caption:
          "Exchange coupling from the hydrogen-like formula in Kane’s 2000 review, J ≈ E_b·(r/a_B)^(5/2)·exp(−2r/a_B), evaluated with E_b = 45 meV and a_B = 30 Å (both inside the ranges the review gives). Only the trend matters: the formula ignores silicon’s valley interference.",
        head: ["Donor spacing r", "J (meV)", "J as a frequency", "J compared with μ_B·B at 1 T (0.058 meV)"],
        rows: [
          ["100 Å", "1.16", "about 281 GHz", "about 20 times larger"],
          ["120 Å", "0.48", "about 117 GHz", "about 8 times larger"],
          ["150 Å", "0.11", "about 28 GHz", "about 2 times larger"],
          ["163 Å", "0.058", "about 14 GHz", "equal"],
          ["200 Å", "0.0084", "about 2 GHz", "about 7 times smaller"],
        ],
      },
    },
    {
      heading: "Reading out one spin with a single-electron transistor",
      paras: [
        "A nuclear spin’s magnetic moment is far too small to detect directly with an electrical device. Kane’s strategy, developed in the 1999 paper with McAlpine, Dzurak, Clark, Milburn, Sun and Wiseman, was to convert a spin question into a charge question, because single charges can be detected.",
        "The key is again the Pauli principle. Two electrons in a spin singlet are allowed to share the same orbital, while two electrons in a spin triplet are not. So if two electrons sit near a donor and an electric field tries to pull one of them away, the singlet and triplet respond differently. In the 1999 scheme, the singlet can rearrange its charge as the bias changes, while the triplet stays put. A charge detector nearby therefore sees a different signal for the two spin states.",
        "The detector was a single-electron transistor (SET): a tiny metal island connected to leads through tunnel barriers. Current flows only when the island’s electrostatic energy lines up with the leads, so the current is extremely sensitive to the charge of anything nearby. The paper proposed an aluminium SET placed directly above the donor, separated from it by silicon dioxide, with a conducting substrate a few hundred ångströms below.",
        "For the donor, the paper chose tellurium rather than phosphorus. Tellurium is a double donor that holds two electrons, like a helium atom in the crystal. The paper gives the two-electron ground state as a spin singlet more than 150 meV below the lowest triplet, which makes the singlet-triplet difference large and robust. The planned operating point was about 100 mK and 1 T, and the model placed the donor 125 Å below the silicon-oxide interface.",
        "The paper treats the SET’s noise with a classical model, says its noise assumptions probably overestimate the problem, and flags alignment of the SET over one donor as a serious fabrication task. Kane’s 2005 article calls this idea spin-to-charge conversion, and cites a 2004 experiment that used it, with a nearby electrometer, to measure a single electron spin in a GaAs/AlGaAs device.",
      ],
      worked: {
        title: "How fast could the SET tell singlet from triplet?",
        steps: [
          "The 1999 paper quotes SET charge noise below 5 × 10⁻⁵ e/√Hz, and estimates that the singlet-triplet difference shifts the SET signal by about a tenth of an electron charge, 0.1e.",
          "For white noise with spectral density S (in e/√Hz), the time to resolve a signal Q with signal-to-noise ratio of one is t = (S/Q)².",
          "t = (5 × 10⁻⁵ / 0.1)² = (5 × 10⁻⁴)² = 2.5 × 10⁻⁷ s = 0.25 μs, which matches the paper’s estimate.",
          "The energy scale is safe too: thermal energy at 100 mK is kT = 8.6 μeV, while the tellurium singlet-triplet gap is over 150 meV, about 17,000 times larger.",
          "The measurement must also beat spin relaxation. The paper notes that phonon-driven spin relaxation in silicon is almost seven orders of magnitude slower than in GaAs, with relaxation times above 1,000 s at low temperature, so a sub-microsecond readout leaves an enormous margin.",
        ],
      },
    },
    {
      heading: "Cold, quiet and slow: the operating environment and noise budget",
      paras: [
        "Kane’s 2000 review lists three obstacles to large-scale use: very low temperatures, near-atomic precision in fabrication, and very accurate gate operations.",
        "Temperature first. The review says donor spins stay isolated from lattice vibrations below about 4 K, and that strong polarisation needs about 1 T and 0.1 K. It also gives an example of how isolated the spins are: at 1 K and 0.1 T, the transition time between spin states is of order one hour. Electron spin phase coherence in isotopically purified silicon doped with phosphorus is quoted as longer than 0.5 ms.",
        "Accuracy next. The review sets the target error per logic operation at about 10⁻⁴, the figure then believed necessary for error-corrected computation. The 2005 article quotes the threshold as about 0.01%, the same number. The 2003 digital paper uses a stricter 10⁻⁵.",
        "Gate noise is the third issue, and the review handles it neatly. Because each A-gate tunes a resonance frequency, voltage noise on the gate becomes frequency noise on the qubit, which scrambles its phase. The review models each gate as a voltage-controlled oscillator and derives a dephasing rate proportional to the square of the tuning slope and to the voltage noise spectral density. With realistic values, the dephasing rate is about 0.1 per second, slow enough for thousands of operations within the coherence time. The worked example below repeats the calculation.",
        "Low-frequency 1/f noise is harder: it slowly drifts each gate’s offset, and the review notes that calibrating every gate separately becomes cumbersome for a large array. This concern grew into the 2005 argument about variability.",
      ],
      worked: {
        title: "Dephasing from Johnson noise on an A-gate line",
        steps: [
          "The review’s formula is 1/t_φ = π²·α²·S_V, where α is the tuning slope of resonance frequency against gate voltage and S_V is the voltage noise spectral density.",
          "Take the review’s values: α = 100 MHz/V = 10⁸ Hz/V, and S_V ≈ 10⁻¹⁸ V²/Hz.",
          "Check S_V from Johnson noise on a 50 Ω line at room temperature: S_V = 4kTR = 4 × 1.38 × 10⁻²³ × 300 × 50 ≈ 8.3 × 10⁻¹⁹ V²/Hz, which rounds to 10⁻¹⁸.",
          "1/t_φ = 9.87 × (10⁸)² × 10⁻¹⁸ = 9.87 × 10⁻² ≈ 0.1 s⁻¹, so t_φ ≈ 10 s.",
          "At the review’s single-spin rate of 10–100 kHz, one operation takes 10–100 μs. In 10 s that allows about 10⁵ to 10⁶ operations.",
          "Ratio of gate time to dephasing time: 10⁻⁵ to 10⁻⁶, below the 10⁻⁴ figure of merit the review sets. White noise from the line is therefore not the limit; slow drifts and fabrication spread are.",
        ],
      },
    },
    {
      heading: "Maryland and the digital approach of 2003",
      paras: [
        "In April 1999 Kane joined the Department of Physics and the Laboratory for Physical Sciences (LPS) at the University of Maryland, College Park. His group’s web page, signed in November 2010, also lists links to the Joint Quantum Institute and the Maryland NanoCenter.",
        "The first major theory paper from Maryland was “Hydrogenic spin quantum computing in silicon: a digital approach”, by A. J. Skinner (LPS and Dartmouth College), M. E. Davenport (Caltech) and Kane (LPS). It was posted in June 2002 and published in Physical Review Letters 90, 087901, in 2003. It reworks the 1998 design to remove two of its weak points.",
        "First, it drops analogue tuning. In 1998, each A-gate had to be set to exactly the voltage that brought its donor into resonance, and any error in that voltage became an error in the gate. In the 2003 scheme each gate is simply on or off in each tick of a fast clock. The paper notes that the hyperfine coupling varies only quadratically with small electric fields, so small perturbations matter little.",
        "Second, it avoids relying on exchange between fixed neighbours. Each qubit is encoded in a pair of spins with zero total spin along the field, made from an electron and its donor nucleus. Entangling operations happen by shuttling single electrons from donor to donor with an array of electrodes, so a distant electron can be brought next to a target nucleus. The paper argues that donors can then be irregularly spaced and far apart, and that faulty sites can be routed around.",
        "The paper gives specific numbers. It divides the hyperfine period into 96 clock ticks at 11.2829 GHz, close to the roughly 12 GHz limit of commercial pulse generators, uses a static field of 1.57171 mT, and estimates a complete spin swap in about 0.57 μs with error below 2.1 × 10⁻⁷, and a CNOT in about 3.22 μs with error at most 0.9 × 10⁻⁶. It tolerates about 5 × 10⁻⁴ relative variation in hyperfine strength while staying below a 10⁻⁵ error. The authors acknowledge that spin-orbit effects, dipolar coupling and realistic electrode switching were not fully modelled.",
      ],
      worked: {
        title: "Where the 11.28 GHz clock comes from",
        steps: [
          "The digital scheme times its pulses to the hyperfine period T_A = h/(4A), the time for the hyperfine interaction to complete one cycle of electron-nuclear exchange.",
          "Using the measured A = 121.517 neV and Planck’s constant h = 4.1357 × 10⁻¹⁵ eV·s: 4A = 486.07 neV.",
          "T_A = 4.1357 × 10⁻¹⁵ / 4.8607 × 10⁻⁷ = 8.508 × 10⁻⁹ s, matching the paper’s 8.50847 ns.",
          "The paper divides T_A into 96 clock cycles: f = 96 / 8.508 ns = 11.28 GHz, matching its 11.2829 GHz.",
          "The magnetic period is set to 256 clock cycles: 256 / 11.2829 GHz = 22.69 ns. An electron with g ≈ 2 completes one Zeeman cycle in that time in a field of about 1.57 mT, which is why the paper chooses 1.57171 mT (the exact figure depends on the precise electron g-factor).",
          "The design locks the hyperfine and magnetic clocks to a common pulse train, so every operation is a whole number of ticks. A small error in one gate’s voltage then does not change the operation, which is the point of going digital.",
        ],
      },
    },
    {
      heading: "Building it: atoms by microscope and the problem of variability",
      paras: [
        "The 1998 design assumed something no factory could do: put single phosphorus atoms at chosen positions about 100 Å apart, under gates aligned to them. Kane’s 2000 review called donor placement perhaps the most significant obstacle. The review also notes that phosphorus deposited on a silicon surface during growth tends to segregate by 100 Å or more, and proposes low-energy focused ion beam implantation, at about 150 eV, as one route.",
        "Another route was to build the array one atom at a time with a scanning tunnelling microscope (STM). In April 2001, J. L. O’Brien, M. Y. Simmons, Kane and seven co-authors posted a paper, published in Physical Review B 64, reporting an atomically precise linear array of single phosphorus-bearing molecules on a silicon surface, with dimensions suitable for a silicon quantum computer, and discussing how to bury the atoms under fresh silicon. Kane’s CV also lists a 2002 paper on STM fabrication of phosphorus qubit arrays.",
        "By 2005 Kane had stepped back to ask whether such devices could ever scale. His MRS Bulletin article, based on a talk at the 2004 MRS Spring Meeting, argues that the fundamental problem is not decoherence but variability. Classical digital logic tolerates device spread because a bit is either high or low. Quantum logic behaves more like analogue computing: small gate errors add up. Error correction makes scaling possible only if each gate is accurate to about 0.01%, and devices sharing a control wire must then be uniform to roughly that precision.",
        "He gave numbers for both leading semiconductor approaches. For gate-defined quantum dots in GaAs/AlGaAs, a 3 meV change in barrier potential changes the exchange coupling by about 100%, and a standard estimate of the random potential from modulation doping gives about 15 meV. For donors in silicon, valley interference means a one-lattice-site misplacement can change exchange by roughly 100%.",
        "His conclusion was that the field should explore materials and fabrication at the limit of atomic perfection. He pointed to GaAs/AlGaAs, where mobility improved by more than four orders of magnitude over about 25 years, and noted that even a few hundred identical quantum devices made atom by atom would be a major advance.",
      ],
    },
    {
      heading: "Hydrogen-terminated silicon, graphene in a trap, and other Maryland work",
      paras: [
        "The Maryland group’s 2010 research page describes devices in which mobile electrons sit right next to a silicon surface whose dangling bonds are capped with hydrogen atoms, rather than next to the usual silicon dioxide. The group reports making the first silicon field-effect transistors of this kind, with record mobility, and seeing the sixfold valley degeneracy expected on the silicon(111) surface.",
        "The publication list in his CV records the steps. In 2005 an Applied Physics Letters paper reported a high-mobility two-dimensional electron system on hydrogen-passivated silicon(111). In 2007 a Physical Review Letters paper (volume 99) reported the integer quantum Hall effect on that six-valley surface. In 2009 Physical Review B papers studied temperature-dependent transport in the sixfold-degenerate system. The group also reported intervalley drag and proposed it as a probe of two-dimensional electron systems.",
        "Why a clean surface? In the 2000 review Kane wrote that the interface next to the qubits must be almost free of trapped charge and spin defects, and that amorphous oxides contain charge centres from dangling bonds. A hydrogen-terminated surface is one route towards such an interface.",
        "In 2010 Kane published a different kind of experiment. In “Levitated spinning graphene flakes in an electric quadrupole ion trap” (Physical Review B 82, 115441), micron-sized few-layer graphene flakes were charged by electrospray, trapped in vacuum at micro-torr pressures, and spun with circularly polarised light to rotation frequencies above 1 MHz, measured by how scattered light changed under an electric field resonant with the rotation. His group page describes this as applying ion-trap quantum computing techniques to a new object, and the paper suggests uses in measuring graphene’s mechanical and electronic properties.",
      ],
    },
    {
      heading: "What later experiments showed",
      paras: [
        "Single-spin control came first for the electron. In 2012 J. J. Pla, A. Morello, A. S. Dzurak and colleagues reported in Nature (volume 489, pages 541–545) coherent control of the electron spin of a single phosphorus donor in natural silicon, read out electrically in a single shot. A Hahn echo gave a coherence time above 200 μs, and the authors expected longer times in enriched silicon-28. The paper’s reference list cites Kane’s 1998 article.",
        "Two-qubit logic between donor nuclei, the core of the 1998 plan, came later. A paper by M. T. Mądzik and colleagues, with A. Morello as last author, posted in June 2021 (journal DOI 10.1038/s41586-021-04292-7), reported universal logic on two ion-implanted phosphorus-31 nuclei that share one electron. Gate set tomography gave one-qubit average gate fidelities up to 99.95%, a two-qubit average gate fidelity of 99.37% and two-qubit preparation-and-measurement fidelity of 98.95%. The authors also entangled both nuclei with the electron in a three-qubit GHZ state at 92.5% fidelity.",
        "The 2021 device differs from the 1998 drawing: the two nuclei share one electron instead of being linked by a J-gate, and the donors were ion-implanted rather than placed by STM. The basic bet, that nuclei of phosphorus atoms in silicon make long-lived, electrically controllable qubits, held up.",
        "What has not been shown in the sources we opened is the part Kane himself flagged as hardest: large regular arrays of identical donor qubits with uniform couplings. That is still the scaling question his 2005 article posed.",
      ],
      table: {
        caption: "Dated milestones in the sources we opened, from proposal to two-qubit nuclear logic.",
        head: ["Year", "Result", "Source"],
        rows: [
          ["1998", "Proposal: phosphorus-31 nuclear spins in silicon, A-gates and J-gates", "Kane, Nature 393, 133–137"],
          ["1999–2000", "Scheme for single-spin readout with a single-electron transistor", "Kane et al., Physical Review B 61, 2961"],
          ["2001", "Atomically precise line of phosphorus-bearing molecules on silicon by STM", "O’Brien et al., Physical Review B 64"],
          ["2003", "Digital, electron-shuttling version; CNOT error estimated at ≤ 0.9 × 10⁻⁶", "Skinner, Davenport, Kane, PRL 90"],
          ["2012", "Single phosphorus electron spin qubit; T2 above 200 μs", "Pla et al., Nature 489"],
          ["2021–2022", "Two phosphorus nuclei: two-qubit gate fidelity 99.37%", "Mądzik et al., arXiv 2106.03082"],
        ],
      },
    },
    {
      heading: "What the 1998 proposal did not show, and how to read it today",
      paras: [
        "The 1998 paper is a design study. It contains no experimental demonstration of a qubit, and its abstract says plainly that building the machine would depend on future refinements of silicon electronics. Reading it as a report of a working device is a common mistake.",
        "Several of its assumptions were later revised, often by Kane himself. The 2000 review’s abstract describes electron spins of donors as the qubits, and the 1999 readout scheme turned to tellurium double donors. The 2003 paper replaced analogue tuning with digital gating and replaced fixed-neighbour exchange with electron shuttling. The 2005 article warned that valley interference makes exchange between silicon donors very sensitive to position, which undercuts the J-gate as originally drawn.",
        "The design also left open how to wire a large array. Each donor needs its own A-gate and each pair its own J-gate, with control lines running to the outside world. Kane’s 2005 discussion of a wiring explosion in two-dimensional arrays is a direct comment on this.",
        "Silicon spin qubits now come in two broad families, donors as in Kane’s proposal and gate-defined quantum dots as in the 1998 Loss–DiVincenzo proposal, and both face the variability problem his 2005 article described.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Silicon nuclear spin quantum computer proposal",
      year: "1998",
      description:
        "A single-author Nature paper proposing qubits stored in the nuclear spins of phosphorus-31 donors in silicon. A-gates above each donor shift its hyperfine coupling so a global radio-frequency field can address one nucleus, J-gates between donors switch exchange coupling, and readout uses spin-polarised electron currents. It turned silicon chip technology into a concrete candidate platform for quantum computing.",
    },
    {
      title: "Single-spin readout scheme with a single-electron transistor",
      year: "1999–2000",
      description:
        "With colleagues at UNSW and the University of Queensland, Kane proposed reading a single spin through charge: two electrons on a tellurium double donor behave differently in a field depending on whether they form a singlet or a triplet, and an aluminium single-electron transistor above the donor detects the difference. The paper estimated sub-microsecond measurement times.",
    },
    {
      title: "Silicon-based quantum computation review",
      year: "2000",
      description:
        "A long review in Fortschritte der Physik setting out the architecture’s numbers and its three main obstacles: very low temperatures, near-atomic fabrication precision and very accurate gates. It derived a gate-noise dephasing rate of about 0.1 per second, discussed spin refrigeration and electron shuttling, and proposed silicon-germanium heterostructures with donors implanted by a low-energy focused ion beam.",
    },
    {
      title: "Digital hydrogenic spin quantum computing",
      year: "2003",
      description:
        "With A. J. Skinner and M. E. Davenport, Kane proposed switching each gate fully on or off at every tick of an 11.28 GHz clock, with qubits encoded in electron-nucleus spin pairs and entangling operations made by shuttling electrons between donors. The paper estimated CNOT errors below 10⁻⁶ and argued the scheme tolerates tuning errors and irregular donor spacing.",
    },
    {
      title: "The variability argument for atomic-precision fabrication",
      year: "2005",
      description:
        "In an MRS Bulletin article, Kane argued that device-to-device variation, rather than decoherence, may be the binding limit for semiconductor quantum computers. Error correction needs gates accurate to about 0.01%, while doping disorder and valley interference can change exchange couplings by about 100%. He concluded that scalable devices may need fabrication at the atomic limit.",
    },
  ],
  publications: [
    { title: "A silicon-based nuclear spin quantum computer", year: "1998", venue: "Nature 393, 133–137", url: "https://www.nature.com/articles/30156" },
    { title: "Single spin measurement using single electron transistors to probe two electron systems (with McAlpine, Dzurak, Clark, Milburn, Sun, Wiseman)", year: "2000", venue: "Physical Review B 61, 2961", url: "https://arxiv.org/abs/cond-mat/9903371" },
    { title: "Silicon-based quantum computation", year: "2000", venue: "Fortschritte der Physik 48", url: "https://arxiv.org/abs/quant-ph/0003031" },
    { title: "Towards the fabrication of phosphorus qubits for a silicon quantum computer (O’Brien et al.)", year: "2001", venue: "Physical Review B 64, 161401", url: "https://arxiv.org/abs/cond-mat/0104569" },
    { title: "Hydrogenic spin quantum computing in silicon: a digital approach (with Skinner and Davenport)", year: "2003", venue: "Physical Review Letters 90, 087901", url: "https://arxiv.org/abs/quant-ph/0206159" },
    { title: "Can we build a large-scale quantum computer using semiconductor materials?", year: "2005", venue: "MRS Bulletin 30", url: "https://terpconnect.umd.edu/~bekane/SiQC/documents/Feb05.Kane.pdf" },
    { title: "Levitated spinning graphene flakes in an electric quadrupole ion trap", year: "2010", venue: "Physical Review B 82, 115441", url: "https://arxiv.org/abs/1006.3774" },
  ],
  legacy: [
    "Kane’s 1998 paper gave silicon a specific, atom-by-atom blueprint for a quantum computer. His 2005 article names ion traps, superconducting devices and semiconductors as the main candidate platforms, and his paper was the detailed case for the silicon branch. The blueprint used tools chip engineers already understood, gates and voltages, to do the work that magnetic resonance normally does with carefully aimed fields.",
    "The proposal set an agenda. Placing single phosphorus atoms, reading out single spins electrically, and controlling one donor without disturbing its neighbours all became research programmes. The 2001 STM array paper he co-authored, the 2012 single-atom electron spin qubit, and the 2021–2022 two-qubit nuclear gates at above 99% average fidelity can all be read as answers to questions his paper posed. The 2012 Nature paper by Pla and colleagues cites his 1998 article in its reference list.",
    "His own later papers are a model of a proposer testing his idea against its weaknesses. The 2000 review listed the obstacles plainly, the 2003 digital approach redesigned the control to tolerate errors, and the 2005 MRS Bulletin article argued that device variability might make large semiconductor quantum computers far harder than early optimism suggested.",
  ],
  misconceptions: [
    {
      myth: "Kane built a silicon quantum computer in 1998.",
      fact: "The 1998 Nature paper is a proposal. It describes a design and the physics behind it, and states that building it would depend on future refinements of silicon electronics. The first single phosphorus electron spin qubit described in our sources was reported by another group in 2012.",
    },
    {
      myth: "In the Kane design the qubits are electron spins.",
      fact: "In the 1998 paper information is stored in the nuclear spins of phosphorus donors, and the electrons mediate interactions and readout. Kane’s 2000 review discussed using donor electron spins as qubits, and the 2003 digital paper encoded each qubit in a pair of spins made from an electron and its nucleus. The design evolved.",
    },
    {
      myth: "Putting the atoms in the right place is a minor engineering detail.",
      fact: "Kane’s 2000 review called donor placement perhaps the most significant obstacle, and his 2005 article explained that in silicon a single-lattice-site error can change the exchange coupling between donors by roughly 100% because of valley interference.",
    },
    {
      myth: "The Kane proposal and the Loss–DiVincenzo proposal are the same idea.",
      fact: "Both appeared in 1998 and both use spins and gate voltages, but Loss and DiVincenzo confined electrons in gate-defined quantum dots, about 100 nm apart in GaAs/AlGaAs in Kane’s 2005 summary, while Kane used the natural confinement of phosphorus donors in silicon and stored information in nuclear spins.",
    },
  ],
  faq: [
    {
      q: "Who is Bruce Kane?",
      a: "Bruce E. Kane is an experimental physicist. His CV records a BA in physics from UC Berkeley (1983), a PhD from Princeton (1988) under D. C. Tsui, six years at Bell Laboratories, four years at UNSW Sydney from 1995, and research staff appointments at the University of Maryland’s Department of Physics and Laboratory for Physical Sciences from April 1999. He is best known for the 1998 Nature proposal for a silicon-based nuclear spin quantum computer.",
    },
    {
      q: "What is the Kane quantum computer?",
      a: "It is the design in Kane’s 1998 Nature paper. Phosphorus-31 atoms are placed in a line inside silicon, and each nucleus stores one qubit. A gate above each atom shifts its resonance so a global radio-frequency field can rotate it alone, gates between atoms control exchange coupling between their electrons, and readout uses electrical measurement of spin-dependent electron motion. It is a design, not a built machine.",
    },
    {
      q: "Why phosphorus in silicon?",
      a: "Phosphorus has one more outer electron than silicon, so it binds a single electron loosely, like a large hydrogen atom 15–30 Å across according to Kane’s 2000 review. Both that electron and the phosphorus-31 nucleus have spin one-half. Silicon-28 has no nuclear spin, so purified silicon is magnetically quiet, and spin lifetimes in silicon are very long. Silicon also brings decades of chip-making experience.",
    },
    {
      q: "What do the A-gates and J-gates do?",
      a: "An A-gate sits above one donor. Biasing it pulls the electron away from the nucleus, reducing the hyperfine coupling and shifting that donor’s resonance frequency, so a global RF field can address it alone. A J-gate sits between two donors. Biasing it raises or lowers the barrier between their electrons, switching the exchange interaction on or off, which in turn couples the two nuclei for two-qubit logic.",
    },
    {
      q: "How would a single nuclear spin be measured?",
      a: "Indirectly. The nuclear state is first transferred to electrons. Then, as in Kane’s 1999 paper with colleagues in Sydney and Brisbane, a two-electron system is probed with an electric field: a spin singlet can shift its charge while a triplet cannot, and a single-electron transistor above the donor detects that charge difference. The paper estimated a measurement time of about 0.25 μs.",
    },
    {
      q: "Did anyone ever build a phosphorus-in-silicon qubit?",
      a: "Yes, though not exactly as drawn in 1998. In 2012 a team including A. S. Dzurak and A. Morello reported coherent control and single-shot readout of the electron spin of a single phosphorus donor, with a coherence time above 200 μs. A 2021 paper by a team that again included Dzurak and Morello reported two-qubit logic between two phosphorus nuclei sharing one electron, with a two-qubit average gate fidelity of 99.37% measured by gate set tomography.",
    },
    {
      q: "What was the digital approach of 2003?",
      a: "In a Physical Review Letters paper with A. J. Skinner and M. E. Davenport, Kane proposed switching each electrode fully on or off in every tick of a fast clock, about 11.28 GHz, instead of tuning voltages precisely. Qubits were pairs of spins made from an electron and its nucleus, and electrons were shuttled between donors to create entanglement. The authors estimated CNOT errors below 10⁻⁶.",
    },
    {
      q: "What is Kane’s nationality?",
      a: "None of the sources we opened state his nationality, birth year or birthplace, so we do not give them. The sources do show where his career took place: degrees at UC Berkeley and Princeton and his first job at Bell Laboratories in the United States, research at UNSW in Sydney, Australia, from 1995 to 1999, and work at the University of Maryland since 1999.",
    },
  ],
  related: [
    { label: "Spin qubit", href: "/dictionary/spin-qubit" },
    { label: "Nuclear spin qubit", href: "/dictionary/nuclear-spin-qubit" },
    { label: "Singlet-triplet qubit", href: "/dictionary/singlet-triplet-qubit" },
    { label: "SWAP gate", href: "/dictionary/swap-gate" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Coherence time", href: "/dictionary/coherence-time" },
    { label: "Spin echo", href: "/dictionary/spin-echo" },
    { label: "Decoherence: T1 and T2 lab", href: "/decoherence-t1-t2-lab" },
    { label: "Diraq Core1 (silicon spin hardware)", href: "/hardware/diraq-core1" },
  ],
  relatedPeople: ["andrea-morello", "michelle-simmons", "daniel-loss", "david-divincenzo", "lieven-vandersypen", "peter-shor"],
  reviewed: "December 2026",
  sources: [
    {
      title: "B. E. Kane, “A silicon-based nuclear spin quantum computer”, Nature 393, 133–137 (1998)",
      url: "https://www.nature.com/articles/30156",
      note: "Nature article page: sole author B. E. Kane at the UNSW Semiconductor Nanofabrication Facility, received 10 November 1997, accepted 24 February 1998, published 14 May 1998; abstract and figure descriptions (A-gates, J-gates, one-dimensional array).",
    },
    {
      title: "Bruce E. Kane, curriculum vitae (University of Maryland group website)",
      url: "https://terpconnect.umd.edu/~bekane/SiQC/documents/KaneCV.pdf",
      note: "CV: BA Berkeley June 1983, PhD Princeton October 1988 with thesis adviser D. C. Tsui, Bell Labs 1988–1994, UNSW 1995–1999, Maryland from April 1999; full publication list and two 2002 US patents.",
    },
    {
      title: "Silicon-based Quantum Computing Research at the Laboratory for Physical Sciences (group home page)",
      url: "https://terpconnect.umd.edu/~bekane/SiQC/index.htm",
      note: "Group page signed by B. E. Kane, November 2010: affiliations (Physics, JQI, CNAM, Maryland NanoCenter), hydrogen-terminated silicon FETs with record mobility, intervalley drag, levitated spinning graphene.",
    },
    {
      title: "Maryland NanoCenter faculty listing: Bruce Kane",
      url: "https://nanocenter.umd.edu/faculty/?u=21",
      note: "Faculty listing opened in 2026: Bruce Kane, Senior Researcher, Department of Physics, office at the Laboratory for Physical Sciences. Gives no education or awards.",
    },
    {
      title: "B. E. Kane, “Silicon-based quantum computation” (arXiv quant-ph/0003031; Fortschritte der Physik 48)",
      url: "https://arxiv.org/abs/quant-ph/0003031",
      note: "arXiv abstract (posted 8 March 2000) and full text read on the ar5iv render: Hamiltonian, g_n = 1.13, 4A = 120 MHz, Bohr radius and binding energy ranges, ~100 Å spacing, 10–100 kHz gate rate, dephasing formula and values, obstacles and Si/SiGe implementation.",
    },
    {
      title: "B. E. Kane et al., “Single spin measurement using single electron transistors to probe two electron systems” (arXiv cond-mat/9903371; Physical Review B 61, 2961)",
      url: "https://arxiv.org/abs/cond-mat/9903371",
      note: "arXiv abstract (posted 25 March 1999, v3 June 1999) and full text on ar5iv: authors and affiliations, Kane’s new LPS Maryland address, tellurium donor scheme, 150 meV singlet-triplet gap, SET noise and 0.25 μs estimate.",
    },
    {
      title: "J. L. O’Brien et al., “Towards the fabrication of phosphorus qubits for a silicon quantum computer” (arXiv cond-mat/0104569; Physical Review B 64, 161401)",
      url: "https://arxiv.org/abs/cond-mat/0104569",
      note: "arXiv abstract: author list including B. E. Kane, posted 30 April 2001; atomically precise linear array of single phosphorus-bearing molecules on silicon and encapsulation strategies.",
    },
    {
      title: "A. J. Skinner, M. E. Davenport, B. E. Kane, “Hydrogenic spin quantum computing in silicon: a digital approach” (arXiv quant-ph/0206159; Physical Review Letters 90, 087901)",
      url: "https://arxiv.org/abs/quant-ph/0206159",
      note: "arXiv abstract (posted 21 June 2002) and full text on ar5iv: affiliations, A = 121.517 neV, 11.2829 GHz clock, 1.57171 mT field, swap and CNOT times and error estimates, tolerances and caveats.",
    },
    {
      title: "B. E. Kane, “Can we build a large-scale quantum computer using semiconductor materials?”, MRS Bulletin 30 (February 2005)",
      url: "https://terpconnect.umd.edu/~bekane/SiQC/documents/Feb05.Kane.pdf",
      note: "Author’s PDF of the article: variability argument, 0.01% threshold, 3 meV and 15 meV figures for GaAs dots, valley interference for donors, Loss–DiVincenzo numbers, atomic-precision fabrication conclusion.",
    },
    {
      title: "B. E. Kane, “Levitated spinning graphene” (arXiv 1006.3774; Physical Review B 82, 115441)",
      url: "https://arxiv.org/abs/1006.3774",
      note: "arXiv abstract posted 18 June 2010: micron-sized few-layer graphene flakes in a quadrupole ion trap, electrospray loading, micro-torr pressure, rotation above 1 MHz driven by circularly polarised light.",
    },
    {
      title: "J. J. Pla et al., “A single-atom electron spin qubit in silicon”, Nature 489, 541–545 (2012)",
      url: "https://dx.doi.org/10.1038/nature11449",
      note: "Nature article page: coherent control and single-shot readout of a phosphorus donor electron spin in natural silicon, Hahn echo T2 above 200 μs; Kane’s 1998 paper appears in the reference list.",
    },
    {
      title: "M. T. Mądzik et al., “Precision tomography of a three-qubit donor quantum processor in silicon” (arXiv 2106.03082)",
      url: "https://arxiv.org/abs/2106.03082v3",
      note: "arXiv abstract (posted 6 June 2021, v3 January 2022, DOI 10.1038/s41586-021-04292-7): two phosphorus nuclei with a shared electron, one-qubit fidelities up to 99.95%, two-qubit 99.37%, GHZ state 92.5%.",
    },
  ],
};
