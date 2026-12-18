import type { Person } from "../people";

export const person: Person = {
  slug: "lieven-vandersypen",
  name: "Lieven Vandersypen",
  born: "1972",
  birthplace: "Leuven, Belgium",
  nationality: "Belgian (his 2025 CV lists Belgian citizenship); career in the United States and the Netherlands",
  field: "Experimental quantum computing: NMR quantum computing, electron spin qubits in semiconductor quantum dots, quantum simulation",
  affiliations: [
    "QuTech, Delft (co-founder 2013; Director of Research 2020–2024; Chief Scientist from 2025)",
    "Kavli Institute of Nanoscience, Delft University of Technology (Antoni van Leeuwenhoek Professor)",
    "Intel Corporation (research scientist, 20 percent appointment, 2015–2020)",
    "IBM Almaden Research Center (doctoral research and co-op, 1998–2001)",
    "Stanford University (MSc and PhD in Electrical Engineering)",
    "KU Leuven (MSc in Mechanical Engineering)",
  ],
  era: "experiments",
  shortBio:
    "Belgian-born Delft physicist who ran Shor’s algorithm on seven nuclear spins in 2001 and then helped turn single electron spins in quantum dots into working qubits.",
  whyTheyMatter:
    "Vandersypen has led widely cited experiments on two different qubit technologies. As a Stanford doctoral student working at IBM Almaden, he was first author of the 2001 experiment that factored 15 with Shor’s algorithm on seven nuclear spins in one molecule. In Delft he then helped build the toolkit for electron spin qubits in semiconductor quantum dots: single-shot spin readout, electrically driven spin rotations, a programmable two-qubit silicon processor, and two-qubit gates above 99 percent fidelity. Alongside the experiments, he argued in print that wiring and cooling, not only qubit quality, decide whether spin qubits can scale, and he co-founded QuTech and led its side of a ten-year collaboration with Intel.",
  life: [
    { year: "1972", event: "Born on 19 September 1972 in Leuven, Belgium, according to his 2025 CV, which lists Belgian citizenship." },
    { year: "1991–1996", event: "Studies Mechanical Engineering at KU Leuven (MSc), spending his fourth year in Zaragoza, Spain, on an Erasmus exchange." },
    { year: "1996–1997", event: "Takes an MSc in Electrical Engineering at Stanford University with a Franqui Fellowship from the Belgian-American Educational Foundation." },
    { year: "1997–2001", event: "PhD in Electrical Engineering at Stanford, advised by I. L. Chuang and J. S. Harris; most of the research is done at IBM Almaden, where he is a summer co-op from 1998 to 2000." },
    { year: "2001", event: "Research associate at IBM Almaden; first author of the NMR run of Shor’s algorithm that factors 15 (Nature 414, 883–887; arXiv posting 30 December 2001)." },
    { year: "2001–2003", event: "Postdoctoral researcher with L. P. Kouwenhoven at Delft University of Technology." },
    { year: "2003", event: "Becomes tenure-track assistant professor at the Kavli Institute of Nanoscience, TU Delft, with an NWO-VIDI grant." },
    { year: "2004", event: "Posts the review NMR Techniques for Quantum Control and Computation with Chuang, later accepted in Reviews of Modern Physics, and co-authors the Delft single-shot readout of one electron spin." },
    { year: "2006–2007", event: "Associate professor, then Antoni van Leeuwenhoek Professor (2006 on the QuTech profile, 2007 on his CV); ERC Starting Grant in 2007." },
    { year: "2007", event: "Co-authors coherent control of a single electron spin in a quantum dot using electric fields (arXiv, 20 July 2007; Science DOI 10.1126/science.1148092)." },
    { year: "2008", event: "Receives the Nicholas Kurti European Science Prize and the IUPAP Young Scientist Prize for Semiconductor Physics." },
    { year: "2013", event: "Co-founds QuTech in Delft; serves on its management team as a roadmap leader from 2014 to 2020." },
    { year: "2015", event: "Lead principal investigator of the ten-year QuTech and Intel collaboration announced on 3 September 2015; part-time Intel research scientist until 2020; NWO-VICI grant." },
    { year: "2018", event: "With T. F. Watson and colleagues, reports a programmable two-qubit quantum processor in silicon (Nature 555, 633–637)." },
    { year: "2020–2022", event: "QuTech Director of Research (2020–2024); ERC Advanced Grant (2020); Spinoza Prize (2021); silicon gates above 99.5 percent fidelity published on 19 January 2022; APS Fellow (2022)." },
    { year: "2024–2025", event: "Becomes a member of the Royal Netherlands Academy of Arts and Sciences (2024) and QuTech Chief Scientist (2025)." },
  ],
  story: [
    {
      heading: "From mechanical engineering in Leuven to quantum physics at Stanford",
      paras: [
        "Vandersypen did not start out as a physicist. His 2025 CV lists a master’s degree in Mechanical Engineering from KU Leuven, earned between 1991 and 1996, with the fourth year spent in Zaragoza, Spain, on an Erasmus exchange. His QuTech profile describes how his interests then moved step by step: from mechatronics to micro-electromechanical systems, and from there to quantum mechanics and quantum information. Each step shrank the machine he cared about, until the moving parts were single spins.",
        "In 1996 he went to Stanford University with a Franqui Fellowship from the Belgian-American Educational Foundation and took a second master’s degree, in Electrical Engineering. He stayed for a PhD in the same department from 1997 to 2001, funded by a Yansouni Family Stanford Graduate Fellowship and advised by I. L. Chuang and J. S. Harris. The QuTech profile notes that most of the doctoral research was carried out at the IBM Almaden Research Center in San Jose, and the CV records summer co-op positions there from 1998 to 2000 and a research associate post in 2001.",
        "The hardware at Almaden was a nuclear magnetic resonance (NMR) spectrometer, the kind of instrument chemists use to study molecules, repurposed as a small quantum computer; the 2001 paper names an 11.7 tesla, 500 MHz magnet. Much of the work was writing long, precise sequences of radio-frequency pulses, calibrating them, and modelling how errors built up. These are control engineering problems as much as physics problems, which suited a student trained as an engineer.",
      ],
    },
    {
      heading: "How a molecule becomes a quantum computer",
      paras: [
        "In liquid-state NMR quantum computing, each qubit is the spin of an atomic nucleus inside a molecule, and the molecules sit in a solvent inside a strong magnet. A spin-1/2 nucleus in a magnetic field has two energy levels, aligned and anti-aligned with the field, which serve as the 0 and 1 of the qubit. The spin precesses about the field at the Larmor frequency, which is proportional to the field and to a constant that differs from isotope to isotope.",
        "The review that Vandersypen and Chuang wrote in 2004 lists these frequencies for an 11.74 tesla magnet: about 500 MHz for hydrogen-1, 470 MHz for fluorine-19, 202 MHz for phosphorus-31 and 126 MHz for carbon-13. Different isotopes can therefore be driven independently. Nuclei of the same isotope can still be told apart, because the electrons around each atom shield the field slightly differently. This chemical shift spans about 10 parts per million for hydrogen and about 200 parts per million for fluorine and carbon. For fluorine at 470 MHz, 200 parts per million is about 94 kHz, plenty of room to give each spin its own address in frequency.",
        "Qubits also need to interact. Neighbouring nuclear spins in a molecule couple through the electrons of chemical bonds, the so-called J coupling, which the review puts at up to a few hundred hertz for one-bond couplings and a few hertz across three or four bonds. Free evolution under this coupling for the right time gives a controlled-phase interaction, and radio-frequency pulses supply single-qubit rotations. Together they form a universal gate set.",
        "The attraction was coherence. The review reports phase coherence times (T2) of about a second or more in good liquid samples and relaxation times (T1) of tens of seconds, long enough for hundreds of pulses. It also catalogues the control methods NMR had built up over about fifty years, such as composite and shaped pulses, refocusing and numerical optimal control, and argues that many would carry over to other qubits. It flags a limit as well: the cost of numerically searching for optimal pulses grows exponentially with qubit number, so the method suits building blocks of a few qubits.",
      ],
      table: {
        caption: "Larmor frequencies at 11.74 T, from Table I of Vandersypen and Chuang’s 2004 NMR review",
        head: ["Nucleus", "Approximate Larmor frequency", "Role in the 2001 factoring molecule"],
        rows: [
          ["Hydrogen-1", "500 MHz", "Not used as a qubit"],
          ["Fluorine-19", "470 MHz", "Five qubits"],
          ["Phosphorus-31", "202 MHz", "Not used as a qubit"],
          ["Carbon-13", "126 MHz", "Two qubits"],
        ],
      },
    },
    {
      heading: "Factoring 15 with seven nuclear spins",
      paras: [
        "The QuTech profile says that, as a PhD student, Vandersypen used nuclear spins in molecules to implement several quantum algorithms for the first time. The best known is the 2001 run of Shor’s factoring algorithm, published in Nature 414, pages 883 to 887, with Vandersypen as first author and Matthias Steffen, Gregory Breyta, Costantino Yannoni, Mark Sherwood and Isaac Chuang as co-authors.",
        "Shor’s algorithm turns factoring into finding a period. Pick a number a that shares no factor with N, here 15. The sequence a^x mod 15 repeats with some period r, and if r is even, a^(r/2) plus or minus 1 shares a factor with 15 that Euclid’s greatest common divisor method can extract. The quantum part finds r: a control register holds many values of x in superposition, a work register computes a^x mod 15, and an inverse quantum Fourier transform turns the periodicity into peaks.",
        "The team used three control qubits and four work qubits, since four bits hold any number below 16. The molecule, synthesised for the purpose, was a perfluorobutadienyl iron complex with its two inner carbons enriched to carbon-13, giving five fluorine-19 spins and two carbon-13 spins. It ran at 30 °C in an 11.7 T magnet, with T1 from 2.8 to 45.4 seconds and T2 from 1.3 to 2.5 seconds.",
        "They tried two values of a. For a = 11, the easy case, the period is 2 and the circuit is short. For a = 7, the difficult case, the period is 4 and the sequence needed about 300 spin-selective pulses lasting up to about 720 milliseconds: about 200 ms of state preparation, 400 ms of modular exponentiation and 120 ms for the inverse Fourier transform. NMR measures an average over a huge number of molecules, so the output is a spectrum showing which control qubits are in 0 and which are in an equal mixture. Both runs led to the factors 3 and 5, and the authors wrote that the data “conclusively indicate the successful execution of Shor’s algorithm to factor 15.”",
      ],
      worked: {
        title: "Worked example: from spectra to the factors of 15",
        steps: [
          "The control register has 3 qubits, so it can hold 2^3 = 8 values, 0 to 7.",
          "For a = 11: 11 mod 15 = 11 and 11^2 = 121, and 121 mod 15 = 1. The period is r = 2, so peaks appear every 8 / 2 = 4 values: 0 and 4. The paper reports exactly this mixture.",
          "Factors for a = 11: 11^(2/2) = 11, so gcd(10, 15) = 5 and gcd(12, 15) = 3.",
          "For a = 7: 7^2 = 49 and 49 mod 15 = 4; 7^4 = 2401 and 2401 mod 15 = 1. The period is r = 4, so peaks appear every 8 / 4 = 2 values: 0, 2, 4 and 6, again matching the reported mixture.",
          "Factors for a = 7: 7^(4/2) = 49, so gcd(48, 15) = 3 and gcd(50, 15) = 5. Both choices give 15 = 3 × 5.",
        ],
      },
      table: {
        caption: "The two runs in the 2001 experiment, as reported in the arXiv full text",
        head: ["Quantity", "a = 11 (easy case)", "a = 7 (difficult case)"],
        rows: [
          ["Period r", "2", "4"],
          ["Control register peaks", "0 and 4", "0, 2, 4 and 6"],
          ["Control bits used in exponentiation", "Only x0", "x0 and x1"],
          ["Pulse sequence", "Shorter", "About 300 pulses, up to about 720 ms"],
          ["gcd results", "5 and 3", "3 and 5"],
        ],
      },
    },
    {
      heading: "What the factoring experiment did and did not show",
      paras: [
        "The 2001 paper is careful about its limits. Factoring 15 can be done in one’s head, and the experiment did not show that the NMR approach could grow to useful sizes: the abstract says the method is in principle scalable but that the work does not demonstrate this. For larger numbers, the authors note, the continued-fraction step that extracts r from the peaks would have to run on the quantum computer with extra qubits, and they describe Shor’s algorithm as clearly pushing the limits of their molecule. The starting state also had a cost: room-temperature nuclear spins are nearly random, so the team built an effective pure state by combining 36 separate experiments, an averaging trick that becomes expensive as qubits are added.",
        "What the experiment did show was careful control and modelling. With hundreds of pulses on seven coupled spins, the measured spectra differed visibly from the ideal ones, especially for a = 7. The team built a decoherence model with no free parameters: each spin received amplitude damping set by its measured T1 and phase damping set by its measured T2, applied through the pulse sequence. Simulating the seven-spin process took a few minutes on an IBM quad-processor POWER3-II machine, and the model reproduced the large deviations well. The authors describe this as the first NMR quantum computation in which decoherence was the dominant error source, meaning that control errors had been pushed below the limit set by the hardware.",
      ],
      worked: {
        title: "Worked example: how much coherence survives a 720 ms sequence?",
        steps: [
          "Phase coherence decays roughly as e^(−t/T2). Take the longest sequence, t = 0.72 s.",
          "For the shortest reported T2, 1.3 s: e^(−0.72/1.3) = e^(−0.554) ≈ 0.57, so about 57 percent of the phase coherence remains.",
          "For the longest T2, 2.5 s: e^(−0.72/2.5) = e^(−0.288) ≈ 0.75, about 75 percent.",
          "Relaxation is slower. The chance a spin has relaxed is about 1 − e^(−t/T1): with T1 = 2.8 s, 1 − e^(−0.257) ≈ 0.23; with T1 = 45.4 s, 1 − e^(−0.016) ≈ 0.016.",
          "These are upper-end estimates, since not every spin is active for the whole sequence, but they show why the difficult case drifted from the ideal spectra and why a decoherence model was needed.",
        ],
      },
    },
    {
      heading: "Moving to Delft and to electron spins",
      paras: [
        "After the PhD, Vandersypen moved to Delft University of Technology as a postdoc with L. P. Kouwenhoven, from 2001 to 2003. It was a sharp change of system. Instead of nuclei in a liquid, the qubits would be single electrons trapped in quantum dots: tiny regions of a semiconductor chip, defined by voltages on metal gates, that hold a controllable number of electrons. The QuTech profile notes that quantum dots are often called “artificial molecules”, which fits his path from real molecules to engineered ones. An electron also has spin 1/2, so in a magnetic field its two spin states form a qubit, and a chip-based device can in principle be repeated many times on one wafer.",
        "In 2003 he became a tenure-track assistant professor at the Kavli Institute of Nanoscience with an NWO-VIDI grant, then associate professor, then Antoni van Leeuwenhoek Professor. Our two biographical sources differ on that appointment year: the QuTech profile says 2006 and his CV says 2007. In 2007 he also received an ERC Starting Grant.",
        "The Delft work was collective. The 2004 readout paper lists J. M. Elzerman, R. Hanson, L. H. Willems van Beveren, B. Witkamp, Vandersypen and Kouwenhoven, working at the Kavli Institute and the ERATO Mesoscopic Correlation Project; the 2007 electric control paper lists K. C. Nowack, F. H. L. Koppens, Yu. V. Nazarov and Vandersypen. The QuTech profile sums up what his group helped achieve as trapping, initialising, manipulating, shuttling and reading out the spin of single and coupled electrons. It also records about ten years of graphene experiments, which his CV reflects in coordinating the FOM Graphene Program in 2008 and chairing Graphene Week in Delft in 2012.",
      ],
    },
    {
      heading: "Reading one electron’s spin in a single shot",
      paras: [
        "A single electron’s magnetic moment is far too small to detect directly, so the 2004 Delft experiment converted spin into charge, which is much easier to sense. The quantum dot sits next to a reservoir of electrons. In a 10 tesla field the spin-up and spin-down states of the trapped electron differ by about 200 micro-electronvolts. Gate pulses place the spin-down level above the reservoir’s Fermi level and the spin-up level below it, so a spin-down electron can tunnel out while a spin-up electron stays.",
        "A quantum point contact beside the dot, a narrow channel whose current changes with the dot’s charge, detects whether the electron left. The paper reports about 30 nanoamps through it, changing by about 0.3 nanoamps when one electron moves. The readout window was 0.5 ms, and a spin-down electron took about 0.11 ms on average to escape.",
        "The paper spells out the error budget. A spin-up electron was misread about 7 percent of the time. A spin-down electron was lost either by relaxing before it tunnelled (about 17 percent) or by leaving unseen by the detector (about 15 percent). Fidelities were about 0.93 for spin up and 0.72 for spin down, a visibility of about 65 percent. Low by later standards, but single-shot: each run gave a yes or no answer for one electron, not an ensemble average as in NMR. The same method measured how quickly the spin relaxed at three fields, shown in the table.",
      ],
      worked: {
        title: "Worked example: why 10 tesla was needed for this readout",
        steps: [
          "The Zeeman energy of an electron is E = |g| μB B, with μB ≈ 57.9 micro-electronvolts per tesla.",
          "The paper reports about 200 µeV at 10 T. Solving for |g| gives 200 / (57.9 × 10) ≈ 0.35 (our calculation).",
          "The paper lists the thermal energy as 25 µeV. The ratio 200 / 25 = 8, so the splitting is eight times the thermal energy.",
          "The chance that heat alone lifts an electron across that gap scales roughly as e^(−8) ≈ 0.00034, which is why the reservoir can act as a spin filter.",
          "At 1 T the splitting would be only about 20 µeV, below 25 µeV, and the filter would fail. This scheme therefore needed fields of several tesla.",
        ],
      },
      table: {
        caption: "Spin relaxation time T1 measured with single-shot readout (Elzerman et al., 2004)",
        head: ["Magnetic field", "Measured T1"],
        rows: [
          ["8 T", "About 0.85 ms"],
          ["10 T", "About 0.55 ms"],
          ["14 T", "About 0.12 ms"],
        ],
      },
    },
    {
      heading: "Turning a single spin with an electric field",
      paras: [
        "A qubit also has to be rotated on demand. The usual way, from magnetic resonance, is an oscillating magnetic field at the spin’s precession frequency, but on a chip strong oscillating magnetic fields need striplines or cavities and are hard to confine to one spin. In 2007, K. C. Nowack, F. H. L. Koppens, Yu. V. Nazarov and Vandersypen used an oscillating electric field instead. A microwave voltage on one gate shakes the electron’s wavefunction inside the dot, and spin-orbit interaction, which links an electron’s motion to its spin, makes the shaking look to the spin like a small oscillating magnetic field. This is electric-dipole spin resonance. The authors ruled out direct magnetic driving from the gate, and read the spin out through spin blockade in a double-dot configuration.",
        "They measured |g| = 0.39 ± 0.01. The fastest Rabi oscillations reached about 4.7 MHz with a 15.2 GHz drive, and a 90 degree rotation took about 55 nanoseconds. A Rabi frequency of 4.7 MHz means one full turn in 1 / 4.7 MHz ≈ 213 ns, close to the shortest period of about 220 ns that they observed. The paper lists practical gains: electric fields come from simply exciting a gate, they can be confined to one dot so neighbours are addressed separately, and no cavity or stripline is needed.",
        "There were limits. Nuclear spins in the gallium arsenide host shifted the resonance by about 20 millitesla from run to run. Later papers opened for this profile point to the remedy: the 2016 perspective cites isotopically purified silicon-28 for long coherence, and the 2018 silicon paper lists purification as a future improvement. Electric control itself carried over: the Delft silicon devices drive spins through gates, using cobalt micromagnets to create a field gradient in place of intrinsic spin-orbit coupling.",
      ],
    },
    {
      heading: "A programmable two-qubit processor in silicon",
      paras: [
        "In 2018, T. F. Watson, S. G. J. Philips, E. Kawakami, D. R. Ward, P. Scarlino, M. Veldhorst, D. E. Savage, M. G. Lagally, M. Friesen, S. N. Coppersmith, M. A. Eriksson and Vandersypen reported a programmable two-qubit quantum processor in Nature 555, pages 633 to 637. The device was a double quantum dot in a silicon/silicon-germanium heterostructure with a natural, not isotopically purified, silicon well. Three cobalt micromagnets supplied the field gradient for electric driving in a 617 millitesla field, and the qubits resonated at 18.4 and 19.7 GHz.",
        "Randomised benchmarking gave single-qubit Clifford fidelities of 98.8 and 98.0 percent. T2* was 1.0 and 0.6 microseconds, extended to 19 and 7 microseconds with a Hahn echo. Initialisation exceeded 99 percent, and measurement fidelities were 73 and 81 percent.",
        "The two-qubit gate was a controlled-phase (CZ) gate built from the exchange interaction, which depends steeply on how much two electrons’ wavefunctions overlap. A voltage pulse switched exchange on to about 6 MHz and back down to about 0.27 MHz, and the gate ran for t = πħ/J, which for 6 MHz is 1 / (2 × 6 MHz) ≈ 83 ns. With these gates the team ran Deutsch-Jozsa and Grover search and prepared all four Bell states, with fidelities of 85 to 89 percent and concurrences, a measure of entanglement, of 73 to 82 percent. Those numbers are far from what error correction needs; the paper’s noise model points to charge noise of about 11 µeV plus slow nuclear spin noise. The step forward was that a silicon spin device could run arbitrary sequences of one- and two-qubit gates, like a small processor.",
      ],
    },
    {
      heading: "Crossing the 99 percent line",
      paras: [
        "The surface code, a leading plan for quantum error correction, tolerates physical errors up to a threshold commonly quoted at about 1 percent. The abstract of a July 2021 preprint by Xiao Xue, Maximilian Russ, Nodar Samkharadze, Brennan Undseth, Amir Sammak, Giordano Scappucci and Vandersypen calls two-qubit fidelities above 99 percent a long-standing goal for semiconductor spin qubits. The paper appeared in Nature 601, pages 343 to 347, on 19 January 2022, as Quantum logic with spin qubits crossing the surface code threshold.",
        "The device used isotopically enriched silicon-28, a field of about 320 millitesla and qubit frequencies of 11.993 and 11.890 GHz. Exchange was tunable from below 100 kHz to 20 MHz, and the CZ gate took 100 ns. The gates were characterised by gate set tomography, which reconstructs each gate in a set together with state preparation and measurement errors. After calibration corrections the CZ fidelity was 99.65 ± 0.15 percent, up from 97.86 percent. Single-qubit gates averaged 99.72 percent within each qubit’s own subspace and 99.16 percent once crosstalk and idling errors on the other qubit were counted. A small variational quantum eigensolver for the hydrogen molecule gave an energy minimum near 0.72 ångström, with an error of about 20 milli-hartree at the theoretical bond length, which the authors attribute mainly to drift in readout parameters.",
        "The main text puts the surface code threshold between 0.6 and 1 percent. Clearing it with two qubits is a necessary step, not fault tolerance: the paper runs no error correction and reports no readout fidelity for this device. Later in 2022, S. G. J. Philips and 14 co-authors, Vandersypen among them, reported universal control of six qubits in a line of dots 90 nm apart, with the closest qubit frequencies only about 20 MHz apart. Single-qubit fidelities were 99.77 to 99.96 percent, and three-qubit GHZ states reached 71 to 84 percent after readout correction, or 53 to 67 percent without it. The abstract credits Hamiltonian engineering, high-level circuit programming and efficient background calibration.",
      ],
      table: {
        caption: "Delft silicon spin qubit benchmarks from the three papers opened for this profile",
        head: ["Quantity", "Watson et al. (2018)", "Xue et al. (2022)", "Philips et al. (2022)"],
        rows: [
          ["Qubits", "2", "2", "6"],
          ["Silicon", "Natural Si/SiGe", "Enriched 28Si/SiGe", "28Si/SiGe, 8 nm well"],
          ["Single-qubit fidelity", "98.0–98.8% (benchmarking)", "99.72% own subspace, 99.16% in two-qubit space", "99.77–99.96% (benchmarking)"],
          ["Two-qubit result", "Bell states 85–89%", "CZ 99.65%; Bell states 97.75–98.42%", "Bell states about 88–96%"],
          ["T2* (Ramsey)", "0.6–1.0 µs", "Not given as one value", "2.5–5.9 µs"],
        ],
      },
      worked: {
        title: "Worked example: what a 0.35 percent gate error buys",
        steps: [
          "A CZ fidelity of 99.65 percent is an error of 0.35 percent per gate, about 1 / 0.35 ≈ 2.9 times below a 1 percent threshold.",
          "Take a circuit of 10 CZ gates and 20 single-qubit gates, ignoring readout. At 99.65 and 99.72 percent, the chance of no error is about 0.9965^10 × 0.9972^20 ≈ 0.91.",
          "With gates at 99 and 99.5 percent the same circuit gives 0.99^10 × 0.995^20 ≈ 0.82.",
          "Using the single-qubit value of 99.16 percent measured in the full two-qubit space lowers the first figure, which is why crosstalk numbers matter as much as headline fidelities.",
          "This product assumes independent errors. Correlated and drifting errors are one reason error correction needs margin below threshold, not just a value at it.",
        ],
      },
    },
    {
      heading: "The wiring problem: hot, dense and coherent",
      paras: [
        "In December 2016, Vandersypen and eight co-authors, H. Bluhm, J. S. Clarke, A. S. Dzurak, R. Ishihara, A. Morello, D. J. Reilly, L. R. Schreiber and M. Veldhorst, posted the perspective Interfacing spin qubits in quantum dots and donors: hot, dense and coherent (journal DOI 10.1038/s41534-017-0038-y). Its argument is that connecting qubits to classical electronics, as much as the qubits themselves, limits how far spin qubit processors can grow.",
        "The authors estimate that useful chemistry or code-breaking may need about a million to a hundred million physical qubits, each needing direct-current, pulsed and microwave signals while operating below 100 millikelvin. A processor package has on the order of a thousand connections, so wiring each qubit to room temperature would cap a machine near a thousand qubits. Their remedies are multiplexing and classical electronics placed next to the qubits.",
        "On density, dots in silicon must sit less than about 100 nm apart to be tunnel coupled, and at that pitch a square millimetre could hold about 10^8 qubits, since (100 nm)^2 is 10^-14 square metres and a square millimetre is 10^-6. Routing wires into a dense array gets hard fast: about 2 interconnect layers for a 4 by 4 array, 5 for 10 by 10 and 50 for 100 by 100. The paper discusses memory-style crossbar addressing and, alternatively, sparse arrays with qubits linked over micrometre distances so electronics fit between them.",
        "On temperature, a pulse-tube cooler gives about 1 to 2 watts at 4 kelvin, while a dilution refrigerator gives about 1 milliwatt at 100 millikelvin. Running qubits at 1 to 4 kelvin would give nearby electronics roughly a thousand times more cooling. The paper notes silicon energy scales that make this plausible, such as charging energies above 10 milli-electronvolts against about 340 micro-electronvolts of thermal energy at 4 kelvin, and admits that a full device proposal with layouts and power budgets was still missing.",
      ],
    },
    {
      heading: "Quantum dot arrays as analogue simulators",
      paras: [
        "The QuTech profile lists two current research lines for his group: building blocks for a large-scale spin qubit processor, and many-body physics with quantum dot arrays. His CV shows the second has its own funding, an NWO-VICI grant in 2015 and an ERC Advanced Grant in 2020, both on quantum simulation with quantum dots.",
        "A row of dots is a physical model of electrons on a lattice. Each dot is a site, electrons hop between neighbours with tunnel coupling t, and two electrons on one site repel with energy U. That is the Fermi-Hubbard model of correlated electrons, which is hard to solve classically for large sizes. In an analogue simulator the gate voltages set t and U, and the device shows how the electrons arrange themselves.",
        "In February 2017, T. Hensgens, T. Fujita, L. Janssen, Xiao Li, C. J. van Diepen, C. Reichl, W. Wegscheider, S. Das Sarma and Vandersypen posted such a simulation using three dots in gallium arsenide (DOI 10.1038/nature23022). The reservoir electron temperature was about 72 millikelvin, or 6.26 micro-electronvolts. One parameter set had t = 0.293 meV, about 47 times the thermal energy, and U between 2.26 and 2.77 meV. The team observed collective Coulomb blockade, which they describe as a finite-size analogue of the Mott metal-to-insulator transition, as tunnel couplings were raised.",
        "The key technique was virtual gates: combinations of real gate voltages, built from measured cross-capacitances, that change one dot’s energy or one tunnel coupling at a time. The paper is frank about limits. Interaction energies could only be extracted for t/U below about 0.15, some steps needed manual input, and the gate layout restricted the accessible range. The authors call for more automation and larger, industrially fabricated arrays.",
      ],
    },
    {
      heading: "QuTech, Intel and institution building",
      paras: [
        "His CV records a steady build-up of leadership roles: chair of the Department of Nanoscience faculty meeting (2005–2009), head of the Quantum Transport section of about 80 people (2012–2015), and co-director of the Kavli Institute of Nanoscience Delft (2016–2020). In 2013 he co-founded QuTech, and he was its Director of Research from 2020 to 2024, at an institute the CV puts at about 300 people, before becoming Chief Scientist in 2025.",
        "On 3 September 2015 Intel announced a ten-year collaboration with QuTech and TNO. Intel’s release says it would invest US$50 million and provide engineering resources on-site and at Intel, including expertise in low-temperature electronics for connecting, controlling and measuring qubits. These are Intel’s statements of intent. The release quotes Vandersypen, as QuTech lead scientist, saying that progress would increasingly require excellent science combined with high-level engineering, and calling Intel the leading semiconductor company in the world. It also quotes Intel’s Mike Mayberry saying a fully functioning quantum computer was at least a dozen years away. His CV lists him as lead principal investigator of the collaboration and as a 20 percent Intel research scientist from 2015 to 2020. Our sources give no independent account of what the collaboration delivered.",
      ],
    },
    {
      heading: "Honours, and where spin qubits stand",
      paras: [
        "His CV lists the Nicholas Kurti European Science Prize and the IUPAP Young Scientist Prize for Semiconductor Physics in 2008, the Jan Van Vessem Award of the International Solid-State Circuits Conference in 2020, and the Spinoza Prize in 2021, which the CV and the QuTech profile call the highest scientific honour in the Netherlands. He became an APS Fellow in 2022 and a member of the Royal Netherlands Academy of Arts and Sciences in 2024. The CV reports 186 publications averaging 148 citations each in Web of Science.",
        "Across the papers opened here, the Delft numbers moved from single-shot readout with 65 percent visibility in 2004, to 90 degree rotations in about 55 ns in 2007, to Bell states of 85 to 89 percent in 2018, to two-qubit gates at 99.65 percent and a six-qubit processor in 2022. These improve what each qubit can do; they are not yet a large machine.",
        "The open problems are those named in the 2016 perspective: many more qubits, controlled without a cable per gate, ideally warm enough for electronics to sit nearby. The six-qubit paper shows calibration effort growing with qubit number, and the 2017 simulation paper asks for automated tuning. The sources we opened give no dated plan or target qubit count, so we offer none.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Shor’s algorithm on seven nuclear spins",
      year: "2001",
      description:
        "As first author with Chuang’s IBM Almaden team, he factored 15 into 3 and 5 using five fluorine-19 and two carbon-13 spins in one custom molecule. The difficult case needed about 300 pulses over up to about 720 ms. A parameter-free decoherence model built from measured T1 and T2 reproduced the deviations from ideal spectra, and the authors stated that scalability was not demonstrated.",
    },
    {
      title: "Single-shot readout of an electron spin",
      year: "2004",
      description:
        "With Elzerman, Hanson, Kouwenhoven and colleagues in Delft, he helped show that one electron’s spin in a quantum dot can be read in a single shot. At 10 tesla only a spin-down electron could tunnel out, and a nearby quantum point contact detected it. Fidelities were about 0.93 for spin up and 0.72 for spin down, and the method measured T1 at three fields.",
    },
    {
      title: "Electric control of a single spin",
      year: "2007",
      description:
        "With Nowack, Koppens and Nazarov, he showed that a microwave voltage on a gate can rotate one electron spin through spin-orbit interaction. Rabi frequencies reached about 4.7 MHz and a 90 degree rotation took about 55 ns. Electric driving avoids on-chip microwave magnetic fields and allows local addressing; later Delft silicon devices used it with micromagnet gradients.",
    },
    {
      title: "Programmable silicon processors and gates above 99 percent",
      year: "2018–2022",
      description:
        "His group ran Deutsch-Jozsa and Grover search on a programmable two-qubit silicon processor in 2018, then reported a 99.65 percent CZ gate and single-qubit gates above 99.5 percent by gate set tomography in enriched silicon-28, published in January 2022. A six-qubit device with universal control followed later that year.",
    },
    {
      title: "Scaling argument for hot, dense spin qubits",
      year: "2017",
      description:
        "As lead author of a perspective with eight co-authors, he argued that wiring and cooling, not only qubit quality, will limit spin qubit processors. The paper estimates about 10^8 qubits per square millimetre at a 100 nm pitch, contrasts about 1 W of cooling at 4 K with about 1 mW at 100 mK, and outlines crossbar addressing and sparse arrays.",
    },
  ],
  honors: [
    { year: "2008", name: "Nicholas Kurti European Science Prize" },
    { year: "2008", name: "IUPAP Young Scientist Prize for Semiconductor Physics" },
    { year: "2009", name: "Teacher of the Year, TU Delft Applied Physics" },
    { year: "2012", name: "Member, Royal Holland Society of Sciences and Humanities (KHMW)" },
    { year: "2020", name: "Jan Van Vessem Award, International Solid-State Circuits Conference" },
    { year: "2021", name: "Spinoza Prize (NWO)" },
    { year: "2022", name: "Fellow of the American Physical Society" },
    { year: "2024", name: "Member, Royal Netherlands Academy of Arts and Sciences (KNAW)" },
    { year: "2024", name: "Outstanding Referee, American Physical Society" },
  ],
  publications: [
    { title: "Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance (with Steffen, Breyta, Yannoni, Sherwood and Chuang)", year: "2001", venue: "Nature 414, 883–887; arXiv quant-ph/0112176", url: "https://www.nature.com/articles/414883a" },
    { title: "NMR Techniques for Quantum Control and Computation (with I. L. Chuang)", year: "2004", venue: "Reviews of Modern Physics (DOI 10.1103/RevModPhys.76.1037); arXiv quant-ph/0404064", url: "https://www.arxiv.org/abs/quant-ph/0404064" },
    { title: "Single-shot read-out of an individual electron spin in a quantum dot (Elzerman et al.)", year: "2004", venue: "DOI 10.1038/nature02693; arXiv cond-mat/0411232", url: "https://arxiv.org/abs/cond-mat/0411232" },
    { title: "Coherent Control of a Single Electron Spin with Electric Fields (Nowack, Koppens, Nazarov and Vandersypen)", year: "2007", venue: "Science (DOI 10.1126/science.1148092); arXiv 0707.3080", url: "https://arxiv.org/abs/0707.3080" },
    { title: "Interfacing spin qubits in quantum dots and donors: hot, dense and coherent (Vandersypen et al.)", year: "2017", venue: "DOI 10.1038/s41534-017-0038-y; arXiv 1612.05936", url: "https://arxiv.org/abs/1612.05936v1" },
    { title: "A programmable two-qubit quantum processor in silicon (Watson et al.)", year: "2018", venue: "Nature 555, 633–637", url: "https://www.nature.com/articles/nature25766" },
    { title: "Quantum logic with spin qubits crossing the surface code threshold (Xue et al.)", year: "2022", venue: "Nature 601, 343–347", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8770146" },
    { title: "Universal control of a six-qubit quantum processor in silicon (Philips et al.)", year: "2022", venue: "DOI 10.1038/s41586-022-05117-x; arXiv 2202.09252", url: "https://arxiv.org/abs/2202.09252" },
  ],
  legacy: [
    "The 2001 factoring experiment showed how far liquid NMR could be pushed with seven coupled spins. Its lasting value lies less in the number 15 than in the method: long pulse sequences checked against a decoherence model with no fitted parameters, reported alongside a plain statement of what had not been shown.",
    "The Delft papers he co-authored between 2004 and 2007 supplied two pieces that electron spin qubits needed: reading one spin in a single shot, and rotating one spin with only a gate voltage. Electric driving carried over into the later silicon devices, with cobalt micromagnets taking the role that spin-orbit coupling played in 2007.",
    "The silicon results of 2018 to 2022 moved spin qubits from one-off demonstrations to programmable devices with two-qubit gates above 99 percent. They also exposed the next problems: crosstalk, readout, drift and calibration effort that grows with qubit number.",
    "His 2017 perspective framed the scaling question for semiconductor qubits around wiring, cooling power and density, and put industrial fabrication and cryogenic electronics at its centre. The Intel collaboration, a circuits-conference award and his QuTech roles reflect the same view: that spin qubits will need semiconductor engineering as well as physics.",
  ],
  misconceptions: [
    {
      myth: "The 2001 NMR experiment showed that quantum computers could break encryption.",
      fact: "It factored 15, which anyone can factor by hand. The authors wrote that the work did not demonstrate scalability, that larger numbers would need more qubits for the continued-fraction step, and that the algorithm pushed the limits of their molecule.",
    },
    {
      myth: "Vandersypen has always been a semiconductor physicist.",
      fact: "His first degree was in Mechanical Engineering at KU Leuven, and his Stanford PhD in Electrical Engineering was on nuclear spins in molecules, done mostly at IBM Almaden. He moved to electron spins in quantum dots as a Delft postdoc from 2001, and also spent about ten years on graphene experiments.",
    },
    {
      myth: "Gate fidelities above 99 percent mean silicon spin qubits are already fault tolerant.",
      fact: "The 2022 paper crossed the commonly quoted surface code threshold with gates on two qubits. It ran no error correction, its single-qubit fidelity in the full two-qubit space was 99.16 percent, and the authors name readout drift as a limit. Fault tolerance needs many qubits operating well below threshold.",
    },
    {
      myth: "The Intel collaboration promised a working quantum computer within a few years.",
      fact: "Intel’s own September 2015 release quoted Mike Mayberry saying a fully functioning quantum computer was at least a dozen years away. The US$50 million over ten years is Intel’s stated commitment; our sources do not report how it was spent.",
    },
  ],
  faq: [
    {
      q: "What is Lieven Vandersypen best known for?",
      a: "Two things. As a Stanford PhD student working at IBM Almaden, he was first author of the 2001 experiment that ran Shor’s algorithm to factor 15 on seven nuclear spins in one molecule. Since then, at TU Delft and QuTech, he has co-authored and led work on electron spin qubits in quantum dots, from single-shot readout and electric spin control in the 2000s to programmable silicon processors and two-qubit gates above 99 percent fidelity by 2022.",
    },
    {
      q: "What is his nationality and where has he worked?",
      a: "His 2025 CV lists Belgian citizenship and gives his birth as 19 September 1972 in Leuven, Belgium. He studied at KU Leuven, with a year in Zaragoza, then took a master’s degree and PhD in Electrical Engineering at Stanford, doing most of the doctoral research at IBM Almaden in San Jose. Since 2001 he has worked in the Netherlands at TU Delft and QuTech, with a part-time Intel appointment from 2015 to 2020.",
    },
    {
      q: "How did the 2001 NMR experiment factor 15?",
      a: "Seven nuclear spins, five fluorine and two carbon-13, in one synthesised molecule served as qubits: three in a control register and four in a work register. Radio-frequency pulses computed a^x mod 15 for a = 7 and a = 11 in superposition, and an inverse quantum Fourier transform revealed the periods, 4 and 2. Greatest common divisor calculations then gave 3 and 5. The longest sequence used about 300 pulses over up to about 720 ms.",
    },
    {
      q: "What does single-shot spin readout mean?",
      a: "Measuring one qubit once and getting a definite answer, up or down, instead of an average over many copies as in NMR. In the 2004 Delft experiment a spin-down electron could tunnel out of the quantum dot and a spin-up electron could not, and a nearby charge sensor detected whether it left. Fidelities were about 0.93 for spin up and 0.72 for spin down.",
    },
    {
      q: "What is electric-dipole spin resonance and why does it matter?",
      a: "It rotates an electron spin with an oscillating electric field from a gate instead of an oscillating magnetic field. The field shakes the electron’s wavefunction, and spin-orbit interaction in the 2007 device turned that into an effective magnetic drive with Rabi frequencies up to about 4.7 MHz. It matters because electric fields are easy to make on a chip and can be confined to one qubit.",
    },
    {
      q: "What did the 2022 silicon paper achieve?",
      a: "In an enriched silicon-28 device, Xue, Vandersypen and colleagues measured a CZ gate fidelity of 99.65 percent and single-qubit fidelities averaging 99.72 percent within each qubit’s subspace, using gate set tomography. That put spin qubit gates beyond the roughly 1 percent threshold often quoted for the surface code. They also ran a small variational eigensolver for hydrogen, with an error of about 20 milli-hartree at the bond length.",
    },
    {
      q: "Why does he argue spin qubits should be hot and dense?",
      a: "His 2017 perspective with colleagues estimates that a useful machine may need a million to a hundred million qubits, too many to wire individually to room temperature. Small spin qubits allow about 10^8 per square millimetre at a 100 nm pitch, and running them at 1 to 4 kelvin instead of below 100 millikelvin would give nearby control electronics roughly a thousand times more cooling power.",
    },
    {
      q: "What has his role been at QuTech?",
      a: "His CV lists him as a QuTech co-founder in 2013, a management team member and roadmap leader from 2014 to 2020, Director of Research from 2020 to 2024 for an institute of about 300 people, and Chief Scientist from 2025. He was also lead principal investigator of the ten-year collaboration with Intel announced in September 2015.",
    },
  ],
  famousQuote: {
    text: "Over time, we get used to working with single electrons, but every time I pause to think what it is we’re doing, I’m really amazed.",
    source: "QuTech people profile of Lieven Vandersypen",
  },
  related: [
    { label: "Spin qubit", href: "/dictionary/spin-qubit" },
    { label: "Quantum dot", href: "/dictionary/quantum-dot" },
    { label: "NMR quantum computing", href: "/dictionary/nmr-quantum-computing" },
    { label: "Shor's algorithm (lesson)", href: "/learn/shors-algorithm" },
    { label: "Spin qubit lab", href: "/spin-qubit-lab" },
    { label: "Controlled-Z gate", href: "/dictionary/controlled-z-gate" },
    { label: "Gate set tomography", href: "/dictionary/gate-set-tomography" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Cryogenic wiring", href: "/dictionary/cryogenic-wiring" },
    { label: "Decoherence and T1/T2 lab", href: "/decoherence-t1-t2-lab" },
  ],
  relatedPeople: ["isaac-chuang", "peter-shor", "andrea-morello", "david-divincenzo", "michelle-simmons"],
  reviewed: "December 2026",
  sources: [
    { title: "QuTech: CV of Lieven Vandersypen (2025, PDF)", url: "https://qutech.nl/wp-content/uploads/2025/08/CV_Vandersypen_2025.pdf", note: "Birth date and place, Belgian citizenship, degrees with years and advisors, positions from IBM co-op to QuTech Chief Scientist, leadership roles, honours with years, grants and the Web of Science publication count." },
    { title: "QuTech: people page for Lieven Vandersypen", url: "https://qutech.nl/people/lieven-vandersypen/", note: "Born in Leuven in 1972, Leuven and Stanford studies, PhD research at IBM Almaden, Antoni van Leeuwenhoek professor since 2006, the artificial molecules description, about ten years of graphene work, current research lines, honours and the quote about single electrons." },
    { title: "arXiv full text: Vandersypen et al., Experimental realization of Shor's quantum factoring algorithm using NMR", url: "https://arxiv.org/pdf/quant-ph/0112176v1.pdf", note: "Molecule, five 19F and two 13C spins, register sizes, periods and peaks for a = 7 and a = 11, about 300 pulses and timing, T1 and T2 ranges, 11.7 T and 30 °C, 36 averaging experiments, decoherence model and stated limits; the abstract page gave the 30 December 2001 submission date." },
    { title: "Nature: Experimental realization of Shor's quantum factoring algorithm using nuclear magnetic resonance", url: "https://www.nature.com/articles/414883a", note: "Journal details Nature 414, 883–887 (2001), DOI 10.1038/414883a, and the abstract’s statement that the work does not demonstrate scalability." },
    { title: "arXiv: Vandersypen and Chuang, NMR Techniques for Quantum Control and Computation", url: "https://www.arxiv.org/abs/quant-ph/0404064", note: "Abstract page and full text: April 2004 submission, acceptance in Reviews of Modern Physics with DOI 10.1103/RevModPhys.76.1037, Larmor frequencies at 11.74 T, chemical shift ranges, J couplings, T1 and T2 values and the scaling limit of optimal control." },
    { title: "arXiv: Elzerman et al., Single-shot read-out of an individual electron spin in a quantum dot", url: "https://arxiv.org/abs/cond-mat/0411232", note: "Abstract page and full text: authors and affiliations, DOI, 10 T field and 200 µeV splitting, 25 µeV thermal energy, point contact currents, readout timing, error parameters, fidelities and visibility, and T1 at 8, 10 and 14 T." },
    { title: "arXiv: Nowack, Koppens, Nazarov and Vandersypen, Coherent Control of a Single Electron Spin with Electric Fields", url: "https://arxiv.org/abs/0707.3080", note: "Abstract page and full text: 20 July 2007 submission, Science DOI, electric-dipole spin resonance via spin-orbit interaction, g-factor 0.39, Rabi frequency 4.7 MHz at 15.2 GHz, 55 ns π/2 time, 220 ns shortest period, nuclear field jitter and stated advantages." },
    { title: "arXiv: Vandersypen et al., Interfacing spin qubits in quantum dots and donors: hot, dense and coherent", url: "https://arxiv.org/abs/1612.05936v1", note: "Abstract page and full text: author list, December 2016 submission and DOI, qubit number estimates, connection limits, pitch and interconnect layer counts, crossbar and sparse array ideas, cooling powers at 4 K and 100 mK, silicon energy scales and the stated open questions." },
    { title: "Nature: Watson et al., A programmable two-qubit quantum processor in silicon", url: "https://www.nature.com/articles/nature25766", note: "Journal details Nature 555, 633–637 (2018) and abstract with Bell state fidelities and concurrences; device numbers (617 mT, qubit frequencies, benchmarking, coherence, exchange values, readout and charge noise) were read in the arXiv full text 1708.04214." },
    { title: "PubMed Central: Xue et al., Quantum logic with spin qubits crossing the surface code threshold (Nature 601, 2022)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8770146", note: "Full text of the Nature paper: volume and pages, publication date 19 January 2022, enriched 28Si device, field and frequencies, exchange range, 100 ns CZ, gate set tomography fidelities, Bell states, 0.6 to 1 percent threshold and the hydrogen VQE; the arXiv v1 page gave the July 2021 preprint title and authors." },
    { title: "arXiv: Philips et al., Universal control of a six-qubit quantum processor in silicon", url: "https://arxiv.org/abs/2202.09252", note: "Abstract page and full text: 15 authors, February 2022 submission and DOI, six-dot array with 90 nm pitch and 8 nm 28Si well, frequency spacing, single-qubit fidelities, T2* values, Bell and GHZ fidelities; TU Delft’s research portal gave pages 919–924 for 2022." },
    { title: "arXiv: Hensgens et al., Quantum simulation of a Fermi-Hubbard model using a semiconductor quantum dot array", url: "https://arxiv.org/abs/1702.07511", note: "Abstract page and full text: authors, February 2017 submission, DOI, three GaAs dots, electron temperature, example t and U values, collective Coulomb blockade, virtual gates and the stated limitations and outlook." },
    { title: "Intel news release: Intel invests US$50 million to advance quantum computing (3 September 2015, PDF)", url: "https://download.intel.com/newsroom/2021/archive/2015-09-03-news-releases-intel-invests-us50-million-to-advance-quantum-computing.pdf", note: "Date, the US$50 million and ten-year terms as stated by Intel, partners QuTech and TNO, Intel’s stated contributions, and the quotes from Vandersypen and Mike Mayberry." },
  ],
};
