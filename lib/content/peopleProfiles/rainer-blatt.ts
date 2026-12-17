import type { Person } from "../people";

export const person: Person = {
  slug: "rainer-blatt",
  name: "Rainer Blatt",
  born: "1952",
  birthplace: "Idar-Oberstein, Germany",
  nationality: "German and Austrian (his own CV lists both citizenships)",
  field: "Experimental quantum optics and quantum information with trapped calcium ions",
  affiliations: [
    "University of Mainz (Diploma 1979, doctorate 1981)",
    "JILA, Boulder (research fellow 1982–1983)",
    "Freie Universität Berlin (1983–1984)",
    "University of Hamburg (1984–1994; habilitation 1988)",
    "University of Göttingen (professor 1994–1995)",
    "University of Innsbruck (full professor 1995–2020, then emeritus)",
    "Institute for Quantum Optics and Quantum Information (IQOQI), Austrian Academy of Sciences (scientific director from 2003)",
    "Munich Quantum Valley (scientific management 2021–2023)",
    "Alpine Quantum Technologies GmbH (co-founder, 2018)",
  ],
  era: "experiments",
  shortBio:
    "Experimental physicist at Innsbruck whose group built the first Cirac–Zoller CNOT gate in 2003, then teleported, entangled and error-corrected calcium-ion qubits.",
  whyTheyMatter:
    "Blatt’s Innsbruck group took a 1995 theory proposal for a quantum computer made of trapped ions and turned it, step by step, into working hardware. In 2003 it ran the Cirac–Zoller controlled-NOT gate on two calcium ions. In 2004 it teleported a quantum state from one ion to another. It then entangled eight ions in 2005 and fourteen in 2011, ran a six-qubit digital quantum simulation, factored 15 with a scalable version of Shor’s algorithm, and by 2022 ran fault-tolerant gates between logical qubits encoded in sixteen ions. Each experiment also measured where its errors came from, which is why the papers are still read as a guide to building ion-trap machines.",
  life: [
    { year: "1952", event: "Born Otto Rainer Blatt on 8 September in Idar-Oberstein, Germany, where he attends school until 1971." },
    { year: "1971–1973", event: "Completes military service in Germany." },
    { year: "1979", event: "Takes his physics Diploma at the University of Mainz after studying there from 1973." },
    { year: "1981", event: "Completes his doctorate at Mainz and stays a year as a research associate with G. Werth." },
    { year: "1982–1983", event: "Research fellow at JILA in Boulder, Colorado, with J. L. Hall, funded by the German research foundation DFG." },
    { year: "1983–1987", event: "Research associate at the Freie Universität Berlin with E. Matthias, then from 1984 at the University of Hamburg with P. Toschek." },
    { year: "1988", event: "Habilitation in experimental physics at Hamburg, followed by a Heisenberg fellowship there from 1989 to 1994." },
    { year: "1994–1995", event: "Professor of physics at the University of Göttingen." },
    { year: "1995", event: "Declines an offer from Jena and becomes full professor of physics at the University of Innsbruck." },
    { year: "2000", event: "Becomes director of Innsbruck’s Institute of Experimental Physics, a post he holds until 2013." },
    { year: "2003", event: "Becomes scientific director of the IQOQI of the Austrian Academy of Sciences; his group publishes the Cirac–Zoller CNOT gate in Nature on 27 March." },
    { year: "2004", event: "Group publishes deterministic teleportation between calcium ions in Nature on 17 June, beside a NIST paper using beryllium ions." },
    { year: "2011", event: "Group reports entangled states of up to 14 ions and a universal digital quantum simulator." },
    { year: "2018", event: "Co-founds Alpine Quantum Technologies in Innsbruck in February with Thomas Monz and Peter Zoller, according to the company’s own account." },
    { year: "2020–2021", event: "Becomes emeritus professor at Innsbruck, continuing half-time, and from 2021 joins the scientific leadership of Munich Quantum Valley." },
    { year: "2025", event: "Receives the Bavarian PRO MERITIS SCIENTIAE ET LITTERARUM prize in Munich, reported by the University of Innsbruck on 12 August." },
  ],
  story: [
    {
      heading: "From Idar-Oberstein to a chair in Innsbruck",
      paras: [
        "Blatt was born in September 1952 in Idar-Oberstein, Germany, and went to school there until 1971. After two years of military service he studied physics at the University of Mainz from 1973, taking his Diploma in 1979 and his doctorate in 1981, then stayed a year as a research associate with G. Werth. The sources we opened name his hosts but not the topic of his thesis, so this profile does not guess at it.",
        "His CV shows a long apprenticeship spread across several research groups in Germany and the United States. In 1982–1983 he was a research fellow at JILA in Boulder, Colorado, with J. L. Hall, paid for by the Deutsche Forschungsgemeinschaft. He then worked at the Freie Universität Berlin with E. Matthias and, from 1984, at the University of Hamburg with P. Toschek. Hamburg became his base for a decade: he took his habilitation there in 1988, the German qualification to teach at university level, and held a Heisenberg fellowship from 1989 to 1994, with several further research visits to JILA.",
        "In 1994 he became professor of physics at Göttingen. A year later he had two offers of a full chair, declined the one from Jena and accepted the one from Innsbruck, which he held from 1995 until he became emeritus in 2020. From 2000 to 2013 he directed the university’s Institute of Experimental Physics, and from 2003 he was also scientific director of the Austrian Academy of Sciences’ Institute for Quantum Optics and Quantum Information (IQOQI). He became a full member of the Academy in 2008.",
        "The move to Innsbruck in 1995 coincided with the idea that defined his career. That year the Innsbruck theorists Ignacio Cirac and Peter Zoller published Quantum computations with cold trapped ions in Physical Review Letters. They described a line of ions in an electric trap, cooled almost to rest and addressed by focused lasers, in which each ion stores a qubit and the shared vibration of the string acts as a data bus linking any two ions. Blatt’s experimental group spent the next eight years building an apparatus able to test it.",
      ],
    },
    {
      heading: "How a calcium ion stores a qubit",
      paras: [
        "The Innsbruck experiments use ⁴⁰Ca⁺, a calcium atom with one electron removed. Its charge lets a linear Paul trap, built from rapidly oscillating electric fields, hold a string of ions a few micrometres apart.",
        "The qubit lives in two levels of the outer electron: the ground state S₁/₂ and the metastable state D₅/₂, which the 2003 Nature paper gives a lifetime of just under one second, long compared with a gate. A laser near 729 nm drives the transition: a π pulse flips the state and a π/2 pulse makes an equal superposition. Readout uses a laser near 397 nm. An ion in S₁/₂ scatters photons and glows on a camera; an ion in D₅/₂ stays dark. The 2003 paper reports about 98 per cent detection efficiency, ion by ion.",
        "The third ingredient is motion. The ions vibrate together in collective modes, like beads on springs. Lasers tuned just above or below 729 nm, the blue and red sidebands, change the internal state and the vibration together, which is what makes a two-ion gate possible. In 2003 the bus was the breathing mode at 2.1 MHz, cooled to its ground state with about 99 per cent probability before every run.",
      ],
      worked: {
        title: "How far does a calcium ion move in its ground state of vibration?",
        steps: [
          "Mass of ⁴⁰Ca⁺: m ≈ 40 × 1.6605 × 10⁻²⁷ kg ≈ 6.64 × 10⁻²⁶ kg. Bus frequency f = 2.1 MHz, so ω = 2πf ≈ 1.32 × 10⁷ s⁻¹.",
          "Ground-state spread of a harmonic oscillator: x₀ = √(ħ / 2mω) = √(1.055 × 10⁻³⁴ / (2 × 6.64 × 10⁻²⁶ × 1.32 × 10⁷)) ≈ 7.8 × 10⁻⁹ m, about 8 nanometres.",
          "The 729 nm light has k = 2π / 729 nm ≈ 8.6 × 10⁶ m⁻¹, so the Lamb–Dicke parameter is η = k x₀ ≈ 0.067 for a beam along the trap axis.",
          "Because η is small, a sideband pulse changes the vibration by at most one quantum, with a strength proportional to η, so sideband pulses are slower than pulses on the main line.",
          "One vibrational quantum is hf; hf / k_B ≈ 6.63 × 10⁻³⁴ × 2.1 × 10⁶ / 1.38 × 10⁻²³ ≈ 100 microkelvin. A 99 per cent ground-state population means a thermal mean occupation of 1/0.99 − 1 ≈ 0.01 quanta.",
        ],
      },
    },
    {
      heading: "2003: the first Cirac–Zoller CNOT gate",
      paras: [
        "Nature published Realization of the Cirac–Zoller controlled-NOT quantum gate on 27 March 2003, by F. Schmidt-Kaler, H. Häffner, M. Riebe, S. Gulde, G. P. T. Lancaster, T. Deuschle, C. Becher, C. F. Roos, J. Eschner and R. Blatt. A CNOT flips a target qubit only when a control qubit is 1. With single-qubit rotations it is enough to build any quantum circuit, and it is the gate that entangles two qubits.",
        "Two ions were Doppler cooled for 2 ms and sideband cooled for 8 ms. A focused 729 nm beam, switched between them by an electro-optic deflector, addressed one ion at a time, with light on the neighbour suppressed by a factor of 2.5 × 10⁻³. The gate had three steps. A blue-sideband π pulse on the control copied its qubit into the vibration. The target then received a π/2 pulse, a phase gate conditioned on the vibration, and another π/2 pulse, flipping it only if the bus held a quantum. A final pulse on the control moved the information back out of the vibration.",
        "The original proposal produced the conditional phase with a 2π rotation through an extra atomic level. The Innsbruck team replaced it with a composite pulse of four sideband pulses with chosen lengths and phases, which needs no third level. The target sequence took 380 microseconds.",
        "The table shows how often each input gave each output. A perfect gate would put 1.00 in one cell of each row; the correct cells read 0.71 to 0.77. An entangled pair made with the gate had fidelity 0.71 ± 0.03 with the ideal Bell state. The paper describes the gate as working at roughly 70–80 per cent fidelity.",
      ],
      table: {
        caption: "Measured CNOT truth table, Schmidt-Kaler et al., Nature 2003 (S and D are the qubit states; first letter control, second target; probability of each output)",
        head: ["Input", "Output SS", "Output SD", "Output DS", "Output DD"],
        rows: [
          ["SS", "0.74", "0.13", "0.05", "0.08"],
          ["SD", "0.15", "0.71", "0.06", "0.08"],
          ["DS", "0.01", "0.08", "0.14", "0.77"],
          ["DD", "0.03", "0.02", "0.72", "0.22"],
        ],
      },
    },
    {
      heading: "Reading an error budget",
      paras: [
        "The most useful part of the 2003 paper today is its accounting. The authors estimated, cause by cause, how much each imperfection lowered the fidelity, and showed that the pieces added up to the error they saw. The habit of closing the error budget runs through the group’s later papers and tells readers which knob to turn next.",
        "The largest term, about 10 per cent, was frequency noise on the 729 nm laser, which the paper attributes mostly to imperfect locking. The qubit is stored in a phase, and the laser is the reference clock for that phase, so jitter during a gate of about 600 microseconds turns into rotation errors. Smaller terms were off-resonant excitation (about 4 per cent), light spilling onto the neighbour ion (about 3), detuning (about 2), residual thermal motion (about 2) and intensity fluctuations (about 1).",
        "None of these terms is fundamental; each is a technical imperfection that can be reduced. The biggest one is phase noise rather than spontaneous decay, which pointed the next round of work towards stabler lasers and gate schemes less sensitive to laser phase. The paper projected fidelities above 90 per cent as achievable.",
      ],
      worked: {
        title: "Adding up the 2003 gate error budget",
        steps: [
          "Reported error terms, in per cent: laser frequency noise 10, off-resonant excitation 4, addressing 3, detuning 2, thermal motion 2, intensity 1.",
          "For small independent errors the total is roughly the sum: 10 + 4 + 3 + 2 + 2 + 1 = 22 per cent, which the paper rounds to about 20.",
          "Expected fidelity: 1 − 0.22 ≈ 0.78.",
          "Check against the truth table: (0.74 + 0.71 + 0.77 + 0.72) / 4 = 2.94 / 4 = 0.735.",
          "Removing the laser noise alone would leave 12 per cent error, a fidelity near 0.88, which is why laser stability came first.",
        ],
      },
    },
    {
      heading: "2004: teleporting a qubit between ions",
      paras: [
        "Teleportation moves an unknown quantum state from one particle to another. Sender and receiver share an entangled pair. The sender makes a Bell measurement on the unknown qubit and their half of the pair; its four possible outcomes amount to two classical bits. Told those bits, the receiver applies one of four corrections and their particle then holds the original state. The original is destroyed, so nothing is copied, and the classical message means nothing travels faster than light.",
        "A computer needs a version that works every time it is called, which is what the word deterministic in the 2004 paper’s title means. On 17 June 2004 Nature printed two such papers side by side: one from Innsbruck with three ⁴⁰Ca⁺ ions (M. Riebe, H. Häffner, C. F. Roos and colleagues, with D. F. V. James and R. Blatt), and one from David Wineland’s group at NIST with three beryllium ions.",
        "At Innsbruck, ions 2 and 3 were first made into a Bell pair and the state to be sent was written onto ion 1. A controlled phase gate between ions 1 and 2, then π/2 pulses, turned the Bell measurement into ordinary fluorescence readout of those two ions, whose results chose the rotation applied to ion 3. The teleportation step took under 2 milliseconds. Over four test states the mean fidelity was 75 per cent, individual results 73 to 76. NIST reported 78 per cent.",
        "The distance was a few micrometres. The point was determinism: every run gave a usable output, with the correction applied by the machine itself, which makes teleportation a working subroutine for moving information inside a larger processor.",
      ],
      worked: {
        title: "Why 2/3 is the line teleportation has to beat",
        steps: [
          "Without entanglement, the best a sender can do is measure the qubit and send a classical description. Averaged over all qubit states, the best such score is 2/3 ≈ 66.7 per cent, a standard result.",
          "Innsbruck’s mean was 75 per cent, 75 − 66.7 = 8.3 points above that limit.",
          "NIST’s mean was 78 per cent, 11.3 points above it.",
          "The Bell measurement has 4 outcomes, so log₂ 4 = 2 classical bits go from sender to receiver for each teleported qubit, whatever the state.",
          "The remaining gap to 100 per cent reflects the same kinds of error as the 2003 budget, now spread over a longer sequence on three ions.",
        ],
      },
    },
    {
      heading: "2005: W states of up to eight ions",
      paras: [
        "A computer needs many entangled qubits, and proving that a large state is really entangled is hard because the description grows exponentially. The Nature paper Scalable multiparticle entanglement of trapped ions (H. Häffner, W. Hänsel, C. F. Roos and colleagues, with O. Gühne, W. Dür and R. Blatt) reported deterministic W states of four to eight ions.",
        "A W state is an equal superposition of every way to have exactly one qubit in 1; for three qubits, (|100⟩ + |010⟩ + |001⟩)/√3. As the abstract stresses, its entanglement survives the loss of a particle. A GHZ state such as (|000⟩ + |111⟩)/√2 loses all its entanglement if any one qubit is lost. The group reconstructed each W state by full state tomography and used a detailed analysis to show the eight-ion entanglement was genuine, involving all eight particles. The University of Innsbruck later called eight entangled particles a quantum byte and said the group had held the record for entangled qubits since 2005.",
      ],
      worked: {
        title: "Why full tomography of eight qubits is expensive",
        steps: [
          "Measuring each qubit along X, Y or Z gives 3ᴺ settings for N qubits: 3⁸ = 6,561 for eight.",
          "Each setting has 2ᴺ outcomes, 2⁸ = 256, and must be repeated many times to estimate their frequencies.",
          "The density matrix has 4ᴺ − 1 real parameters: 4⁸ − 1 = 65,535.",
          "For 14 qubits the setting count would be 3¹⁴ = 4,782,969, which is why larger states are certified with fidelity witnesses needing few settings.",
        ],
      },
    },
    {
      heading: "2008: a gate good enough to talk about fault tolerance",
      paras: [
        "Error correction helps only if each gate fails rarely enough: below a threshold, more correction makes things better; above it, the correction adds more errors than it removes. J. Benhelm, G. Kirchmair, C. F. Roos and R. Blatt opened their Nature Physics paper, Towards fault-tolerant quantum computing with trapped ions, by noting that thresholds of 10⁻⁴ to 10⁻² were commonly believed necessary and that no earlier experiment had met them.",
        "They reported an entangling gate on two calcium ions with 99.3 ± 0.1 per cent fidelity, of the type the paper calls Mølmer–Sørensen. In such a gate a two-colour laser field drives both ions at once, pushing the string around a closed loop in motional space so that only a phase depending on the joint qubit state remains. To check the errors were small and consistent, the group chained up to 21 gates and watched how the result degraded.",
        "The jump from about 80 per cent in 2003 to 99.3 per cent in 2008 is the key number for anyone interested in error correction. The title says towards, accurately: a good gate is necessary but not sufficient, since correction also needs many qubits, mid-circuit measurement and fast feedback.",
      ],
      worked: {
        title: "What 99.3 per cent means after 21 gates",
        steps: [
          "Error per gate: 1 − 0.993 = 0.007.",
          "With independent, equal errors, fidelity after n gates is about Fⁿ: 0.993¹⁰ ≈ 0.932 and 0.993²¹ ≈ 0.863.",
          "A 2003-style gate at F = 0.78 falls to 0.78³ ≈ 0.47 after only three gates.",
          "Against the quoted band, 7 × 10⁻³ is below 10⁻² but 70 times above 10⁻⁴; which end applies depends on the code and noise model.",
        ],
      },
    },
    {
      heading: "2011: fourteen entangled ions and noise that grows with the square",
      paras: [
        "In 2011 Physical Review Letters published 14-qubit entanglement: creation and coherence by T. Monz, P. Schindler, J. T. Barreiro and colleagues, with R. Blatt. The group prepared GHZ states of 2 to 14 calcium-ion qubits in one string. Fidelity fell from 98.6 per cent for two qubits to 50.8 ± 0.9 per cent for fourteen. A fidelity above one half with a GHZ state is a standard witness of genuine all-qubit entanglement, so the largest state clears the line by less than one standard deviation.",
        "The bigger finding was about coherence. If the same random energy shift hits every ion, from a shared magnetic field or laser, a GHZ state accumulates phase N times faster than one qubit, and the phases add coherently. The paper modelled this correlated phase noise and predicted a decay rate growing as N²; the measured error scaled as N to the power 2.0 ± 0.1. The University of Innsbruck’s news page called the effect superdecoherence. Correlated errors are worse for large entangled states than independent ones, and many error-correcting codes assume independence. The paper also reports a single-qubit coherence time improved from 8 to 95 milliseconds, and an eight-qubit state insensitive to the dominant noise lasting 324 milliseconds.",
      ],
      table: {
        caption: "Measured GHZ-state fidelities, Monz et al., Physical Review Letters 2011 (one standard deviation in brackets; no 7, 9, 11 or 13-qubit states reported)",
        head: ["Qubits", "Fidelity (per cent)", "Above 50 per cent witness?"],
        rows: [
          ["2", "98.6 (2)", "Yes"],
          ["3", "97.0 (3)", "Yes"],
          ["4", "95.7 (3)", "Yes"],
          ["5", "94.4 (5)", "Yes"],
          ["6", "89.2 (4)", "Yes"],
          ["8", "81.7 (4)", "Yes"],
          ["10", "62.6 (6)", "Yes"],
          ["12", "47.4 (7)", "No"],
          ["14", "50.8 (9)", "Yes, by under one standard deviation"],
        ],
      },
      worked: {
        title: "How much faster a 14-qubit GHZ state decays",
        steps: [
          "A shared shift δ gives one qubit a phase δt and an N-qubit GHZ state a phase Nδt.",
          "For random Gaussian noise the decay rate goes as the square of the phase rate, so T₂ ∝ 1/N², the paper’s model.",
          "Fourteen versus two qubits: (14/2)² = 49 times faster decay. Versus one qubit: 14² = 196 times.",
          "Independent noise on each ion would make the error grow only as N, a factor of 7 from 2 to 14 qubits. The measured exponent, 2.0 ± 0.1, rules that out.",
        ],
      },
    },
    {
      heading: "2011: a universal digital quantum simulator",
      paras: [
        "One of the oldest reasons to want a quantum computer is to simulate quantum systems. An analogue simulator builds a system whose natural interactions mimic the target. A digital one breaks the evolution into short steps built from logic gates, which is more flexible but costs more gates and so more errors.",
        "Universal digital quantum simulation with trapped ions, by B. P. Lanyon, C. Hempel, D. Nigg, M. Müller and colleagues, with P. Zoller, R. Blatt and C. F. Roos, was published in Science in 2011. Using up to six ion qubits and sequences of up to 100 gates, the team simulated the time evolution of several spin models, including interactions not naturally present in the ions, and put quantitative bounds on the quality of each simulation.",
        "The key idea is the Trotter step. If the energy is a sum of parts A and B that do not commute, the evolution is approximated by alternating short slices of A and B; more slices mean less approximation error but more gates. With gates of finite fidelity there is a best number of slices, the same trade-off every near-term simulation faces. Blatt’s CV lists simulation of lattice gauge theories among the group’s later work in this direction.",
      ],
    },
    {
      heading: "2016: a scalable Shor algorithm factoring 15",
      paras: [
        "Shor’s algorithm factors whole numbers exponentially faster than any known classical method, which is why it threatens public-key cryptography. Factoring 15 is trivial, and a small demonstration can be made to look easier than it is by using the known answer to simplify the circuit. Avoiding that shortcut is what the word scalable in this paper’s title is about.",
        "Realization of a scalable Shor algorithm, by T. Monz, D. Nigg, E. A. Martinez, M. F. Brandl, P. Schindler, R. Rines, S. X. Wang, I. L. Chuang and R. Blatt, was posted to arXiv on 31 July 2015 and published in Science; Blatt’s CV dates it 2016. The abstract describes a fully scalable version following Kitaev’s proposal, using seven qubits plus four cache qubits and general modular multipliers. It returned the correct factors with success probabilities above 90 per cent.",
        "Shor’s method turns factoring into finding the period r of aˣ mod N. If r is even, a^(r/2) − 1 and a^(r/2) + 1 usually share a factor with N, which Euclid’s algorithm extracts. The quantum processor only finds the period, using interference over many values of x at once. Fifteen is far from cryptographic size; the paper’s value is a structure built from general arithmetic blocks that would carry over to larger numbers.",
      ],
      worked: {
        title: "Shor’s method on N = 15 with a = 7, by hand",
        steps: [
          "Powers of 7 modulo 15: 7; 49 → 4; 4 × 7 = 28 → 13; 13 × 7 = 91 → 1.",
          "The sequence 7, 4, 13, 1 repeats, so r = 4. This is the step the quantum processor performs.",
          "7^(r/2) = 49, giving 48 and 50.",
          "gcd(48, 15) = 3 and gcd(50, 15) = 5, so 15 = 3 × 5.",
          "With a = 2 the powers are 2, 4, 8, 1, again r = 4. A scalable implementation must handle any allowed a, not just one with an easy circuit.",
        ],
      },
    },
    {
      heading: "2022: fault-tolerant gates between logical qubits",
      paras: [
        "Error correction spreads one logical qubit over several physical qubits so that a single error can be found and undone. Gates on logical qubits must not let one fault spread into an uncorrectable error; gates with that property are fault-tolerant. Blatt’s CV lists earlier Innsbruck work encoding one logical qubit in seven physical qubits.",
        "Demonstration of fault-tolerant universal quantum gate operations, by L. Postler, S. Heußen, I. Pogorelov and colleagues, with R. Blatt, P. Schindler, M. Müller and T. Monz, was posted in November 2021 and published in Nature in 2022. On a chain of 16 calcium ions, two logical qubits were each encoded in the seven-qubit colour code, which corrects any single error. A few extra flag qubits signalled dangerous faults so those runs could be discarded.",
        "A universal set needs a Clifford gate, here a logical CNOT between the two blocks, and a non-Clifford gate, here a logical T gate made by preparing a magic state fault-tolerantly and teleporting it into the other block. Fault-tolerant preparation cut the logical-zero error from 9.0 to 1.2 per cent. The logical CNOT still had about 11 per cent infidelity and the T gate about 10, worse than good physical gates. The paper’s claim is narrower: fault-tolerant circuits beat non-fault-tolerant ones on the same hardware.",
      ],
      table: {
        caption: "Logical-qubit results, seven-qubit colour code on a 16-ion ⁴⁰Ca⁺ processor, Postler et al. (arXiv 2111.12654; Nature 2022)",
        head: ["Operation", "Logical infidelity", "Runs accepted"],
        rows: [
          ["Logical zero, non-fault-tolerant", "0.090 (4)", "All"],
          ["Logical zero, fault-tolerant", "0.012 (1)", "78.9 (5) per cent"],
          ["Six Pauli eigenstates, fault-tolerant (average)", "0.011 (1)", "80.6 (2) per cent"],
          ["Logical magic state, fault-tolerant", "0.006 (+14/−5)", "13.7 (3) per cent"],
          ["Logical CNOT (average)", "0.110 (+3/−4)", "Not applicable"],
          ["Logical T gate (mean)", "0.10 (1)", "Not applicable"],
        ],
      },
      worked: {
        title: "Why a distance-3 code helps, and what discarding runs costs",
        steps: [
          "The code corrects any one error, so a logical failure needs two faults. With 7 qubits failing independently at rate p, there are 7 × 6 / 2 = 21 pairs, so failure ≈ 21p².",
          "For p = 0.01: 21 × 0.0001 = 0.0021, against 7p = 0.07 for at least one error. Encoding helps only when 21p² < p, that is p < 1/21 ≈ 0.048; real thresholds are lower because gates and measurements also fail.",
          "Measured gain for logical zero: 0.090 / 0.012 = 7.5 times fewer errors.",
          "Post-selection cost: 1 / 0.789 ≈ 1.27 attempts per accepted logical zero, and 1 / 0.137 ≈ 7.3 attempts per accepted magic state.",
        ],
      },
    },
    {
      heading: "A company and a regional network",
      paras: [
        "According to its About page, Alpine Quantum Technologies GmbH (AQT) was founded in Innsbruck in February 2018 by Blatt, Thomas Monz and Peter Zoller as a University of Innsbruck spin-off. What follows about AQT’s products is the company’s own claim, not checked by us. AQT says it is developing what it calls the first general-purpose quantum computer based on trapped ions, sold for on-site installation or cloud access in 19-inch racks. It names systems including PINE Q1, IBEX Q1, a PINE SET-UP it says handles up to 50 qubits, and a LYNX series announced in May 2026, and reports quantum volumes of 128 for PINE Q1 and 32,768 for LYNX. Quantum volume is a benchmark combining qubit count and gate quality, not a qubit count.",
        "Blatt’s CV lists him as scientific director of Munich Quantum Valley from 2021. A University of Innsbruck article of 12 August 2025 calls him a co-founder of that Bavarian network, part of its scientific management from 2021 to 2023 and now on its scientific advisory board. It reports that he received the PRO MERITIS SCIENTIAE ET LITTERARUM prize from the Bavarian science minister Markus Blume, who credited him with helping make Munich a quantum-science hub.",
      ],
    },
    {
      heading: "Limits of the work and where the field stands",
      paras: [
        "The experiments here use 2 to 16 ions in one trap. A single string gets harder to control as it grows: motional modes crowd together, and, as the 2011 paper showed, correlated noise hits large entangled states hardest. Hundreds or thousands of qubits will need other architectures, such as linked traps, which the papers opened for this profile do not show at scale.",
        "The 2022 logical gates are a proof of principle, with logical errors near 10 per cent, above the 0.7 per cent physical error the same group reached in 2008. Discarding flagged runs works for state preparation but is not real-time correction during a long computation. The factoring and simulation results were small enough to check on paper, which was their purpose: testing that the building blocks behave as models predict.",
        "What the work established is a sequence of reference points: a Cirac–Zoller gate with a closed error budget in 2003, deterministic teleportation between ions in 2004, certified multi-ion entanglement from 2005, a gate near the fault-tolerance band in 2008, measured N² correlated decoherence in 2011 and a universal fault-tolerant logical gate set in 2022. The open questions for trapped ions, scaling beyond one string and suppressing correlated errors, are the ones these papers made precise.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "First Cirac–Zoller controlled-NOT gate",
      year: "2003",
      description:
        "With F. Schmidt-Kaler and colleagues, Blatt’s group ran the CNOT gate proposed by Cirac and Zoller on two calcium ions, using their shared vibration as a data bus. Correct outputs appeared 71 to 77 per cent of the time, and the paper’s error budget, led by laser frequency noise at about 10 per cent, showed what to fix next.",
    },
    {
      title: "Deterministic teleportation between trapped ions",
      year: "2004",
      description:
        "Using three calcium ions, the group teleported quantum states between ions with a mean fidelity of 75 per cent, above the 66.7 per cent possible without entanglement. The Bell measurement worked on every run and the correction was applied automatically in under 2 milliseconds. A NIST beryllium-ion version appeared in the same issue of Nature.",
    },
    {
      title: "Entanglement of eight and then fourteen ions",
      year: "2005–2011",
      description:
        "The group certified W states of up to eight ions by full tomography in 2005, then made GHZ states of up to fourteen in 2011, with fidelity falling from 98.6 to 50.8 per cent. The 2011 work showed decay growing as the square of the number of qubits, explained by correlated phase noise.",
    },
    {
      title: "A 99.3 per cent two-qubit gate",
      year: "2008",
      description:
        "With J. Benhelm, G. Kirchmair and C. F. Roos, Blatt reported a Mølmer–Sørensen-type entangling gate on two calcium ions with 99.3 ± 0.1 per cent fidelity, tested over up to 21 chained gates, an error rate inside the 10⁻⁴ to 10⁻² band the paper quotes as needed for fault tolerance.",
    },
    {
      title: "Scalable Shor algorithm",
      year: "2016",
      description:
        "With Thomas Monz, Isaac Chuang and colleagues, the group factored 15 using a version of Shor’s algorithm following Kitaev’s proposal, with seven qubits plus four cache qubits and general modular multipliers rather than a circuit tuned to the known answer. Success probabilities exceeded 90 per cent.",
    },
    {
      title: "Fault-tolerant universal gates on logical qubits",
      year: "2022",
      description:
        "On a 16-ion processor the team encoded two logical qubits in the seven-qubit colour code with flag qubits, ran a logical CNOT, and applied a logical T gate by teleporting a fault-tolerant magic state. Fault-tolerant preparation cut logical-zero error from 9.0 to 1.2 per cent.",
    },
  ],
  honors: [
    { year: "2006", name: "Schrödinger Prize, Austrian Academy of Sciences" },
    { year: "2008", name: "ERC Advanced Investigator Grant" },
    { year: "2009", name: "Carl Zeiss Research Award (with Ignacio Cirac)" },
    { year: "2012", name: "Stern-Gerlach Medal, German Physical Society" },
    { year: "2013", name: "Humboldt Research Award" },
    { year: "2015", name: "John Stewart Bell Prize" },
    { year: "2016", name: "International Quantum Communication Award" },
    { year: "2018", name: "Micius Quantum Prize (announced 2019; his CV gives both years)" },
    { year: "2019", name: "Foreign member, US National Academy of Sciences" },
    { year: "2020", name: "Honorary doctorate, Universidad Complutense Madrid" },
    { year: "2022", name: "Gutenberg Research Award, Johannes Gutenberg University Mainz" },
    { year: "2023", name: "Herbert Walther Prize (German Physical Society and Optica); member of the Leopoldina" },
    { year: "2025", name: "PRO MERITIS SCIENTIAE ET LITTERARUM, Bavarian State Ministry of Science and the Arts" },
  ],
  publications: [
    {
      title: "Realization of the Cirac–Zoller controlled-NOT quantum gate",
      year: "2003",
      venue: "Nature 422, 408–411",
      url: "https://www.quantumoptics.at/publications/papers/nature03_fsk.pdf",
    },
    {
      title: "Deterministic quantum teleportation with atoms",
      year: "2004",
      venue: "Nature 429, 734–736",
      url: "https://quantumoptics.at/publications/papers/nature04_riebe.pdf",
    },
    {
      title: "Scalable multiparticle entanglement of trapped ions",
      year: "2005",
      venue: "Nature (doi 10.1038/nature04279)",
      url: "https://arxiv.org/abs/quant-ph/0603217",
    },
    {
      title: "Towards fault-tolerant quantum computing with trapped ions",
      year: "2008",
      venue: "Nature Physics (doi 10.1038/nphys961)",
      url: "https://arxiv.org/abs/0803.2798",
    },
    {
      title: "14-qubit entanglement: creation and coherence",
      year: "2011",
      venue: "Physical Review Letters 106, 130506",
      url: "https://arxiv.org/pdf/1009.6126",
    },
    {
      title: "Universal digital quantum simulation with trapped ions",
      year: "2011",
      venue: "Science (doi 10.1126/science.1208001)",
      url: "https://arxiv.org/abs/1109.1512",
    },
    {
      title: "Realization of a scalable Shor algorithm",
      year: "2016",
      venue: "Science (doi 10.1126/science.aad9480)",
      url: "https://arxiv.org/abs/1507.08852",
    },
    {
      title: "Demonstration of fault-tolerant universal quantum gate operations",
      year: "2022",
      venue: "Nature (doi 10.1038/s41586-022-04721-1)",
      url: "https://arxiv.org/pdf/2111.12654",
    },
  ],
  legacy: [
    "Blatt’s group is a clear case of a theory proposal taken through to hardware in the same city: Cirac and Zoller proposed the ion-trap quantum computer at Innsbruck in 1995, the year Blatt arrived, and his group ran their CNOT gate in 2003.",
    "The group’s papers close their error budgets. The 2003 paper listed six error sources adding up to the observed infidelity, and the 2011 paper tied the decay of large entangled states to a specific model of correlated noise. That turned each experiment into a measurement of what limits ion-trap hardware.",
    "One number tells much of the story: two-qubit gate fidelity rose from about 80 per cent in 2003 to 99.3 per cent in 2008, and by 2022 the group ran fault-tolerant operations on logical qubits encoded in sixteen ions. Each step was a precondition for the next.",
    "Blatt also built institutions around the science: the IQOQI of the Austrian Academy of Sciences from 2003, the spin-off AQT in 2018 and the Munich Quantum Valley network from 2021, linking basic physics to engineering and industry.",
  ],
  misconceptions: [
    {
      myth: "Blatt proposed the trapped-ion quantum computer.",
      fact: "The proposal came from the theorists Ignacio Cirac and Peter Zoller in Physical Review Letters in 1995. Blatt is the experimentalist whose group first carried out their CNOT gate, with two calcium ions, in 2003.",
    },
    {
      myth: "The 2016 Shor experiment showed that ion-trap computers can break encryption.",
      fact: "It factored 15 with seven qubits plus four cache qubits. Its contribution was a scalable structure that did not rely on knowing the answer; numbers used in real cryptography are vastly larger and would need large error-corrected machines.",
    },
    {
      myth: "The 2022 logical qubits were already better than physical qubits.",
      fact: "The paper shows fault-tolerant circuits beating non-fault-tolerant ones on the same hardware. Its logical CNOT still had about 11 per cent infidelity and its logical T gate about 10 per cent, worse than the best physical two-qubit gates.",
    },
  ],
  faq: [
    {
      q: "Who is Rainer Blatt?",
      a: "Rainer Blatt is an experimental physicist, born in 1952 in Idar-Oberstein, Germany, who has worked at the University of Innsbruck since 1995 and was scientific director of the Austrian Academy of Sciences’ IQOQI from 2003. His group uses laser-controlled calcium ions in electric traps as qubits and is known for a series of first demonstrations, from the Cirac–Zoller CNOT gate in 2003 to fault-tolerant gates on logical qubits in 2022.",
    },
    {
      q: "What nationality is Rainer Blatt?",
      a: "His CV, published on his group’s website, lists both German and Austrian citizenship. He was born in Idar-Oberstein, studied and took his doctorate at Mainz, worked in Berlin, Hamburg and Göttingen, spent time at JILA in Boulder, and has been a professor at the University of Innsbruck in Austria since 1995.",
    },
    {
      q: "What did the 2003 Innsbruck CNOT experiment do?",
      a: "It ran the controlled-NOT gate from Cirac and Zoller’s 1995 proposal on two ⁴⁰Ca⁺ ions. A laser pulse copied the control ion’s state into the pair’s shared vibration, pulses on the target flipped it only if the vibration was excited, and a final pulse restored the motion. Correct outputs appeared 71 to 77 per cent of the time, and the paper traced the remaining error to specific laser imperfections.",
    },
    {
      q: "Why use calcium ions?",
      a: "In ⁴⁰Ca⁺ the qubit is stored in the ground state and a metastable D₅/₂ state that lives just under a second, long compared with a gate. A 729 nm laser drives the qubit, and a 397 nm laser makes ground-state ions glow while D₅/₂ ions stay dark, giving single-shot readout of each ion with about 98 per cent efficiency in the 2003 setup.",
    },
    {
      q: "What is superdecoherence?",
      a: "It is the name the University of Innsbruck’s news page gave to an effect in the 2011 fourteen-qubit paper. When the same random phase noise acts on every ion, a GHZ state of N ions accumulates phase N times faster than one ion and its decay rate grows as N²; the measured exponent was 2.0 ± 0.1. Correlated noise therefore hurts large entangled states far more than independent noise.",
    },
    {
      q: "Why did the 2008 gate matter?",
      a: "The 2008 Nature Physics paper reported a Mølmer–Sørensen-type entangling gate on two calcium ions with 99.3 per cent fidelity, an error of 0.7 per cent. That put a trapped-ion gate inside the 10⁻⁴ to 10⁻² band the authors quoted as commonly believed necessary for fault-tolerant computing, which they said no earlier experiment had reached.",
    },
    {
      q: "What was shown in the 2022 fault-tolerance paper?",
      a: "On a 16-ion processor, two logical qubits were each encoded in seven physical qubits with the colour code, plus flag qubits to catch dangerous faults. The team ran a logical CNOT and a logical T gate, the latter by teleporting a fault-tolerantly prepared magic state, together forming a universal gate set. Fault-tolerant preparation cut the logical-zero error from 9.0 to 1.2 per cent.",
    },
    {
      q: "Which major honours has Rainer Blatt received?",
      a: "His CV lists, among others, the Schrödinger Prize of the Austrian Academy of Sciences (2006), the Stern-Gerlach Medal of the German Physical Society (2012), the John Stewart Bell Prize (2015), the Micius Quantum Prize (2018, announced 2019), foreign membership of the US National Academy of Sciences (2019) and the Herbert Walther Prize (2023). In 2025 he received the Bavarian PRO MERITIS SCIENTIAE ET LITTERARUM prize.",
    },
  ],
  related: [
    { label: "Trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
    { label: "Paul trap", href: "/dictionary/paul-trap" },
    { label: "Sideband cooling", href: "/dictionary/sideband-cooling" },
    { label: "Mølmer–Sørensen gate", href: "/dictionary/molmer-sorensen-gate" },
    { label: "CNOT gate", href: "/dictionary/cnot-gate" },
    { label: "GHZ state", href: "/dictionary/ghz-state" },
    { label: "W state", href: "/dictionary/w-state" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Colour code", href: "/dictionary/color-code" },
    { label: "Shor’s algorithm", href: "/algorithms/shors-algorithm" },
  ],
  relatedPeople: ["peter-zoller", "ignacio-cirac", "david-wineland", "christopher-monroe", "isaac-chuang"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Rainer Blatt, curriculum vitae (2023, English), Quantum Optics and Spectroscopy group, Innsbruck",
      url: "https://www.quantumoptics.at/images/people/rainer.blatt/rb_cv_2023_english.pdf",
      note: "Birth date and place, German and Austrian citizenship, schooling, Mainz Diploma and doctorate, positions from 1981 to 2021 with hosts, academy and society memberships, and honours with years.",
    },
    {
      title: "University of Innsbruck newsroom: Award for quantum pioneer (12 August 2025)",
      url: "https://www.uibk.ac.at/en/newsroom/2025/award-for-quantum-pioneer",
      note: "The 2025 PRO MERITIS SCIENTIAE ET LITTERARUM prize and who presented it, and his role as co-founder of Munich Quantum Valley and in its scientific management 2021–2023.",
    },
    {
      title: "University of Innsbruck, Quantum Optics: Realization of the Cirac–Zoller controlled-NOT quantum gate (news page)",
      url: "https://www.uibk.ac.at/en/exphys/research/quantumoptics/news/realization-of-the-cirac-zoller-controlled-not-quantum-gate/",
      note: "Statement that the 1995 scheme came from Innsbruck theorists Cirac and Zoller, and the author list and Nature reference of the 2003 gate paper.",
    },
    {
      title: "Schmidt-Kaler et al., Realization of the Cirac–Zoller controlled-NOT quantum gate, Nature 422 (2003), group PDF",
      url: "https://www.quantumoptics.at/publications/papers/nature03_fsk.pdf",
      note: "Ion species and qubit levels, bus-mode frequency, cooling times, addressing suppression, pulse sequence and timings, detection efficiency, truth table, Bell-state fidelity, error budget and publication dates.",
    },
    {
      title: "Riebe et al., Deterministic quantum teleportation with atoms, Nature 429 (2004), group PDF with the companion NIST paper",
      url: "https://quantumoptics.at/publications/papers/nature04_riebe.pdf",
      note: "Three-ion protocol, Bell measurement by phase gate and fluorescence, four test states, mean fidelity 75 per cent, 2/3 classical limit, under 2 ms, and NIST’s 78 per cent with beryllium ions.",
    },
    {
      title: "arXiv quant-ph/0603217: Scalable multi-particle entanglement of trapped ions",
      url: "https://arxiv.org/abs/quant-ph/0603217",
      note: "Abstract: deterministic W states of four to eight ions, full state tomography, proof of genuine entanglement, author list and DOI.",
    },
    {
      title: "arXiv 0803.2798: Towards fault-tolerant quantum computing with trapped ions",
      url: "https://arxiv.org/abs/0803.2798",
      note: "Abstract: Mølmer–Sørensen-type gate fidelity 99.3(1) per cent on two calcium ions, chains of up to 21 gates, and the quoted 10⁻⁴ to 10⁻² threshold range.",
    },
    {
      title: "arXiv 1009.6126: 14-qubit entanglement: creation and coherence (full text)",
      url: "https://arxiv.org/pdf/1009.6126",
      note: "GHZ fidelities for 2 to 14 qubits, correlated-noise model with N² decay, measured exponent 2.0(1), coherence times of 8, 95 and 324 ms, and the DOI to Physical Review Letters 106, 130506.",
    },
    {
      title: "University of Innsbruck, Quantum Optics: Calculations with 14 quantum bits (news page)",
      url: "https://www.uibk.ac.at/en/exphys/research/quantumoptics/news/calculations-with-14-quantum-bits/",
      note: "The group’s record for entangled qubits held since 2005, eight particles described as a quantum byte, and the name superdecoherence for the N² decay.",
    },
    {
      title: "arXiv 1109.1512: Universal digital quantum simulation with trapped ions",
      url: "https://arxiv.org/abs/1109.1512",
      note: "Abstract: up to six ion qubits, up to 100 gates, simulated spin-model dynamics including non-native interactions, quality bounds, author list and Science DOI.",
    },
    {
      title: "arXiv 1507.08852: Realization of a scalable Shor algorithm",
      url: "https://arxiv.org/abs/1507.08852",
      note: "Abstract: factoring 15 following Kitaev’s proposal, seven qubits plus four cache qubits, modular multipliers, success probabilities above 90 per cent, authors and Science DOI.",
    },
    {
      title: "arXiv 2111.12654: Demonstration of fault-tolerant universal quantum gate operations (full text)",
      url: "https://arxiv.org/pdf/2111.12654",
      note: "16-ion ⁴⁰Ca⁺ processor, seven-qubit colour code with flag qubits, logical CNOT and T gate via magic-state teleportation, and the logical infidelities and acceptance rates in the table.",
    },
    {
      title: "Alpine Quantum Technologies: Who we are (company page)",
      url: "https://www.aqt.eu/about/",
      note: "The company’s own account of its February 2018 founding by Blatt, Monz and Zoller, its products and its claimed qubit and quantum-volume figures, reported here as claims.",
    },
  ],
};
