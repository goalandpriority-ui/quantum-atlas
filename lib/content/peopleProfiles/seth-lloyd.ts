import type { Person } from "../people";

export const person: Person = {
  slug: "seth-lloyd",
  name: "Seth Lloyd",
  nationality: "Not stated in the sources we checked",
  field: "Quantum information science: quantum computation, quantum simulation, quantum communication, quantum measurement and complex systems",
  affiliations: [
    "Massachusetts Institute of Technology, Department of Mechanical Engineering (faculty member from 1994; Professor of Mechanical Engineering)",
    "MIT Research Laboratory of Electronics",
    "Santa Fe Institute (adjunct professor from 1988)",
    "Los Alamos National Laboratory, Complex Systems Group T-13 and Center for Nonlinear Studies (affiliation on his 1993 Science paper)",
    "California Institute of Technology (postdoctoral position offered by Murray Gell-Mann in 1988)",
  ],
  era: "algorithms",
  shortBio:
    "MIT mechanical engineering professor who proposed an early buildable quantum computer and showed that quantum computers can efficiently simulate local quantum systems.",
  whyTheyMatter:
    "Seth Lloyd turned two of the field’s early hopes into concrete proposals. In 1993 he described how an array of weakly coupled quantum systems, driven only by pulses of light at chosen frequencies, could act as a true quantum computer. In 1996 he showed that a quantum computer can simulate any quantum system built from local interactions with resources that grow only polynomially, which gave Richard Feynman’s simulation idea a working method. He also wrote early papers on universal gates, quantum channel capacity, the physical limits of computing and entangled sensing, and co-authored the HHL linear systems algorithm and quantum principal component analysis. The later debate over those machine learning speedups is part of his story too.",
  life: [
    { year: "1982", event: "Receives his BA from Harvard University, where he had worked in experimental physics for Norman Ramsey and Carlo Rubbia." },
    { year: "1984", event: "As a Marshall Scholar at Cambridge, takes an M.Phil. in History and Philosophy of Science supervised by Jeremy Butterfield." },
    { year: "1988", event: "Receives his PhD from Rockefeller University, supervised by Heinz Pagels. Murray Gell-Mann offers him a postdoctoral position at Caltech, and he becomes an adjunct faculty member of the Santa Fe Institute." },
    { year: "1993", event: "On 17 September, Science publishes “A Potentially Realizable Quantum Computer”, written while he was in the Complex Systems Group and Center for Nonlinear Studies at Los Alamos National Laboratory." },
    { year: "1994", event: "Joins the Mechanical Engineering faculty at MIT and is named a Lindbergh Fellow. In November he submits the paper that becomes “Almost Any Quantum Logic Gate is Universal”." },
    { year: "1995", event: "Physical Review Letters publishes “Almost Any Quantum Logic Gate is Universal” on 10 July." },
    { year: "1996", event: "Posts “The capacity of the noisy quantum channel” in April. On 23 August, Science publishes “Universal Quantum Simulators”. MIT lists a Finmeccanica Professorship for this year." },
    { year: "1999", event: "Posts “Ultimate physical limits to computation” to arXiv on 13 August; Nature publishes it in 2000 (volume 406, pages 1047–1054)." },
    { year: "2001", event: "Receives MIT’s Edgerton Prize, according to his MIT Mechanical Engineering faculty page." },
    { year: "2006", event: "Publishes the popular book Programming the Universe with Knopf, as listed on his MIT faculty page." },
    { year: "2007", event: "Elected a Fellow of the American Physical Society." },
    { year: "2008", event: "Posts “Quantum Illumination” on 13 March and, with Aram Harrow and Avinatan Hassidim, “Quantum algorithm for solving linear systems of equations” on 19 November." },
    { year: "2012", event: "On 1 August, at the QCMC 2012 conference in Vienna, receives the Quantum Communication Award for Theoretical Research." },
    { year: "2013", event: "On 1 July, with Masoud Mohseni and Patrick Rebentrost, posts “Quantum principal component analysis” to arXiv." },
    { year: "2016", event: "On 28 November, co-authors the review “Quantum Machine Learning” with Jacob Biamonte, Peter Wittek, Nicola Pancotti, Patrick Rebentrost and Nathan Wiebe; Nature later publishes it." },
  ],
  story: [
    {
      heading: "Harvard, Cambridge and a doctorate on information",
      paras: [
        "Lloyd’s MIT Mechanical Engineering page gives the outline of his education: a BA from Harvard University in 1982, a Cambridge qualification in 1984 that the page lists only with the letter “M.”, and a PhD from Rockefeller University in 1988. A 2024 profile by MIT’s Center for Quantum Engineering (CQE), written largely in his own voice, fills in the rest. No page we opened gives his year or place of birth, or his nationality, so this profile leaves them out.",
        "At Harvard he did experimental physics. The CQE profile says he wound magnets for Norman Ramsey and soldered high-voltage circuit boards for Carlo Rubbia on the experiment that discovered the W particle. He then hoped to do high-energy theory, but his adviser Shelly Glashow told him, in his telling, that it had all been done. Lloyd also says in the same profile that he did not want to work on giant experiments with very long author lists.",
        "He went to Cambridge on a Marshall Scholarship. The CQE profile says that in 1984, his second year, he took an M.Phil. in History and Philosophy of Science, supervised by Jeremy Butterfield, concentrating on the foundations of quantum mechanics and on information theory. Stephen Hawking’s graduate seminar on quantum gravity pushed him to try to build quantum gravity out of patterns of entanglement among two-level systems, the objects now called qubits.",
        "At Rockefeller University he told his department chair that he wanted to work on information and the foundations of quantum mechanics, and was discouraged. His supervisor, Heinz Pagels, helped him finish. Lloyd describes quantum foundations before 1990 as a fringe subject kept alive by a small, welcoming group, including Rolf Landauer, Charlie Bennett, Wojciech Zurek and John Wheeler.",
      ],
    },
    {
      heading: "Caltech, Los Alamos and an unusual home at MIT",
      paras: [
        "In 1988 Murray Gell-Mann offered Lloyd a postdoctoral position at Caltech, according to the CQE profile. There he worked on information theory and complexity and began to work out how a quantum computer might actually be built. The same year he began a long-running adjunct link with the Santa Fe Institute.",
        "By 1993 he was at Los Alamos National Laboratory. His Science paper of that year gives his address as the Complex Systems Group T-13 and the Center for Nonlinear Studies there. That paper, discussed in the next section, is the one the CQE profile has in mind when it says he worked out in 1993 how to build a quantum computer from arrays of atoms, electron spins and quantum dots controlled by laser or microwave pulses.",
        "In 1994 he joined the Mechanical Engineering faculty at MIT. In the CQE profile he says that no physics department would even interview him. MIT’s Research Laboratory of Electronics, which announced his 2012 award, describes him as an RLE professor.",
        "The CQE profile lists the MIT colleagues he worked with in the following years. With Jeff Kimble he worked on an early atom-optical quantum logic gate; with Ike Chuang, Neil Gershenfeld and Dave Cory on early demonstrations of quantum algorithms; with Hermann Haus, Jeff Shapiro and Franco Wong on the theory of quantum communication and imaging; with Selim Shahriar on an early architecture for nitrogen-vacancy diamond processors; and with Hans Mooij, Terry Orlando, Leonya Levitov, Karl Berggren and Will Oliver on early superconducting qubits. Peter Shor, Eddie Farhi, Jeffrey Goldstone and Cappellaro are also named.",
      ],
    },
    {
      heading: "The 1993 design: a computer run by pulses of light",
      paras: [
        "By 1993 the idea of a quantum computer existed on paper, but it was not clear what physical object could be one. Lloyd’s paper explicitly aims at “true quantum computers” in the sense David Deutsch had defined. Lloyd’s Science paper, received on 19 April and published on 17 September 1993, proposed a family of answers: arrays of weakly coupled quantum systems, such as localised electronic states along a polymer, quantum dots in a semiconductor, or nuclear spins in a crystal.",
        "His main worked case is a polymer whose units repeat in the pattern A, B, C, A, B, C. Each unit has a ground state that stands for 0 and a long-lived excited state that stands for 1. A pulse of light tuned to a unit’s transition frequency flips that unit. The key trick is that each unit’s frequency shifts slightly depending on the states of its neighbours, so a pulse at one precise frequency flips, say, only those B units whose two neighbours are both 1. A fixed pulse sequence thus applies one logic rule across the whole array at once. No wires are needed: swap sequences move bits along the chain, and pulses build a Fredkin (controlled swap) gate, enough for any classical logic circuit.",
        "The paper also shows why this is quantum. A pulse of half the length needed for a full flip leaves a unit in an equal superposition of 0 and 1, and repeated pulses can build entangled states. Lloyd argues by induction that pulse sequences can produce any unitary transformation on the array. Reading out uses a third, short-lived state: the bit is moved to the end of the chain and driven so that it emits a photon only if it holds a 1. Switching itself is coherent, because energy is exchanged with the light field. Dissipation enters only through error correction, which works by majority voting over copies of each bit.",
        "What the paper did not provide is just as clear. It gives no specific material, no lifetimes, pulse lengths or error rates, and it names finding systems with suitable long-lived states and delivering accurate pulses as the open problems. Its lasting contribution was the architecture: global control signals addressed by frequency, local interactions doing the conditional logic, and a clean separation between coherent computing and dissipative error correction.",
      ],
      worked: {
        title: "Majority voting on three copies, with a 1% error rate",
        steps: [
          "Suppose each copy of a bit is flipped by mistake with probability ε = 0.01 during one cycle, independently of the others. (Illustrative; the paper gives no error rate.)",
          "A majority vote over three copies fails only if at least two copies are wrong. The probability of exactly two wrong is 3 × ε² × (1 − ε), and of all three wrong is ε³.",
          "Adding them: 3ε² − 2ε³ = 3 × 0.0001 − 2 × 0.000001 = 0.0003 − 0.000002 = 0.000298.",
          "One round of voting cuts the error from 1 in 100 to about 3 in 10,000.",
          "Voting again on three already-corrected bits (nine copies in all) applies the same formula to 0.000298, giving about 2.7 × 10⁻⁷. This is the pattern behind the paper’s statement that using 3^M copies lowers the error from order ε to order ε^M.",
          "The catch: each vote throws away information about which copy was wrong, which is why this step dissipates energy, and simple majority voting protects only against bit flips, not the phase errors that later quantum codes also had to handle.",
        ],
      },
    },
    {
      heading: "Why almost any quantum gate is universal",
      paras: [
        "In November 1994 Lloyd submitted a short paper to Physical Review Letters, published on 10 July 1995 as “Almost Any Quantum Logic Gate is Universal”. The question it answers is practical. If you want to build a quantum computer, how special does your basic two-qubit operation need to be?",
        "The result is that it hardly needs to be special at all. The paper shows that if you can repeatedly apply a Hamiltonian, the generator of time evolution, to a few variables at a time, then in general you can produce any desired unitary evolution on an arbitrarily large number of variables. It follows that almost any quantum logic gate with two or more inputs is computationally universal: copies of it, wired together, can build any logic circuit and any unitary transformation.",
        "An analogy helps. Two 90-degree rotations of a book about different axes give different results in different orders, and combining them reaches every orientation. In the same way, alternating two quantum operations that do not commute generates new operations from their commutators, and repeating this eventually fills out every possible unitary. Only a small, special set of gates (for example, ones that never create entanglement, or that commute with each other) fails to do this, which is the meaning of “almost any”.",
        "For experimenters this meant the natural interaction in a device was likely to be enough for universal computing, so they did not need one exact textbook gate. The same commutator argument sits underneath his simulation result a year later, where products of short evolutions under simple local terms are used to approximate the evolution under their sum.",
      ],
    },
    {
      heading: "Feynman’s question and why classical memory runs out",
      paras: [
        "Lloyd’s 1996 paper opens with Richard Feynman’s 1982 conjecture that a computer built from quantum parts might simulate other quantum systems far more efficiently than any classical computer. Lloyd states plainly that the conjecture is correct and sets out to prove it for a wide class of systems.",
        "The reason classical simulation struggles is storage. To describe the state of n spin-½ particles in general you need one complex number, an amplitude, for every one of the 2ⁿ possible configurations of up and down spins. The paper’s example is 40 spins, which need about 2⁴⁰, or roughly 10¹², numbers just to write down the state, before any time evolution is computed. Every extra spin doubles the count.",
        "Lloyd notes exceptions: Monte Carlo methods can estimate some quantities, such as ground-state energies, in polynomial time for some systems. What classical computers cannot do in general is follow an arbitrary evolving state. A quantum computer avoids the storage problem because it does not write the amplitudes down: 40 qubits are the 2⁴⁰ amplitudes.",
        "The table shows how quickly the classical cost grows, assuming each complex amplitude is stored as two 8-byte floating-point numbers, a common choice in simulation software. These are our own calculations, not figures from the paper, but they make the paper’s 40-spin example concrete.",
      ],
      table: {
        caption: "Memory needed to store a general state of n spin-½ particles on a classical computer (16 bytes per complex amplitude)",
        head: ["Spins (n)", "Amplitudes (2ⁿ)", "Memory", "Qubits needed on a quantum simulator"],
        rows: [
          ["10", "1,024", "16 kilobytes", "10"],
          ["20", "1,048,576", "about 17 megabytes", "20"],
          ["30", "about 1.07 × 10⁹", "about 17 gigabytes", "30"],
          ["40", "about 1.10 × 10¹²", "about 17.6 terabytes", "40"],
          ["50", "about 1.13 × 10¹⁵", "about 18 petabytes", "50"],
        ],
      },
    },
    {
      heading: "How a universal quantum simulator works",
      paras: [
        "The core of the 1996 paper, received by Science on 8 February and published on 23 August 1996, is a method that works whenever the system’s Hamiltonian can be written as a sum of local terms, H = H₁ + H₂ + …, where each term acts on only a few particles. Most physical models have this shape, because real interactions usually involve neighbours.",
        "Each local term acts on a few qubits, so its evolution is a small gate. The difficulty is that the terms do not commute, so evolving under all at once differs from evolving under each in turn. Lloyd’s answer is to slice time finely. Instead of applying the full evolution for time t, apply each local term for a short time t/n, one after another, and repeat the whole sequence n times. As n grows, the errors from ignoring the non-commutation shrink, because each one is proportional to the square of the tiny time step. This product of short steps is often called a Trotter decomposition, after a mathematical result on such products.",
        "The paper then counts the cost. To reach a target accuracy ε for evolution time t, the number of slices grows roughly as t²/ε, and the number of local terms grows only in proportion to the size of the system. So the total number of gates grows polynomially in system size, time and 1/ε, while the classical memory in the previous section grows exponentially. Lloyd also points out that terms which commute can be applied at the same time, and that for a local Hamiltonian the number of groups of commuting terms does not depend on system size, so a parallel simulator’s running time need not grow with the size of the system.",
        "There is a hidden requirement: every gate must be accurate enough that the small errors from thousands of gates do not add up to more than ε. The paper states that each operation needs accuracy roughly ε divided by the total number of operations. This is one reason why useful simulation later came to be seen as needing error correction, not just more qubits.",
      ],
      worked: {
        title: "Counting Trotter steps for a single spin, then for a chain of 100",
        steps: [
          "Take one spin with H = X + Z, where X and Z are Pauli matrices, and simulate it for time t = 1. X and Z do not commute: XZ − ZX = −2iY, so the size of their commutator is 2.",
          "A standard first-order bound says the error of n slices is at most t² × (size of commutator) / (2n) = 1 × 2 / (2n) = 1/n.",
          "For a target error ε = 0.01 this asks for n = 100 slices, each made of one X step and one Z step, so 200 short gates in all.",
          "Checking numerically (we multiplied the 2 × 2 matrices in Python), 100 slices give an actual error of about 0.0070, inside the bound. With 200 slices the error halves to about 0.0035, the 1/n behaviour the bound predicts.",
          "Now take a chain of 100 spins with a field on each spin and a coupling on each of the 99 neighbouring pairs: 199 local terms per slice. With 100 slices that is 199 × 100 = 19,900 gate operations.",
          "Following the paper’s rule that each gate needs accuracy about ε divided by the number of operations, each gate here would need error below 0.01 / 19,900, about 5 × 10⁻⁷.",
        ],
      },
    },
    {
      heading: "Fermions, open systems and what the 1996 paper left open",
      paras: [
        "Lloyd’s paper goes beyond spins. For electrons hopping on a lattice, as in the Hubbard model of magnetism and superconductivity, it uses two qubits per lattice site, one for each spin direction, and shows that the extra bookkeeping needed for the sign changes that fermions pick up costs at most an additional factor proportional to the number of sites. It suggests that 30 or 40 qubits could already simulate multidimensional fermionic models such as the Hubbard model. For continuous quantities, such as positions or field values, it notes that each variable needs as many qubits as bits of precision, so lattice gauge theories or models of quantum gravity might need hundreds to thousands.",
        "Real systems also exchange energy and information with their surroundings. Lloyd shows that an environment can often be mimicked with a small number of extra qubits; a single spin obeying the Bloch equations, which describe relaxation and dephasing, needs only two. He also makes an observation that recurs in later analogue simulation: noise in the simulator itself can stand in for noise in the simulated system, provided it has the same form. The result covers environments with finite memory, which the paper calls finite-order quantum Markov processes.",
        "Several things it did not settle. It assumes the Hamiltonian is local and known. It does not say how to prepare an interesting starting state, such as a molecule’s ground state, which can itself be hard, or how to read out a useful answer efficiently, since a simulated state must be measured many times to estimate a property. Its error scaling was first order; later methods reduce the number of steps. What it did establish was the basic claim: for local systems the quantum cost is polynomial.",
      ],
    },
    {
      heading: "A quantum version of Shannon’s channel limit",
      paras: [
        "Claude Shannon showed that every noisy classical channel has a capacity, a maximum rate for sending information with vanishing error. In April 1996 Lloyd posted “The capacity of the noisy quantum channel” to arXiv; it appeared in Physical Review A, volume 55, page 1613. It asks the same question for quantum information sent through a noisy, decoherent quantum channel.",
        "Quantum information cannot be copied, so sending repeats fails, and noise can disturb phases as well as flip bits. A capacity result needs a ceiling on how many qubits per channel use can be sent reliably and codes that reach it.",
        "The abstract claims both. It gives an upper limit on the amount of quantum information that can be transmitted reliably down such a channel and presents a class of quantum error-correcting codes that attain the limit, describing the result as the quantum analogue of Shannon’s bound and code. The 2012 QCMC award citation names quantum communication first among the areas of his work that it recognised.",
        "This profile does not try to summarise the later literature that refined and made rigorous the quantum capacity theorem, since we did not open those papers for this page. The 1996 paper’s place in Lloyd’s work is clear from its abstract: it treats quantum communication with the same engineering question Shannon asked, how fast can we send information reliably, and answers it with both a limit and a code.",
      ],
    },
    {
      heading: "The ultimate laptop: what physics allows a computer to do",
      paras: [
        "In August 1999 Lloyd posted “Ultimate physical limits to computation”, published in Nature in 2000 (volume 406, pages 1047–1054). Its starting point is that computers are physical systems, so physics decides what they can do. Two limits frame the paper. The speed at which a device can process information is limited by its energy, and the amount of information it can process is limited by its number of degrees of freedom. The analysis uses three constants: the speed of light, Planck’s constant and the gravitational constant.",
        "To make this concrete, the paper bounds an “ultimate laptop” with a mass of one kilogram in a volume of one litre. It is not a design but a way of asking how far engineering is from the ceiling physics sets.",
        "The speed limit comes from quantum mechanics. A quantum state needs a minimum time to evolve into a state that can be told apart from it, and that time is shorter when the system has more energy. A known form of this bound, due to Norman Margolus and Lev Levitin, says a system with average energy E above its ground state can make at most 2E/(πħ) such changes per second. Treating each change as one elementary operation gives a maximum operation rate.",
        "The abstract’s list of constants includes the gravitational constant, so the analysis reaches beyond ordinary quantum mechanics into the regime where gravity limits how much energy and information can be packed into a region. We did not open the full text, so this profile does not summarise those parts. Even from the abstract, the paper shows his habit of treating information as a physical quantity with physical costs, the same habit visible in the 1993 design and the channel capacity paper.",
      ],
      worked: {
        title: "The speed limit of a one-kilogram computer",
        steps: [
          "Suppose all of the laptop’s mass could be counted as energy: E = mc² = 1 kg × (2.998 × 10⁸ m/s)² ≈ 8.99 × 10¹⁶ joules.",
          "The Margolus–Levitin bound allows at most 2E/(πħ) distinguishable state changes per second, with ħ ≈ 1.055 × 10⁻³⁴ joule-seconds.",
          "Numerator: 2 × 8.99 × 10¹⁶ ≈ 1.80 × 10¹⁷. Denominator: π × 1.055 × 10⁻³⁴ ≈ 3.31 × 10⁻³⁴.",
          "Dividing: 1.80 × 10¹⁷ / 3.31 × 10⁻³⁴ ≈ 5.4 × 10⁵⁰ operations per second.",
          "For comparison, a processor running 10¹² operations per second would be about 38 powers of ten below this ceiling.",
          "This is our own textbook calculation of the bound the paper discusses; the Nature abstract does not print the figure, and the assumption that all rest mass is available as energy is the most extreme case.",
        ],
      },
    },
    {
      heading: "Quantum illumination: entanglement in a noisy world",
      paras: [
        "Most entanglement-enhanced measurement schemes are fragile: noise and loss destroy the entanglement and the advantage. Lloyd’s “Quantum Illumination”, posted to arXiv on 13 March 2008, argued for a case where the advantage survives exactly in those conditions.",
        "The task is detecting a faint, partly reflecting object in a region flooded with background light. In the scheme, each signal photon sent out is entangled with an ancilla photon that the sender keeps. If a photon comes back, the receiver makes a joint, entangling measurement on the returning light and the stored ancilla. Background photons, which were never entangled with the ancilla, do not pass this joint test in the same way, so the receiver can pick out the true return from the noise better than if unentangled light had been used.",
        "The surprise is that loss and noise may destroy the entanglement entirely, yet the remaining correlations still help. The abstract states that with e ebits of entanglement the effective signal-to-noise ratio improves by a factor of 2^e, which it calls an exponential improvement over unentangled illumination. That figure is a theoretical claim for an idealised setting; we did not open the later analyses and experiments that tested it, so this profile does not say how much of the gain survives in practice.",
      ],
      worked: {
        title: "What a factor of 2^e means in decibels",
        steps: [
          "Engineers often express signal-to-noise gains in decibels: gain in dB = 10 × log₁₀(factor).",
          "With e = 1 ebit, the factor claimed is 2¹ = 2, which is 10 × log₁₀(2) ≈ 3.0 dB.",
          "With e = 3 ebits, the factor is 2³ = 8, or 10 × log₁₀(8) ≈ 9.0 dB.",
          "With e = 10 ebits, the factor is 2¹⁰ = 1,024, about 30.1 dB.",
          "Each extra ebit adds about 3 dB, a fixed step on the decibel scale, which is what an exponential gain in the factor looks like when measured logarithmically. The 2^e figure is the paper’s claim for its idealised setting, not a measured result.",
        ],
      },
    },
    {
      heading: "HHL: solving linear systems on a quantum computer",
      paras: [
        "On 19 November 2008 Aram Harrow, Avinatan Hassidim and Lloyd posted “Quantum algorithm for solving linear systems of equations”. The final arXiv version is dated 30 September 2009, and the paper appeared in Physical Review Letters as volume 103, article 150502. From the authors’ initials it became known as HHL.",
        "Solving Ax = b for an unknown vector x is one of the most common tasks in science and engineering. HHL changes what is being asked. It does not output the whole solution vector x. Instead it prepares a quantum state whose amplitudes are proportional to the entries of x, from which one can estimate a quantity such as x†Mx for some operator M. The abstract is explicit that this is the setting: cases where one needs only such an expectation value, not x itself.",
        "Under those conditions, and for a sparse N × N matrix with condition number κ (the ratio of its largest to smallest singular values, a measure of how close it is to being unsolvable), the abstract states that the best classical methods take time of order N√κ, while the quantum algorithm runs in time polynomial in log N and κ. That is an exponential improvement in the dependence on N.",
        "The fine print matters, and the abstract itself states the main conditions. The matrix must be sparse. The cost grows with κ, so the advantage holds only while the condition number stays modest. And the result is an estimate of a quantity such as x†Mx, not the vector x, so a user who needs every entry of x cannot expect the same saving. A further practical question, which the dequantization work in the last section of this story made central, is how quickly the input vector b can be put into a quantum computer in the first place. HHL also echoes Lloyd’s earlier interests: it treats a matrix problem as a question about quantum dynamics, the same move that underlies his simulation work.",
      ],
      table: {
        caption: "Scale of the classical cost N√κ named in the HHL abstract, against log₂ N, for a matrix with condition number κ = 100",
        head: ["Matrix size N", "Classical cost N√κ (order of magnitude)", "log₂ N"],
        rows: [
          ["1,000", "10,000", "about 10"],
          ["1,000,000", "10,000,000", "about 20"],
          ["1,000,000,000", "10,000,000,000", "about 30"],
        ],
      },
    },
    {
      heading: "Quantum principal component analysis and the machine learning wave",
      paras: [
        "On 1 July 2013 Lloyd, Masoud Mohseni and Patrick Rebentrost posted “Quantum principal component analysis”. Nature Physics received it on 2 October 2013, accepted it on 13 June 2014 and published it on 27 July 2014 (volume 10, pages 631–633).",
        "Principal component analysis, or PCA, finds the directions in which data vary most. If the data are summarised by a density matrix ρ, these are the eigenvectors of ρ with the largest eigenvalues. Normally one learns about an unknown state by measuring many copies and analysing the statistics afterwards.",
        "The paper proposed a different route. Given several copies of a system in state ρ, it showed how to apply the unitary e^(−iρt), that is, to use the state itself as a Hamiltonian. This technique is often called density matrix exponentiation. This lets a quantum computer reveal the eigenvectors with large eigenvalues, and the abstract claims this works exponentially faster than any existing algorithm. In plain words, the unknown state takes part in its own analysis.",
        "The same group and others proposed a run of related algorithms around this time, including quantum methods for clustering, and they helped launch the field now called quantum machine learning. In November 2016 Lloyd joined Jacob Biamonte, Peter Wittek, Nicola Pancotti, Rebentrost and Nathan Wiebe in a review titled “Quantum Machine Learning”, later published in Nature. Its abstract frames the field around the possibility that quantum computers could outperform classical ones on learning tasks and states that significant hardware and software obstacles remain.",
      ],
    },
    {
      heading: "Dequantization: testing the claimed speedups",
      paras: [
        "A claimed quantum speedup is only as strong as the classical comparison. What can a classical algorithm do with the same kind of data access? In October 2018 Ewin Tang posted a paper on exactly this question for quantum PCA; it was published in Physical Review Letters in 2021 (volume 127, article 060503).",
        "Tang’s approach was to give classical algorithms an input model that parallels the quantum one. The quantum algorithms assume a state encoding the data can be prepared quickly. The classical analogue assumes the algorithm can quickly draw samples from the data with probability proportional to the squared size of each entry, so-called ℓ²-norm sampling. Tang notes that this model gives less practical algorithms than standard classical models, but it reproduces many features of quantum linear algebra.",
        "Within this model Tang built classical analogues of two Lloyd, Mohseni and Rebentrost algorithms, principal component analysis and nearest-centroid clustering, that are only polynomially slower than the quantum versions. The paper’s conclusion is that the exponential speedups of those quantum algorithms come from their state preparation assumptions rather than from the quantum processing itself. This style of result is now called dequantization, and it has a dictionary entry on QuantumAtlas.",
        "This does not show that the quantum algorithms are wrong: their running times stand under their assumptions. It shows that for these tasks the assumptions do much of the work, so an exponential advantage cannot be claimed without explaining how the data reach the quantum computer. HHL is in a somewhat different position, because its abstract compares against classical solvers for sparse systems, and its caveats were spelled out from the start.",
      ],
      table: {
        caption: "Dated sequence of the quantum PCA claim and its classical counterpart",
        head: ["Date", "Event", "Where"],
        rows: [
          ["1 July 2013", "Lloyd, Mohseni and Rebentrost post quantum PCA", "arXiv 1307.0401"],
          ["27 July 2014", "Quantum PCA published", "Nature Physics 10, 631–633"],
          ["28 November 2016", "“Quantum Machine Learning” review posted, with Lloyd as co-author", "arXiv 1611.09347"],
          ["31 October 2018", "Tang posts classical analogues of quantum PCA and nearest-centroid clustering", "arXiv 1811.00414"],
          ["2021", "Tang’s paper published", "Physical Review Letters 127, 060503"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "A potentially realisable quantum computer",
      year: "1993",
      description:
        "In Science, Lloyd proposed building quantum computers from arrays of weakly coupled quantum systems such as polymers, quantum dots or nuclear spins. Pulses of light at chosen frequencies flip only units whose neighbours are in particular states, so global pulse sequences carry out logic across the array. The design supports superpositions and entanglement, reads out by photon emission, and needs dissipation only for majority-vote error correction.",
    },
    {
      title: "Almost any quantum logic gate is universal",
      year: "1995",
      description:
        "This Physical Review Letters paper showed that repeatedly applying a Hamiltonian to a few variables at a time can generate any unitary evolution on many variables. As a result, almost any two-input quantum gate is computationally universal. It reassured experimenters that whatever interaction their device offered was likely to be enough, given suitable control, and its commutator argument reappears in his simulation work.",
    },
    {
      title: "Universal quantum simulators",
      year: "1996",
      description:
        "Lloyd proved Feynman’s conjecture for systems with local interactions: a quantum computer can simulate their time evolution by applying short evolutions under each local term in turn and repeating. The cost grows polynomially with system size, time and accuracy, against exponential classical memory. The paper covered spins, fermions such as the Hubbard model, continuous variables and open systems.",
    },
    {
      title: "Capacity of the noisy quantum channel",
      year: "1996",
      description:
        "Posted in April 1996 and published in Physical Review A, this paper gave an upper limit on the rate at which quantum information can be sent reliably through a noisy, decoherent channel, and a class of quantum error-correcting codes that reaches it. Lloyd described it as the quantum analogue of Shannon’s classical bound and code, placing quantum communication on an engineering footing.",
    },
    {
      title: "Ultimate physical limits to computation",
      year: "2000",
      description:
        "In Nature, Lloyd set bounds on computing from the speed of light, Planck’s constant and the gravitational constant: energy limits speed, and the number of degrees of freedom limits how much information can be processed. His example, a one-kilogram, one-litre “ultimate laptop”, gives quantitative bounds that show how far current machines are from the ceiling physics sets.",
    },
    {
      title: "HHL algorithm for linear systems",
      year: "2008–2009",
      description:
        "With Aram Harrow and Avinatan Hassidim, Lloyd gave a quantum algorithm that, for a sparse N × N system with condition number κ, prepares a state encoding the solution in time polynomial in log N and κ, compared with classical time of order N√κ. It applies when an expectation value of the solution, not the full vector, is needed, and it became a template for later proposals.",
    },
    {
      title: "Quantum principal component analysis",
      year: "2013–2014",
      description:
        "With Masoud Mohseni and Patrick Rebentrost, Lloyd showed how multiple copies of a state ρ can be used to apply e^(−iρt), letting a quantum computer find the eigenvectors with large eigenvalues. Published in Nature Physics, it helped start quantum machine learning. Ewin Tang later showed that, under a matching classical sampling model, the exponential speedup is lost, tracing it to state preparation assumptions.",
    },
  ],
  honors: [
    { year: "1984", name: "Marshall Scholarship, held at the University of Cambridge (MIT CQE places his second year there in 1984)" },
    { year: "1994", name: "Lindbergh Fellow" },
    { year: "1996", name: "Finmeccanica Professorship (MIT)" },
    { year: "2001", name: "Edgerton Prize (MIT)" },
    { year: "2007", name: "Fellow of the American Physical Society" },
    { year: "2012", name: "Quantum Communication Award for Theoretical Research, QCMC 2012, Vienna, “for Seminal Contributions to the Theories of Quantum Communication, Metrology, Computation, and Control”" },
  ],
  publications: [
    { title: "A Potentially Realizable Quantum Computer", year: "1993", venue: "Science 261, 1569–1571", url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1993.pdf" },
    { title: "Almost Any Quantum Logic Gate is Universal", year: "1995", venue: "Physical Review Letters 75, 346", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.75.346" },
    { title: "Universal Quantum Simulators", year: "1996", venue: "Science 273, 1073–1077", url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf" },
    { title: "The capacity of the noisy quantum channel", year: "1996", venue: "Physical Review A 55, 1613 (arXiv 1996)", url: "https://arxiv.org/abs/quant-ph/9604015" },
    { title: "Ultimate physical limits to computation", year: "2000", venue: "Nature 406, 1047–1054", url: "https://www.nature.com/articles/35023282" },
    { title: "Quantum Illumination", year: "2008", venue: "arXiv:0803.2022", url: "https://arxiv.org/abs/0803.2022" },
    { title: "Quantum algorithm for solving linear systems of equations (with A. W. Harrow and A. Hassidim)", year: "2009", venue: "Physical Review Letters 103, 150502 (arXiv 2008)", url: "https://arxiv.org/abs/0811.3171" },
    { title: "Quantum principal component analysis (with M. Mohseni and P. Rebentrost)", year: "2014", venue: "Nature Physics 10, 631–633", url: "https://www.nature.com/articles/nphys3029" },
  ],
  legacy: [
    "Quantum simulation is still the most widely accepted reason to build a quantum computer, and Lloyd’s 1996 paper is where that reason gained a method and a cost estimate. Its slicing approach, now usually taught as Trotter or product-formula simulation, is the first algorithm most students meet for Hamiltonian simulation, and later methods are measured against it.",
    "His 1993 and 1995 papers shaped how hardware was thought about. The idea of controlling an array by frequency-selected global pulses, with local interactions providing conditional logic, and the result that almost any entangling interaction is universal, both told experimentalists that they could work with the physics they had rather than wait for an ideal gate.",
    "HHL and quantum PCA started a large body of work on quantum linear algebra and quantum machine learning. They also started a correction. Dequantization results showed that some claimed exponential speedups depend on how data are loaded, and the field now asks for end-to-end resource counts, including data access, before accepting an advantage. Both the proposals and the corrections are part of Lloyd’s influence.",
    "Across simulation, channel capacity, physical limits of computing and quantum illumination, Lloyd treated information as a physical quantity with costs set by energy, noise and entanglement. The 2012 QCMC award citation reflects that breadth.",
  ],
  misconceptions: [
    {
      myth: "Lloyd invented the idea of quantum simulation.",
      fact: "His own 1996 paper credits Richard Feynman’s 1982 conjecture. Lloyd’s contribution was to prove that the conjecture holds for systems with local interactions and to give an explicit method with a polynomial cost estimate.",
    },
    {
      myth: "HHL solves linear equations exponentially faster and hands you the answer.",
      fact: "The HHL abstract is explicit that it targets cases where only an expectation value of the solution is needed. It requires a sparse matrix, its cost grows with the condition number κ, and how quickly the input can be loaded is a further practical question.",
    },
    {
      myth: "Dequantization proved quantum machine learning algorithms such as quantum PCA wrong.",
      fact: "Tang’s 2018 paper, published in 2021, shows that a classical algorithm given comparable sampling access is only polynomially slower. The quantum running times stand under their assumptions; the result locates the claimed exponential advantage in those assumptions.",
    },
  ],
  faq: [
    {
      q: "What is Seth Lloyd best known for?",
      a: "He is best known for his 1996 Science paper “Universal Quantum Simulators”, which showed that a quantum computer can efficiently simulate any quantum system made of local interactions. He also proposed a buildable quantum computer controlled by light pulses in 1993, and co-authored the HHL linear systems algorithm and quantum principal component analysis.",
    },
    {
      q: "Where does Seth Lloyd work?",
      a: "He is Professor of Mechanical Engineering at MIT, where he joined the faculty in 1994, and is described by MIT’s Research Laboratory of Electronics as an RLE professor. His MIT page also lists him as an adjunct professor at the Santa Fe Institute since 1988.",
    },
    {
      q: "What did the 1996 universal quantum simulator paper actually prove?",
      a: "It proved that if a system’s Hamiltonian is a sum of local terms, a quantum computer can approximate its time evolution by applying short evolutions under each term in turn and repeating. The number of steps grows roughly as the square of the simulated time divided by the target error, and the number of terms grows with system size, so the cost is polynomial. Storing the same state classically needs memory that doubles with every particle.",
    },
    {
      q: "What was special about his 1993 quantum computer design?",
      a: "It needed no individual wiring to each qubit. A chain of units, such as repeating A, B and C sites on a polymer, would be driven by pulses of light at frequencies that depend on each unit’s neighbours, so one pulse performs a conditional operation everywhere at once. Half-length pulses create superpositions.",
    },
    {
      q: "What is the HHL algorithm and what was Lloyd’s role?",
      a: "HHL, posted in November 2008 by Aram Harrow, Avinatan Hassidim and Lloyd, is a quantum algorithm for linear systems Ax = b. For sparse matrices with a small condition number, it prepares a state proportional to the solution in time polynomial in the logarithm of the matrix size, compared with classical time of order N√κ. Lloyd is one of the three authors, and the abstract states its main conditions: sparsity, dependence on κ and an expectation-value output.",
    },
    {
      q: "What is quantum principal component analysis?",
      a: "It is a 2013 proposal by Lloyd, Masoud Mohseni and Patrick Rebentrost, published in Nature Physics in 2014. Using several copies of an unknown state ρ, a quantum computer applies the evolution e^(−iρt), which makes it possible to reveal the eigenvectors of ρ with the largest eigenvalues, which are its principal components. Ewin Tang later examined its claimed exponential speedup.",
    },
    {
      q: "What does dequantization mean for Lloyd’s machine learning algorithms?",
      a: "Ewin Tang gave classical algorithms an input model, ℓ²-norm sampling, that parallels the quantum assumption that data can be loaded as states quickly. Under that model she built classical versions of quantum PCA and nearest-centroid clustering that are only polynomially slower. This means the exponential advantage of those quantum algorithms rests on their data loading assumptions, not that the quantum algorithms fail.",
    },
    {
      q: "What is Seth Lloyd’s nationality and when was he born?",
      a: "None of the official pages we opened states his nationality, date of birth or birthplace, so this profile does not give them. They do give his education: a Harvard BA in 1982, a Cambridge M.Phil. as a Marshall Scholar in 1984, and a Rockefeller PhD in 1988 under Heinz Pagels.",
    },
  ],
  famousQuote: {
    text: "But I had no stomach for working in giant experiments where the author list is longer than the paper.",
    source: "Seth Lloyd, in the MIT Center for Quantum Engineering PI feature (2024)",
  },
  related: [
    { label: "Hamiltonian simulation", href: "/dictionary/hamiltonian-simulation" },
    { label: "Quantum simulator", href: "/dictionary/quantum-simulator" },
    { label: "Trotter-Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
    { label: "Hamiltonian simulation lab", href: "/hamiltonian-simulation-lab" },
    { label: "HHL algorithm", href: "/algorithms/hhl-algorithm" },
    { label: "HHL linear systems lab", href: "/hhl-linear-systems-lab" },
    { label: "Quantum PCA", href: "/algorithms/quantum-pca" },
    { label: "Dequantization", href: "/dictionary/dequantization" },
    { label: "Quantum illumination", href: "/dictionary/quantum-illumination" },
    { label: "Universal gate set", href: "/dictionary/universal-gate-set" },
  ],
  relatedPeople: ["richard-feynman", "aram-harrow", "avinatan-hassidim", "isaac-chuang", "peter-shor", "edward-farhi"],
  reviewed: "December 2026",
  sources: [
    {
      title: "MIT Mechanical Engineering faculty page: Seth Lloyd",
      url: "https://meche.mit.edu/people/faculty/SLloyd@MIT.EDU",
      note: "Title, degrees and years (Harvard BA 1982, Cambridge 1984, Rockefeller PhD 1988), Santa Fe Institute and ISI roles, courses taught, research interests, honours with years (1994, 1996, 2001, 2007, 2012), Programming the Universe (Knopf, 2006), over 200 publications. No birth date or nationality.",
    },
    {
      title: "MIT Center for Quantum Engineering: CQE PI Feature, Seth Lloyd (2024)",
      url: "https://cqe.mit.edu/seth-lloyd/",
      note: "Harvard work for Ramsey and Rubbia, Marshall Scholarship and Cambridge M.Phil. with Jeremy Butterfield, PhD with Heinz Pagels, Gell-Mann postdoc offer in 1988, joining MIT Mechanical Engineering in 1994, list of MIT collaborators, and the quoted sentence about large experiments.",
    },
    {
      title: "MIT Research Laboratory of Electronics: Professor Seth Lloyd honored at QCMC 2012",
      url: "https://www.rle.mit.edu/professor-seth-lloyd-honored-at-qcmc-2012/",
      note: "Name of the 2012 award, the date it was received (1 August 2012), the conference and city (QCMC 2012, Vienna) and the citation wording.",
    },
    {
      title: "Lloyd, “A Potentially Realizable Quantum Computer”, Science 261 (1993), PDF hosted on an MIT course page",
      url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1993.pdf",
      note: "Los Alamos affiliation, received and publication dates, the ABC polymer scheme, frequency-selective pulses, Fredkin gate, superpositions, readout and majority-vote error correction; confirmed the paper gives no specific lifetimes or error rates.",
    },
    {
      title: "Lloyd, “Almost Any Quantum Logic Gate is Universal”, Physical Review Letters 75, 346 (1995)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.75.346",
      note: "Title, MIT Mechanical Engineering affiliation, received 14 November 1994, published 10 July 1995, and the abstract’s statement of the universality result.",
    },
    {
      title: "Lloyd, “Universal Quantum Simulators”, Science 273 (1996), PDF hosted on an MIT course page",
      url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf",
      note: "Publication and received dates, d’Arbeloff Laboratory address, Feynman’s conjecture, the 40-spin example, the product-of-local-evolutions method and scaling, fermions, continuous variables, open systems and the stated outlook on qubit numbers.",
    },
    {
      title: "arXiv quant-ph/9604015: The capacity of the noisy quantum channel",
      url: "https://arxiv.org/abs/quant-ph/9604015",
      note: "Single author, April and May 1996 versions, DOI to Physical Review A 55, 1613, and the abstract’s claim of an upper limit plus codes that reach it as a quantum analogue of Shannon’s result.",
    },
    {
      title: "Nature: Ultimate physical limits to computation (2000)",
      url: "https://www.nature.com/articles/35023282",
      note: "Journal, volume 406, pages 1047–1054, year 2000, and the abstract: energy limits speed, degrees of freedom limit the information processed, the constants c, ħ and G, and the one-kilogram, one-litre ultimate laptop.",
    },
    {
      title: "arXiv 0803.2022: Quantum Illumination",
      url: "https://arxiv.org/abs/0803.2022",
      note: "Single author, posted 13 March 2008; the abstract’s description of entangled signal and ancilla, joint measurement, and the claimed 2^e signal-to-noise improvement under high noise and loss.",
    },
    {
      title: "arXiv 0811.3171: Quantum algorithm for solving linear systems of equations (HHL)",
      url: "https://arxiv.org/abs/0811.3171",
      note: "Authors, first submission 19 November 2008, final version 30 September 2009, DOI to Physical Review Letters 103, 150502, and the abstract’s setting (expectation values), classical cost N√κ and quantum cost polynomial in log N and κ.",
    },
    {
      title: "Nature Physics: Quantum principal component analysis (2014)",
      url: "https://www.nature.com/articles/nphys3029",
      note: "Authors, volume 10, pages 631–633, received 2 October 2013, accepted 13 June 2014, published 27 July 2014. Method details and the arXiv posting date of 1 July 2013 were checked on arXiv 1307.0401.",
    },
    {
      title: "arXiv 1811.00414: Tang, Quantum principal component analysis only achieves an exponential speedup because of its state preparation assumptions",
      url: "https://arxiv.org/abs/1811.00414",
      note: "Posted 31 October 2018, published in Physical Review Letters 127, 060503 (2021); the ℓ²-norm sampling model and classical analogues of Lloyd, Mohseni and Rebentrost’s PCA and nearest-centroid clustering.",
    },
    {
      title: "arXiv 1611.09347: Biamonte et al., Quantum Machine Learning",
      url: "https://arxiv.org/abs/1611.09347",
      note: "Author list including Lloyd, posting date 28 November 2016, second version 10 May 2018, DOI to Nature, and the abstract’s statement that significant hardware and software obstacles remain.",
    },
  ],
};
