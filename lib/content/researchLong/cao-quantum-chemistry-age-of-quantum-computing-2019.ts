import type { ResearchLong } from "../researchTypes";

export const caoQuantumChemistryAgeOfQuantumComputing2019Long: ResearchLong = {
  background: [
    "By late 2018 quantum chemistry on quantum computers had two literatures that rarely read each other. Chemists knew coupled cluster, density functional theory and the limits of each, but not phase estimation or the language of complexity classes. Quantum computing researchers knew Trotter formulas and qubit mappings, but often treated a molecule as a list of Pauli strings with no feel for which molecules are actually hard. The review by Cao and twelve co-authors, submitted to arXiv on 24 December 2018 and published in Chemical Reviews in October 2019, was written to sit between the two groups. Its introduction says plainly that it is meant for both audiences.",
    "The timing mattered. Variational methods had moved from proposal to small experiments: the variational quantum eigensolver (VQE), introduced by Peruzzo and colleagues in 2014, had been run by several experimental groups, whose papers the review’s introduction cites. At the same time, fault-tolerant resource estimates, such as Reiher and colleagues’ 2017 study of the nitrogenase cofactor, pointed to error-corrected machines far beyond anything built. The review adopts the label NISQ (noisy intermediate-scale quantum) for the devices in between, and a reader needed a map of which methods belonged to which kind of machine.",
    "Most of the authors were at Harvard in Alán Aspuru-Guzik’s group or at Zapata Computing, where he and several co-authors also held affiliations, and several had written the original papers the review discusses, including Aspuru-Guzik’s 2005 phase-estimation proposal for molecular energies and Huh and colleagues’ 2014 proposal to compute vibronic spectra with boson sampling (Peropadre was an author of both the boson-sampling paper and the review). That gives the review authority, and it also means the authors are surveying a field in which their own work is prominent. Readers should keep both facts in mind.",
    "Underneath the survey sat two questions: is there a reason, beyond the exponential size of a wavefunction, to think chemistry is hard classically but easy quantumly, and if so for statics (energies) or dynamics (time evolution), on which kind of machine? The review’s answers are more careful than its title suggests.",
  ],
  whatTheyDid: [
    "The review is organised as six chapters and three appendices. In the arXiv version, version 2 of 28 December 2018, the text before the reference list runs to 152 pages, and each chapter ends with a glossary of its terms, a design choice aimed at readers crossing from the other field. Chapter 2 sets out the electronic structure problem, the Born–Oppenheimer approximation and the main classical methods for statics and for dynamics, each with its known failure modes. Chapter 3 is a short course in complexity theory applied to chemistry. Chapter 4 covers algorithms for fault-tolerant machines, chapter 5 covers algorithms for noisy devices, and chapter 6 is a summary and outlook. The appendices cover basis sets, the Jordan–Wigner and Bravyi–Kitaev mappings, and a worked H₂ example from molecule to VQE circuit.",
    "On classical methods the review is specific. It notes that Hartree–Fock neglects correlation entirely; that density functionals behave unpredictably for strong correlation, dispersion and bond breaking; that coupled cluster with single and double excitations breaks down for molecules pulled apart; that diffusion and auxiliary-field quantum Monte Carlo suffer a sign problem; and that the density matrix renormalisation group (DMRG) handles active spaces of about 50 molecular orbitals, or about a hundred for linear or nearly linear molecules. For dynamics it covers classical molecular dynamics, path-integral methods, tensor-network propagation and the multiconfiguration time-dependent Hartree method (MCTDH), each with its limit.",
    "The complexity chapter defines P, NP, BQP and QMA and then places chemistry problems in them. Its Table 2 groups the results in three columns. In BQP, the class of problems a quantum computer solves efficiently: simulating time evolution, and evaluating the time-dependent Kohn–Sham potential. NP-complete: the three-dimensional Ising model and Hartree–Fock, both for general systems and for translationally invariant ones. QMA-complete, the quantum analogue of NP: N-representability of two-electron reduced density matrices, the universal functional of density functional theory, and the ground state of the Bose–Hubbard model. A further section treats molecular vibronic spectra, the vibrational fine structure of electronic absorption bands, and shows that in the harmonic model their amplitudes are matrix permanents, a #P-hard quantity.",
    "Chapter 4 reviews Hamiltonian simulation from Lloyd’s 1996 Trotter construction, which needs of order ℓτ²/ε gates for ℓ local terms, normalised time τ = ‖H‖t and error ε, through the 2014 methods of Berry and colleagues with exponentially better dependence on precision, to Low and Chuang’s quantum signal processing and qubitization and the interaction-picture method of Low and Wiebe. It then covers phase estimation, state preparation and measurement for chemistry Hamiltonians. Chapter 5, the longest at 53 pages, covers VQE ansätze, energy estimation, optimisers, experiments, excited states and properties, then variational real-time and imaginary-time simulation, and finally two non-gate approaches: adiabatic computation and linear optics.",
  ],
  results: [
    "As a review, the paper reports no new measurements; its results are its judgements. The first is that worst-case hardness does not settle practical difficulty. The authors state that Hartree–Fock is NP-complete and yet self-consistent field iterations routinely converge, and that constrained optimisation of two-electron density matrices is QMA-complete in general yet often useful. The text’s point is that the hardest instances are hard, and nobody knows how many real molecules look like them.",
    "The second judgement concerns where quantum computers have a structural edge. For dynamics, the review argues that a quantum register follows e^(−iHt) at a cost polynomial in the number of qubits, while exact classical propagation needs time of order 2ⁿ, and that quantum simulation avoids the dynamical sign problem that troubles real-time Monte Carlo. For statics it is more guarded: phase estimation needs a starting state with reasonable overlap with the target eigenstate, and its circuits are too deep for noisy devices, which is why the variational track exists at all.",
    "The third judgement concerns vibronic spectra. Using the Duschinsky relation between the normal coordinates of two electronic states and the Doktorov operator that represents it on bosonic modes, the review shows that a Franck–Condon profile can be written in terms of permanents. The best known exact algorithm for an n × n permanent, Ryser’s, needs at least of order n·2ⁿ operations, against n³ for a determinant. Some Franck–Condon problems reduce to boson sampling, so a linear-optics device could in principle sample them. The authors then add the key caveat: hardness proofs for boson sampling assume Haar-random or Gaussian-random unitaries, and chemical problems are not random draws from those sets, so it remains unclear whether chemically relevant instances are hard.",
    "The fourth judgement is a scale estimate. The review gives 10,000 physical qubits per logical qubit as a rough, conservative ratio for reliable computation, depending on the hardware, noise and code, and states that only proof-of-principle demonstrations of the fault-tolerant algorithms had been run. Its introduction expresses confidence that quantum computers can help computations that need an explicit representation of the wavefunction, and a hope that such methods might one day be as routine as density functional theory.",
  ],
  limitations: [
    "A review is a snapshot, and this one was frozen at the end of 2018. Every experiment it describes used a handful of qubits without error correction, and every fault-tolerant cost it cites predates later factorised estimates, such as the tensor-hypercontraction costing that Goings and colleagues used in 2022. Its resource figures should be read as history, not as current estimates.",
    "Its central claims about advantage are qualitative. Saying that quantum time evolution is polynomial while exact classical propagation is exponential compares a quantum algorithm with the worst classical method, not the best; classical approximate dynamics (tensor networks, MCTDH and its multilayer variants) are much cheaper than exact propagation for many molecules. The review lists the limits of those methods but does not quantify a crossover for any named molecule.",
    "The vibronic section rests on a mapping whose quantum advantage the review itself calls unclear. Later work showed that the doubt was well placed: in 2023 Oh and colleagues gave classical algorithms that compute the Gaussian boson sampling version of the vibronic problem exactly and the Fock-state version to sampling accuracy. The review’s caution survives; the hope that this would be an early application does not, at least in that form.",
    "Coverage is uneven. Chapter 5 on variational methods is about five times longer than chapter 3 on complexity, and digital encodings of vibrational modes, how to store an anharmonic vibration in qubits, are barely discussed; that problem was taken up in 2019 and 2020 by McArdle and colleagues and by Sawaya and colleagues. Because several authors wrote the papers being surveyed, the selection leans towards their own lines of work.",
    "This page’s detailed account rests on the parts of the full text that were read for it: chapters 1 to 3 and the start of chapter 4, with the table of contents for the rest. Statements here about chapters 5 and 6 are limited to their titles, order and page ranges.",
  ],
  legacy: [
    "The review became one of the standard starting points for chemists entering the field, alongside McArdle and colleagues’ review of the same period, which has its own summary on this site. Of the two, Cao and colleagues’ is the one more explicitly written as a bridge, with its glossaries, its worked H₂ appendix and its separate chapter on complexity.",
    "Its cautions have aged better than its optimism. Lee and colleagues argued in Nature Communications in 2023 that evidence for exponential quantum advantage in ground-state energy estimation has not been found across chemical space, and that it is prudent not to assume such speedups in general. That presses on the same weak point as the review’s own caveat that phase estimation needs a starting state with good overlap. On vibronics, the classical algorithms of Oh and colleagues answered the review’s open question for the boson-sampling formulation.",
    "The dynamics thread grew, through small photonic and trapped-ion simulations of vibrational motion and conical intersections in 2018 to 2023, and the 30-author perspective led by Alexeev in 2025 named real-time dynamics as a promising target for early machines with 25 to 100 logical qubits.",
    "Fault-tolerant estimates became concrete. Goings and colleagues estimated in 2022 that a 58-orbital active space of the cytochrome P450 compound I would need about 4.6 million physical qubits and 73 hours at a 0.1% error rate, with 2,158 logical qubits; that works out to about 2,100 physical qubits per logical qubit including magic-state factories (computed for this page), well under the review’s conservative 10,000-to-1.",
  ],
  keyNumbers: [
    { label: "Authors", value: "13, from Harvard, Zapata Computing, Toronto, Macquarie, Waterloo, MIT, Intel Labs and the J. Heyrovský Institute (arXiv abstract page and full text)" },
    { label: "Length of arXiv version 2", value: "152 pages before the reference list; 6 chapters and 3 appendices (table of contents)" },
    { label: "Longest chapter", value: "Chapter 5, noisy-device algorithms: pages 74–126, 53 pages, of which VQE takes 41 (table of contents; spans computed for this page)" },
    { label: "Physical-to-logical qubit ratio", value: "10,000 to 1, a rough, conservative estimate (review, chapter 4)" },
    { label: "DMRG active-space reach", value: "About 50 molecular orbitals; about 100 for linear or quasi-linear molecules (review, chapter 2)" },
    { label: "Vibrational modes of an N-atom molecule", value: "M = 3N − 6 (review, section 3.3); 3 for water, 30 for N-methylacetamide (computed for this page)" },
    { label: "Cost of an n × n permanent (Ryser)", value: "At least of order n·2ⁿ, against n³ for a determinant (review); for n = 20 about 2.1 × 10⁷ against 8,000 (computed for this page)" },
    { label: "Qubits for one mode with 8 levels", value: "8 in a unary encoding, 3 in binary or Gray code (computed for this page)" },
    { label: "Later fault-tolerant estimate", value: "About 4.6 million physical qubits, 73 hours, 2,158 logical qubits for a 58-orbital P450 active space at 0.1% error (Goings and colleagues, 2022)" },
  ],
  howToRead: [
    "A chemist new to quantum computing should read chapter 2 quickly (it will be familiar), then chapter 3 slowly, then appendix C, which walks H₂ from molecular integrals through the Jordan–Wigner mapping to a VQE circuit. A quantum computing reader should do the reverse: chapter 2 is the most efficient summary in the literature of why each classical method fails where it does, and its section 2.2.2 on dynamics is the part most later reviews shorten.",
    "Notation to know: second quantisation (creation and annihilation operators a†_p and a_q, and occupation-number states), the Born–Oppenheimer separation, and the classes BQP and QMA, which chapter 3 defines. For the vibronic section, recall that a harmonic mode has ladder operators b and b†, and that the Duschinsky relation q′ = Uq + d links normal coordinates of two electronic states by a rotation and a shift.",
    "The figures and tables that matter are Table 2 (the complexity results in three columns), the Franck–Condon equations in section 3.3 that turn a spectrum into permanents, and the cost formulas in section 4.1.1 that trace Hamiltonian simulation from Lloyd to qubitization. Read chapter 5 as a record of 2018 practice.",
  ],
  faq: [
    {
      q: "Is Quantum Chemistry in the Age of Quantum Computing a research paper or a review?",
      a: "A review. It reports no new experiments or theorems of its own. Its value is in organising earlier results, placing chemistry problems in complexity classes, and separating methods for fault-tolerant machines from methods for noisy ones.",
    },
    {
      q: "Does the review say quantum computers will beat classical computers at chemistry?",
      a: "Not unconditionally. It argues that time evolution is efficient on a quantum computer and that phase estimation can give accurate energies given a good initial state, but it also stresses that worst-case complexity does not predict practical difficulty and that many classical heuristics work well in practice.",
    },
    {
      q: "Why is Hartree–Fock called NP-complete if chemists solve it every day?",
      a: "NP-completeness is a statement about the hardest instances. The review cites the result that finding the Hartree–Fock optimum is NP-complete, even for translationally invariant systems, and notes that self-consistent field iterations usually converge for real molecules anyway.",
    },
    {
      q: "What does the review say about molecular vibrations?",
      a: "Its main treatment is section 3.3 on vibronic spectra. In the harmonic model with Duschinsky mixing, Franck–Condon amplitudes are matrix permanents, and some instances map onto boson sampling with linear optics. The authors say it is unclear whether chemically relevant instances are hard. Digital qubit encodings of anharmonic vibrations came in later papers.",
    },
    {
      q: "Was boson sampling for vibronic spectra later shown to give a quantum advantage?",
      a: "No. In 2023 Oh and colleagues gave classical algorithms that solve the Gaussian boson sampling version of the vibronic problem exactly and the Fock-state version with accuracy comparable to a boson sampler, and concluded these problems are not candidates for quantum advantage.",
    },
    {
      q: "How many qubits does the review say a useful chemistry calculation needs?",
      a: "It gives no single number. It offers 10,000 physical qubits per logical qubit as a rough, conservative overhead. Later estimates were more specific: Goings and colleagues in 2022 put a 58-orbital cytochrome P450 active space at about 4.6 million physical qubits at a 0.1% error rate.",
    },
    {
      q: "How is it different from McArdle and colleagues’ review of 2020?",
      a: "McArdle and colleagues’ review has its own summary on this site. What sets Cao and colleagues apart is that they give a full chapter to computational complexity, treat vibronic spectra and linear optics, discuss classical dynamics methods in detail, and include glossaries and a worked H₂ appendix for readers new to either field.",
    },
  ],
  relatedAlgorithms: ["vqe", "quantum-phase-estimation", "trotter-suzuki-decomposition", "variational-quantum-simulation"],
  relatedHardware: [],
  relatedTerms: ["quantum-chemistry-simulation", "variational-quantum-eigensolver", "quantum-harmonic-oscillator", "qudit", "quantum-phase-estimation"],
  relatedIndustries: ["chemicals", "pharmaceuticals"],
  lessonLinks: [
    { slug: "quantum-chemistry-introduction", title: "Quantum Chemistry on a Quantum Computer: An Introduction with a Worked Toy Model" },
    { slug: "quantum-computing-in-medicine-and-chemistry", title: "Quantum Computing in Medicine and Chemistry" },
    { slug: "the-quantum-harmonic-oscillator", title: "The Quantum Harmonic Oscillator" },
    { slug: "quantum-simulation-deep-dive", title: "Quantum Simulation Deep Dive" },
  ],
  relatedPapers: ["aspuru-guzik-molecular-energies-2005", "reiher-reaction-mechanisms-quantum-computers-2017", "peruzzo-variational-eigensolver-2014", "mcardle-quantum-computational-chemistry-2020", "lee-evidence-exponential-advantage-chemistry-2023"],
};
