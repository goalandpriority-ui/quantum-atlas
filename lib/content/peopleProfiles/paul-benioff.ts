import type { Person } from "../people";

export const person: Person = {
  slug: "paul-benioff",
  name: "Paul Benioff",
  born: "1930",
  died: "2022",
  birthplace: "Pasadena, California, United States",
  nationality: "Not stated in the sources we checked (born in Pasadena, California)",
  field: "Physics of computation: quantum mechanical Hamiltonian models of Turing machines, quantum robots and the foundations of physics and mathematics",
  affiliations: [
    "Argonne National Laboratory (1961–1995; post-retirement research participant from 1995)",
    "CNRS, Marseille (visiting scientist, 1979 and 1982)",
    "Tel Aviv University (visiting professor, 1979)",
  ],
  era: "foundations",
  shortBio:
    "Argonne scientist, trained in botany and nuclear chemistry, whose 1980 paper gave the first quantum mechanical Hamiltonian model of a computer working as a Turing machine.",
  whyTheyMatter:
    "In the late 1970s nobody had shown that a computer could be described, from the bottom up, as a closed quantum system obeying the Schrödinger equation and still carry out a computation. Benioff did that. His 1980 paper in the Journal of Statistical Physics gave a microscopic quantum mechanical Hamiltonian model of computers represented as Turing machines. Later papers extended the models to general discrete processes, removed the record of the computation, built machines on spin lattices that dissipate no energy, and analysed when quantum dynamics can carry a computation along clean paths. Argonne National Laboratory, where he was employed in chemistry and environmental research, says he did this work in his spare time.",
  life: [
    { year: "1930", event: "Born on 1 May in Pasadena, California." },
    { year: "1951", event: "Graduates from the University of California, Berkeley, with an undergraduate degree in botany." },
    { year: "1959", event: "After about two years working in nuclear chemistry, earns a PhD in nuclear chemistry at Berkeley." },
    { year: "1960", event: "Holds a Weizmann Fellowship." },
    { year: "1961", event: "Ford Fellow at the Niels Bohr Institute; joins Argonne National Laboratory, first working in chemistry and environmental sciences." },
    { year: "1979", event: "Visiting scientist at CNRS in Marseille and visiting professor at Tel Aviv University." },
    { year: "1980", event: "“The computer as a physical system” appears in the Journal of Statistical Physics, volume 22, issue 5, pages 563–591." },
    { year: "1981", event: "Publishes Hamiltonian models of general discrete processes in the Journal of Mathematical Physics (1 March); on 6 May a journal receives his paper on processes that erase their own histories." },
    { year: "1982", event: "The history-erasing model appears in the International Journal of Theoretical Physics (April), and “Quantum mechanical models of Turing machines that dissipate no energy” in Physical Review Letters (7 June). Visits CNRS Marseille again." },
    { year: "1995", event: "Retires from Argonne and continues research as a post-retirement participant, later described as an emeritus scientist in the Physics division’s theory group." },
    { year: "1996", event: "Posts a paper on quantum ballistic evolution, giving necessary and sufficient conditions on a step operator; it appears in Physical Review A, volume 54." },
    { year: "1997–1998", event: "Introduces quantum robots: mobile systems carrying quantum computers that measure or change their environment." },
    { year: "2000", event: "Receives the Quantum Communication Award of the International Organization for Quantum Communication, Computing and Measurement, and the Quantum Computing and Communication Prize of Tamagawa University, Japan." },
    { year: "2001–2002", event: "Becomes a Fellow of the American Physical Society (2001) and receives the Special University of Chicago Medal for Distinguished Performance at Argonne (2002)." },
    { year: "2016", event: "Argonne holds a conference in his honour for his quantum computing work." },
    { year: "2022", event: "Dies on 29 March; Argonne publishes its tribute on 11 May." },
  ],
  story: [
    {
      heading: "Pasadena, Berkeley and an unusual route into physics",
      paras: [
        "Paul Benioff was born on 1 May 1930 in Pasadena, California, according to the tribute Argonne National Laboratory published after his death. None of the sources we checked states his nationality, so this profile does not give one. What the record does show is a path into theoretical physics that started a long way from it. He studied at the University of California, Berkeley, and his first degree, completed in 1951, was in botany.",
        "He then spent about two years working in nuclear chemistry before returning to Berkeley, where he completed a PhD in nuclear chemistry in 1959. His Argonne staff page lists two fellowships after the PhD: a Weizmann Fellowship in 1960 and a Ford Fellowship at the Niels Bohr Institute in Copenhagen in 1961.",
        "The list of his selected papers kept on the Argonne site shows what that early work looked like. The first entries are in nuclear science: the cosmic-ray production rate and mean removal time of beryllium-7 in the atmosphere (Physical Review, 1956), nuclear reactions of light elements with 5.7 GeV protons (1960), and a series on simple nuclear reactions, the Pauli exclusion principle in high-energy nucleon scattering and nuclear recoil, the last written with Lucy Wu Person.",
        "The same list then turns in a direction few nuclear chemists followed. A note on information theory in quantum statistical mechanics appears in Physics Letters in 1965. Papers in the Journal of Mathematical Physics follow, on the contact between theory and experiment (1968), on the relationship between mathematical logic and physics (1970 and 1971), on decision procedures in quantum mechanics and on procedures without von Neumann’s projection axiom (both 1972), and on models of Zermelo–Fraenkel set theory as carriers for the mathematics of physics (1976). By the time he wrote about computers, he had spent years asking how logic and physics constrain each other.",
      ],
    },
    {
      heading: "Three decades at Argonne, and research done on his own time",
      paras: [
        "Benioff joined Argonne National Laboratory, near Chicago, in 1961. Argonne’s tribute says he began in chemistry and environmental sciences, not in a physics theory group. The journal pages of his quantum computing papers fit this: the 1982 International Journal of Theoretical Physics paper and the 1982 Physical Review Letters paper both give his address as the Division of Environmental Impact Studies at Argonne.",
        "His published record from these years is broad. Alongside the foundations papers, the selected-papers list includes ab initio quantum chemistry: the minimum energy path of the reaction between a nitrogen atom and an oxygen molecule that produces nitric oxide (1977, with G. Das and Arnold C. Wahl; 1980, with Das) and the vertical electronic spectra of NO2 and its ions (1978).",
        "The most striking detail in Argonne’s tribute is that his quantum computing research was done in his spare time and was not part of his job. Stephen Gray, a senior chemist in Argonne’s Nanoscience and Technology division, is quoted calling him “a very original thinker”, not necessarily wed to whatever was fashionable. Salman Habib, director of Argonne’s Computational Science division, is quoted saying the work required “sharp insight and intellectual courage”.",
        "Two visiting appointments line up with the birth of the computing papers. His staff page lists him as a visiting scientist at CNRS in Marseille in 1979 and 1982, and as a visiting professor at Tel Aviv University in 1979. The 1981 Journal of Mathematical Physics paper lists the Institute for the History and Philosophy of Science at Tel Aviv University alongside Argonne’s Division of Environmental Impact Studies.",
        "He retired in 1995. The staff page describes him from then on as a post-retirement research participant, and the tribute says he continued as an emeritus scientist in the theory group of Argonne’s Physics division, publishing on quantum theory.",
      ],
    },
    {
      heading: "The question: can a computer be a closed quantum system?",
      paras: [
        "To see why the 1980 paper mattered, it helps to know what people thought computers could and could not be. Charles Bennett’s 1982 review of the thermodynamics of computation, in the International Journal of Theoretical Physics, sets out the state of the argument. It cites the older view that a computer must dissipate at least kT ln 2 per elementary act of information processing, where k is Boltzmann’s constant and T the temperature, and argues instead that computation can in principle be done with arbitrarily little dissipation. Following Rolf Landauer, Bennett locates the unavoidable cost in logically irreversible steps such as erasure, and he shows that even measurement can be done reversibly; what costs energy is resetting the measuring apparatus afterwards.",
        "That opened a door. If every step of a computation can be undone, perhaps the machine could run without dissipating energy at all. Benioff’s 1996 paper on ballistic evolution says that the reversible-computation work of Bennett and Landauer was the basis for the early quantum Hamiltonian models of computers as Turing machines. Quantum mechanics is a natural home for the idea, because the time evolution of a closed quantum system is unitary, and unitary evolution is always reversible.",
        "But there was a real doubt to answer. A closed quantum system does nothing of the kind: it just evolves according to the Schrödinger equation. Nobody had shown that such evolution could follow the rigid, step-by-step logic of a computer program. Argonne’s tribute notes that in the 1970s many scientists regarded quantum computers as impossible. The worked example below gives a sense of the energy scale that the Landauer and Bennett analysis set, and that Benioff’s models were designed to get under.",
      ],
      worked: {
        title: "The Landauer cost of erasing one bit at room temperature",
        steps: [
          "Boltzmann’s constant is k = 1.380649 × 10⁻²³ joules per kelvin. Take room temperature as T = 300 K.",
          "Thermal energy: kT = 1.380649 × 10⁻²³ × 300 = 4.14 × 10⁻²¹ J.",
          "The minimum cost is kT ln 2. With ln 2 = 0.693, this is 4.14 × 10⁻²¹ × 0.693 = 2.87 × 10⁻²¹ J, the figure of about 3 × 10⁻²¹ J that Bennett’s review quotes.",
          "Bennett’s review gives RNA polymerase as a natural copying machine that dissipates about 20 kT per nucleotide. That is 20 × 4.14 × 10⁻²¹ = 8.28 × 10⁻²⁰ J per step, or 20 / 0.693 ≈ 29 times the kT ln 2 figure.",
          "At the 30 nucleotides per second Bennett quotes, one polymerase dissipates about 30 × 8.28 × 10⁻²⁰ ≈ 2.5 × 10⁻¹⁸ W.",
          "A machine that loses nothing at all, as Benioff’s 1982 models were designed to do, would sit below all of these numbers. That is only possible if no step erases information, which is why reversibility runs through all his work.",
        ],
      },
    },
    {
      heading: "The 1980 paper: a Hamiltonian model of a Turing machine",
      paras: [
        "Benioff’s first paper on the subject is titled “The computer as a physical system: A microscopic quantum mechanical Hamiltonian model of computers as represented by Turing machines”. Bibliographic records date it 1 May 1980 (volume 22, issue 5, pages 563–591). The publisher’s own page could not be opened for this review, so we do not describe the paper’s abstract in detail.",
        "A Turing machine is the standard mathematical model of a computer. It has a tape divided into cells, each holding a symbol, a head that sits over one cell, and a finite set of internal states. At each step the machine reads the symbol under the head, and according to a fixed table it writes a symbol, moves one cell left or right, and changes its internal state. Any algorithm that a digital computer can run can be written this way.",
        "The keywords attached to the paper in the Santa Fe Institute’s thermodynamics-of-computation bibliography summarise its approach: the computer as a physical system, a Schrödinger equation description of Turing machines, a closed conservative system, microscopic Hamiltonian models of computers, quantum spin lattices and a Coleman model approximation. The aim was to write down an energy operator, a Hamiltonian, whose own dynamics carry a Turing machine through its computation, with no outside agent pushing it from step to step.",
        "Argonne’s tribute describes the four papers Benioff published in the early 1980s as the first recognisable theoretical framework for a quantum computer, and says they showed for the first time that a quantum computer was theoretically possible. His 1981 Journal of Mathematical Physics abstract describes that paper as extending his earlier Hamiltonian models of Turing machines. The table collects the four papers and the dates their journal or bibliographic pages show.",
      ],
      table: {
        caption: "Benioff’s early quantum computation papers, with dates and addresses as shown on the pages we opened",
        head: ["Paper", "Journal", "Dates shown", "Address on paper"],
        rows: [
          ["The computer as a physical system", "J. Stat. Phys. 22(5), 563–591", "Published 1 May 1980", "Not checked (publisher page unavailable)"],
          ["Quantum mechanical Hamiltonian models of discrete processes", "J. Math. Phys. 22, 495–507", "Published 1 Mar 1981", "Tel Aviv University and Argonne"],
          ["… discrete processes that erase their own histories", "Int. J. Theor. Phys. 21(3), 177–201", "Received 6 May 1981; issue Apr 1982", "Argonne, Environmental Impact Studies"],
          ["Quantum mechanical models of Turing machines that dissipate no energy", "Phys. Rev. Lett. 48, 1581", "Received 22 Mar 1982; published 7 Jun 1982", "Argonne, Environmental Impact Studies"],
        ],
      },
    },
    {
      heading: "What a quantum Turing machine is made of",
      paras: [
        "Benioff’s 1998 review in Fortschritte der Physik, posted to arXiv on 28 August 1997, lays out the parts of his models in a form that is easy to follow, and it is the clearest place to see how a Turing machine becomes a quantum system.",
        "The tape is a two-way infinite one-dimensional lattice of small quantum systems, one per cell; when each has two states, they are qubits, and Benioff notes that it is often convenient, though not necessary, to treat them as spin-½ systems. The head is a separate system with a finite set of orthogonal states, labelled 1 to L, and it sits at one lattice site at a time. A basis state of the whole machine records which internal state the head is in, which site it occupies, and the value of every tape qubit. Benioff writes these states as |l, j, s⟩ and calls this the computation basis. He requires that only finitely many tape qubits are non-zero.",
        "The elementary actions are the ones a classical Turing machine performs: move the head one site, change the qubit under the head, or change the head’s internal state. In the quantum version each action is an operator, and they are combined into a single step operator T, built from projectors that check the head state, the head position and the value of the scanned qubit, together with operators that change those three things. Two conditions keep the construction physical: locality, meaning a single step changes only the qubit at the head’s position, and homogeneity, meaning all lattice sites are equivalent.",
      ],
    },
    {
      heading: "From discrete steps to continuous time",
      paras: [
        "A Turing machine works in discrete steps, but the Schrödinger equation runs in continuous time. Benioff’s 1981 paper in the Journal of Mathematical Physics, “Quantum mechanical Hamiltonian models of discrete processes”, faces that gap directly and widens the scope from Turing machines to any discrete process T acting on a countably infinite set.",
        "The difficulty is that most processes of interest are not reversible as they stand. A rule that maps both 0 and 1 to 0 loses information, so it cannot be represented by a unitary operator. The abstract describes the approach. For each process, a model quantum system is defined with a step operator U_T that in general is not unitary. The model is then extended into a continuous-time Hamiltonian system on a larger space, with the condition that the interactions be local. Successive steps are switched on by scattering phase shifts from successive scatterers.",
        "The paper compares this construction with the mathematically smallest way of embedding a non-unitary operator inside a unitary one, the minimal unitary dilation. Benioff’s model uses more space than the minimal dilation, but the minimal dilation does not satisfy locality, so it would not correspond to a machine built from parts that only touch their neighbours.",
        "This trade-off between economy and locality recurs in his later work. Physical interactions are local, and a construction that needs one part of a machine to act at once on a distant part is a mathematical convenience, not a design.",
      ],
    },
    {
      heading: "Erasing the history: forward, copy, reverse",
      paras: [
        "Making each step reversible has a side effect. If the machine keeps enough information to undo every step, that information accumulates as a record of the whole computation. Benioff’s paper received on 6 May 1981 and published in the International Journal of Theoretical Physics in April 1982 addresses this. Its title describes the goal: Hamiltonian models of discrete processes that erase their own histories.",
        "The abstract describes three phases. In the forward phase, the map T is applied over and over and a history of the iterations is built up. If T reaches a fixed point, meaning the computation has finished, a copy phase begins, in which the result is copied into a separate system. Then an erase phase removes the history by undoing the iterations of T and restores the starting state, except for the copy system, which keeps the answer. A ballast system is used to stop the evolution at the desired state. Applied to Turing machines, the evolving system is split into the internal machine, the computation tape and the computation head, and the copy phase is made to correspond to a copying Turing machine.",
        "This compute, copy and uncompute pattern matches the logic of Bennett’s reversible classical computers: if the record is removed by running the computation backwards, nothing is erased in the thermodynamic sense, because the information flows back into the machine’s restored initial state. Benioff showed how the pattern could be written into a quantum Hamiltonian.",
        "The same pattern is now routine in quantum algorithms. When a circuit computes a function into ancilla qubits that are later needed in a clean state, it uncomputes them by applying the inverse operations, because leftover garbage entangled with the result would spoil interference. David Deutsch’s 1985 paper on the universal quantum computer cites this very article as Benioff’s model.",
      ],
    },
    {
      heading: "Turing machines that dissipate no energy",
      paras: [
        "The fourth paper is the shortest and the most often cited in later histories. “Quantum mechanical models of Turing machines that dissipate no energy” was received by Physical Review Letters on 22 March 1982 and published on 7 June 1982 in volume 48, starting on page 1581.",
        "The abstract makes two claims. First, the models are built on a finite lattice of spin-½ systems, so every part of the machine is made from the simplest quantum two-state systems. Second, the models do not dissipate any energy, and they operate near the limit set by the time-energy uncertainty principle.",
        "The second claim ties computation to a basic quantum constraint. A system whose energy is known with spread ΔE cannot change into a clearly distinguishable state faster than a time of order ħ/ΔE, where ħ is the reduced Planck constant. Since each step must produce a distinguishable state, this sets a speed limit for a computer with a given energy spread. The worked example uses the common textbook form ΔE Δt ≥ ħ/2 as an order-of-magnitude guide, not the exact relation in Benioff’s paper.",
        "The paper does not claim that a real device could be built this way in 1982, nor does it use quantum effects to compute anything a classical machine could not. Its point is a statement of principle: computing does not in itself require dissipating energy, even when the computer is treated as a quantum system down to its last spin.",
      ],
      worked: {
        title: "A quantum speed limit for one computational step",
        steps: [
          "The reduced Planck constant is ħ = 6.582 × 10⁻¹⁶ eV·s (electronvolt seconds).",
          "Suppose the machine’s energy spread is ΔE = 1 meV = 1 × 10⁻³ eV.",
          "Using Δt ≥ ħ / (2ΔE): Δt ≥ 6.582 × 10⁻¹⁶ / (2 × 10⁻³) = 3.29 × 10⁻¹³ s, about a third of a picosecond.",
          "So no step can be completed in a distinguishable way in less than roughly 0.33 ps, which caps the rate at about 1 / (3.29 × 10⁻¹³) ≈ 3 × 10¹² steps per second.",
          "Ten times more energy spread (10 meV) allows steps ten times faster. Speed costs energy uncertainty, not dissipated energy: in such a model the energy is spread but never lost.",
        ],
      },
    },
    {
      heading: "Bennett’s and Deutsch’s objections",
      paras: [
        "Charles Bennett, in his 1982 review, sorts reversible computers into two kinds. In ballistic computers idealised parts follow a trajectory that mirrors the computation, in principle with no dissipation; in Brownian computers thermal noise turns the trajectory into a random walk, given a slight forward drift by a weak driving force. Classical ballistic machines are very sensitive to small errors, which grow at each collision. Quantum effects, Bennett writes, add a new source of instability in the form of wave-packet spreading. He says Benioff’s work shows how spreading can be prevented by a periodically varying Hamiltonian, but “not apparently by any reasonably simple time-independent Hamiltonian”.",
        "David Deutsch’s 1985 paper in the Proceedings of the Royal Society, which defined the universal quantum computer, cites Benioff’s 1982 International Journal of Theoretical Physics model directly. Deutsch accepts that it is constructed within quantum kinematics and dynamics, but argues that it is still effectively classical: at the end of each elementary computational step, no characteristically quantum property of the model, which he lists as interference, non-separability or indeterminism, can be detected, and “its computations can be perfectly simulated by a Turing machine”. In a second passage he notes that Benioff’s machines are equivalent to Bennett’s but use quantum dynamics.",
        "These objections are fair, and they do not cancel what Benioff achieved. His goal was to show that a computer could exist as a quantum system at all, without losing its ability to compute and without dissipating energy. Deutsch asked whether a quantum computer could do what no classical one could.",
        "Benioff himself returned to both points. His 1996 paper analyses exactly when a time-independent Hamiltonian can carry a computation ballistically, and his 1998 review argues that his later step-operator models include fully quantum processes in Deutsch’s sense.",
      ],
    },
    {
      heading: "Feynman’s prescription and quantum ballistic evolution",
      paras: [
        "Richard Feynman proposed a compact way to turn a step operator into a Hamiltonian, and Benioff’s later papers adopt it. His 1998 review writes it as H = K(2 − T − T†), where T is the step operator, T† its adjoint (the step run backwards) and K a constant setting the energy scale, and calls it the method used by Benioff throughout most of that paper. T does not need to be unitary; only the time evolution generated by H, the operator e^(−iHt), must be.",
        "If the head just moves freely, T is a shift by one site, and H becomes a discretised kinetic energy: the computation behaves like a particle hopping along a one-dimensional chain whose sites are the successive states of the computation. The review gives the energies of this free motion as E = 2K(1 − cos k) for plane waves. A wave moving to the right along the chain is a computation running forwards; a wave moving left is the computation being undone.",
        "Benioff’s paper posted to arXiv on 15 May 1996 and published in Physical Review A, volume 54, asks when this picture works in general. He calls the good case quantum ballistic evolution: motion along a set of distinct, non-intersecting paths of basis states. His main theorem says this is possible exactly when T, on some basis, is a partial isometry, preserves orthogonality and is stable. For deterministic quantum Turing machines he proves that these properties can be decided. For nondeterministic machines the proof fails, and he leaves open whether any decision procedure exists, noting that the question has no counterpart in classical mechanics.",
        "The same paper argues for minimising the number of degrees of freedom a computation needs, since fewer degrees of freedom mean less effort to shield it from the environment, and notes that with Feynman’s prescription H has the complexity of the computer program rather than of the whole computation. The worked example puts numbers on Bennett’s worry about spreading.",
      ],
      worked: {
        title: "How fast a computation moves along Feynman’s chain, and how it spreads",
        steps: [
          "On an endless path the energy states are plane waves with E = 2K(1 − cos k). For k between 0 and π the band runs from 0 to 4K.",
          "The speed of a wave packet is the slope of this curve divided by ħ: v = (2K/ħ) sin k sites per second. It is largest at k = π/2, where v = 2K/ħ.",
          "With K = 1 meV: 2K/ħ = 2 × 10⁻³ / 6.582 × 10⁻¹⁶ = 3.04 × 10¹² steps per second.",
          "A real packet contains a range of k. Centre it at k = π/2 with a spread of ±0.1: the speeds run from (2K/ħ) × sin(π/2 ± 0.1) = 0.995 of the maximum up to the maximum. After the centre has moved 1,000 steps, the slowest part lags by about 1,000 × 0.005 = 5 steps.",
          "Centre it instead at k = π/4 with the same spread: sin(π/4 − 0.1) = 0.633 and sin(π/4 + 0.1) = 0.774, against 0.707 at the centre. After the centre moves 1,000 steps the edges sit near steps 895 and 1,095, a spread of about 200 steps.",
          "So a computation launched near the middle of the band stays compact far longer. Spreading never vanishes entirely, which is why Bennett asked how a simple Hamiltonian could keep a ballistic computer on schedule.",
        ],
      },
    },
    {
      heading: "Fully quantum machines: trees and interferometers",
      paras: [
        "By the mid-1990s the question was no longer whether a quantum computer could compute, but how its quantum features could be used. Benioff’s 1998 review, “Models of quantum Turing machines”, takes up Deutsch’s challenge on his own terms. It argues that models with H built from T include fully quantum mechanical processes, because T can take a computation-basis state into a superposition of computation-basis states. He keeps the condition that T generates distinct paths, but now the paths live in a different basis, B_T, which can be complicated and can involve strong entanglement among the component systems. In that basis evolution under H still runs along separate one-dimensional tracks; in the computation basis it branches.",
        "One example shows the point neatly. A step operator that appears to erase all 1s into 0s along the tape, which would be irreversible, turns out to generate distinct paths once it is written in a basis that uses the state |+⟩, the equal superposition of 0 and 1. What looked like erasure is a reversible process seen from the wrong angle.",
        "The review’s new emphasis is on the shape of the paths when they are re-expressed in the computation basis. In one example the result is a superposition of 2ⁿ computation-basis states, with an initial line branching into an n-stage binary tree. In another, the head is sent into (|1⟩ + |2⟩)/√2, creating two arms that rejoin: the graph is an interferometer, and differences between the arms must be removed coherently before it closes. Iterating gives a string of interferometers, the same logic as a Mach–Zehnder interferometer in optics and as the interference step that powers quantum algorithms.",
        "The review also restates his objection to the alternative definition used by Deutsch and later authors, in which a unitary T acts for a fixed finite time: there is no local Hamiltonian H with T = e^(−iHt) for finite t. The table compares the approaches.",
      ],
      table: {
        caption: "How the step of a quantum Turing machine was treated, as described in the papers we opened",
        head: ["Approach", "What drives a step", "Must the step operator be unitary?", "Comment in the papers"],
        rows: [
          ["Benioff 1980–1982", "A Hamiltonian whose evolution carries the machine through its steps", "No; the full time evolution is unitary", "Deutsch (1985) judged it effectively classical"],
          ["Feynman’s prescription, used by Benioff in the 1990s", "H = K(2 − T − T†) built from step operator T", "No; only e^(−iHt) is unitary", "Benioff (1996): H has the complexity of the program"],
          ["Deutsch 1985 and later authors", "A unitary T acting for a fixed finite time", "Yes", "Benioff (1996, 1998): no simple local H gives it"],
        ],
      },
    },
    {
      heading: "Quantum robots",
      paras: [
        "Argonne’s tribute recalls that in the 1990s Benioff was exploring quantum robots that would carry out experiments; Stephen Gray is quoted saying the idea was unpopular then but may have foreshadowed quantum sensing. Two arXiv papers show how he framed it.",
        "The first, “Quantum robots and quantum computers”, was submitted on 5 June 1997. Its argument is about the foundations of physics. If quantum mechanics is a universal theory, the systems that test it, which calculate predictions and carry out experiments, should themselves be describable in quantum terms. Quantum computers were being described that way; systems that carry out experiments were not. As a first step he defines quantum robots, mobile systems with an on-board quantum computer that interact with their environment, discusses some of their properties, and gives a model based on quantum Turing machines.",
        "The second, “Quantum robots and environments”, was submitted on 26 February 1998 and published in Physical Review A, volume 58. Here a quantum robot is a mobile quantum system that includes a quantum computer and the ancillary systems it needs. Its tasks either measure the state of its environment or change it. Each task alternates between computation phases, which decide the next action and may record nearby environmental states, and action phases, which move the robot and change nearby states. Working in discrete space and time, Benioff gives each task a unitary step operator split into an action part and a computation part, with conditions on both, and writes the evolution as a sum over paths of the states at the ends of completed phases.",
        "A simple task, measuring a very simple environment, is analysed with a decision tree read in terms of these path sums. One finding is that the phases have no fixed times or durations: the tree records only the order of steps along each path.",
      ],
    },
    {
      heading: "Numbers, mathematics and physics: the later work",
      paras: [
        "From 2001 onwards, Benioff’s Argonne staff page lists a long run of papers on one theme: how numbers themselves are represented in quantum mechanics, and whether the mathematics physicists use could depend on where and when it is used.",
        "The first group treats numbers as states of strings of qubits. A paper on representing natural numbers in quantum mechanics appeared in Physical Review A in 2001, followed the same year by one on efficient implementation and product-state representations, a 2002 paper in Algorithmica, and papers on complex rational numbers (Physical Review A, 2005) and on real and complex numbers (2007). A quantum computer stores a number as a physical state, so asking which states count as numbers, and how arithmetic acts on them, is a foundational question for any such machine. A 2003 paper with Peter Cabauy, “Cyclic networks of quantum gates” (Physical Review A, volume 68), is the only co-authored paper on that list.",
        "The theme then widens, to reference frame fields built from quantum number representations (2007 and 2009), a gauge field from extending parallel transport to the number systems underlying vector spaces (International Journal of Theoretical Physics, 2011), fibre bundle descriptions of number scaling (Quantum Studies: Mathematics and Foundations, 2015) and space- and time-dependent scaling of numbers (two papers in Quantum Information Processing, 2016).",
        "These papers are speculative and have not become part of mainstream quantum information science. They continue a project visible in his Journal of Mathematical Physics papers of the 1970s: making the relationship between mathematics and physics explicit rather than assumed.",
      ],
    },
    {
      heading: "Recognition, the 2016 conference and his death",
      paras: [
        "Recognition came two decades after the key papers, once quantum computing had become a recognised field. In 2000 he received the Quantum Communication Award of the International Organization for Quantum Communication, Computing and Measurement and, according to Argonne’s tribute, the Quantum Computing and Communication Prize from Tamagawa University in Japan. In 2001 he was elected a Fellow of the American Physical Society, and in 2002 he received the Special University of Chicago Medal for Distinguished Performance at Argonne. In 2016 Argonne held a conference in honour of his quantum computing work.",
        "Benioff died on 29 March 2022; his Argonne staff page gives his dates as 1930–2022, and the laboratory published its tribute on 11 May 2022. The tribute says he was survived by his wife, Hanna, three children and seven grandchildren. Salman Habib is quoted there saying that Benioff taught his colleagues that “there is never a bad time to think about fundamental questions”, and crediting his work with bringing “physicists and computer scientists much closer together”.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "First quantum Hamiltonian model of a Turing machine",
      year: "1980",
      description:
        "In the Journal of Statistical Physics, Benioff gave a microscopic quantum mechanical Hamiltonian model of computers represented as Turing machines, treating the computer as a closed conservative system described by the Schrödinger equation and using quantum spin lattices. Argonne describes this and his next three papers as the first recognisable theoretical framework for a quantum computer, showing for the first time that one was theoretically possible.",
    },
    {
      title: "Local Hamiltonian models of general discrete processes",
      year: "1981",
      description:
        "Extended the approach to any discrete process acting on a countably infinite set. Because the step operator is usually not unitary, he embedded it in a larger continuous-time Hamiltonian system, switching steps on with scattering phase shifts from successive scatterers. He showed his model was larger than the minimal unitary dilation but, unlike it, satisfied locality, a requirement for any buildable machine.",
    },
    {
      title: "Quantum models that erase their own histories",
      year: "1982",
      description:
        "Designed a model with forward, copy and erase phases: the computation runs and records its history, the result is copied once a fixed point is reached, and the iterations are undone to clear the record, leaving only the copy. A ballast system halts the evolution. The structure matches the compute, copy, uncompute pattern of reversible computing and of modern quantum circuits.",
    },
    {
      title: "Spin-lattice Turing machines with no dissipation",
      year: "1982",
      description:
        "In Physical Review Letters he built Hamiltonian models of Turing machines on a finite lattice of spin-½ systems that dissipate no energy and work near the limit set by the time-energy uncertainty principle. The paper showed in principle that computing, even with every part treated quantum mechanically, does not require losing energy.",
    },
    {
      title: "Conditions for quantum ballistic evolution",
      year: "1996",
      description:
        "Using Feynman’s prescription H = K(2 − T − T†), he proved that a step operator supports ballistic evolution along distinct paths exactly when, on some basis, it is a partial isometry, orthogonality preserving and stable. He showed these properties are decidable for deterministic quantum Turing machines and left the nondeterministic case open.",
    },
    {
      title: "Quantum robots",
      year: "1997–1998",
      description:
        "Proposed mobile systems carrying quantum computers that measure or alter their environment, as a step towards describing experimenters themselves within quantum mechanics. Each task alternates computation and action phases, represented by a unitary step operator, and the analysis showed that the phases carry an order but no fixed times or durations.",
    },
  ],
  honors: [
    { year: "1960", name: "Weizmann Fellow" },
    { year: "1961", name: "Ford Fellow, Niels Bohr Institute" },
    { year: "2000", name: "Quantum Communication Award, International Organization for Quantum Communication, Computing and Measurement" },
    { year: "2000", name: "Quantum Computing and Communication Prize, Tamagawa University, Japan" },
    { year: "2001", name: "Fellow of the American Physical Society" },
    { year: "2002", name: "Special University of Chicago Medal for Distinguished Performance at Argonne National Laboratory" },
    { year: "2016", name: "Conference held in his honour at Argonne National Laboratory" },
  ],
  publications: [
    {
      title: "The computer as a physical system: A microscopic quantum mechanical Hamiltonian model of computers as represented by Turing machines",
      year: "1980",
      venue: "Journal of Statistical Physics 22, 563–591",
      url: "https://www.scilit.com/publications/74afee5123a55f46ed6de63dc75a5d20",
    },
    {
      title: "Quantum mechanical Hamiltonian models of discrete processes",
      year: "1981",
      venue: "Journal of Mathematical Physics 22, 495–507",
      url: "https://doi.org/10.1063/1.524938",
    },
    {
      title: "Quantum mechanical Hamiltonian models of discrete processes that erase their own histories: Application to Turing machines",
      year: "1982",
      venue: "International Journal of Theoretical Physics 21, 177–201",
      url: "https://link.springer.com/article/10.1007/BF01857725",
    },
    {
      title: "Quantum mechanical models of Turing machines that dissipate no energy",
      year: "1982",
      venue: "Physical Review Letters 48, 1581",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.48.1581",
    },
    {
      title: "Quantum ballistic evolution in quantum mechanics: Application to quantum computers",
      year: "1996",
      venue: "Physical Review A 54, 1106",
      url: "https://arxiv.org/abs/quant-ph/9605022",
    },
    {
      title: "Models of quantum Turing machines",
      year: "1998",
      venue: "Fortschritte der Physik 46, 423",
      url: "https://arxiv.org/abs/quant-ph/9708054",
    },
    {
      title: "Quantum robots and environments",
      year: "1998",
      venue: "Physical Review A 58, 893",
      url: "https://arxiv.org/abs/quant-ph/9802067",
    },
  ],
  legacy: [
    "Benioff’s lasting contribution is a change in what counted as a legitimate question. Before 1980 a computer was something described by logic and engineering, and quantum mechanics was a theory of atoms. His 1980 paper showed that the two descriptions could be joined: a Turing machine could be modelled as a closed quantum system evolving by the Schrödinger equation. Deutsch’s 1985 universal quantum computer paper discusses his model directly.",
    "His specific constructions passed into the field’s toolkit in altered form. The compute, copy and uncompute pattern of his 1982 history-erasing model is the standard way modern quantum circuits clean up ancilla qubits. His insistence on local Hamiltonians, and his analysis of when a step operator carries a computation along distinct paths, anticipated the questions that arise whenever a computation is encoded in the continuous-time dynamics of a physical system.",
    "The limits of his early models are part of the legacy too. Deutsch’s judgement that they were effectively classical sharpened the question of what makes a computer truly quantum, and Bennett’s point about wave-packet spreading identified the problem of keeping quantum dynamics on schedule.",
    "His career is also a reminder of where ideas can come from. He trained in botany and nuclear chemistry, worked for most of his career in chemistry and environmental research, and did his quantum computing work in his own time.",
  ],
  misconceptions: [
    {
      myth: "Benioff’s 1980 machine used superposition to compute faster than a classical computer.",
      fact: "His early models reproduce the steps of an ordinary Turing machine. Deutsch argued in 1985 that they were effectively classical, since their computations could be simulated perfectly by a Turing machine. Their importance was showing that a quantum system could compute at all, not speed-up.",
    },
    {
      myth: "Quantum computing started with Feynman and Deutsch.",
      fact: "Benioff’s first paper on a quantum Hamiltonian model of a Turing machine appeared in the Journal of Statistical Physics in 1980. Deutsch’s 1985 paper cites Benioff’s 1982 model, and Argonne describes his early-1980s papers as the first recognisable theoretical framework for a quantum computer.",
    },
    {
      myth: "Benioff was a professional quantum physicist whose job was quantum computing.",
      fact: "His degrees were in botany (1951) and nuclear chemistry (PhD 1959), he joined Argonne in chemistry and environmental sciences, and his 1982 computing papers carry the address of Argonne’s Division of Environmental Impact Studies. Argonne says the quantum work was done in his spare time.",
    },
    {
      myth: "Any computer must dissipate energy at every step.",
      fact: "Bennett argued that computation can in principle be done with arbitrarily little dissipation, with the unavoidable cost tied to erasing information. Benioff’s 1982 Physical Review Letters models were designed to dissipate no energy at all, though Bennett noted the problem of preventing wave-packet spreading in such ballistic machines.",
    },
  ],
  faq: [
    {
      q: "What did Paul Benioff show in 1980?",
      a: "He showed that a computer, represented as a Turing machine, could be modelled as a closed quantum system. His paper in the Journal of Statistical Physics gave a microscopic quantum mechanical Hamiltonian model in which the machine’s own Schrödinger evolution, rather than any outside agent, carries it through the computation. Argonne National Laboratory describes this paper and the three that followed in the early 1980s as the first recognisable theoretical framework for a quantum computer.",
    },
    {
      q: "Did Benioff invent the quantum computer?",
      a: "He gave the first explicit quantum mechanical model of a computer, which Argonne describes as showing for the first time that a quantum computer was theoretically possible. His early models, though, did not use quantum effects to outperform classical machines; David Deutsch argued in 1985 that they were effectively classical. The idea of a universal quantum computer with genuinely quantum computational power is usually traced to Deutsch’s 1985 paper, which discusses the model Benioff had built.",
    },
    {
      q: "Why did Deutsch call Benioff’s model effectively classical?",
      a: "In his 1985 paper on the universal quantum computer, Deutsch noted that Benioff’s machine was built within quantum kinematics and dynamics but that, at the end of each computational step, no characteristically quantum property such as interference, non-separability or indeterminism could be detected. Its computations could therefore be simulated perfectly by a Turing machine, and it was equivalent to Bennett’s reversible machines. Benioff’s 1998 review later argued that his step-operator models include fully quantum processes, since they map basis states into superpositions.",
    },
    {
      q: "What does “dissipate no energy” mean in his 1982 paper?",
      a: "It means the model loses no energy to heat as it computes. All of its evolution is reversible quantum dynamics on a finite lattice of spin-½ systems, so no information is erased and the kT ln 2 cost associated with erasure never arises. The paper also states that the models operate near the limit set by the time-energy uncertainty principle. It is a statement of principle about idealised models, not a claim about any device that existed in 1982.",
    },
    {
      q: "What was Bennett’s criticism of quantum ballistic computers?",
      a: "In his 1982 review of the thermodynamics of computation, Charles Bennett wrote that quantum effects add a new source of instability to ballistic computers, wave-packet spreading. He credited Benioff with showing that a periodically varying Hamiltonian can prevent this, but said it could not apparently be done with any reasonably simple time-independent Hamiltonian. Benioff’s 1996 paper later analysed exactly when time-independent evolution stays on distinct paths.",
    },
    {
      q: "What is Feynman’s prescription for a computer Hamiltonian?",
      a: "It is a way to turn a step operator T, which advances a computation by one step, into a Hamiltonian: H = K(2 − T − T†), where T† undoes a step and K sets the energy scale. The computation then behaves like a particle hopping along a chain whose sites are successive states of the computation. Waves moving one way run the program forwards; waves moving the other way undo it. Benioff used this construction in his 1990s papers and studied when it keeps a computation on clean paths.",
    },
    {
      q: "What were quantum robots?",
      a: "Benioff’s name for mobile systems carrying an on-board quantum computer and ancillary systems, which measure or change the quantum systems around them. He introduced them in papers submitted in 1997 and 1998, motivated by the idea that if quantum mechanics is universal, the systems that carry out experiments to test it should also be describable quantum mechanically. Each task alternates computation and action phases, which his analysis found have an order along each path but no fixed times or durations.",
    },
    {
      q: "What was his nationality?",
      a: "None of the sources we checked states his nationality, so we do not give one. Argonne’s tribute says he was born in Pasadena, California, on 1 May 1930, studied at the University of California, Berkeley, and spent his career at Argonne National Laboratory near Chicago.",
    },
  ],
  famousQuote: {
    text: "Paul was a very original thinker and not necessarily wed to exploring what was ‘hot’ at the time.",
    source: "Stephen Gray, Argonne National Laboratory, in Argonne’s tribute “Remembering Paul Benioff, renowned scientist and quantum computing pioneer” (11 May 2022)",
  },
  related: [
    { label: "A short history of quantum computing", href: "/learn/a-short-history-of-quantum-computing" },
    { label: "Reversible computation", href: "/learn/reversible-computation" },
    { label: "Reversible computing (dictionary)", href: "/dictionary/reversible-computing" },
    { label: "Hamiltonian", href: "/dictionary/hamiltonian" },
    { label: "Unitary operator", href: "/dictionary/unitary-operator" },
    { label: "Quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Mach–Zehnder interferometer", href: "/dictionary/mach-zehnder-interferometer" },
    { label: "Decoherence", href: "/dictionary/decoherence" },
    { label: "Quantum vs classical computing", href: "/quantum-vs-classical" },
  ],
  relatedPeople: ["charles-bennett", "rolf-landauer", "david-deutsch", "richard-feynman", "edward-fredkin", "ethan-bernstein"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Argonne National Laboratory: Remembering Paul Benioff, renowned scientist and quantum computing pioneer (11 May 2022)",
      url: "https://www.anl.gov/article/remembering-paul-benioff-renowned-scientist-and-quantum-computing-pioneer",
      note: "Birth date and place, Berkeley degrees in botany (1951) and nuclear chemistry (1959), joining Argonne in 1961 in chemistry and environmental sciences, retirement in 1995, spare-time research, the four early-1980s papers, quantum robots, honours, 2016 conference, date of death, family, and the Gray and Habib quotes.",
    },
    {
      title: "Argonne Physics Division: Paul A. Benioff (1930–2022) staff page",
      url: "https://www.phy.anl.gov/theory/staff/pbenioff/pab.html",
      note: "Life dates 1930–2022, PhD 1959, Weizmann Fellow 1960, Ford Fellow at the Niels Bohr Institute 1961, Argonne 1961–1995 and post-retirement participant, CNRS Marseille and Tel Aviv visits, awards, and the dated list of papers from 2001 on number representation and scaling.",
    },
    {
      title: "Argonne Physics Division: Paul Benioff, selected previous papers",
      url: "https://www.phy.anl.gov/theory/staff/pbenioff/pab2.html",
      note: "Titles, journals and years of his earlier papers from 1956 to 1999: nuclear science, mathematical logic and physics, quantum measurement, quantum chemistry with Das and Wahl, the early computation papers and the 1990s papers.",
    },
    {
      title: "Scilit bibliographic record: Benioff, “The computer as a physical system”, Journal of Statistical Physics 22 (1980)",
      url: "https://www.scilit.com/publications/74afee5123a55f46ed6de63dc75a5d20",
      note: "Volume 22, issue 5, pages 563–591, publication date 1 May 1980 and DOI. The Springer journal page could not be opened in this review.",
    },
    {
      title: "Santa Fe Institute thermodynamics-of-computation bibliography: “The computer as a physical system” (Benioff, 1980)",
      url: "https://centre.santafe.edu/thermocomp/The_computer_as_a_physical_system:_A_microscopic_quantum_mechanical_Hamiltonian_model_of_computers_as_represented_by_Turing_machines",
      note: "Bibliographic details (volume 22, issue 5, pages 563–591, 1980, DOI) and the paper’s keywords: closed conservative system, Schrödinger equation description of Turing machines, quantum spin lattices, Coleman model approximation.",
    },
    {
      title: "Journal of Mathematical Physics: Quantum mechanical Hamiltonian models of discrete processes (Benioff, 1981)",
      url: "https://doi.org/10.1063/1.524938",
      note: "Article page reached through the DOI: published 1 March 1981, volume 22, pages 495–507, Tel Aviv University and Argonne affiliations, and the abstract on non-unitary step operators, scattering phase shifts, locality and the minimal unitary dilation.",
    },
    {
      title: "International Journal of Theoretical Physics: Hamiltonian models of discrete processes that erase their own histories (Benioff, 1982)",
      url: "https://link.springer.com/article/10.1007/BF01857725",
      note: "Publisher’s page: received 6 May 1981, issue 3 of volume 21 (April 1982), pages 177–201, Argonne Division of Environmental Impact Studies, and the abstract on the forward, copy and erase phases and the ballast system.",
    },
    {
      title: "Physical Review Letters: Quantum mechanical models of Turing machines that dissipate no energy (Benioff, 1982)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.48.1581",
      note: "Abstract page: received 22 March 1982, published 7 June 1982, volume 48 starting at page 1581, Argonne affiliation, spin-½ lattice models with no dissipation operating near the time-energy uncertainty limit.",
    },
    {
      title: "Charles H. Bennett, The thermodynamics of computation: a review (Int. J. Theor. Phys. 21, 1982), copy hosted on an MIT course page",
      url: "https://fab.cba.mit.edu/classes/863.18/notes/computation/Bennett-1982.pdf",
      note: "Bennett’s remarks on Benioff’s models, wave-packet spreading and the periodically varying Hamiltonian, ballistic versus Brownian computers, kT ln 2 of about 3 × 10⁻²¹ J, reversible measurement, and RNA polymerase at about 20 kT per nucleotide and 30 nucleotides per second.",
    },
    {
      title: "David Deutsch, Quantum theory, the Church–Turing principle and the universal quantum computer (Proc. R. Soc. A 400, 1985), author’s copy",
      url: "https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf",
      note: "Deutsch’s two passages on Benioff’s 1982 International Journal of Theoretical Physics model: effectively classical, no detectable quantum property at the end of each step, perfectly simulable by a Turing machine, and equivalent to Bennett’s machines.",
    },
    {
      title: "arXiv: Quantum ballistic evolution in quantum mechanics: application to quantum computers (Benioff, 1996)",
      url: "https://arxiv.org/abs/quant-ph/9605022",
      note: "Abstract and full text: submission 15 May 1996, DOI to Physical Review A 54, Bennett and Landauer as the basis of early models, Feynman’s prescription, the theorem on partial isometry, orthogonality preservation and stability, decidability, degrees of freedom, program complexity, and the critique of finite-time unitary steps.",
    },
    {
      title: "arXiv: Models of quantum Turing machines (Benioff, 1997; Fortschritte der Physik 46, 1998)",
      url: "https://arxiv.org/abs/quant-ph/9708054",
      note: "Abstract and full text: submission 28 August 1997, tape, head and computation basis, locality and homogeneity, H = K(2 − T − T†) and plane-wave energies, fully quantum processes, the apparent-erasure example, binary-tree and interferometer graphs.",
    },
    {
      title: "arXiv: Quantum robots and quantum computers (Benioff, 1997)",
      url: "https://arxiv.org/abs/quant-ph/9706012",
      note: "Abstract: submission 5 June 1997, the argument that systems which test quantum mechanics should be described quantum mechanically, the definition of quantum robots, and a model based on quantum Turing machines.",
    },
    {
      title: "arXiv: Quantum robots and environments (Benioff, 1998; Phys. Rev. A 58)",
      url: "https://arxiv.org/abs/quant-ph/9802067",
      note: "Abstract: submission 26 February 1998, DOI to Physical Review A 58, definition of quantum robots, computation and action phases, the split unitary step operator, path sums and the decision-tree example without fixed phase durations.",
    },
  ],
};
